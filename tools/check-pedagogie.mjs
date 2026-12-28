/* Contrat de non-régression des 13 leçons pilotes et des réponses persistées. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8');
const sandbox={};sandbox.window=sandbox;vm.createContext(sandbox);
const run=p=>vm.runInContext(read(p),sandbox,{filename:p});
run('engine/exercices.js');run('engine/pedagogie.js');
const {KBX,KBPED}=sandbox,pilots=[...Array.from({length:6},(_,i)=>'FA'+(i+1)),...Array.from({length:7},(_,i)=>'J'+(i+1))];
const extended=[...Array.from({length:22},(_,i)=>"FA"+(i+7)),...Array.from({length:14},(_,i)=>"J"+(i+8))];
const ids=[...pilots,...extended,'F69',...Object.values(KBPED.pre).flat()];
assert.deepEqual(Object.keys(KBPED.lessons).sort(),ids.sort());
assert.equal(KBPED.pre.fr.length,5);assert.equal(KBPED.pre.id.length,5);
let count=0;
for(const id of ids){
 const p=KBPED.lessons[id],langs=['fr','en','id'];
 for(const a of [p.goal,p.rule,p.trap,p.mission.task,p.mission.check,...p.examples.map(x=>x[1])])assert.ok(a.length===3&&a.every(x=>typeof x==='string'&&x.trim()),id+' texte localisé');
 assert.ok(p.mission.model&&p.examples.length===2);
 const qs=langs.map(lang=>KBPED.questions(id,lang));
 assert.equal(qs[0].length,3);
 assert.ok(new Set(qs[0].map(q=>q[4].y)).size>=2,id+' variété');
 // Same correct answer, answer indices, reorder tokens and audio across every locale.
 for(const [i,q] of qs[0].entries()){
  for(const other of qs.slice(1)){assert.equal(JSON.stringify([other[i][1],other[i][2],other[i][4]]),JSON.stringify([q[1],q[2],q[4]]),id+' stable '+i);}
  for(const lang of qs){assert.ok(lang[i][0]&&lang[i][3]);}
  const a={t:[]},m=q[4],y=m.y;
  if(y==='T'){assert.equal(KBX.act(q,a,'type',0,'xyz123'),'ko');assert.equal(KBX.act(q,a,'type',0,m.a[0]),'ok');}
  else if(y==='E'){const wrong=q[1].findIndex((_,k)=>k!==q[2]);assert.equal(KBX.act(q,a,'pick',wrong),'ko');assert.equal(KBX.act(q,a,'pick',q[2]),'ok');}
  else if(y==='R'){for(const token of q[1][0].split(/\s+/)){const k=m.tk.findIndex((v,i)=>v===token&&!(a.sel||[]).includes(i));assert.ok(k>=0);KBX.act(q,a,'tok',k);}assert.equal(KBX.act(q,a,'build'),'ok');}
  else assert.fail('Unexpected exercise '+y);
  count++;
 }
}
// PR45 guarded overlay: confirm source values exactly match current generated lesson data;
// target language answers and stored correct indices are untouched.
sandbox.LESSONS={};sandbox.TESTS={};run('courses/fr/dist/index.js');run('courses/fr/local-id-u201.js');
const app=read('app.js'),fn=app.slice(app.indexOf('function applyFrIdUnit('),app.indexOf('const UNITLOAD=',app.indexOf('function applyFrIdUnit(')));
vm.runInContext(fn,sandbox);sandbox.applyFrIdUnit(sandbox.LESSONS);
for(const id of pilots.filter(id=>id.startsWith('FA')))assert.ok(sandbox.LESSONS[id].kbId,id+' localized stub');
run('courses/fr/dist/u201.js');
const before=JSON.parse(JSON.stringify(sandbox.LESSONS));
sandbox.applyFrIdUnit(sandbox.LESSONS);
for(const id of pilots.filter(id=>id.startsWith('FA'))){
 const L=sandbox.LESSONS[id],old=before[id];assert.ok(L.kbId,id+' localized complete');
 assert.equal(L.steps.length,old.steps.length);
 for(const sec of ['bilan','comp',...old.steps.map((_,i)=>'x'+i)])for(const [i,q] of old[sec].entries())assert.equal(L[sec][i][2],q[2],id+' '+sec+' '+i+' index');
 assert.deepEqual(JSON.parse(JSON.stringify(L.words.map(w=>w[1]))),old.words.map(w=>w[1]));
}
// Explications indonésiennes des unités suivantes (local-id-uNNN.js) : chaque leçon traduite doit s'appliquer en entier.
for(const f of fs.readdirSync('courses/fr').filter(f=>/^local-id-u2\d\d\.js$/.test(f)&&f!=='local-id-u201.js')){
 const u=f.match(/u(\d+)/)[1];sandbox.LESSONS={};sandbox.TESTS={};sandbox.KB_FR_ID={};sandbox.KB_FR_ID_U201={};
 run('courses/fr/dist/index.js');run('courses/fr/dist/u'+u+'.js');run('courses/fr/'+f);
 sandbox.applyFrIdUnit(sandbox.LESSONS);
 for(const id of Object.keys(sandbox.KB_FR_ID))assert.ok(sandbox.LESSONS[id].kbId,f+' : '+id+' ne s\'applique pas (texte source modifié ?)');
}
// Explications françaises (interface française, local-fr-uNNN.js) : chaque leçon traduite s'applique en entier,
// sans toucher aux réponses, aux mots français ni aux répliques françaises.
for(const f of fs.readdirSync('courses/fr').filter(f=>/^local-fr-u2\d\d\.js$/.test(f))){
 const u=f.match(/u(\d+)/)[1];sandbox.LESSONS={};sandbox.TESTS={};sandbox.KB_FR_FR={};
 run('courses/fr/dist/index.js');run('courses/fr/dist/u'+u+'.js');run('courses/fr/'+f);
 const before=JSON.parse(JSON.stringify(sandbox.LESSONS));
 sandbox.applyFrFr(sandbox.LESSONS);
 for(const id of Object.keys(sandbox.KB_FR_FR)){
  const L=sandbox.LESSONS[id],old=before[id];assert.ok(L.kbFr,f+' : '+id+' ne s\'applique pas (texte source modifié ?)');
  for(const sec of ['bilan','comp',...old.steps.map((_,i)=>'x'+i)])for(const [i,q] of (old[sec]||[]).entries())assert.equal(L[sec][i][2],q[2],id+' '+sec+' '+i+' index');
  assert.deepEqual(JSON.parse(JSON.stringify(L.words.map(w=>w[1]))),old.words.map(w=>w[1]),id+' mots');
  if(old.story)assert.deepEqual(JSON.parse(JSON.stringify(L.story.lines.map(l=>l[1]))),old.story.lines.map(l=>l[1]),id+' répliques');
  for(const st of L.steps)if(st.table)assert.ok(!st.table[0].includes('English'),id+' colonne English');
 }
}
sandbox.LESSONS={};sandbox.TESTS={};run('courses/id/dist/index.js');run('courses/id/dist/u101.js');
for(const id of pilots.filter(id=>id.startsWith('J')))assert.ok(sandbox.LESSONS[id]&&!sandbox.LESSONS[id].stub&&sandbox.LESSONS[id].unit===101);
const pedFn=app.slice(app.indexOf('function applyPedagogy('),app.indexOf('function loadUnit(',app.indexOf('function applyPedagogy(')));
vm.runInContext('let UIL="fr";'+pedFn,sandbox);
sandbox.applyPedagogy(sandbox.LESSONS);
const pactFr=sandbox.LESSONS.J1.pact;
assert.equal(sandbox.LESSONS.J1.pactLocale,'fr');
vm.runInContext('UIL="en";',sandbox);
sandbox.applyPedagogy(sandbox.LESSONS);
const pactEn=sandbox.LESSONS.J1.pact;
assert.equal(sandbox.LESSONS.J1.pactLocale,'en');
assert.notEqual(pactEn[0][0],pactFr[0][0]);
assert.equal(JSON.stringify(pactFr.map(q=>[q[1],q[2],q[4]])),JSON.stringify(pactEn.map(q=>[q[1],q[2],q[4]])));
assert.match(app,/qFlow\("pact"\)/);
assert.match(read('sw.js'),/engine\/pedagogie\.js/);
console.log('Pédagogie :',ids.length,'leçons,',count,'exercices interactifs, 3 interfaces, données de validation préservées.');
