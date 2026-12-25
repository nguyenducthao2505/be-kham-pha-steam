/* Bộ nhớ đệm để chạy offline (bản web). Khi sửa mã, tăng số phiên bản bên dưới. */
const CACHE = 'bkps-v19';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './style.css',
  './core.js', './art.js', './gfx-list.js', './gfx.js', './engine.js', './acts-st.js', './acts-ea.js', './acts-mb.js', './acts-lw.js', './acts-mx.js', './acts-cr.js', './acts-rd.js', './acts-pl.js', './acts-pl2.js', './acts-pl3.js', './acts-pl4.js', './acts-pl5.js', './acts-pl6.js', './acts-pl7.js', './acts-new.js', './acts-br.js', './acts-ln.js', './acts-pl2.js', './app.js',
  './icon-192.png', './icon-512.png', './maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
