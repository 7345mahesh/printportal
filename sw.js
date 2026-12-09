const CACHE_NAME = 'printdesk-pro-v19';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './shared/core.css?v=19',
  './shared/utils.js?v=19',
  './tabs/passport-photo.js?v=19',
  './tabs/id-card.js?v=19',
  './tabs/school-id-card.js?v=19',
  './templates/id-backgrounds/manifest.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
