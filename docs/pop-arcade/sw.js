"use strict";
const name="pop-arcade-shell-v1";
const shell=["./","index.html","style.css","engine.js","app.js","icon.png","game-catalog.json"];
self.addEventListener("install",event=>event.waitUntil(caches.open(name).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("pop-arcade-shell-")&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET"||new URL(event.request.url).origin!==self.location.origin)return;
 const base=new URL("./",self.location.href);
 const route=new URL(event.request.url);
 if(!route.pathname.startsWith(base.pathname))return;
 if(event.request.mode==="navigate"){event.respondWith(fetch(event.request).catch(()=>caches.match(new URL("index.html",base))));return;}
 if(!shell.some(s=>new URL(s,base).pathname===route.pathname))return;
 event.respondWith(fetch(event.request).then(async response=>{if(response.ok){const cache=await caches.open(name);await cache.put(new URL(route.pathname,base),response.clone());}return response;}).catch(()=>caches.match(new URL(route.pathname,base))));
});
