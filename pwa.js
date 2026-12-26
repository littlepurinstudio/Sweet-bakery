if ('serviceWorker' in navigator && location.protocol !== 'file:') { window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn)); }
const tip=document.createElement('div');tip.id='rotate-tip';tip.textContent='Gira el celular para jugar en horizontal';document.body.append(tip);
