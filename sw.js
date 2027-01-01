// Release-specific, scope-specific and atomic offline shell.
const CACHE_PREFIX = 'tarot-ashen-' + self.registration.scope + '-';
const CACHE_NAME = CACHE_PREFIX + 'v39-1';
const APP_SHELL = [
 './index.html','./assets/css/style.css','./assets/css/ashen-crown.css?v=39',
 './assets/js/ashen-crown.js?v=39','./assets/js/app.js?v=39',
 './assets/js/scenes-data.js',
 './vendor/hash-wasm-argon2.min.js','./manifest.webmanifest','./icon.svg',
 './assets/js/cards-majors.js','./assets/js/cards-wands.js','./assets/js/cards-cups.js',
 './assets/js/cards-swords.js','./assets/js/cards-pentacles.js','./assets/js/cards-alt1.js','./assets/js/cards-alt2.js','./assets/js/cards-alt3.js','./assets/js/cards-alt4.js'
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
