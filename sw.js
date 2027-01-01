/* работа без интернета: страница из сети, при сбое из памяти */
const C='moi-celi-8f05ffc2',F=['./','manifest.webmanifest','manrope-cyrillic.woff2','manrope-latin.woff2','zvezda2-180.png','zvezda2-192.png','zvezda2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('moi-celi-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),k=await c.match('./');const net=fetch(q).then(r=>{if(r.ok)c.put('./',r.clone());return r.ok||!k?r:k});if(!k)return net;return Promise.race([net.catch(()=>k),new Promise(y=>setTimeout(()=>y(k),3000))])})());return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
