// ---------- dati statici ----------
const SIGNS = [
  { id: 'ariete', name: 'Ariete', g: '♈', el: 'Fuoco', pl: 'Marte', range: '21 marzo – 20 aprile' },
  { id: 'toro', name: 'Toro', g: '♉', el: 'Terra', pl: 'Venere', range: '21 aprile – 20 maggio' },
  { id: 'gemelli', name: 'Gemelli', g: '♊', el: 'Aria', pl: 'Mercurio', range: '21 maggio – 21 giugno' },
  { id: 'cancro', name: 'Cancro', g: '♋', el: 'Acqua', pl: 'Luna', range: '22 giugno – 22 luglio' },
  { id: 'leone', name: 'Leone', g: '♌', el: 'Fuoco', pl: 'Sole', range: '23 luglio – 23 agosto' },
  { id: 'vergine', name: 'Vergine', g: '♍', el: 'Terra', pl: 'Mercurio', range: '24 agosto – 22 settembre' },
  { id: 'bilancia', name: 'Bilancia', g: '♎', el: 'Aria', pl: 'Venere', range: '23 settembre – 22 ottobre' },
  { id: 'scorpione', name: 'Scorpione', g: '♏', el: 'Acqua', pl: 'Plutone', range: '23 ottobre – 22 novembre' },
  { id: 'sagittario', name: 'Sagittario', g: '♐', el: 'Fuoco', pl: 'Giove', range: '23 novembre – 21 dicembre' },
  { id: 'capricorno', name: 'Capricorno', g: '♑', el: 'Terra', pl: 'Saturno', range: '22 dicembre – 20 gennaio' },
  { id: 'acquario', name: 'Acquario', g: '♒', el: 'Aria', pl: 'Urano', range: '21 gennaio – 19 febbraio' },
  { id: 'pesci', name: 'Pesci', g: '♓', el: 'Acqua', pl: 'Nettuno', range: '20 febbraio – 20 marzo' },
];
const ELEMENT_COLORS = { Fuoco: '#ff8a5c', Terra: '#9fd17f', Aria: '#8fd3ff', Acqua: '#7f9cff' };
// costellazioni vere, dalle coordinate delle stelle: [stelle [x, y, raggio], tratti che le uniscono]
const CONSTELLATIONS = {
  ariete: [[[77,47,1.8],[74,29,2.5],[40,-2,2.8],[-77,-47,1.9]],[[0,1,2,3]]],
  toro: [[[-13,12,3.4],[-4,15,2],[7,16,1.9],[3,7,1.8],[-4,-2,2],[-74,-51,3],[-88,-12,2.3],[30,33,2],[74,51,1.9]],[[5,4,3,2,7,8],[2,1,0,6]]],
  gemelli: [[[-58,-69,3],[-78,-38,3.3],[-15,-56,1.5],[36,-15,2.3],[75,7,2.3],[90,7,2.1],[64,25,1.6],[-61,-29,1.6],[-76,-9,1.9],[-31,11,2],[-1,22,1.7],[47,56,2.9],[-27,54,1.9],[33,84,2]],[[0,2,3,4,5],[3,6],[2,7],[1,7,8],[7,9,10,11],[9,12,13]]],
  cancro: [[[-31,-85,1.7],[-24,-22,1.3],[-27,7,1.8],[-55,61,1.6],[31,85,2]],[[0,1,2,3],[2,4]]],
  leone: [[[86,-27,2.3],[76,-40,1.8],[43,-25,2],[38,-4,2.7],[56,14,2],[54,42,3.1],[-37,22,2.1],[-86,27,2.7],[-37,-8,2.5]],[[0,1,2,3,4,5,6,7,8,3],[8,6]]],
  vergine: [[[-9,61,3.3],[6,39,1.5],[34,22,2.4],[20,3,2],[14,-27,2.4],[56,19,1.8],[85,10,1.9],[89,-9,1.7],[-19,19,2],[-45,11,1.5],[-90,9,1.9]],[[0,1,2,5,6,7],[2,3,4],[3,8,9,10],[0,8]]],
  bilancia: [[[74,-30,2.4],[22,-87,2.5],[-16,-41,1.8],[48,49,2.1],[-19,73,1.9],[-22,87,1.9]],[[3,0,1,2,4,5],[0,2]]],
  scorpione: [[[58,-69,2.5],[64,-52,2.6],[66,-31,2.3],[38,-34,2.3],[28,-29,3.3],[20,-19,2.4],[2,17,2.6],[-1,39,2.3],[-4,65,1.9],[-26,70,2.1],[-58,69,2.9],[-71,52,2.3],[-65,45,2.6],[-53,34,3]],[[0,1,2],[1,3,4,5,6,7,8,9,10,11,12,13]]],
  sagittario: [[[54,18,2.3],[19,12,2.4],[11,60,2.9],[2,-36,2.4],[-39,-19,2.1],[-62,-26,2.8],[-89,-12,2.1],[-79,12,2.5],[27,86,2.2],[36,-83,1.8]],[[9,3,4,5,6,7,4,1,3],[7,2,0,1,2,8]]],
  capricorno: [[[84,-32,1.9],[79,-13,2.2],[29,74,1.6],[18,88,1.6],[-50,51,1.9],[-70,26,1.4],[-90,-2,2.3],[-76,3,1.9],[-41,4,1.5],[-9,8,1.6]],[[0,1,2,3,4,5,6,7,8,9,1]]],
  acquario: [[[89,-13,1.8],[37,-32,2.3],[-4,-57,2.3],[-22,-52,1.8],[-31,-59,1.9],[-39,-58,1.7],[-27,-66,1.3],[-17,-21,1.6],[-4,8,1.5],[-59,-22,1.9],[-62,17,2.1],[-85,-30,1.6],[-87,-15,1.6],[-79,43,1.9]],[[0,1,2,3,4,5,9,11,12,13],[2,6,4],[2,7,8],[9,10]]],
  pesci: [[[-32,-84,1.4],[-40,-72,1.3],[-35,-61,1.3],[-53,-21,1.9],[-67,5,1.5],[-84,32,1.8],[-63,21,1.5],[-23,10,1.5],[-9,12,1.5],[42,15,1.7],[61,20,1.6],[74,17,1.5],[85,30,1.9],[75,39,1.3],[59,36,1.4]],[[2,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,10]]],
};
const VS = '︎'; // forza i glifi come testo (niente emoji colorate)
const byId = Object.fromEntries(SIGNS.map(s => [s.id, s]));

