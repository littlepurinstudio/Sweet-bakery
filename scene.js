const Rc=(x,y,w,h,f,r=0,o="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`,C=(x,y,r,f,o="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,El=(x,y,a,b,f,o="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,P=(d,f,o="")=>`<path d="${d}" fill="${f}" ${o}/>`,L=(d,c,w=3)=>P(d,"none",`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`),N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const flor=(x,y,c,r=4)=>N(5,i=>C(x+r*Math.cos(i*1.26),y+r*Math.sin(i*1.26),r*.8,c))+C(x,y,r*.6,"#F9E7A5");
const pump=(x,y,r)=>El(x-r*.5,y,r*.7,r*.8,"#C96A1E")+El(x+r*.5,y,r*.7,r*.8,"#C96A1E")+El(x,y,r*.7,r*.85,"#E88A2D")+Rc(x-2,y-r-5,5,8,"#6B7A3A",2);
const T={
Navidad:{w:"#B8555A",a:"#C76A6C",f:"#8A5A3C",sky:"#253A66",rug:"#3F6B4F",tint:"#2b1b5522",sweet:["#B5743A","#C94F5C","#FFFCF4"],
out:x=>P(`M${x-8} 195q45-35 116-8v30h-116z`,"#EEF4FF")+P(`M${x+22} 190l18-45 18 45z`,"#2F5C47")+N(14,i=>C(x+8+i*37%90,85+i*29%100,2,"#fff")),
d:()=>L("M0 22q85 38 170 0t170 0t170 0t170 0","#2F5C47",13)+N(27,i=>C(12+i*25,31+9*Math.sin(i*.9),4,["#FFD166","#FF6B6B","#fff"][i%3],'class="luz"'))+P("M640 135l-38 60h18l-32 52h18l-28 48h124l-28-48h18l-32-52h18z","#2F6B4A")+N(10,i=>C(618+i*23%48,180+i*31%105,5,["#FFD166","#C94F5C","#F6CAD5"][i%3]))+P("M640 115l5 12h13l-10 8 4 13-12-8-12 8 4-13-10-8h13z","#FFD166")+[[580,300,"#C94F5C"],[622,315,"#F9E7A5"],[655,296,"#C9DDBB"]].map(g=>Rc(g[0],g[1],32,28,g[2],3)+Rc(g[0]+13,g[1],6,28,"#9B7653")).join("")+C(340,62,21,"none",'stroke="#2F6B4A" stroke-width="11"')+P("M340 84l-14 14v-12zm0 0l14 14v-12z","#C94F5C")},
Primavera:{w:"#F9DCE4",a:"#F6CAD5",f:"#C69A6D",sky:"#BFE6FF",rug:"#C9DDBB",tint:"#ffd9e622",sweet:["#E8799A","#FFF5DC","#C94F5C"],
out:x=>P(`M${x-8} 170q55-30 116 0v45h-116z`,"#9CC97F")+N(9,i=>flor(x+10+i*10,175+i*17%30,["#fff","#E8799A","#B9A0E0"][i%3])),
d:()=>N(30,i=>flor(20+i*137%640,45+i*53%60,"#FFFCF4",3))+L("M185 75q35-35 75-5t80-5t80 5t75 5","#6E9A55",6)+N(16,i=>El(190+i*20,66+i*13%18,8,4,"#86AE6B"))+N(9,i=>flor(200+i*34,68+i*11%14,"#E8799A",5))+Rc(625,255,36,45,"#B5743A",6)+L("M643 255q-4-60 4-100","#8A5A3C",7)+N(18,i=>flor(610+i*29%68,125+i*37%85,["#F6A5BE","#fff"][i%2],7))+[[210,105],[470,130],[560,70]].map(b=>`<g class="luz">`+El(b[0]-7,b[1],8,11,"#B9A0E0")+El(b[0]+7,b[1],8,11,"#F6A5BE")+Rc(b[0]-1,b[1]-9,3,18,"#5B412B",2)+`</g>`).join("")},
Verano:{w:"#BFE5DC",a:"#A9D8CF",f:"#E2BD84",sky:"#6FCDF0",rug:"#F9E7A5",tint:"#ffe26622",sweet:["#FF8C61","#F6CAD5","#FFD166"],
out:x=>C(x+75,105,16,"#FFE066")+Rc(x-8,160,116,30,"#2E9CC4")+P(`M${x-8} 185q58-12 116 0v32h-116z`,"#F4D58D")+L(`M${x+10} 168q10-7 20 0t20 0`,"#fff",2),
d:()=>N(2,i=>{const x=215+i*140;return[x-27,x+101].map(a=>Rc(a,85,24,125,"#2E9C8A",3)+N(7,j=>L(`M${a+4} ${98+j*15}h16`,"#BFE5DC",2))).join("")})+P("M300 280l90 0 80 160h-130z","#FFF3B0",'opacity=".35"')+L("M0 18q340 55 680 0","#6E9A55",3)+N(12,i=>El(25+i*57,30+22*Math.sin(Math.PI*(25+i*57)/680),9,12,i%3?"#FFD93D":"#9ACD32"))+L("M575 345v-145","#9B7653",5)+P("M505 215q70-75 140 0z","#FF8C61")+P("M548 215q27-70 54 0z","#FFFCF4")+L("M655 295q8-60-5-105","#A0723E",9)+[[-42,0],[-30,-28],[0,-38],[30,-22],[34,8]].map(p=>L(`M650 190q${p[0]/2} ${p[1]-12} ${p[0]} ${p[1]+8}`,"#2F8F5B",10)).join("")},
"Otoño":{w:"#E9BE7C",a:"#DDAA64",f:"#7A4A2A",sky:"#F6A55E",rug:"#A9502A",tint:"#ff7a1a1f",sweet:["#C96A1E","#8A4B2A","#F9E7A5"],
out:x=>N(5,i=>Rc(x+10+i*20,155,5,50,"#6B3F22")+C(x+12+i*20,150+i%2*14,19,["#C0562B","#E0952F","#8E3B22"][i%3]))+Rc(x-8,192,116,25,"#A65A2E"),
d:()=>C(340,60,23,"none",'stroke="#8A4B2A" stroke-width="10"')+N(12,i=>El(340+25*Math.cos(i/1.91),60+25*Math.sin(i/1.91),9,5,["#C0562B","#E0952F"][i%2]))+Rc(582,295,80,42,"#D8A84E",8)+pump(608,280,19)+pump(645,286,13)+pump(195,352,20)+pump(225,362,12)+N(26,i=>El(20+i*211%650,345+i*47%85,8,4,["#C0562B","#E0952F","#8E3B22"][i%3]))+[215,232,452].map((x,i)=>Rc(x,198+i%2*5,10,24-i%2*5,"#FFF5DC",2)+El(x+5,193+i%2*5,4,7,"#FFB02E",'class="luz"')).join("")}};
const sweets=(x,y,c,n=4)=>N(n,i=>El(x+i*32,y+8,13,4,"#fff")+P(`M${x-9+i*32} ${y+6}v-9q9-11 18 0v9z`,c[i%3])+C(x+i*32,y-8,3,"#C94F5C"));
const PAT={t1:'width="60" height="60">'+Rc(0,0,30,60,"#FFF5DC")+Rc(30,0,30,60,"#F9E7A5"),t2:'width="40" height="40">'+Rc(0,0,40,40,"#F6CAD5")+C(20,20,7,"#FFFCF4"),p1:'width="60" height="60">'+Rc(0,0,60,60,"#FFF5DC")+Rc(0,0,30,30,"#C9DDBB")+Rc(30,30,30,30,"#C9DDBB"),p2:'width="58" height="58">'+Rc(0,0,55,58,"#b88d62")+Rc(55,0,3,58,"#9B7653")};
function draw(n,p){const s=T[n];return `<svg viewBox="0 0 680 440">`+
(p.tapiz?`<pattern id="${p.tapiz}" patternUnits="userSpaceOnUse" ${PAT[p.tapiz]}</pattern>`:"")+(p.piso?`<pattern id="${p.piso}" patternUnits="userSpaceOnUse" ${PAT[p.piso]}</pattern>`:"")+
Rc(0,0,680,440,s.w)+N(17,i=>Rc(i*40,0,18,280,s.a))+(p.tapiz?Rc(0,0,680,280,`url(#${p.tapiz})`):"")+(n==="Otoño"?Rc(0,215,680,65,"#8A5A34")+N(23,i=>L(`M${i*30+8} 218v60`,"#6E4527",2)):"")+
[215,355].map(x=>Rc(x-6,80,112,143,"#FFFCF4",54)+`<clipPath id="c${n}${x}">${Rc(x,86,100,130,"#000",48)}</clipPath><g clip-path="url(#c${n}${x})">${Rc(x,86,100,130,s.sky)}<g class="out">${s.out(x)}</g></g>`+L(`M${x+50} 86v130M${x} 150h100`,"#FFFCF4",4)+Rc(x-12,216,124,10,"#9B7653",4)).join("")+
Rc(0,280,680,160,p.piso?`url(#${p.piso})`:s.f)+N(8,i=>L(`M0 ${292+i*21}h680`,"#00000022",1))+Rc(0,276,680,8,"#FFF5DC")+
N(2,k=>{const y=72+k*48;return Rc(14,y+30,165,8,"#8A5A3C",3)+N(5,i=>Rc(22+i*31,y+6,22,24,"#EAF6F4",6)+Rc(23+i*31,y+16,20,13,["#C98A4B","#F6CAD5","#FFF5DC","#8A4B2A","#F9E7A5"][(i+k)%5],4)+Rc(24+i*31,y+1,18,7,"#9B7653",2))})+
Rc(25,190,155,130,"#9B7653",12)+Rc(20,184,165,14,"#FFF5DC",5)+Rc(48,222,108,75,"#5B412B",10)+Rc(60,238,84,45,"#FFB95E",8,'class="luz"')+sweets(70,268,["#C98A4B","#B5743A","#D9A066"],3)+
L("M30 172h140","#5B412B",3)+[75,105,135].map(x=>L(`M${x} 172v12`,"#5B412B",2)+El(x,190,9,6,"#C9CDD2")).join("")+
C(152,45,22,"#FFFCF4",'stroke="#9B7653" stroke-width="5"')+L("M152 32v13l10 7","#5B412B")+
[[482,75],[530,100]].map(([x,y])=>Rc(x,y,40,48,"#9B7653",4)+Rc(x+5,y+5,30,38,"#FFF5DC")+flor(x+20,y+24,"#F6CAD5",6)).join("")+
Rc(572,135,78,160,"#8A5A3C",38)+Rc(586,152,50,55,"#CDEBFF",22)+C(584,225,5,"#F9E7A5")+
[195,485].map(x=>L(`M${x} 0v38`,"#5B412B",2)+C(x,58,30,"#FFE9A8",'opacity=".3"')+P(`M${x-22} 58q22-38 44 0z`,"#F9E7A5")+C(x,60,6,"#fff")).join("")+
El(340,385,185,48,s.rug)+El(340,385,165,40,"none",'stroke="#FFF5DC" stroke-width="3" stroke-dasharray="3 7"')+
El(350,318,155,14,"#0003")+Rc(210,232,270,86,"#9B7653",12)+Rc(200,218,290,20,"#FFF5DC",8)+Rc(225,246,145,62,"#E9F6F5",10)+L("M225 276h145","#9B7653")+sweets(249,262,s.sweet)+sweets(249,293,[...s.sweet].reverse())+[390,420,450].map(x=>Rc(x,250,18,56,"#B08A62",5)).join("")+
El(435,213,36,7,"#C9CDD2")+[415,435,455].map(x=>C(x,207,9,"#D9A066")+C(x,204,2,"#5B412B")).join("")+
El(560,410,66,12,"#0003")+Rc(555,355,10,52,"#8A5A3C")+El(560,352,62,19,"#FFFCF4")+sweets(544,343,s.sweet,2)+Rc(625,345,40,10,"#9B7653",4)+Rc(657,305,9,85,"#9B7653",4)+
s.d()+El(150,427,72,18,"#0003")+El(150,418,68,19,"#8A5A3C")+El(150,411,68,19,"#C69A6D")+El(150,406,52,14,s.sweet[0])+El(150,404,42,10,"#0000001f")+
Rc(30,162,26,22,"#C94F5C",3)+L("M36 166v14","#FFF5DC")+
Rc(212,196,40,23,"#C9DDBB",6)+C(223,208,6,"#5B412B")+L("M236 204h11M236 211h11M245 196l8-16","#5B412B",2)+
Rc(500,170,48,52,"#FFFCF4",5)+Rc(500,170,48,13,"#C94F5C",4)+N(9,i=>Rc(507+i%3*13,189+(i/3|0)*10,7,6,"#9B7653"))+
L("M500 385l18-55 18 55","#8A5A3C",5)+Rc(495,325,46,34,"#FFF5DC",4)+L("M505 350v-12h22v12M508 344h16","#9B7653")+`</svg>`}
// objetos: [vista, nombre, x, y, ancho, alto]
const HOT=[["kitchen","Cocina",40,192,130,74],["bakery","Mostrador",215,215,260,100],["decorate","Muebles",488,318,62,68],["collection","Libro",22,152,44,36],["settings","Radio",206,182,50,38],["events","Calendario",496,166,56,60],["pet","Cuidar",90,416,120,20]];
const pc=(v,t)=>(v/t*100)+"%", at=(x,y,w,h)=>`left:${pc(x,680)};top:${pc(y,440)};width:${pc(w,680)};height:${pc(h,440)}`;
const SPOT={mesa:[548,315],silla:[628,352],lampara:[340,110],planta:[470,398],cuadro:[545,55],vitrina:[275,190],temporada:[300,395]};
let key="",idc=0;
document.querySelector("#app").innerHTML=`<div id="scroll"><div id="scene"><div id="art"></div><div id="tint"></div><div id="decos"></div><div id="hots">${HOT.map(h=>`<button class="hot" data-a="go" data-v="${h[0]}" style="${at(...h.slice(2))}"><span>${h[1]}</span></button>`).join("")}</div><div id="heroBox"></div><div id="people"></div><div id="air"></div></div></div><section id="panel"></section>`;
room=()=>"";
const oldHero=hero;
V.home=()=>`<h1>${CONFIG.titulo}</h1><p>Toca los objetos de tu pastelería.</p><div class="row">${B("go","▶ Jugar","play")}${B("go","⚙️ Ajustes","settings")}${B("go","📖 Colección","collection")}</div>`;
function paint(){
 const p={...G.placed};if(preview)p[D[preview][0]]=preview;
 const k=G.season+JSON.stringify(p);
 if(k!==key){const art=$("#art"),d=document.createElement("div");d.className="layer";d.innerHTML=draw(G.season,p);art.appendChild(d);while(art.children.length>2)art.firstChild.remove();
  if(art.children.length>1)setTimeout(()=>{while(art.children.length>1)art.firstChild.remove()},1300);
  $("#tint").style.background=T[G.season].tint;
  $("#air").innerHTML=N(18,i=>`<i style="left:${i*41%100}%;animation-delay:-${i*.9}s;animation-duration:${7+i%5}s">${S[G.season][0]}</i>`);
  $("#decos").innerHTML=Object.keys(SPOT).filter(c=>p[c]).map(c=>`<span style="left:${pc(SPOT[c][0],680)};top:${pc(SPOT[c][1],440)}">${D[p[c]][2]}</span>`).join("");key=k}
 const h=oldHero().replace('data-a="pet"','data-a="go" data-v="pet"');if($("#heroBox").dataset.h!==h){$("#heroBox").innerHTML=h;$("#heroBox").dataset.h=h}
}
function people(){const box=$("#people");clients.forEach(c=>c.id=c.id||++idc);
 [...box.children].forEach(e=>{if(!clients.some(c=>c.id==e.dataset.id))e.remove()});
 clients.forEach((c,i)=>{let e=box.querySelector(`[data-id="${c.id}"]`);if(!e){e=document.createElement("button");e.className="cli";e.dataset.a="go";e.dataset.v="bakery";e.dataset.id=c.id;const col=["#F6CAD5","#C9DDBB","#F9E7A5","#B9D8F0"][c.id%4];
  e.innerHTML=`<b></b><svg viewBox="0 0 60 90">${El(30,86,22,4,"#0003")+P("M10 86q0-48 20-48t20 48z",col,'stroke="#9B7653" stroke-width="2"')+C(30,27,19,"#F2C9A0")+P("M11 27q0-24 19-22t19 22q-19-4-38 0z","#6B452C")+C(23,29,2.5,"#3b2a1c")+C(37,29,2.5,"#3b2a1c")+L("M25 36q5 4 10 0","#8A4B2A",2)}</svg><meter max="100" low="30" optimum="80"></meter>`;box.appendChild(e)}
  e.style.left=pc(300+i*56,680);e.querySelector("meter").value=c.p;e.setAttribute("aria-label","Pedido de cliente")})}
render=()=>{
 $("#nav").innerHTML="";
 $("#hud").innerHTML=`<b>🪙 ${G.coins}</b><b>⭐ Nivel ${level()}</b><b>XP ${G.xp%100}/100</b><b>${G.season}</b>${B("daily","🎁 Premio diario","",G.day===new Date().toDateString())}`;
 paint();people();
 const panel=$("#panel");panel.hidden=view==="play";panel.innerHTML=view==="play"?"":B("go","✕ Cerrar","play",false,"x")+V[view]()};
let n=0;setInterval(()=>{if(view==="play"){n++;clients.forEach(c=>c.p-=.7);clients=clients.filter(c=>c.p>0);
 if(clients.length<3&&(!clients.length||n%12===0)){const a=available();clients.push({who:"🙂",r:a[n%a.length],p:100})}}people()},1000);
document.addEventListener("pointermove",e=>$("#scene").style.setProperty("--px",(e.clientX/innerWidth-.5)*-8+"px"));
render();
