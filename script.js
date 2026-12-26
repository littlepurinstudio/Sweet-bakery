const $=s=>document.querySelector(s), KEY="sweetBakery";
// id: [nombre, icono, ingredientes, cocción, precio, nivel, costo, temporada]
const R={
 galletas:["Galletas","🍪","Harina,Azúcar,Mantequilla","Hornear",20,1,0],
 cafe:["Café","☕","Café,Agua,Leche","Calentar",15,1,0],
 limonada:["Limonada","🍋","Limón,Agua,Azúcar","Enfriar",15,1,0],
 cupcakes:["Cupcakes","🧁","Harina,Huevo,Azúcar,Mantequilla","Hornear",30,2,60],
 donas:["Donas","🍩","Harina,Leche,Huevo,Azúcar","Freír",35,2,80],
 pudin:["Pudín","🍮","Leche,Huevo,Azúcar,Caramelo","Hornear",40,3,100],
 chocolate:["Chocolate caliente","🍫","Cacao,Leche,Azúcar","Calentar",30,3,90],
 pastel:["Pastel","🎂","Harina,Huevo,Mantequilla,Azúcar,Leche","Hornear",60,4,200],
 jengibre:["Galleta de jengibre","🎄","Harina,Jengibre,Miel","Hornear",35,1,0,"Navidad"],
 fresas:["Tarta de fresa","🍓","Harina,Mantequilla,Fresa","Hornear",35,1,0,"Primavera"],
 helado:["Helado","🍨","Leche,Azúcar,Fruta","Enfriar",35,1,0,"Verano"],
 calabaza:["Pay de calabaza","🎃","Harina,Calabaza,Canela","Hornear",35,1,0,"Otoño"]};
const S={Navidad:["❄️","🎄","#f3d9d0","#cfe0f5"],Primavera:["🌸","🌷","#fbe3ea","#d8f0ff"],Verano:["✨","🌴","#d9efd2","#aee3f5"],"Otoño":["🍂","🎃","#f6ddb0","#ffd9ae"]};
const CATS={tapiz:"Papel tapiz",piso:"Pisos",mesa:"Mesas",silla:"Sillas",lampara:"Lámparas",planta:"Plantas",cuadro:"Cuadros",vitrina:"Vitrinas",temporada:"Temporada"};
const D={t1:["tapiz","Rayas crema","repeating-linear-gradient(90deg,#FFF5DC 0 30px,#F9E7A5 30px 60px)",80],t2:["tapiz","Lunares rosa","radial-gradient(#FFFCF4 7px,#F6CAD5 8px) 0 0/40px 40px",100],
p1:["piso","Damero","repeating-conic-gradient(#FFF5DC 0 25%,#C9DDBB 0 50%) 0 0/60px 60px",90],p2:["piso","Madera","repeating-linear-gradient(90deg,#b88d62 0 55px,#9B7653 55px 58px)",90],
m1:["mesa","Mesa de té","🫖",60],m2:["mesa","Mesa de picnic","🧺",90],s1:["silla","Silla","🪑",40],s2:["silla","Sofá","🛋️",130],l1:["lampara","Farolito","🏮",70],l2:["lampara","Bombilla cálida","💡",50],
a1:["planta","Maceta","🪴",40],a2:["planta","Girasol","🌻",60],c1:["cuadro","Paisaje","🖼️",55],c2:["cuadro","Arcoíris","🌈",75],v1:["vitrina","Vitrina dulce","🍰",150],v2:["vitrina","Frascos","🍯",110],e1:["temporada","Regalos","🎁",80],e2:["temporada","Ramo","💐",80]};
let G={coins:100,xp:0,owned:["galletas","cafe","limonada"],deco:[],placed:{},made:{},served:0,happy:70,energy:80,season:"Navidad",day:"",music:true,sfx:true,vol:.3};
try{Object.assign(G,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
let view="home",cook=null,tray={},clients=[],preview=null,pose="normal",asleep=false,confirmReset=false,ac,timer,note=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};
const level=()=>1+Math.floor(G.xp/100);
const available=()=>Object.keys(R).filter(k=>R[k][7]?R[k][7]===G.season:G.owned.includes(k));
const B=(a,t,v="",off=false,cl="")=>`<button data-a="${a}" data-v="${v}" class="${cl}" ${off?"disabled":""}>${t}</button>`;
function beep(f,d=.15,v=1,type="sine"){
 ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(Math.max(G.vol*v*.4,.0001),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d);}
const sfx=(f=660)=>{if(G.sfx){beep(f);setTimeout(()=>beep(f*1.5),90)}};
function music(){clearInterval(timer);if(G.music)timer=setInterval(()=>{const n=[262,330,392,440,392,330,294,349,440,392,330,294];beep(n[note++%n.length],1.1,.5,"triangle")},600)}
function toast(t){$("#toast").textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>$("#toast").textContent="",2500)}
function burst(icon){for(let i=0;i<9;i++){const e=document.createElement("span");e.className="p";e.textContent=icon;e.style.left=30+Math.random()*40+"%";e.style.top=40+Math.random()*30+"%";$("#fx").appendChild(e);setTimeout(()=>e.remove(),1000)}}
function hero(){
 const src=CONFIG.imagenes[pose]||CONFIG.imagenes.normal;
 return `<button class="hero ${pose}" data-a="pet" aria-label="Acariciar"><img src="${src}" alt="${CONFIG.nombre}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=CONFIG.imagenes.normal}else{this.outerHTML='<span class=slot>🖼️<br>${CONFIG.nombre}</span>'}"></button>`}
