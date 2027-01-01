/* Kita Belajar — service worker : l'appli marche sans réseau une fois ouverte. */
const V = 'kb-v114';
const IMG = 'kbimg-1';
const CORE = ['./', 'index.html', 'app.js', 'engine/exercices.js', 'engine/scenes.js', 'engine/parcours.js', 'engine/pedagogie.js', 'engine/explications.js', 'engine/aventure.js', 'engine/trait.js', 'engine/prologue.js', 'engine/carnet.js', 'engine/carnet.css', 'aventures/id/carnet.js', 'aventures/fr/carnet.js', 'engine/aventure.css', 'engine/seance.css', 'engine/reviser.js', 'engine/reviser.css', 'engine/memo.js', 'engine/memo.css', 'courses/id/memo.js', 'courses/id/fiches.js', 'courses/fr/memo.js', 'aventures/id/ch1.js', 'aventures/fr/ch1.js', 'aventures/id/ch2.js', 'aventures/fr/ch2.js', 'aventures/id/ch3.js', 'aventures/fr/ch3.js', 'aventures/fr/ch4.js', 'aventures/id/seq.js', 'aventures/fr/seq.js', 'aventures/id/route.js', 'aventures/fr/route.js', 'courses/fr/local-id-u201.js', 'courses/fr/local-id-u202.js', 'courses/fr/local-id-u203.js', 'courses/fr/local-id-u204.js', 'courses/fr/local-id-u205.js', 'courses/fr/local-id-u206.js', 'courses/fr/local-fr-u201.js', 'courses/fr/local-fr-u202.js', 'courses/fr/local-fr-u203.js', 'courses/fr/local-fr-u204.js', 'courses/fr/local-fr-u205.js', 'courses/fr/local-fr-u206.js', 'courses/fr/local-fr-u207.js', 'courses/fr/local-fr-u208.js', 'courses/fr/local-fr-u209.js', 'courses/fr/local-fr-u210.js', 'engine/parcours.css', 'config.js', 'site.webmanifest', 'favicon.svg', 'favicon-32.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'icon-maskable-512.png',
  'courses/id/dist/index.js', 'courses/id/placement.js', 'courses/id/points.js', 'courses/fr/points.js',
  'countries/id/geo.js', 'countries/id/provinces.js', 'countries/id/provinces2.js', 'countries/id/provinces3.js', 'countries/id/pcities.js', 'countries/id/history.js', 'countries/id/figures.js', 'countries/id/facts.js', 'countries/id/media.js', 'countries/id/catalog.js', 'countries/id/catalog2.js', 'countries/id/itins.js', 'countries/id/credits.js', 'countries/id/pop.js', 'countries/id/spots.js', 'countries/id/cities.js', 'countries/id/cities2.js', 'countries/id/mymap.js', 'countries/id/tops.js', 'countries/id/scenes.js', 'countries/id/cityx.js',
  'countries/fr/geo.js', 'countries/fr/regions.js', 'countries/fr/pcities.js', 'countries/fr/cities.js', 'countries/fr/history.js', 'countries/fr/figures.js', 'countries/fr/facts.js', 'countries/fr/media.js', 'countries/fr/catalog.js', 'countries/fr/itins.js', 'countries/fr/credits.js', 'countries/fr/pop.js', 'countries/fr/spots.js', 'countries/fr/ui.js', 'countries/fr/tops.js', 'countries/fr/scenes.js', 'countries/fr/cityx.js',
  'courses/fr/dist/index.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
    // no-cache : redemande au serveur si le fichier a changé, sinon l'ancien affichage peut durer 10 minutes après une publication
    e.respondWith(fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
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
