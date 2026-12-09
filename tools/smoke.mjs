// Test de bout en bout : node tools/smoke.mjs http://127.0.0.1:8765 /tmp/shots (Playwright + Chrome)
import { chromium } from 'playwright';
const base = process.argv[2], shots = process.argv[3];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errs = [];
page.on('pageerror', e => errs.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
const shot = n => page.screenshot({ path: `${shots}/${n}.png`, fullPage: false });
const click = async sel => { await page.click(sel); await page.waitForTimeout(120); };
await page.goto(base + '/index.html'); await page.waitForTimeout(800);
await shot('01-auth');
await click('[data-act=guest]');
await shot('01-welcome');
await page.fill('#wname', 'Lina');
await click('[data-act=wcourse][data-c=id]'); await click('[data-act=wgo]'); await page.waitForTimeout(400);
await shot('02-home-id');
await click('[data-act=tab][data-v=path]'); await shot('03-path-id');
await click('[data-act=open][data-id="1.1"]');
for (let s = 0; s < 8; s++) {
  for (let guard = 0; guard < 80; guard++) {
    const sg = await page.$('#sheetgo'); if (sg) { if (guard === 3 && s === 1) await shot('04a-sheet'); await sg.click(); await page.waitForTimeout(60); continue; }
    const b = await page.$('.qflow:not(.done) .opt:not([disabled])'); if (!b) break; await b.click(); await page.waitForTimeout(40);
  }
  if (s === 6) {
    for (let j = 0; j < 2; j++) { for (let k = 0; k < 12; k++) { const tk = await page.$(`[data-act=chtok][data-j="${j}"]:not([disabled])`); if (!tk) break; await tk.click(); } const c = await page.$(`[data-act=chcheck][data-j="${j}"]`); if (c) await c.click(); }
    const inp = await page.$('.chin'); if (inp) { await inp.fill('selamat'); await page.keyboard.press('Enter'); await page.waitForTimeout(100); }
    await page.screenshot({ path: `${shots}/06a-challenge.png`, fullPage: true });
  }
  if (s === 3) { for (let k = 0; k < 5; k++) await click('[data-act=know]'); await shot('04-words'); }
  if (s === 5) { for (let k = 0; k < 20; k++) { const c = await page.$('.chip:not([disabled])'); if (!c) break; await c.click(); } await click('[data-act=check]'); await shot('05-blanks'); }
  if (s < 7) await click('#next');
}
await shot('06-end');
await click('#next'); await page.waitForTimeout(200);
await click('[data-act=tab][data-v=home]'); await shot('07-home-after');
await click('[data-act=tab][data-v=review]'); await shot('08-review');
const srs = await page.$('[data-act=srsgo]');
if (srs) {
  await srs.click(); await shot('09-srs-card');
  for (let i = 0; i < 40; i++) { const o = await page.$('.opt:not([disabled])'); if (!o) break; await o.click(); await page.waitForTimeout(50); const n = await page.$('[data-act=srsnext]'); if (n) await n.click(); }
  await shot('10-srs-done'); await click('[data-act=rshome]'); await click('[data-act=tab][data-v=review]');
}
const mg = await page.$('[data-act=mistgo]');
if (mg) { await mg.click(); await shot('11-mist'); const o = await page.$('.opt'); await o.click(); await shot('12-mist-ans'); await click('[data-act=rsend]'); }
await page.goto(base + '/index.html#t/test-1'); await page.waitForTimeout(400);
{ const n = (await page.$$('.q')).length; for (let i = 0; i < n; i++) { await page.locator('.q').nth(i).locator('.opt').first().click(); } }
await click('[data-act=tsub]'); await shot('13-test-id');
await page.goto(base + '/index.html#t/kilat-1'); await page.waitForTimeout(300); await shot('13b-kilat');
await click('[data-act=tab][data-v=stats]'); await shot('14-stats'); await page.screenshot({ path: `${shots}/14b-stats-full.png`, fullPage: true });
await click('[data-act=tab][data-v=me]'); await shot('15-me');
await click('[data-act=newprof]'); await page.fill('#wname', 'Sari'); await click('[data-act=wcourse][data-c=fr]'); await click('[data-act=wgo]'); await page.waitForTimeout(500);
await shot('16-home-fr');
await click('[data-act=tab][data-v=path]'); await shot('17-path-fr'); await page.screenshot({ path: `${shots}/17b-path-fr-full.png`, fullPage: true });
await click('[data-act=open][data-id="1.2r"]'); await shot('18-recap');
await click('#next'); await click('#next'); await click('#next');
await click('[data-act=tab][data-v=path]');
await click('[data-act=open][data-id="1.4t"]'); await shot('19-exam');
for (let s = 0; s < 3; s++) { const n = (await page.$$('.q')).length; for (let i = 0; i < n; i++) { await page.locator('.q').nth(i).locator('.opt').first().click(); } await click('#next'); }
await click('[data-act=esubmit]'); await shot('20-exam-res');
await page.goto(base + '/index.html#l/1.1'); await page.waitForTimeout(300); await click('[data-act=go][data-i="1"]'); await shot('21-fr-lesson'); await click('#prev'); await page.goto(base + '/index.html#home'); await page.waitForTimeout(300);
await page.emulateMedia({ colorScheme: 'dark' }); await click('[data-act=tab][data-v=home]'); await shot('22-dark-fr');
await click('[data-act=tab][data-v=me]'); await click('[data-act=useprof]'); await page.waitForTimeout(400); await shot('23-dark-id');
const st = await page.evaluate(() => ({ profiles: Object.values(KB.DB.profiles).map(p => ({ n: p.name, c: p.course, xp: p.xp, srs: Object.keys(p.srs).length, mist: p.mist.length, badges: Object.keys(p.badges), days: p.days })) }));
console.log(JSON.stringify(st));
console.log('ERRORS:', errs.length ? errs.join('\n') : 'none');
await browser.close();
