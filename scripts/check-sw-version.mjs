// Vérifie qu'une modification de l'appli s'accompagne d'une nouvelle version du service worker (V dans sw.js).
// Sans cela, les téléphones qui ont installé l'appli gardent l'ancienne version en cache.
// Usage : node scripts/check-sw-version.mjs <réf. de base>   (ex. origin/main)
import { execFileSync } from 'node:child_process';
const base = process.argv[2] || 'origin/main';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' });
const changed = git('diff', '--name-only', base + '...HEAD').split('\n').filter(Boolean);
const swAt = ref => { try { return (git('show', ref + ':sw.js').match(/const V = '([^']+)'/) || [])[1]; } catch { return null; } };
const core = (git('show', 'HEAD:sw.js').match(/const CORE = \[([\s\S]*?)\];/) || [])[1] || '';
const cached = f => core.includes("'" + f + "'") || /^courses\/(id|fr)\/dist\//.test(f) || /^(courses|countries)\/.+\.js$/.test(f);
const app = changed.filter(f => cached(f) && f !== 'sw.js');
const before = swAt(base), after = swAt('HEAD');
if (!app.length) { console.log('Aucun fichier de l\'appli modifié : pas de nouvelle version nécessaire.'); process.exit(0); }
if (before === after) {
  console.log('Fichiers de l\'appli modifiés (' + app.slice(0, 5).join(', ') + (app.length > 5 ? '…' : '') + ') mais la version de sw.js est restée ' + after + '.');
  console.log('Augmenter V dans sw.js pour que les appareils reçoivent la mise à jour.');
  process.exit(1);
}
console.log('Version du service worker : ' + before + ' → ' + after + '.');
