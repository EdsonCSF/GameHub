// Border Shooter Duel 0.17 • arena hazards shared by chiefs, elites, events and armed rivals. All are announced first.
const hazard=(()=>{
 let list=[],pull=0,dark=0,press=null,hook=0,next=8,storm=3,name='',nameEnd=0
 function reset(){list=[];pull=dark=hook=0;press=null;next=7+Math.random()*3;storm=3;nameEnd=0}
 const rnd=(a,b)=>a+Math.random()*(b-a),lim=(u,a=45,b=405)=>Math.max(a,Math.min(b,u))
 const add=(type,o)=>{mix.play('danger',type);return list.push({type,t:0,...o})}
 const hitPlayer=(k=1)=>{const d=rivalStats().dmg*k*(eq[0]===60?.6:1);hurt(d,6)}
 function back(h){h.dead=true;record.returns=(record.returns||0)+1;tactics.reflected();damage(reflectDamage(h.x,h.y),6,6,true);impact(3,bx,146,100);events.push({returnBeam:true,t:time,u:h.x,x2:bx})}
 const range=()=>eq[2]===19?102:85
 // --- Pieces ---------------------------------------------------------------
 const saw=(u=x,runs=2)=>add('saw',{x:lim(u),y:190,runs,dir:1,wait:.8})
 const harpoon=(u=x,ice=false)=>add('harpoon',{x:lim(u),y:180,wait:.75,ice})
 const mine=(u=x)=>add('mine',{x:lim(u),y:200,floor:660,life:4.6})
 const pool=(u=x)=>add('pool',{x:lim(u),y:200,life:4.2})
 const drone=(u,clone=false)=>add('drone',{x:u,y:clone?146:262,home:u,hp:Math.max(9,bmax*(clone?.014:.022)),clone,fire:rnd(.5,1.3),life:clone?7:10})
 const magnet=(dir=Math.random()<.5?-1:1,life=2.8)=>add('magnet',{x:dir>0?422:28,y:560,dir,life,wait:.7})
 const squeeze=()=>{press={t:0,c:rnd(120,330)};mix.play('warn')}
 const night=(d=3.2)=>{dark=Math.max(dark,time+d);mix.play('dark')}
 const portal=()=>{for(const s of [-1,1])add('portal',{x:s<0?26:424,y:rnd(250,330),dir:-s,wait:.8,left:3})}
 // --- Rival cannon specials, one per ammunition family -----------------------
 const arms=[['OBUS',()=>{chief.send(bx,190,(x-bx)*.55,{heavy:true,split:true},.8)}],['PLASMA CRUZADO',()=>{for(const s of [-1,1])chief.send(s<0?40:410,190,(x-(s<0?40:410))*.62,{},.95)}],
  ['LANÇA-CHAMAS',()=>{const a=x<225?-1:1;for(let i=0;i<7;i++)chief.later(i*.13,()=>chief.send(bx,190,(x-bx)*.5+a*(150-i*50),{flame:true},.9))}],['TRILHO DUPLO',()=>{for(let i=0;i<2;i++)chief.later(i*1.25,()=>{aim=x;laser=1.05;mix.play('warn')})}],
  ['SALVA GUIADA',()=>{for(let i=0;i<4;i++)chief.later(i*.28,()=>chief.send(bx+(i%2?26:-26),190,0,{track:true},.9))}],['ESFERAS TESLA',()=>{for(const s of [-1,1])chief.send(bx,190,0,{orbit:s,heavy:true},.75)}],
  ['SERRA',()=>saw(x)],['ARPÃO DE GELO',()=>harpoon(x,true)],['POÇA ÁCIDA',()=>pool(x)],['LEQUE',()=>{for(let i=-3;i<=3;i++)chief.send(bx,190,i*82,{},.88)}],['TIRO CERTEIRO',()=>chief.lane(x,{signal:.6})],['TRIDENTE',()=>{for(const i of [-1,0,1])chief.lane(lim(x+i*62))}]]
 function armed(){
  // Teach first: rivals start using their cannon special in the second half of sector one.
  if(stage<4||time<next||chief.busy()||laser>0||bh<=0||time<iceTime||cena.on())return
  const [n,fn]=arms[enemyStyle];if(boss||elite){name=n;nameEnd=time+1.3;mix.play('foe')}else cena.strip(n,enemyStyle);chief.casting(enemyStyle,fn);attack=Math.max(attack,1.1);next=time+(boss||elite?15:11.5)-Math.min(3,zone*.22)
 }
 // --- Events ------------------------------------------------------------------
 function events_(){
  if(time<storm||bh<=0)return
  if(event===3){night(3);storm=time+5.6}
  if(event===4){magnet();storm=time+5.2}
  if(event===5){mine();mine(rnd(50,400));storm=time+3.7}
  if(event===6){if(list.filter(h=>h.type==='drone').length<3)drone(rnd(60,390));storm=time+3.4}
  if(event===7){squeeze();storm=time+7}
 }
 function tick(dt){
  pull=0;armed();if(event>2)events_()
  pull+=furia.pull();if(hook>time)pull+=(bx-target)*.7
  for(const h of list){
   h.t+=dt;if(h.wait>0){h.wait-=dt;continue}
   const near=shield>0&&Math.hypot(h.x-x,h.y-660)<range()
   if(h.type==='saw'){
    h.y+=h.dir*dt*470;h.r=(h.r||0)+dt*14
    if(near){back(h);continue}
    if(Math.abs(h.y-660)<40&&Math.abs(h.x-x)<36)hitPlayer(1.1)
    if(h.dir>0&&h.y>690)h.dir=-1;else if(h.dir<0&&h.y<200){if(--h.runs>0){h.dir=1;h.x=lim(h.x+(x-h.x)*.75);h.wait=.45}else h.dead=true}
   }else if(h.type==='harpoon'){
    h.y+=dt*760
    if(near){back(h);record.cuts=(record.cuts||0)+1;juice.pop('CORRENTE CORTADA',x,584,ice,15);continue}
    if(Math.abs(h.y-650)<34&&Math.abs(h.x-x)<27){hitPlayer(.7);hook=time+.9;if(h.ice&&eq[2]!==17&&eq[0]!==24)slow=time+1.6;h.dead=true;h.type='gone'}
    if(h.y>tela.spot(720+lowShift))h.dead=true
   }else if(h.type==='mine'){
    if(h.y<h.floor){h.y=Math.min(h.floor,h.y+dt*560);continue}
    h.life-=dt;if(near){back(h);continue}
    if(Math.abs(h.x-x)<37&&h.t>1.2||h.life<=0){h.dead=true;wreck.impact({x:h.x,y:h.y,kind:0});if(Math.abs(h.x-x)<62)hitPlayer(1.15)}
   }else if(h.type==='pool'){
    if(h.y<660){h.y=Math.min(660,h.y+dt*620);if(h.y===660)burst(h.x,660,'#9dff4a',10);continue}
    h.life-=dt;if(h.life<=0)h.dead=true
    if(Math.abs(h.x-x)<54&&hit<=0&&shield<=0){hitPlayer(.45);slow=Math.max(slow,time+.4)}
   }else if(h.type==='drone'){
    h.life-=dt;if(h.life<=0){h.dead=true;continue}
    h.x=lim(h.home+Math.sin(h.t*(h.clone?1.5:1.1)+h.home)*(h.clone?88:52),36,414)
    if((h.fire-=dt)<=0){h.fire=h.clone?1.9:1.6;chief.send(h.x,h.y+22,(x-h.x)*.55,{},.8)}
    for(const s of shots)if(s.w<0&&!s.dead&&!s.giant&&(!s.reflected||h.clone)&&Math.abs(s.x-h.x)<(h.clone?40:27)&&Math.abs(s.y-h.y)<26){
     s.dead=true;h.hp-=s.d*power()*atos.power();h.flash=time+.06;burst(s.x,s.y,white,3)
     if(h.hp<=0){h.dead=true;record.drones=(record.drones||0)+1;wreck.impact({x:h.x,y:h.y,kind:0});atos.gain(14);if(h.clone)juice.pop('MIRAGEM',h.x,h.y+40,'#d9a8ff',15);else loot.spill(h.x,4,h.y)}
     break}
   }else if(h.type==='magnet'){
    h.life-=dt;pull+=h.dir*105;if(h.life<=0)h.dead=true
   }else if(h.type==='portal'){
    h.wait=.62;chief.send(h.x+h.dir*16,h.y,(x-h.x)*rnd(.75,1.05),{},.82);if(--h.left<=0)h.dead=true
   }
  }
  list=list.filter(h=>!h.dead)
  if(press){
   press.t+=dt;const p=press.t,w=p<1?0:Math.min(1,(p-1)/.7);press.w=195-135*w
   if(p>1.7&&p<4.1&&Math.abs(x-press.c)>press.w+4){if(shield>0){press=null;tactics.reflected();record.returns=(record.returns||0)+1;damage(reflectDamage(x,585),3,3,true)}else hitPlayer(.8)}
   if(p>4.1)press=null
  }
 }
 function drawLow(){
  for(const h of list){
   if(h.type==='pool'){if(h.y<660)tile(perils,6,h.x,h.y,34);else{g.save();g.globalAlpha=Math.min(1,h.life*2)*(.8+.15*Math.sin(clock*7));tile(perils,6,h.x,676,114+4*Math.sin(h.t*5),54+4*Math.cos(h.t*5));g.restore()}}
   if(h.wait>0&&['saw','harpoon'].includes(h.type)){rect(h.x-23,190,46,510,'#ff414126');rect(h.x-1.5,190,3,510,'#ff7e53aa');label('!',h.x,560,26,gold,4);tile(h.ice||h.type==='saw'?strikeArt:enemyArt,h.type==='saw'?6:h.ice?7:10,h.x,212,44,44,clock*8*(h.type==='saw'))}
  }
 }
 function draw(){
  for(const h of list){
   if(h.type==='saw'&&!(h.wait>0)){g.save();g.strokeStyle='#8d9bb3';g.lineWidth=3;g.setLineDash([7,5]);g.beginPath();g.moveTo(bx,176);g.lineTo(h.x,h.y);g.stroke();g.restore();tile(strikeArt,6,h.x,h.y,72,72,h.r)}
   if(h.type==='harpoon'&&!(h.wait>0)){g.save();g.strokeStyle=h.ice?'#9fe8ff':'#aab7cc';g.lineWidth=4;g.setLineDash([9,5]);g.beginPath();g.moveTo(bx,180);g.lineTo(h.x,h.y);g.stroke();g.restore();tile(h.ice?strikeArt:enemyArt,h.ice?7:10,h.x,h.y,54,66)}
   if(h.type==='mine'){const hot=h.life<1.2&&Math.sin(clock*24)>0;tile(enemyArt,12,h.x,h.y,46*(1+(hot?.12:0)));if(h.y>=h.floor){g.save();g.globalAlpha=.4;g.strokeStyle=red;g.lineWidth=2;g.beginPath();g.arc(h.x,h.y,37,0,7);g.stroke();g.restore()}}
   if(h.type==='drone'){if(h.clone){g.save();g.globalAlpha=.8+.12*Math.sin(clock*9+h.home);tank(h.x,h.y,112,enemy,Math.PI,h.flash>time?1:0);g.restore()}else{tile(enemyArt,13,h.x,h.y+Math.sin(h.t*5)*4,h.flash>time?62:56);rect(h.x-18,h.y-36,36,4,ink,2);rect(h.x-18,h.y-36,36*Math.max(0,Math.min(1,h.hp/Math.max(9,bmax*.022))),4,red,2)}}
   if(h.type==='magnet'){const k=h.wait>0?.45:1;g.save();g.globalAlpha=k;tile(enemyArt,9,h.x,h.y,64,64,h.dir*1.57);g.strokeStyle='#ff6fd8';g.lineWidth=3;for(let i=0;i<4;i++){const q=(clock*1.4+i/4)%1,u=h.dir>0?q*380+30:420-q*380;g.globalAlpha=k*.7*Math.sin(q*3.14);g.beginPath();g.moveTo(u-h.dir*8,630);g.lineTo(u+h.dir*4,650);g.lineTo(u-h.dir*8,670);g.stroke()}g.restore()}
   if(h.type==='portal')tile(strikeArt,14,h.x,h.y,58*(h.wait>.62?1-(h.wait-.62)/.2:1),82,h.t*2.4)
  }
  if(hook>time){g.save();g.strokeStyle='#d6e2f4';g.lineWidth=4;g.setLineDash([9,5]);g.beginPath();g.moveTo(bx,180);g.lineTo(x,650);g.stroke();g.restore();avisos.put('preso','PRESO!',x,600,16,red,5)}
  if(press){
   const p=press.t,on=p>1.7,l=press.c-press.w,r=press.c+press.w;g.save();g.globalAlpha=on?.42:.16;rect(-5,94,l+5,612,red);rect(r,94,460-r,612,red);g.globalAlpha=1;for(const u of [l,r]){rect(u-(on?5:2),94,on?10:4,612,on?white:red);if(on)rect(u-9,94,18,612,'#ff515b66');const side=u===l?1:-1;for(const y of [264,452,636])tile(enemyArt,14,u-side*29,y,76,84,side>0?0:Math.PI)}g.restore()
   if(!on)label('FIQUE ENTRE OS FEIXES',225,560,17,gold,5)
  }
  if(nameEnd>time){
   const p=(1.3-nameEnd+time)/1.3,u=Math.max(92,Math.min(358,bx))
   g.save();g.globalAlpha=Math.min(1,(1-p)*4)
   tile(strikeArt,enemyStyle,u,190,58+10*Math.sin(p*6))
   avisos.put('golpe',name,u,232,15,boss?gold:ice,5);g.restore()
  }
 }
 // Night leaves a lamp on the player and a faint one on the rival. Projectiles keep their glow.
 function veil(){
  if(dark<=time)return
  tela.flat(shade)
 }
 function shade(){
  const v=tela.place(640),k=Math.min(1,(dark-time)*2.5)*.93,q=g.createRadialGradient(x,v,50,x,v,235);q.addColorStop(0,'#02050a00');q.addColorStop(1,'#02050a')
  g.save();g.globalAlpha=k;g.fillStyle=q;g.fillRect(-10,82+topShift,470,728+low-topShift);g.globalCompositeOperation='lighter';g.globalAlpha=.75
  for(const s of shots)if(s.w>0&&s.y<560){g.fillStyle=s.c||red;g.beginPath();g.arc(s.x,tela.place(s.y),3.5,0,7);g.fill()}g.restore()
 }
 return {reset,tick,draw,drawLow,all:()=>list,squeeze_:()=>press,veil,saw,harpoon,mine,pool,drone,magnet,squeeze,night,portal,rnd,lim,pull:()=>pull,
  clean(){list=list.filter(h=>h.type==='drone');press=null},wave(){for(const h of list)if(['saw','harpoon','mine','pool'].includes(h.type)){h.dead=true;burst(h.x,h.y,ice,8)}},count:t=>list.filter(h=>h.type===t).length}
})()
