const CACHE_NAME = 'hnag-v13';
const PRECACHE_URLS = [
  './',
  './index.html',
  './an-sang.html',
  './data/breakfast-hcmc.json',
  './site.webmanifest',
  './assets/favicon.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/og-image.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => /^hnag-v[0-9]+$/.test(k) && k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  const isDocOrData = req.mode === 'navigate' || /\.(html|json|webmanifest)$/i.test(url.pathname);
  if (isDocOrData) {
    // Network-first so menu/data updates show up right away, fallback to cache offline
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.open(CACHE_NAME).then(c => c.match(req).then(m => m || c.match('./index.html'))))
    );
    return;
  }

  // Cache-first for static images/icons
  event.respondWith(
    caches.open(CACHE_NAME).then(c => c.match(req)).then(cached => cached || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
