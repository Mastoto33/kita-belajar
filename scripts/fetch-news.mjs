// Actualités de l'Indonésie : titres, source, date et lien (jamais l'article lui-même).
// Lancé par .github/workflows/news.yml plusieurs fois par jour ; écrit countries/id/news.js.
import fs from 'node:fs';
const FEEDS = [
  { s: 'Le Monde', l: 'fr', u: 'https://www.lemonde.fr/indonesie/rss_full.xml', all: true, max: 20 },
  { s: 'Le Monde', l: 'fr', u: 'https://www.lemonde.fr/asie-pacifique/rss_full.xml' },
  { s: 'France 24', l: 'fr', u: 'https://www.france24.com/fr/asie-pacifique/rss' },
  { s: 'RFI', l: 'fr', u: 'https://www.rfi.fr/fr/asie-pacifique/rss' },
  { s: 'Antara', l: 'en', u: 'https://en.antaranews.com/rss/news', max: 15, loose: true },
  { s: 'France 24', l: 'en', u: 'https://www.france24.com/en/asia-pacific/rss' },
];
const LOOSE = /indonesia|\bRI\b|minist|governor|\bgovt\b|regency|prabowo|jakarta|papua|bali\b|java\b|sumatra|sulawesi|kalimantan/i;
const KEEP = /indon[ée]si|jakarta|bali\b|java\b|sumatra|sulawesi|kalimantan|bornéo|borneo|papua|papouasie|prabowo|jokowi|nusantara|lombok|yogyakarta|surabaya|aceh/i;
const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const dec = s => ent(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')).replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;|&laquo;|&raquo;/g, '"').replace(/&hellip;/g, '…').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const tag = (x, n) => { const m = new RegExp('<' + n + '[^>]*>([\\s\\S]*?)</' + n + '>', 'i').exec(x); return m ? dec(m[1]) : ''; };
const cut = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)) + '…';
const out = [], seen = new Set(), report = [];
for (const f of FEEDS) {
  try {
    const r = await fetch(f.u, { headers: { 'user-agent': 'kita-belajar-news/1.0 (+https://mastoto33.github.io/kita-belajar/)' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text(); let n = 0;
    for (const it of xml.split(/<item[\s>]/i).slice(1)) {
      const t = tag(it, 'title'), u = tag(it, 'link') || (/<guid[^>]*>(https?:[^<]+)<\/guid>/i.exec(it) || [])[1] || '', x = tag(it, 'description');
      const d = new Date(tag(it, 'pubDate') || tag(it, 'dc:date') || Date.now());
      /* vignette : media:content, media:thumbnail, enclosure image ou première image de la description */
      const im = (/<media:(?:content|thumbnail)[^>]*url="([^"]+)"/i.exec(it) || /<enclosure[^>]*url="([^"]+)"[^>]*type="image/i.exec(it) || /<enclosure[^>]*type="image[^"]*"[^>]*url="([^"]+)"/i.exec(it) || /<img[^>]*src="([^"]+)"/i.exec(ent(it)) || [])[1] || '';
      if (!t || !/^https?:/.test(u)) continue;
      if (!f.all && !(f.loose ? LOOSE.test(t) : KEEP.test(t + ' ' + x))) continue;
      if (f.max && n >= f.max) break;
      const key = u.split('?')[0]; if (seen.has(key)) continue; seen.add(key);
      const o = { t: cut(t, 160), u, s: f.s, l: f.l, d: isNaN(d) ? new Date().toISOString() : d.toISOString(), x: cut(x, 320) };
      if (/^https:\/\//.test(im)) o.i = ent(im);
      out.push(o); n++;
    }
    report.push(f.s + ' (' + f.l + ') ' + n);
  } catch (e) { report.push(f.s + ' (' + f.l + ') erreur ' + e.message); }
}
out.sort((a, b) => b.d.localeCompare(a.d));
const keep = out.filter(a => Date.now() - Date.parse(a.d) < 45 * 864e5).slice(0, 60);
console.log(report.join('\n'), '\n→', keep.length, 'articles');
if (!keep.length) { console.log('rien de neuf, fichier inchangé'); process.exit(0); }
fs.writeFileSync('countries/id/news.js', '/* Actualités : titres et liens vers les sources (scripts/fetch-news.mjs). */\nwindow.NEWS=' + JSON.stringify({ at: new Date().toISOString(), items: keep }) + ';\n');
