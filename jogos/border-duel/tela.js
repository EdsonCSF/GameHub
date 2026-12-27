// Tela cheia e rotação: o jogo fica sempre em pé, na mesma posição do aparelho.
// O duelo continua medindo 450 x 800. Em celulares compridos o palco ganha espaço extra: up acima do zero e low abaixo de 800.
// O que fica preso ao topo anda topShift, e o que fica preso à base anda lowShift.
let up=0,low=0,topShift=0,lowShift=0
const tela=(()=>{
 const cv=document.querySelector('canvas'),root=document.documentElement,ask=document.getElementById('cheia'),phone=()=>matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<=600
 const pen=cv.getContext('2d');let turn=0,want=false,back=0,fore=0
 // O navegador só trava a rotação dentro da tela cheia.
 const can=()=>!!(navigator.maxTouchPoints&&matchMedia('(pointer:coarse)').matches&&document.fullscreenEnabled),on=()=>!!document.fullscreenElement
 // Sem a trava, o palco gira ao contrário do aparelho: 0, 90, 180 ou 270.
 function layout(){
  turn=phone()?(360-(screen.orientation?.angle||0))%360:0
  root.style.setProperty('--giro',turn+'deg')
  const side=turn===90||turn===270,w=side?innerHeight:innerWidth,h=side?innerWidth:innerHeight
  const W=Math.min(w,h*.5625),tall=Math.min(1170,Math.max(800,Math.floor(450*h/W))),k=450/W,[a,b]=turn?[0,0]:edges(),extra=tall-800
  const top=Math.min(extra,a*k),bottom=Math.min(extra-top,b*k),half=(extra-top-bottom)/2
  up=Math.round(top+half);low=extra-up;topShift=-Math.round(half);lowShift=Math.round(half)
  // Each tank backs into its own end of the field: the rival up, the player down. The field and the belt stay put.
  back=half*.54;fore=half*1.1
  if(cv.height!==tall*2)cv.height=tall*2
  ready()
  cv.style.cssText='position:fixed;left:50%;top:50%;width:'+W+'px;height:'+W*tall/450+'px;transform:translate(-50%,-50%) rotate('+turn+'deg)'
 }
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
 // --- Field of play ---------------------------------------------------------------
 // The duel is simulated in 450 x 800, with the rival at 146, the belt at 390 and the player at 660.
 // On tall screens place() tells where each height really is. Everything drawn while the field is on goes through it,
 // so shots, beams and specials always start and end at the tanks, and nothing changes in the rules of the duel.
 const A=190,M=390,B=612
 const place=y=>y<=A?y-back:y<M?M-(M-y)*(M-A+back)/(M-A):y<B?M+(y-M)*(B-M+fore)/(B-M):y+fore
 const spot=v=>v<=A-back?v+back:v<M?M-(M-v)*(M-A)/(M-A+back):v<B+fore?M+(v-M)*(B-M)/(B-M+fore):v-fore
 const raw={},own=n=>raw[n]=pen[n].bind(pen);let base=null,slide=0,open_=false
 function field(v){base=v&&(back||fore)?pen.getTransform():null;slide=0}
 // Runs fn with plain drawing: for screen effects that are not part of the field.
 function flat(fn){const b=base;base=null;fn();base=b}
 // Local matrix, free of the camera, and how far a point has to move. Close to the origin of a group it moves with the group, in one piece.
 // The camera only moves and zooms, so plain numbers are enough here.
 const free=t=>{const k=base.a;return {a:t.a/k,b:t.b/k,c:t.c/k,d:t.d/k,e:(t.e-base.e)/k,f:(t.f-base.f)/k}},local=()=>free(pen.getTransform())
 function shift(m,y){
  const o=m.f,own_=place(y)-y;if(!m.e&&!o)return own_
  const d=Math.abs(y-o);if(d>=150)return own_
  const g_=place(o)-o;return d<=75?g_:g_+(own_-g_)*(d-75)/75
 }
 const Y=(m,x,y)=>m.b*x+m.d*y+m.f,X=(m,x,y)=>m.a*x+m.c*y+m.e
 const put=m=>{const k=base.a;pen.setTransform(m.a*k,m.b*k,m.c*k,m.d*k,m.e*k+base.e,m.f*k+base.f)}
 // Draws a box. Long ones are stretched from end to end; the others just move, without losing their shape.
 function box(x,y,w,h,run,wide){
  const was=pen.getTransform(),m=free(was),cx=x+w/2,cy=y+h/2,vx=Math.abs(m.b*w),vy=Math.abs(m.d*h),flatTo=m.b===0&&m.c===0
  const long=flatTo&&wide?vy>150&&!(Math.abs(m.a*w)/vy>.8&&Math.abs(m.a*w)/vy<1.25):Math.max(vx,vy)>150&&(vy>=vx?Math.abs(h*Math.hypot(m.c,m.d))>1.55*Math.abs(w*Math.hypot(m.a,m.b)):Math.abs(w*Math.hypot(m.a,m.b))>1.55*Math.abs(h*Math.hypot(m.c,m.d)))
  if(!long){const s=shift(m,Y(m,cx,cy));m.f+=s;put(m)}
  else{
   const up_=vy>=vx,p=up_?[cx,y]:[x,cy],q=up_?[cx,y+h]:[x+w,cy],px=X(m,...p),py=Y(m,...p),qx=X(m,...q),qy=Y(m,...q),a=py+shift(m,py),b=qy+shift(m,qy),n=up_?h:w,ux=(qx-px)/n,uy=(b-a)/n
   if(up_){m.c=ux;m.d=uy;m.e=px-m.a*cx-m.c*y;m.f=a-m.b*cx-m.d*y}else{m.a=ux;m.b=uy;m.e=px-m.a*x-m.c*cy;m.f=a-m.b*x-m.d*cy}
   put(m)
  }
  run();pen.setTransform(was)
 }
 const patch=(n,fn)=>{own(n);const r=raw[n];pen[n]=(...a)=>base?fn(r,a):r(...a)}
 patch('fillRect',(r,a)=>box(...a,()=>r(...a),true))
 patch('strokeRect',(r,a)=>box(...a,()=>r(...a),true))
 patch('drawImage',(r,a)=>{const l=a.length,[x,y,w,h]=l===9?a.slice(5):l===5?a.slice(1):[a[1],a[2],a[0].width,a[0].height];box(x,y,w,h,()=>r(...a),false)})
 for(const n of ['fillText','strokeText'])patch(n,(r,a)=>{const was=pen.getTransform(),m=free(was);m.f+=shift(m,Y(m,a[1],a[2]));put(m);r(...a);pen.setTransform(was)})
 // Paths are placed point by point. slide keeps gradients of the fill on the shape.
 const note=s=>{if(!open_){slide=s;open_=true}}
 const bent=(m,x,y)=>{const v=Y(m,x,y),s=shift(m,v);note(s);if(!s)return [x,y];const k=m.a*m.d-m.b*m.c||1e-9;return [x-m.c*s/k,y+m.a*s/k]}
 for(const n of ['moveTo','lineTo','quadraticCurveTo','bezierCurveTo'])patch(n,(r,a)=>{const m=local(),o=[];for(let i=0;i<a.length;i+=2)o.push(...bent(m,a[i],a[i+1]));r(...o)})
 for(const n of ['arc','ellipse'])patch(n,(r,a)=>{const m=local(),[x,y]=bent(m,a[0],a[1]);r(x,y,...a.slice(2))})
 for(const n of ['rect','roundRect'])patch(n,(r,a)=>{const m=local();if(!open_)note(shift(m,Y(m,a[0]+a[2]/2,a[1]+a[3]/2)));box(a[0],a[1],a[2],a[3],()=>r(...a),true)})
 own('beginPath');pen.beginPath=()=>{open_=false;slide=0;raw.beginPath()}
 for(const n of ['fill','stroke'])patch(n,(r,a)=>{if(!slide)return r(...a);const was=pen.getTransform(),m=free(was);m.f+=slide;put(m);r(...a);pen.setTransform(was)})
 // Desloca os próximos desenhos e, junto, os botões que eles criarem.
 let moved=0,mark=0
 function at(dy=0){
  if(moved)for(let i=mark;i<buttons.length;i++)buttons[i].y+=moved
  mark=buttons.length;pen.translate(0,dy-moved);moved=dy
 }
 const fresh=()=>{moved=mark=0;base=null;ready()}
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
 return {can,on,set,point,at,fresh,ready,field,flat,place,spot,bend:y=>base?place(y):y,want:()=>want}
})()
