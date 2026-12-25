// Oroscopo App — server Node senza dipendenze.
// Scarica gli oroscopi (giornaliero, settimanale, mensile, annuale) da onlyoroscopo.com, li salva in ./data
// e serve la webapp in ./public. Avvio: `node server.js` (porta 3000).

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const PUBLIC_DIR = path.join(__dirname, 'public');
const SITE = 'https://onlyoroscopo.com';
// pagina del sito con l'elenco dei 12 segni per ogni periodo (il giornaliero ha anche ieri e domani)
const LIST_PAGES = {
  giornaliero: { ora: '/giornaliero/', prima: '/ieri/', dopo: '/domani/' },
  settimanale: { ora: '/settimanale/' },
  mensile: { ora: '/oroscopo-mensile-del-tuo-segno/' },
  annuale: { ora: '/oroscopo-annuale/' },
};
const PERIODS = Object.keys(LIST_PAGES);
const WHEN = ['ora', 'prima', 'dopo'];
const CHECK_EVERY_MS = 60 * 60 * 1000; // ricontrolla ogni ora
const MIN_REFRESH_MS = 60 * 1000; // "tira per aggiornare" non riscarica dati più freschi di così

const SIGNS = ['ariete', 'toro', 'gemelli', 'cancro', 'leone', 'vergine',
  'bilancia', 'scorpione', 'sagittario', 'capricorno', 'acquario', 'pesci'];

// Su Vercel (e simili) il disco è in sola lettura: i file sono solo una copia di comodo,
// l'oroscopo resta comunque in memoria e viene servito lo stesso.
let canWrite = true;
function saveFile(file, text) {
  if (!canWrite) return;
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
  } catch (err) {
    canWrite = false;
    console.warn(`[${new Date().toLocaleString("it-IT")}] disco non scrivibile, tengo i dati solo in memoria (${err.code || err.message})`);
  }
}

// ---------- lettura delle pagine ----------
// Ogni pagina del sito contiene i propri dati come valore letterale JavaScript ($R[1]={titolo:"…",…}).
// Lo leggiamo carattere per carattere, senza mai eseguirlo.
const ESCAPES = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', v: '\v', 0: '\0' };

function parseLiteral(src, start) {
  const refs = new Map(); // $R[n] già incontrati: possono essere richiamati più avanti
  let i = start;
  const fail = () => { throw new Error('la pagina di onlyoroscopo ha un formato nuovo'); };
  const take = re => { re.lastIndex = i; const m = re.exec(src); if (m) i = re.lastIndex; return m; };
  const string = () => {
    const m = take(/"((?:[^"\\]|\\[\s\S])*)"/y) || fail();
    return m[1].replace(/\\(?:x([0-9a-f]{2})|u([0-9a-f]{4})|([\s\S]))/gi, (_, x, u, c) =>
      x || u ? String.fromCharCode(parseInt(x || u, 16)) : ESCAPES[c] ?? c);
  };
  const separator = end => { if (src[i] === ',') i++; else if (src[i] !== end) fail(); };

  function value(depth) {
    if (depth > 60) fail();
    const ref = take(/\$R\[(\d+)\](=?)/y);
    if (ref && !ref[2]) return refs.get(ref[1]);
    let m;
    if (src[i] === '{') {
      const obj = {};
      if (ref) refs.set(ref[1], obj);
      i++;
      while (src[i] !== '}') {
        const key = src[i] === '"' ? string() : (take(/[\w$]+/y) || fail())[0];
        if (src[i++] !== ':') fail();
        const v = value(depth + 1);
        if (key !== '__proto__') obj[key] = v;
        separator('}');
      }
      i++;
      return obj;
    }
    if (src[i] === '[') {
      const arr = [];
      if (ref) refs.set(ref[1], arr);
      i++;
      while (src[i] !== ']') { arr.push(value(depth + 1)); separator(']'); }
      i++;
      return arr;
    }
    if (src[i] === '"') return string();
    if ((m = take(/!([01])/y))) return m[1] === '0';
    if (take(/null\b/y)) return null;
    if (take(/void 0\b/y)) return undefined;
    if ((m = take(/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?/iy))) return +m[0];
    if (take(/new Date\(/y)) { const d = string(); if (src[i++] !== ')') fail(); return d; }
    return fail();
  }
  return value(0);
}

