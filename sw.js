// The Pages build substitutes a commit-specific version so every deployment refreshes assets.
const CACHE_PREFIX = 'true-detective:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + 'v24-340832d81f2efd38';
const FILES = [
  './', './index.html', './splash.mp4', './styles.css', './game.js', './manifest.webmanifest',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png',
  './assets/wordmark-en.svg', './assets/wordmark-fa.svg', './assets/brand-mark-v1.png', './assets/red-winter-cover-v23.png',
  './assets/garbo-v24.png', './assets/nickel-v23.png', './assets/argo-v23.png',
  './assets/fonts/Vazirmatn-Regular.ttf', './assets/fonts/Vazirmatn-Bold.ttf',
  './assets/fonts/Vazirmatn-Black.ttf'
];
const URLS = new Set(FILES.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(path => new Request(new URL(path, self.registration.scope), {cache: 'reload'})));
  })());
});
// The new worker waits until all old game windows close, protecting active rounds.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestURL = new URL(event.request.url);
  if (requestURL.origin !== self.location.origin || !requestURL.href.startsWith(self.registration.scope)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(caches.open(CACHE).then(cache => cache.match('./index.html')).then(response => response || fetch(event.request)));
  } else if (URLS.has(requestURL.href)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request)).then(response => response || fetch(event.request)));
  }
});
