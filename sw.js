// Jar Safari: çevrimdışı çalışma. Önce ağ (yeni sürüm hemen gelir), ağ yoksa önbellek.
const AD = 'jarsafari-0.42.0';
const DOSYALAR = ['./', 'manifest.webmanifest', 'apple-touch-icon.png', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(a => a !== AD).map(a => caches.delete(a)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, r.mode === 'navigate' || /surum\.json/.test(r.url) ? { cache: 'no-store' } : {}).then(y => { if (y.ok) { const k = y.clone(); caches.open(AD).then(c => c.put(r, k)); } return y; }).catch(() => caches.match(r).then(y => y || caches.match('./')))); });