function room(){
 const s=S[G.season],p={...G.placed};if(preview)p[D[preview][0]]=preview;
 const bg=(c,d)=>p[c]?D[p[c]][2]:d;
 return `<div class="room" style="--wall:${bg("tapiz",s[2])};--floor:${bg("piso","#d9b98c")};--sky:${s[3]}"><div class="window">${[0,1,2,3,4,5].map(i=>`<i style="left:${i*17}%;animation-delay:-${i*.7}s">${s[0]}</i>`).join("")}</div><span class="item temporada">${p.temporada?D[p.temporada][2]:s[1]}</span><div class="floor"></div>${Object.keys(CATS).slice(2,8).filter(c=>p[c]).map(c=>`<span class="item ${c}">${D[p[c]][2]}</span>`).join("")}${hero()}</div>`}
const V={
home:()=>`<h1>${CONFIG.titulo}</h1>${room()}<div class="row">${B("go","▶ Jugar","bakery")}${B("go","⚙️ Ajustes","settings")}${B("go","📖 Colección","collection")}${B("daily","🎁 Premio diario","",G.day===new Date().toDateString())}</div>`,
bakery:()=>`${room()}<div class="grid">${clients.map((c,i)=>`<div class="card"><div class="big">${c.who}</div><p>“Quisiera ${R[c.r][0]} ${R[c.r][1]}, por favor”</p><meter min="0" max="100" low="30" optimum="80" value="${c.p}"></meter>${B("serve","Entregar",i,!tray[c.r])}</div>`).join("")||"<p>Pronto llegará un cliente…</p>"}</div><p>Bandeja: ${Object.keys(tray).filter(k=>tray[k]).map(k=>R[k][1].repeat(tray[k].length)).join(" ")||"vacía"}</p>`,
kitchen:()=>{
 if(!cook)return `<h2>Recetas</h2><div class="grid">${available().map(k=>`<div class="card"><div class="big">${R[k][1]}</div>${B("cook",R[k][0],k)}</div>`).join("")}</div>`;
 const r=R[cook.k],ing=r[2].split(",");let h;
 if(cook.s===0)h=`<p>Agrega en orden: ${ing.join(" → ")}</p><progress max="${ing.length}" value="${cook.i}"></progress><div class="row">${[...new Set([...ing,"Sal","Huevo","Leche","Canela"])].sort().map(x=>B("add",x,x)).join("")}</div>`;
 else if(cook.s===1)h=`<p>Mezcla bien</p><progress max="8" value="${cook.i}"></progress>${B("mix","🥄 Mezclar")}`;
 else if(cook.s===2)h=`<p>${r[3]}: detén la línea en la zona verde</p><div class="bar"><b></b><i id="cursor"></i></div>${B("bake","Detener")}`;
 else h=`<p>Decora tu creación</p><div class="row">${["🍓 Fresa","🍫 Chispas","✨ Brillos","🌿 Menta"].map(x=>B("deco",x,x)).join("")}</div>`;
 return `<div class="card"><div class="big">${r[1]}</div><h2>${r[0]}</h2>${h}<p>${B("cancel","Cancelar")}</p></div>`},
decorate:()=>`<h2>Decorar</h2>${room()}<div class="grid">${Object.entries(D).map(([k,d])=>{const own=G.deco.includes(k),on=G.placed[d[0]]===k;return `<div class="card"><b>${d[1]}</b><br><small>${CATS[d[0]]}</small><div class="row">${B("preview","👁 Ver",k,false,preview===k?"on":"")}${own?B("place",on?"Quitar":"Colocar",k):B("buyd",`🪙 ${d[3]}`,k,G.coins<d[3])}</div></div>`}).join("")}</div>`,
pet:()=>`<h2>${CONFIG.nombre}</h2>${room()}<p>Felicidad</p><meter max="100" value="${G.happy}"></meter><p>Energía</p><meter max="100" value="${G.energy}"></meter><div class="row">${B("pet","🤍 Acariciar")}${B("feed","🍎 Comida (5)","",G.coins<5)}${B("play","⚽ Jugar","",G.energy<15)}${B("sleep","💤 Dormir")}${B("walk","🐾 Pasear")}</div>`,
collection:()=>`<h2>Recetas</h2><div class="grid">${Object.entries(R).map(([k,r])=>`<div class="card"><div class="big">${r[1]}</div><b>${r[0]}</b><br>Preparadas: ${G.made[k]||0}<br>${r[7]?"Especial de "+r[7]:G.owned.includes(k)?"Desbloqueada":B("buyr",`Nivel ${r[5]}, 🪙 ${r[6]}`,k,level()<r[5]||G.coins<r[6])}</div>`).join("")}</div><h2>Logros</h2>${[["Primer pedido",G.served>=1],["10 pedidos",G.served>=10],["Nivel 4",level()>=4],["5 decoraciones",G.deco.length>=5]].map(a=>`<p>${a[1]?"🏆":"🔒"} ${a[0]}</p>`).join("")}<p>Objetos: ${G.deco.map(k=>D[k][1]).join(", ")||"aún ninguno"}</p>`,
events:()=>`<h2>Temporadas</h2>${room()}<div class="row">${Object.keys(S).map(s=>B("season",S[s][0]+" "+s,s,false,G.season===s?"on":"")).join("")}</div><p>Especial: ${Object.values(R).filter(r=>r[7]===G.season).map(r=>r[1]+" "+r[0])}</p>`,
settings:()=>`<h2>Ajustes</h2><div class="card"><div class="row">${B("music",G.music?"⏸ Pausar música":"▶ Activar música")}${B("sfx",G.sfx?"🔊 Efectos: sí":"🔇 Efectos: no")}${B("vol","➖ Volumen",-.1)}${B("vol","➕ Volumen",.1)}</div><p>Volumen ${Math.round(G.vol*100)}%</p>${B("reset",confirmReset?"Confirmar: borrar todo":"Reiniciar progreso")}</div>`};
function render(){
 $("#hud").innerHTML=`<b>🪙 ${G.coins}</b><b>⭐ Nivel ${level()}</b><b>XP ${G.xp%100}/100</b>`;
 $("#nav").innerHTML=[["home","🏠 Inicio"],["bakery","🧁 Pastelería"],["kitchen","🥣 Cocina"],["decorate","🪴 Decorar"],["pet","💛 Cuidar"],["collection","📖 Colección"],["events","🗓 Temporadas"]].map(n=>B("go",n[1],n[0],false,view===n[0]?"on":"")).join("");
 $("#app").innerHTML=V[view]();}