async function fetchPage(pathname) {
  const res = await fetch(SITE + pathname, {
    headers: { 'User-Agent': 'OroscopoApp/1.0 (uso personale)' },
    signal: AbortSignal.timeout(12_000),
  });
  if (!res.ok) throw new Error(`onlyoroscopo ha risposto ${res.status}`);
  const html = await res.text();
  const at = html.indexOf('matches:$R[');
  if (at < 0) throw new Error('la pagina di onlyoroscopo ha un formato nuovo');
  const page = parseLiteral(html, at + 'matches:'.length).at(-1)?.l;
  if (!page) throw new Error('la pagina di onlyoroscopo è vuota');
  return page;
}

// ---------- dai dati del sito a quelli dell'app ----------
const rows = list => (list || []).map(r => ({ title: r.titolo, text: r.testo }));
const ratingsOf = get => ({ amore: get('amore') ?? null, lavoro: get('lavoro') ?? null, fortuna: get('fortuna') ?? null });
const articles = list => (list || []).filter(a => /^[a-z0-9-]+$/.test(a.slug))
  .map(a => ({ title: a.titolo, summary: a.sommario, link: `${SITE}/${a.slug}/` }));

// elenco: testo principale e valutazioni dei 12 segni con una sola richiesta
async function fetchList(period, when) {
  const { elenco, rubriche } = await fetchPage(LIST_PAGES[period][when]);
  const signs = {};
  for (const r of elenco?.righe || []) {
    if (!SIGNS.includes(r.slug)) continue;
    signs[r.slug] = { sign: r.slug, day: elenco.titolo, text: r.testo,
      ratings: ratingsOf(k => r.stelle?.[k]), rank: r.posizione ?? null, score: r.voto ?? null };
  }
  if (Object.keys(signs).length === 0) throw new Error('nessun oroscopo trovato nella risposta');
  return { period, when, day: elenco.titolo, date: elenco.data, signs, articles: articles(rubriche) };
}

// dettaglio: tutto quello che il sito dice di un segno in un periodo
async function fetchDetail(period, when, sign) {
  const link = `/oroscopo-${period}-${sign}/`;
  const { oroscopo: o } = await fetchPage(link + (when === 'ora' ? '' : `?quando=${when}`));
  if (!o?.paragrafi?.length) throw new Error('questo oroscopo non è ancora uscito');
  const sec = o.dettagli?.sezioni || {};
  return {
    period, when, sign, day: o.titolo, text: o.paragrafi.join('\n\n'),
    ratings: ratingsOf(k => sec[k]?.stelle),
    sections: { amore: sec.amore?.testo, lavoro: sec.lavoro?.testo, fortuna: sec.fortuna?.testo },
    tip: o.dettagli?.consiglio || null, word: o.parola || null,
    rank: o.classifica?.posizione ?? null, score: o.classifica?.voto ?? null,
    affinity: o.affinita || null, sky: rows(o.cielo),
    year: o.anno ? { phases: rows(o.anno.tempi), months: o.anno.mesi || null } : null,
    link: SITE + link,
  };
}

const profileSection = s => ({
  title: s.titolo, paragraphs: s.paragrafi || [],
  items: (s.elenco || []).map(x => ({ title: x.nome, text: x.testo })), // ascendenti, decadi
  parts: (s.sotto || []).map(profileSection), // compatibilità
});

// scheda: carattere del segno e cielo di oggi spiegato pianeta per pianeta
async function fetchProfile(sign) {
  const { testi, cielo } = await fetchPage(`/${sign}/`);
  return {
    sign, intro: testi?.introduzione || null,
    sections: (testi?.sezioni || []).map(profileSection),
    sky: cielo ? { day: cielo.giorno, summary: cielo.riassunto, rows: rows(cielo.righe) } : null,
    link: `${SITE}/${sign}/`,
  };
}

// ---------- cache ----------
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
// il giornaliero resta in latest.json (compatibile con la versione precedente)
const latestFile = p => path.join(DATA_DIR, p === 'giornaliero' ? 'latest.json' : `${p}-latest.json`);
const cache = new Map();
const inflight = new Map();
for (const p of PERIODS) { const saved = readJson(latestFile(p)); if (saved) cache.set(`elenco/${p}/ora`, saved); }

