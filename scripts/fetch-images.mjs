// Télécharge dans le dépôt les photos libres (Wikimedia Commons) utilisées par l'appli,
// avec auteur et licence, pour qu'elles s'affichent partout et hors ligne.
// Lancé par .github/workflows/images.yml (les serveurs de GitHub ont accès à Wikimedia).
import fs from 'node:fs';
import vm from 'node:vm';
const UA = 'KitaBelajar-image-sync/1.0 (static educational site)';
const OUT = 'img/id', CRED = 'countries/id/credits.js', W = 960;
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['countries/id/media.js', 'countries/id/catalog.js', 'countries/id/catalog2.js']) if (fs.existsSync(f)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx);
const M = ctx.window.MEDIA || {}, CAT = ctx.window.CATALOG || [];
const titles = new Set([...Object.values(M.prov || {}), ...Object.values(M.item || {}), ...(M.hist || []), ...(M.fig || []), ...(M.extra || []), ...CAT.map(c => c.w)].filter(Boolean));
let old = {}; try { const c2 = { window: {} }; vm.createContext(c2); vm.runInContext(fs.readFileSync(CRED, 'utf8'), c2); old = c2.window.IMG || {}; } catch (e) {}
fs.mkdirSync(OUT, { recursive: true });
const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function j(u) { for (let i = 0; i < 4; i++) { let r; try { r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) }); } catch (e) { await sleep(2000); continue; } if (r.ok) return r.json(); await sleep(1500 * (i + 1)); } throw new Error('HTTP ' + u); }
const IMG = {}; let ok = 0, ko = [];
for (const t of titles) {
  const f = OUT + '/' + slug(t) + '.jpg';
  if (old[t] && fs.existsSync(old[t].f)) { IMG[t] = old[t]; continue; }
  try {
    const q = await j('https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=' + encodeURIComponent(t));
    const pg = Object.values(q.query.pages)[0]; const name = pg && pg.pageimage; if (!name) throw new Error('pas d\'image');
    const c = await j('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=' + W + '&titles=' + encodeURIComponent('File:' + name));
    const cp = Object.values(c.query.pages)[0]; if (!cp || cp.missing !== undefined || !cp.imageinfo) throw new Error('pas sur Commons');
    const ii = cp.imageinfo[0], m = ii.extmetadata || {}, lic = (m.LicenseShortName || {}).value || '';
    if (!lic || /fair use|non-free/i.test(lic)) throw new Error('licence non libre');
    const src = ii.thumburl || ii.url; if (/\.(svg|tif|tiff|pdf|webm|ogv)$/i.test(ii.url) && !ii.thumburl) throw new Error('format');
    const r = await fetch(src, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error('img ' + r.status);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    let by = strip((m.Artist || {}).value) || 'Wikimedia Commons'; if (by.length > 60) by = by.slice(0, 57) + '…';
    IMG[t] = { f, by, lic, url: ii.descriptionurl, ratio: +(ii.width / ii.height).toFixed(3) }; ok++;
    await sleep(300);
  } catch (e) { ko.push(t + ' : ' + e.message); }
}
fs.writeFileSync(CRED, '/* Photos libres téléchargées depuis Wikimedia Commons par scripts/fetch-images.mjs : fichier, auteur, licence. */\nwindow.IMG=' + JSON.stringify(IMG, null, 0).replace(/},"/g, '},\n"') + ';\n');
fs.writeFileSync('img/id/RAPPORT.txt', 'Images : ' + Object.keys(IMG).length + ' / ' + titles.size + ' (nouvelles : ' + ok + ')\n\nSans image :\n' + ko.join('\n') + '\n');
console.log('ok', ok, 'total', Object.keys(IMG).length, '/', titles.size); if (ko.length) console.log(ko.join('\n'));