function act(p,ms=1500){pose=p;render();clearTimeout(act.t);act.t=setTimeout(()=>{pose=asleep?"durmiendo":"normal";render()},ms)}
const care=(h,e)=>{G.happy=Math.min(100,Math.max(0,G.happy+h));G.energy=Math.min(100,Math.max(0,G.energy+e))};
const A={
 go:v=>{view=v;preview=null;confirmReset=false},
 daily:()=>{if(G.day===new Date().toDateString())return;G.day=new Date().toDateString();G.coins+=30;burst("🪙");sfx()},
 cook:k=>cook={k,s:0,i:0,err:0,pos:0,dir:1},
 cancel:()=>cook=null,
 add:x=>{const ing=R[cook.k][2].split(",");if(x===ing[cook.i]){sfx(440);if(++cook.i===ing.length){cook.s=1;cook.i=0}}else{cook.err++;toast("Ese ingrediente no va ahora")}},
 mix:()=>{sfx(300);if(++cook.i===8)cook.s=2},
 bake:()=>{if(cook.pos>=55&&cook.pos<=80){cook.s=3;sfx(700)}else{toast(cook.pos<55?"Quedó crudo. ¡Inténtalo otra vez!":"Se pasó. ¡Inténtalo otra vez!");cook=null}},
 deco:()=>{const k=cook.k,stars=Math.max(1,3-cook.err);(tray[k]=tray[k]||[]).push(stars);G.made[k]=(G.made[k]||0)+1;toast(`${R[k][0]} listo ${"⭐".repeat(stars)}`);burst("✨");sfx(880);cook=null},
 serve:i=>{const c=clients[i];if(!c||!tray[c.r]?.length)return;const stars=tray[c.r].pop();if(!tray[c.r].length)delete tray[c.r];const pay=Math.round(R[c.r][4]*(.7+stars*.1)),up=level();G.coins+=pay;G.xp+=25;G.served++;clients.splice(i,1);burst("🪙");sfx(990);toast(level()>up?`¡Subiste al nivel ${level()}!`:`¡Gracias! +${pay} monedas`)},
 buyr:k=>{const r=R[k];if(G.owned.includes(k)||level()<r[5]||G.coins<r[6])return;G.coins-=r[6];G.owned.push(k);sfx()},
 preview:k=>{preview=k},
 buyd:k=>{if(G.deco.includes(k)||G.coins<D[k][3])return;G.coins-=D[k][3];G.deco.push(k);G.placed[D[k][0]]=k;preview=null;sfx()},
 place:k=>{const c=D[k][0];preview=null;if(G.placed[c]===k)delete G.placed[c];else G.placed[c]=k},
 pet:()=>{asleep=false;care(4,0);burst("💛");sfx(520);toast("¡Qué rico el cariño!");act("feliz")},
 feed:()=>{if(G.coins<5)return;asleep=false;G.coins-=5;care(5,15);toast("Ñam, ñam");act("comiendo")},
 play:()=>{if(G.energy<15)return;asleep=false;care(15,-15);burst("⚽");act("feliz")},
 sleep:()=>{asleep=!asleep;pose=asleep?"durmiendo":"normal";toast(asleep?"Zzz…":"¡Buenos días!")},
 walk:()=>{asleep=false;act("caminando",7000)},
 season:s=>{G.season=s;clients=[];cook=null},
 music:()=>{G.music=!G.music;music()},
 sfx:()=>G.sfx=!G.sfx,
 vol:v=>G.vol=Math.round(Math.min(1,Math.max(0,G.vol+ +v))*10)/10,
 reset:()=>{if(!confirmReset){confirmReset=true;return}try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};
let started=false;
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;if(!started){started=true;music()}A[b.dataset.a](b.dataset.v);render();if(b.dataset.a!=="reset")save()});
let ticks=0;
setInterval(()=>{if(cook&&cook.s===2){cook.pos+=cook.dir*3;if(cook.pos>=98||cook.pos<=0)cook.dir*=-1;const c=$("#cursor");if(c)c.style.left=cook.pos+"%"}},50);
setInterval(()=>{ticks++;if(asleep)care(0,3);
 if(view==="bakery"||view==="kitchen"){const n=clients.length;clients.forEach(c=>c.p-=.7);clients=clients.filter(c=>c.p>0);
  let changed=n!==clients.length;
  if(clients.length<3&&(!clients.length||ticks%12===0)){const a=available();clients.push({who:["👧","👦","👵","🧔","👩‍🎨"][ticks%5],r:a[Math.floor(Math.random()*a.length)],p:100});changed=true}
  if(view==="bakery"&&(changed||ticks%5===0)&&pose==="normal")render()}
 if(ticks%60===0){care(-2,-1);save()}},1000);
document.title=CONFIG.titulo;render();
