/* Chefbüro: App-Hülle offline verfügbar (Netz zuerst, sonst Zwischenspeicher) */
const V='chefbuero-4.3',D=['./','index.html','app.js','live.js','office3d.js','three.min.js','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(D)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(q=>q.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
