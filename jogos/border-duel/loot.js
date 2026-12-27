// Border Shooter Duel 0.16 • crate bursts, prizes that travel to the tank and jumping coins.
const loot=(()=>{
 let shards=[],prizes=[],coins=[],haul=0,bump=0
 const spot=[404,97]
 function reset(){shards=[];prizes=[];coins=[];haul=bump=0}
 function shatter(u,t){
  const c=supply.tint(t)
  for(let i=0;i<14;i++){const a=i*Math.PI/7+Math.random()*.3,v=90+Math.random()*150
   shards.push({x:u,y:390,v:Math.cos(a)*v,w:Math.sin(a)*v-120,r:a,s:(Math.random()-.5)*16,z:5+Math.random()*9,c:i%3?c:'#26364d',t:.62})}
  shards.push({ring:true,x:u,y:390,c,t:.34})
 }
 // The prize takes effect when it reaches the tank, so cause and effect read together.
 function send(t,u,apply){prizes.push({t,u,v:390,at:0,apply,bend:u<x?-46:46,foe:false})}
 function steal(t,u){prizes.push({t,u,v:390,at:.1,apply:null,bend:24,foe:true})}
 // The total is exact: it is split among the coins and each one pays on arrival.
 function spill(u,total,y=384){
  // Cleared stages keep the coins jumping, but they are worth little.
  total=Math.max(2,Math.round(total*(stage<frontier?.15:1)*(1+equip.of().cred/100)))
  const n=Math.min(12,Math.max(4,Math.round(total/3)),total)
  for(let i=0;i<n;i++)coins.push({x:u,y,v:(i-(n-1)/2)*(150/n)+(Math.random()-.5)*50,w:-190-Math.random()*130,floor:398+Math.random()*22,at:0,wait:.62+i*.055,
   worth:Math.floor(total/n)+(i<total%n?1:0),phase:Math.random()*6})
  mix.play('spill')
 }
 function tick(dt){
  for(const s of shards){s.t-=dt;if(!s.ring){s.x+=s.v*dt;s.y+=s.w*dt;s.w+=560*dt;s.r+=s.s*dt}}
  shards=shards.filter(s=>s.t>0);bump=Math.max(0,bump-dt*5)
  for(const p of prizes){
   p.at+=dt
   if(!p.done&&p.at>=.66){p.done=true;p.apply?.();if(!p.foe){mix.play('pickup',p.t);juice.ring();mix.buzz(10)}}
  }
  prizes=prizes.filter(p=>p.at<.66)
  for(const c of coins){
   c.at+=dt
   if(c.at<c.wait){c.x+=c.v*dt;c.y+=c.w*dt;c.w+=820*dt;if(c.y>c.floor&&c.w>0){c.y=c.floor;c.w*=-.52;c.v*=.7}}
   else{
    c.sx??=c.x;c.sy??=c.y;const k=Math.min(1,(c.at-c.wait)/.42),e=k*k
    c.x=c.sx+(spot[0]-c.sx)*e;c.y=c.sy+(tela.spot(spot[1]+topShift)-c.sy)*e
    if(k>=1){c.dead=true;pay(c.worth);mix.play('tick')}
   }
  }
  coins=coins.filter(c=>!c.dead)
 }
 function pay(n){haul+=n;cash+=n;bump=1;record.coins=(record.coins||0)+n}
 // Coins still in the air belong to the player when the duel ends.
 function settle(){for(const c of coins)pay(c.worth);coins=[]}
 function coin(u,v,z,turn=0){
  const w=Math.max(.16,Math.abs(Math.cos(turn)))
  g.save();g.translate(u,v);g.scale(w,1)
  g.fillStyle='#7a4a08';g.beginPath();g.arc(0,z*.06,z/2,0,7);g.fill()
  g.fillStyle='#ffc62e';g.beginPath();g.arc(0,0,z*.47,0,7);g.fill()
  g.lineWidth=z*.08;g.strokeStyle='#fff0a0';g.beginPath();g.arc(0,0,z*.36,0,7);g.stroke()
  g.fillStyle='#b8740c';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,l=z*(i%2?.1:.23);g.lineTo(Math.cos(a)*l,Math.sin(a)*l)}g.fill()
  g.restore()
 }
 function chest(u,v,z){
  g.save();g.translate(u,v);g.scale(z/48,z/48)
  rect(-19,-13,38,28,'#8b4a17',5,3);rect(-19,-13,38,11,'#c9742a',5,2);rect(-13,-13,5,28,gold);rect(8,-13,5,28,gold);rect(-5,-6,10,11,'#ffe37a',2,2)
  g.restore();coin(u-z*.17,v-z*.31,z*.27);coin(u+z*.15,v-z*.33,z*.27)
 }
 function paint(){
  for(const s of shards){
   if(s.ring){const k=1-s.t/.34;g.save();g.globalAlpha=1-k;g.strokeStyle=s.c;g.lineWidth=8*(1-k)+1;g.beginPath();g.arc(s.x,s.y,20+k*52,0,7);g.stroke();g.restore();continue}
   g.save();g.globalAlpha=Math.min(1,s.t*4);g.translate(s.x,s.y);g.rotate(s.r);g.fillStyle=s.c;g.fillRect(-s.z/2,-s.z/3,s.z,s.z*.66);g.restore()
  }
  for(const p of prizes){
   const [tu,tv]=p.foe?[bx,150]:[x,652],up=Math.min(1,p.at/.2),k=Math.max(0,(p.at-.2)/.46),e=k*k*(3-2*k)
   const at=e=>[p.u+(tu-p.u)*e+Math.sin(e*Math.PI)*p.bend,p.v-34*up*(1-e)+(tv-p.v)*e],[u,v]=at(e),c=p.foe?red:supply.tint(p.t)
   if(k>0)for(let i=1;i<7;i++){const q=at(Math.max(0,e-i*.05));g.save();g.globalAlpha=.5-i*.07;g.fillStyle=c;g.beginPath();g.arc(q[0],q[1],14-i*1.7,0,7);g.fill();g.restore()}
   const z=(p.foe?40:52)*(1-(1-up)**3)*(1-.35*e)
   g.save();g.globalAlpha=.85;g.fillStyle='#0a1625';g.beginPath();g.arc(u,v,z*.56,0,7);g.fill();g.strokeStyle=c;g.lineWidth=3;g.stroke();g.restore()
   supply.symbol(p.t,u,v,z*.86)
  }
  for(const c of coins)coin(c.x,c.y,21,c.phase+c.at*11)
 }
 function hud(){
  if(!haul&&!coins.length)return
  const z=1+.18*bump
  rect(338,85,100,24,ink,6);coin(352,97,18*z);label('+'+haul,400,98,15*z,gold)
 }
 return {reset,shatter,send,steal,spill,tick,settle,paint,hud,coin,chest,haul:()=>haul}
})()
