// Keeps a copy of the app on the phone, so it opens without internet. Online, the newest version is used.
const C='vocab-14',CORE=['./','index.html','data/words.json','data/extra.json','manifest.webmanifest','assets/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(location.origin)||u.startsWith('https://fonts.')))return;
 e.respondWith(fetch(e.request.mode==='navigate'?new Request(e.request,{cache:'no-cache'}):e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
