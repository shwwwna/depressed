// Generated into dist/sw.js by the service-worker integration in astro.config.mjs.
const CACHE = 'depressed-__VERSION__';
const URLS = __URLS__;
const WAIT = 3000;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Pages: network first, so edits reach people, falling back to the saved copy when offline, or when the
// network hasn't answered in WAIT ms (a weak signal can otherwise leave someone waiting for minutes).
// Everything else is fingerprinted or rarely changes: cache first.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    const saved = () => caches.match(req, { ignoreSearch: true });
    const live = fetch(req).then((res) => {
      const copy = res.clone();
      if (res.ok) event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)));
      return res;
    });
    // With no saved copy of this page, keep waiting for the network.
    const late = new Promise((resolve) => setTimeout(resolve, WAIT)).then(saved).then((hit) => hit || live);
    event.waitUntil(live.catch(() => {})); // a slow answer still refreshes the saved copy
    event.respondWith(Promise.race([live, late]).catch(() => saved().then((hit) => hit || caches.match('/'))));
    return;
  }
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
