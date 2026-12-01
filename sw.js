/* Warehouse Master — offline support (service worker)
   Network first, so updates appear immediately when online; cached copy when offline.
   © Sayed Abdelghany | Supply Chain Excellence */
const CACHE = 'warehouse-master-v2';
const FILES = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/data.js', './js/core.js', './js/scenes.js', './js/games.js', './js/interactive.js', './js/sims.js',
  './js/lang-ar.js', './js/i18n.js', './js/effects.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});
