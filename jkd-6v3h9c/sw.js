const C="jkdash-20261231e",F=["./","index.html","app.bin","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("jkdash-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||!q.url.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(C);
try{const r=await Promise.race([fetch(q,{cache:"no-cache"}),new Promise((_,j)=>setTimeout(j,5000))]);if(r&&r.ok)c.put(q,r.clone());return r}
catch(x){const m=await c.match(q,{ignoreSearch:true});if(m)return m;return fetch(q)}})())});
