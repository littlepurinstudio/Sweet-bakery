(()=>{
G.mvol??=G.vol??.3;G.svol??=G.vol??.3;G.mute??=false;G.care??=0;G.got??=[];G.seenLv??=level();
// SONIDO: melodía original sintetizada
let mt,step=0;
const tone=(f,d,vol,type="sine")=>{if(G.mute||!vol)return;ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol*.3,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)};
beep=(f,d=.18)=>tone(f,d,G.svol);
music=()=>{clearInterval(mt);if(G.music&&!G.mute)mt=setInterval(()=>{if(document.hidden)return;const base={Navidad:1,Primavera:1.122,Verano:1.189,"Otoño":.891}[G.season],ch=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]][(step>>3)%4],hz=s=>262*base*2**(s/12);if(step%8===0)tone(hz(ch[0]-12),3,G.mvol*.7);tone(hz(ch[[0,2,1,3,2,1,3,2][step%8]]+12),1.2,G.mvol*(step%2?.25:.45),"triangle");step++},480)};
const jingle=a=>a.forEach((f,i)=>setTimeout(()=>G.sfx&&tone(f,.35,G.svol),i*110));
document.addEventListener("click",e=>{if(e.target.closest("button")&&G.sfx)tone(520,.07,G.svol*.5)},true);
// RECETAS que se desbloquean por nivel (se preparan igual que las demás)
const MORE={baston:["Galleta bastón","Harina,Mantequilla,Menta,Azúcar","Hornear",45,2,"Navidad","cookie","#F6E3C5","#C94F5C"],ponche:["Ponche navideño","Manzana,Canela,Miel","Calentar",45,3,"Navidad","drink","#C0392B","#FFD166"],
tflores:["Tarta primaveral","Harina,Mantequilla,Rosa,Fresa","Hornear",50,2,"Primavera","pie","#E7B77D","#F6A5BE"],pflores:["Pudín de lavanda","Leche,Huevo,Lavanda","Hornear",45,3,"Primavera","pud","#E6D9F7","#B9A0E0"],
ctropical:["Cupcake tropical","Harina,Huevo,Mango,Azúcar","Hornear",50,2,"Verano","cup","#FFD93D","#FF8C61"],pfresa:["Paleta de fresa","Fresa,Agua,Azúcar","Enfriar",40,3,"Verano","pop","#E8556D","#FFF5DC"],
dmiel:["Dona de miel","Harina,Huevo,Miel,Leche","Freír",50,2,"Otoño","donut","#D9A066","#E9A820"],pmanzana:["Pastel de manzana","Harina,Manzana,Canela,Mantequilla","Hornear",65,3,"Otoño","cake","#E0A866","#C0392B"]};
const unlock=()=>Object.entries(MORE).forEach(([k,[n,i,c,p,lv,se,f,a,b]])=>{if(!R[k]&&level()>=lv){LOOK[k]=[f,a,b];R[k]=[n,"",i,c,p,lv,0,se];R[k][1]=mini(k)}});
// DECORACIONES por nivel (lo ya comprado se conserva)
const LV={m3:2,s2:3,v1:4,l3:2,r3:3,x4:2,c2:2,a3:2};
const buy=A.buyd;A.buyd=k=>{if(level()>=(LV[k]||1))buy(k)};
// OBJETIVOS diarios, cuidados y logros
const cooked=()=>Object.values(G.made).reduce((a,b)=>a+b,0);
const day=()=>{const d=new Date().toDateString();if(G.goal?.day!==d)G.goal={day:d,c:cooked(),s:G.served,k:G.care,got:[]}};
const goals=()=>{day();return[["Prepara 3 recetas",cooked()-G.goal.c,3,30],["Atiende 3 pedidos",G.served-G.goal.s,3,40],["Cuida 3 veces a Pompompurin",G.care-G.goal.k,3,25]]};
let lastCare=0;const MSG=["¡Qué rico huele hoy!","Me gusta hornear contigo.","Gracias por cuidarme.","¿Preparamos algo dulce?","Lo estás haciendo muy bien.","Un descansito también vale.","Nuestra pastelería está preciosa.","¡Hoy será un lindo día!","Guardé una sonrisa para ti.","Qué alegría verte."];
const say=t=>{const b=$("#say");b.textContent=t||MSG[Math.random()*MSG.length|0];b.classList.add("on");clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove("on"),3500)};
["pet","feed","play"].forEach(a=>wrap(a,(o,v)=>{const ok=a==="pet"||(a==="feed"?G.coins>=5:G.energy>=15);o(v);if(!ok||Date.now()-lastCare<15000)return;lastCare=Date.now();G.care++;if(G.care%5===0){G.coins+=15;toast("Premio por tus cuidados: +15 monedas")}say()}));
const ACH=[["Primer pedido",()=>G.served>=1,20],["25 pedidos",()=>G.served>=25,80],["20 recetas preparadas",()=>cooked()>=20,60],["Nivel 3",()=>level()>=3,40],["Nivel 6",()=>level()>=6,100],["5 decoraciones",()=>G.deco.length>=5,50],["10 cuidados",()=>G.care>=10,40]];
A.claim=i=>{const g=goals()[i];if(g[1]<g[2]||G.goal.got.includes(+i))return;G.goal.got.push(+i);G.coins+=g[3];G.xp+=10;jingle([660,880,990]);burst("🪙")};
V.goals=()=>`<h2>Objetivos de hoy</h2>${goals().map((g,i)=>`<div class="card"><b>${g[0]}</b><progress max="${g[2]}" value="${Math.min(g[1],g[2])}"></progress>${B("claim",G.goal.got.includes(i)?"Cobrado":`Cobrar ${g[3]} 🪙`,i,g[1]<g[2]||G.goal.got.includes(i))}</div>`).join("")}<h2>Logros</h2>${ACH.map(a=>`<p>${G.got.includes(a[0])?"🏆":"🔒"} ${a[0]} (+${a[2]})</p>`).join("")}<h2>Por desbloquear</h2><p>${Object.values(MORE).filter(m=>level()<m[4]).map(m=>`${m[0]}: nivel ${m[4]}`).join("<br>")||"Ya tienes todas las recetas."}</p>`;
// AJUSTES, exportar e importar
V.settings=()=>`<h2>Ajustes</h2><div class="card">${[["mvol","Música"],["svol","Efectos"]].map(([k,n])=>`<label>${n}<input type="range" min="0" max="1" step=".05" value="${G[k]}" data-vol="${k}"></label>`).join("")}<div class="row">${B("mute",G.mute?"Activar sonido":"Silenciar todo")}${B("music",G.music?"Pausar música":"Activar música")}${B("sfx",G.sfx?"Efectos: sí":"Efectos: no")}</div></div><div class="row">${B("export","Exportar progreso")}<label class="file">Importar progreso<input type="file" accept=".json" id="imp"></label>${B("tut","Ver tutorial")}${B("reset",confirmReset?"Confirmar: borrar todo":"Reiniciar progreso")}</div>`;
A.mute=()=>{G.mute=!G.mute;music()};
A.export=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(G)],{type:"application/json"}));a.download="sweet-bakery-progreso.json";a.click()};
// solo se aceptan claves y tipos conocidos
window.cleanSave=d=>{if(!d||!Number.isFinite(d.coins)||!Number.isFinite(d.xp))throw 0;const o={...G};
 for(const k of ["coins","xp","served","happy","energy","care","mvol","svol","seenLv"])if(Number.isFinite(d[k]))o[k]=d[k];
 for(const k of ["music","sfx","mute","tut"])if(typeof d[k]==="boolean")o[k]=d[k];
 const ids=(a,s)=>Array.isArray(a)?a.filter(x=>Object.hasOwn(s,x)):[];
 o.owned=ids(d.owned,{...R,...MORE});o.deco=ids(d.deco,D);o.got=Array.isArray(d.got)?ACH.map(a=>a[0]).filter(n=>d.got.includes(n)):[];
 o.placed=Object.fromEntries(Object.entries(d.placed||{}).filter(([c,k])=>Object.hasOwn(D,k)&&D[k][0]===c));
 o.layout=Object.fromEntries(Object.entries(d.layout||{}).filter(([k,p])=>Object.hasOwn(D,k)&&Array.isArray(p)&&p.every(Number.isFinite)));
 o.made=Object.fromEntries(Object.entries(d.made||{}).filter(([k,n])=>Object.hasOwn({...R,...MORE},k)&&Number.isFinite(n)));
 if(Object.hasOwn(S,d.season))o.season=d.season;if(typeof d.day==="string")o.day=d.day;delete o.goal;return o};
