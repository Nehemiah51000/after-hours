/**
 * Service worker. Hashed build files come from the cache first; everything
 * else tries the network first so updates show up straight away.
 */
const CACHE = 'after-hours-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// The page lists what it loaded before this worker was in control.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'cache') return;

  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.allSettled(event.data.urls.map((url) => cache.add(url))),
      ),
  );
});

async function fetchAndStore(request) {
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  try {
    return await fetchAndStore(request);
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      const home = await caches.match('/');
      if (home) return home;
    }
    return Response.error();
  }
}

async function cacheFirst(request) {
  return (await caches.match(request)) ?? fetchAndStore(request);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const hashed = url.pathname.startsWith('/_next/static/');
  event.respondWith(hashed ? cacheFirst(request) : networkFirst(request));
});
