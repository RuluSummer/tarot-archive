const CACHE_PREFIX = "tarot-archive-";
const CACHE_NAME = `${CACHE_PREFIX}vault-v15`;
const APP_SHELL = [
 "./index.html",
 "./vendor/hash-wasm-argon2.min.js",
 "./manifest.webmanifest",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./cards/chariot.webp",
 "./cards/cups-ace.webp",
 "./cards/cups-eight.webp",
 "./cards/cups-five.webp",
 "./cards/cups-four.webp",
 "./cards/cups-king.webp",
 "./cards/cups-knight.webp",
 "./cards/cups-nine.webp",
 "./cards/cups-page.webp",
 "./cards/cups-queen.webp",
 "./cards/cups-seven.webp",
 "./cards/cups-six.webp",
 "./cards/cups-ten.webp",
 "./cards/cups-three.webp",
 "./cards/cups-two.webp",
 "./cards/death.webp",
 "./cards/devil.webp",
 "./cards/emperor.webp",
 "./cards/empress.webp",
 "./cards/fool.webp",
 "./cards/hanged-man.webp",
 "./cards/hermit.webp",
 "./cards/hierophant.webp",
 "./cards/high-priestess.webp",
 "./cards/judgement.webp",
 "./cards/justice.webp",
 "./cards/lovers.webp",
 "./cards/magician.webp",
 "./cards/moon.webp",
 "./cards/pentacles-ace.webp",
 "./cards/pentacles-eight.webp",
 "./cards/pentacles-five.webp",
 "./cards/pentacles-four.webp",
 "./cards/pentacles-king.webp",
 "./cards/pentacles-knight.webp",
 "./cards/pentacles-nine.webp",
 "./cards/pentacles-page.webp",
 "./cards/pentacles-queen.webp",
 "./cards/pentacles-seven.webp",
 "./cards/pentacles-six.webp",
 "./cards/pentacles-ten.webp",
 "./cards/pentacles-three.webp",
 "./cards/pentacles-two.webp",
 "./cards/star.webp",
 "./cards/strength.webp",
 "./cards/sun.webp",
 "./cards/swords-ace.webp",
 "./cards/swords-eight.webp",
 "./cards/swords-five.webp",
 "./cards/swords-four.webp",
 "./cards/swords-king.webp",
 "./cards/swords-knight.webp",
 "./cards/swords-nine.webp",
 "./cards/swords-page.webp",
 "./cards/swords-queen.webp",
 "./cards/swords-seven.webp",
 "./cards/swords-six.webp",
 "./cards/swords-ten.webp",
 "./cards/swords-three.webp",
 "./cards/swords-two.webp",
 "./cards/temperance.webp",
 "./cards/tower.webp",
 "./cards/wands-ace.webp",
 "./cards/wands-eight.webp",
 "./cards/wands-five.webp",
 "./cards/wands-four.webp",
 "./cards/wands-king.webp",
 "./cards/wands-knight.webp",
 "./cards/wands-nine.webp",
 "./cards/wands-page.webp",
 "./cards/wands-queen.webp",
 "./cards/wands-seven.webp",
 "./cards/wands-six.webp",
 "./cards/wands-ten.webp",
 "./cards/wands-three.webp",
 "./cards/wands-two.webp",
 "./cards/wheel.webp",
 "./cards/world.webp"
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
