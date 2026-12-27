// Border Shooter Duel 0.10.0
const wreck=(()=>{
 const colors=['#ffae38','#40eeff','#ff5721','#c886ff','#ff8135','#52bbff','#f3c7ff','#a8f6ff','#adff42','#ffdd74','#ff6861','#ffbe6c']
 const tau=Math.PI*2,clamp=n=>Math.min(1,Math.max(0,n)),seed=i=>(Math.sin(i*348.72)*15831%1+1)%1
 let blasts=[],marks=[],end=null,kill=0,loss=0,now=0,last=-1,clip,loading
 function prime(){
  if(audio&&!loading)loading=fetch('blast.mp3'+mix.ver).then(r=>r.arrayBuffer()).then(a=>audio.decodeAudioData(a)).then(b=>clip=b).catch(()=>loading=null)
 }
 function boom(k,big,chief=false){
  if(!audio||mute||!clip||!big&&now-last<.14)return
  last=now
  const src=audio.createBufferSource(),vol=audio.createGain()
  src.buffer=clip;src.playbackRate.value=[1,1.25,.93,1.16,.91,1.38,1.13,1.41,.84,1.19,.87,1.07][k]*(chief?.69:big?.86:1.65)
  src.connect(vol).connect(mix.out())
  vol.gain.value=chief?1.25:big?1.1:.8;mix.dip(big?chief?2:1:0)
  if(!big)vol.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.37)
  src.start(0,.005)
 }
 function kind(s){return s.freeze?7:s.flame?2:s.corrosive?8:s.track?4:s.heavy?10:s.orbit||s.bounce?6:(s.source??(s.seek?4:s.kind??0))%12}
 function reset(){blasts=[];marks=[];end=null;kill=loss=now=0;last=-1;prime()}
 function blast(u,v,k,r,delay=0,big=false){
  const b={u,v,k,r,t:now+delay,big,delaySound:delay>0}
  blasts.push(b);if(blasts.length>24)blasts.shift()
  marks.push(b);if(marks.length>40)marks.shift()
  if(!delay)boom(k,big,big&&r>110)
 }
 function impact(s){
  let k=kind(s)
  if([0,4,10].includes(k)||s.bomb)blast(s.x,s.y,k,k===4?44:32)
 }
 function finish(result){
  const lost=result==='lost',chief=!lost&&boss,u=lost?x:bx,v=lost?660:146,k=lost?loss:kill
  end={result,chief,u,v,k,t:0,d:chief?2.65:1.95}
  state='cinema';buttons=[];drag=null;shake=0
  blast(u,v,k,chief?138:93,0,true)
  if(chief||k===4||k===9||k===1)for(let i=0;i<(chief?6:2);i++){
   let a=i*2.4+.4
   blast(u+Math.cos(a)*(chief?58:32),v+Math.sin(a)*(chief?46:24),k,chief?65:38,.1+i*.112)
  }
 }
 function tick(dt){
  if(state!=='play'&&state!=='cinema')return
  if(state==='cinema')dt*=.54
  now+=dt
  for(let b of blasts)if(b.t>now-dt&&b.t<=now&&b.t>0&&b.delaySound)boom(b.k,false)
  blasts=blasts.filter(b=>now-b.t<(b.big?2.8:.85))
  if(state==='cinema'){
   end.t+=dt
   if(end.t>=end.d){state=end.result;mix.play(state==='won'?'win':'lose');if(state==='won'&&lastLevelUps)setTimeout(()=>mix.play('level'),1300)}
  }
 }
 function camera(){
  let {u,v,t,d,chief}=end,p=1-(1-clamp(t/.38))**3,z=1+p*(chief?.67:.93),j=(chief?9:5)*clamp(1-t/.52)*p
  v=tela.place(v)
  let offset=(n,size,a=0,b=0)=>Math.max((size+b)*(1-z),Math.min(a*(z-1),(size/2-n*z)*p))
  g.translate(offset(u,450)+Math.sin(t*134)*j,offset(v,800,up,low)+Math.cos(t*93)*j);g.scale(z,z)
 }
 function glow(u,v,r,c,f){
  if(r<=0||f<=0)return
  let a=g.createRadialGradient(u,v,0,u,v,r)
  a.addColorStop(0,c);a.addColorStop(1,c+'00')
  g.globalAlpha=clamp(f);g.fillStyle=a;g.fillRect(u-r,v-r,2*r,2*r)
 }
 function floor(){
  if(!['play','paused','cinema','lost','won'].includes(state))return
  g.save()
  for(let {u,v,t,r,k} of marks){
   if(now<t)continue
   g.save();g.translate(u,v);g.scale(1,.78)
   glow(0,0,r*.85,'#0b080b',1)
   g.globalAlpha=.68;g.fillStyle='#140f16';g.beginPath()
   for(let i=0;i<32;i++){let a=tau*i/32,l=r*(.22+.32*seed(i+u));g.lineTo(Math.cos(a)*l,Math.sin(a)*l)}
   g.fill()
   for(let i=0;i<10;i++){g.rotate(2.4);g.globalAlpha=.22+.6*clamp(1-(now-t)/2);g.fillStyle=colors[k];g.fillRect(r*(.19+.19*seed(i)),0,r*.09,1.4)}
   g.restore()
  }
  const a=arenaIndex(),c=['#ffd98f','#ff823d','#d6faff','#ffbc62','#5ffaff','#b9c4ff','#a8b8c8','#ffc04a','#6fe6ff','#ffe2a0','#ff86d2','#8ad0ff','#eef2f8','#ffc94a','#ffd76a','#ffc873','#ffb347','#5fe0d0'][a]
  // Animate the margins, keeping enemy fire and warnings legible.
  g.save()
  g.globalCompositeOperation='lighter'
  for(const side of [-1,1]){
   g.save();g.translate(side<0?0:450,95);g.scale(-side,1)
   for(let i=0;i<6;i++){
    const k=i*1.047+side,q=(now*(.09+.012*(a%4))+i/6+1)%1
    const u=24+12*Math.sin(k+now),v=585*(1-q)
    g.globalAlpha=.22+.16*Math.sin(k+now*2)
    g.strokeStyle=c;g.fillStyle=c;g.lineWidth=1.6
    g.beginPath()
    switch(a){
     case 0:case 16: // moving hazard stripes
      g.moveTo(4,v);g.lineTo(21,v-13);g.lineTo(21,v-8);g.lineTo(4,v+5);g.fill();break
     case 1:case 13: // heat rising from vents
      g.moveTo(15,v);g.bezierCurveTo(u,v-25,5,v-41,22,v-67);g.stroke();break
     case 2:case 12: // ice and lunar dust
      g.save();g.translate(u,585-v);g.rotate(k+now*.8)
      for(let n=0;n<3;n++){g.rotate(1.047);g.fillRect(-5,-.8,10,1.6)}g.restore();break
     case 3:case 9: // pressure plumes and drifting desert sand
      g.ellipse(13,v,24*q+6,7+q*11,k*.1,0,6.29);g.stroke();break
     case 4:case 10:
      if((now+k+8)%3<.58)for(let n=0;n<10;n++)g.lineTo(16+11*Math.sin(n*7+now*17),i*94+n*9)
      g.stroke();break
     case 5:case 14:
      g.arc(12,49+i*95,12,now+k,now+k+4.6);g.stroke();g.fillRect(10+12*Math.cos(now+k),47+i*95+12*Math.sin(now+k),4,4);break
     case 6:case 11:
      g.moveTo(u,v);g.quadraticCurveTo(u-24,v+19,u+7,v+40);g.quadraticCurveTo(u+10,v+20,u,v);g.fill();break
     case 7:case 15:
      for(let j=0;j<6;j++)g.lineTo(18+14*Math.sin(j*1.047),49+i*94+14*Math.cos(j*1.047))
      g.closePath();g.stroke();break
     case 8:case 17:
      g.arc(u,v,3+7*q,0,6.29);g.stroke();g.fillRect(u-2,v-4,3,2);break
    }
   }
   g.restore()
  }
  g.restore()
  for(let i=0;i<38;i++){
   let u=(seed(i)*450+Math.sin(i+now)*13+450)%450,v=90+((seed(i+41)*620+now*(a===2?40:-30)+620000)%620+620)%620
   for(let b of blasts){let age=now-b.t;if(age<0||age>.7)continue
    let dx=u-b.u,dy=v-b.v,h=Math.hypot(dx,dy)||1,f=clamp(1-h/(b.r*2.4))*Math.sin(age*4.48)*.9
    u+=dx*f;v+=dy*f}
   g.globalAlpha=.34+.25*Math.sin(i+now*3);g.fillStyle=c
   if(a===3)glow((i%2?24:426)+(u-225)*.14,v,13+seed(i)*25,'#ceddee',.095)
   else if(a===4)glow(u,v,6,c,.6)
   else g.fillRect(u,v,a===2?2.5:1.6,a===1?6:2)
  }
  for(let side of [13,437]){
   let v=105+(now*99%570)
   glow(side,v,27,c,.57);g.globalAlpha=.9;g.fillStyle=c;g.fillRect(side-2,v-8,4,16)
   if(a===4){g.strokeStyle=c;g.globalAlpha=.55;g.beginPath();for(let i=0;i<9;i++)g.lineTo(side+10*Math.sin(i*14+now*30),v+i*5);g.stroke()}
  }
  g.restore()
 }
 function paint({u,v,k,r,t,big}){
  let age=now-t;if(age<0)return
  let p=age/(big?1.14:.56),c=colors[k]
  g.save();g.translate(u,v)
  for(let i=0;i<(big?13:5);i++){
   let a=i*2.4,h=r*seed(i+3)*.66*clamp(p*2)
   glow(Math.cos(a)*h,Math.sin(a)*h-r*p*.42,r*(.23+.32*clamp(p)),'#26212b',clamp(p*4)*clamp(1.5-p)*.83)
  }
  g.globalCompositeOperation='lighter'
  if(p<1){
   let q=1-p
   g.globalAlpha=q*q;g.strokeStyle=c;g.lineWidth=1+5*q
   g.beginPath();g.arc(0,0,r*(1-q**4),0,tau);g.stroke()
   if(k===3||k===10)glow(0,0,r,c,q),g.fillStyle=c,g.fillRect(-4,-r*1.6,8,r*3.2)
   for(let i=0;i<14;i++){
    let a=i*2.4,l=r*(.26+.46*seed(i+1))*clamp(p*3),y=Math.sin(a)*l-(k===2?p*r:0)
    glow(Math.cos(a)*l,y,r*(.14+seed(i)*.34)*q,c,q)
   }
   glow(0,0,r*.79,'#fff5ca',q**4)
   for(let i=0;i<(big?46:14);i++){
    g.save();g.rotate(k===9?i%3*tau/3+seed(i)*.36:i*2.4)
    let l=r*(.42+seed(i)*1.14)*(1-q**3)
    g.globalAlpha=q;g.fillStyle=c;g.strokeStyle=c;g.lineWidth=2
    if(k===5){g.beginPath();g.moveTo(0,0);for(let j=1;j<=5;j++)g.lineTo(l*j/5,Math.sin(j+i+age*50)*8);g.stroke()}
    else if(k===7)poly(c,l,0,l-17,-4,l-12,4)
    else if(k===8){g.beginPath();g.arc(l,0,2+seed(i)*5,0,tau);g.stroke()}
    else if(k===6){g.beginPath();g.arc(0,0,l,0,.35);g.stroke()}
    else g.fillRect(l,0,r*.17*q,1.8)
    g.restore()
   }
  }
  g.restore()
 }
 function debris(){
  let {u,v,t,chief,result}=end,r=chief?1.38:1
  for(let i=0;i<(chief?20:12);i++){
   let a=i*2.4+.5,p=t/(.62+seed(i+4)*.52),h=Math.max(0,4*p*(1-p))+Math.max(0,12*(p-1)*(1.3-p))
   let l=r*(48+seed(i)*67)*(1-(1-clamp(p/1.32))**2)
   let dx=l*Math.cos(a),dy=l*Math.sin(a)*.71
   let X=u+dx*(dx<0?clamp((u-14)/122):clamp((436-u)/122)),Y=v+dy*(dy<0?.65:1)
   g.save();g.translate(X,Y);glow(0,0,14*r,'#08080b',.8)
   g.globalAlpha=1;g.translate(0,-h*Math.min(Y-28,r*(32+seed(i)*40)));g.rotate(a+Math.min(p,1.31)*(i%2?-7:9));g.scale(r,r)
   if(i===0)part(guns,result==='lost'?gun():enemyGun,0,0,54,60,0,true)
   else if(i<=2){rect(-6,-22,12,44,'#151a22',3);for(let j=-19;j<22;j+=6)rect(-5,j,10,4,'#66707c',1)}
   else{poly('#252736',-10,-6,6,-9,11,3,-5,8);poly('#778196',-9,-5,5,-8,8,0,-4,4);rect(-7,-5,9,2,'#ffad53')}
   g.restore()
  }
 }
 function front(){
  if(state==='cinema')debris()
  for(let b of blasts)paint(b)
 }
 return {prime,reset,kind,finish,tick,camera,floor,front,impact,enemy:k=>kill=k,player:k=>loss=k}
})()
