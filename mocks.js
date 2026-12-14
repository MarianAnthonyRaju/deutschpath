/* Full exam workflow. Results use compact answer arrays and a stable paper ID. */
function createMocks({examiner,read,put,esc,toast,state,tr,levelSwitch,pad,dateFmt,fmtDuration,countWords,getGrammarTips}){
 const key='dp_exam_draft_v1',hist='dp_exam_scores_v1';
 const modules=['Lesen','Hören','Schreiben','Sprechen'];
 const good=r=>r&&Papers.levels.includes(r.level)&&Number.isInteger(r.num)&&r.num>0&&r.num<11&&Array.isArray(r.ans)&&r.ans.length===4&&r.ans.every(x=>Array.isArray(x)&&x.every(a=>a==null||Number.isInteger(a)||typeof a==='string'))&&typeof r.id==='string'&&Number.isFinite(Date.parse(r.date));
 const valid=a=>Array.isArray(a)?a.filter(good):[];
 let results=valid(read(hist,[])),draft=read(key,null),page='list',selected=null,shown=0,timer,player,recording,stream,clipURL,pending=false,voiceToken=0;
 if(!good(draft)||!Number.isInteger(draft.m)||draft.m<0||draft.m>3||!['ready','running','prep'].includes(draft.stage))draft=null;
 const get=(d=draft)=>Papers.make(d.level,d.num);
 const list=(p,m)=>p.sections[m].flatMap(part=>part.blocks.flatMap(b=>b.qs));
 function score(d,p=get(d)){
  const res=[0,1].map(m=>{const qs=list(p,m);return {hits:qs.filter((q,i)=>q.key===d.ans[m][i]).length,total:qs.length}});
  return {res,hits:res[0].hits+res[1].hits,total:res[0].total+res[1].total}
 }
 function save(){if(draft)put(key,draft);else try{localStorage.removeItem(key)}catch{}}
 const allFor=(l,n)=>results.filter(d=>d.level===l&&d.num===n);
 const btn=(action,text,v='',cls='secondary-btn')=>`<button class="${cls}" data-paper="${action}" data-v="${esc(v)}">${text}</button>`;
 const go=(action,text,v)=>btn(action,text,v,'primary-btn');
 const official=l=>`<a class="link-btn" target="_blank" rel="noopener noreferrer" href="${OFFICIAL[l]}">Official sample →</a>`;
 function banner(){
  const l=state.level;
  return `<div class="full-banner"><div><strong>${draft?'Resume '+draft.level+' · Mock '+pad(draft.num)+' / '+modules[draft.m]:'Full mock exams · '+l}</strong><span>${draft?'Your timed attempt is saved separately from quick practice.':'10 papers · Four modules · Timed to the adult exam'}</span></div>${go(draft?'resume':'list',draft?'Continue mock →':'Choose a mock →')}</div>`
 }
 function home(){
  const l=state.level,t=Papers.times[Papers.levels.indexOf(l)],total=t.slice(0,4).reduce((a,b)=>a+b,0);
  const done=new Set(results.filter(x=>x.level===l).map(x=>x.num)).size;
  return `<div class="section-heading"><div><span class="eyebrow">DeutschPath · Adult exam practice</span><h1>Full mock exams</h1></div>${official(l)}</div>${levelSwitch()}
   <section class="paper-summary"><div><span class="cap">${l} · ${total} min${t[4]?' + '+t[4]+' min preparation':''}</span><h2>${done} of 10 complete</h2><div class="bar-bg"><span style="width:${done*10}%"></span></div></div>
   <div class="times">${modules.map((m,i)=>`<div><b>${t[i]} <small>min</small></b>${m}</div>`).join('')}</div></section>
   ${draft?banner():''}<p class="mock-intro">Each paper has its own questions. Some scenarios use common structures. These independent simulations use synthetic German audio, text alternatives to pictures and solo speaking prompts. Reading and listening are scored automatically. Compare other responses with examples or request an AI review after submission.</p>
   <div class="paper-cards">${Array.from({length:10},(_,j)=>{
    const p=Papers.make(l,j+1),runs=allFor(l,j+1),last=runs.at(-1),s=last&&score(last,p),active=draft?.level===l&&draft.num===j+1;
    return `<article><div class="paper-id"><span>MOCK ${pad(j+1)}</span><span>${active?'In progress':last?'✓ '+runs.length+' completed':'New'}</span></div><h3 lang="de">${esc(p.title)}</h3><p>${s?'Last result · '+s.hits+' / '+s.total:list(p,0).length+' reading · '+list(p,1).length+' listening'}<br>${p.sections[2].length} writing tasks · ${p.sections[3].length} speaking tasks</p><div class="p-actions">${go(active?'resume':'open',active?'Resume →':last?'Retake →':'Open paper →',p.num)}${last?btn('review','Review',last.id,'link-btn'):''}</div></article>`
   }).join('')}</div>${log(l)}`
 }
 function log(level){
  const rows=results.filter(x=>!level||x.level===level).slice().reverse();
  if(!rows.length)return '';
  return `<section class="panel mock-log"><h3>Full mock history</h3><p>Reading and listening totals · writing and speaking reviewed separately</p>${rows.map(r=>{
   const s=score(r);return `<div class="recent-row"><div><b>${r.level} · Mock ${pad(r.num)}</b><br><small>${esc(dateFmt(r.date))}</small></div><strong>${s.hits} / ${s.total}</strong>${btn('review','Review ↗',r.id,'link-btn')}</div>`
  }).join('')}</section>`
 }
 const header=(p,m)=>`<div class="p-header"><div><span class="cap">${p.level} · Mock ${pad(p.num)} / Module ${m+1} of 4</span><h2>${modules[m]}</h2></div>${btn('list','All mocks')}</div>`;
 function ready(p){
  const m=draft.m,prep=m===3?p.times[4]:0;
  return header(p,m)+`<section class="panel paper-ready"><span class="cap">${draft.expired?'Time ended · previous module locked':m?'Saved · previous module locked':'Before you start'}</span>
  <h2>${p.times[m]} minutes${prep?' + '+prep+' minutes to prepare':''}</h2>
  <p>${['Move freely between reading parts. Choose one answer per question. Unanswered items receive zero.','Read the questions before playing each track. Playback is limited per recording. Stops count as plays. Check the voice first.','Complete each task. Use the word counter and check your register before submitting.','Use the task cards to speak aloud. Record for playback or enter a transcript. Only your text is saved in the exam history.'][m]}</p>
  <ol>${p.sections[m].map(s=>`<li>${esc(s.label)} ${m<2?' · '+s.blocks.flatMap(b=>b.qs).length+' questions':''}${m===1?' · '+s.plays+'× per track':''}</li>`).join('')}</ol>
  <p class="notice">The clock continues if you leave. When it reaches zero, this module locks automatically.${prep?' Preparation leads straight into speaking.':''} You can take breaks between modules. Review unlocks after all four.</p>
  <div class="p-actions">${go('begin',prep?'Start preparation →':'Start '+modules[m]+' →')}${m===1?btn('sound','▶ Test German voice'):''}${btn('discard','Discard mock draft','','link-btn')}</div>
  </section>`
 }
 function offset(p,m,part){return p.sections[m].slice(0,part).flatMap(t=>t.blocks.flatMap(b=>b.qs)).length}
 function drawQuestions(p,m,s){
  let i=offset(p,m,shown);
  return s.blocks.map((b,j)=>{
   const k=shown+'-'+j,used=draft.plays[k]||0,left=s.plays-used;
   const source=m===0?`<div class="passage" lang="de"><p>${esc(b.text)}</p></div>`:
    `<div class="audio-box"><div class="audio-info"><strong>Track ${shown+1}.${j+1}</strong><span>German · Normal speed</span></div><div class="audio-controls"><button data-paper="play" data-v="${j}" id="track-${j}" ${left<=0?'disabled':''}>▶ Play · ${left} left</button><button class="stop" data-paper="silence">Stop</button></div></div>`;
   return `<div class="pair exam-pair">${source}<div>${b.qs.map(q=>{
    const num=i++,answer=draft.ans[m][num];
    return `<fieldset class="question-block" lang="de"><legend><span class="qnum">${num+1}.</span> ${esc(q.prompt)}</legend>
    ${q.opts.map((v,x)=>`<label class="answer-option"><input type="radio" data-mock-item="${num}" name="mp${num}" value="${x}" ${answer===x?'checked':''}><span>${esc(v)}</span></label>`).join('')}</fieldset>`
   }).join('')}</div></div>`
  }).join('')
 }
 const fieldKey=(s,i)=>s*20+i;
 function freeTask(s,m){
  const prep=draft.stage==='prep';
  const inputs=prep?['Personal preparation notes']:s.fields?.map(a=>a[0])||[m===2?'Ihre Antwort':'Transcript or speaking notes'];
  return `<div class="exam-pair pair"><div class="passage" lang="de"><h3>${esc(s.label)}</h3><p>${esc(s.prompt)}</p><ul>${s.points.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><strong>${esc(s.range)}</strong></div>
   <div>${m===3&&!prep?`<div class="p-actions">${btn('mic','● Record voice')}<span id="audio-slot"></span></div><p class="small">Stop recording before leaving the part. The clip stays in this tab for optional AI feedback after submission.</p>`:''}
   ${m===3&&!prep&&draft.notes[shown]?'<details class="proof" open><summary>Preparation notes</summary><p>'+esc(draft.notes[shown])+'</p></details>':''}
   ${inputs.map((x,j)=>{
    const k=fieldKey(shown,j),v=prep?draft.notes[shown]:draft.ans[m][k];
    return `<label class="response">${esc(x)}${s.fields?`<input type="text" data-mock-item="${k}" value="${esc(v)}" autocomplete="off">`:`<textarea lang="de" spellcheck="false" data-mock-item="${k}" class="writing-area">${esc(v)}</textarea><span id="response-count">${countWords(v||'')} Wörter</span>`}</label>`
   }).join('')}</div></div>`
 }
 function answered(p,m,i){
   const part=p.sections[m][i],start=m<2?offset(p,m,i):fieldKey(i,0),total=m<2?part.blocks.flatMap(b=>b.qs).length:part.fields?.length||1;
   let filled=draft.ans[m].slice(start,start+total).filter(x=>Number.isInteger(x)||String(x??'').trim()).length;
   return filled+' / '+total
 }
 function running(p){
  const m=draft.m,sec=p.sections[m],s=sec[shown],prep=draft.stage==='prep';
  return `<section class="panel question-panel"><div class="mock-clock"><strong>${p.level} · ${pad(p.num)} / ${prep?'Vorbereitung':modules[m]}</strong><b id="paper-time">${fmtDuration(Math.ceil((draft.end-Date.now())/1000))}</b></div>
  <div class="paper-tabs">${sec.map((t,i)=>`<button data-paper="part" data-v="${i}" aria-pressed="${shown===i}">Teil ${i+1}<small id="filled-${i}">${prep?'Notes':answered(p,m,i)}</small></button>`).join('')}</div>
  <h3 class="part-title">${esc(s.label)}</h3>
  ${m<2?drawQuestions(p,m,s):freeTask(s,m)}
  <div class="p-actions bottom-actions">${btn('list','Save & exit')}${shown>0?btn('part','← Back',shown-1):''}${shown<sec.length-1?go('part','Next part →',shown+1):go('finish',prep?'Start speaking →':'Submit '+modules[m]+' →')}</div>
  <small>The timer continues outside this screen.</small></section>`
 }

 function review(d){
  const p=get(d),s=score(d,p),runs=allFor(d.level,d.num),idx=runs.findIndex(x=>x.id===d.id);
  const prev=idx>0?score(runs[idx-1],p):null;
  const totals=runs.map(r=>score(r,p).hits);
  return `<div class="p-header"><span class="cap">${d.level} · Mock ${pad(d.num)} · ${esc(dateFmt(d.date))}</span>${btn('list','All mocks')}</div>
   <section class="paper-summary"><div><span class="cap">Reading + listening</span><h2>${s.hits} / ${s.total} correct</h2><p>${prev?'Previous '+prev.hits+' · Change '+(s.hits-prev.hits>0?'+':'')+(s.hits-prev.hits):'First attempt'} · Best ${Math.max(...totals)} · Mean ${(totals.reduce((a,b)=>a+b,0)/totals.length).toFixed(1)}</p></div>${go('open','Retake →',d.num)}</section>
   <p class="notice">Practice counts only. No certificate grade. Review writing and speaking yourself or send individual responses to Gemini. Open each module for evidence and examples.</p>
   ${p.sections.map((sec,m)=>{
    const r=s.res[m];let index=0;
    return `<details class="proof module-review" ${m===0?'open':''}><summary>${modules[m]} · ${r?r.hits+' / '+r.total:'Self-review'}</summary>
    ${sec.map((part,i)=>{
      if(m>1){
        const values=Array.from({length:part.fields?.length||1},(_,j)=>d.ans[m][fieldKey(i,j)]||'');
        const tips=getGrammarTips(values.join(' '));
        return `<h3>${esc(part.label)}</h3><p>${esc(part.prompt)}</p><h4>Your response</h4>${values.map((v,j)=>`<p>${part.fields?esc(part.fields[j][0])+' → ':''}${esc(v||'—')}</p>`).join('')}<p>${countWords(values.join(' '))} words · ${esc(part.range)}</p>
        <ul>${[...part.points,...tips].map(x=>'<li>'+esc(x)+'</li>').join('')}</ul>${examiner.link({level:d.level,skill:m===2?'writing':'speaking',source:'Mock '+pad(d.num)+' · '+part.label,part,answer:values.some(Boolean)?values.map((v,j)=>part.fields?((j+1)+'. '+v):v).join('\n'):'',id:d.id,index:i})}<h4>Compare with this example or opening</h4><p lang="de">${esc(part.model)}</p>`
      }
      return `<h3>Teil ${i+1} · ${esc(part.label)}</h3>`+part.blocks.map(b=>`<details class="proof"><summary>${m?'Audio transcript':'Original text'}</summary><p lang="de">${esc(b.text)}</p></details>`+
       b.qs.map(q=>{const a=d.ans[m][index++],ok=a===q.key;return `<div class="feedback-item ${ok?'correct':'incorrect'}"><b>${ok?'✓':'✕'} ${index}. ${esc(q.prompt)}</b><p>Your answer · ${esc(q.opts[a]??'Skipped')}<br>Correct · ${esc(q.opts[q.key])}</p><div class="feedback-reason">${esc(q.why)}</div></div>`}).join('')).join('')
    }).join('')}</details>`
   }).join('')}`
 }
 function halt(){
  voiceToken++;
  try{window.speechSynthesis?.cancel()}catch{}
 }
 function stop(){
  halt();pending=false;
  if(recording?.state==='recording'){recording.stop()}
  stream?.getTracks().forEach(t=>t.stop());stream=null;recording=null;
  if(clipURL)URL.revokeObjectURL(clipURL);clipURL=null
 }
 async function record(){
  if(recording?.state==='recording'){recording.stop();return}
  if(pending)return;
  if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==='undefined')return toast('Recording unavailable. Use HTTPS or type your transcript.');
  const slot=document.querySelector('#audio-slot'),button=document.querySelector('[data-paper="mic"]');
  try{
   pending=true;const src=await navigator.mediaDevices.getUserMedia({audio:true});
   if(!slot?.isConnected){src.getTracks().forEach(t=>t.stop());return}
   const captureId=draft.id,partIndex=shown;stream=src;const rec=recording=new MediaRecorder(src),parts=[];
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
   rec.onstop=()=>{
    src.getTracks().forEach(t=>t.stop());examiner.saveClip(captureId,partIndex,new Blob(parts,{type:rec.mimeType}));if(!slot.isConnected)return;
    if(clipURL)URL.revokeObjectURL(clipURL);
    clipURL=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}));
    slot.innerHTML=`<audio controls src="${clipURL}"></audio><a download="my-speaking-practice.${rec.mimeType.includes('mp4')?'mp4':'webm'}" href="${clipURL}">Download</a>`;
    button.textContent='● Record again'
   };
   rec.start();button.textContent='■ Stop recording'
  }catch{stop();toast('Microphone unavailable. You can type your response.')}finally{pending=false}
 }
 function play(j){
  if(!window.speechSynthesis||typeof SpeechSynthesisUtterance==='undefined')return toast('Audio unavailable. Use a browser with a German speech voice.');
  halt();
  const trial=j===-1,s=get().sections[1][shown],k=shown+'-'+j,owner=draft;
  const text=trial?'Guten Tag. Dies ist ein Test der deutschen Stimme.':s.blocks[j].text;
  const button=document.querySelector('#track-'+j),token=voiceToken;
  function refresh(){save();if(button){button.disabled=draft.plays[k]>=s.plays;button.textContent='▶ Play · '+(s.plays-draft.plays[k])+' left'}}
  if(!trial){
   const used=draft.plays[k]||0;if(used>=s.plays)return;
   draft.plays[k]=used+1;refresh()
  }
  const voices=window.speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));
  const queue=text.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean);
  let failed=false;
  function fail(){
   if(failed||token!==voiceToken||owner!==draft)return;
   failed=true;if(!trial){draft.plays[k]--;refresh()}
   toast('Could not play German audio. Check your device voice. The play has been restored.')
  }
  function next(){
   if(token!==voiceToken||!queue.length||failed)return;
   player=new SpeechSynthesisUtterance(queue.shift());player.lang='de-DE';
   if(voices.length)player.voice=voices.find(v=>v.lang==='de-DE')||voices[0];
   player.rate=1;player.onend=next;player.onerror=fail;
   try{window.speechSynthesis.speak(player)}catch{fail()}
  }next()
 }
 function leave(){clearInterval(timer);stop()}
 function writeResults(){
   if(!put(hist,results))toast('Storage full. Export your results before closing the page.')
 }
 function advance(expired=false){
   stop();shown=0;draft.part=0;
   if(draft.stage==='prep'){
    draft.stage='running';draft.end=(expired?draft.end:Date.now())+get().times[3]*60000;save();return
   }
   if(draft.m===3){
    const d={...draft,date:new Date().toISOString(),stage:'done'};
    selected=d;results=results.filter(x=>x.id!==d.id).concat(d).slice(-300);writeResults();
    draft=null;page='review';save();return
   }
   draft.m++;draft.stage='ready';draft.expired=expired;draft.end=null;save()
 }
 function check(){
   let changed=false;
   while(draft&&draft.stage!=='ready'&&Date.now()>=draft.end){advance(true);changed=true}
   return changed
 }
 function draw(){
  leave();if(page==='exam')check();
  if(page==='exam'&&draft){
   const p=get();shown=draft.part;
   if(draft.stage==='ready')return ready(p);
   timer=setInterval(()=>{
    if(check()){rerender();return}
    const node=document.querySelector('#paper-time');if(node)node.textContent=fmtDuration(Math.ceil((draft.end-Date.now())/1000))
   },300);
   return running(p)
  }
  return page==='review'&&selected?review(selected):home()
 }
 let rerender=()=>{};
 function click(el,refresh){
  rerender=refresh;
  const {paper:a,v}=el.dataset;
  if(page==='exam'&&check()){refresh();return}
  if(a==='list')page='list';
  if(a==='resume'&&draft)page='exam';
  if(a==='review'){selected=results.find(d=>d.id===v);page='review';if(selected){state.level=selected.level;put('deutschpath_level_v1',state.level)}}
  if(a==='open'){
   if(draft&&!confirm('Replace your unfinished full mock? Your completed attempts will stay saved.'))return;
   draft={id:'paper-'+Date.now(),date:new Date().toISOString(),level:state.level,num:Number(v),stage:'ready',part:0,m:0,ans:[[],[],[],[]],notes:[],plays:{}};save();page='exam'
  }
  if(a==='begin'&&draft?.stage==='ready'){
   const t=get().times;draft.stage=draft.m===3&&t[4]?'prep':'running';
   draft.end=Date.now()+60000*t[draft.stage==='prep'?4:draft.m];save()
  }
  if(a==='finish'){
   if(!confirm(draft.stage==='prep'?'End preparation and start speaking?':'Submit this module? Skipped questions count as incorrect. You cannot return to this module.'))return;
   if(!check())advance()
  }
  if(a==='discard'&&confirm('Discard this full mock draft?')){draft=null;save();page='list'}
  if(a==='part'){draft.part=Number(v);save()}
  if(a==='play'||a==='sound')return play(a==='sound'?-1:Number(v));
  if(a==='silence')return halt();
  if(a==='mic')return record();
  refresh()
 }
 function input(el){
  if(!draft||check()){rerender();return}
  const k=Number(el.dataset.mockItem),m=draft.m;
  if(draft.stage==='prep')draft.notes[shown]=el.value;
  else draft.ans[m][k]=m<2?Number(el.value):el.value;
  save();
  const count=document.querySelector('#response-count');if(count)count.textContent=countWords(el.value)+' Wörter';
  const filled=document.querySelector('#filled-'+shown);if(filled&&draft.stage!=='prep')filled.textContent=answered(get(),m,shown)
 }
 function merge(data){
  const seen=new Set(results.map(x=>x.id));let added=0;
  valid(data).forEach(d=>{if(!seen.has(d.id)){results.push(d);seen.add(d.id);added++}});
  results.sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));results=results.slice(-300);writeResults();return added
 }
 return {banner,log,draw,click,input,leave,merge,exportData:()=>results,reset:()=>{page='list'},bind:fn=>{rerender=fn}}
}

