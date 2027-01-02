// Offline shell + user-visible updates (ADR-020): a new worker waits
// until the user accepts the update prompt; it never force-reloads
// over unsaved work and never serves a stale shell forever.
const CACHE="hengin-v76";
self.addEventListener("install",e=>{e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 let assets=[]; try{assets=await (await fetch("./precache.json")).json();}catch{}
 // wasm precached explicitly: it is fetched at runtime, and on a first
 // visit that fetch can precede SW control, so runtime caching alone
 // would leave an install-then-offline reopen without the engine core.
 await c.addAll(["./","./index.html","./manifest.webmanifest","./icons/icon.svg","./icons/icon-192.png","./icons/icon-512.png","./screenshots/app.png","./wasm/engine_core.wasm",...assets]);
 // First install activates immediately; an update waits for the
 // user's Reload tap (SKIP_WAITING message from the app).
 if(!self.registration.active)await self.skipWaiting();
})());});
self.addEventListener("message",e=>{
 if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(
 caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k!==CACHE)
   .map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||e.request.headers.has("authorization")||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(res=>{
   if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}
   return res;
 }).catch(()=>caches.match(e.request).then(h=>h||caches.match("./index.html"))));});
