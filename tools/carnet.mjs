// Tests du premier échange, du fil de l'aventure et de « Mon carnet » : Playwright + Chromium.
// Usage : node tools/carnet.mjs [dossier-captures]   (ONLY=<mot du nom> et DEVICE=telephone|pc pour n'en lancer qu'une partie)
// Contrôle d'abord les pages écrites (aventures/<langue>/carnet.js), puis joue : premier échange réussi, raté, passé, interrompu, relu ;
// salutation du soir ; leçon utile et retour au même endroit ; Carnet (page, note, favori, exercice, recherche) ; profils et langues séparés ;
// anciennes adresses ; lien direct ; fusion de deux appareils.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SHOTS = process.argv[2] || '';
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = path.join(ROOT, u === '/' ? 'index.html' : u);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
const VIEW = { telephone: { width: 390, height: 844 }, pc: { width: 1280, height: 900 } };
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const results = [], ONLY = process.env.ONLY || '', DEV = process.env.DEVICE || '';

async function run(name, device, fn, seed) {
  if (ONLY && !name.includes(ONLY) || DEV && DEV !== device) return;
  const errs = [], steps = [], page = await browser.newPage({ viewport: VIEW[device], reducedMotion: 'reduce' });
  await page.route(u => !u.href.startsWith(BASE), r => r.abort());
  await page.addInitScript(() => { try { window.speechSynthesis.speak = () => {}; } catch (e) {} });
  if (seed) await page.addInitScript(d => { if (!localStorage.getItem('kita-belajar-v1')) localStorage.setItem('kita-belajar-v1', JSON.stringify(d)); }, seed);
  page.on('pageerror', e => errs.push('erreur JS : ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console : ' + m.text()); });
  const check = (ok, what) => { steps.push((ok ? '✓ ' : '✗ ') + what); if (!ok) throw new Error(what); };
  const T = { page, check, course: name.includes(' fr') ? 'fr' : 'id', device,
    shot: async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name.replace(/[^a-z0-9]+/gi, '-')}-${device}-${n}.png`) }); },
    ev: (f, a) => page.evaluate(f, a), hash: () => page.evaluate(() => location.hash), n: s => page.locator(s).count(),
    to: async h => { await page.evaluate(x => { location.hash = x; }, h); await page.waitForTimeout(350); },
    click: async s => { await page.locator(s).first().click(); await page.waitForTimeout(150); },
    enter: async (course, hash = '') => {
      await page.goto(BASE + '/index.html' + hash); await page.waitForTimeout(700);
      await page.click('[data-act=uilang] >> nth=0'); await page.waitForTimeout(200); await page.click('[data-act=guest]'); await page.waitForTimeout(200);
      await page.fill('#wname', 'Test'); await page.click(`[data-act=wcourse][data-c=${course}]`); await page.waitForTimeout(200); await page.click('[data-act=wgo]'); await page.waitForTimeout(700);
    } };
  try {
    await fn(T);
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'pas de débordement horizontal');
    check(!errs.length, 'aucune erreur JavaScript' + (errs.length ? ' (' + errs[0] + ')' : ''));
    results.push({ name: name + ' · ' + device, ok: true, steps });
  } catch (e) {
    if (!steps.length || !steps[steps.length - 1].startsWith('✗')) steps.push('✗ ' + e.message);
    if (errs.length) steps.push('  erreurs : ' + errs.slice(0, 3).join(' | '));
    await T.shot('echec').catch(() => {}); results.push({ name: name + ' · ' + device, ok: false, steps });
  } finally { await page.close(); }
}
/* profil avancé : l'histoire jouée jusqu'au bout, sans passer par l'interface */
const advanced = course => ({ v: 1, cur: 'p1', theme: 'auto', updated: 1, ui: 'fr', profiles: { p1: { id: 'p1', name: 'Avance', course, created: 1, updated: 1, goal: 40, xp: 900, ui: 'fr', L: {}, T: {}, srs: {}, days: {}, badges: {}, mist: [], last: null, stat: {}, onbDone: 1, onb: 'zero' } } });
const playAll = T => T.ev(() => { const a = KBADV.kit.A(); KBADV.kit.scenes().forEach((s, i) => { a.done[s.id] = { t: 1000 + i }; (s.beats.find(b => b.k === 'end') || { items: [] }).items?.forEach(z => { a.items[z] = 1; }); (s.npcs || []).forEach(z => { a.met[z] = 1; }); }); KB.save(); });

/* ---------- les pages écrites ---------- */
async function data(T) {
  const { check, ev, enter, course } = T; await enter(course);
  const bad = await ev(() => { const k = KBADV.kit, D = k.cd(), out = [], tri = (v, w) => { if (!Array.isArray(v) || v.length !== 3 || v.some(x => !String(x || '').trim())) out.push(w + ' : trois langues attendues'); };
    /* traduction d'une réplique : [fr, en] pour l'indonésien, ["", en, id] pour le français */
    const tr = (v, w) => { const c = KB.C.code; if (!Array.isArray(v) || (c === 'id' ? !v[0] || !v[1] : v[0] !== '' || !v[1] || !v[2])) out.push(w + ' : traduction'); };
    const P = D.prologue; ['title', 'head', 'intro', 'cta', 'ask', 'hint', 'miss', 'why', 'journal', 'point', 'day', 'place'].forEach(f => tri(P[f], 'prologue.' + f));
    [P.msg, P.re].forEach((x, i) => tr(x.tr, 'prologue ' + i));
    k.scenes().forEach(s => { const p = D.pages[s.id]; if (!p) { out.push(s.id + ' : pas de page'); return; }
      ['point', 'past', 'rule'].forEach(f => tri(p[f], s.id + '.' + f)); tri(p.v && p.v.ask, s.id + '.v.ask'); tri(p.v && p.v.hint, s.id + '.v.hint'); tr(p.v.re.tr, s.id + '.v.re'); (p.v.more || []).forEach(m => { tr(m.tr, s.id + '.v.more'); tr(m.re.tr, s.id + '.v.more.re'); });
      if (!/^[^[]*\[[^\]]+\][^\]]*$/.test(p.v.s)) out.push(s.id + ' : phrase à trou');
      if (p.v.npc && !k.NPC[KB.C.code][p.v.npc]) out.push(s.id + ' : personnage inconnu ' + p.v.npc);
      if (p.lesson && !k.K.LESSONS[p.lesson]) out.push(s.id + ' : leçon inconnue ' + p.lesson);
      /* la phrase d'un souvenir a vraiment été dite dans la scène : le Carnet n'invente rien */
      const flat = t => t.replace(/\\"/g, '"').replace(/ ?[.?!]+/g, ''), all = flat(JSON.stringify([s.key, s.beats, s.beats.some(b => b.k === 'mission') ? KBADV.MIS[KB.C.code] : 0])), said = x => x && all.includes(flat(x)); if (p.s && !said(p.s) && !(s.key && s.key.s === p.s)) out.push(s.id + ' : phrase absente de la scène, ' + p.s);
      (p.alt || []).forEach(a => { if (!said(a.s)) out.push(s.id + ' : variante absente de la scène, ' + a.s); }); });
    Object.keys(D.pages).forEach(id => { if (!k.sceneById(id)) out.push(id + ' : scène inconnue'); });
    Object.entries({ ...D.trans.scenes, ...D.trans.stops }).forEach(([i, t]) => { tri(t.a, i + '.a'); tri(t.b, i + '.b'); });
    return out; });
  check(!bad.length, 'pages, exercices et transitions complets, phrases tirées des scènes' + (bad.length ? ' : ' + bad.slice(0, 6).join(' ; ') : ''));
}

/* ---------- premier échange, puis salutation du soir ---------- */
async function first(T) {
  const { page, check, ev, hash, n, to, click, enter, course, shot } = T, ok = '[data-act=pro-pick][data-k="' ;
  await enter(course);
  check(await hash() === '#debut' && await n('.kb-pro .btn.primary') === 1, 'le premier échange s\'ouvre dès la langue choisie, une seule action principale');
  check(await n('.kb-exits [data-v=path]') === 1 && await n('.kb-exits [data-v=start]') === 1, 'programme et niveau restent accessibles');
  await shot('1-destination');
  await page.keyboard.press('Enter'); await page.waitForTimeout(150);
  check(await n('[data-act=pro-pick]') === 2 && await n('.kb-pm [data-act=av-say]') === 1, 'Entrée au clavier : message écouté et lu, deux réponses');
  await page.reload(); await page.waitForTimeout(800);
  check(await hash() === '#debut' && await n('[data-act=pro-pick]') === 2, 'interrompu : la reprise revient au message');
  await click('[data-act=pro-hint]'); check(await n('.kb-pro .adv-note') === 1, 'indice facultatif');
  const P = await ev(() => ({ ok: KBADV.CD[KB.C.code].prologue.ok, id: KBADV.CD[KB.C.code].prologue.id }));
  await click(ok + (1 - P.ok) + '"]');
  check(await n('.kb-pro .fb.ko') === 1 && await n('.kb-pdone') === 0 && await page.locator(ok + (1 - P.ok) + '"]').isDisabled(), 'erreur : le rôle de l\'heure est expliqué, on réessaie');
  await shot('2-erreur');
  /* langue de l'interface changée en cours de route */
  await page.evaluate(() => { const b = document.createElement('button'); b.dataset.act = 'uilang'; b.dataset.l = 'en'; document.body.append(b); b.click(); b.remove(); }); await page.waitForTimeout(1200);
  check(await hash() === '#debut' && /What|How|hour|morning|Not/i.test(await page.innerText('.kb-pro')) && await n('.kb-pro .fb.ko') === 1, 'langue de l\'interface changée : même écran, textes traduits');
  await page.evaluate(() => { const b = document.createElement('button'); b.dataset.act = 'uilang'; b.dataset.l = 'fr'; document.body.append(b); b.click(); b.remove(); }); await page.waitForTimeout(1200);
  await page.focus(ok + P.ok + '"]'); await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  check(/Ta première page est écrite/.test(await page.innerText('.kb-pdone')) && await n('.kb-pro .adv-b') >= 2, 'bonne réponse au clavier : le personnage répond, la page est écrite');
  await shot('3-reussi');
  const st = await ev(() => ({ xp: KB.P.xp, L: KB.P.L, days: Object.values(KB.P.days || {}).reduce((t, d) => t + (d.xp || 0), 0), done: Object.keys(KB.P.adv.done).length, log: KB.P.adv.log.length }));
  check(!st.xp && !st.days && !Object.keys(st.L).length && !st.done && !st.log, 'ni XP, ni leçon, ni scène validée');
  await click('.kb-pdone [data-act=cn-go]');
  check(await n(`.cn-page[data-page=${P.id}]`) === 1 && await n('.cn-side .cn-ev') === 1, 'le Carnet s\'ouvre sur cette première page');
  await shot('4-carnet');
  /* relire l'échange ne change rien au souvenir */
  const mem = await ev(() => JSON.stringify([KB.P.adv.pro, KB.P.adv.dict]));
  await click('[data-act=pro-replay]'); await click(ok + P.ok + '"]'); await click('.kb-pdone [data-act=cn-go]');
  check(await ev(() => JSON.stringify([KB.P.adv.pro, KB.P.adv.dict])) === mem && await n('.cn-side .cn-ev') === 1, 'échange rejoué : aucun doublon, souvenir intact');
  /* le soir : même personnage, autre salutation */
  await to('#home');
  check(await n('#app .btn.primary') === 1 && /Ce matin/.test(await page.innerText('.adv-recall')), 'Mon voyage : rappelle le matin, une seule action principale');
  await shot('5-voyage');
  await click('.adv-play');
  for (let g = 0; g < 8 && !await n('[data-act=av-hi]'); g++) await click('#advgo');
  const hi = await ev(() => KBADV.peek()); check(hi && hi.t === 'hi' && await n('[data-act=av-hi]') === 2, 'scène du soir : la salutation est à retrouver, le matin n\'est pas rejoué');
  await click(`[data-act=av-hi][data-k="${hi.wrong}"]`); check(await n('.adv .fb.ko') === 1 && await page.locator('#advgo[disabled]').count() === 1, 'bonjour le soir : expliqué, puis nouvel essai');
  await shot('6-soir');
  await click(`[data-act=av-hi][data-k="${hi.k}"]`); check(await page.locator('#advgo:not([disabled])').count() === 1, 'bonsoir : l\'histoire continue');
  /* leçon utile, puis retour exactement au même endroit */
  const pos = await ev(() => JSON.stringify(KB.P.adv.pos[KB.ROUTE.id])), a = await hash();
  await click('.adv-use [data-act=av-lesson]'); await page.waitForTimeout(400);
  check(/^#l\//.test(await hash()) && await n('.kb-ret') === 1, 'leçon utile ouverte depuis la scène');
  await shot('7-lecon');
  await click('.kb-ret [data-act=av-back]'); await page.waitForTimeout(300);
  check(await hash() === a && await ev(() => JSON.stringify(KB.P.adv.pos[KB.ROUTE.id])) === pos, 'retour à la scène : même position');
  await click('[data-act=av-quit], .adv-x'); if (/^#a/.test(await hash())) await to('#home');
  check(await page.locator('.adv-play').innerText() !== '' && await ev(() => JSON.stringify(Object.values(KB.P.adv.pos)[0])) === pos, 'scène quittée : elle reprendra là');
}

/* ---------- prologue passé, lien direct, niveau ---------- */
async function skipped(T) {
  const { check, hash, n, to, click, enter, course, page, ev } = T;
  await enter(course); await click('.kb-exits [data-v=start]');
  check(await hash() === '#start' && await ev(() => KB.P.adv.pro.st) === 'skip', 'choisir mon niveau : le premier échange est passé');
  await click('[data-s=zero]'); await page.waitForTimeout(300); await to('#home');
  check(await hash() === '#home' && await n('.kb-pro') === 0, 'il ne revient pas à chaque visite'); await page.reload(); await page.waitForTimeout(700);
  check(await hash() === '#home' && await n('.pickc') === 0, 'le niveau n\'est pas redemandé');
  await to('#me'); check(await n('.cn-empty [data-act=pro-first]') === 1, 'Carnet vide : le premier échange reste jouable');
  await click('[data-act=pro-first]'); check(await hash() === '#debut' && await n('#advgo') === 1, 'il s\'ouvre quand on le demande');
  for (const [h, tab] of [['#journal', 'page'], ['#friends', 'amis'], ['#dico', 'phrases']]) { await to(h); check(await n(`.cn[data-tab=${tab}]`) === 1, 'ancienne adresse ' + h); }
  check(await n('.village') === 0 && !/kampung|ton village/i.test(await page.innerText('body')), 'plus de village');
}
async function direct(T) {
  const { check, hash, ev, enter, course } = T, l = course === 'id' ? 'J2' : 'FA2';
  await enter(course, '#l/' + l); check(await hash() === '#l/' + l && await ev(() => KB.P.adv.pro.st) === 'skip', 'lien direct vers une leçon : ouvert dès le profil créé');
}

/* ---------- le Carnet d'un profil avancé ---------- */
async function notebook(T) {
  const { page, check, ev, hash, n, to, click, course, shot } = T;
  await page.goto(BASE + '/index.html'); await page.waitForTimeout(900);
  check(await hash() !== '#debut' && await n('.kb-pro') === 0, 'ancien profil : pas de premier échange imposé');
  await playAll(T); const total = await ev(() => KBADV.kit.scenes().length);
  await to('#me'); check(await n('.cn-side .cn-ev') === total && await n('.cn-tabs .cn-t') === 5, 'une page par scène vécue (' + total + ')');
  const S = course === 'id' ? 'id2-harga' : 'fr2-livre', ids = await ev(() => KBADV.kit.scenes().map(s => s.id));
  check(ids.includes(S), 'scène du réemploi présente'); const sid = S;
  await to('#me/page/' + sid); await shot('1-page');
  const page0 = await page.innerText('.cn-phrase'), A = await ev(i => KBCARNET.answer(i), sid), xp = await ev(() => KB.P.xp);
  check(course === 'id' ? A.full === 'Berapa harga teh ini?' : A.full === 'Combien coûte cette bande dessinée ?', 'variante : ' + A.full);
  const tryit = async () => { await click(`[data-act=cn-try][data-id="${sid}"]`); }, last = () => ev(i => KB.P.adv.album[i], sid);
  const vis = (await page.locator('.cn-try').innerText()) || ''; check(!vis.includes(A.a), 'la réponse n\'est pas montrée avant l\'essai');
  await tryit(); check(await page.evaluate(() => document.activeElement.id) === 'cnin', 'le champ de réponse a le focus');
  await page.keyboard.type(A.a.toUpperCase()); await page.keyboard.press('Enter'); await page.waitForTimeout(150);
  check((await last()).last === 'free' && await n('.cn-res.free') >= 1, 'réussi seul, au clavier'); await shot('2-variante');
  await tryit(); await click('[data-act=cn-hint]'); await page.fill('#cnin', A.a); await click('[data-act=cn-check]'); check((await last()).last === 'hint', 'réussi avec un indice');
  await tryit(); await page.fill('#cnin', 'xyz'); await click('[data-act=cn-check]'); check(await n('.cn-ex .fb.ko') === 1 && await page.inputValue('#cnin') === 'xyz', 'erreur : piste donnée, réponse gardée');
  await page.fill('#cnin', 'abc'); await click('[data-act=cn-check]'); await click('[data-act=cn-sol]'); await page.fill('#cnin', A.full); await click('[data-act=cn-check]');
  const r = await last(); check(r.last === 'fixed' && r.free === 1 && r.hint === 1 && r.fixed === 1, 'réussi après correction, distinct des deux autres');
  check(await page.innerText('.cn-phrase') === page0 && await ev(() => KB.P.xp) === xp, 'la variante ne réécrit pas le souvenir et ne donne pas d\'XP');
  /* note et favori */
  await click('.cn-note summary'); await page.fill('#cnnote', 'Zébulon au marché'); await click('[data-act=cn-note]'); await click('.cn-phrase .cn-fav');
  await page.reload(); await page.waitForTimeout(800); check(await page.inputValue('#cnnote') === 'Zébulon au marché' && await n('.cn-phrase .cn-fav.on') === 1, 'note et favori gardés après rechargement');
  await to('#me/phrases'); await page.fill('#cnq', 'zebulon'); await page.waitForTimeout(150); check(await n('#cnlist .cn-pc') === 1, 'recherche dans les notes, sans accent');
  await page.fill('#cnq', ''); await page.waitForTimeout(150); await click('[data-act=cn-hide]'); check(await n('.cn-pc strong') === 0 && await n('.cn-pc [data-act=cn-show]') > 3, 'réponses masquées'); await shot('3-phrases');
  await click('.cn-pc [data-act=cn-show]'); check(await n('.cn-pc strong') === 1, 'une réponse montrée à la demande'); await click('[data-act=cn-hide]');
  await click('[data-to="phrases/favoris"]'); check(await n('#cnlist .cn-pc') === 1, 'favoris');
  await click('.cn-pc [data-act=cn-try]'); check(await hash() === '#me/page/' + sid && await n('#cnex') === 1, '« Réessayer ailleurs » ouvre l\'exercice de la page');
  await to('#me/objets'); check(await n('.cn-obj') > 3 && await n('.cn-obj [data-act=cn-go]') === await n('.cn-obj'), 'chaque objet ramène à sa scène'); await shot('4-objets');
  await to('#me/amis'); await click('.cn-people .cn-ev >> nth=1'); check(await n('.adv-fcard') === 1 && await n('.adv-fcard .hrow') >= 1, 'rencontres : moments partagés'); await shot('5-rencontres');
  await to('#me/perso'); await click('[data-act=heroopen]'); await click('[data-act=herocol] >> nth=-1'); const c = await ev(() => document.querySelector('[data-act=herocol].on').dataset.c); await click('[data-act=herosave]'); await page.waitForTimeout(200);
  const inArt = () => ev(x => document.querySelector('.kb-trait').innerHTML.includes(x), c); check(await inArt(), 'personnage : nouvelle couleur visible sur sa fiche'); await to('#me/page/' + sid); check(await inArt(), 'même apparence dans les scènes du Journal'); await to('#me/perso'); await shot('6-personnage');
  /* effacer la note demande une confirmation */
  await page.reload(); await page.waitForTimeout(800); await to('#me/page/' + sid); await click('[data-act=cn-notex]'); check(await page.inputValue('#cnnote') !== '', 'effacer : confirmation demandée'); await click('[data-act=cn-notex]');
  check(await ev(i => KB.P.adv.album[i].note === undefined, sid), 'note effacée');
  /* leçon ouverte depuis une page, retour à la page */
  await click('.cn-page [data-act=av-lesson]'); await page.waitForTimeout(400); check(await n('.kb-ret') === 1, 'leçon ouverte depuis le Carnet'); await click('.kb-ret [data-act=av-back]'); await page.waitForTimeout(300); check(await hash() === '#me/page/' + sid, 'retour à la même page');
  await to('#bilan'); check(await n('.cefr') === 1 && await n('.badges') === 1 && await n('[data-v=stats]') >= 1 && await n('[data-v=been]') >= 1 && await n('[data-v=favs]') >= 1, 'Mes progrès : niveaux, badges, statistiques, voyages réels, favoris culturels'); await shot('7-progres');
  await click('.uchip, #ubtn, [data-act=tab][data-v=settings]'); check(await hash() === '#settings', 'l\'avatar du compte ouvre les réglages');
  /* l'autre langue a son propre carnet */
  await ev(o => { KB.switchCourse(o); }, course === 'id' ? 'fr' : 'id').catch(() => {}); await page.waitForTimeout(1500); await to('#me');
  check(await n('.cn-page') === 0 && await ev(() => !Object.keys(KB.P.adv.album || {}).length), 'autre langue apprise : carnet séparé, vide');
}
/* deux appareils : rien ne se perd, la dernière note l'emporte */
async function merge(T) {
  const { check, ev, enter, course } = T; await enter(course);
  const r = await ev(() => { const a = JSON.parse(JSON.stringify(KB.P)), b = JSON.parse(JSON.stringify(KB.P)); KBADV.kit.A();
    [a, b].forEach(p => { p.adv = Object.assign(JSON.parse(JSON.stringify(KB.P.adv)), { album: {}, fav: {} }); });
    a.updated = 10; b.updated = 5; a.adv.pro = { st: 'open', n: 0, t: 9 }; b.adv.pro = { st: 'done', t: 3 };
    a.adv.album.x = { note: 'vieux', nt: 1, free: 2, last: 'free', lt: 1 }; b.adv.album.x = { note: 'neuf', nt: 2, hint: 1, last: 'hint', lt: 4 };
    a.adv.album.y = { nt: 8 }; b.adv.album.y = { note: 'effacée ailleurs', nt: 7 }; a.adv.fav['p:x'] = { on: true, t: 1 }; b.adv.fav['p:x'] = { on: false, t: 2 };
    const f = m => ({ pro: m.adv.pro.st, x: m.adv.album.x, y: m.adv.album.y.note, fav: m.adv.fav['p:x'].on }); return [f(KB.mergeProfile(a, b)), f(KB.mergeProfile(b, a))]; });
  check(r.every(m => m.pro === 'done' && m.x.note === 'neuf' && m.x.free === 2 && m.x.hint === 1 && m.x.last === 'hint' && !m.y && m.fav === false), 'fusion : note récente, effacement et réussites gardés dans les deux sens');
}
const jobs = [];
for (const c of ['id', 'fr']) {
  jobs.push(() => run('pages ' + c, 'pc', data), () => run('lien direct ' + c, 'telephone', direct), () => run('fusion ' + c, 'pc', merge));
  for (const d of ['telephone', 'pc']) jobs.push(() => run('premier échange ' + c, d, first), () => run('prologue passé ' + c, d, skipped), () => run('carnet ' + c, d, notebook, advanced(c)));
}
/* quatre scénarios à la fois */
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close(); server.close();
let bad = 0;
for (const r of results) { console.log((r.ok ? 'OK    ' : 'ÉCHEC ') + r.name); r.steps.forEach(s => console.log('   ' + s)); if (!r.ok) bad++; }
console.log(bad ? `\n${bad} scénario(s) en échec.` : `\n${results.length} scénarios réussis.`);
process.exit(bad ? 1 : 0);
