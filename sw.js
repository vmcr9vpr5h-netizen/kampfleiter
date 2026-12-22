// Legt die App beim ersten Laden vollständig auf dem Gerät ab.
const PRE='kampfleiter-',CACHE=PRE+'82f05f96b88c',DATEIEN=['./','index.html','manifest.webmanifest','symbol-180.png','symbol-192.png','symbol-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(DATEIEN.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!=CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode=='navigate'&&await c.match('index.html'))||fetch(e.request)))});
