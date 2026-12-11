// Guarda os arquivos do app pra abrir sem internet.
const CACHE = 'chordy-v5';
const FILES = [
  './', './index.html', './styles.css', './licoes.js', './app.js', './manifest.webmanifest',
  './icons/icon-192-v2.png', './icons/icon-512-v2.png',
  './tono/0.svg', './tono/1.svg', './tono/2.svg', './tono/3.svg', './tono/4.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rede primeiro (pra pegar atualizações), cache se estiver sem internet.
// no-cache: sempre confere com o servidor, senão o navegador usa a cópia de até 10 min do GitHub Pages.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});
