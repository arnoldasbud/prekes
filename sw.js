// Prekių rūšiuotojas – offline talpykla.
// Su internetu visada imam naujausią failą (ir atnaujinam talpyklą), be interneto – žaidžiam iš talpyklos.
// Tame pačiame adrese gyvena ir kiti žaidimai, todėl skaitom, rašom ir trinam tik savo („prekes-…“) talpyklas.
const PREFIX='prekes-',CACHE=PREFIX+'v13';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg'];
// žaidimo puslapis visada laikomas vienu raktu „./“ – kad be interneto neatsidarytų senesnė „index.html“ kopija
const keyOf=rq=>rq.mode==='navigate'||new URL(rq.url).pathname.endsWith('/index.html')?'./':rq;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const rq=e.request,u=new URL(rq.url);
  if(rq.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(rq).then(r=>{if(r.ok){const cp=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(keyOf(rq),cp)))}return r})
    .catch(()=>caches.open(CACHE).then(c=>c.match(keyOf(rq),{ignoreSearch:true}).then(r=>r||c.match('./')))));
});