const PRESETS = {
  notte:   { name: 'Notte',   bg: '#13102a', surface: '#1e1a3c', text: '#f4f0ff', muted: '#a29bc9', accent: '#f2d27a', stars: 1 },
  aurora:  { name: 'Aurora',  bg: '#0b1a1e', surface: '#13292e', text: '#e9fbf7', muted: '#8fb7b0', accent: '#7ee0c3', stars: 0.8 },
  rosa:    { name: 'Rosa',    bg: '#fff4f1', surface: '#ffffff', text: '#3a1f2b', muted: '#9a7482', accent: '#d9577f', stars: 0 },
  lavanda: { name: 'Lavanda', bg: '#efeaff', surface: '#ffffff', text: '#241a45', muted: '#7d72a6', accent: '#6b4fd8', stars: 0 },
  tramonto:{ name: 'Tramonto',bg: '#24131a', surface: '#341c26', text: '#fff0e6', muted: '#c79c95', accent: '#ff8a5c', stars: 0.6 },
  mono:    { name: 'Mono',    bg: '#000000', surface: '#161616', text: '#f2f2f2', muted: '#8c8c8c', accent: '#ffffff', stars: 0 },
};

const FONTS = {
  classico: { name: 'Classico', display: "'Fraunces', Georgia, serif", body: "'Inter', system-ui, sans-serif" },
  elegante: { name: 'Elegante', display: "'Playfair Display', Georgia, serif", body: "'DM Sans', system-ui, sans-serif" },
  mistico:  { name: 'Mistico',  display: "'Cormorant Garamond', Georgia, serif", body: "'Cormorant Garamond', Georgia, serif" },
  moderno:  { name: 'Moderno',  display: "'Space Grotesk', system-ui, sans-serif", body: "'DM Sans', system-ui, sans-serif" },
  sistema:  { name: 'Sistema',  display: "system-ui, -apple-system, 'Segoe UI', sans-serif", body: "system-ui, -apple-system, 'Segoe UI', sans-serif" },
};

const COLOR_FIELDS = [['bg', 'Sfondo'], ['surface', 'Blocchi'], ['text', 'Testo'], ['muted', 'Secondario'], ['accent', 'Accento']];
const RATING_STYLES = [['ring', 'Anelli'], ['stars', 'Stelle'], ['dots', 'Pallini'], ['bar', 'Barra']];
const MOODS = ['', 'Difficile', 'Impegnativa', 'Discreta', 'Buona', 'Ottima'];
const MOODS_M = ['', 'Difficile', 'Impegnativo', 'Discreto', 'Buono', 'Ottimo']; // il mese, l'anno

// when: le etichette per il periodo prima, quello in corso e quello dopo
const PERIODS = [
  { id: 'giornaliero', tab: 'Giorno', mood: 'La giornata', now: 'Oggi', when: ['Ieri', 'Oggi', 'Domani'] },
  { id: 'settimanale', tab: 'Settimana', mood: 'La settimana', now: 'Questa settimana', when: ['Scorsa', 'Questa', 'Prossima'] },
  { id: 'mensile', tab: 'Mese', mood: 'Il mese', now: 'Questo mese', when: ['Scorso', 'Questo', 'Prossimo'] },
  { id: 'annuale', tab: 'Anno', mood: "L'anno", now: "Quest'anno", when: null },
];
const WHEN = ['prima', 'ora', 'dopo'];

// spiegazioni dei termini usati nei testi
const GLOSSARY = [
  ['Congiunzione', 'Un pianeta si trova nel tuo segno: i suoi temi sono in primo piano.'],
  ['Trigono', 'Un angolo di 120°, tra segni dello stesso elemento: le cose scorrono con facilità.'],
  ['Sestile', 'Un angolo di 60°: un aiuto più leggero, un’occasione da cogliere.'],
  ['Quadratura', 'Un angolo di 90°: un po’ di attrito, che chiede pazienza ma spinge a muoversi.'],
  ['Opposizione', 'Il pianeta è nel segno di fronte al tuo: c’è da cercare un equilibrio, spesso con gli altri.'],
  ['Retrogrado', 'Visto dalla Terra il pianeta sembra tornare indietro: è un periodo adatto a rivedere e sistemare.'],
  ['Luna crescente e calante', 'Quando cresce si dice favorisca gli inizi, quando cala le conclusioni e il riposo.'],
  ['Ascendente', 'Il segno che sorgeva all’orizzonte quando sei nato: descrive come ti presenti agli altri.'],
  ['Decade', 'Ogni segno è diviso in tre parti di circa dieci giorni, ognuna con le sue sfumature.'],
];
const periodById = Object.fromEntries(PERIODS.map(p => [p.id, p]));

const DEFAULTS = { preset: 'notte', ...PRESETS.notte, font: 'classico', rating: 'ring', scale: 1, radius: 22, meter: 'el', icon: 'luna' };
// colore della barra nel riquadro "La giornata": 'el' (elemento del segno), 'accent' o un colore #hex
const meterColor = m => m === 'accent' ? 'var(--accent)' : /^#[0-9a-f]{6}$/i.test(m || '') ? m : 'var(--el)';