const romeDay = t => new Date(t).toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
// vecchio dopo un'ora, oppure appena passa la mezzanotte: "oggi" non è più lo stesso giorno
const isStale = c => Date.now() - new Date(c.fetchedAt) > CHECK_EVERY_MS || romeDay(c.fetchedAt) !== romeDay(Date.now());

function refresh(key, job) {
  if (!inflight.has(key)) {
    inflight.set(key, job().then(data => {
      const fresh = { ...data, fetchedAt: new Date().toISOString() };
      cache.set(key, fresh);
      return fresh;
    }).finally(() => inflight.delete(key)));
  }
  return inflight.get(key);
}

// dato fresco se si può; se il sito non risponde, l'ultimo salvato con un avviso
async function cached(key, job, force) {
  const c = cache.get(key);
  if (c && !isStale(c) && !(force && Date.now() - new Date(c.fetchedAt) > MIN_REFRESH_MS)) return c;
  try { return await refresh(key, job); }
  catch (err) {
    console.error(`[${new Date().toLocaleString('it-IT')}] errore aggiornamento ${key}:`, err.message);
    if (c) return { ...c, warning: `Dati non aggiornati: ${err.message}` };
    throw err;
  }
}

const listJob = (period, when) => async () => {
  const data = await fetchList(period, when);
  if (when === 'ora') {
    const text = JSON.stringify({ ...data, fetchedAt: new Date().toISOString() }, null, 2);
    saveFile(latestFile(period), text);
    // archivio: un file per ogni giorno, settimana, mese o anno
    if (/^\d{4}-\d\d-\d\d$/.test(data.date)) {
      saveFile(path.join(DATA_DIR, `${period === 'giornaliero' ? '' : `${period}-`}${data.date}.json`), text);
    }
  }
  console.log(`[${new Date().toLocaleString('it-IT')}] aggiornato ${period} (${when}): ${data.day}, ${Object.keys(data.signs).length} segni`);
  return data;
};

function safeRefreshAll() {
  for (const p of PERIODS) {
    refresh(`elenco/${p}/ora`, listJob(p, 'ora'))
      .catch(err => console.error(`[${new Date().toLocaleString('it-IT')}] errore aggiornamento ${p}:`, err.message));
  }
}

safeRefreshAll();
setInterval(safeRefreshAll, CHECK_EVERY_MS);

// ---------- http ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };

const ICONS_DIR = path.join(DATA_DIR, 'icons');
const ICON_KEY = new RegExp(`^(${SIGNS.join('|')})-[0-9a-f]{6}$`);
const ICON_SIZES = [180, 192, 512];
const ICON_CURRENT = path.join(ICONS_DIR, 'current.json');
const STANDARD_ICONS = { '/apple-touch-icon.png': 180, '/icon-192.png': 192, '/icon-512.png': 512, '/icon-maskable-512.png': 512 };

