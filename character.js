const POSES=["normal","feliz","comiendo","saludando","dormido","sorprendido","abrazando","cocinando","decorando","carinoso","celebrando","descansando"];
const src=p=>`assets/protagonista/${p}.png`;
POSES.forEach(p=>new Image().src=src(p));
$("#scene").insertBefore(Object.assign(document.createElement("button"),{id:"pet",innerHTML:`<span class="sway"><img alt="${CONFIG.nombre}" src="${src("normal")}" class="on"><img alt="" src="${src("normal")}"></span><em>z z z</em>`}),$("#people"));
$("#pet").setAttribute("aria-label","Protagonista");
let temp=null,until=0,shown="normal",idle=Date.now();
function sync(){
 const p=Date.now()<until?temp:asleep?"dormido":view==="kitchen"&&cook?(cook.s===3?"decorando":"cocinando"):Date.now()-idle>30000?"descansando":"normal";
 const el=$("#pet");el.classList.toggle("walking",pose==="caminando");
 if(p===shown)return;shown=p;el.dataset.pose=p;
 const [a,b]=el.querySelectorAll("img"),next=a.classList.contains("on")?b:a,old=next===a?b:a;
 next.src=src(p);next.className="on";old.className=""}
function mood(p,ms=2500){temp=p;until=Date.now()+ms;idle=Date.now();sync();setTimeout(sync,ms+30)}
const wrap=(k,f)=>{const o=A[k];A[k]=v=>f(o,v)};
wrap("pet",(o,v)=>{o(v);mood("carinoso")});
wrap("feed",(o,v)=>{if(G.coins>=5){o(v);mood("comiendo",3000)}});
wrap("play",(o,v)=>{if(G.energy>=15){o(v);mood("abrazando",3500)}});
wrap("sleep",(o,v)=>{o(v);until=0});
wrap("walk",(o,v)=>{o(v);until=0});
wrap("daily",(o,v)=>{const c=G.coins;o(v);if(G.coins>c)mood("celebrando",3500)});
function fly(from){const h=$("#hud").getBoundingClientRect();for(let i=0;i<6;i++){const s=document.createElement("span");s.className="coin";s.textContent="🪙";s.style.left=from.left+from.width/2+"px";s.style.top=from.top+"px";s.style.setProperty("--x",h.left+30-from.left+"px");s.style.setProperty("--y",h.top-from.top+"px");s.style.animationDelay=i*.08+"s";$("#fx").appendChild(s);setTimeout(()=>s.remove(),1600)}}
wrap("serve",(o,v)=>{const c=clients[v],served=G.served,lv=level();const e=c&&$(`#people [data-id="${c.id}"]`);o(v);
 if(G.served===served)return;mood(level()>lv?"celebrando":"feliz",level()>lv?4000:2500);
 if(e){const g=e.cloneNode(true);g.classList.add("bye");g.removeAttribute("data-a");$("#scene").appendChild(g);fly(e.getBoundingClientRect());setTimeout(()=>g.remove(),1700)}burst("💗")});
$("#pet").onclick=()=>{asleep=false;pose="normal";view="pet";render();mood("sorprendido",1400)};
["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{idle=Date.now();sync()}));
const people1=people;people=()=>{people1();clients.forEach(c=>$(`#people [data-id="${c.id}"]`)?.classList.toggle("apurado",c.p<30))};
const draw1=draw;draw=(n,p)=>draw1(n,p)
 .replace(/fill="#FFE9A8"/g,'class="luz" fill="#FFE9A8"')
 .replace(/stroke="#2F8F5B"/g,'class="hoja" stroke="#2F8F5B"')
 .replace(/fill="#86AE6B"/g,'class="hoja" fill="#86AE6B"')
 .replace(/<\/svg>$/,[80,106,132].map((x,i)=>`<path class="steam" style="animation-delay:${i*.4}s" d="M${x} 180q-9-10 0-20t0-20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join("")+"</svg>");
const render1=render;render=()=>{render1();sync()};
setInterval(sync,500);
key="";render();mood("saludando",3500);
