// As coordenadas seguem a arte do interior, inclusive quando muda de módulo.
function life32(ctx,n,X,Y,t,on=true){
 if(quiet)return
 ctx.save();ctx.translate(X,Y);ctx.beginPath();ctx.rect(0,0,240,125);ctx.clip()
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const line=(x,y,u,v,c,w=1)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}
 const pulse=(x,y,r,c)=>{let a=ctx.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');box(x-r,y-r,r*2,r*2,a)}
 const turn=(x,y,r,q)=>{const img=scenes30[n>=24?1:0],w=img.width/4,h=img.height/6,sx=w*(n%4)+3,sy=h*Math.floor(n%24/4)+5
  ctx.save();ctx.translate(x,y);ctx.scale(1,1.16);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.clip();ctx.rotate(q)
  ctx.drawImage(img,sx,sy,w-6,h-10,-x,-y/1.16,240,126/1.16);ctx.restore()}
 if([0,23,36].includes(n))for(let i=0;i<8;i++){
  let f=(t*.15+i*.38)%1,x=(n===0?174:51)+27*Math.sin(i*43+f*4)
  box(x,44+f*69,2.7,1.5,n===36?'#acdd6399':'#ff9cc799')
 }
 if([21,23,30,45].includes(n))for(let i=0;i<44;i++){
  let y=(t*99+i*23)%125,x=(i*61+260-y*.14)%240
  line(x,y,x-1,y+6,'#b8cbff55',.7)
 }
 if(!on){ctx.restore();return}
 if(n===4)for(let x of [74,137,199])turn(x,81,22,t*(x===137?-1.8:2.2))
 if(n===12)turn(130,62,11,Math.sin(t*.85)*.78)
 if(n===24){
  for(let [angle,r,w] of [[t*.14,17,1.5],[Math.floor(t)*Math.PI/30,21,1]]){
   line(121,49,121+Math.sin(angle)*r,49-Math.cos(angle)*r*1.17,'#542521',w)
  }
 }
 if([3,15,26,41,42].includes(n)){
  const x=n===15?122:n===3?132:n===42?139:120
  pulse(x,95,34+6*Math.sin(t*7),'#ffa5356a')
  for(let i=0;i<13;i++){let f=(t*.72+i*.277)%1
   box(x+Math.sin(i*91+f)*f*43,107-68*f,1.4,2.4,'#ffe782cc')}
 }
 if(n===32){
  for(const x of [52,125])for(let i=0;i<9;i++){
   const y=j=>53+Math.sin(t*18+j*3.1+x)*Math.sin(j*Math.PI/9)*8
   line(x+i*8,y(i),x+i*8+8,y(i+1),'#a3ebffbd',1.25)
  }
 }
 if([5,33].includes(n))for(let i=0;i<34;i++){
  const x=15+i*71%210,y=36+i*27%67
  if(Math.sin(t*4+i*7)>0)box(x,y,2,1.2,'#7fffffcb')
 }
 if([18,30,45].includes(n)){
  const x=n===18?107:n===30?101:129,y=n===18?19:n===30?15:25
  pulse(x,y,5+4*Math.sin(t*4),'#a4fbffca')
 }
 if([10,35,43,46,22,19,25,28,44].includes(n)){
  const x=n===25?110:n===35?130:120
  pulse(x,60,30+9*Math.sin(t*2.3),[25,46].includes(n)?'#7dfff969':n===44||n===28?'#ffdf7966':'#ff79ce59')
  for(let i=0;i<8;i++){
   const b=t*1.2+i*1.7
   box(x+17*Math.sin(b),87-(i*9+t*17)%58,1.5,1.5,'#fffde195')
  }
 }
 if([2,7,9,16,17,20,27,31,34,39,47].includes(n)){
  const c=n===7||n===39?'#ff8065':'#fff193'
  for(let i=0;i<3;i++)pulse(48+72*i,23,6+3*Math.sin(i+t*3),c+'55')
 }
 if([8,6,1,13].includes(n)){
  let x=(t*42)%300-32
  line(x,35,x-13,91,'#baffff19',5)
 }
 ctx.restore()
}
function menuLife32(t){
 if(quiet)return
 g.save();g.globalCompositeOperation='screen'
 for(let i=0;i<24;i++){
  let f=(t*.95+i*.411)%1
  g.globalAlpha=.64*(1-f)
  g.beginPath();g.ellipse(404+i*157%532,441+i*11%36,2+f*10,.5+f*1.6,0,0,7)
  g.strokeStyle=i%3?'#80ddff':'#ff984a';g.lineWidth=.9;g.stroke()
 }
 for(let i=0;i<6;i++)rect(559+i*4,294-(i*3+Math.floor(t*3))%11,2,2,'#8fffe8')
 g.globalAlpha=.34+.33*Math.cos(t*3)
 rect(668,104,31,3,'#fff1c8')
 rect(797,454,19,1,'#ff7aaa')
 g.restore()
}
function preview32(n){
 const view=panel.querySelector('.vista')
 if(!view||quiet)return
 const layer=document.createElement('canvas')
 layer.width=480;layer.height=252
 const ctx=layer.getContext('2d')
 ctx.scale(2,2);view.append(layer)
 let last=-100
 function paint(ms){
  if(!view.isConnected||mode!=='modal')return
  if(ms-last>=50){
   last=ms;ctx.clearRect(0,0,240,126)
   const img=scenes30[1],w=img.width/4,h=img.height/6
   ctx.drawImage(img,n%4*w+3,Math.floor(n/4)*h+5,w-6,h-10,0,0,240,126)
   life32(ctx,n+24,0,0,ms/1000);water31(n+24,0,0,ms/1000,ctx)
  }
  requestAnimationFrame(paint)
 }
 requestAnimationFrame(paint)
}
