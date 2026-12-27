// Um único atlas. Os pés ficam na origem, mesmo durante as trocas de pose.
const cast31=new Image()
cast31.src='assets/personagens/elenco.png'
imgs.push(cast31)
const crew31=['eletricista','engenheira','programador','mecanica','vigia']
function sprite31(key,X,Y,frame=0,f=1,scale=1.5,ctx=g){
 const {w,h,ox,oy,clips}=atlas31,[a,b,n]=clips[key]
 ctx.save()
 ctx.translate(X,Y);ctx.scale(f*scale,scale);ctx.imageSmoothingEnabled=false
 ctx.drawImage(cast31,a+w*(Math.floor(Math.abs(frame))%n),b,w,h,-ox,-oy,w,h)
 ctx.restore()
}
function actor31(key,X,Y,frame,dir=1,size=1.5){
 g.save()
 if(key.startsWith('nico_')&&log.color)g.filter='hue-rotate('+[0,160,35,270][log.color]+'deg)'
 sprite31(key,X,Y,frame,dir,size)
 g.restore()
}
function stance31(dt,dx){
 const k=kit30
 k.stride=(k.stride||0)+(!j?Math.abs(dx):0)
 k.going=Math.abs(dx)>.001
 k.bend=Math.max(0,Math.min(1,(k.bend||0)+(crouch?1:-1)*dt*8))
}
function nico31(X,Y){
 const k=kit30,go=k.going&&(keys.l!==keys.r||time<k.dash)
 let state='idle',frame=time*5
 if(j>0){state='jump';frame=Math.min(11,Math.max(0,(320-v)*12/640))}
 else if(mode==='edit'&&!crouch){state='use';frame=performance.now()*.009}
 else if(time<landing){state='land';frame=Math.max(0,4.99-(landing-time)*5/.14)}
 else if(k.bend>0&&k.bend<1){state='down';frame=k.bend*4.99}
 else if(crouch){state=go?'low':'duck';frame=k.stride/3}
 else if(go){state='run';frame=k.stride/6}
 else if(time<k.useUntil||op()==='W'&&near30()){state='use';frame=time*10}
 actor31('nico_'+state,X,Y,frame,face)
}
function guard31(a,X,Y){
 const type=level>=9?'elite':'guarda',still=time<frozen,watch=a.listen>time&&Math.abs(a.x-a.target)<1,fast=a.heat>.5
 let state=still?'idle':watch?'listen':fast?'run':'walk'
 actor31(type+'_'+state,X,Y,still?0:watch?time*6:(a.walk||0)/(fast?6:3),a.dir)
}
function transit31(X,Y,d,run){
 actor31('nico_'+(run?'run':d==null?'idle':'walk'),X,Y,d==null?performance.now()*.005:d/(run?6:3))
}
function camera31(X,Y,center,active){
 if(active){
  g.beginPath();g.moveTo(X+120,Y+19);g.lineTo(X+center-42,Y+125);g.lineTo(X+center+42,Y+125)
  g.closePath();g.fillStyle='#ff174a69';g.fill()
 }
 sprite31(active?'camera':'cameraOff',X+120,Y+21,Math.round(7+(center-120)*7/74),1,1.14)
}
function drone31(X,Y,t,purple,active){
 const y=Y+(purple?75:46)+(active?1.5*Math.sin(t*5):0)
 if(active){
  // o facho mostra a área real; termina acima de Nico agachado
  const r=purple?30:23,b=Y+(purple?125:90),q=g.createLinearGradient(0,y,0,b);q.addColorStop(0,purple?'#c35aff88':'#ff465ac0');q.addColorStop(1,purple?'#c35aff30':'#ff465a55')
  g.beginPath();g.moveTo(X-7,y-1);g.lineTo(X+7,y-1);g.lineTo(X+r,b);g.lineTo(X-r,b);g.closePath();g.fillStyle=q;g.fill()
  if(!purple)rect(X-r,b-1.5,r*2,1.5,'#ff8a96')
 }
 sprite31(active?purple?'irisDrone':'drone':purple&&kit40.drones?'irisOff':'off',X,y,active?t*22:0,1,1.18)
}
// Mesmo material na conversa, na equipe da oficina e no resultado da fase.
function badge31(key){
 const [x,y,n]=atlas31.clips[key],w=atlas31.w,h=atlas31.h
 return '<i aria-hidden="true" class="pixel31" style="--ax:'+(-x/w)+'em;--ay:'+(-y/w)+'em;--end:'+(-x/w-n)+'em;--frames:'+n+';--ah:'+cast31.naturalHeight/w+'em"></i>'
}