// ---------- storage sicuro ----------
const store = {
  get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// tiene solo valori validi: un tema arriva anche da un link (?t=) o da un testo incollato
function cleanTheme(o) {
  const out = {};
  if (!o || typeof o !== 'object') return out;
  const hex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
  for (const [k] of COLOR_FIELDS) if (hex(o[k])) out[k] = o[k];
  if (PRESETS[o.preset] || o.preset === null) out.preset = o.preset;
  if (FONTS[o.font]) out.font = o.font;
  if (RATING_STYLES.some(([id]) => id === o.rating)) out.rating = o.rating;
  for (const [k, lo, hi] of [['scale', .85, 1.25], ['radius', 0, 36], ['stars', 0, 1]]) {
    if (typeof o[k] === 'number' && o[k] >= lo && o[k] <= hi) out[k] = o[k];
  }
  if (o.meter === 'el' || o.meter === 'accent' || hex(o.meter)) out.meter = o.meter;
  if (o.icon === 'luna' || byId[o.icon]) out.icon = o.icon;
  return out;
}

// Il tema viaggia nell'indirizzo (?t=…) e nello start_url del manifest. Su iPhone Safari e
// l'app installata hanno memorie separate: al primo avvio l'app, ancora vuota, lo legge da lì.
const encTheme = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o))))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decTheme = s => JSON.parse(new TextDecoder().decode(
  Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
const themeFromUrl = (() => {
  try { const t = new URLSearchParams(location.search).get('t'); return t ? cleanTheme(decTheme(t)) : null; }
  catch { return null; }
})();

let theme = { ...DEFAULTS, ...(store.get('oroscopo.theme', null) ? cleanTheme(store.get('oroscopo.theme', {})) : themeFromUrl || {}) };
let current = store.get('oroscopo.sign', 'ariete');
let period = periodById[store.get('oroscopo.period', '')] ? store.get('oroscopo.period', '') : 'giornaliero';
let when = 'ora'; // 'prima' | 'ora' | 'dopo': ieri, oggi, domani (o settimana e mese)
let year = null;  // anno dell'oroscopo annuale, per l'invito in evidenza
const cache = {}; // risposte del server per indirizzo
const openTiles = new Set(); // riquadri a scomparsa aperti: restano aperti quando la pagina si ridisegna
let wheelAngle = null;

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- tema ----------
function applyTheme() {
  const r = document.documentElement.style;
  for (const [k] of COLOR_FIELDS) r.setProperty(`--${k}`, theme[k]);
  r.setProperty('--stars-opacity', theme.stars);
  r.setProperty('--text-scale', theme.scale);
  r.setProperty('--radius', theme.radius + 'px');
  r.setProperty('--meter', meterColor(theme.meter));
  const f = FONTS[theme.font] || FONTS.classico;
  r.setProperty('--font-display', f.display);
  r.setProperty('--font-body', f.body);
  document.querySelector('meta[name=theme-color]').content = theme.bg;
  store.set('oroscopo.theme', theme);
  applyIcon();
  syncInstallUrl();
}

// indirizzo e manifest portano il tema attuale: chi installa l'app da qui la ritrova uguale
let installTimer;
function syncInstallUrl() {
  clearTimeout(installTimer);
  installTimer = setTimeout(() => {
    const t = encTheme(theme);
    try {
      const u = new URL(location.href);
      u.searchParams.set('t', t);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch {}
    document.querySelector('link[rel=manifest]').href = `manifest.webmanifest?t=${t}`;
  }, 300);
}

// ---------- icona dell'app ----------
// 'luna' = l'icona originale (file statici); altrimenti l'id di un segno: glifo nel colore d'accento
// sullo stesso fondo notturno con le stelle. Telefono e browser leggono l'icona all'installazione.
const ICON_INK = '#100e1c', ICON_STAR = '#f3eefe', ICON_MOON = '#e8c26a';

function drawIcon(size, icon, accent) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d'), k = size / 512;
  x.fillStyle = ICON_INK;
  x.beginPath(); x.roundRect(0, 0, size, size, 112 * k); x.fill();
  const dot = (cx, cy, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx * k, cy * k, r * k, 0, Math.PI * 2); x.fill(); };
  if (!byId[icon]) {
    // l'icona originale, identica a public/icon.svg
    [[370, 350, 10], [400, 130, 7], [130, 120, 6]].forEach(([a, b, r]) => dot(a, b, r, ICON_STAR));
    dot(256, 256, 150, ICON_MOON);
    dot(316, 216, 138, ICON_INK);
    return c;
  }
  // cielo stellato lungo i bordi, lontano dal glifo
  [[428, 410, 9], [404, 112, 7], [112, 116, 6], [84, 316, 4], [256, 62, 3], [150, 438, 4]].forEach(([a, b, r]) => dot(a, b, r, ICON_STAR));
  x.fillStyle = accent;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `${Math.round(290 * k)}px 'Segoe UI Symbol', 'Apple Symbols', 'Noto Sans Symbols', serif`;
  x.fillText(byId[icon].g + VS, 256 * k, 270 * k);
  return c;
}

// sistema del dispositivo, per spiegare come reinstallare l'app con la nuova icona
function devicePlatform() {
  const ua = navigator.userAgent;
  // iPadOS si presenta come Mac: lo distingue lo schermo touch
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'pc';
}

const ICON_HINTS = {
  ios: "Per vederla sulla schermata Home, togli l'app e aggiungila di nuovo da Safari: scegli qui l'icona, poi Condividi → Aggiungi alla schermata Home.",
  android: "Per vederla sulla schermata Home, disinstalla l'app e installala di nuovo da Chrome: menu ⋮ → Installa app.",
  pc: "Nella scheda del browser l'icona cambia subito. Per vederla anche nell'app installata, disinstallala e installala di nuovo dall'icona di installazione nella barra degli indirizzi.",
};

let iconKey = null, iconTimer;
function applyIcon() {
  const icon = byId[theme.icon] ? theme.icon : 'luna';
  const key = icon === 'luna' ? 'luna' : `${icon}-${theme.accent.slice(1).toLowerCase()}`;
  if (key === iconKey) return;
  const first = iconKey === null;
  iconKey = key;
  const fav = document.querySelector('link[rel=icon]');
  const touch = document.querySelector('link[rel=apple-touch-icon]');
  if (icon === 'luna') {
    fav.type = 'image/svg+xml'; fav.href = 'icon.svg';
    touch.href = 'apple-touch-icon.png';
  } else {
    fav.type = 'image/png'; fav.href = drawIcon(64, icon, theme.accent).toDataURL('image/png');
    // iPhone: "Aggiungi alla schermata Home" usa questa immagine incorporata, anche quando
    // il server online ha perso i file salvati (molti servizi li cancellano a ogni riavvio)
    touch.href = drawIcon(180, icon, theme.accent).toDataURL('image/png');
  }

  // All'avvio non si invia niente: il server serve già l'ultima icona scelta agli indirizzi standard
  // (apple-touch-icon.png, icon-192.png, manifest…). Su iPhone Safari e l'app installata hanno
  // memorie separate: se Safari inviasse la sua scelta a ogni apertura, cancellerebbe quella dell'app.
  if (first) return;
  clearTimeout(iconTimer);
  // al server solo quando l'accento smette di cambiare (il selettore colore manda molti eventi)
  iconTimer = setTimeout(async () => {
    const body = { key };
    if (icon !== 'luna') {
      body.images = {};
      for (const s of [180, 192, 512]) body.images[s] = drawIcon(s, icon, theme.accent).toDataURL('image/png');
    }
    try {
      await fetch('/api/icon', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    } catch {}
  }, 600);
}

function setTheme(patch, rerender = false) {
  theme = { ...theme, ...patch };
  applyTheme();
  renderSettings();
  if (rerender) renderMain();
}

function renderSettings() {
  $('#presets').innerHTML = Object.entries(PRESETS).map(([id, p]) => `
    <button class="preset" data-preset="${id}" aria-pressed="${theme.preset === id}">
      <span class="sw" style="background:${p.bg}">
        <i style="background:${p.surface}"></i><i style="background:${p.accent}"></i><i style="background:${p.text}"></i>
      </span>
      <span class="nm">${p.name}</span>
    </button>`).join('');

  $('#colors').innerHTML = COLOR_FIELDS.map(([k, label]) => `
    <label><input type="color" data-color="${k}" value="${theme[k]}"><span>${label}</span></label>`).join('');

  $('#fonts').innerHTML = Object.entries(FONTS).map(([id, f]) => `
    <button data-font="${id}" aria-pressed="${theme.font === id}">
      <span class="a" style="font-family:${f.display}">${f.name}, Leone</span>
      <span class="b" style="font-family:${f.body}">Una giornata piena di energia</span>
    </button>`).join('');

  $('#ratingStyle').innerHTML = RATING_STYLES.map(([id, label]) =>
    `<button data-rating="${id}" aria-pressed="${theme.rating === id}">${label}</button>`).join('');

  const custom = /^#/.test(theme.meter || '');
  $('#meterStyle').innerHTML = `
    <button data-meter="el" aria-pressed="${!custom && theme.meter !== 'accent'}">Elemento</button>
    <button data-meter="accent" aria-pressed="${theme.meter === 'accent'}">Accento</button>
    <label class="pick" data-on="${custom}">
      <input type="color" id="meterColor" value="${custom ? theme.meter : theme.accent}">
      <span>Scegli</span>
    </label>`;

  const curIcon = byId[theme.icon] ? theme.icon : 'luna';
  $('#iconPick').innerHTML = [{ id: 'luna', name: 'Luna' }, ...SIGNS].map(s => `
    <button data-icon="${s.id}" aria-pressed="${curIcon === s.id}" aria-label="${s.name}" title="${s.name}">
      <img src="${drawIcon(88, s.id, theme.accent).toDataURL('image/png')}" alt="">
    </button>`).join('');

  $('#textScale').value = theme.scale;
  $('#radius').value = theme.radius;
  $('#stars').value = theme.stars;
}

function bindSettings() {
  const sheet = $('#sheet'), scrim = $('#scrim');
  const open = () => { scrim.hidden = false; sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); };
  const close = () => {
    scrim.hidden = true; sheet.classList.remove('open', 'dragging'); sheet.setAttribute('aria-hidden', 'true');
    // il pannello scende dalla posizione in cui è stato lasciato
    requestAnimationFrame(() => { sheet.style.removeProperty('--drag'); scrim.style.removeProperty('--drag-p'); });
  };
  $('#openSettings').onclick = open;
  scrim.onclick = close;

  // trascina verso il basso per chiudere: dalla maniglia/titolo, o dal contenuto se è già in cima
  let y0 = null, x0 = 0, t0 = 0, dy = 0, dragging = false;
  sheet.addEventListener('touchstart', e => {
    if (e.touches.length > 1 || e.target.closest('input[type=range]')) return;
    const fromTop = e.target.closest('.sheet-handle, .sheet-head');
    if (!fromTop && sheet.scrollTop > 0) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; t0 = Date.now(); dy = 0; dragging = false;
  }, { passive: true });
  sheet.addEventListener('touchmove', e => {
    if (y0 === null) return;
    dy = e.touches[0].clientY - y0;
    const dx = e.touches[0].clientX - x0;
    if (!dragging) {
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
      if (dy <= 0 || Math.abs(dx) > dy || sheet.scrollTop > 0) { y0 = null; return; } // scorrimento normale
      dragging = true;
      sheet.classList.add('dragging');
    }
    e.preventDefault();
    const d = Math.max(0, dy);
    sheet.style.setProperty('--drag', `${d}px`);
    scrim.style.setProperty('--drag-p', Math.min(d / sheet.offsetHeight, 1).toFixed(3));
  }, { passive: false });
  const endDrag = () => {
    if (y0 === null) return;
    y0 = null;
    if (!dragging) return;
    dragging = false;
    const fast = dy / Math.max(Date.now() - t0, 1) > .5; // gesto rapido verso il basso
    if (dy > Math.min(140, sheet.offsetHeight * .3) || fast) return close();
    sheet.classList.remove('dragging'); // torna su con la sua transizione
    sheet.style.removeProperty('--drag');
    scrim.style.removeProperty('--drag-p');
  };
  sheet.addEventListener('touchend', endDrag);
  sheet.addEventListener('touchcancel', endDrag);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  sheet.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.preset) { const { name, ...p } = PRESETS[b.dataset.preset]; setTheme({ preset: b.dataset.preset, ...p }); }
    if (b.dataset.font) setTheme({ font: b.dataset.font });
    if (b.dataset.rating) setTheme({ rating: b.dataset.rating }, true);
    if (b.dataset.meter) setTheme({ meter: b.dataset.meter });
    if (b.dataset.icon) setTheme({ icon: b.dataset.icon });
  });
  sheet.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.color) { theme = { ...theme, [t.dataset.color]: t.value, preset: null }; applyTheme(); }
    if (t.id === 'textScale') { theme.scale = +t.value; applyTheme(); }
    if (t.id === 'radius') { theme.radius = +t.value; applyTheme(); }
    if (t.id === 'stars') { theme.stars = +t.value; applyTheme(); }
    if (t.id === 'meterColor') { theme.meter = t.value; applyTheme(); }
  });
  sheet.addEventListener('change', e => { if (e.target.dataset.color || e.target.id === 'meterColor') renderSettings(); });

  $('#resetTheme').onclick = () => { theme = { ...DEFAULTS }; applyTheme(); renderSettings(); renderMain(); toast('Tema ripristinato'); };
  $('#exportTheme').onclick = async () => {
    const json = JSON.stringify(theme);
    try { await navigator.clipboard.writeText(json); toast('Tema copiato'); }
    catch { prompt('Copia questo tema:', json); }
  };
  $('#importTheme').onclick = async () => {
    let txt = null;
    try { txt = await navigator.clipboard.readText(); } catch {}
    if (!txt || !txt.trim().startsWith('{')) txt = prompt('Incolla qui il tema copiato:');
    if (!txt) return;
    try { setTheme(cleanTheme(JSON.parse(txt)), true); toast('Tema incollato'); }
    catch { toast('Il testo incollato non è un tema valido'); }
  };
}

