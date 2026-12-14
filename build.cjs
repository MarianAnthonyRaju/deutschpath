const fs=require('node:fs');
const verify=require('./tests/verify.cjs');
const scripts=['data.js','extra-sets.js','studio.js','papers.js','examiner.js','mocks.js','app.js'];
const assets=['index.html','manifest.webmanifest','icon.svg','styles.css','sw.js',...scripts];
async function build(){
 const read=name=>fs.readFileSync(name,'utf8');
 require('./tests/papers.cjs')(read('papers.js'));
 await require('./tests/examiner.cjs')();
 const results=await verify(scripts.map(read));
 console.log('DeutschPath checks passed',results);
 const html=read('index.html');
 for(const file of [...scripts,'icon.svg','manifest.webmanifest','styles.css']){
   if(!html.includes('./'+file))throw Error('Missing reference '+file);
 }
 JSON.parse(read('manifest.webmanifest'));
 fs.mkdirSync('dist',{recursive:true});
 for(const file of assets)fs.copyFileSync(file,'dist/'+file);
 fs.writeFileSync('dist/_routes.json',JSON.stringify({version:1,include:['/api/examiner'],exclude:[]}));
 console.log('Ready to publish '+assets.length+' files from dist');
}
build().catch(error=>{console.error(error);process.exitCode=1});
