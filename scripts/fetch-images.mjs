// Télécharge dans le dépôt les photos libres (Wikimedia Commons) utilisées par l'appli,
// (puis Openverse si Commons n'a rien), avec auteur et licence, pour qu'elles s'affichent partout et hors ligne.
// Lancé par .github/workflows/images.yml (les serveurs de GitHub ont accès à Wikimedia).
import fs from 'node:fs';
import vm from 'node:vm';
const UA = 'KitaBelajar-image-sync/1.1 (https://github.com/Mastoto33/kita-belajar; static educational site)';
const CC = process.argv[2] || 'id', CNAME = { id: 'Indonesia', fr: 'France' }[CC] || '';
const OUT = 'img/' + CC, CRED = 'countries/' + CC + '/credits.js', W = 720;
let sharp = null; try { sharp = (await import('sharp')).default; } catch (e) { console.log('sharp absent : photos gardées en JPEG'); }
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['media.js', 'catalog.js', 'catalog2.js', 'itins.js', 'mymap.js', 'cities.js', 'cities2.js', 'pop.js', 'regions.js', 'photos.js'].map(f => 'countries/' + CC + '/' + f)) if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
const M = ctx.window.MEDIA || {}, CAT = ctx.window.CATALOG || [];
// photos choisies à l'œil sur les planches de scripts/review-images.mjs : { sujet: "Fichier Commons.jpg" }
const PICK = ctx.window.PHOTOPICK || {};
const Q = {}; ((ctx.window.MYMAP || {}).pins || []).forEach(x => { if (x.w && x.q) Q[x.w] = x.q; });
const titles = new Set([...Object.values(M.prov || {}), ...Object.values(M.item || {}), ...(M.hist || []), ...(M.fig || []), ...(M.extra || []), ...CAT.map(c => c.w), ...(ctx.window.ITINS || []).map(x => x.w), ...((ctx.window.MYMAP || {}).pins || []).map(x => x.w), ...(ctx.window.CITIES || []).map(x => x.w), ...(((ctx.window.POP || {}).music) || []).flatMap(g => g.items.map(x => x.w)), ...(((ctx.window.POP || {}).trends) || []).map(x => x.w)].filter(Boolean));
let old = {}; try { const c2 = { window: {} }; vm.createContext(c2); vm.runInContext(fs.readFileSync(CRED, 'utf8'), c2); old = c2.window.IMG || {}; } catch (e) {}
fs.mkdirSync(OUT, { recursive: true });
const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function j(u) { for (let i = 0; i < 4; i++) { let r; try { r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) }); } catch (e) { await sleep(2000); continue; } if (r.ok) return r.json(); await sleep(1500 * (i + 1)); } throw new Error('HTTP ' + u); }
const IMG = {}; let ok = 0, ko = [];
const T0 = Date.now(), LIMIT = 15 * 60 * 1000;
const write = () => {
  fs.writeFileSync(CRED, '/* Photos libres téléchargées depuis Wikimedia Commons par scripts/fetch-images.mjs : fichier, auteur, licence. */\nwindow.IMG=' + JSON.stringify(IMG, null, 0).replace(/},"/g, '},\n"') + ';\n');
  fs.writeFileSync(OUT + '/RAPPORT.txt', 'Images : ' + Object.keys(IMG).length + ' / ' + titles.size + ' (nouvelles : ' + ok + ')\n\nSans image :\n' + ko.join('\n') + '\n');
};
const todo = [];
for (const t of titles) { if (old[t] && fs.existsSync(old[t].f) && (old[t].pick || '') === (PICK[t] || '')) IMG[t] = old[t]; else todo.push(t); }
console.log('déjà là', Object.keys(IMG).length, 'à chercher', todo.length);
// 1. image principale de chaque article, par lots de 40 : Wikipédia en anglais, puis en français et en indonésien
const file = {};
// pas de cartes de localisation : on veut des photos du territoire
const NOMAP = n => !/(_|\s)in(_|\s)(Indonesia|France)|locator|location|lokasi|(_|\s)peta(_|\s)|(_|\s)map(\.|_|\s)|carte(_|\s|\.)|flag(_|\s|\.)|drapeau|coat(_|\s)of(_|\s)arms|blason|armoiries|logo|\.svg$/i.test(n);
for (const t of todo) if (PICK[t]) file[t] = PICK[t];
async function pageImages(host, list) {
  for (let i = 0; i < list.length; i += 40) {
    const part = list.slice(i, i + 40);
    try {
      const q = await j('https://' + host + '/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=' + encodeURIComponent(part.join('|')));
      const back = {}; part.forEach(t => back[t] = t);
      (q.query.normalized || []).forEach(n => { back[n.to] = back[n.from] || n.from; });
      (q.query.redirects || []).forEach(n => { back[n.to] = back[n.from] || n.from; });
      Object.values(q.query.pages).forEach(pg => { if (pg.pageimage && NOMAP(pg.pageimage) && !file[back[pg.title] || pg.title]) file[back[pg.title] || pg.title] = pg.pageimage; });
    } catch (e) { console.log(host, 'lot', i, e.message); }
  }
}
await pageImages('en.wikipedia.org', todo);
for (const host of ['fr.wikipedia.org', 'id.wikipedia.org']) await pageImages(host, todo.filter(t => !file[t]));
// 1 bis. sinon, recherche directe dans Wikimedia Commons (photos seulement)
for (const t of todo.filter(t => !file[t])) {
  try {
    const q = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srnamespace=6&srlimit=5&srsearch=' + encodeURIComponent(t + ' filetype:bitmap'));
    const hit = (q.query.search || []).map(x => x.title.replace(/^File:/, '')).find(n => /\.(jpe?g|png|webp)$/i.test(n) && NOMAP(n));
    if (hit) file[t] = hit;
  } catch (e) { console.log('recherche', t, e.message); }
  await sleep(300);
}
console.log('images trouvées', Object.keys(file).length);
// 2. licence, auteur et vignette, par lots de 40 fichiers
const info = {};
const names = [...new Set(Object.values(file))];
for (let i = 0; i < names.length; i += 40) {
  const part = names.slice(i, i + 40);
  try {
    const c = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=960&titles=' + encodeURIComponent(part.map(n => 'File:' + n).join('|')));
    const norm = {}; (c.query.normalized || []).forEach(n => norm[n.to] = n.from);
    Object.values(c.query.pages).forEach(pg => { if (pg.imageinfo) info[(norm[pg.title] || pg.title).replace(/^File:/, '')] = pg.imageinfo[0]; });
  } catch (e) { console.log('lot commons', i, e.message); }
}
async function openverse(t, f) {
  const q = Q[t] || t.replace(/\s*\(.*\)$/, '') + ' ' + CNAME;
  const r = await j('https://api.openverse.org/v1/images/?page_size=10&mature=false&license_type=commercial,modification&q=' + encodeURIComponent(q));
  const hit = (r.results || []).find(x => x.url && /^(by|by-sa|cc0|pdm)$/.test(x.license) && (x.width || 1000) >= 600 && NOMAP(x.title || '') && NOMAP(x.url));
  if (!hit) return false;
  let im; for (let k = 0; k < 3; k++) { im = await fetch(hit.url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) }); if (im.status !== 429) break; await sleep(4000 * (k + 1)); } if (!im.ok) return false;
  const buf = Buffer.from(await im.arrayBuffer());
  let ratio = hit.width && hit.height ? hit.width / hit.height : 1.5;
  if (sharp) { const meta = await sharp(buf).metadata(); if (meta.width < 500) return false; ratio = meta.width / meta.height; await sharp(buf).rotate().resize({ width: W, height: 900, fit: 'inside', withoutEnlargement: true }).webp({ quality: 68 }).toFile(f); } else fs.writeFileSync(f, buf);
  const lic = hit.license === 'cc0' ? 'CC0' : hit.license === 'pdm' ? 'Domaine public' : 'CC ' + hit.license.toUpperCase() + (hit.license_version ? ' ' + hit.license_version : '');
  let by = strip(hit.creator || '') || (hit.source || 'Openverse'); if (by.length > 60) by = by.slice(0, 57) + '…';
  IMG[t] = { f, by, lic, url: hit.foreign_landing_url || hit.url, ratio: +ratio.toFixed(3) };
  return true;
}
// 3. téléchargement
for (const t of todo) {
  if (Date.now() - T0 > LIMIT) { ko.push(t + ' : temps écoulé, au prochain passage'); continue; }
  const f = OUT + '/' + slug(t) + (sharp ? '.webp' : '.jpg');
  try {
    const name = file[t]; if (!name) throw new Error('pas d\'image');
    const ii = info[name] || info[name.replace(/_/g, ' ')]; if (!ii) throw new Error('pas sur Commons');
    const m = ii.extmetadata || {}, lic = (m.LicenseShortName || {}).value || '';
    if (!lic || /fair use|non-free/i.test(lic)) throw new Error('licence non libre');
    const src = ii.thumburl || ii.url; if (/\.(svg|tif|tiff|pdf|webm|ogv)$/i.test(ii.url) && !ii.thumburl) throw new Error('format');
    let r; for (let k = 0; k < 5; k++) { r = await fetch(src, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) }); if (r.status !== 429) break; await sleep(4000 * (k + 1)); } if (!r.ok) throw new Error('img ' + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    if (sharp) await sharp(buf).rotate().resize({ width: W, height: 900, fit: 'inside', withoutEnlargement: true }).webp({ quality: 68 }).toFile(f); else fs.writeFileSync(f, buf);
    let by = strip((m.Artist || {}).value) || 'Wikimedia Commons'; if (by.length > 60) by = by.slice(0, 57) + '…';
    IMG[t] = { f, by, lic, url: ii.descriptionurl, ratio: +(ii.width / ii.height).toFixed(3) }; if (PICK[t]) IMG[t].pick = PICK[t]; ok++;
    if (ok % 10 === 0) { write(); console.log(ok, 'images'); }
    await sleep(600);
  } catch (e) {
    // 4. sinon, Openverse (Flickr et autres banques sous licence libre : CC0, CC BY, CC BY-SA ; jamais NC ni ND)
    try { if (await openverse(t, f)) { ok++; await sleep(600); continue; } } catch (e2) { console.log('openverse', t, e2.message); }
    ko.push(t + ' : ' + e.message + ', rien sur Openverse');
  }
}
write();
console.log('ok', ok, 'total', Object.keys(IMG).length, '/', titles.size); if (ko.length) console.log(ko.join('\n'));
