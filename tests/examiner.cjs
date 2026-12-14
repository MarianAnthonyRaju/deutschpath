const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {randomUUID,webcrypto}=require('node:crypto');
module.exports=async function testExaminer(){
 const source=readFileSync('functions/api/examiner.js','utf8');
 const env={GEMINI_API_KEY:randomUUID(),EXAMINER_PASSWORD:randomUUID()+'ö'};
 const origin='https://examiner.example',endpoint=origin+'/api/examiner';
 const item={points:18,reason:'Evidence'};
 const report={
  assessable:true,summary:'Check the case.',task:item,vocabulary:item,grammar:item,structure:item,
  transcript:'Ich fahre mit der Bus.',improved:'Ich fahre mit dem Bus.',nextStep:'Use mit.',
  followUp:'Wohin fahren Sie?',pronunciation:'Mostly clear.',fluency:'Brief pause.',
  corrections:[{original:'mit der Bus',revision:'mit dem Bus',explanation:'Dative after mit.'}]
 };
 const payload={level:'A2',skill:'writing',answer:report.transcript,task:'Wie fahren Sie?',question:'',history:[]};
 let calls=0,output=report,providerStatus=200,sent;
 const simulated=async(url,init)=>{
  calls++;sent={url,...init};
  if(Array.isArray(providerStatus))return new Response('',{status:providerStatus.shift()});
  if(providerStatus!==200)return new Response(env.GEMINI_API_KEY,{status:providerStatus});
  return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(output)}]}}]})
 };
 const run=new Function('fetch','crypto',source.replace('export async function','async function')+'\nreturn onRequest;')(simulated,webcrypto);
 async function check(status,body,config=env,headers={}){
  const request=new Request(endpoint,body===undefined?{}:{method:'POST',headers:{
   origin,'x-examiner-access':encodeURIComponent(env.EXAMINER_PASSWORD),'content-type':'application/json',...headers
  },body:JSON.stringify(body)});
  const res=await run({request,env:config});
  assert.equal(res.status,status);
  assert.match(res.headers.get('cache-control'),/no-store/);
  const raw=await res.text();
  assert(!raw.includes(env.GEMINI_API_KEY)&&!raw.includes(env.EXAMINER_PASSWORD));
  return JSON.parse(raw)
 }
 assert.equal((await check(200,undefined,{})).ready,false);
 assert.equal((await check(200,undefined,env)).ready,true);
 await check(503,payload,{...env,EXAMINER_PASSWORD:'short'});
 await check(503,payload,{...env,EXAMINER_PASSWORD:env.GEMINI_API_KEY});
 await check(403,payload,env,{origin:'https://other.example'});
 await check(401,payload,env,{'x-examiner-access':'wrong'});
 await check(415,payload,env,{'content-type':'text/plain'});
 await check(413,payload,env,{'content-length':'19000000'});
 for(const diff of [{level:'A3'},{answer:' '},{answer:'x'.repeat(9001)},{history:[null]},{skill:'speaking',answer:'',audio:'aaaa'.repeat(300)}])
  await check(400,{...payload,...diff});
 assert.equal(calls,0);
 const writing=await check(200,payload,env,{'content-length':String(Buffer.byteLength(JSON.stringify(payload)))});
 assert.equal(sent.redirect,'manual');
 const session=async(action,pass='',cookie='')=>run({env,request:new Request(endpoint,{method:'POST',headers:{origin,'x-examiner-session':action,'x-examiner-access':pass,cookie}})});
 assert.equal((await session('remember','bad')).status,401);
 const logged=await session('remember',encodeURIComponent(env.EXAMINER_PASSWORD));
 const hdr=logged.headers.get('set-cookie');
 for(const v of ['HttpOnly','SameSite=Strict','Secure','Max-Age=2592000'])assert(hdr.includes(v));
 const cookie=hdr.split(';')[0];
 const reload=await run({env,request:new Request(endpoint,{headers:{cookie}})});
 assert.equal((await reload.json()).remembered,true);
 const noPass={'x-examiner-access':'',cookie};
 await check(200,payload,env,noPass);
 await check(401,payload,env,{...noPass,cookie:cookie.slice(0,-1)+(cookie.endsWith('a')?'b':'a')});
 await check(401,payload,{...env,EXAMINER_PASSWORD:randomUUID()},noPass);
 const logout=await session('lock','',cookie);
 assert.match(logout.headers.get('set-cookie'),/Max-Age=0/);
 await check(401,payload,env,{'x-examiner-access':''});
 providerStatus=302;
 assert.equal((await check(502,payload)).error,'provider_redirect');
 providerStatus=200;
 assert.equal(writing.score,72);assert.equal(writing.followUp,'');assert.equal(writing.transcript,'');
 assert.equal(sent.headers['x-goog-api-key'],env.GEMINI_API_KEY);
 assert(!sent.body.includes(env.EXAMINER_PASSWORD)&&!sent.url.includes(env.GEMINI_API_KEY));
 const spoken={...payload,skill:'speaking',language:'te'};
 const typed=await check(200,spoken);
 assert.equal(typed.pronunciation,'');assert.equal(typed.fluency,'');assert.equal(typed.followUp,report.followUp);
 assert.equal(JSON.parse(JSON.parse(sent.body).contents[0].parts[0].text).feedbackLanguage,'Telugu');
 const clip=Buffer.alloc(32044);
 clip.write('RIFF');clip.write('WAVEfmt ',8);clip.write('data',36);
 for(const [pos,value] of [[4,32036],[16,16],[24,16000],[28,32000],[40,32000]])clip.writeUInt32LE(value,pos);
 for(const [pos,value] of [[20,1],[22,1],[32,2],[34,16]])clip.writeUInt16LE(value,pos);
 const recorded={...spoken,answer:'',audio:clip.toString('base64')};
 const audio=await check(200,recorded);
 assert.equal(audio.pronunciation,report.pronunciation);
 assert.equal(JSON.parse(sent.body).contents[0].parts[1].inlineData.data,recorded.audio);
 output={assessable:false,summary:'Please try again.'};
 assert.equal((await check(200,recorded)).score,undefined);
 output={...report,grammar:{...item,points:26}};
 await check(502,payload);
 const previous=calls;
 providerStatus=[503,503];
 const busy=await check(502,payload);
 assert.equal(busy.error,'busy');assert.equal(busy.providerStatus,503);
 assert.equal(calls,previous+2);
 providerStatus=404;assert.equal((await check(502,payload)).error,'model');
 providerStatus=429;assert.equal((await check(429,payload)).error,'quota');
 providerStatus=403;assert.equal((await check(502,payload)).error,'provider_setup');
 console.log('Examiner checks passed with simulated Gemini responses')
};
