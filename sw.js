/* Seite auch ohne Netz öffnen: immer zuerst aus dem Netz, sonst der letzte Stand. Nur Programm, keine Daten. */
const C="einkauf-1",D=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(D)));skipWaiting()});
addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;e.respondWith(fetch(q.url,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match("./"))))});
