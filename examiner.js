// Examiner controls use the same origin as the Pages site. No provider key here.
function createExaminer({esc,read,put,state,toast,countWords,getGrammarTips,show}){
 const key='deutschpath_examiner_reports_v1',api='/api/examiner';
 const skills=['writing','speaking'];
 const labels={task:'Task fulfilment',structure:'Organisation',vocabulary:'Vocabulary',grammar:'Grammar'};
 const errors={
  setup:'Gemini is not activated on this deployment. Open Setup below.',
  access:'Check your examiner password. This is separate from your Google API key.',
  quota:'Gemini has reached a rate or quota limit. Your answer is still here. Try again later.',
  provider_setup:'Google rejected the request. Check the project, API key permissions and model availability in AI Studio.',
  large:'This recording is too long. Use a clip of up to five minutes.',
  invalid:'Check the response length and recording, then try again.',
  response:'The examiner could not return a complete report. Your answer is unchanged.',
  blocked:'No assessment was returned. Try a different example without personal information.',
  shorten:'The feedback was too long. Try sending a shorter section.',
  timeout:'The examiner took too long. Your work is still here.',
  unavailable:'Your browser could not reach the examiner. Check your connection and try again.',
  provider_redirect:'Gemini redirected the request. The examiner stopped to protect your API key.',
  provider_network:'Cloudflare could not reach Gemini. Try again shortly.',
  provider_error:'Gemini returned a service error. Try again later.',
  busy:'Gemini is busy after a retry. Wait a minute and send again.',
  model:'Gemini could not find this model. Check availability in AI Studio.',
  provider_request:'Gemini rejected the request. Check the API key and model configuration.',
  origin:'The examiner could not verify the site address. Open deutschpath-practice.pages.dev directly.',
  method:'The examiner route rejected the submission. Check the Pages Functions deployment.',
  format:'The examiner received an unexpected request format. Refresh the page after copying your answer.',
  display:'The browser could not display the examiner report. Copy your answer before refreshing.',
  decode:'This browser could not read the clip. Try a shorter WAV or MP3, or type the transcript.',
  quiet:'The recording seems silent. Check your microphone and try again.'
 };
 const clipBank=new Map(),links=new Map();
 let latestAudio=null;
 let remembered=false,rememberChoice=false;
 let pending='',current,selected,secret='',reports=valid(read(key,[])),route='editor',status='checking',err='',busy=false,clipURL='',rec,stream,autoStop,controller;
 const get=id=>document.getElementById(id);
 const button=(a,label,v='',css='secondary-btn')=>`<button type="button" class="${css}" data-ai="${a}" data-value="${esc(v)}">${label}</button>`;
 const action=(a,label,v='')=>button(a,label,v,'primary-btn');
 function valid(rows){
  if(!Array.isArray(rows))return [];
  return rows.filter(x=>x&&typeof x.id==='string'&&typeof x.date==='string'&&LEVELS.includes(x.level)&&skills.includes(x.skill)&&typeof x.source==='string'&&typeof x.task==='string'&&typeof x.answer==='string'&&typeof x.question==='string'&&Array.isArray(x.history)&&x.history.every(v=>v&&typeof v.answer==='string'&&typeof v.question==='string')&&Number.isInteger(x.report?.score)&&Array.isArray(x.report.corrections)&&x.report.corrections.every(v=>v&&typeof v.original==='string'&&typeof v.revision==='string')&&Object.keys(labels).every(k=>Number.isInteger(x.report[k]?.points))).slice(-30)
 }
 function merge(rows){
  const ids=new Set(reports.map(x=>x.id));let count=0;
  for(const r of valid(rows))if(!ids.has(r.id)){ids.add(r.id);reports.push(r);count++}
  reports.sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));reports=reports.slice(-30);if(count)put(key,reports);return count
 }
 function saveClip(id,index,blob){
  if(!blob?.size)return;
  const k=id+'-'+index;clipBank.delete(k);clipBank.set(k,blob);
  while(clipBank.size>8)clipBank.delete(clipBank.keys().next().value)
 }
 function link({level,skill,source,part,answer,id,index}){
  const k=JSON.stringify([id,skill,index]);
  links.set(k,{level,skill,source,part,answer,id,index});
  return `<div class="ai-inline">${button('from',skill==='writing'?'Review writing with AI →':'Review speaking with AI →',k)}<span>Optional · Gemini</span></div>`
 }
 function taskText(part){
  return [part.prompt,...part.points.map(x=>'• '+x),part.range||(part.min?part.min+'–'+part.max+' words':''),...(part.fields||[]).map(([x])=>x)].filter(Boolean).join('\n')
 }
 function loadSet(level,skill,index){
  const paper=bank[level][index],part=paper[skill];
  return {level,skill,source:'Practice '+(index+1)+' · '+paper.title,task:taskText(part),index,answer:'',question:'',history:[],audio:null}
 }
 function controls(){
  const r=current,speaking=r.skill==='speaking';
  return `<div class="ai-skills">${skills.map((v,j)=>`<button data-ai="skill" data-value="${v}" aria-pressed="${v===r.skill}">${j?'Sprechen · Speaking':'Schreiben · Writing'}</button>`).join('')}</div>
   <div class="ai-pickers"><label>Level<select id="ai-level">${LEVELS.map(l=>`<option ${l===r.level?'selected':''}>${l}</option>`).join('')}</select></label>
   <label>Task<select id="ai-set">${r.index==null?'<option value="-1" selected>'+esc(r.source)+'</option>':''}${bank[r.level].slice(0,10).map((v,j)=>`<option value="${j}" ${r.index===j?'selected':''}>${j+1} · ${esc(v.title)}</option>`).join('')}</select></label></div>
   <section class="ai-question"><span class="cap">${r.question?'Examiner · Follow-up '+r.history.length:esc(r.source)}</span>
    <p lang="de">${esc(r.question||r.task)}</p>
    ${speaking?button('listen','▶ Hear question')+' '+button('stopVoice','Stop','','link-btn'):''}
    ${r.question?'<details><summary>Original task</summary><p>'+esc(r.task)+'</p></details>':''}
   </section>`
 }
 function audioPanel(){
  const b=current.audio;
  return `<section class="ai-rec"><div class="ai-row">${button('record','● Record answer')}<label class="secondary-btn">Choose audio<input id="ai-file" type="file" accept="audio/*,.webm,.m4a" hidden></label></div>
   <p class="small" id="ai-record-state" role="status">${b?'Recording ready. Only the audio will be assessed. Remove it to send text instead.':'Record up to five minutes or type a transcript. Audio is kept in this tab until you clear it or reload.'}</p>
   ${b?`<audio id="ai-clip" controls></audio>${button('remove','Remove recording','','link-btn')}`:''}</section>`
 }
 function editor(){
  const r=current,audio=!!r.audio;
  return `<div class="ai-columns"><div class="panel">${controls()}</div>
  <div class="panel ai-editor"><div class="ai-row"><h3>Your answer</h3><span class="small" id="ai-count">${countWords(r.answer)} words</span></div>
   ${r.skill==='speaking'?audioPanel():''}
   <label for="ai-answer">${audio?'Notes · excluded from audio submission':r.skill==='speaking'?'German transcript':'Write in German'}</label>
   <textarea class="writing-area" maxlength="9000" id="ai-answer" spellcheck="true" lang="de" placeholder="Auf Deutsch antworten …">${esc(r.answer)}</textarea>
   <details class="ai-local"><summary>Local language checks</summary><div id="ai-local-text">${localHints()}</div></details>
   <div id="ai-connect"></div>
   <p class="ai-policy">Sending shares the task and ${audio?'your recording':'your text'}${r.history.length?' plus earlier turns':''} with Google Gemini. Free-tier submissions may help improve Google products. Use fictional details. Reports with answers are stored in this browser.</p>
   <div id="ai-error" role="status">${esc(err)}</div>
   <div class="ai-row"><button type="button" class="primary-btn" data-ai="send" disabled>Send ${audio?'audio':'answer'} to Gemini →</button>${button('reset','Clear response','','link-btn')}</div>
   <small>Practice estimate only. Your existing scores stay unchanged.</small></div></div>`
 }
 function localHints(){
  const t=getGrammarTips(current.answer||'');
  return t.length?'<ul>'+t.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>':'<p>Checks a few common German patterns on this device. No rule triggered.</p>'
 }
 function connection(){
  const box=get('ai-connect');if(!box)return;
  const ready=status==='ready';
  box.innerHTML=ready?(secret||remembered?`<div class="ai-row"><strong>Examiner unlocked</strong>${button('lock','Lock','','link-btn')}</div>`:
   '<label for="ai-access">Private examiner password</label><input id="ai-access" type="password" maxlength="128" autocomplete="off" placeholder="Examiner password only"><label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="ai-remember" style="width:auto"> Remember this device for 30 days</label><small>Use only on a private device. Leave unchecked for this tab until reload. Never enter an API key here.</small>'):
   status==='checking'?'<p>Checking examiner availability…</p>':
   `<div class="ai-setup"><strong>${status==='setup'?'Gemini setup required':'Examiner unavailable'}</strong>
   <p>${status==='setup'?'The owner needs to configure two encrypted secrets in Cloudflare Pages.':'Connect to the deployed Pages site to use Gemini. Local practice still works.'}</p>
   <details><summary>Setup for the site owner</summary><p>In Cloudflare Pages, open Settings → Variables and Secrets. Add GEMINI_API_KEY and a different EXAMINER_PASSWORD (16–128 characters) as encrypted production secrets. Redeploy the pages branch.</p><a href="https://aistudio.google.com/api-keys" target="_blank" rel="noopener noreferrer">Google AI Studio →</a></details>
   ${button('check','Check again','','link-btn')}</div>`;
  if(get('ai-remember'))get('ai-remember').checked=rememberChoice;
  if(get('ai-access'))get('ai-access').value=pending;
  const send=document.querySelector('[data-ai="send"]');if(send)send.disabled=!ready||busy||!!rec;
 }
 async function check(){
  status='checking';connection();
  try{
   if(!['https:','http:'].includes(location.protocol))throw Error();
   const res=await fetch(api,{cache:'no-store',mode:'same-origin',redirect:'error'});
   if(!res.ok)throw Error();const data=await res.json();
   remembered=data.remembered===true;
   status=data.ready===true?'ready':'setup'
  }catch{status='offline'}
  connection()
 }
 function reportPage(row){
  const r=row.report,oral=row.skill==='speaking';
  return `<section class="paper-summary ai-summary"><div><span class="cap">${row.level} · ${esc(row.source)} · ${oral?'Speaking':'Writing'}</span>
    <h2>${r.score} / 100</h2><p>Gemini practice estimate · Separate from exam results</p></div>${button('retry','Revise answer')}</section>
   ${oral&&r.followUp?`<section class="ai-question ai-next"><span class="cap">Nächste Frage · Next question</span><p lang="de">${esc(r.followUp)}</p><div class="ai-row">${action('follow','Answer follow-up →')}${button('hearFollow','▶ Hear question')}</div></section>`:''}
   <section class="panel ai-feedback"><h3>Examiner feedback</h3><p>${esc(r.summary)}</p>
   <div class="ai-marks">${Object.keys(labels).map(k=>`<div><b>${labels[k]} · ${r[k].points}/25</b><progress max="25" value="${r[k].points}"></progress><p>${esc(r[k].reason)}</p></div>`).join('')}</div>
   <details class="proof"><summary>Task and ${row.audio?'transcript':'answer'}</summary><p>${esc(row.question||row.task)}</p><p lang="de">${esc(row.answer)}</p></details>
   ${oral?`<h3>Speaking feedback</h3>${row.audio?`<p>Listening impressions are approximate. Check them against what you actually said.</p>${row===latestAudio?.row?'<audio id="ai-clip" aria-label="Your answer" controls></audio>':''}<p><b>Pronunciation</b> · ${esc(r.pronunciation||'Insufficient evidence')}</p><p><b>Fluency</b> · ${esc(r.fluency||'Insufficient evidence')}</p>`:'<p>A transcript cannot show pronunciation or pacing. Record an answer for audio feedback.</p>'}`:''}
   <h3>Sentence review</h3>${r.corrections.map((c,i)=>`<div class="ai-sentence"><span class="cap">${i+1} · ${c.original===c.revision?'Keep this':'Suggested change'}</span>
   ${c.original!==c.revision?'<p lang="de"><del>'+esc(c.original)+'</del></p>':''}<p lang="de"><strong>${esc(c.revision)}</strong></p><p>${esc(c.explanation)}</p></div>`).join('')||'<p>No individual corrections returned.</p>'}
   <h3>Improved German answer</h3><div class="example-answer" lang="de">${esc(r.improved)}</div>
   <h3>Try this next</h3><p>${esc(r.nextStep)}</p><div class="ai-row">${button('retry','Revise answer')}${button('new','New task')}</div></section>`
 }
 function historyPanel(){
  if(!reports.length)return '';
  return `<section class="panel mock-log ai-history"><div class="ai-row"><h3>Examiner reports</h3>${button('forget','Clear reports','','link-btn')}</div><p>Last 30 reports on this device · separate from timed mock marks</p>
    ${reports.slice().reverse().map(x=>`<div class="recent-row"><div><b>${x.level} · ${esc(x.source)} · ${x.skill}</b><br><small>${esc(new Date(x.date).toLocaleString())}</small></div><b>${x.report.score}/100</b>${button('report','View',x.id,'link-btn')}</div>`).join('')}</section>`
 }
 function draw(){
  if(!current)current=loadSet(state.level,'writing',0);
  return `<div class="examiner"><div class="section-heading"><div><span class="eyebrow">DeutschPath · Powered by Gemini</span><h1>AI examiner</h1></div><div class="ai-row">${route==='report'?button('new','New task'):''}${secret||remembered?button('lock','Lock examiner','','link-btn'):''}</div></div>
   ${route==='report'&&selected?reportPage(selected):editor()}${historyPanel()}</div>`
 }

 function mount(){
  const clip=route==='editor'?current.audio:(selected===latestAudio?.row?latestAudio?.clip:null);
  if(clip&&get('ai-clip')){clipURL=URL.createObjectURL(clip);get('ai-clip').src=clipURL}
  if(route!=='editor')return;
  if(status==='checking')check();else connection()
 }
 function error(msg){err=msg;const el=get('ai-error');if(el)el.textContent=msg;else toast(msg)}
 function stopRec(drop=false){
  clearTimeout(autoStop);if(rec){if(drop)rec.onstop=null;if(rec.state!=='inactive')rec.stop()}
  stream?.getTracks().forEach(t=>t.stop());stream=null;rec=null
 }
 function leave(){
  stopRec(true);if(clipURL)URL.revokeObjectURL(clipURL);clipURL='';
  controller?.abort();controller=null;busy=false;
 }
 function speak(value){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(value);u.lang='de-DE';u.rate=current.level.startsWith('A')?0.84:1;
   u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('German speech is unavailable. Read the question instead.')};speechSynthesis.speak(u)
  }catch{toast('Speech playback unavailable. Read the question instead.')}
 }
 function refresh(){show()}
 function open(d){err='';current=d;route='editor';refresh()}
 async function microphone(){
  if(rec){stopRec();return}
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined')return error('Use HTTPS with microphone access, choose a file or type a transcript.');
  const el=get('ai-record-state'),owner=current;
  try{
   window.speechSynthesis?.cancel();
   const source=await navigator.mediaDevices.getUserMedia({audio:true});
   if(!el?.isConnected||owner!==current||rec){source.getTracks().forEach(t=>t.stop());return}
   stream=source;
   const r=rec=new MediaRecorder(source),chunks=[];
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   r.onstop=()=>{
    if(!el.isConnected)return;
    if(chunks.length)owner.audio=new Blob(chunks,{type:r.mimeType});
    err=chunks.length?'':'Nothing was recorded. Please try again.';refresh()
   };
   r.start();autoStop=setTimeout(()=>stopRec(),298000);
   document.querySelector('[data-ai="record"]').textContent='■ Stop recording';
   document.querySelector('[data-ai="send"]').disabled=true;
   el.textContent='Recording… Stop when you finish. The microphone stops automatically before five minutes.'
  }catch{stopRec(true);error('Could not use the microphone. Check permission or choose a file.')}
 }
 // Decode browser-specific Opus/AAC recordings locally and send mono PCM WAV.
 async function wav(blob){
  if(blob.size>25000000)throw Error('large');
  const Ctx=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  if(!Ctx)throw Error('decode');
  const decode=new Ctx(1,1,16000);
  let buf;try{buf=await decode.decodeAudioData(await blob.arrayBuffer())}catch{throw Error('decode')}
  if(buf.duration>300)throw Error('large');
  const len=Math.ceil(buf.duration*16000),ctx=new Ctx(1,len,16000),source=ctx.createBufferSource();
  source.buffer=buf;source.connect(ctx.destination);source.start();
  const samples=(await ctx.startRendering()).getChannelData(0);
  const raw=new Uint8Array(44+len*2),v=new DataView(raw.buffer);
  const literal=(at,s)=>{for(let j=0;j<s.length;j++)raw[at+j]=s.charCodeAt(j)};
  const int=(at,x)=>v.setUint32(at,x,true),short=(at,x)=>v.setUint16(at,x,true);
  literal(0,'RIFF');int(4,raw.length-8);literal(8,'WAVEfmt ');int(16,16);
  short(20,1);short(22,1);int(24,16000);int(28,32000);short(32,2);short(34,16);
  literal(36,'data');int(40,len*2);let peak=0;
  for(let i=0;i<len;i++){const val=Math.min(1,Math.max(-1,samples[i]));peak=Math.max(peak,Math.abs(val));v.setInt16(44+i*2,Math.round(val*32767),true)}
  if(peak<0.001||len<4000)throw Error('quiet');
  const chunks=[];
  for(let j=0;j<raw.length;j+=24576)chunks.push(btoa(String.fromCharCode(...raw.subarray(j,j+24576))));
  return chunks.join('')
 }
 async function send(){
  if(busy||rec||status!=='ready')return;
  const owner=current,pass=secret||get('ai-access')?.value||'';
  if(!remembered&&(!pass||pass.length<16||/^AIza/.test(pass)))return error('Enter the private examiner password set in Cloudflare. Do not enter the Gemini API key.');
  if(!owner.audio&&!owner.answer.trim())return error('Write or record an answer first.');
  const ctl=controller=new AbortController();
  busy=true;error(owner.audio?'Preparing the recording…':'Reviewing your response…');
  const panel=document.querySelector('.ai-columns');
  panel.querySelectorAll('button,textarea,input,select').forEach(el=>el.disabled=true);
  let fallback='decode';
  const timeout=setTimeout(()=>ctl.abort(),85000);
  try{
   const {level,task,skill,source,history,question,audio}=owner;
   const payload={level,skill,task,question,history,language:state.lang,answer:audio?'':owner.answer.trim()};
   if(audio)payload.audio=await wav(audio);
   if(controller!==ctl)return;
   error('Reviewing your response…');
   fallback='unavailable';
   if(!remembered&&rememberChoice){
    const login=await fetch(api,{method:'POST',mode:'same-origin',redirect:'error',signal:ctl.signal,
     headers:{'x-examiner-session':'remember','x-examiner-access':encodeURIComponent(pass)}});
    if(controller!==ctl)return;
    if(login.status===401){pending='';return error(errors.access)}
    if(!login.ok||!(await login.json()).remembered)return error('Could not remember this device. Uncheck the box to continue.');
    if(controller!==ctl)return;
    remembered=true;secret=pending='';
   }
   const res=await fetch(api,{method:'POST',mode:'same-origin',redirect:'error',cache:'no-store',signal:ctl.signal,
    headers:{'Content-Type':'application/json',...(remembered?{}:{'x-examiner-access':encodeURIComponent(pass)})},body:JSON.stringify(payload)});
   const r=await res.json().catch(()=>null);if(controller!==ctl)return;
   if(!res.ok||typeof r?.assessable!=='boolean'){
    if(res.status===401){secret=pending='';if(remembered){remembered=rememberChoice=false;return error('Session expired or cookies blocked. Enter your password again or leave Remember unchecked.')}}
    const message=Object.hasOwn(errors,r?.error)?errors[r.error]:
     res.status===413?errors.large:res.status===429?errors.quota:
     'Unexpected response from Cloudflare. Check the Pages Function and deployment.';
    const status=Number.isInteger(r?.providerStatus)?'Gemini HTTP '+r.providerStatus:'HTTP '+res.status;
    return error(message+' ('+status+')')
   }
   fallback='display';
   secret=remembered?'':pass;pending='';
   if(!r.assessable){error(r.summary||errors.response);return}
   const row={id:crypto.randomUUID(),level,skill,task,source,date:new Date().toISOString(),answer:audio?r.transcript:payload.answer,question,history,audio:!!audio,report:r};
   if(!valid([row]).length)throw Error('response');
   reports=[...reports,row].slice(-30);
   const saved=put(key,reports);
   if(audio)latestAudio={row,clip:audio};
   selected=row;route='report';err='';refresh();
   if(!saved)toast('Storage full. Export your results before closing.')
  }catch(e){if(controller===ctl)error(ctl.signal.aborted?errors.timeout:(Object.hasOwn(errors,e.message)?errors[e.message]:errors[fallback]))}
  finally{
   clearTimeout(timeout);
   if(controller===ctl){controller=null;busy=false;panel.querySelectorAll('button,textarea,input,select').forEach(el=>el.disabled=false);connection()}
  }
 }
 function change(el){
  if(!current||busy)return;
  if(el.id==='ai-remember')rememberChoice=el.checked;
  if(el.id==='ai-access')pending=el.value;
  if(el.id==='ai-answer'){current.answer=el.value;get('ai-count').textContent=countWords(el.value)+' words';get('ai-local-text').innerHTML=localHints()}
  if(el.id==='ai-level'||el.id==='ai-set'){
   const l=get('ai-level').value,i=Math.max(0,Number(get('ai-set').value));
   if(!replaceOK()){get('ai-level').value=current.level;get('ai-set').value=current.index??-1;return}
   open(loadSet(l,current.skill,i))
  }
  if(el.id==='ai-file'&&el.files[0]){current.audio=el.files[0];err='';refresh()}
 }
 const replaceOK=()=>!(current.answer.trim()||current.audio||rec)||confirm('Switch tasks and replace this draft? Saved reports stay on this device.');
 async function lock(){
  if(busy)return toast('Wait for the current review to finish.');
  if(remembered){
   try{
    const res=await fetch(api,{method:'POST',mode:'same-origin',redirect:'error',headers:{'x-examiner-session':'lock'}});
    if(!res.ok||!(await res.json()).locked)throw Error()
   }catch{return toast('Could not lock this device. Reconnect and try again.')}
  }
  secret=pending=err='';remembered=rememberChoice=false;refresh()
 }
 function click(el){
  const {ai:a,value:v}=el.dataset;
  if(a==='from'){
   const x=links.get(v);if(!x)return;
   return open({level:x.level,skill:x.skill,source:x.source,task:taskText(x.part),answer:String(x.answer||''),audio:x.skill==='speaking'?clipBank.get(x.id+'-'+x.index):null,question:'',history:[]})
  }
  if(a==='lock')return lock();
  if(a==='report'){selected=reports.find(x=>x.id===v);if(selected){route='report';refresh()}return}
  if(a==='forget'&&confirm('Clear all AI reports from this browser? Practice scores are kept.')){
   latestAudio=null;reports=[];put(key,reports);selected=null;open(loadSet(current?.level||state.level,'writing',0));return
  }
  if(a==='new')return open(loadSet(selected?.level||current.level,selected?.skill||'writing',((current.index??-1)+1)%10));
  if(a==='reset')return open({...current,answer:'',audio:null});
  if(a==='skill'&&current.skill!==v&&replaceOK())return open(loadSet(current.level,v,current.index||0));
  if(a==='listen')return speak(current.question||current.task.split('\n')[0]);
  if(a==='stopVoice')return window.speechSynthesis?.cancel();
  if(a==='record')return microphone();
  if(a==='remove')return open({...current,audio:null});
  if(a==='send')return send();
  if(a==='check')return check();
  if(a==='hearFollow')return speak(selected.report.followUp);
  if(a==='follow'||a==='retry'){
   const {level,skill,task,source,answer,history,question,report}=selected;
   const follow=a==='follow';
   const turns=follow?[...history,{question:(question||task).slice(0,800),answer:answer.slice(0,2500)}].slice(-4):history;
   return open({level,skill,task,source,answer:follow?'':answer,audio:null,history:turns,question:follow?report.followUp:question})
  }
 }
 return {link,draw,mount,leave,click,change,saveClip,historyPanel,merge,exportData:()=>reports,clearLinks:()=>links.clear()}
}

