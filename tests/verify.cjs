// Runs against the actual site scripts. Browser services are simulated for these checks.
async function verify(sources) {
 const assert=(ok,why)=>{if(!ok)throw new Error(why)};
 const store=new Map(),nodes={},heard=[],saved=[];
 const node=()=>({classList:{add(){},remove(){},toggle(){}},addEventListener(){},click(){},remove(){}});
 const document={querySelector:s=>nodes[s]??=node(),querySelectorAll:()=>[],createElement:node,body:{appendChild(){}}};
 const localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
 const speechSynthesis={speak:u=>heard.push(u),cancel(){},getVoices:()=>[{lang:'de-DE'}]};
 const noop=()=>{};
 const env={window:{addEventListener:noop,scrollTo:noop,speechSynthesis},localStorage,document,navigator:{},speechSynthesis,SpeechSynthesisUtterance:class{constructor(text){this.text=text}},confirm:()=>true,clearInterval:noop,setInterval:noop,setTimeout:noop,clearTimeout:noop,Blob:class{constructor(parts){saved.push(JSON.parse(parts[0]))}},URL:{createObjectURL:()=>'',revokeObjectURL:noop}};
 const boot=()=>{
   const app=sources.at(-1).replace(/\}\)\(\);\s*$/, 'return {state,bank,render,renderPractice,renderExam,renderHistory,renderResult,addAnswer,handleInput,playSpeech,getGrammarTips,nextStep,prevStep,saveSession,startExam,exportData,importData,optionOrder,validResult,results:()=>history};})();');
   return Function(...Object.keys(env),sources.slice(0,-1).join('\n')+'\nreturn '+app)(...Object.values(env))
 };
 let h=boot(),s=h.state;
 const unique=new Set(),materials=new Set();let pages=0,questions=0;
 for(const [level,sets] of Object.entries(h.bank)){
   s.level=level;h.render();
   assert(sets.length===11&&h.renderPractice().includes('data-index="10"'),level);
   for(const [index,set] of sets.entries()){
     h.startExam(index,'full');
     for(const m of ['reading','listening']){
       const d=set[m],html=h.renderExam();
       if(!set.mixed){assert(!materials.has(d.text),'Duplicate text');materials.add(d.text)}
       assert(html.includes('data-answer-for="0"'),'No first question');
       if(m==='listening'){
         for(const [i,p] of (d.parts||[d]).entries()){
           assert(!html.includes(p.text.slice(0,26)),'Transcript exposed');h.playSpeech(i);
           assert(heard.at(-1).text===p.text&&heard.at(-1).lang==='de-DE','Audio source')
         }
       }
       for(const [i,q] of d.questions.entries()){
         if(!set.mixed){questions++;unique.add(q.q)}
         assert(q.why&&q.q&&q.options[q.correct]&&new Set(q.options).size===q.options.length,'Question '+q.q);
         const order=h.optionOrder(q);
         assert(order.includes(q.correct)&&new Set(order).size===q.options.length,'Option order');
         h.addAnswer(m,i,q.correct);
       }
       assert(h.renderExam().split(' checked').length-1===d.questions.length,'Selection state');h.nextStep();
     }
     for(const m of ['writing','speaking']){
       const d=set[m];assert(d.model&&d.points.length===d.keywords.length&&d.min>0,'Free response');
       h.handleInput({target:{matches:()=>false,id:'free-answer',value:d.model}});
       if(m==='speaking'){h.prevStep();assert(s.active.answers.writing===set.writing.model,'Draft');h.nextStep()}
       h.nextStep();
     }
     const r=h.results().at(-1);
     assert(r.scores.reading===100&&r.scores.listening===100&&r.questionReviews.every(x=>x.ok),'Score');
     assert(h.validResult(r)&&h.renderResult().includes('Full transcript')&&r.freeFeedback.writing.words>0,'Review');
     pages++;
   }
 }
 assert(unique.size===432&&questions===432,'Unique bank size');
 s.level='B2';h.startExam(8,'reading');const q=h.bank.B2[8].reading.questions[0];h.addAnswer('reading',0,(q.correct+1)%q.options.length);
 const before=h.optionOrder(q).join();h=boot();s=h.state;
 assert(s.active.answers.reading[0]!==q.correct&&h.optionOrder(q).join()===before,'Resume');
 h.nextStep();assert(h.results().at(-1).total===0,'Misses and blanks');
 s.level='A1';h.startExam(0,'listening');s.speed=0.7;h.playSpeech();h.playSpeech();
 assert(heard.at(-1).rate===0.7,'Replay rate');h.addAnswer('listening',1,1);h.nextStep();
 assert(h.results().at(-1).total===33,'Partial score');
 h.startExam(0,'writing');h.handleInput({target:{matches:()=>false,id:'free-answer',value:'Ich fahre mit der Bus.'}});
 h=boot();assert(h.state.active.answers.writing==='Ich fahre mit der Bus.','Writing reload');h.nextStep();
 assert(h.renderResult().includes('mit dem Bus'),'Grammar rule');h.exportData();
 const data=saved.at(-1);
 h.state.level='B2';h.startExam(10,'full',true);assert(h.renderExam().includes('left'),'Timer');
 h.nextStep();h.prevStep();assert(h.state.active.step===1,'Lock previous section');
 const played=heard.length;h.playSpeech(0);h.playSpeech(0);h=boot();h.playSpeech(0);
 assert(heard.length===played+2&&heard.at(-1).rate===1,'Replay limit after reload');
 h.playSpeech(1);assert(heard.length===played+3,'Separate play counts');
 h.state.active=null;store.clear();h=boot();
 const file={text:async()=>JSON.stringify(data)};await h.importData(file);await h.importData(file);
 assert(h.results().length===pages+3,'Export/import');h.state.lang='te';h.render();h.renderHistory();
 return {questions,unique:unique.size,materials:materials.size,fourSkillRuns:pages,records:h.results().length,audioCalls:heard.length}
}

module.exports=verify;
