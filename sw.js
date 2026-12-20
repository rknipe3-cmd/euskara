// Offline support.
// The page and the audio list are network-first, so updates show up straight
// away when online. Audio clips are cache-first, and all of them are
// downloaded in the background after install so sound works offline.
const CACHE = 'euskara-v1';
const CORE = ['./', './audio/manifest.json', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.all(CORE.map(u => cache.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => { precacheAudio(); })
  );
});

async function precacheAudio() {
  try {
    const res = await fetch('./audio/manifest.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const cache = await caches.open(CACHE);
    await cache.put('./audio/manifest.json', res.clone());
    const files = Object.values((await res.json()).files || {});
    for (const f of files) {
      const url = './audio/' + f;
      if (await cache.match(url)) continue;
      try { await cache.add(url); } catch (err) { /* try again next time */ }
    }
  } catch (err) { /* offline: nothing to do */ }
}

self.addEventListener('message', e => {
  if (e.data === 'precache-audio') e.waitUntil(precacheAudio());
});

function isNetworkFirst(url) {
  return url.pathname.endsWith('/') || url.pathname.endsWith('.html') ||
         url.pathname.endsWith('/audio/manifest.json');
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (isNetworkFirst(url)) {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }))
  );
});
