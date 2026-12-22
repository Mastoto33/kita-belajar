/* Décors originaux du voyage. Coordonnées communes aux objets et aux zones tactiles.
   Les éléments du jeu sont de vrais boutons HTML superposés à ce fond décoratif. */
(function () {
"use strict";
const repeat = (n, f) => Array.from({length:n}, (_,i)=>f(i)).join("");
const rect = (x,y,w,h,fill,r=0) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>';
const palm = '<path d="M5 110Q8 35 0 0" stroke="#244347" fill="none" stroke-width="7"/><path fill="#244347" d="M0 5Q-36-16-56 26Q-20 5-5 9Q-41 27-27 53Q-20 20 1 11Q29 36 23 54Q46 26 6 6Q28 3 55 18Q44-14 3 1Q29-18 17-28Q-4-19 0 2Q-22-29-47-10Q-21-9 0 5"/>';
function town(warm) {
  return repeat(31,i=>{
    const x=i*38-10,y=156+(i*19%39)-Math.abs(i-14)*1.6;
    return '<g transform="translate('+x+' '+y+')">'+rect(0,0,40,114,["#bd7460","#e8a365","#c78a70","#895964","#efbc87"][i%5])+
      '<path d="M-3 0L6 -13H29L43 0Z" fill="#844d4c"/>'+rect(22,-18,6,9,'#864e52')+
      repeat(9,j=>rect(5+j%3*12,7+Math.floor(j/3)*18,5,10,(i+j)%3?'#735259':'#ffdf95'))+'</g>';
  })+ (warm ? '<g transform="translate(665 165) scale(.8)">'+palm+'</g><g transform="translate(732 185) scale(.64)">'+palm+'</g>' : '');
}
function skyline(asia,depart) {
  if (asia && depart) return '<path d="M0 168L318 139L419 96L497 122L656 40L826 127L895 104L1120 138V201H0" fill="#ae7671"/><path d="M656 40L621 93L660 70L674 99L680 77L749 139Z" fill="#da9080"/>';
  if (!asia && depart) return '<path d="M0 133L229 101L358 117L449 102L495 109L610 146L970 98L1120 89V194H0Z" fill="#bb726c"/><g fill="#855866" transform="translate(381 108)"><path d="M0 10V-27L6-43L13-27V-14H38L48-30L60-14H73V-27L80-43L86-27V12Z"/><path d="M-31 6L-25-37L-20 6ZM-26-30V-55" stroke="#855866" stroke-width="2"/><path fill="#f3ae74" d="M7 0V-9H11V0M41 0V-12H50V0M78 0V-9H82V0"/></g>';
  return repeat(32,i=>rect(i*36,55+(i*33%82),26+i%5*4,145,i%2?'#977482':'#bc8983'))+
    (asia?'<path d="M604 150H673L656 128V111H648L644 5H633L629 111H620V128Z" fill="#5a5667"/><path d="M626 8H651L647-2H630Z" fill="#d1844f"/>':
    '<path d="M601 163Q656 87 662 6Q675 99 723 163H698Q663 86 625 163Z" fill="#565666"/>'+rect(626,103,71,7,'#565666')+rect(644,65,38,5,'#565666'));
}
const travelCase = '<g transform="translate(251 255) rotate(-5 108 74)">'+
  '<ellipse cx="106" cy="142" rx="151" ry="15" fill="#502d3e" opacity=".34"/>'+
  '<path d="M77 21V0Q77-9 89-9H130Q142-9 142 0V21" stroke="#412e37" stroke-width="10" fill="none"/>'+
  rect(-5,17,222,128,'#71373a',16)+rect(-5,10,224,124,'#ae4939',14)+rect(8,10,212,121,'#da633e',14)+
  '<path d="M13 21H209V121H13Z" stroke="#ffb05f" stroke-dasharray="4 3" fill="none"/>'+
  [35,174].map(x=>rect(x,10,17,124,'#733939')+rect(x-2,45,21,19,'#ffcb71',3)+rect(x+2,49,13,9,'#7c3d34')).join('')+
  '<circle cx="142" cy="68" r="24" fill="#fce4b5"/><circle cx="142" cy="68" r="20" fill="#3c8581"/><path d="M123 73L135 61L143 68L151 57L162 73Z" fill="#ffe5ae"/><circle cx="135" cy="57" r="4" fill="#fda457"/>'+
  '<g transform="translate(66 81) rotate(-12)">'+rect(0,0,49,27,"#fbd794",3)+'<path d="M4 23L24 5L43 23Z" fill="#bf493c"/><path d="M3 22H46" stroke="#385d66" stroke-width="4"/></g>'+
  '<g transform="translate(60 30) rotate(14)">'+rect(0,0,37,29,"#fff4d7",1)+rect(3,3,31,20,"#30646c")+'<circle cx="14" cy="12" r="6" fill="#fcb85a"/></g></g>';
const phone = '<g transform="translate(506 307) skewX(-17) rotate(6)">'+
  rect(0,5,81,106,"#482937",10)+rect(0,0,81,105,"#182e3b",10)+rect(5,5,71,93,"#448887",7)+
  rect(29,4,22,4,"#182e3b",2)+rect(10,27,61,23,"#fff4d8",5)+rect(15,32,12,12,"#cb583f",6)+
  rect(32,33,30,3,"#425359")+rect(32,39,20,2,"#8c8a7b")+rect(29,92,22,2,"#fff4d8")+'</g>';
function ticket(id) {
  return '<g transform="translate(659 309) rotate(10) skewX(-12)">'+rect(0,5,97,103,"#1d3039",6)+rect(0,0,97,102,"#245059",6)+
    '<circle cx="48" cy="52" r="18" stroke="#e9b65e" fill="none" stroke-width="2"/><ellipse cx="48" cy="52" rx="8" ry="18" stroke="#e9b65e" fill="none"/><path d="M30 52H66M34 43H62M34 61H62" stroke="#e9b65e"/></g>'+
    '<g transform="translate(713 310) rotate(-9) skewX(-15)">'+rect(0,5,153,76,"#683f3d",4)+rect(0,0,153,76,"#ffefcc",4)+rect(0,0,153,14,"#d35938",3)+
    '<text x="12" y="41" font-size="16" font-family="sans-serif" font-weight="700" fill="#324856">'+(id?'LYS → CGK':'YIA → CDG')+'</text>'+
    repeat(18,i=>rect(12+i*4,51,1+(i*5%3),14,"#384348"))+
    '<path d="M116 0V76" stroke="#937758" stroke-dasharray="3 3"/><path fill="#20565c" d="M130 32L137 38L144 34L140 42L145 48L137 45L129 55L132 43L125 40L133 39Z"/></g>';
}
const plant = '<g transform="translate(1011 250)"><path d="M-1 67Q-5-61 18-167M4 22L67-80M6 22L-77-68" fill="none" stroke="#143b3c" stroke-width="6"/>'+
  repeat(10,i=>'<path transform="translate('+(i%2?-1:1)*i+' '+(-i*14)+') rotate('+(i%2?-58-i*4:46+i*3)+')" fill="'+['#284948','#23635c','#427669'][i%3]+'" d="M0 0Q-48-50 4-110Q37-51 0 0Z"/>')+
  '<path d="M-68 11H68L49 120Q0 135-49 120Z" fill="#b65c45"/><path d="M-68 11H-29L-15 119L-49 120Z" fill="#e78454"/>'+rect(-73,2,146,23,'#dd8057',5)+'</g>';
const plane = '<g transform="translate(324 162) scale(.9)"><path d="M17 33L-40-58L1-56L76 23H445Q482 23 515 49Q545 62 495 67H151L24 51Z" fill="#fff7dd"/><path d="M17 33L-40-58L1-56L76 23L55 37Z" fill="#bf5034"/><path d="M153 48L53 114H116L277 48Z" fill="#cbc7b0"/>'+repeat(25,i=>rect(82+i*14,32,6,8,"#3d6268",3))+rect(462,34,32,10,"#3d6268",4)+'</g>';
window.KBview = function(s,id) {
  const depart=s.vig==='valise', airport=['bandara','roissy'].includes(s.vig), asia=depart?!id:id;
  const dawn=airport||!depart&&s.ch.n===2;
  const gradient=(key,colors)=>'<linearGradient id="kbv-'+key+'" x2="0" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join("")+'</linearGradient>';
  let h='<svg viewBox="0 0 1120 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>'+
    gradient('sky',dawn?['#62afb7','#ffefc0','#f2a05f']:['#416a86','#efa27d','#ffcd80'])+
    gradient('desk',['#eda35f','#b85b39'])+'</defs>'+rect(0,0,1120,283,'url(#kbv-sky)')+
    '<circle cx="568" cy="104" r="68" fill="#ffe5ac" opacity=".18"/><circle cx="568" cy="104" r="47" fill="#fff0b6"/>'+
    repeat(12,i=>rect(i*229%1090,14+i*27%100,32+i*37%145,3+i%3,'#ffdeae77',4))+
    skyline(asia,depart)+
    '<g fill="none" stroke="#50475a" stroke-width="2">'+repeat(6,i=>'<path transform="translate('+(486+i*107%231)+' '+(21+i*37%53)+')" d="M0 0q5-1 8 4q3-6 10-7"/>')+'</g>'+
    town(asia)+rect(0,212,1120,63,'#407578')+
    repeat(85,i=>rect(i*93%1119,214+i*39%59,8+i*41%54,2,i%4?'#7bafa0':'#fad488'))+
    '<path d="M0 203H1120V242H0" fill="#264950" opacity=".32"/>'+
    repeat(9,i=>'<path transform="translate('+130*i+' 0)" d="M-1 249V208H130V249H124C112 203 18 201 6 249Z" fill="#2c4850"/>')+
    (airport?plane:'')+rect(0,259,1120,18,'#483343')+
    [181,921].map(x=>rect(x,0,21,260,'#372f3c')+rect(x+16,0,5,260,'#985249')).join('')+
    rect(0,276,1120,174,'url(#kbv-desk)')+
    '<path fill="#ffcc807d" d="M396 277H757L966 450H21Z"/><path d="M0 296H1120M0 341H1120M0 405H1120" stroke="#7b392e" opacity=".36"/>'+
    repeat(61,i=>rect(i*227%1119,288+i*31%158,i*27%80,2,'#73312b20'))+
    plant+'<path d="M7 353L133 139L70 20" fill="none" stroke="#1f323d" stroke-width="20"/><path d="M45 70L145 0H224L241 27L105 124Z" fill="#213c41"/><ellipse transform="rotate(-34 173 77)" cx="173" cy="77" rx="83" ry="12" fill="#febb5b"/><circle cx="177" cy="75" r="18" fill="#fff2b1"/>'+
    rect(0,347,106,18,'#203d44',8)+
    '<g data-object="bag">'+(depart||airport?travelCase:'<g transform="translate(360 345)"><ellipse rx="101" ry="37" fill="#ffe9c2"/><circle cx="57" cy="-35" r="27" stroke="#f7ddb7" stroke-width="13" fill="none"/><path d="M-64-61H64Q63 23 0 12Q-61 12-64-61" fill="#f5cb91"/><ellipse cy="-61" rx="64" ry="26" fill="#fff5ce"/><ellipse cy="-58" rx="56" ry="20" fill="#624039"/><path d="M-12-86Q-40-119-10-137T-9-180M20-90Q-3-111 18-140" stroke="#fff1cd" stroke-width="6" opacity=".64" fill="none"/></g>')+
    '</g><g data-object="phone">'+phone+'</g><g data-object="ticket">'+ticket(id)+'</g>';
  return h+'</svg>';
};
})();
