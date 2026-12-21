// M-23. O relógio da peça é independente do relógio de infiltração.
const clamp31=v=>Math.max(0,Math.min(1,v))
function smooth31(v){v=clamp31(v);return v*v*(3-2*v)}
function travel31(t){
 const v=clamp31((t-.15)/.63),a=.28
 if(v<a)return v*v/(2*a*(1-a))
 if(v>1-a)return 1-(1-v)**2/(2*a*(1-a))
 return (v-a/2)/(1-a)
}
const railXY=i=>[i%4*240,48+136*(2-(i>>2))]
function railState(i,b,other,from=0){
 const [x,y]=railXY(i),[u,v]=railXY(b),heavy=cost30(board[i])>1
 const length=Math.hypot(x-u,y-v)
 const duration=(.67+.00066*length*(1-from)+(heavy?.36:0)+(other!=null?.17:0))/(1+.155*rank('motor'))
 return {i,b,t:0,from,other,x,y,dx:u-x,dy:v-y,length,heavy,duration}
}
function engage31(i,b,other,from=0){
 slide=railState(i,b,other,from)
 kit30.zoomIn=0
 motor31(slide)
}
function tickRail31(dt){
 const a=slide
 a.t+=dt/a.duration
 if(a.t>=.78&&!a.locked){a.locked=true;feedback(a.heavy?38:20)}
 if(a.t<1)return
 board[a.b]=board[a.i];board[a.i]=a.other??-1
 noise(board[a.b],120,2)
 slide=null;kit30.zoomIn=quiet?0:.23
}
// Amostras PCM mono. Lingueta metálica, redução de engrenagens, atrito, batentes e trava.
function railPCM31(seconds,heavy,span,rate=24000){
 const size=Math.ceil((seconds+.24)*rate),out=new Float32Array(size),tau=2*Math.PI
 let seed=7919,lo=0,mid=0,rotor=0,pitch=heavy?.76:1
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)/2147483648)
 function hit(start,gain,tone){
  let lp=0
  for(let i=Math.round(start*rate);i<size&&i<rate*(start+.42);i++){
   let t=i/rate-start,p=tau*t*tone
   let noise=random();lp+=(noise-lp)*.31
   let thump=Math.sin(p*(69+85*Math.exp(-35*t)))*Math.exp(-19*t)
   let ring=(.23*Math.sin(281*p)+.1*Math.sin(517*p)+.08*Math.sin(1187*p))*Math.exp(-15*t)
   out[i]+=gain*(thump+ring+1.55*lp*Math.exp(-47*t)+.42*(noise-lp)*Math.exp(-110*t))
  }
 }
 hit(.004,.31,1.63*pitch);hit(seconds*.105,.23,2.65*pitch)
 for(let i=0;i<size;i++){
  const t=i/rate,u=t/seconds,engage=smooth31((u-.08)/.17)*(1-smooth31((u-.67)/.12))
  const speed=clamp31(Math.min((u-.15)/.16,(.78-u)/.16))
  rotor+=tau*pitch*(37+60*speed)/rate
  const r=random()
  lo+=.065*(r-lo);mid+=.46*(r-mid)
  const gear=Math.sin(rotor)+.5*Math.sin(2.02*rotor)+.23*Math.sin(rotor*5)+.12*Math.sin(rotor*12)
  const scrape=lo*.6+(mid-lo)*(.14+.05*Math.sin(rotor/3))+.04*(r-mid)
  out[i]+=engage*(.089*gear+scrape+.052*Math.sin(tau*50*t))
 }
 for(let i=0;i<Math.min(11,Math.floor(span/56));i++)hit(seconds*(.25+i*.44/Math.floor(span/56)),.058,1.36*pitch)
 hit(seconds*.78,.61,.81*pitch);hit(seconds*.81,.24,1.08*pitch)
 hit(seconds*.915,.3,2.3*pitch)
 for(let i=0;i<size;i++)out[i]=.65*Math.tanh(out[i]*1.12)*clamp31((size-i)/500)
 return out
}
let motorSource31
function stopMotor31(){if(motorSource31){motorSource31.stop();motorSource31=null}}
function motor31(a){
 stopMotor31()
 if(!sound||!window.AudioContext)return
 try{
  audio??=new AudioContext()
  audio.resume()
  const rate=24000,pcm=railPCM31(a.duration,a.heavy,a.length*(1-a.from),rate)
  const buf=audio.createBuffer(1,pcm.length,rate)
  buf.getChannelData(0).set(pcm)
  const source=audio.createBufferSource()
  source.buffer=buf
  if(audio.createStereoPanner){
   const pan=audio.createStereoPanner()
   pan.pan.setValueAtTime((a.x+120-480)/900,audio.currentTime)
   pan.pan.linearRampToValueAtTime((a.x+a.dx+120-480)/900,audio.currentTime+a.duration)
   source.connect(pan).connect(audio.destination)
  }else source.connect(audio.destination)
  source.onended=()=>{if(motorSource31===source)motorSource31=null}
  source.start(0,a.t*a.duration);motorSource31=source
 }catch{motorSource31=null}
}
function railBed31(X,Y,vertical){
 g.save();g.translate(X,Y)
 rect(0,0,240,134,'#060b18')
 for(let x=4;x<240;x+=24)rect(x,1,2,131,'#10243d')
 for(let y=6;y<130;y+=26)rect(0,y,240,2,'#0e1d36')
 if(vertical){g.translate(240,0);g.rotate(Math.PI/2)}
 let w=vertical?134:240,h=vertical?240:134
 for(let j of [12,h-21]){
  rect(0,j-3,w,16,'#1b324a');rect(0,j,w,8,'#466889')
  rect(0,j+1,w,2,'#9cbbcd');rect(0,j+6,w,2,'#1a2a42')
  for(let k=2;k<w;k+=18){
   rect(k,j+4,6,6,'#081524');rect(k+1,j+5,4,2,'#78a0af')
   rect(k,j-2,7,1,cyan)
  }
 }
 for(let k=8;k<w-5;k+=18){rect(k,h/2-3,10,6,'#304766');rect(k,h/2-2,6,2,'#dda447')}
 g.restore()
}
function sparks31(a,X,Y,dx,dy,lock){
 const t=a.t,back=lock?1:-1,side=Math.abs(dx)>Math.abs(dy),count=lock?40:88
 // A origem de cada faísca é congelada no instante em que a roda passa pelo trilho.
 for(let i=0;i<count;i++){
  const born=lock?.78+(i%7)*.013:.14+.60*((i*31)%count)/count
  const age=(t-born)*a.duration,life=(lock?.21:.145)+.095*Math.abs(Math.sin(i*49))
  if(age<0||age>life)continue
  const f=age/life,q=lock?1:a.from+(1-a.from)*travel31(born)
  let u=X+dx*q+120,v=Y+dy*q+67
  const sign=i%2?1:-1,dir=Math.sign(side?dx:dy)
  if(side){u+=dir*back*(lock?106:115);v+=sign*53}
  else{u+=sign*104;v+=dir*back*(lock?46:62)}
  const angle=i*2.399,spd=58+(i*79%175)
  let vx=Math.cos(angle)*spd,vy=Math.sin(angle)*spd-57
  if(!lock){vx-=dx/a.length*135;vy-=dy/a.length*135}
  u+=vx*age;v+=vy*age+240*age*age
  g.globalAlpha=(1-f*f)*.96
  const color=i%5===0?'#75faff':i%3===0?'#ff8835':'#ffda76'
  g.strokeStyle=color;g.lineWidth=1.8
  g.beginPath();g.moveTo(u,v);g.lineTo(u-vx*.042,v-(vy+480*age)*.042);g.stroke()
  rect(u-1,v-1,2,2,'#fff9d0')
  if(i%3===0){g.globalAlpha*=.18;rect(u-3,v-3,6,6,color)}
 }
 g.globalAlpha=1
}
function railFrame31(X,Y,open,color){
 g.save();g.translate(X,Y)
 rect(1,1,238,132,'#0000',color)
 for(let x of [0,240])for(let y of [0,134]){
  g.save();g.translate(x,y);g.scale(x?-1:1,y?-1:1)
  const r=5*open
  rect(-r,-r,26,8,'#071021');rect(-r,-r,8,25,'#071021')
  rect(1-r,1-r,24,5,'#829bb3');rect(1-r,1-r,5,22,'#48647e')
  rect(2-r,2-r,14,2,color);rect(2-r,2-r,2,13,color)
  rect(18-r,2-r,4,3,'#25364c');rect(2-r,17-r,3,4,gold)
  g.restore()
 }
 g.restore()
}
function railDraw31(a,preview=false){
 const {i,b,t,x,y,dx,dy,other}=a
 const open=preview?1:smooth31(t/.15)*(1-smooth31((t-.80)/.15))
 const lift=quiet?0:open
 const progress=preview?a.from:a.from+(1-a.from)*travel31(t)
 const bounce=quiet||t<.78?0:Math.sin((t-.78)*Math.PI*11)*Math.exp(-18*(t-.78))*4
 const vertical=Math.abs(dy)>Math.abs(dx),color=t>.91?'#81ffbd':a.heavy?gold:cyan
 railBed31(x,y,vertical)
 railBed31(x+dx,y+dy,vertical)
 function move(index,X,Y,h,v,under){
  const q=progress+bounce/a.length
  let xx=X+h*q,yy=Y+v*q
  const z=1+lift*(under?-.13:.032)
  const offset=other!=null?Math.sin(progress*Math.PI)*(under?-1:1)*lift:0
  xx+=vertical?offset*38:0;yy+=vertical?0:offset*29
  g.save();g.translate(xx+120,yy+67);g.scale(z,z);g.translate(-120,-67)
  if(lift){g.shadowBlur=14;g.shadowColor='#000';rect(-2,3,244,136,'#04112b');g.shadowBlur=0}
  room(index,0,0)
  if(!preview&&!quiet&&t>.78&&t<.96){
   g.save();g.globalAlpha=.54*(1-(t-.78)/.18)
   const flash=g.createLinearGradient(0,0,vertical?0:240,vertical?134:0)
   flash.addColorStop(0,'#99faff');flash.addColorStop(.16,'#39ffff00');flash.addColorStop(.84,'#39ffff00');flash.addColorStop(1,'#99faff')
   rect(0,0,240,134,flash);g.restore()
  }
  if(under)rect(0,0,240,134,'#06133350')
  railFrame31(0,0,lift,under?gold:color)
  g.restore()
  if(!quiet&&!preview){sparks31(a,X,Y,h,v,false);sparks31(a,X,Y,h,v,true)}
 }
 if(other!=null)move(b,x+dx,y+dy,-dx,-dy,true)
 move(i,x,y,dx,dy,false)
}
