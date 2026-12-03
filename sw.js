const PREFIX = 'teplovozy-app-';
const CACHE = PREFIX + '08bb82e2f57a';
const SHELL = ["index.html", "manifest.webmanifest", "img-p-07.webp", "img-p-16.webp", "img-p-18.webp", "img2-b174.webp", "img2-b175.webp", "img2-b176.webp", "img2-b177.webp", "img2-b178.webp", "img2-b179.webp", "img2-b180.webp", "img2-b181.webp", "img2-b182.webp", "img2-b183.webp", "img2-b184.webp", "img2-b185.webp", "img2-b186.webp", "img2-b187.webp", "img2-b188.webp", "img2-b189.webp", "img2-b190.webp", "img2-b191.webp", "img2-b192.webp", "img2-b193.webp", "img2-b194.webp", "img2-b195.webp", "img2-b196.webp", "img2-b197.webp", "img2-b198.webp", "img2-b199.webp", "img2-b200.webp", "img2-b201.webp", "img2-b202.webp", "img2-b203.webp", "img2-b204.webp", "img2-b205.webp", "img2-b206.webp", "img2-b207.webp", "img2-b208.webp", "img2-b209.webp", "img2-b210.webp", "img2-b211.webp", "img2-b212.webp", "img2-b213.webp", "img2-b214.webp", "img2-b215.webp", "img2-b216.webp", "img2-b217.webp", "img2-b218.webp", "img2-b219.webp", "img2-b220.webp", "img2-b221.webp", "img2-b222.webp", "img2-b223.webp", "img2-b224.webp", "img2-hero.webp", "icons-icon-180.png", "icons-icon-192.png", "icons-icon-512.png"];
const SHELL_URLS = new Set(SHELL.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([...SHELL_URLS]))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(PREFIX) && key !== CACHE)
    .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return cache.match(new URL('index.html', self.registration.scope));
    }));
    return;
  }
  if (!SHELL_URLS.has(request.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => await cache.match(request) || fetch(request)));
});
