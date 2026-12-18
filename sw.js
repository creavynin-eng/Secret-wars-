const V="mcr-v2",P="mcr-pages";
const SH=["./","index.html","style.css","app.js","library.js","manifest.webmanifest","icon-192.png","icon-512.png",...[1,2,3,4,5].map(i=>`bg${i}.webp`),...Array.from({length:10},(_,i)=>`sw0${i}-cover.webp`)];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SH)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V&&n!=P).map(n=>caches.delete(n)))).then(()=>clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(/\/sw\d+-\d{3}\.webp/.test(e.request.url)?P:V).then(c=>c.put(e.request,cp))}return res})))});
