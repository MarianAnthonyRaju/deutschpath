const CACHE='deutschpath-v5.2';
const CORE=['./','./styles.css','./app.js','./data.js','./extra-sets.js','./studio.js','./papers.js','./examiner.js','./mocks.js','./icon.svg','./manifest.webmanifest'];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('deutschpath-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.pathname.startsWith('/api/'))return;
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
   const key=u.pathname.endsWith('/index.html')?'./':e.request;
   return (await c.match(key))||fetch(e.request)
 }));
});
