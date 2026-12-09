const CACHE_NAME = 'digital-mana-badi-learning-v18';
const ASSETS = [
  './', './index.html', './class1-2.html', './class3-5.html',
  './manifest.json', './icon-192.png', './icon-512.png', './inspiration.js', './completion-experience.js', './help-chat.js'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const url = new URL(req.url);
      const path = url.pathname;
      const cached = await caches.match(path.endsWith('/') ? './index.html' : path);
      if (cached) return cached;
      try {
        const response = await fetch(req);
        if (response && response.status === 200) {
          const key = path.endsWith('/') ? './index.html' : path;
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(key, copy));
        }
        return response;
      } catch (error) {
        return path.includes('class1-2.html') ? caches.match('./class1-2.html') :
               path.includes('class3-5.html') ? caches.match('./class3-5.html') :
               caches.match('./index.html');
      }
    })());
    return;
  }
  event.respondWith(caches.match(req).then(cached => cached || fetch(req).then(response => {
    if (!response || response.status !== 200 || response.type === 'error') return response;
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
    return response;
  })));
});
