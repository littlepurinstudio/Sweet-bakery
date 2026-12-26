document.body.insertAdjacentHTML("beforeend",`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="vol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3b2010" stop-opacity=".35"/></linearGradient></defs></svg>`);
const K='stroke="#6b452c" stroke-width="2" stroke-linejoin="round"';
const v=(d,c)=>P(d,c,K)+P(d,"url(#vol)");
const box=(x,y,w,h,c,r=6)=>v(`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r}-${r} ${r}h-${w-2*r}q-${r} 0-${r}-${r}v-${h-2*r}q0-${r} ${r}-${r}z`,c);
const orb=(x,y,a,b,c)=>v(`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0-${2*a} 0z`,c);
const F={
table:c=>box(45,45,10,40,"#8A5A3C",3)+orb(50,86,24,6,"#8A5A3C")+orb(50,44,44,13,c)+orb(50,39,13,7,"#FFFCF4")+C(50,30,6,"#E8799A"),
chair:c=>box(28,55,8,35,"#8A5A3C",3)+box(64,55,8,35,"#8A5A3C",3)+box(28,10,44,48,c,16)+box(23,52,54,15,c,7),
sofa:c=>box(8,30,84,40,c,18)+box(4,48,20,32,c,9)+box(76,48,20,32,c,9)+box(20,58,60,20,c,8)+L("M50 60v16","#6b452c66",2),
lamp:c=>box(47,35,6,52,"#9B7653",2)+orb(50,89,20,6,"#9B7653")+C(50,28,34,"#FFE9A855")+v("M28 40l10-30h24l10 30z",c),
hang:c=>L("M50 0v30","#6b452c",3)+C(50,55,38,"#FFE9A855")+v("M24 55q4-28 26-28t26 28z",c)+orb(50,60,9,8,"#FFF3B0"),
pot:c=>[[34,40],[66,36],[50,20],[40,58],[62,56]].map(([x,y])=>L(`M50 72L${x} ${y}`,"#4f8a55",4)+flor(x,y,c,8)).join("")+v("M30 62h40l-7 32H37z","#C9772F"),
frame:c=>box(12,18,76,62,"#9B7653",5)+box(20,26,60,46,c,3)+P("M22 70l20-24 14 15 9-9 14 18z","#86AE6B")+C(66,37,6,"#FFD166"),
case:c=>box(14,12,72,80,c,10)+box(22,20,56,56,"#EAF6F4",5)+L("M24 48h52","#9B7653")+N(6,i=>orb(33+i%3*17,40+(i>2)*28,7,6,["#E8799A","#D9A066","#F9E7A5"][i%3])),
jars:c=>box(8,70,84,10,"#8A5A3C",3)+N(3,i=>box(14+i*26,38,21,32,"#EAF6F4",7)+box(16+i*26,50,17,18,[c,"#D9A066","#F6CAD5"][i],5)+box(16+i*26,30,17,9,"#9B7653",3)),
gifts:c=>[[10,52,36,38],[50,62,40,28],[34,28,30,26]].map(([x,y,w,h],i)=>box(x,y,w,h,[c,"#F9E7A5","#C9DDBB"][i],4)+Rc(x+w/2-3,y,6,h,"#FFFCF4")+orb(x+w/2,y,9,4,"#FFFCF4")).join(""),
rug:c=>orb(50,70,48,22,c)+El(50,70,36,15,"none",'stroke="#FFF5DC" stroke-width="2.5" stroke-dasharray="3 4"')+flor(50,70,"#FFF5DC",5),
cushion:c=>orb(50,72,38,19,c)+El(50,68,24,10,"#ffffff55")+C(50,69,4,"#9B7653"),
bowl:c=>orb(50,58,30,9,"#F9E7A5")+v("M16 58h68q-6 30-34 30T16 58z",c),
ball:c=>orb(50,65,26,26,c)+L("M27 55q23 18 46 0M50 39q-14 26 0 52","#FFFCF4",4),
blocks:c=>box(16,56,32,32,c)+box(52,56,32,32,"#C9DDBB")+box(34,23,32,32,"#F9E7A5")+flor(50,39,"#E8799A",5)+C(32,72,6,"#FFFCF4")+C(68,72,6,"#FFFCF4"),
snow:c=>orb(50,70,24,22,"#FFFFFF")+orb(50,38,17,16,"#FFFFFF")+box(36,10,28,16,c,3)+C(44,36,2.5,"#333")+C(56,36,2.5,"#333")+P("M50 42l16 4-16 3z","#E88A2D")+box(30,50,40,8,c,4),
can:c=>box(24,44,46,44,c,10)+L("M70 54q24 0 18 22","#6b452c",5)+L("M24 58L6 36","#6b452c",7)+flor(47,66,"#fff",7),
fan:c=>box(46,55,8,34,"#9B7653",2)+orb(50,90,22,6,c)+orb(50,36,30,30,"#EAF6F4")+N(3,i=>El(50+13*Math.cos(i*2.1),36+13*Math.sin(i*2.1),11,11,c))+C(50,36,6,"#9B7653"),
pumps:c=>pump(34,70,22)+pump(68,74,17)+pump(52,52,12)};
// id: [categoría, nombre, forma, color, precio, temporada]
const ITEMS={m1:["mesa","Mesa de té","table","#F6CAD5",60],m2:["mesa","Mesa de picnic","table","#C9DDBB",90],m3:["mesa","Mesa de miel","table","#F9E7A5",120],
s1:["silla","Silla","chair","#F9E7A5",40],s2:["silla","Sofá","sofa","#F6CAD5",130],s3:["silla","Silla menta","chair","#C9DDBB",70],
l1:["lampara","Farolito","hang","#C94F5C",70],l2:["lampara","Lámpara cálida","lamp","#F9E7A5",50],l3:["lampara","Colgante menta","hang","#C9DDBB",90],
a1:["planta","Maceta","pot","#B9A0E0",40],a2:["planta","Girasol","pot","#FFD166",60],a3:["planta","Rosal","pot","#E8799A",75],
c1:["cuadro","Paisaje","frame","#CDEBFF",55],c2:["cuadro","Atardecer","frame","#FFD9AE",75],v1:["vitrina","Vitrina dulce","case","#9B7653",150],v2:["vitrina","Frascos","jars","#E9A820",110],
r1:["alfombra","Alfombra rosa","rug","#F6CAD5",80],r2:["alfombra","Alfombra menta","rug","#C9DDBB",80],r3:["alfombra","Alfombra café","rug","#B88D62",95],
x1:["accesorio","Cojín","cushion","#F9E7A5",45],x2:["accesorio","Plato","bowl","#F6CAD5",35],x3:["accesorio","Pelota","ball","#C94F5C",30],x4:["accesorio","Bloques","blocks","#F6CAD5",50],
e1:["temporada","Regalos","gifts","#C94F5C",80],e2:["temporada","Ramo","pot","#F6CAD5",80],
n1:["temporada","Muñeco de nieve","snow","#C94F5C",90,"Navidad"],n2:["temporada","Pila navideña","gifts","#2F6B4A",85,"Navidad"],
p1s:["temporada","Regadera florida","can","#B9A0E0",70,"Primavera"],p2s:["temporada","Cerezo en maceta","pot","#F6A5BE",90,"Primavera"],
u1:["temporada","Ventilador","fan","#2E9C8A",85,"Verano"],u2:["temporada","Pelota de playa","ball","#2E9CC4",60,"Verano"],
o1:["temporada","Calabazas","pumps","#E88A2D",70,"Otoño"],o2:["temporada","Manta de otoño","rug","#C0562B",85,"Otoño"]};
CATS.alfombra="Alfombras";CATS.accesorio="Rincón de Pompompurin";
Object.entries(ITEMS).forEach(([k,[cat,name,f,c,price,se]])=>D[k]=[cat,name,SV(F[f](c),f==="rug"?"0 46 100 50":"0 0 100 100","furni"),price,se]);
const AT={mesa:[510,425,90],silla:[625,430,70],lampara:[340,110,60],planta:[195,335,62],cuadro:[545,65,58],vitrina:[655,330,80],temporada:[255,428,62],alfombra:[350,440,190],accesorio:[52,435,55]};
if(!G.layout){G.layout={};for(const [c,k] of Object.entries(G.placed))if(AT[c]&&D[k]){G.layout[k]=AT[c].slice(0,2);delete G.placed[c]}save()}
$("#scene").insertAdjacentHTML("beforeend",`<div id="light"></div><div id="furn"></div>`);
let ghost=null,cat="mesa",drag2=null;
const isWall=k=>D[k][0]==="tapiz"||D[k][0]==="piso", inSeason=k=>!D[k][4]||D[k][4]===G.season;
function furn(){if(drag2)return;const box=$("#furn"),list={...G.layout};if(view==="decorate"&&preview&&!isWall(preview)&&!list[preview])list[preview]=ghost||(ghost=AT[D[preview][0]].slice(0,2));
 const html=Object.entries(list).filter(([k])=>D[k]&&inSeason(k)).map(([k,[x,y]])=>`<div class="f ${G.layout[k]?"":"ghost"}" data-k="${k}" tabindex="${view==="decorate"?0:-1}" aria-label="${D[k][1]}" style="left:${x/6.8}%;top:${y/4.4}%;width:${AT[D[k][0]][2]/6.8}%;z-index:${D[k][0]==="alfombra"?1:Math.round(y)}">${D[k][2]}</div>`).join("");
 if(box.dataset.h!==html){box.innerHTML=html;box.dataset.h=html}$("#scene").classList.toggle("editing",view==="decorate")}
