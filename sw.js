const CACHE_PREFIX = "tarot-archive-";
const CACHE_NAME = `${CACHE_PREFIX}vault-v17`;
const APP_SHELL = [
 "./index.html",
 "./assets/style.css",
 "./assets/app.js",
 "./vendor/hash-wasm-argon2.min.js",
 "./manifest.webmanifest",
 "./icon.svg",
 "./assets/cards-majors.js",
 "./assets/cards-wands.js",
 "./assets/cards-cups.js",
 "./assets/cards-swords.js",
 "./assets/cards-pentacles.js"
];
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await Promise.allSettled(APP_SHELL.map(url=>cache.add(url)));
  await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  if(request.mode==="navigate"){
   try{
    const response=await fetch(request);
    if(response&&response.ok)await cache.put("./index.html",response.clone());
    return response;
   }catch(error){return (await cache.match("./index.html"))||Response.error();}
  }
  const cached=await cache.match(request);
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response&&response.ok)await cache.put(request,response.clone());
   return response;
  }catch(error){return Response.error();}
 })());
});
