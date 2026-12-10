/* Kita Belajar — service worker : l'appli marche sans réseau une fois ouverte. */
const V = 'kb-v35';
const IMG = 'kbimg-1';
const CORE = ['./', 'index.html', 'app.js', 'config.js', 'site.webmanifest', 'favicon.svg', 'favicon-32.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'icon-maskable-512.png',
  'courses/id/jalan-w01.js', 'courses/id/jalan-w02.js', 'courses/id/jalan-w03.js', 'courses/id/jalan-w04.js', 'courses/id/jalan-w05.js', 'courses/id/jalan-w06.js', 'courses/id/jalan-w07.js', 'courses/id/jalan-w08.js', 'courses/id/jalan-w09.js', 'courses/id/jalan-w10.js', 'courses/id/jalan-w11.js', 'courses/id/jalan-w12.js', 'courses/id/jalan-w13.js', 'courses/id/jalan-w14.js', 'courses/id/jalan-w15.js', 'courses/id/jalan-w16.js', 'courses/id/jalan-w17.js', 'courses/id/jalan-w18.js', 'courses/id/jalan-w19.js', 'courses/id/jalan-w20.js', 'courses/id/jalan-w21.js', 'courses/id/jalan-w22.js', 'courses/id/jalan-extra.js', 'courses/id/jalan-bipa.js', 'courses/id/placement.js',
  'countries/id/geo.js', 'countries/id/provinces.js', 'countries/id/provinces2.js', 'countries/id/provinces3.js', 'countries/id/history.js', 'countries/id/figures.js', 'countries/id/facts.js', 'countries/id/media.js', 'countries/id/catalog.js', 'countries/id/catalog2.js', 'countries/id/itins.js', 'countries/id/credits.js', 'i18n/en.js', 'i18n/id.js', 'countries/id/i18n/en.js', 'countries/id/i18n/id.js',
  'courses/fr/u1.js', 'courses/fr/u2.js', 'courses/fr/recaps.js', 'courses/fr/tests.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kb-') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Compte et synchronisation : jamais en cache
  if (u.hostname.endsWith('supabase.co')) return;

  // L'appli elle-même : réseau d'abord (pour recevoir les nouvelles leçons), cache si hors ligne
  if (u.origin === self.location.origin) {
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const cl = res.clone(); caches.open(V).then(c => c.put(r, cl)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
    return;
  }

  // Photos libres (Wikimedia) : cache d'abord, pour les revoir hors ligne
  if (u.hostname === 'upload.wikimedia.org') {
    e.respondWith(caches.open(IMG).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }))));
    return;
  }

  // Polices et bibliothèque de connexion : cache, mis à jour en arrière-plan
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || u.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.open(V).then(c => c.match(r).then(m => {
      const f = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => m);
      return m || f;
    })));
  }
});