// ---------- ruota zodiacale ----------
function buildWheel() {
  const R = 128;
  let svg = `<circle class="ring outer" r="150"/><circle class="ring" r="106"/>`;
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90 + 15) * Math.PI / 180; // separatori tra i segni
    svg += `<line class="tick" x1="${Math.cos(a) * 108}" y1="${Math.sin(a) * 108}" x2="${Math.cos(a) * 148}" y2="${Math.sin(a) * 148}"/>`;
  }
  SIGNS.forEach((s, i) => {
    const a = (i * 30 - 90) * Math.PI / 180;
    const x = (Math.cos(a) * R).toFixed(1), y = (Math.sin(a) * R).toFixed(1);
    // area di tocco invisibile: il glifo da solo è troppo piccolo per il dito
    svg += `<circle class="hit" data-sign="${s.id}" cx="${x}" cy="${y}" r="21"/>`;
    svg += `<text class="gl" data-sign="${s.id}" x="${x}" y="${y}" transform="rotate(${i * 30} ${x} ${y})">${s.g}${VS}<title>${s.name}</title></text>`;
  });
  const wheel = $('#wheel');
  wheel.innerHTML = svg;
  wheel.addEventListener('click', e => { const t = e.target.closest('[data-sign]'); if (t) select(t.dataset.sign); });
}

