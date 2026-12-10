const CACHE_NAME = 'digital-mana-badi-learning-v47';

// Keep every app page and its local data/scripts available after the first
// successful online visit. All paths below were checked against the main branch.
const ASSETS = [
  './', './index.html', './class1-2.html', './class3-5.html', './my-profile.html',
  './suri-giri-guide.html', './manifest.json', './icon-192.png', './icon-512.png',
  './inspiration.js', './great-personalities-bilingual.js',
  './premium-medal-story-board.js', './completion-experience.js',
  './help-chat.js', './voice-engine.js', './suri-giri-dialogues.js',
  './suri-giri-guide-assets.js', './suri-giri-guide-launcher.js',
  './phase2-task-progress.js', './social-media-ribbon.js',
  './journey-75-index.js', './journey-pages-01.js', './journey-pages-02.js',
  './journey-pages-03.js', './learning-extras.js',
  './daily-moral-story.js', './daily-moral-data.js', './daily-medal-collection.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    // Wikimedia portraits are saved after their first successful online load.
    if (request.destination === 'image' && (url.hostname === 'commons.wikimedia.org' || url.hostname === 'upload.wikimedia.org')) {
      event.respondWith((async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && response.status === 200 && response.type !== 'opaque') {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }
          return response;
        } catch (error) {
          return Response.error();
        }
      })());
    }
    return;
  }

  const path = url.pathname;
  const isNavigation = request.mode === 'navigate';
  const isAppFile = isNavigation || /\.(html|js|css|json)$/i.test(path);

  if (isAppFile) {
    // Prefer current deployed code online; use cached files offline.
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: 'no-store' });
        if (response && response.status === 200) {
          const cache = await caches.open(CACHE_NAME);
          const key = isNavigation
            ? (path.endsWith('/') ? './index.html' : path)
            : request;
          await cache.put(key, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request, { ignoreSearch: true }) ||
          (isNavigation
            ? caches.match(path.endsWith('/') ? './index.html' : path, { ignoreSearch: true })
            : Promise.resolve(null));
        if (cached) return cached;
        if (isNavigation) {
          return path.includes('class1-2.html')
            ? caches.match('./class1-2.html', { ignoreSearch: true })
            : path.includes('class3-5.html')
              ? caches.match('./class3-5.html', { ignoreSearch: true })
              : caches.match('./index.html', { ignoreSearch: true });
        }
        return Response.error();
      }
    })());
    return;
  }

  // Images and other static assets remain cache-first for offline use.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(cached => cached || fetch(request).then(response => {
      if (response && response.status === 200 && response.type !== 'error') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});
