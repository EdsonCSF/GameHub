// Border Shooter Duel 0.15 • three-phase chiefs. Every special leaves a way out and is announced first.
const chief=(()=>{
 const title=id=>furia.name(id,boss)
 let shown=0,part=1,immune=0,busy=0,next=0,queue=[],sweep=null,open=-9
 const big=()=>boss||elite,parts=()=>boss?3:2,move=()=>boss?bossId:route.special()
 function reset(){shown=0;part=1;immune=busy=0;furia.reset();next=boss?12:9;queue=[];sweep=null;open=-9}
 let cast=null
 function casting(id,fn){const prev=cast;cast=id;try{return fn()}finally{cast=prev}}
 const later=(d,fn,id=cast)=>queue.push({at:time+d,fn:()=>casting(id,fn)})
 function send(u,y,dx,more={},speed=1){
  const s=rivalStats();shot(u,y,dx,s.v*speed,s.dmg,red)
  Object.assign(shots.at(-1),{cast,ammo,source:enemyStyle,born:time},more)
 }
 const lane=(u,more)=>send(u,190,0,{bomb:true,signal:.85,...more},.9)
 // The portrait stops the duel, then the creature attacks on the play clock.
 function special(){
  const id=move(),level=boss?part:part>1&&zone>1?2:1,first=shown!==part
  laser=0;const len=furia.begin(id,boss,level);busy=time+len+.15;next=busy+9-part;attack=Math.max(attack,.5)
  cena.rival(title(id),furia.tip(id,boss),len,first,id);shown=part
 }
 // Health stops at each third, so no burst can skip a phase.
 function gate(){
  if(!big()||part>=parts())return
  const limit=bmax*(1-part/parts());if(bh>limit)return
  bh=limit;part++;immune=time+1.5;open=time;embers=acid=laser=0;sweep=null;hazard.clean();furia.stop();queue=[];busy=time+1.5;next=time+1.5
  for(const p of shots)if(!p.reflected&&p.w>0){p.dead=true;burst(p.x,p.y,gold,5)}
  juice.slowmo(.45,.3);juice.banner('FASE '+part+' DE '+parts(),boss&&part>2?'Fúria total':rivalName()+' mudou de tática',red,1.7)
  mix.play('phase');mix.buzz([40,40,90]);shake=11;impact(2,bx,146,240)
  boxes.push({x:-25,t:part>2?3:0,n:1})
 }
 function tick(dt){
  if(!big()&&!queue.length)return
  if(sweep){
   if(laser<=0)sweep=null
   else if(sweep.hot||laser<.28){sweep.hot=true;const d=sweep.to-aim;if(Math.abs(d)<4){sweep=null;laser=0}else{laser=.2;aim+=Math.sign(d)*Math.min(Math.abs(d),dt*150)}}
  }
  if(time<iceTime){for(const q of queue)q.at+=dt;busy+=dt;return}
  if(queue.length){const due=queue.filter(q=>q.at<=time);if(due.length){queue=queue.filter(q=>q.at>time);due.forEach(q=>q.fn())}}
  if(big()&&time>=next&&bh>0&&!queue.length&&laser<=0&&!cena.on())special()
 }
 function paint(){
  if(!big()||bh<=0)return
  if(elite){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#b06cff';g.lineWidth=3;g.globalAlpha=.55+.25*Math.sin(clock*6);g.beginPath();g.arc(bx,146,57,clock,clock+2.1);g.stroke();g.beginPath();g.arc(bx,146,57,clock+3.14,clock+5.24);g.stroke();g.restore()}
  const age=time-open
  if(time<immune){tile(pulseArt,12+Math.floor(time*9)%4,bx,146,174);g.save();g.globalAlpha=.6+.3*Math.sin(clock*30);g.strokeStyle=gold;g.lineWidth=5;g.beginPath();g.arc(bx,146,74,0,7);g.stroke();g.restore()}
  if(age<.7){const k=age/.7;g.save();g.globalAlpha=1-k;g.strokeStyle=red;g.lineWidth=16*(1-k);g.beginPath();g.arc(bx,146,60+k*560,0,7);g.stroke();g.restore()}
  if(part>1){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<part*5;i++){const k=(clock*(.7+i%3*.2)+i*.37)%1;g.globalAlpha=.8*(1-k);g.fillStyle=part>2?'#ff4a2a':'#ffb03a';const z=5*(1-k)+1;g.fillRect(bx+Math.sin(i*9.7+k*3)*52,176-k*88,z,z)}g.restore()}
 }
 // Notches on the rival health bar.
 function notches(u,v,w){if(big())for(const k of boss?[1/3,2/3]:[1/2])rect(u+w*k-1,v-1,2,12,ink)}
 return {casting,later,send,reset,tick,gate,paint,notches,lane,immune:()=>big()&&time<immune,busy:()=>big()&&time<busy,phase:()=>boss?part:1,name:()=>[title(move()),furia.tip(move(),boss)],next:()=>Math.max(0,next-time)}
})()
