// Always loads the newest version when online, and the last saved copy when offline
const CACHE = 'reversi';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    const copy = res.clone();
    if (res.ok) e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
    return res;
  }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
