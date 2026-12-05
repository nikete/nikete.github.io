// Bump this version whenever a cached asset changes.
const CACHE_PREFIX = 'nikete-sax-';
const CACHE_NAME = `${CACHE_PREFIX}v3`;
const SCOPE = new URL(self.registration.scope);
const INDEX_URL = new URL('index.html', SCOPE).href;
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './equinox.css',
  './equinox.js',
  './equinox-80.mp3',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
].map(path => new URL(path, SCOPE).href);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  // A controlled page can request other site paths; leave those untouched.
  if (event.request.method !== 'GET' || url.origin !== SCOPE.origin ||
      !url.pathname.startsWith(SCOPE.pathname)) return;

  const resourceURL = new URL(url.pathname, SCOPE).href;
  if (!CORE.includes(resourceURL)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (event.request.mode === 'navigate') {
      // Prefer current HTML online, with the saved trainer available offline.
      try {
        const response = await fetch(event.request);
        if (response.ok) await cache.put(INDEX_URL, response.clone());
        return response;
      } catch (error) {
        const saved = await cache.match(INDEX_URL);
        if (saved) return saved;
        throw error;
      }
    }

    // Safari requests byte ranges for media playback and scrubbing, including offline.
    const range = event.request.headers.get('Range');
    if (range && resourceURL === new URL('equinox-80.mp3', SCOPE).href) {
      const cached = await cache.match(resourceURL);
      if (!cached) return fetch(event.request);
      const blob = await cached.blob();
      const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
      if (!match || (!match[1] && !match[2])) return fetch(event.request);
      const start = match[1] ? Number(match[1]) : Math.max(0, blob.size - Number(match[2]));
      const end = match[1] && match[2] ? Math.min(Number(match[2]), blob.size - 1) : blob.size - 1;
      if (start > end) return new Response(null, {status:416, headers:{'Content-Range':'bytes */' + blob.size}});
      return new Response(blob.slice(start, end + 1), {
        status:206, headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes',
          'Content-Length':String(end - start + 1),'Content-Range':'bytes ' + start + '-' + end + '/' + blob.size}
      });
    }
    const saved = await cache.match(event.request);
    if (saved) return saved;
    const response = await fetch(event.request);
    if (response.ok && response.type !== 'opaque') {
      await cache.put(event.request, response.clone());
    }
    return response;
  })());
});
