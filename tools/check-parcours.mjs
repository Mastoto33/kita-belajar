// Validation hors navigateur du modèle de navigation et de ses données.
// Les interactions réelles et la reprise de leçon sont couvertes dans smoke.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { loadCourses } from '../scripts/lib/content.mjs';
const src = fs.readFileSync(new URL('../app.js',import.meta.url), 'utf8');
const read = f => fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const code = src.slice(src.indexOf('const PATHSTATE='),src.indexOf('/* =====================================================================\n   13. Leçon'));
const C = loadCourses();
let count = 0, unitCount = 0;
for (const lang of ['fr','id']) {
  const ui = {window:{}, Map, CUR:null, UIL:'fr', P:{id:'test',L:{},srs:{},xp:0}, C:C[lang], esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'), PLAT:()=>true, topbar:()=>'', hero:()=>'', belajarNav:()=>'', itemBtn:()=>'', itemDone:it=>!!ui.P.L[it.id]?.done, nextItem:()=>ui.C.order.find(i=>!ui.itemDone(i)), unitOfItem:id=>ui.C.units.find(u=>u.items.some(i=>i.id===id)), curCefr:()=> 'A1', cefrStats:()=>['A1','A2','B1','B2'].map(l=>({l,n:ui.C.lessonIds.filter(id=>ui.LESSONS[id].level===l).length,d:ui.C.lessonIds.filter(id=>ui.LESSONS[id].level===l&&ui.P.L[id]?.done).length})), $:()=>ui.app, app:{innerHTML:''}};
  vm.createContext(ui);
  for(const file of ['engine/parcours.js','courses/'+lang+'/dist/index.js','courses/'+lang+'/points.js']) vm.runInContext(read(file),ui,{filename:file});
  ui.LESSONS=ui.window.LESSONS;
  ui.C.units.forEach(u=>{u.items=Object.values(ui.LESSONS).filter(l=>l.unit===u.n).map(l=>({type:'lesson',id:l.id}));assert.equal(ui.window.KBPATH.units[u.n].length,3);});
  ui.C.order=ui.C.units.flatMap(u=>u.items);ui.C.lessonIds=ui.C.order.map(x=>x.id);
  count+=ui.C.lessonIds.length;unitCount+=ui.C.units.length;
  assert.equal(new Set(ui.C.lessonIds).size,ui.C.lessonIds.length);
  assert.equal(ui.window.KBPATH.frA2.length,35);
  vm.runInContext(code,ui);
  const old=JSON.stringify(ui.P);
  for(const locale of ['fr','en','id']){
    ui.UIL=locale;
    for(const level of ['pre','A1','A2','B1','B2']){
      ui.level=level; vm.runInContext('pathState().level=level;pathState().unit=C.units.find(u=>pUnitLevel(u)===level)?.n;path()',ui);
      const html=ui.app.innerHTML;
      const units=ui.C.units.filter(u=>ui.LESSONS[u.items[0]?.id]?.level===level);
      assert.equal((html.match(/class="unit kbp-unit/g)||[]).length,units.length,lang+' '+locale+' '+level);
      assert.equal((html.match(/class="unit kbp-unit open"/g)||[]).length,units.length?1:0);
      assert.equal(html.includes('class="kbp-plan"'),!units.length);
      assert.equal((html.match(/data-act="pathlevel"/g)||[]).length,units.length?5:6);
      if(units.length)for(const it of units[0].items)assert.ok(html.includes('data-id="'+it.id+'"'));
    }
  }
  assert.equal(JSON.stringify(ui.P),old,'Navigation sans modification du profil');
  ui.P.L[ui.C.lessonIds[0]]={done:true};
  vm.runInContext('pathSelect(C.lessonIds[0]);path()',ui);
  assert.match(ui.app.innerHTML,/1 \/ (24|35)/,'progression A1 visible');
  assert.match(ui.app.innerHTML,/data-act="open" data-id="/,'leçons toujours accessibles');
  // Le sas Pré-A1 est injecté au chargement ; il ne modifie aucun ID A1-B2.
  for(const file of ['engine/exercices.js','engine/pedagogie.js'])vm.runInContext(read(file),ui,{filename:file});
  ui.C.L=ui.LESSONS;ui.C.T={};ui.P.T={};ui.P.L={};ui.P.last=null;ui.unitOf=id=>+String(id).split('.')[0];
  const oldIds=Array.from(ui.C.lessonIds),oldUnits=ui.C.units.length;
  vm.runInContext(src.slice(src.indexOf('function installPreCourse('), src.indexOf('function loadUnit(')),ui);
  vm.runInContext(src.slice(src.indexOf('function buildCourse('), src.indexOf('function hush(')),ui);
  vm.runInContext(src.slice(src.indexOf('function nextItem('), src.indexOf('/* =====================================================================',src.indexOf('function nextItem('))),ui);
  vm.runInContext('installPreCourse(C);installPreCourse(C);buildCourse(C);applyPedagogy(C.L);',ui);
  const optional=ui.C.units.find(u=>u.optional);
  assert.equal(ui.C.units.length,oldUnits+1);
  assert.equal(optional.items.length,5);
  assert.deepEqual(Array.from(ui.C.lessonIds).slice(0,oldIds.length),oldIds);
  assert.equal(ui.nextItem().id,oldIds[0],'ancien défaut A1');
  ui.P.last=optional.items[0].id;
  assert.equal(ui.nextItem().id,optional.items[0].id,'reprise Pré-A1 explicite');
  ui.P.L[ui.P.last]={done:true};
  assert.equal(ui.nextItem().id,optional.items[1].id,'suite du sas');
  optional.items.forEach(it=>ui.P.L[it.id]={done:true});
  assert.equal(ui.nextItem().id,oldIds[0],'fin du sas : retour au parcours principal');
  ui.P.L={};ui.P.last=null;
  ui.cefrStats=()=>['pre','A1','A2','B1','B2'].map(l=>({l,n:ui.C.lessonIds.filter(id=>ui.LESSONS[id].level===l).length,d:0}));
  for(const locale of ['fr','en','id']){
    ui.UIL=locale;vm.runInContext('pathState().level="pre";pathState().unit=C.units.find(u=>u.optional).n;path()',ui);
    assert.equal((ui.app.innerHTML.match(/class="lesson kbp-item/g)||[]).length,5);
    assert.ok(!ui.app.innerHTML.includes('kbp-plan'));
  }
}
assert.equal(count,213);
assert.equal(unitCount,31);
console.log('Navigation : 213 leçons, 31 unités, 2 cours, 3 interfaces, 5 niveaux. Données et rendu cohérents.');