function turnWheel(id) {
  const target = -SIGNS.findIndex(s => s.id === id) * 30;
  if (wheelAngle === null) wheelAngle = target + 90; // primo avvio: piccolo giro d'entrata
  // percorso più breve verso il segno scelto
  let delta = ((target - wheelAngle) % 360 + 540) % 360 - 180;
  wheelAngle += delta;
  const wheel = $('#wheel');
  requestAnimationFrame(() => { wheel.style.setProperty('--a', `${wheelAngle}deg`); });
  wheel.querySelectorAll('.gl').forEach(g => g.classList.toggle('on', g.dataset.sign === id));
}

// la costellazione del segno si disegna stella dopo stella, poi resta tenue dietro il nome
let drawnSign = null;
function drawConstellation(id) {
  if (id === drawnSign) return;
  drawnSign = id;
  const [stars, paths] = CONSTELLATIONS[id];
  const STEP = 1100 / paths.reduce((n, p) => n + p.length - 1, 0); // stessa durata per tutti i segni
  const litAt = {}; // ogni stella si accende quando la raggiunge il tratto
  let t = 250, lines = '';
  for (const p of paths) {
    litAt[p[0]] ??= t;
    for (let i = 1; i < p.length; i++) {
      const [a, b] = [stars[p[i - 1]], stars[p[i]]];
      lines += `<line pathLength="1" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" style="--t:${Math.round(t)}ms;--d:${Math.round(STEP)}ms"/>`;
      t += STEP;
      litAt[p[i]] ??= t;
    }
  }
  const svg = $('#constellation');
  svg.querySelectorAll('g').forEach(g => { g.classList.add('out'); setTimeout(() => g.remove(), 300); });
  svg.insertAdjacentHTML('beforeend', `<g>${lines}${stars.map(([x, y, r], i) =>
    `<circle cx="${x}" cy="${y}" r="${r}" style="--t:${Math.round(litAt[i])}ms"/>`).join('')}</g>`);
}

// ---------- rendering ----------
function marks(n) {
  if (theme.rating === 'bar') return `<div class="marks bar"><i style="width:${(n / 5) * 100}%"></i></div>`;
  const cls = theme.rating === 'dots' ? 'dots' : 'stars';
  const one = on => cls === 'dots' ? `<span class="${on ? '' : 'off'}"></span>` : `<span class="${on ? '' : 'off'}">★</span>`;
  return `<div class="marks ${cls}">${[1, 2, 3, 4, 5].map(i => one(i <= n)).join('')}</div>`;
}

function rateTile(label, v, i) {
  if (theme.rating === 'ring') {
    const r = 32, c = 2 * Math.PI * r;
    return `<div class="tile third rate" style="--i:${i}">
      <div class="gauge" style="--c:${c.toFixed(1)};--i:${i}">
        <svg viewBox="0 0 74 74"><circle class="track" cx="37" cy="37" r="${r}"/>
          <circle class="fill" cx="37" cy="37" r="${r}" style="stroke-dashoffset:${(c * (1 - v / 5)).toFixed(1)}"/></svg>
        <b>${v}<small>/5</small></b>
      </div>
      <p class="label">${label}</p>
    </div>`;
  }
  return `<div class="tile third rate" style="--i:${i}">
    <p class="num">${v}<small>/5</small></p>${marks(v)}<p class="label">${label}</p>
  </div>`;
}

// prima frase in evidenza; il resto mantiene i paragrafi (l'annuale ne ha diversi)
function splitLead(text) {
  const paras = String(text || '').split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
  const first = paras.shift() || '';
  const m = first.match(/^(.+?[.!?])\s+(.+)$/s);
  if (m) paras.unshift(m[2]);
  return [m ? m[1] : first, paras];
}

// indirizzi dei dati per la scelta attuale: elenco dei 12 segni, dettaglio e scheda del segno.
// L'elenco arriva subito per tutti i segni; settimana e mese lo hanno solo per il periodo in corso.
const urls = () => ({
  list: when === 'ora' || period === 'giornaliero' ? `/api/oroscopo?period=${period}&when=${when}` : null,
  detail: `/api/oroscopo?period=${period}&when=${when}&sign=${current}`,
  profile: `/api/segno?sign=${current}`,
});
function view() {
  const u = urls();
  const list = cache[u.list] || null, detail = cache[u.detail] || null;
  return { list, detail, profile: cache[u.profile] || null, h: detail || list?.signs[current] || null };
}

function periodLabel(day) {
  if (!day) return when === 'ora' ? periodById[period].now : '…';
  if (period === 'settimanale') return `Settimana ${day.replace(/\s*-\s*/, ' – ')}`;
  if (period === 'annuale') return `Anno ${day.match(/\b20\d\d\b/)?.[0] || day}`;
  return day;
}

// i mezzi voti si scrivono come sul sito: 9½
const fmtScore = v => (v % 1 ? `${Math.floor(v) || ''}½` : String(v));
const glyph = s => `<span class="g">${s.g}${VS}</span>`;

function renderHero(s) {
  document.documentElement.style.setProperty('--el', ELEMENT_COLORS[s.el]);
  const title = $('.title');
  $('#signName').textContent = s.name;
  $('#signRange').textContent = s.range;
  title.classList.remove('swap'); void title.offsetWidth; title.classList.add('swap');
  $('#facts').innerHTML = `
    <span class="fact"><i class="dot"></i>${s.el}</span>
    <span class="fact"><span class="k">pianeta</span> ${s.pl}</span>`;
  turnWheel(s.id);
  drawConstellation(s.id);
}

// riga che apre una tendina: da aperta dice come richiuderla
const moreLabel = text => `<summary><span class="when-closed">${text}</span><span class="when-open">Tocca per chiudere</span></summary>`;

// riquadro a scomparsa
function fold(key, title, hint, body, i) {
  return `<details class="tile fold pair" data-fold="${key}" style="--i:${i}" ${openTiles.has(key) ? 'open' : ''}>
    <summary><span><h2>${esc(title)}</h2>${hint ? `<small>${esc(hint)}</small>` : ''}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
    <div class="fold-body">${body}</div>
  </details>`;
}
const defs = rows => `<dl class="defs">${rows.map(r => `<div><dt>${esc(r.title)}</dt><dd>${esc(r.text)}</dd></div>`).join('')}</dl>`;
const paras = list => (list || []).map(p => `<p>${esc(p)}</p>`).join('');

// le parti di ogni pagina, dall'alto in basso
function yearTile(s, i) {
  if (!year || period === 'annuale') return '';
  return `<button class="tile year" data-go="annuale" style="--i:${i}">
    <b>${esc(year)}</b>
    <span><strong>${esc(s.name)}, che anno sarà per te?</strong><small>Amore, lavoro, fortuna e i mesi da segnare</small></span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
  </button>`;
}

