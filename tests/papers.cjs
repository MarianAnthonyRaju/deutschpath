const assert=require('node:assert/strict');
module.exports=src=>{
 const P=Function(src+';return Papers')();
 const prompts=new Set(),texts=new Set(),tasks=new Set();
 const sizes=[15,20,30,30,30,30];
 const timings=[[25,20,20,15,0],[30,30,30,15,0],[65,40,60,15,15],[65,40,75,15,15],[65,40,75,20,20],[80,35,80,15,15]];
 P.levels.forEach((l,i)=>{
  for(let n=1;n<=10;n++){
   const p=P.make(l,n);
   assert.deepEqual(p,P.make(l,n));
   assert.deepEqual(p.times,timings[i]);
   assert(!JSON.stringify(p).includes('undefined'));
   for(const m of [0,1]){
    const count=p.sections[m].map(s=>s.blocks.flatMap(b=>b.qs).length);
    assert.deepEqual(count,P.formats[i][m]);
    assert.equal(count.reduce((a,b)=>a+b,0),sizes[i]);
    for(const part of p.sections[m]){
     if(m===1)assert([1,2].includes(part.plays));
     for(const b of part.blocks){
      assert(b.text&&!texts.has(b.text),b.text);
      texts.add(b.text);
      for(const q of b.qs){
       assert(!prompts.has(q.prompt),q.prompt);
       prompts.add(q.prompt);
       assert(q.opts.length>1&&q.why&&q.opts[q.key],q.prompt);
       assert.equal(new Set(q.opts).size,q.opts.length);
      }
     }
    }
   }
   for(const m of [2,3]){
    assert.equal(p.sections[m].length,(m===2?i===2:i<3)?3:2);
    for(const task of p.sections[m]){
     assert(task.model&&task.points.length>=2);
     tasks.add(task.prompt)
    }
   }
  }
 });
 assert.equal(prompts.size,3100);
 assert.equal(texts.size,980);assert.equal(tasks.size,280);
 console.log('Full mocks verified',{papers:60,questions:prompts.size,sourceBlocks:texts.size,distinctOpenPrompts:tasks.size})
};
