// Planches de choix des photos : pour chaque sujet (fiche, plat, lieu, ville…), jusqu'à 6 photos libres candidates
// (image principale de l'article Wikipédia, autres photos de l'article, recherche Wikimedia Commons), en vignettes numérotées.
// Sert à choisir à l'œil la photo la plus représentative, puis à l'inscrire dans countries/<pays>/photos.js (window.PHOTOPICK).
// Usage : node scripts/review-images.mjs fr [premier sujet, 0 par défaut] → 120 sujets : review/fr/sheet-NNN.jpg + candidates-N.json
// Lancé par .github/workflows/images.yml en mode « review » (les serveurs de GitHub ont accès à Wikimedia).
import fs from 'node:fs';
import vm from 'node:vm';
import sharp from 'sharp';
const UA = 'KitaBelajar-image-review/1.1 (https://github.com/Mastoto33/kita-belajar; static educational site)';
const CC = process.argv[2] || 'fr', QMODE = process.argv[3] === 'q', FROM = QMODE ? 0 : +(process.argv[3] || 0), T0 = Date.now(), BUDGET = 15 * 60 * 1000;
const OUT = 'review/' + CC, TW = 200, TH = 150, NC = 6, ROWS = 10, LAB = 26;
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['media.js', 'catalog.js', 'catalog2.js', 'itins.js', 'cities.js', 'cities2.js', 'pop.js', 'regions.js', 'photos.js'].map(f => 'countries/' + CC + '/' + f)) if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
const W = ctx.window, M = W.MEDIA || {};
// sujets visibles d'abord (régions, plats et lieux, villes, itinéraires), puis histoire, figures, musique
let titles = [...new Set([...Object.values(M.prov || {}), ...(W.CATALOG || []).map(c => c.w), ...(W.CITIES || []).map(x => x.w), ...(W.ITINS || []).map(x => x.w), ...Object.values(M.item || {}), ...(M.hist || []), ...(M.fig || []), ...(M.extra || []), ...(((W.POP || {}).music) || []).flatMap(g => g.items.map(x => x.w)), ...(((W.POP || {}).trends) || []).map(x => x.w)].filter(Boolean))].slice(FROM, FROM + 120);
// mode « q » : seulement les sujets à revoir (recherches PHOTOQ et nouveaux titres PHOTOREV)
const PQ = W.PHOTOQ || {};
if (QMODE) titles = [...Object.keys(PQ), ...(W.PHOTOREV || [])];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function j(u, tries = 5) { let last = ''; for (let i = 0; i < tries; i++) { let r; try { r = await fetch(u, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA }, signal: AbortSignal.timeout(20000) }); } catch (e) { last = e.message; await sleep(2000); continue; } if (r.ok) { const d = await r.json(); if (d.error) { last = d.error.code; await sleep(5000 * (i + 1)); continue; } return d; } last = r.status; const ra = +r.headers.get('retry-after') || 0; await sleep(Math.max(ra * 1000, 3000 * (i + 1))); } throw new Error('HTTP ' + last + ' ' + u.slice(0, 90)); }
// pas de cartes, drapeaux, blasons, logos, schémas : on veut des photos
const BAD = /(_|\s|-)in(_|\s)(Indonesia|France|Europe)|locator|location|map|carte|plan(_|\s|\.)|flag|drapeau|coat[_ ]of[_ ]arms|blason|armoiries|logo|icon|symbol|signature|diagram|seal|emblem|commons-|wiki|stub|disambig|\.svg$|\.gif$/i;
const OKX = /\.(jpe?g|png|webp)$/i;
const cand = {}; titles.forEach(t => cand[t] = []);
const add = (t, n) => { const list = cand[t]; if (list && n && OKX.test(n) && !BAD.test(n) && !list.includes(n) && list.length < NC) list.push(n); };
for (const t of titles.filter(t => PQ[t])) {
  try { const s2 = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=15&srsearch=' + encodeURIComponent(PQ[t] + ' filetype:bitmap'), 2);
    ((s2.query || {}).search || []).forEach(x => add(t, x.title.replace(/^File:/, ''))); } catch (e) { console.log('q', t, e.message); }
  await sleep(1500);
}
// 1. par lots de 40 sujets : image principale puis autres images de l'article (Wikipédia en anglais)
for (let i = 0; i < titles.length; i += 40) {
  const part = titles.slice(i, i + 40), back = {}; part.forEach(t => back[t] = t);
  let cont = {}, lead = {}, imgs = {};
  for (let k = 0; k < 15; k++) {
    let q; try { q = await j('https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages|images&piprop=name&imlimit=max&titles=' + encodeURIComponent(part.join('|')) + Object.entries(cont).map(([a, b]) => '&' + a + '=' + encodeURIComponent(b)).join('')); } catch (e) { console.log('lot', i, e.message); break; }
    (q.query.normalized || []).forEach(n => { back[n.to] = back[n.from] || n.from; });
    (q.query.redirects || []).forEach(n => { back[n.to] = back[n.from] || n.from; });
    Object.values(q.query.pages || {}).forEach(pg => { const t = back[pg.title] || pg.title; if (pg.pageimage) lead[t] = pg.pageimage; (pg.images || []).forEach(x => (imgs[t] = imgs[t] || []).push(x.title.replace(/^File:/, ''))); });
    if (!q.continue) break; cont = q.continue; await sleep(800);
  }
  part.forEach(t => { add(t, lead[t]); (imgs[t] || []).forEach(n => add(t, n)); });
  console.log('lot', i, 'ok'); await sleep(1000);
}
// 2. recherche Commons pour les sujets qui ont moins de 3 candidats
const TS = Date.now();
for (const t of titles.filter(t => cand[t].length < 3)) {
  if (Date.now() - TS > 3 * 60 * 1000) break;
  try { const s2 = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=12&srsearch=' + encodeURIComponent(t.replace(/\s*\(.*\)$/, '') + ' filetype:bitmap'), 1);
    ((s2.query || {}).search || []).forEach(x => add(t, x.title.replace(/^File:/, ''))); } catch (e) { console.log('commons', t, e.message); }
  await sleep(1200);
}
// licence + vignettes
const info = {}, names = [...new Set(Object.values(cand).flat())];
for (let i = 0; i < names.length; i += 40) {
  const part = names.slice(i, i + 40);
  try {
    const c = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=330&titles=' + encodeURIComponent(part.map(n => 'File:' + n).join('|')));
    const norm = {}; (c.query.normalized || []).forEach(n => norm[n.to] = n.from);
    Object.values(c.query.pages).forEach(pg => { if (pg.imageinfo) info[(norm[pg.title] || pg.title).replace(/^File:/, '')] = pg.imageinfo[0]; });
  } catch (e) { console.log('infos', i, e.message); }
  await sleep(1000);
}
const ok = n => { const ii = info[n] || info[n.replace(/_/g, ' ')]; if (!ii) return null; const lic = ((ii.extmetadata || {}).LicenseShortName || {}).value || ''; if (!lic || /fair use|non-free/i.test(lic)) return null; if (ii.width < 500) return null; return ii; };
const out = {};
for (const t of titles) out[t] = cand[t].filter(ok);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(OUT + '/candidates-' + (QMODE ? 'q' : FROM) + '.json', JSON.stringify(out, null, 1));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
async function thumb(n) {
  const ii = ok(n); if (!ii) return null;
  for (let k = 0; k < 4; k++) {
    try { const r = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      if (r.status === 429) { await sleep(3000 * (k + 1)); continue; } if (!r.ok) return null;
      return await sharp(Buffer.from(await r.arrayBuffer())).resize(TW, TH, { fit: 'cover' }).jpeg({ quality: 70 }).toBuffer(); } catch (e) { await sleep(1000); }
  }
  return null;
}
const T = Object.keys(out);
for (let s = 0; s * ROWS < T.length; s++) {
  if (Date.now() - T0 > BUDGET) { console.log('temps écoulé : reprendre à', FROM + s * ROWS); break; }
  const rows = T.slice(s * ROWS, (s + 1) * ROWS), comp = [], H = rows.length * (TH + LAB);
  for (let r = 0; r < rows.length; r++) {
    const t = rows[r], y = r * (TH + LAB);
    comp.push({ input: Buffer.from('<svg width="' + (TW * NC) + '" height="' + LAB + '"><rect width="100%" height="100%" fill="#222"/><text x="6" y="18" font-family="sans-serif" font-size="15" fill="#fff">' + esc((FROM + s * ROWS + r) + '. ' + t + '  (' + out[t].length + ')') + '</text></svg>'), top: y, left: 0 });
    const bufs = await Promise.all(out[t].map((n, c) => sleep(c * 150).then(() => thumb(n))));
    await sleep(400);
    for (let c = 0; c < out[t].length; c++) {
      const b = bufs[c];
      if (b) comp.push({ input: b, top: y + LAB, left: c * TW });
      comp.push({ input: Buffer.from('<svg width="26" height="22"><rect width="26" height="22" fill="#000" opacity=".7"/><text x="8" y="16" font-family="sans-serif" font-size="15" fill="#ff0">' + c + '</text></svg>'), top: y + LAB, left: c * TW });
    }
  }
  await sharp({ create: { width: TW * NC, height: H, channels: 3, background: '#eee' } }).composite(comp).jpeg({ quality: 72 }).toFile(OUT + '/sheet-' + (QMODE ? 'q' : '') + String(FROM + s * ROWS).padStart(3, '0') + '.jpg');
  console.log('planche', s, rows.length);
}
console.log('sujets', T.length, 'candidats', Object.values(out).reduce((a, l) => a + l.length, 0));
