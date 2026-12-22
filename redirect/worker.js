// depressed.bysnstudio.com, the site's old address: sends every page to the same page on takejoy.
const HOME = 'https://takejoy.bysnstudio.com';

// Browsers that visited the old address keep an offline copy of the site. This replaces it with a
// worker that deletes the copy and removes itself, so nobody is left with out-of-date crisis numbers.
const GOODBYE = `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
`;

export default {
  fetch(request) {
    const { pathname, search } = new URL(request.url);
    if (pathname === '/sw.js') {
      return new Response(GOODBYE, { headers: { 'content-type': 'text/javascript', 'cache-control': 'no-store' } });
    }
    return Response.redirect(HOME + pathname + search, 301);
  },
};
