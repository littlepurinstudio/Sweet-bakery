// id:[nombre,"",ingredientes,cocción,precio,nivel,costo,temporada]
const NEW={
tronco:["Tronco navideño","","Harina,Huevo,Cacao,Azúcar","Hornear",50,1,0,"Navidad"],menta:["Cupcake de menta","","Harina,Huevo,Menta,Azúcar","Hornear",40,1,0,"Navidad"],malva:["Chocolate con malvaviscos","","Cacao,Leche,Malvavisco","Calentar",35,1,0,"Navidad"],
floral:["Cupcake floral","","Harina,Huevo,Vainilla,Azúcar","Hornear",40,1,0,"Primavera"],rosas:["Dona de rosas","","Harina,Leche,Rosa,Azúcar","Freír",45,1,0,"Primavera"],lavanda:["Limonada de lavanda","","Limón,Agua,Lavanda","Enfriar",30,1,0,"Primavera"],
tropical:["Limonada tropical","","Limón,Agua,Mango","Enfriar",30,1,0,"Verano"],paleta:["Paleta de mango","","Mango,Agua,Azúcar","Enfriar",35,1,0,"Verano"],tlimon:["Tarta de limón","","Harina,Mantequilla,Limón,Huevo","Hornear",45,1,0,"Verano"],
rollo:["Rollo de canela","","Harina,Mantequilla,Canela,Azúcar","Hornear",40,1,0,"Otoño"],manzana:["Manzana acaramelada","","Manzana,Azúcar,Caramelo","Calentar",35,1,0,"Otoño"],latte:["Latte de calabaza","","Café,Leche,Calabaza,Canela","Calentar",40,1,0,"Otoño"]};
Object.assign(R,NEW);
// forma, color base, color cubierta
const LOOK={galletas:["cookie","#D9A066","#6B452C"],cafe:["drink","#8A5A3C","#F9E7A5"],limonada:["drink","#FFE066","#9ACD32"],cupcakes:["cup","#C98A4B","#F6CAD5"],donas:["donut","#D9A066","#F6A5BE"],pudin:["pud","#F9E7A5","#B5743A"],chocolate:["drink","#6B3F22","#FFF5DC"],pastel:["cake","#F9E7A5","#F6CAD5"],
jengibre:["cookie","#B5743A","#FFFCF4"],tronco:["roll","#6B3F22","#2F6B4A"],menta:["cup","#8A4B2A","#BFE8D0"],malva:["drink","#6B3F22","#FFFCF4"],fresas:["pie","#D9A066","#E8556D"],floral:["cup","#F9E7A5","#B9A0E0"],rosas:["donut","#E7B77D","#E8799A"],lavanda:["drink","#D9C8F2","#B9A0E0"],
helado:["cup","#E2BD84","#FF8C91"],tropical:["drink","#FFB02E","#2F8F5B"],paleta:["pop","#FFB02E","#FFD93D"],tlimon:["pie","#D9A066","#FFE066"],calabaza:["pie","#C98A4B","#E88A2D"],rollo:["roll","#C98A4B","#FFF5DC"],manzana:["apple","#C0392B","#C9772F"],latte:["drink","#D8904A","#FFF5DC"]};
const TOPS={Navidad:["#C94F5C","#2F6B4A","#FFFCF4"],Primavera:["#E8799A","#B9A0E0","#9CC97F"],Verano:["#FF8C61","#FFD93D","#2E9C8A"],"Otoño":["#C0562B","#E0952F","#6B3F22"],base:["#C94F5C","#6B452C","#F9E7A5"]};
const TN={Navidad:["Baya","Acebo","Nieve"],Primavera:["Pétalo","Violeta","Hojita"],Verano:["Coral","Mango","Menta"],"Otoño":["Hoja","Ámbar","Chocolate"],base:["Fresa","Chispa","Vainilla"]};
const SV=(b,v="0 0 60 60",c="art")=>`<svg class="${c}" viewBox="${v}">${b}</svg>`;
function shape(k){const[f,a,b]=LOOK[k],st='stroke="#5B412B" stroke-width="1.5"';return{
cookie:C(30,32,22,a,st)+N(6,i=>C(20+i*13%23,23+i*17%20,3,b)),
cup:P("M15 32h30l-5 22H20z",a,st)+P("M12 34q0-12 10-12q0-12 12-10q12 0 9 11q9 2 5 11z",b,st)+C(31,10,4,"#C94F5C"),
donut:C(30,32,23,a,st)+C(30,29,19,b)+C(30,31,7,"#FFF5DC",st),
pud:P("M18 18h24l8 30H10z",a,st)+P("M18 18h24l3 11q-6 5-9-1q-6 8-10 0q-5 6-11 0z",b)+El(30,49,27,5,"#FFFCF4",st),
cake:Rc(10,28,40,24,a,4,st)+P("M10 28h40v7q-5 9-10 0q-5 9-10 0q-5 9-10 0q-5 9-10 0z",b)+Rc(28,14,4,14,"#FFFCF4")+El(30,11,3,5,"#FFB02E"),
drink:P("M14 18h30l-4 36H18z","#EAF6F4",st)+P("M17 26h24l-3 25H20z",a)+L("M35 30l9-24","#C94F5C",3)+C(23,22,6,b)+C(33,24,5,b),
pop:Rc(19,8,23,36,a,11,st)+Rc(27,44,7,13,"#C69A6D",2)+L("M26 16v18",b,4),
pie:P("M7 34h46l-7 18H14z",a,st)+El(30,34,23,9,b,st)+N(5,i=>C(16+i*7,32+i%2*4,3,"#FFFCF4")),
roll:El(30,36,24,17,a,st)+L("M30 36q6-3 3-8q-9-5-13 5q-1 12 14 11q15-3 13-15",b,4),
apple:Rc(28,5,4,20,"#C69A6D",2)+C(23,36,15,a,st)+C(37,36,15,a)+P("M10 34q20 14 40 0q2 20-20 19q-20 0-20-19z",b)}[f]}
const mini=k=>SV(shape(k));
Object.keys(LOOK).forEach(k=>R[k][1]=mini(k));
const ICOL={Harina:"#FFF5DC",Azúcar:"#FFFFFF",Mantequilla:"#F9E7A5",Huevo:"#F2C9A0",Leche:"#F4F8FF",Agua:"#BFE6FF",Café:"#6B3F22",Cacao:"#7A4A2A",Caramelo:"#C9772F",Limón:"#FFE066",Canela:"#A65A2E",Calabaza:"#E88A2D",Manzana:"#C0392B",Mango:"#FFB02E",Menta:"#7FCDA0",Rosa:"#E8799A",Lavanda:"#B9A0E0",Vainilla:"#EBD9A8",Malvavisco:"#FFE4EC",Jengibre:"#D9A066",Miel:"#E9A820",Fresa:"#E8556D",Fruta:"#FF8C61",Sal:"#DDE3E8"};
const jar=x=>SV(Rc(10,14,40,42,"#EAF6F4",10,'stroke="#9B7653" stroke-width="2"')+Rc(14,28,32,24,ICOL[x]||"#ddd",7)+Rc(15,6,30,10,"#9B7653",3));
function bowl(c,spoon){const ing=R[c.k][2].split(","),n=c.s?ing.length:c.i;
 const fill=c.s===1&&c.i>3?LOOK[c.k][1]:null;
 return SV(El(100,120,78,9,"#0002")+P("M20 55q5 68 80 68t80-68z","#F6CAD5",'stroke="#9B7653" stroke-width="3"')+El(100,55,80,19,"#FFFCF4",'stroke="#9B7653" stroke-width="3"')+ing.slice(0,n).map((x,i)=>El(fill?100:65+i*23,56+(fill?0:i%2*5),fill?66:18,fill?13:8,fill||ICOL[x],`class="drop" stroke="#9B765366"`)).join("")+(spoon?`<g transform="rotate(${Math.sin(c.i*.8)*35} 100 60)">${L("M100 62l22-55","#9B7653",9)+El(97,66,13,8,"#C69A6D")}</g>`:""),"0 0 200 135","stage")}
