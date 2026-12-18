// Bump this version whenever any cached asset changes, otherwise offline
// users keep the old files forever. (Assets are network-first online, so a
// missed bump only affects offline launches — but that is the PWA's promise.)
const CACHE = 'ef-v12';
const ASSETS = ['./', 'index.html', 'flow-experience.css', 'flow-experience.js', 'exam-content-listening.js', 'exam-content-reading.js', 'exam-center.js', 'exam-center.css', 'manifest.json', 'icon-192.png', 'icon.png'];
const allowed = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
  // Cache assets one by one: cache.addAll() fails the WHOLE install if a
  // single asset 404s, which used to be able to brick offline mode entirely.
  event.waitUntil(caches.open(CACHE).then(cache => Promise.allSettled(
    ASSETS.map(path => cache.add(path))
  )).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  // Drop every previous cache version so devices never serve a stale page.
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !allowed.has(req.url) && req.mode !== 'navigate') return;
  if (!req.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(req);
      if (response.ok && allowed.has(req.url)) {
        await cache.put(req, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return await cache.match(req) || (req.mode === 'navigate' ? await cache.match('./') : Response.error()) || Response.error();
    }
  })());
});
