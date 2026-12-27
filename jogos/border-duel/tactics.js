// Rival decisions use sampled world positions only, never touch input or future player actions.
const tactics=(()=>{
 const limit=(x,a=43,b=407)=>Math.max(a,Math.min(b,x))
 const names=['Flanqueador','Atirador','Saqueador']
 let brain
 function reset(){
  // Six ranks, one every three sectors. Bosses get one extra rank.
  const rank=Math.min(6,1+Math.floor(zone/3)+(boss?1:0))
  brain={rank,style:(foe+zone)%3,velocity:0,goal:225,sampleX:x,vx:0,seen:0,think:.12,
   move:0,dodge:0,threat:0,hold:0,lastBlock:-10,box:null,ready:boss?3:5,lock:0,
   repairs:0,loot:0,boost:0,rounds:0,toast:'',hide:0,trace:0,mark:0,blocks:0,evades:0,chase:0,baits:0,observed:false,pulse:-1,period:0}
 }
 function reflected(){
  const a=brain
  a.lastBlock=time;a.blocks++
  if(a.box)cancel('CAPTURA CANCELADA')
 }
 function cancel(text){
  let a=brain;a.box=null;a.lock=0;a.ready=time+3
  if(text){a.toast=text;a.hide=time+.9}
 }
 function reward(t){
  let a=brain
  if(t>=18)return 'LEVOU AS MOEDAS'
  if(t===0){
   let h=Math.min(bmax-bh,Math.ceil(bmax*.045),45)
   bh+=h;a.repairs++;return '+'+h+' PV'
  }
  if(t>=10&&t<=12){
   defense.reinforce(t-10);return 'ESCUDO'
  }
  if(t===3){attack=Math.max(.32,attack*.55);return 'RECARGA'}
  if(t===13){for(let s of shots)if(s.w<0&&!s.reflected&&s.y<380)s.dead=true
   impact(3,bx,205,200);return 'ONDA'}
  if(t===1||t===17){a.boost=time+5;return 'TURBO'}
  // A crate modifies one future salvo. Reflections keep the projectile flags.
  a.rounds=t;return ({2:'MÍSSEIS',4:'RICOCHETE',5:'INCÊNDIO',6:'CORROSÃO',7:'DESCARGA',8:'PERFURAÇÃO',9:'FRAGMENTOS',14:'GELO',15:'POTÊNCIA',16:'BOMBARDEIO'})[t]
 }
 function value(b){
  const a=brain
  if(b.n!==2||b.x<30||b.x>270||Math.abs(b.x+82-bx)>205)return -1
  if(b.t===0&&(bh>.84*bmax||a.repairs))return -1
  if(b.t>=10&&b.t<=12&&defense.status().foeShield.left)return -1
  return (b.t===0?5:b.t>=10?3:1)-Math.abs(b.x+82-bx)/160
 }
 function decide(){
  let a=brain,r=a.rank,dt=time-a.seen
  a.vx=limit(.42*a.vx+.58*(x-a.sampleX)/dt,-380,380);a.sampleX=x;a.seen=time
  a.chase=.77*a.chase+.23*(Math.abs(x-bx)<82?1:0)
  a.think=time+.323-.033*r+Math.random()*.08
  const incoming=[]
  for(let s of shots){
   if(s.dead||s.w>=0)continue
   let t=(s.y-146)/(-s.w)
   if(t<0||t>.26+.044*r)continue
   let u=s.seek?bx:s.x+s.v*t
   if(Math.abs(u-bx)<54||s.reflected)a.threat=time+.29
   if(!s.seek)incoming.push(u)
  }
  if(!a.box&&time>=a.ready&&a.loot<(boss?3:2)&&time>iceTime){
   let b=boxes.filter(b=>value(b)>0).sort((p,q)=>value(q)-value(p))[0]
   if(b){
    a.ready=time+2.8
    if(Math.random()<.255+.0585*r+(a.style===2?.21:0)){
     a.box=b;a.lock=time+1.52-.072*r
    }
   }
  }
  if(a.box)return
  if(time>=a.dodge&&incoming.some(u=>Math.abs(u-bx)<50)&&Math.random()<.25+r*.076){
   // Pick the side with more clearance. Commit briefly to avoid jitter.
   let options=[bx-87,bx+87,bx-137,bx+137].filter(u=>u>=43&&u<=407)
   let score=u=>Math.min(133,...incoming.map(p=>Math.abs(p-u)))-.22*Math.abs(u-bx)+Math.random()*21
   a.goal=options.map(u=>[score(u),u]).sort((p,q)=>q[0]-p[0])[0][1]
   a.move=time+.47;a.dodge=time+1.8-r*.13;a.evades++;return
  }
  if(time<a.move)return
  let side=bx<120?1:bx>330?-1:Math.random()<.5?-1:1
  const choice=Math.random()
  if(choice<.12&&Math.abs(x-bx)>80){a.goal=bx;a.move=time+.28;return}
  if(choice<.38&&a.style===1)a.goal=limit(x+a.vx*.17+side*58)
  else if(choice<.57&&Math.abs(x-bx)<116)a.goal=limit(x+(x<225?1:-1)*(108+Math.random()*91))
  else a.goal=limit(bx+side*(63+Math.random()*178))
  if(Math.abs(a.goal-bx)<37)a.goal=limit(bx+side*97)
  a.move=time+.46+Math.random()*.72+(a.style===0?.04:.15)
 }
 function move(dt){
  let a=brain,r=a.rank
  if(a.box&&(a.box.n!==2||a.box.x>405||time<iceTime))cancel('CAPTURA CANCELADA')
  // Measure visible Rebote activations. A player who varies timing can fool the forecast.
  if(shield>0&&!a.observed){
   if(a.pulse>=0){
    const interval=time-a.pulse
    a.period=interval<12?(a.period ? .35*a.period+.65*interval:interval):0
   }
   a.pulse=time
  }
  a.observed=shield>0
  if(time>=a.think)decide()
  if(a.box){
   let b=a.box
   a.goal=limit(b.x+19)
   if(time>=a.lock){
    if(Math.abs(bx-b.x)<=54&&bh>0){
     b.n=0;a.loot++;a.mark=b.x;a.trace=time+.18;burst(b.x,390,red);loot.shatter(b.x,b.t);loot.steal(b.t,b.x);sound(300)
     a.toast='RIVAL • '+reward(b.t);a.hide=time+1.15
     cancel();a.ready=time+10-r*.57
    }else cancel('')
   }
  }
  const top=(156+r*17+(boss?18:0)+(a.style===0?15:0)+(bh<bmax*.45?18:0))*bodies[enemyBody][1]/100
  const acc=dt*(610+80*r),desired=limit((a.goal-bx)*5,-top,top)
  a.velocity+=limit(desired-a.velocity,-acc,acc)
  bx=limit(bx+a.velocity*dt*(time<iceTime?.24:time<frozen?.68:1))
 }
 function aimPoint(){
  let a=brain,r=a.rank
  if(atos.bait()!=null)return atos.bait()
  let lead=limit(a.vx*(.045*r+(a.style===1?.04:0)),-90,90)
  // Against players following our hull, cover the lane we intend to cross.
  if(a.chase>.55&&Math.random()<.065*r+(boss?.16:0)){
   const lane=a.box?limit(a.box.x+83):a.goal
   return limit(a.sampleX+limit(lane-a.sampleX,-114,114)*.78)
  }
  return limit(a.sampleX+lead+(Math.random()-.5)*(51-6*r))
 }
 function shoot(){
  let a=brain
  if(time<a.hold)return false
  if(a.hold){a.hold=0;return true}
  const arrival=time+350/rivalStats().v
  const early=arrival-(a.pulse+a.period)
  if(a.rank>=3&&a.period&&a.blocks&&early>-.12&&early<.54&&Math.random()<.09*a.rank){
   a.hold=time+limit(.68-early,.22,.67);a.baits++;return false
  }
  if(shield>0&&Math.random()<.12+.08*a.rank+Math.min(.23,a.blocks*.055)){
   a.baits++;a.hold=time+.25+.33*Math.random();return false
  }
  return true
 }
 function spread(){
  const a=brain
  if(a.rank<=1&&enemyLevel()<=3)return phase===2?53:108
  // Fan fire across a runner's route, narrower against slow or cornered targets.
  if(Math.abs(a.vx)>120)return 102
  if(a.sampleX<93||a.sampleX>357||slow>time)return 45
  return phase===2?53:108-6*a.rank
 }
 function modify(p,t){
  if(!t)return
  if(t===2||t===16)p.track=true
  if(t===4)p.bounce=true
  if(t===5)p.flame=true
  if(t===6)p.corrosive=true
  if(t===7||t===15||t===8)p.d*=1.15
  if(t===9)p.split=true
  if(t===14)p.freeze=true
 }
 function paint(){
  const a=brain
  if(!a)return
  if(a.box||a.trace>time){
   const u=a.box?a.box.x:a.mark
   g.save();g.strokeStyle='#ff5650';g.lineWidth=a.box?2:5
   if(a.box)g.setLineDash([5,7])
   g.beginPath();g.moveTo(bx,188);g.lineTo(u,360);g.stroke();g.setLineDash([])
   g.beginPath();g.arc(u,390,33,-1.57,-1.57+6.28*limit((a.lock-time)/(1.52-.072*a.rank),0,1));g.stroke()
   if(a.box)label('DISPUTA',limit(u),339,13,red,4)
   g.restore()
  }
  if(a.hold>time)avisos.put('aguarda','AGUARDA',bx,206,11,gold)
  if(a.hide>time)label(a.toast,225,326,15,red,4)
 }
 return {reset,move,aimPoint,spread,shoot,modify,paint,reflected,state:()=>brain,
  info:()=>names[brain.style]+' • IA '+brain.rank+'/6 • '+brain.loot+' caixas',
  defend:next=>brain.threat>=time||time-next>1.7||embers>0||acid>0||bh<bmax*.3,
  delay:()=>brain.boost>time?.87:1}
})()