const oven=c=>{const cold=R[c.k][3]==="Enfriar";return SV(Rc(20,8,160,120,cold?"#BFE5DC":"#9B7653",16)+Rc(38,38,124,76,cold?"#E9F8FF":"#5B412B",10)+Rc(48,46,104,60,cold?"#CDEBFF":"#FFB95E",8,'class="luz"')+`<g transform="translate(70 48)">${shape(c.k)}</g>`+N(3,i=>C(58+i*24,23,7,"#FFF5DC"))+N(3,i=>L(`M${70+i*30} 36q-8-9 0-17t0-17`,"#fff",3).replace("<path",`<path class="steam" style="animation-delay:${i*.3}s"`)),"0 0 200 135","stage")};
let tool=0,at0=null;
V.kitchen=()=>{
 if(!cook)return `<h2>Recetas de ${G.season} y de la casa</h2><div class="grid">${available().sort((a,b)=>!!R[b][7]-!!R[a][7]).map(k=>`<button class="rec" data-a="cook" data-v="${k}">${mini(k)}<br>${R[k][0]}<br><small>${R[k][7]?"De temporada":"De la casa"}</small></button>`).join("")}</div>`;
 const c=cook,r=R[c.k],ing=r[2].split(","),t=r[7]||"base";let h;
 if(c.s===0){const all=[...new Set([...ing,"Sal","Huevo","Leche","Canela"])].sort();h=`<p>Agrega en orden: ${ing.join(", ")}</p>${bowl(c)}<div class="shelf">${all.map(x=>`<button data-a="add" data-v="${x}">${jar(x)}<small>${x}</small></button>`).join("")}</div>`}
 else if(c.s===1)h=`<p>Bate en círculos sobre el recipiente, o tócalo varias veces</p><button class="bowl" data-a="mix" aria-label="Mezclar">${bowl(c,1)}</button><progress max="8" value="${c.i}"></progress>`;
 else if(c.s===2)h=`<p>${r[3]}: detén el indicador en la zona verde</p>${oven(c)}<div class="bar"><b></b><i id="cursor"></i></div>${B("bake","Sacar ahora")}`;
 else{c.tops=c.tops||[];h=`<p>Elige un adorno y toca el postre (mínimo 3)</p><button class="bowl" data-a="put" aria-label="Poner adorno">${SV(El(30,54,28,5,"#FFFCF4")+shape(c.k)+c.tops.map(p=>(p[2]===2?flor(p[0],p[1],TOPS[t][2],2):p[2]?El(p[0],p[1],4,2.2,TOPS[t][1]):C(p[0],p[1],2.6,TOPS[t][0]))).join(""),"0 0 60 60","stage")}</button><div class="row">${TN[t].map((n,i)=>B("tool",n,i,false,tool===i?"on":"")).join("")}</div>${B("deco","Servir en la bandeja","",c.tops.length<3)}`}
 return `<h2>${r[0]}</h2><p class="steps">${["Ingredientes","Mezcla",r[3],"Adorno"].map((s,i)=>`<span class="${i===c.s?"now":""}">${s}</span>`).join("")}</p>${h}<p>${B("cancel","Cancelar")}</p>`};
