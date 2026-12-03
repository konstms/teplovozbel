const PREFIX = 'teplovozy-app-';
const CACHE = PREFIX + 'dda763d7ac64';
const SHELL = ["index.html", "legacy.html", "manifest.webmanifest", "docs-prikaz-1201-zima-2026.docx", "docs-rk-magdagachi-obluche-2026-chet.pdf", "docs-rk-magdagachi-urusha-2024-nechet.pdf", "docs-rk-obluche-chet.docx", "docs-rk-obluche-magdagachi-2026-nechet.pdf", "docs-rk-obluche-nechet.docx", "docs-rk-urusha-magdagachi-2024-chet.pdf", "docs-skorosti-mbo-2026.pdf", "docs-skorosti-pletevoz.docx", "docs-view-prikaz-1201-zima-2026.pdf", "docs-view-skorosti-pletevoz.pdf", "img2-b174.webp", "img2-b175.webp", "img2-b176.webp", "img2-b177.webp", "img2-b178.webp", "img2-b179.webp", "img2-b180.webp", "img2-b181.webp", "img2-b182.webp", "img2-b183.webp", "img2-b184.webp", "img2-b185.webp", "img2-b186.webp", "img2-b187.webp", "img2-b188.webp", "img2-b189.webp", "img2-b190.webp", "img2-b191.webp", "img2-b192.webp", "img2-b193.webp", "img2-b194.webp", "img2-b195.webp", "img2-b196.webp", "img2-b197.webp", "img2-b198.webp", "img2-b199.webp", "img2-b200.webp", "img2-b201.webp", "img2-b202.webp", "img2-b203.webp", "img2-b204.webp", "img2-b205.webp", "img2-b206.webp", "img2-b207.webp", "img2-b208.webp", "img2-b209.webp", "img2-b210.webp", "img2-b211.webp", "img2-b212.webp", "img2-b213.webp", "img2-b214.webp", "img2-b215.webp", "img2-b216.webp", "img2-b217.webp", "img2-b218.webp", "img2-b219.webp", "img2-b220.webp", "img2-b221.webp", "img2-b222.webp", "img2-b223.webp", "img2-b224.webp", "img2-hero.webp", "img2-plet-p1.webp", "img2-plet-p2.webp", "img2-plet-p3.webp", "img2-plet-p4.webp", "img2-rk3-01.webp", "img2-rk3-02.webp", "img2-rk3-03.webp", "img2-rk3-04.webp", "img2-rk3-05.webp", "img2-rk3-06.webp", "img2-rk3-07.webp", "img2-rk3-08.webp", "img2-rk3-09.webp", "img2-rk3-10.webp", "img2-rk3-11.webp", "img2-rk3-12.webp", "img2-rk3-13.webp", "img2-rk4-01.webp", "img2-rk4-02.webp", "img2-rk4-03.webp", "img2-rk4-04.webp", "img2-rk4-05.webp", "img2-rk4-06.webp", "img2-rk4-07.webp", "img2-rk4-08.webp", "img2-rk4-09.webp", "img2-rk4-10.webp", "img2-rk4-11.webp", "img2-rk4-12.webp", "img2-rk4-13.webp", "img2-skor-p1.webp", "img2-skor-p2.webp", "pdfjs-LICENSE", "pdf.min.mjs", "pdf.worker.min.mjs", "FoxitDingbats.pfb", "FoxitFixed.pfb", "FoxitFixedBold.pfb", "FoxitFixedBoldItalic.pfb", "FoxitFixedItalic.pfb", "FoxitSerif.pfb", "FoxitSerifBold.pfb", "FoxitSerifBoldItalic.pfb", "FoxitSerifItalic.pfb", "FoxitSymbol.pfb", "LiberationSans-Bold.ttf", "LiberationSans-BoldItalic.ttf", "LiberationSans-Italic.ttf", "LiberationSans-Regular.ttf", "pdfjs-LICENSE_FOXIT", "pdfjs-LICENSE_LIBERATION", "jbig2.wasm", "jbig2_nowasm_fallback.js", "pdfjs-LICENSE_JBIG2", "pdfjs-LICENSE_OPENJPEG", "pdfjs-LICENSE_PDFJS_JBIG2", "pdfjs-LICENSE_PDFJS_OPENJPEG", "pdfjs-LICENSE_PDFJS_QCMS", "pdfjs-LICENSE_QCMS", "openjpeg.wasm", "openjpeg_nowasm_fallback.js", "qcms_bg.wasm", "icons-icon-180.png", "icons-icon-192.png", "icons-icon-512.png"];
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
      const legacy = new URL('legacy.html', self.registration.scope);
      const entry = new URL(request.url).pathname === legacy.pathname
        ? legacy : new URL('index.html', self.registration.scope);
      return cache.match(entry);
    }));
    return;
  }
  if (!SHELL_URLS.has(request.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => await cache.match(request) || fetch(request)));
});