function rankingTile(list, i) {
  const order = Object.values(list?.signs || {}).filter(x => x.rank && byId[x.sign]).sort((a, b) => a.rank - b.rank);
  if (order.length < 4) return '';
  const day = periodById[period].when[WHEN.indexOf(when)].toLowerCase();
  const rest = order.slice(3).map(x => `<button data-sign="${x.sign}" aria-current="${x.sign === current}">
      <span class="pos">${x.rank}°</span>${glyph(byId[x.sign])}<span class="s">${byId[x.sign].name}</span>
      <i class="line"><i style="width:${Math.min(x.score * 10, 100)}%"></i></i><b>${fmtScore(x.score)}</b></button>`).join('');
  return `<div class="tile" style="--i:${i}">
    <div class="aff-head"><h2>La classifica di ${day}</h2></div>
    <div class="aff podium">${order.slice(0, 3).map(x => `<button data-sign="${x.sign}" aria-current="${x.sign === current}">
      ${glyph(byId[x.sign])}<span class="s">${byId[x.sign].name}</span><span class="t">${x.rank}° · voto ${fmtScore(x.score)}</span></button>`).join('')}</div>
    <details class="more" data-fold="classifica" ${openTiles.has('classifica') ? 'open' : ''}>
      ${moreLabel('Tutti gli altri segni')}<div class="rank">${rest}</div>
    </details>
  </div>`;
}

function profileSection(x) {
  return paras(x.paragraphs) + (x.items.length ? defs(x.items) : '')
    + x.parts.map(p => `<h4>${esc(p.title)}</h4>${profileSection(p)}`).join('');
}

// dir: verso in cui scivola la pagina; still: ridisegna senza animazioni (sono arrivati altri dati)
function renderMain(dir, still = false) {
  const main = $('#main');
  const s = byId[current];
  const P = periodById[period];
  const { list, detail, profile, h } = view();
  if (!still) renderHero(s);
  $('#day').textContent = periodLabel(h?.day);
  if (!h) { main.innerHTML = '<div class="state">Sto leggendo le stelle…</div>'; return; }

  const r = h.ratings || {};
  const rates = [['Amore', r.amore], ['Lavoro', r.lavoro], ['Soldi', r.soldi], ['Fortuna', r.fortuna]].filter(([, v]) => v != null);
  const avg = rates.length ? rates.reduce((a, [, v]) => a + v, 0) / rates.length : null;
  const mood = avg ? Math.round(avg) : null;
  const [lead, rest] = splitLead(h.text);
  const sections = [['Amore', h.sections?.amore], ['Lavoro', h.sections?.lavoro], ['Fortuna', h.sections?.fortuna]].filter(([, t]) => t);
  const affLabels = [['amore', 'in amore'], ['amicizia', 'in amicizia'], ['lavoro', 'al lavoro']];
  // la parola arriva col dettaglio: intanto il riquadro tiene il posto, così sotto non salta niente
  const hasWord = h.word || (!detail && (period === 'giornaliero' || period === 'annuale'));
  const months = h.year?.months;
  const today = period === 'giornaliero' && when === 'ora';
  const news = list?.articles || [];
  let i = 0;

  main.innerHTML = `
    <div class="grid ${still ? 'still' : 'in'}">
      ${yearTile(s, i++)}
      ${rates.map(([l, v]) => rateTile(l, v, i++)).join('')}

      ${mood ? `<div class="tile ${hasWord ? 'half' : ''} mood" style="--i:${i++}">
        <p class="label">${P.mood}</p>
        <div>
          <p class="big">${(period === 'mensile' || period === 'annuale' ? MOODS_M : MOODS)[mood]}</p>
          <p class="sub">${h.score != null ? `voto ${fmtScore(h.score)}, ${h.rank}° su 12` : `media ${avg.toFixed(1).replace('.', ',')} su 5`}</p>
          <div class="meter">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= mood ? 'on' : ''}"></i>`).join('')}</div>
        </div>
      </div>` : ''}

      ${hasWord ? `<div class="tile ${mood ? 'half' : ''} word" style="--i:${i++}">
        <p class="label">${period === 'annuale' ? "Parola dell'anno" : 'Parola del giorno'}</p>
        <p class="big" style="--n:${Math.max(...(h.word || '').split(' ').map(w => w.length))}">${esc(h.word || '…')}</p>
      </div>` : ''}

      <article class="tile reading" style="--i:${i++}">
        <p class="lead">${esc(lead)}</p>
        ${rest.map(p => `<p class="rest">${esc(p)}</p>`).join('')}
        ${sections.map(([l, t]) => `<section><h3>${l}</h3><p class="rest">${esc(t)}</p></section>`).join('')}
      </article>

      ${h.tip ? `<div class="tile tip pair" style="--i:${i++}"><p class="label">Il consiglio</p><p>${esc(h.tip.charAt(0).toUpperCase() + h.tip.slice(1))}</p></div>` : ''}

      ${h.year?.phases.length ? `<div class="tile cols" style="--i:${i++}">
        <div class="aff-head"><h2>L'anno in tre tempi</h2></div>${defs(h.year.phases)}
      </div>` : ''}
      ${months ? `<div class="tile pair" style="--i:${i++}">
        <div class="aff-head"><h2>I mesi da segnare</h2></div>
        <div class="months">${[['Amore', months.amore], ['Lavoro', months.lavoro], ['Fortuna', months.fortuna]].filter(([, m]) => m)
          .map(([l, m]) => `<p><span class="t">${l}</span><b>${esc(m)}</b></p>`).join('')}</div>
      </div>` : ''}

      ${h.affinity ? `<div class="tile pair" style="--i:${i++}">
        <div class="aff-head"><h2>Con chi va meglio</h2></div>
        <div class="aff">
          ${affLabels.map(([k, l]) => {
            const a = byId[h.affinity?.[k]];
            return a ? `<button data-sign="${a.id}">${glyph(a)}<span class="s">${a.name}</span><span class="t">${l}</span></button>` : '';
          }).join('')}
        </div>
      </div>` : ''}

      ${rankingTile(list, i++)}

      ${h.sky?.length ? `<div class="tile cols" style="--i:${i++}">
        <div class="aff-head"><h2>Il cielo per ${esc(s.name)}</h2></div>
        ${today && profile?.sky ? `<p class="sum">${esc(profile.sky.summary)}</p>` : ''}${defs(h.sky)}
        ${today && profile?.sky?.rows.length ? `<details class="more" data-fold="pianeti" ${openTiles.has('pianeti') ? 'open' : ''}>
          ${moreLabel('Pianeta per pianeta')}${defs(profile.sky.rows)}</details>` : ''}
      </div>` : ''}

      ${profile?.sections.length ? `<h2 class="group">Conosci ${esc(s.name)}</h2>
        ${profile.intro ? `<div class="tile intro"><p>${esc(profile.intro)}</p></div>` : ''}
        ${profile.sections.map((x, n) => fold(`scheda-${n}`, x.title, '', profileSection(x), i)).join('')}` : ''}

      <h2 class="group">Per saperne di più</h2>
      ${fold('glossario', 'Le parole del cielo', 'Trigono, quadratura, retrogrado…', defs(GLOSSARY.map(([title, text]) => ({ title, text }))), i)}
      ${fold('come', 'Come nascono voti e classifica', '', paras([
        'Le stelle, il voto e la classifica sono di onlyoroscopo.com. Ogni giorno il sito guarda dove si trovano i pianeti e che angoli formano con ogni segno.',
        'Il giudizio del riquadro “' + P.mood + '” è invece la media delle stelle di amore, lavoro e fortuna, calcolata da questa app.']), i)}
      ${news.length ? fold('rubriche', 'Dalle rubriche', 'Articoli su onlyoroscopo.com', news.map(a =>
        `<a class="article" href="${esc(a.link)}" target="_blank" rel="noopener"><b>${esc(a.title)}</b><span>${esc(a.summary)}</span></a>`).join(''), i) : ''}
    </div>`;
  markPairs(main.firstElementChild);

  if (still) return;
  main.classList.remove('enter', 'enter-l');
  if (dir) { void main.offsetWidth; main.classList.add(dir < 0 ? 'enter-l' : 'enter'); }
}

