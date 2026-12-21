// Offline support: app files are served from cache and refreshed in the background;
// exercise photos are cached the first time you see them.
const APP = 'spotter-app-v1', IMGS = 'spotter-img';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'data/exercises.json', 'data/coach.json', 'icons/icon-180.png', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== APP && k !== IMGS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'raw.githubusercontent.com') {
    e.respondWith(caches.open(IMGS).then(async c => (await c.match(r)) || fetch(r).then(res => {
      if (res.ok) c.put(r, res.clone());
      return res;
    })));
  } else if (u.origin === location.origin) {
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => {
      const net = fetch(r).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put(r, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