// l'ultima icona scelta, se è un segno con i file già salvati; altrimenti null (luna)
function currentIcon() {
  try {
    const { key } = JSON.parse(fs.readFileSync(ICON_CURRENT, 'utf8'));
    return ICON_KEY.test(key) && fs.existsSync(path.join(ICONS_DIR, `${key}-512.png`)) ? key : null;
  } catch { return null; }
}

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');

  // icona personalizzata: il browser la disegna e la invia, il server la salva e la mette nel manifest
  if (url.pathname === '/api/icon' && req.method === 'POST') {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 1_500_000) return sendJson(res, 413, { error: 'icona troppo grande' });
    }
    try {
      const { key, images } = JSON.parse(body);
      fs.mkdirSync(ICONS_DIR, { recursive: true });
      if (key === 'luna') { // torna all'icona originale
        fs.writeFileSync(ICON_CURRENT, JSON.stringify({ key: 'luna' }));
        return sendJson(res, 200, { ok: true });
      }
      if (!ICON_KEY.test(key || '')) throw new Error('nome icona non valido');
      fs.mkdirSync(ICONS_DIR, { recursive: true });
      for (const size of ICON_SIZES) {
        const m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(images?.[size] || '');
        if (!m) throw new Error(`manca l'immagine da ${size}px`);
        fs.writeFileSync(path.join(ICONS_DIR, `${key}-${size}.png`), Buffer.from(m[1], 'base64'));
      }
      fs.writeFileSync(ICON_CURRENT, JSON.stringify({ key }));
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  const iconFile = /^\/icons\/([a-z]+-[0-9a-f]{6})-(\d+)\.png$/.exec(url.pathname);
  if (iconFile) {
    return fs.readFile(path.join(ICONS_DIR, `${iconFile[1]}-${iconFile[2]}.png`), (err, buf) => {
      if (err) { res.writeHead(404); return res.end('Non trovato'); }
      res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' });
      res.end(buf);
    });
  }

  // gli indirizzi standard delle icone servono l'ultima icona scelta: il telefono li legge
  // all'installazione, da qualunque browser (su iPhone Safari e app installata non condividono le scelte)
  const current = currentIcon();
  if (current && STANDARD_ICONS[url.pathname]) {
    return fs.readFile(path.join(ICONS_DIR, `${current}-${STANDARD_ICONS[url.pathname]}.png`), (err, buf) => {
      if (err) { res.writeHead(404); return res.end('Non trovato'); }
      res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'no-cache' });
      res.end(buf);
    });
  }

  if (url.pathname === '/manifest.webmanifest') {
    const key = url.searchParams.get('icon') || current;
    const manifest = JSON.parse(fs.readFileSync(path.join(PUBLIC_DIR, 'manifest.webmanifest'), 'utf8'));
    if (ICON_KEY.test(key || '') && fs.existsSync(path.join(ICONS_DIR, `${key}-512.png`))) {
      manifest.icons = [192, 512].map(s => ({ src: `/icons/${key}-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' }));
    }
    // il tema scelto nel browser accompagna l'installazione: l'app lo legge al primo avvio
    const t = url.searchParams.get('t');
    if (t && /^[A-Za-z0-9_-]{1,3000}$/.test(t)) manifest.start_url = `/?t=${t}`;
    res.writeHead(200, { 'Content-Type': MIME['.webmanifest'], 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify(manifest));
  }

  // /api/oroscopo?period=…&when=…            elenco dei 12 segni
  // /api/oroscopo?period=…&when=…&sign=…     dettaglio di un segno
  // /api/segno?sign=…                        scheda del segno e cielo di oggi
  if (url.pathname === '/api/oroscopo' || url.pathname === '/api/segno') {
    const q = url.searchParams;
    const period = q.get('period') || 'giornaliero', when = q.get('when') || 'ora', sign = q.get('sign');
    const force = q.has('refresh');
    if (sign !== null && !SIGNS.includes(sign)) return sendJson(res, 400, { error: 'segno sconosciuto' });
    try {
      if (url.pathname === '/api/segno') {
        if (!sign) return sendJson(res, 400, { error: 'manca il segno' });
        return sendJson(res, 200, await cached(`scheda/${sign}`, () => fetchProfile(sign), force));
      }
      if (!PERIODS.includes(period)) return sendJson(res, 400, { error: 'periodo sconosciuto' });
      if (!WHEN.includes(when) || (period === 'annuale' && when !== 'ora')) return sendJson(res, 400, { error: 'momento sconosciuto' });
      if (sign) return sendJson(res, 200, await cached(`segno/${period}/${when}/${sign}`, () => fetchDetail(period, when, sign), force));
      if (!LIST_PAGES[period][when]) return sendJson(res, 400, { error: 'elenco non disponibile per questo momento' });
      const [list, annual] = await Promise.all([
        cached(`elenco/${period}/${when}`, listJob(period, when), force),
        cached('elenco/annuale/ora', listJob('annuale', 'ora')).catch(() => null), // per l'anno in evidenza
      ]);
      return sendJson(res, 200, { ...list, period, year: annual?.day || null });
    } catch (err) {
      return sendJson(res, 502, { error: err.message });
    }
  }

  let file = path.normalize(path.join(PUBLIC_DIR, url.pathname === '/' ? 'index.html' : url.pathname));
  if (!file.startsWith(PUBLIC_DIR)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('Non trovato'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  });
}).listen(PORT, () => {
  console.log(`Oroscopo App su http://localhost:${PORT}`);
});