// su pc i riquadri .pair stanno a due a due: se in una fila ne resta uno solo, prende tutta la larghezza
function markPairs(grid) {
  let run = 0;
  for (const tile of grid.children) {
    run = tile.classList.contains('pair') ? run + 1 : 0;
    tile.classList.toggle('solo', run % 2 === 1 && !tile.nextElementSibling?.classList.contains('pair'));
  }
}

// apre o chiude una tendina facendone scorrere l'altezza; un tocco a metà riparte da dov'è
function slide(box) {
  const from = box.offsetHeight;
  const opening = !box.open || box.classList.contains('closing');
  box.getAnimations().forEach(a => a.cancel());
  box.open = opening;
  const to = box.offsetHeight;
  box.open = true; // mentre si chiude il contenuto deve restare visibile
  box.classList.add('sliding');
  box.classList.toggle('closing', !opening);
  // più c'è da scorrere più dura, con partenza morbida: sui telefoni non sembra uno scatto
  const timing = { duration: Math.min(560, 300 + Math.abs(to - from) * .3), easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' };
  const body = box.querySelector(':scope > :not(summary)');
  const now = getComputedStyle(body).opacity;
  body.getAnimations().forEach(a => a.cancel());
  const fade = body.animate({ opacity: [opening && now === '1' ? 0 : now, opening ? 1 : 0] }, timing);
  const move = box.animate({ height: [`${from}px`, `${to}px`] }, timing);
  move.onfinish = () => {
    box.open = opening;
    box.classList.remove('sliding', 'closing');
    move.cancel();
    fade.cancel();
  };
}

function bindMain() {
  const main = $('#main');
  main.addEventListener('click', e => {
    const box = e.target.closest('summary')?.parentElement;
    if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    slide(box);
  });
  main.addEventListener('click', e => {
    const b = e.target.closest('[data-sign], [data-go]');
    if (!b) return;
    if (b.dataset.sign) return select(b.dataset.sign);
    setPeriod(b.dataset.go);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  main.addEventListener('toggle', e => { // "toggle" non risale: si ascolta in cattura
    const k = e.target.dataset?.fold;
    if (!k) return;
    // le barre si riempiono solo quando apri tu la classifica, non quando la pagina si ridisegna
    if (k === 'classifica' && e.target.open && !openTiles.has(k) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      e.target.querySelectorAll('.line i').forEach((bar, n) => bar.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'none' }],
        { duration: 700, delay: n * 45, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }));
    }
    openTiles[e.target.open ? 'add' : 'delete'](k);
  }, true);
}

function renderSigns() {
  $('#signs').innerHTML = SIGNS.map(s => `
    <button class="chip" data-sign="${s.id}" aria-current="${s.id === current}">
      <span class="g">${s.g}${VS}</span><span class="n">${s.name}</span>
    </button>`).join('');
  $('#signs').onclick = e => { const b = e.target.closest('[data-sign]'); if (b) select(b.dataset.sign); };
}

function renderPeriods() {
  const nav = $('#periods');
  nav.innerHTML = PERIODS.map(p =>
    `<button role="tab" data-period="${p.id}" aria-selected="${p.id === period}">${p.tab}</button>`).join('') +
    '<i class="pill" aria-hidden="true"></i>';
  nav.onclick = e => { const b = e.target.closest('[data-period]'); if (b) setPeriod(b.dataset.period); };
  nav.onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    const i = PERIODS.findIndex(p => p.id === period);
    const next = PERIODS[(i + d + PERIODS.length) % PERIODS.length].id;
    setPeriod(next);
    nav.querySelector(`[data-period="${next}"]`).focus();
  };
  markPeriod();
}

function markPeriod() {
  const nav = $('#periods');
  const i = PERIODS.findIndex(p => p.id === period);
  nav.style.setProperty('--at', i);
  nav.querySelectorAll('[data-period]').forEach(b => {
    const on = b.dataset.period === period;
    b.setAttribute('aria-selected', on);
    b.tabIndex = on ? 0 : -1;
  });
  const labels = periodById[period].when;
  $('#when').hidden = !labels;
  if (labels) $('#when').innerHTML = labels.map((l, n) => `<button data-when="${WHEN[n]}" aria-pressed="${WHEN[n] === when}">${l}</button>`).join('');
}

function setWhen(w) {
  if (!WHEN.includes(w) || w === when) return;
  const dir = WHEN.indexOf(w) - WHEN.indexOf(when);
  when = w;
  markPeriod();
  renderMain(dir);
  load();
}

function setPeriod(id) {
  if (!periodById[id] || id === period) return;
  period = id;
  when = 'ora';
  store.set('oroscopo.period', id);
  markPeriod();
  renderMain();
  load();
}

function renderFoot(warning) {
  $('#foot').innerHTML = `
    ${warning ? `<p>⚠︎ ${esc(warning)}</p>` : ''}
    <p>Testi di <a href="${esc(view().detail?.link || 'https://onlyoroscopo.com/')}" target="_blank" rel="noopener">onlyoroscopo.com</a></p>`;
}

