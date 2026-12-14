const V = 'chispa-v3';
const FILES = ['./', 'index.html', 'app.js', 'data1.js', 'data2.js', 'data3.js', 'pwa.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
 if (e.request.method !== 'GET') return;
 e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
  const net = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
  return hit || net;
 }));
});