document.addEventListener("input",e=>{const k=e.target.dataset?.vol;if(k){G[k]=+e.target.value;save()}});
document.addEventListener("change",async e=>{if(e.target.id!=="imp")return;try{const o=cleanSave(JSON.parse(await e.target.files[0].text()));localStorage.setItem(KEY,JSON.stringify(o));location.reload()}catch(x){toast("Ese archivo no es una partida válida")}});
// BIENVENIDA y tutorial
const TUT=[["Atiende","Toca el mostrador para ver los pedidos."],["Cocina","En el horno preparas cada receta paso a paso."],["Decora","El atril abre los muebles; arrástralos por la sala."],["Cuida","Toca a Pompompurin para mimarlo y jugar."]];
document.body.insertAdjacentHTML("beforeend",`<div id="welcome"><div class="wbox"><div class="floaty">${["cupcakes","donas","galletas","pudin","pastel","cafe"].map((k,i)=>`<i style="--i:${i}">${mini(k)}</i>`).join("")}</div><h1>${CONFIG.titulo}</h1><img src="assets/protagonista/saludando.png" alt="${CONFIG.nombre}"><div class="row"><button id="go">${G.served||G.xp||G.deco.length||cooked()?"Continuar":"Jugar"}</button><button id="wset">Ajustes</button><button id="wtut">Cómo jugar</button></div></div></div><div id="tutorial" hidden role="dialog" aria-label="Tutorial"></div>`);
let ti=0;const tut=()=>{const t=$("#tutorial");t.hidden=ti>=TUT.length;if(t.hidden){G.tut=true;save();return}t.innerHTML=`<div class="card"><h2>${TUT[ti][0]}</h2><p>${TUT[ti][1]}</p><button id="tnext">${ti<3?"Siguiente":"¡A jugar!"}</button> <button id="tskip">Saltar</button></div>`};
A.tut=()=>{ti=0;tut()};
const enter=v=>{$("#welcome").remove();view=v;if(!started){started=true;music()}render();mood("saludando",3500)};
document.addEventListener("click",e=>{const id=e.target.closest("button")?.id;if(id==="go"){const fresh=$("#go").textContent==="Jugar"&&!G.tut;enter("play");if(fresh)A.tut()}else if(id==="wset")enter("settings");else if(id==="wtut")A.tut();else if(id==="tnext"){ti++;tut()}else if(id==="tskip"){ti=9;tut()}});
$("#scene").insertAdjacentHTML("beforeend",`<div id="say" aria-live="polite"></div>`);
setInterval(()=>{if(!$("#welcome")&&!asleep&&!document.hidden)say()},30000);
document.addEventListener("visibilitychange",()=>document.body.classList.toggle("paused",document.hidden));
// ICONOS propios en lugar de emojis
const ic=(d,c)=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="${c}" stroke="#7a5535" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const circ="M12 3a9 9 0 1 0 .1 0z",heart="M12 21C-3 11 5-1 12 7c7-8 15 4 0 14z",star="M12 2l3 7 7 .5-5.500 5 2 7.500-6.500-4-6.500 4 2-7.500L2 9.500 9 9z",leaf="M4 20C3 7 12 3 21 3c0 11-6 18-17 17zM4 20L15 9",flower="M12 8C9 0 1 7 8 11c-8 3-2 12 4 6 6 6 12-3 4-6 7-4-1-11-4-3z";
const I={"🪙":[circ+"M12 7v10","#F9D65C"],"⭐":[star,"#F9D65C"],"✨":[star,"#FFF3B0"],"🤍":[heart,"#FFF5DC"],"💛":[heart,"#F9D65C"],"💗":[heart,"#F6A5BE"],"🎁":["M3 10h18v11H3zM2 6h20v4H2zM12 6v15M12 6C4 1 9 0 12 6c3-6 8-5 0 0","#F6CAD5"],"▶":["M7 4l13 8-13 8z","#C9DDBB"],"⚙":["M10 2h4l1 4 4-1 2 4-3 3 3 3-2 4-4-1-1 4h-4l-1-4-4 1-2-4 3-3-3-3 2-4 4 1z","#F9E7A5"],"📖":["M3 4q5-2 9 2 4-4 9-2v15q-5-2-9 2-4-4-9-2zM12 6v15","#FFF5DC"],"🍎":["M12 8c10-7 12 11 3 13l-3-1-3 1C0 19 2 1 12 8zM12 8l2-6","#E8796D"],"⚽":[circ+"M4 8q8 8 16 0","#F6CAD5"],"💤":["M14 3a9 9 0 1 0 7 13C12 18 8 9 14 3z","#F9E7A5"],"🐾":["M7 19c0-8 10-8 10 0-3 3-7 3-10 0zM4 8a2 3 0 1 0 .1 0zM9 3a2 3 0 1 0 .1 0zM15 3a2 3 0 1 0 .1 0zM20 8a2 3 0 1 0 .1 0z","#C69A6D"],"🏆":["M6 3h12q0 11-6 12-6-1-6-12zM10 15h4l2 6H8zM6 5H2q0 6 5 6M18 5h4q0 6-5 6","#F9D65C"],"🔒":["M5 11h14v10H5zM8 11V7q4-7 8 0v4","#D9CBB8"],"❄":["M12 2v20M3 7l18 10M21 7L3 17","none"],"🌸":[flower,"#F6A5BE"],"🌷":[flower,"#E8799A"],"🍂":[leaf,"#E0952F"],"🌿":[leaf,"#9CC97F"],"👁":["M2 12q10-13 20 0-10 13-20 0zM12 9a3 3 0 1 0 .1 0z","#FFFCF4"],"🖼":["M3 4h18v16H3zM5 17l5-6 4 4 2-2 3 4","#CDEBFF"],"🥄":["M12 2c7 0 5 11 1 11v9h-2v-9c-4 0-6-11 1-11z","#F9E7A5"]};
const re=new RegExp("("+Object.keys(I).join("|")+")\uFE0F?","gu");
const iconize=r=>{const w=document.createTreeWalker(r,4),a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(n=>{if(!re.test(n.data)||/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))return;re.lastIndex=0;const s=document.createElement("span");s.innerHTML=n.data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(re,(m,k)=>ic(...I[k]));n.replaceWith(s)});re.lastIndex=0};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{re.lastIndex=0;iconize(n.nodeType===1?n:m.target)}))).observe(document.body,{childList:true,subtree:true});
// RENDER
let prev="";const r0=render;render=()=>{unlock();day();
 if(level()>G.seenLv){G.coins+=25*(level()-G.seenLv);G.seenLv=level();jingle([523,659,784,1047]);toast(`¡Nivel ${level()}! +25 monedas y nuevas sorpresas`);mood("celebrando",4000)}
 ACH.forEach(([n,ok,c])=>{if(!G.got.includes(n)&&ok()){G.got.push(n);G.coins+=c;toast(`Logro: ${n}, +${c} monedas`)}});
 r0();$("#hud").insertAdjacentHTML("beforeend",B("go","🏆 Objetivos","goals"));
 document.querySelectorAll('#panel [data-a=buyd]').forEach(b=>{const l=LV[b.dataset.v];if(l>level()){b.disabled=true;b.textContent="Nivel "+l}});
 const p=$("#panel");if(view!==prev){p.classList.remove("enter");void p.offsetWidth;p.classList.add("enter");prev=view}};
unlock();view="home";render();iconize(document.body);
})();
