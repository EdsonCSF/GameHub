// Border Shooter Duel 0.15 • perfect rebound, combo, hit feedback and battle particles.
const juice=(()=>{
 const windowTime=.17
 let combo=0,peak=0,last=-9,slow=0,rate=1,pops=[],sum=0,sumAt=0,edge=0,lagP=0,lagE=0,ring=0,at=-9,text=null,lesson=0,perfects=0,punch=0
 function reset(){combo=peak=sum=slow=edge=ring=perfects=punch=0;rate=1;last=at=-9;sumAt=0;pops=[];text=null;lagP=max;lagE=bmax;lesson=0}
 function pop(s,u,v,c,z=17){if(s==='CRÍTICO'&&pops.some(p=>p.s===s&&p.t<.6))return;pops.push({s,u,v,c,z,t:0});if(pops.length>16)pops.shift()}
 function slowmo(t,r){slow=t;rate=r}
 function banner(a,b='',c=gold,d=1.5){text={a,b,c,t:0,d}}
 const bonus=()=>1+Math.min(.4,.02*combo)
 function raised(){at=time;ring=.001;if(!mix.play('shield'))sound(190)}
 // Called for each projectile or beam returned. Pressing right before impact is a perfect.
 function returned(u,v){
  const perfect=time-at<=windowTime+(eq[2]===84?.05:0)
  combo+=perfect?2:1;peak=Math.max(peak,combo);record.combo=Math.max(record.combo||0,combo);last=time
  if(perfect){
   perfects++;record.perfects=(record.perfects||0)+1
   if(slow<=0)slowmo(.16,.22)
   punch=1;cd=Math.max(.6,cd-.8);const k=eq.indexOf(45)>=5?0:-1;if(!k)cooldowns[0]=cd
   pop('PERFEITO!',u,v-34,gold,24);mix.play('perfect',combo);mix.buzz(28)
   for(let i=0;i<16;i++){const a=i*Math.PI/8;fx.push({x:u,y:v,v:Math.cos(a)*330,w:Math.sin(a)*330,c:i%2?gold:white,t:.36})}
  }else{pop('REBOTE',u,v-30,ice,16);mix.play('reflect');mix.buzz(12)}
  if([5,10,15,20,30].includes(combo)||perfect&&combo===6)banner('COMBO x'+combo,'+'+Math.round((bonus()-1)*100)+'% de dano',gold,1)
  sound(900);atos.gain(perfect?16:8)
  return perfect?1.5*(eq[0]===64?1.25:1):1
 }
 function hit(d,big){
  if(d<=0)return
  if(big){pop(Math.round(d),bx+(Math.random()-.5)*50,206,gold,27);shake=Math.max(shake,5);return}
  sum+=d
 }
 function hurt(d){
  if(d>=1)pop('-'+Math.round(d),x+(x>225?-34:34),628,red,21)
  if(combo>=5)pop('COMBO PERDIDO',225,560,red,15)
  combo=eq[2]===82?Math.floor(combo/2):0;edge=1;mix.play('hurt');mix.buzz(55)
 }
 function tick(dt){
  if(time-sumAt>.36){if(sum>=1)pop(Math.round(sum),bx+(Math.random()-.5)*66,206,white,15);sum=0;sumAt=time}
  if(combo&&time-last>10)combo=0
 }
 // Real-time step. Returns the factor applied to game time.
 function flow(real){
  for(const p of pops)p.t+=real
  pops=pops.filter(p=>p.t<.85)
  if(text&&(text.t+=real)>text.d)text=null
  edge=Math.max(0,edge-real*2.2);punch=Math.max(0,punch-real*5)
  if(ring)ring=ring+real*3>1?0:ring+real*3
  const f=Math.min(1,real*3.2);lagP=hp>lagP?hp:lagP+(hp-lagP)*f;lagE=bh>lagE?bh:lagE+(bh-lagE)*f
  if(state!=='play')return 1
  if(slow>0){slow-=real;return rate}
  // First duel: slow the first dangerous shot until the player answers it.
  if(teaching()){lesson+=real;return lesson<6?.12:1}
  return 1
 }
 function teaching(){
  return stage===1&&record.blocks===0&&lesson<6&&cd<=0&&eq.includes(45)&&shots.some(s=>s.w>0&&!s.dead&&s.y<655&&(660-s.y)/s.w<.24&&Math.abs(s.x+s.v*(660-s.y)/s.w-x)<44)
 }
 // Projectile wakes are drawn as one tapered streak each.
 function trail(s){
  if(s.signal>0)return
  const h=Math.hypot(s.v,s.w)||1,l=Math.min(46,h*.05)*(s.reflected?1.7:1),a=-s.v/h,b=-s.w/h,z=s.reflected?7:s.heavy?8:4.5
  const c=s.reflected?gold:s.freeze?'#7edcff':s.corrosive?'#9dff4a':s.flame?'#ff7a2b':s.c||white
  const q=g.createLinearGradient(s.x,s.y,s.x+a*l,s.y+b*l);q.addColorStop(0,c+'b0');q.addColorStop(1,c+'00')
  g.fillStyle=q;g.beginPath();g.moveTo(s.x-b*z,s.y+a*z);g.lineTo(s.x+b*z,s.y-a*z);g.lineTo(s.x+a*l,s.y+b*l);g.fill()
 }
 function sparks(){
  g.save();g.globalCompositeOperation='lighter';g.lineCap='round'
  for(const a of fx){const k=Math.min(1,a.t*4);g.globalAlpha=k;g.strokeStyle=a.c;g.lineWidth=1+3*k;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x-a.v*.05*k,a.y-a.w*.05*k);g.stroke()}
  g.restore()
 }
 function shieldArt(){
  if(shield<=0)return
  const r=eq[2]===19?102:85,sharp=time-at<=windowTime,c=sharp?gold:ice
  g.save();g.translate(x,660)
  const q=g.createRadialGradient(0,0,r*.55,0,0,r);q.addColorStop(0,c+'00');q.addColorStop(1,c+(sharp?'88':'55'))
  g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill()
  g.strokeStyle=c;g.lineWidth=sharp?7:4;g.stroke()
  g.lineWidth=2;g.globalAlpha=.7;g.rotate(clock*2.4);g.setLineDash([r*.32,r*.2]);g.beginPath();g.arc(0,0,r-9,0,7);g.stroke()
  g.restore()
 }
 function paint(){
  shieldArt()
  if(ring){g.save();g.globalAlpha=1-ring;g.strokeStyle=ice;g.lineWidth=7*(1-ring);g.beginPath();g.arc(x,660,50+85*ring,0,7);g.stroke();g.restore()}
  for(const p of pops){
   const k=p.t/.85,z=p.z*(p.t<.12?.6+p.t/.12*.65:1.25-.25*Math.min(1,(p.t-.12)/.1))
   g.save();g.globalAlpha=k>.6?(1-k)/.4:1;avisos.put(p,p.s,p.u,p.v+(p.v<390?30:-46)*(1-(1-k)**2),z,p.c,5);g.restore()
  }
  if(combo>1){
   const left=Math.max(0,1-(time-last)/10),z=1+.35*punch
   g.save();g.translate(47,302);g.scale(z,z);label('x'+combo,0,0,29,combo>=10?red:gold,6);label('COMBO',0,23,11,white,4);g.restore()
   rect(20,340,54,4,'#0a1625',2);rect(20,340,54*left,4,gold,2)
  }
 }
 // Screen-space layer above the arena, below menus.
 function overlay(){
  const low=hp>0&&hp<max*.25?.3+.16*Math.sin(clock*7):0,k=Math.max(edge*.62,low)
  if(k>0){const q=g.createRadialGradient(225,440,215,225,440,480);q.addColorStop(0,'#ff203000');q.addColorStop(1,'#ff2030');g.save();g.globalAlpha=k;g.fillStyle=q;g.fillRect(0,82,450,718);g.restore()}
  if(text&&state==='play'){
   const t=text.t,p=Math.min(1,t/.16),o=t>text.d-.25?Math.max(0,(text.d-t)/.25):1
   g.save();g.globalAlpha=o;g.translate(225,276);g.scale(1,p)
   const q=g.createLinearGradient(-225,0,225,0);q.addColorStop(0,'#07101d00');q.addColorStop(.25,'#07101dd8');q.addColorStop(.75,'#07101dd8');q.addColorStop(1,'#07101d00')
   g.fillStyle=q;g.fillRect(-225,-34,450,text.b?72:56)
   label(text.a,0,text.b?-10:-6,27*(1+.4*(1-p)),text.c,5);if(text.b)label(text.b,0,18,15,white,4)
   g.restore()
  }
  if(teaching()){
   const u=eq[5]===45?388:62,z=46+7*Math.sin(clock*9)
   g.save();g.strokeStyle=gold;g.lineWidth=6;g.beginPath();g.arc(u,737+lowShift,z,0,7);g.stroke();g.restore()
   label('TOQUE NO REBOTE AGORA!',225,560,22,gold,6);label('Quanto mais em cima da hora, mais forte',225,586,15,white,5)
  }
 }
 return {ring:()=>ring=.001,reset,raised,returned,hit,hurt,tick,flow,trail,sparks,paint,overlay,banner,slowmo,pop,bonus,
  lag:()=>[lagP,lagE],peak:()=>peak,perfects:()=>perfects,combo:()=>combo}
})()
