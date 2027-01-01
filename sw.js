// Release-specific, scope-specific and atomic offline shell.
const CACHE_PREFIX = 'tarot-ashen-' + self.registration.scope + '-';
const CACHE_NAME = CACHE_PREFIX + 'v36-1';
const APP_SHELL = [
 './index.html','./assets/style.css','./assets/ashen-crown.css?v=36',
 './assets/ashen-crown.js?v=36','./assets/app.js?v=36',
 './assets/scenes-data.js',
 './vendor/hash-wasm-argon2.min.js','./manifest.webmanifest','./icon.svg',
 './assets/cards-majors.js','./assets/cards-wands.js','./assets/cards-cups.js',
 './assets/cards-swords.js','./assets/cards-pentacles.js'
];
const root = self.registration.scope;
const entry = new URL('./index.html', root).href;
const known = new Set(APP_SHELL.map(path => new URL(path,root).href));
self.addEventListener('install',event => {
 event.waitUntil((async () => {
   const cache = await caches.open(CACHE_NAME);
   try {
     await cache.addAll([...known].map(url => new Request(url,{cache:'reload'})));
   } catch (error) {
     await caches.delete(CACHE_NAME);
     throw error;
   }
   // Wait for old tabs to close instead of replacing their active release mid-session.
 })());
});
self.addEventListener('activate',event => {
 event.waitUntil((async () => {
   const keys = await caches.keys();
   await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
   await self.clients.claim();
 })());
});
self.addEventListener('fetch',event => {
 const req = event.request;
 if (req.method !== 'GET' || !req.url.startsWith(root)) return;
 const url = new URL(req.url);
 const isEntry = req.mode === 'navigate' && (url.pathname === new URL(root).pathname || url.pathname === new URL(entry).pathname);
 if (!isEntry && !known.has(url.href)) return;
 event.respondWith((async () => {
   const cache = await caches.open(CACHE_NAME);
   const key = isEntry ? entry : req;
   const cached = await cache.match(key);
   return cached || fetch(req);
 })());
});