A.tool=v=>tool=+v;
A.put=()=>{if(cook.tops.length<9){const p=at0||[18+Math.random()*24,20+Math.random()*24];cook.tops.push([...p,tool]);sfx(600+cook.tops.length*40)}};
document.addEventListener("click",e=>{const s=e.target.closest('[data-a="put"]')?.querySelector("svg");at0=null;if(s&&e.clientX){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());at0=[p.x,p.y]}},true);
let drag=0,last=null;
document.addEventListener("pointermove",e=>{if(!e.buttons||!cook||cook.s!==1||!e.target.closest(".bowl")){last=null;return}if(last)drag+=Math.hypot(e.clientX-last[0],e.clientY-last[1]);last=[e.clientX,e.clientY];if(drag>90){drag=0;A.mix();render()}});
// vitrina con los postres de la temporada
const draw0=draw;draw=(n,p)=>{const ks=Object.keys(R).filter(k=>R[k][7]===n);return draw0(n,p).replace(/<\/svg>$/,Rc(225,246,145,62,"#EAF6F4",10)+L("M225 277h145","#9B7653")+N(8,i=>`<svg x="${232+i%4*34}" y="${247+(i>3)*31}" width="30" height="30" viewBox="0 0 60 60">${shape(ks[(i+(i>3))%ks.length])}</svg>`)+"</svg>")};
const people0=people;people=()=>{people0();clients.forEach(c=>{const b=$(`#people [data-id="${c.id}"] b`);if(b&&b.dataset.k!==c.r+c.id){b.innerHTML=mini(c.r);b.dataset.k=c.r+c.id}else if(b&&!b.firstElementChild)b.innerHTML=mini(c.r)})};
const render0=render;render=()=>{render0();$("#panel").classList.toggle("kit",view==="kitchen")};
key="";render();