// ---------- tira giù per aggiornare ----------
// la pagina scende con resistenza crescente e la ruota gira col dito;
// oltre la soglia, al rilascio la ruota fa un giro completo e i dati si aggiornano
function bindPullToRefresh() {
  const MAX = 130, THRESHOLD = 76, K = 210;
  const ptr = $('#ptr'), label = ptr.querySelector('span'), root = document.documentElement;
  let y0 = null, x0 = 0, dist = 0, active = false, busy = false;

  const set = d => {
    dist = d;
    root.style.setProperty('--pull', `${d}px`);
    root.style.setProperty('--pull-deg', `${(d * 1.1).toFixed(1)}deg`);
    root.style.setProperty('--pull-p', Math.min(d / THRESHOLD, 1));
    const ready = d >= THRESHOLD;
    ptr.classList.toggle('ready', ready);
    if (!busy) label.textContent = ready ? 'Rilascia per aggiornare' : 'Tira per aggiornare';
  };

  window.addEventListener('touchstart', e => {
    if (busy || window.scrollY > 0 || e.touches.length > 1 || e.target.closest('.sheet, .signs, .periods')) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; active = false;
  }, { passive: true });

  window.addEventListener('touchmove', e => {
    if (y0 === null) return;
    const dy = e.touches[0].clientY - y0, dx = e.touches[0].clientX - x0;
    if (!active) {
      // decidi al primo movimento: verso il basso e più verticale che orizzontale
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
      if (dy <= 0 || Math.abs(dx) > dy || window.scrollY > 0) { y0 = null; return; }
      active = true;
      root.classList.add('pulling');
    }
    e.preventDefault();
    set(MAX * (1 - Math.exp(-Math.max(dy, 0) / K)));
  }, { passive: false });

  const end = async () => {
    if (y0 === null) return;
    y0 = null;
    if (!active) return;
    active = false;
    root.classList.remove('pulling');
    if (dist < THRESHOLD) { set(0); return; }

    busy = true;
    ptr.classList.add('busy');
    label.textContent = 'Aggiorno…';
    set(THRESHOLD); // resta abbastanza giù da mostrare rotella e scritta
    wheelAngle += 360; // un giro completo della ruota
    $('#wheel').style.setProperty('--a', `${wheelAngle}deg`);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const t0 = Date.now();
    const ok = await load(true);
    await wait(Math.max(0, 700 - (Date.now() - t0))); // lascia finire il giro
    ptr.classList.remove('busy');
    if (ok) {
      // la rotella si chiude in una spunta, resta un attimo, poi la pagina risale piano
      ptr.classList.add('done');
      label.textContent = 'Aggiornato';
      await wait(900);
    }
    root.classList.add('settling');
    set(0); // ancora "busy": la scritta resta "Aggiornato" mentre sfuma
    await wait(700);
    busy = false;
    ptr.classList.remove('done');
    root.classList.remove('settling');
  };
  window.addEventListener('touchend', end);
  window.addEventListener('touchcancel', end);
}

function select(id, dir) {
  if (!byId[id]) return;
  if (dir === undefined) {
    const a = SIGNS.findIndex(s => s.id === current), b = SIGNS.findIndex(s => s.id === id);
    dir = b === a ? 0 : b > a ? 1 : -1;
  }
  current = id;
  store.set('oroscopo.sign', id);
  document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-current', c.dataset.sign === id));
  document.querySelector(`.chip[data-sign="${id}"]`)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  renderMain(dir);
  load();
  if (window.scrollY > 200) window.scrollTo({ top: 0, behavior: 'smooth' });
}

// swipe orizzontale tra i segni (sul contenuto e sulla ruota)
function bindSwipe(el) {
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const i = SIGNS.findIndex(s => s.id === current);
    const next = SIGNS[(i + (dx < 0 ? 1 : -1) + SIGNS.length) % SIGNS.length];
    select(next.id, dx < 0 ? 1 : -1);
  });
}

// ---------- dati ----------
const FRESH_MS = 10 * 60 * 1000; // passando da un segno all'altro non si richiede ciò che è appena arrivato
const loadedAt = {};

async function getJson(url, force) {
  if (!force && cache[url] && !cache[url].warning && !cache[url].offline && Date.now() - loadedAt[url] < FRESH_MS) return false;
  const res = await fetch(url + (force ? '&refresh' : ''), { cache: 'no-store' });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || `il server ha risposto ${res.status}`);
  const changed = cache[url]?.fetchedAt !== json.fetchedAt;
  cache[url] = json;
  loadedAt[url] = Date.now();
  if (typeof json.year === 'string') year = json.year.match(/\b20\d\d\b/)?.[0] || null; // solo dagli elenchi
  return changed;
}

async function load(force = false) {
  const u = urls();
  const isCurrent = () => urls().detail === u.detail; // nel frattempo può essere cambiata la scelta
  const errors = [];
  await Promise.all([u.list, u.detail, u.profile].filter(Boolean).map(async url => {
    const before = !!view().h;
    try {
      const changed = await getJson(url, force);
      if (changed && isCurrent()) renderMain(0, before); // la prima volta con l'animazione d'entrata
    } catch (err) { errors.push(err); }
  }));
  if (!isCurrent()) return;
  const got = [u.list, u.detail, u.profile].map(x => cache[x]).filter(Boolean);
  if (!view().h) $('#main').innerHTML = `<div class="state">Non riesco a scaricare l'oroscopo: ${esc(errors[0]?.message)}.<br>Tira giù la pagina per riprovare.</div>`;
  renderFoot(got.some(x => x.offline) ? 'Sei offline: stai vedendo l’ultimo oroscopo scaricato'
    : got.find(x => x.warning)?.warning || errors[0]?.message);
  const ok = !errors.length && !got.some(x => x.warning || x.offline);
  if (force && !ok) toast('Aggiornamento non riuscito');
  return ok;
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

// ---------- avvio ----------
applyTheme();
renderSettings();
bindSettings();
buildWheel();
renderSigns();
renderPeriods();
renderMain();
bindMain();
$('#when').onclick = e => { const b = e.target.closest('[data-when]'); if (b) setWhen(b.dataset.when); };
bindSwipe($('#main'));
bindSwipe($('.wheel-wrap'));
bindPullToRefresh();
$('#iconHint').textContent = ICON_HINTS[devicePlatform()];
load();
requestAnimationFrame(() => document.querySelector(`.chip[data-sign="${current}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' }));

// ricarica quando l'app torna in primo piano (es. il mattino dopo)
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') load(); });

// PWA: si aggiorna da sola. Il service worker confronta i file col server all'avvio e quando l'app
// torna in primo piano; se sono cambiati, la pagina si ricarica (tema, segno e periodo restano).
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  const RELOADED = 'oroscopo.aggiornata';
  const session = { get: () => { try { return +sessionStorage.getItem(RELOADED) || 0; } catch { return 0; } },
    set: () => { try { sessionStorage.setItem(RELOADED, Date.now()); } catch {} } };
  let pending = false;
  const applyUpdate = () => {
    // mai mentre si personalizza la grafica, e al massimo una volta al minuto
    if (!pending || $('#sheet').classList.contains('open') || Date.now() - session.get() < 60_000) return;
    pending = false;
    session.set();
    location.reload();
  };
  const check = () => {
    applyUpdate();
    sw.getRegistration().then(r => r?.update()).catch(() => {});
    sw.ready.then(r => r.active?.postMessage('controlla'));
  };
  sw.addEventListener('message', e => { if (e.data === 'nuova-versione') { pending = true; applyUpdate(); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  window.addEventListener('load', () => sw.register('/sw.js', { updateViaCache: 'none' }).then(check).catch(() => {}));
  if (Date.now() - session.get() < 10_000) toast('App aggiornata');
}
