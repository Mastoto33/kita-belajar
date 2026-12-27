/* Scènes vectorielles des régions (400×220, aplats) : formes communes aux deux pays.
   Une scène = liste de [chemin SVG, couleur, opacité facultative]. Les scènes de chaque pays sont dans countries/<pays>/scenes.js,
   qui remplit window.SCENES = {col: couleur de chaque zone, isl: scène de chaque zone, of: scène de chaque région, art: les dessins}. */
(function(){
const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const E=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
const R=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
const sky=(c='#FDE9D7')=>[R(0,0,400,220),c], sun=(x,y,r=30,c='#F5A86B')=>[C(x,y,r),c];
const cloud=(x,y)=>[`M${x} ${y}h64a8 8 0 0 0 0-16h-12a14 14 0 0 0-26-4a10 10 0 0 0-14 4h-12a8 8 0 0 0 0 16Z`,'#fff',.85];
const far=['M0 150L50 122L100 138L160 108L225 134L290 112L400 142V220H0Z','#F2C7A5'];
const sea=(y=160,c='#8CC3C3')=>[R(0,y,400,220-y),c];
const waves=y=>[[`M30 ${y}q14-8 28 0t28 0v3q-14 8-28 0t-28 0Z`,'#fff',.6],[`M250 ${y+22}q14-8 28 0t28 0v3q-14 8-28 0t-28 0Z`,'#fff',.6],[`M150 ${y+34}q10-6 20 0t20 0v3q-10 6-20 0t-20 0Z`,'#fff',.45]];
const palm=(x,y,h=56,c='#1F5E4A')=>[[`M${x} ${y}q4-${h/2} 10-${h}l5 1q-6 ${h/2}-8 ${h}Z`,'#7A4B32'],[`M${x+12} ${y-h}q-26-14-36 8q16-10 36-4q-20 4-22 22q10-14 24-18q2 14 14 22q0-14-8-22q14-2 24 10q-2-20-28-18Z`,c]];
const boat=(x,y,k=1)=>{const p=(a,b)=>`${(x+a*k).toFixed(1)} ${(y+b*k).toFixed(1)}`;return [[`M${p(-34,0)}L${p(36,-6)}L${p(24,14)}L${p(-22,14)}Z`,'#7A3B2A'],[`M${p(-2,-4)}L${p(-2,-62)}L${p(-30,-6)}Z`,'#C8102E'],[`M${p(2,-4)}L${p(2,-66)}L${p(28,-8)}Z`,'#fff']];};
const jungle=(y,c)=>[`M0 ${y}q14-26 34-12q10-26 34-10q18-24 38-4q16-22 36-4q18-18 34 2q20-24 40-2q16-20 36 0q18-22 38 0q14-18 34 2q20-20 40 0q14-10 36 6V220H0Z`,c];
const stupa=(x,y,k)=>{const p=(a,b)=>`${(x+a*k).toFixed(1)} ${(y+b*k).toFixed(1)}`;return `M${p(-12,0)}C${p(-13,-16)} ${p(-6,-19)} ${p(-3,-21)}L${p(-2,-30)}L${p(0,-36)}L${p(2,-30)}L${p(3,-21)}C${p(6,-19)} ${p(13,-16)} ${p(12,0)}Z`;};
const volc=(x,y,w,h,c,l)=>[[`M${x-w} ${y}Q${x-w*.35} ${y-h*.35} ${x-w*.16} ${y-h}L${x+w*.16} ${y-h}Q${x+w*.35} ${y-h*.35} ${x+w} ${y}Z`,c],[`M${x-w} ${y}Q${x-w*.35} ${y-h*.35} ${x-w*.16} ${y-h}L${x-w*.02} ${y-h}Q${x-w*.2} ${y-h*.4} ${x-w*.35} ${y}Z`,l,.55]];
const candi=(x,y,k)=>{const o=[];const w=[46,40,33,26,19,12],h=[22,18,17,16,15,14];let yy=y;w.forEach((a,i)=>{o.push([R(x-a*k/2,yy-h[i]*k,a*k,h[i]*k+.5),i%2?'#8A5442':'#9C6250']);o.push([R(x-a*k/2-2*k,yy-h[i]*k,a*k+4*k,3*k),'#6E3F31']);yy-=h[i]*k;});o.push([`M${x-5*k} ${yy}Q${x} ${yy-8*k} ${x} ${yy-22*k}Q${x} ${yy-8*k} ${x+5*k} ${yy}Z`,'#6E3F31'],[`M${x-6*k} ${y}v${-13*k}q${6*k} ${-7*k} ${12*k} 0v${13*k}Z`,'#3E2420']);return o;};
const meru=(x,y,n,k)=>{const o=[[R(x-22*k,y-16*k,44*k,16*k),'#A65A43'],[R(x-12*k,y-34*k,24*k,18*k),'#C98A5E']];let yy=y-30*k;for(let i=0;i<n;i++){const w=(38-i*(24/n))*k;o.push([`M${x-w} ${yy}Q${x-w*.45} ${yy-5*k} ${x-w*.4} ${yy-13*k}H${x+w*.4}Q${x+w*.45} ${yy-5*k} ${x+w} ${yy}Z`,i%2?'#3A2A2A':'#4A3535']);yy-=15*k;}o.push([`M${x-2*k} ${yy+3*k}L${x} ${yy-12*k}L${x+2*k} ${yy+3*k}Z`,'#E7B53C']);return o;};
const stilt=(x,y,c='#A65A43')=>[[R(x+4,y,4,22),'#5B3A2C'],[R(x+30,y,4,22),'#5B3A2C'],[R(x+56,y,4,22),'#5B3A2C'],[R(x,y-22,64,24),c],[`M${x-8} ${y-20}L${x+10} ${y-44}H${x+54}L${x+72} ${y-20}Z`,'#5B3A2C'],[R(x+26,y-16,12,18),'#3E2420']];
const horns=(x,y,w,c='#3A2A2A')=>`M${x-w} ${y-58}Q${x-w*.7} ${y-22} ${x} ${y-20}Q${x+w*.7} ${y-22} ${x+w} ${y-58}Q${x+w*.8} ${y-8} ${x+w*.62} ${y}H${x-w*.62}Q${x-w*.8} ${y-8} ${x-w} ${y-58}Z`;
window.KBSCN={C,E,R,sky,sun,cloud,far,sea,waves,palm,boat,jungle,stupa,volc,candi,meru,stilt,horns,
  /* dessin d'une scène ; le texte alternatif est porté par le titre voisin */
  svg:(a,cls)=>'<svg class="scn'+(cls?' '+cls:'')+'" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+a.map(x=>'<path d="'+x[0]+'" fill="'+x[1]+'"'+(x[2]?' opacity="'+x[2]+'"':'')+'/>').join("")+'</svg>'};
})();
