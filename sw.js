// Offline support: app files are served from cache, so Spotter opens instantly and without signal.
// index.html looks for new versions (checkUpdate) and refreshes this cache; you don't need to edit this file to release.
// Exercise photos are cached the first time you see them.
const APP = 'spotter-app-v2', IMGS = 'spotter-img', OLD = 'spotter-app-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'data/exercises.json', 'data/coach.json', 'data/foods.json', 'icons/icon-180.png', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k !== APP && k !== IMGS).map(k => caches.delete(k)));
    await self.clients.claim();
    // Spotter 1.0 and 1.1 have no update button, so reload them into the new version once. Workouts are in localStorage and stay.
    // Not awaited: the reload needs this worker to be active first.
    if (ks.includes(OLD)) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('x-fresh')) return;  // x-fresh: the update check wants the real server copy
  const u = new URL(r.url);
  if (u.hostname === 'raw.githubusercontent.com') {
    e.respondWith(caches.open(IMGS).then(async c => (await c.match(r)) || fetch(r).then(res => {
      if (res.ok) c.put(r, res.clone());
      return res;
    })));
  } else if (u.origin === location.origin) {
    e.respondWith(caches.open(APP).then(c => c.match(r, { ignoreSearch: true })).then(hit => hit || fetch(r)));
  }
});
