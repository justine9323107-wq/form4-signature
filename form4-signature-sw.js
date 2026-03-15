const CACHE_NAME = 'form4-signature-pwa-v1';
const ASSETS = [
  './mobile_pwa_form4.html',
  './form4-signature-manifest.json',
  './form4-signature-icon-192.png',
  './form4-signature-icon-512.png'
];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request).catch(() => caches.match('./mobile_pwa_form4.html')))
  );
});
