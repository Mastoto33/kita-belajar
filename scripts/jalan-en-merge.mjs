// Fusionne des traductions numérotées « N|texte anglais » (N = numéro dans la liste à traduire) dans courses/id/en/<nom>.json
// Usage : node scripts/jalan-en-merge.mjs cles.json traductions.txt w01
import fs from 'node:fs';
const keys = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const f = 'courses/id/en/' + process.argv[4] + '.json';
const o = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
const seen = new Set();
for (const line of fs.readFileSync(process.argv[3], 'utf8').split('\n')) {
  const m = /^(\d+)\|(.*)$/.exec(line); if (!m) { if (line.trim()) console.error('ligne ignorée :', line.slice(0, 80)); continue; }
  const n = +m[1], v = m[2].trim(); if (!keys[n - 1]) { console.error('numéro inconnu', n); continue; }
  seen.add(n); if (v) o[keys[n - 1]] = v;
}
const miss = keys.map((_, i) => i + 1).filter(n => !seen.has(n));
if (miss.length) console.error('manquants :', miss.join(','));
fs.writeFileSync(f, JSON.stringify(o, null, 1) + '\n');
console.log(f, Object.keys(o).length, 'traductions');
