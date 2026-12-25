// Service worker: file dell'app e dati sempre dalla rete, con l'ultima copia salvata se sei offline.
// Le modifiche ai file in public/ arrivano da sole: VERSION va cambiata solo se cambia il modo di salvare le copie.
const VERSION = 'oroscopo-v27';
const SHELL = ['/', '/theme.css', '/app.css', '/app.js', '/icon.svg'];
const SLOW_MS = 4000; // con la rete lenta si apre la copia salvata

const ICON_PATHS = ['/manifest.webmanifest', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png'];

const fromNet = path => fetch(path, { cache: 'no-cache' });

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(SHELL.map(p => new Request(p, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k !== VERSION);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    // fino alla v26 la pagina aperta usava i file vecchi e non sa ricaricarsi: lo facciamo da qui.
    // Senza await: la ricarica aspetta che questa attivazione sia finita.
    if (old.some(k => +k.match(/^oroscopo-v(\d+)$/)?.[1] <= 26)) {
      for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
    }
  })());
});

// confronta i file sul server con le copie da cui è partita l'app; se sono cambiati avvisa le pagine
let checking = null;
function checkForUpdate() {
  checking ||= (async () => {
    const cache = await caches.open(VERSION);
    const fresh = await Promise.all(SHELL.map(fromNet));
    if (fresh.some(r => !r.ok)) return;
    const changed = [];
    await Promise.all(SHELL.map(async (path, i) => {
      const saved = await cache.match(path);
      const [a, b] = await Promise.all([fresh[i].clone().text(), saved?.text()]);
      if (a !== b) changed.push(i);
    }));
    if (!changed.length) return;
    await Promise.all(changed.map(i => cache.put(SHELL[i], fresh[i])));
    for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage('nuova-versione');
  })().catch(() => {}).finally(() => { checking = null; }); // offline: si riprova la prossima volta
  return checking;
}
self.addEventListener('message', e => { if (e.data === 'controlla') e.waitUntil(checkForUpdate()); });

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // dati oroscopo: rete prima, poi ultima copia salvata
  if (url.pathname === '/api/oroscopo' || url.pathname === '/api/segno') {
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      // una copia per ogni indirizzo, senza il parametro refresh
      url.searchParams.delete('refresh');
      const key = url.pathname + url.search;
      try {
        const res = await fetch(e.request);
        if (res.ok) cache.put(key, res.clone());
        return res;
      } catch {
        const hit = await cache.match(key);
        if (!hit) throw new Error('offline');
        const json = await hit.json();
        return new Response(JSON.stringify({ ...json, offline: true }), { headers: { 'Content-Type': 'application/json' } });
      }
    })());
    return;
  }

  // icone personalizzate e manifest con l'icona scelta: sempre dalla rete
  // (il server serve l'ultima icona scelta anche agli indirizzi standard: niente copie in cache)
  if (url.pathname.startsWith("/icons/") || ICON_PATHS.includes(url.pathname)) return;

  // file dell'app: prima la rete, così ogni apertura ha l'ultima versione; altrimenti la copia salvata
  if (url.origin === location.origin) {
    const path = e.request.mode === 'navigate' ? '/' : url.pathname;
    if (!SHELL.includes(path)) return;
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match(path);
      try {
        const res = await Promise.race([fromNet(path),
          new Promise((_, no) => { if (hit) setTimeout(no, SLOW_MS, new Error('rete lenta')); })]);
        if (!res.ok && hit) return hit;
        if (res.ok) await cache.put(path, res.clone());
        return res;
      } catch (err) {
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }

  // Google Fonts: cache first
  if (url.host.includes('fonts.googleapis.com') || url.host.includes('fonts.gstatic.com')) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      c.put(e.request, res.clone());
      return res;
    }));
  }
});
