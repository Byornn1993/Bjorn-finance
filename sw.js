// Bjorn Finance service worker: bewaart de app zelf (niet je gegevens) zodat hij snel opent.
const CACHE = 'bjorn-finance-v100';
const SHELL = ['./', 'index.html', 'supabase.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'apple-touch-icon.png?v=6', 'favicon.png']; // v79: opstartbeelden niet meer vooraf (zie splash())

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== SPLASH).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Opstartbeelden (splash/…jpg): eigen bewaarplek die een update overleeft. Pas ophalen als het beeld nodig is (alleen het huidige seizoen),
// daarna altijd uit deze bewaarplek: zo wordt elk beeld maar één keer gedownload (2/12, Bjorn: zuinig met data, offline hoeft niet per se).
const SPLASH = "splash-seizoen-4"; // v85: opnieuw vullen, want splash-seizoen-3 kon nog het vorige herfstbeeld uit de browsercache bevatten; oude bewaarplekken worden bij activate gewist
async function splash(req) {
  const c = await caches.open(SPLASH);
  const hit = await c.match(req, { ignoreSearch: true });
  if (hit) return hit;
  // "no-cache": altijd bij GitHub navragen of het beeld nog klopt (anders kan een oud beeld uit de browsercache van ±10 min blijven hangen).
  const res = await fetch(req, { cache: "no-cache" });
  if (res.ok) c.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Gegevens en login (Supabase) gaan altijd rechtstreeks naar het internet.
  if (url.hostname.endsWith('supabase.co')) return;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !isFont) return;
  if (url.origin === self.location.origin && url.pathname.includes('/splash/') && url.pathname.endsWith('.jpg')) { e.respondWith(splash(req)); return; }
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    // Eerst het netwerk, zonder de browsercache (zodat je altijd de nieuwste versie krijgt), anders de bewaarde versie.
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
