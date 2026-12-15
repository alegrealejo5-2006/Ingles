const V = 'chispa-v5';
const FILES = ['./', 'index.html', 'app.js', 'data1.js', 'data2.js', 'data3.js', 'pwa.js', 'audio-keys.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
 if (e.request.method !== 'GET') return;
 const u = new URL(e.request.url);
 if (u.origin === location.origin && u.pathname.includes('/audio/')) return; // los MP3 los maneja el navegador (iPhone necesita rangos)
 if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
 e.respondWith(fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(h => h || caches.match('index.html'))));
});
