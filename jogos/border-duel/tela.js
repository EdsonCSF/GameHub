// Tela cheia e rotação: o jogo fica sempre em pé, na mesma posição do aparelho.
const tela=(()=>{
 const cv=document.querySelector('canvas'),root=document.documentElement,ask=document.getElementById('cheia'),phone=()=>matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<=600
 let turn=0,want=false
 // O navegador só trava a rotação dentro da tela cheia.
 const can=()=>!!(navigator.maxTouchPoints&&matchMedia('(pointer:coarse)').matches&&document.fullscreenEnabled),on=()=>!!document.fullscreenElement
 // Sem a trava, o palco gira ao contrário do aparelho: 0, 90, 180 ou 270.
 function layout(){
  turn=phone()?(360-(screen.orientation?.angle||0))%360:0
  root.style.setProperty('--giro',turn+'deg')
  if(!turn){cv.style.cssText='';return}
  const side=turn!==180,w=side?innerHeight:innerWidth,h=side?innerWidth:innerHeight
  cv.style.cssText='position:fixed;left:50%;top:50%;width:'+Math.min(w,h*.5625)+'px;transform:translate(-50%,-50%) rotate('+turn+'deg)'
 }
 async function lock(){
  if(!navigator.maxTouchPoints||document.hidden)return
  try{await screen.orientation.lock('portrait-primary')}catch{}
 }
 async function full(){
  try{if(!on())await root.requestFullscreen({navigationUI:'hide'})}catch{}
  await lock();layout()
 }
 async function set(v){want=v;if(v)await full();else if(on())try{await document.exitFullscreen()}catch{}return on()}
 // Posição do toque dentro do palco, de 0 a 1, em qualquer giro.
 function point(e){
  const r=cv.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height
  return turn===90?[b,1-a]:turn===180?[1-a,1-b]:turn===270?[1-b,a]:[a,b]
 }
 function tell(t){
  ask.querySelector('b').textContent='Dá para ligar depois';ask.querySelector('p').textContent=t+' Toque em Ajustes e depois em Tela cheia.'
  const [no,yes]=ask.querySelectorAll('button');no.hidden=true;yes.textContent='ENTENDI';yes.onclick=()=>ask.close()
 }
 if(can()&&!on()){
  const [no,yes]=ask.querySelectorAll('button')
  yes.onclick=async()=>{if(await set(true))ask.close();else tell('O navegador não liberou a tela cheia agora.')}
  no.onclick=()=>tell('Sem tela cheia, a tela pode girar com o celular.')
  ask.showModal()
 }
 layout();addEventListener('resize',layout)
 screen.orientation?.addEventListener?.('change',()=>{layout();lock()})
 document.addEventListener('fullscreenchange',()=>{layout();lock()})
 addEventListener('pagehide',()=>{try{screen.orientation.unlock()}catch{}})
 // Se ela cair no meio do jogo (gesto de voltar, troca de aplicativo), o próximo toque religa.
 addEventListener('pointerup',e=>{if(want&&!on()&&!ask.contains(e.target))full()},true)
 return {can,on,set,point,want:()=>want}
})()
