let last=0
function loop(t){step(Math.min(.04,(t-last)/1000));last=t;gamepad();draw(t);requestAnimationFrame(loop)}
Promise.all(imgs.map(i=>i.decode())).then(()=>{
 sprites=imgs.slice(11,17)
 menu()
 requestAnimationFrame(loop)
}).catch(()=>{panel.textContent='Falha ao carregar. Extraia a pasta inteira antes de abrir o jogo.'})
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
