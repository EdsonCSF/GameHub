// Tela cheia e rotação: o jogo fica sempre em pé, na mesma posição do aparelho.
// O duelo continua medindo 450 x 800. Em celulares compridos o palco ganha espaço extra: up acima do zero e low abaixo de 800.
// O que fica preso ao topo anda topShift, e o que fica preso à base anda lowShift.
let up=0,low=0,topShift=0,lowShift=0
const tela=(()=>{
 const cv=document.querySelector('canvas'),root=document.documentElement,ask=document.getElementById('cheia'),phone=()=>matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<=600
 const pen=cv.getContext('2d');let turn=0,want=false
 const seats=[[0,0,0,0],[0,0,0,0]],tela_=()=>{try{return state}catch{return 'home'}}
 // O navegador só trava a rotação dentro da tela cheia.
 const can=()=>!!(navigator.maxTouchPoints&&matchMedia('(pointer:coarse)').matches&&document.fullscreenEnabled),on=()=>!!document.fullscreenElement
 // Sem a trava, o palco gira ao contrário do aparelho: 0, 90, 180 ou 270.
 function layout(){
  turn=phone()?(360-(screen.orientation?.angle||0))%360:0
  root.style.setProperty('--giro',turn+'deg')
  const side=turn===90||turn===270,w=side?innerHeight:innerWidth,h=side?innerWidth:innerHeight
  const W=Math.min(w,h*.5625),tall=Math.min(1170,Math.max(800,Math.floor(450*h/W))),k=450/W,[a,b]=turn?[0,0]:edges(),extra=tall-800
  const top=Math.min(extra,a*k),bottom=Math.min(extra-top,b*k),half=(extra-top-bottom)/2
  // In a duel the whole arena sits a little lower, closer to the player's thumbs. Menus stay centered.
  for(const k of [0,1]){const sink=k?Math.min(34,half*.4):0,u=Math.round(top+half+sink);seats[k]=[u,extra-u,-Math.round(half+sink),Math.round(half-sink)]}
  sit()
  if(cv.height!==tall*2)cv.height=tall*2
  ready()
  cv.style.cssText='position:fixed;left:50%;top:50%;width:'+W+'px;height:'+W*tall/450+'px;transform:translate(-50%,-50%) rotate('+turn+'deg)'
 }
 function sit(){[up,low,topShift,lowShift]=seats[/^(play|paused|lost)$/.test(tela_())?1:0]}
 const ready=()=>pen.setTransform(2,0,0,2,0,2*up)
 // Recorte da câmera e barra de gestos, em pixels da página. Dentro do Meleka Games quem sabe a medida é a página de fora.
 function edges(){
  try{
   const inside=window.top!==self;if(inside&&!on())return [0,0]
   const d=window.top.document,p=d.createElement('div');p.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)'
   d.body.append(p);const s=window.top.getComputedStyle(p),r=[parseFloat(s.paddingTop)||0,parseFloat(s.paddingBottom)||0];p.remove();return r
  }catch{return [0,0]}
 }
 // Fundos e recortes que iam de ponta a ponta acompanham a altura do palco.
 const reach=(y,h)=>{const b=y+h;if(!up&&!low||h<690||b<798||y>90)return [y,h];const a=y<=0?y-up:y+topShift;return [a,b+low-a]}
 for(const name of ['fillRect','rect','roundRect']){const draw=pen[name];pen[name]=function(x,y,w,h,...more){[y,h]=reach(y,h);return draw.call(this,x,y,w,h,...more)}}
 // Desloca os próximos desenhos e, junto, os botões que eles criarem.
 let moved=0,mark=0
 function at(dy=0){
  if(moved)for(let i=mark;i<buttons.length;i++)buttons[i].y+=moved
  mark=buttons.length;pen.translate(0,dy-moved);moved=dy
 }
 const fresh=()=>{moved=mark=0;sit();ready()}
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
 return {can,on,set,point,at,fresh,ready,want:()=>want}
})()
