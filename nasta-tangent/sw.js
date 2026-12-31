/* Fetches fresh files when online and falls back to the saved copy when offline. */
const C='nasta-tangent-1',F=['./','manifest.json','icon-192.png','icon-512.png','bodoni-moda-latin-600-normal.woff2','figtree-latin-400-normal.woff2','figtree-latin-600-normal.woff2','figtree-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nasta-tangent-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(async()=>await caches.match(q,{ignoreSearch:true})||(q.mode=='navigate'?caches.match('./'):Response.error())))});
