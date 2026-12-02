/* 여백 PWA: network-first for app code, cached fallback for offline writing. */
const CACHE_NAME='yeobaek-pwa-v3-20261202';
const APP_ASSETS=['./','./index.html','./style.css','./app.js','./config.js','./docx.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./README.html'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('yeobaek-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 const base=new URL(self.registration.scope);
 if(!url.pathname.startsWith(base.pathname))return;
 event.respondWith(fetch(req).then(response=>{
   if(response.ok&&response.type==='basic'){
     const copy=response.clone();
     caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)).catch(()=>{});
   }
   return response;
 }).catch(async()=>{
   const cached=await caches.match(req);
   if(cached)return cached;
   if(req.mode==='navigate')return caches.match('./index.html');
   return Response.error();
 }));
});