function move(k,x,y){const p=[Math.round(Math.min(660,Math.max(20,x))),Math.round(Math.min(440,Math.max(50,y)))];if(G.layout[k])G.layout[k]=p;else ghost=p;
 const e=$(`#furn [data-k="${k}"]`);e.style.left=p[0]/6.8+"%";e.style.top=p[1]/4.4+"%";if(D[k][0]!=="alfombra")e.style.zIndex=p[1]}
const pos=k=>G.layout[k]||ghost;
$("#furn").addEventListener("pointerdown",e=>{const f=e.target.closest(".f");if(!f||view!=="decorate")return;e.preventDefault();const r=$("#scene").getBoundingClientRect(),k=f.dataset.k,p=pos(k);drag2={k,r,dx:p[0]-(e.clientX-r.left)*680/r.width,dy:p[1]-(e.clientY-r.top)*440/r.height}});
addEventListener("pointermove",e=>{if(drag2){const{k,r,dx,dy}=drag2;move(k,(e.clientX-r.left)*680/r.width+dx,(e.clientY-r.top)*440/r.height+dy)}});
["pointerup","pointercancel"].forEach(t=>addEventListener(t,()=>{if(drag2){drag2=null;save()}}));
$("#furn").addEventListener("keydown",e=>{const d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key],k=e.target.dataset.k;if(d&&view==="decorate"){e.preventDefault();const p=pos(k);move(k,p[0]+d[0],p[1]+d[1]);save()}});
V.decorate=()=>`<h2>Decorar</h2><p>Arrastra los muebles en la sala (o usa las flechas).</p><div class="row tabs">${Object.entries(CATS).map(([k,n])=>B("cat",n,k,false,cat===k?"on":"")).join("")}</div><div class="grid">${Object.entries(D).filter(([k,d])=>d[0]===cat&&inSeason(k)).map(([k,d])=>{const own=G.deco.includes(k),on=isWall(k)?G.placed[d[0]]===k:!!G.layout[k];return `<div class="card">${isWall(k)?`<span class="sw" style="background:${d[2]}"></span>`:d[2]}<br><b>${d[1]}</b>${d[4]?"<br><small>Exclusivo de "+d[4]+"</small>":""}<div class="row">${on?"":B("preview","Ver",k,false,preview===k?"on":"")}${own?B("place",on?"Retirar":"Colocar",k):B("buyd",`🪙 ${d[3]}`,k,G.coins<d[3])}</div></div>`}).join("")}</div>`;
A.cat=c=>{cat=c;preview=null};A.preview=k=>{preview=k;ghost=null};
A.buyd=k=>{if(G.deco.includes(k)||G.coins<D[k][3])return;G.coins-=D[k][3];G.deco.push(k);A.place(k);sfx()};
A.place=k=>{const c=D[k][0];if(isWall(k)){if(G.placed[c]===k)delete G.placed[c];else G.placed[c]=k}else if(G.layout[k])delete G.layout[k];else G.layout[k]=(preview===k&&ghost)||AT[c].slice(0,2);preview=null;ghost=null};
const draw2=draw;draw=(n,p)=>draw2(n,p).replace(/<\/svg>$/,`<linearGradient id="ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1608" stop-opacity=".35"/><stop offset="1" stop-color="#2a1608" stop-opacity="0"/></linearGradient>`+Rc(0,280,680,34,"url(#ao)")+[[25,190,155,130,12],[210,232,270,86,12],[572,135,78,160,38]].map(a=>Rc(...a.slice(0,4),"url(#vol)",a[4],'opacity=".55"')).join("")+N(2,k=>Rc(14,110+k*48,165,12,"url(#ao)"))+N(4,i=>L(`M${380+i*24} ${244+i%2*8}q8 28 0 58`,"#5b341c33",2))+"</svg>");
const render2=render;render=()=>{render2();const xp=G.xp%100;
 $("#hud").innerHTML=`<strong>${CONFIG.titulo}</strong><span class="chip">🪙 ${G.coins}</span><span class="chip lv">⭐ Nivel ${level()}<progress max="100" value="${xp}" aria-label="Experiencia"></progress><small>${xp}/100 XP</small></span><span class="chip">${G.season}</span>${B("daily","🎁 Premio diario","",G.day===new Date().toDateString())}`;furn()};
document.title=CONFIG.titulo;key="";render();
