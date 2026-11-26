const C="grooves-v1",J="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(A);try{await c.add(J)}catch(_){}}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!="GET")return;
 const keep=res=>{const u=new URL(r.url);if(res.ok&&(u.origin==location.origin||r.url==J)){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 if(r.mode=="navigate")e.respondWith(fetch(r).then(keep).catch(()=>caches.match("index.html")));
 else e.respondWith(caches.match(r).then(h=>h||fetch(r).then(keep)));
});
