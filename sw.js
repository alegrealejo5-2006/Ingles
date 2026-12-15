const V = 'chispa-v6';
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

/* recordatorio diario: el servidor manda el aviso a las 21:00 y acá se elige el mensaje */
const idbGet = k => new Promise(res => { try { const o = indexedDB.open('chispa', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onsuccess = () => { try { const q = o.result.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }; o.onerror = () => res(null); } catch (e) { res(null); } });
const dk = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
self.addEventListener('push', e => {
 e.waitUntil((async () => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (x) { m = { body: e.data && e.data.text() }; }
  if (!m.done && (await idbGet('lastDay')) === dk()) { // practicó hoy aunque el servidor no se enteró
   const n = (await idbGet('streak')) || 0;
   m.title = '🌟 ¡Hoy lo hiciste muy bien!'; m.body = (n > 1 ? 'Racha de ' + n + ' días 🔥. ' : '') + 'Practicaste inglés hoy. ¡Mañana lo vas a hacer todavía mejor! 💪';
  }
  await self.registration.showNotification(m.title || 'Chispa English', { body: m.body || '¡Es hora de practicar inglés!', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'chispa-diario', renotify: true, data: { url: './#learn' } });
 })());
});
self.addEventListener('notificationclick', e => {
 e.notification.close();
 e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { for (const w of ws) if ('focus' in w) return w.focus(); return clients.openWindow(e.notification.data && e.notification.data.url || './'); }));
});
