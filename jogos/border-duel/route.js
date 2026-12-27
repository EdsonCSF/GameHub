// Border Shooter Duel 0.16 • special stages, pilot variants, campaign map and arena doors.
let frontier=1,elite=false,event=-1
const route=(()=>{
 const kinds=[['Caravana','Esteira rápida e cheia de créditos','#ffca44'],['Meteoros','Saia das faixas marcadas com !','#ff7952'],['Morte súbita','Os dois lados causam 60% a mais','#ff515b'],
  ['Apagão','A luz falha. Siga o brilho dos tiros','#8f86ff'],['Magnetismo','Ímãs puxam seu tanque','#ff6fd8'],['Campo minado','Não encoste nas minas','#ffb14a'],['Invasão','Drones entram na arena','#7dff8a'],['Prensa','Fique entre os feixes','#ff6b7d'],['Espelho','Rebote em dobro, rival mais rápido','#6ff0e4']]
 const veterans=['Bronco','Vigia','Quadrante','Garra','Víbora','Sonar','Lince Negro','Colmo','Tália','Glaciar','Safira','Tempesta','Ruiva','Raposa','Areal','Limão','Barão','Menta']
 const hues=['#ff3b30','#7a5cff','#9fb4c8','#33c6ff','#ffd21f','#ff4fd8','#ff8a1f','#58e36b','#4a7dff'],outfit=[[2,10,1],[1,7,3],[10,8,7],[7,5,2],[3,1,5],[6,9,3],[8,2,1],[9,4,4],[5,8,2],[12,19,0],[14,13,0],[17,17,0],[16,18,0],[13,12,0],[15,21,0],[18,20,0],[20,14,0],[22,22,0]]
 const violet='#c28bff'
 let sector=0,sel=1,from=0,at=0,moving=false,door=null,storm=0
 const tints=new Map(),known=new Map()
 function plan(){elite=stage%6===3;event=stage%6!==5?-1:zone<9?zone%3:zone<18?3+(zone-9)%6:zone%9}
 // Veteran versions of the pilots drive their own builds.
 function dress(){if(elite){const i=zone%18;foe=100+i;[enemyBody,enemyGun,enemyTint]=outfit[i]}}
 const name=()=>elite?veterans[foe-100]:null
 function portrait(chiefly,i,u,v,z,tint='',dir=-1,dark=false){
  const old=i,im=chiefly?i<9?faces:faces2:i<100?soldiers:i<109?elites1:elites2;if(!im.naturalWidth)return
  i%=100;if(i>8)i-=9
  const w=im.naturalWidth/3,h=im.naturalHeight/3,key=(chiefly?'c':'m')+old+tint+(dark?'d':'')
  if(!tints.has(key)){
   const t=document.createElement('canvas');t.width=w;t.height=h;const a=t.getContext('2d')
   a.drawImage(im,i%3*w,Math.floor(i/3)*h,w,h,0,0,w,h);a.globalCompositeOperation='source-atop'
   if(tint){a.globalCompositeOperation='color';a.globalAlpha=.55;a.fillStyle=tint;a.fillRect(0,0,w,h);a.globalCompositeOperation='destination-in';a.globalAlpha=1;a.drawImage(im,i%3*w,Math.floor(i/3)*h,w,h,0,0,w,h);a.globalCompositeOperation='source-atop'}
   if(dark){a.globalAlpha=.8;a.fillStyle='#0b1626';a.fillRect(0,0,w,h)}
   t.addEventListener('contextlost',()=>tints.delete(key));tints.set(key,t)
  }
  g.save();g.translate(u,v);g.scale(dir,1);g.drawImage(tints.get(key),-z/2,-z/2,z,z);g.restore()
 }
 const tint=()=>(boss||elite)&&zone>=18?hues[(zone*2+3)%9]:''
 // Read any stage without disturbing the one in progress.
 function peek(s){
  if(!known.has(s)){
   const keep=stage;stage=s;window.planStage()
   known.set(s,{boss,elite,event,foe,tint:tint(),name:rivalName(),lv:enemyLevel(),skill,special:boss||elite?chief.name():null});stage=keep;window.planStage()
   if(known.size>80)known.delete(known.keys().next().value)
  }
  return known.get(s)
 }
 const color=i=>i.boss?red:i.elite?violet:i.event>=0?kinds[i.event][2]:ice
 const kind=i=>i.boss?'CHEFE':i.elite?'ELITE':i.event>=0?kinds[i.event][0].toUpperCase():'DUELO'

 // --- Stage rules -------------------------------------------------------
 function reset(){storm=4}
 function tick(){
  if(event===1&&time>=storm&&bh>0){
   storm=time+Math.max(2.5,3.9-zone*.08)
   const near=Math.max(45,Math.min(405,x)),far=[45,105,165,225,285,345,405].filter(u=>Math.abs(u-near)>50).sort(()=>Math.random()-.5).slice(0,2+(zone>5))
   for(const u of [near,...far])chief.lane(u,{flame:true})
   mix.play('warn')
  }
 }
 const pace=()=>event===0?.55:1
 const coinCrate=()=>event===0&&Math.random()<.6
 const fury=()=>event===2?1.6:1

 // --- Map ----------------------------------------------------------------
 const nodes=[[82,583],[222,566],[362,512],[242,436],[92,384],[225,236]]
 function open(advance=false){
  if(story.check(()=>open(advance)))return
  const done=advance?frontier-1:0;sel=frontier;sector=Math.floor((frontier-1)/6)
  from=advance&&done?done:0;moving=!!from;at=clock;state='map'
  if(moving)mix.play('travel')
 }
 function point(k){
  // One smooth curve through the nodes, k counts nodes.
  const i=Math.max(0,Math.min(4,Math.floor(k))),t=Math.max(0,Math.min(1,k-i)),p=n=>nodes[Math.max(0,Math.min(5,n))],[a,b,c,d]=[p(i-1),p(i),p(i+1),p(i+2)]
  return [0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3))
 }
 // Painted track: dark plates everywhere, gold light on the part already won.
 const lane=(i,a,b,w=36)=>ribbon(trailArt,i,point,a,b,w,{x:.355,w:.29,y:.13,h:.74,res:44,step:4,shift:a*150})
 const node=(i,u,v,r,k=1.6)=>tile(trailArt,i,u,v,r*2*k)
 const limit=()=>Math.max(17,Math.floor((frontier-1)/6)+1)
 function map(){
  // The path opens up with the room between header and card.
  nodes.forEach((n,i)=>n[1]=[583,566,512,436,384,236][i]+([583,566,512,436,384,236][i]-410)/175*lowShift*.72)
  buttons=[];const base=sector*6,reach=frontier-base-1
  backdrop(sceneOf(sector));rect(-4,0,458,800,'#07101dA0')
  g.save();g.globalAlpha=.55;g.translate(0,7);g.filter='none';g.strokeStyle='#04080f';g.lineCap=g.lineJoin='round';g.lineWidth=34;g.beginPath();for(let k=0;k<=5;k+=.05)g.lineTo(...point(k));g.stroke();g.restore()
  tile(trailArt,3,nodes[5][0],nodes[5][1]+6,226);lane(2,0,5)
  const travel=moving?Math.min(1,(clock-at)/1.15):1,ease=travel*travel*(3-2*travel)
  const fresh=moving&&(frontier-1)%6===0,goal=Math.min(5,reach),pos=reach>=0&&reach<=5?(moving&&!fresh?goal-1+ease:goal):-1
  const won=reach<=0&&pos<=0?0:Math.min(5,pos<0?reach>5?5:0:pos);if(won>0)lane(1,0,won);if(pos>=0&&pos<5&&!moving)lane(0,pos,Math.min(5,pos+1)*1)
  g.save()
  // Moving studs show the direction of travel.
  for(let i=0;i<20;i++){const k=(i/20+clock*.045)%1*5,[u,v]=point(k);const lit=k<=(pos<0?(reach>5?5:-1):pos);if(lit)tile(dustArt,8,u,v,30)}
  g.restore();g.globalAlpha=1
  for(let i=0;i<6;i++){
   const s=base+i+1,q=peek(s),[u,v]=nodes[i],done=s<frontier,now=s===frontier,lock=s>frontier,c=color(q),r=i===5?62:q.elite||q.event>=0?33:27
   const p=now&&!moving?.5+.5*Math.sin(clock*5):0
   if(now&&!moving){g.save();const k=clock*.9%1;g.globalAlpha=1-k;g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(u,v,r+k*30,0,7);g.stroke();g.restore()}
   if(s===sel&&!now){g.beginPath();g.arc(u,v,r+7,0,7);g.strokeStyle=white;g.lineWidth=3;g.stroke()}
   g.beginPath();g.arc(u,v,r+2,0,7);g.fillStyle=lock?'#101c2d':done?'#23364f':'#174058';g.fill()
   if(q.boss||q.elite){g.save();g.beginPath();g.arc(u,v,r-2,0,7);g.clip();portrait(q.boss,q.foe,u,v+r*.1,r*2.05,q.tint,-1,lock);g.restore()}
   else if(q.event>=0){g.save();if(lock)g.globalAlpha=.4;eventIcon(q.event,u,v,54);g.restore()}
   else label(s,u,v+1,24,lock?'#7f93ad':white)
   const hexed=q.boss||q.elite||q.event>=0;node(hexed?done?9:q.boss?11:lock?10:q.elite?12:8:done?5:lock?6:4,u,v,r+p*2.5,hexed?1.5:1.56)
   if(q.boss){rect(u-72,v+48,144,27,ink,8,2);fitName(q.name.toUpperCase(),u,v+62,132,16,done?gold:red)}
   else if(q.elite||q.event>=0){rect(u-37,v+r-6,74,17,ink,6);fitName(kind(q),u,v+r+3,68,11,c)}
   if(done){const w=q.boss?v+88:v+r+(q.elite||q.event>=0?20:14);for(let j=0;j<3;j++)meta.star(u+(j-1)*17,w,7.5,j<(stars[s]||0))}
   if(lock)padlock(u+r*.72,v-r*.72)
   if(!lock&&!moving||q.boss)buttons.push({x:u-r-8,y:v-r-8,w:r*2+16,h:r*2+22,fn:()=>{if(s===frontier&&sel===s&&!lock)launch(s);else sel=s}})
  }
  if(pos>=0){
   let [u,v]=fresh&&moving?[nodes[0][0],690+lowShift-(690+lowShift-nodes[0][1])*ease]:point(pos),[n,m]=point(Math.min(5,pos+.06)),turn=moving?fresh?0:Math.atan2(n-u,-(m-v)):0
   const side=moving?0:goal===5?84:goal===2?-50:48;if(!moving)u+=side
   tank(u,v+(moving?0:-4+Math.sin(clock*3)*2),58,0,turn,0,eq)
   if(moving&&Math.random()<.5)burstDust(u,v+20)
  }
  dustPaint()
  if(moving&&travel>=1){moving=false;mix.play('unlock');mix.buzz(20);at=clock}
  // Header
  tela.at(topShift);rect(0,-up-topShift,450,86+up+topShift,ink);button('‹',12,20,54,48,()=>sector=Math.max(0,sector-1),sector?ice:'#8293aa',24);button('›',384,20,54,48,()=>sector=Math.min(limit(),sector+1),sector<limit()?ice:'#8293aa',24)
  fitName('SETOR '+(sector+1)+(sector<18?' DE 18':'')+'  •  '+scenes[sceneOf(sector)].toUpperCase(),225,28,300,20,gold)
  let sum=0;for(let i=1;i<=6;i++)sum+=stars[base+i]||0;label(sector<9?'ATO 1':sector<18?'ATO 2':'INFINITO',135,58,14,ice);meta.star(192,58,9,true);label(sum+' / 18',234,59,16)
  button(sector<9?'VER ATO 2':'VER ATO 1',276,46,98,30,()=>sector=sector<9?9:0,white,11)
  tela.at(lowShift*.9);card();tela.at()
 }
 const eventIcon=(i,u,v,z)=>{if(!eventArt.naturalWidth)return;const w=eventArt.naturalWidth/3,h=eventArt.naturalHeight/3;g.drawImage(eventArt,i%3*w,Math.floor(i/3)*h,w,h,u-z/2,v-z/2,z,z)}
 function padlock(u,v){g.strokeStyle='#a9bbd0';g.lineWidth=3;g.beginPath();g.arc(u,v-4,5,Math.PI,0);g.stroke();rect(u-8,v-4,16,12,'#a9bbd0',3);rect(u-1.5,v,3,5,ink)}
 let dust=[]
 function burstDust(u,v){dust.push({u:u+(Math.random()-.5)*20,v,t:clock})}
 function dustPaint(){dust=dust.filter(d=>clock-d.t<.5);for(const d of dust){const k=(clock-d.t)/.5;g.save();g.globalAlpha=.5*(1-k);g.fillStyle='#cfe3ff';g.beginPath();g.arc(d.u,d.v,3+k*9,0,7);g.fill();g.restore()}}
 function card(){
  const q=peek(sel),done=sel<frontier,lock=sel>frontier,c=color(q)
  rect(12,636,426,154,ink,18);rect(12,650,5,126,c,3)
  g.save();g.beginPath();g.roundRect(27,650,70,70,12);g.fillStyle='#1c324b';g.fill();g.clip();portrait(q.boss,q.foe,62,688,72,q.tint);g.restore()
  fitName((q.boss?'CHEFE ':'FASE ')+sel+'  •  '+q.name,264,660,310,18,white)
  const text=q.special?'Especial: '+q.special[0]:q.event>=0?kinds[q.event][1]:q.skill<0?'Duelo comum':'Poder: '+tricks[q.skill]
  fitName(kind(q)+' LV '+q.lv+'  •  '+text,264,684,320,14,c)
  if(done){for(let j=0;j<3;j++)meta.star(246+(j-1)*24,708,9,j<(stars[sel]||0));label('Prêmio 35%',337,709,12,'#9fb4cc')}
  else label(lock?'Vença as fases anteriores':'Vida, tempo e combo valem estrelas',264,708,13,'#9fb4cc')
  button('MENU',24,730,130,50,()=>{state='home'},white,16)
  if(lock)button('BLOQUEADA',164,730,262,50,()=>mix.play('deny'),'#8293aa',17)
  else button(done?'JOGAR DE NOVO':'JOGAR',164,730,262,50,()=>{if(!moving)launch(sel)},done?ice:gold,20)
 }
 // Compact sector strip on the home screen.
 function strip(v){
  const base=Math.floor((frontier-1)/6)*6
  rect(38,v-29,374,58,'#081320c8',14);const line=k=>[66+k*302,v-4],far=Math.max(0,frontier-base-1)*55/302;ribbon(trailArt,2,line,0,1,15,{x:.355,w:.29,y:.13,h:.74});if(far>0)ribbon(trailArt,1,line,0,Math.min(1,far),15,{x:.355,w:.29,y:.13,h:.74})
  for(let i=0;i<6;i++){
   const s=base+i+1,q=peek(s),u=66+i*55,done=s<frontier,now=s===frontier,c=color(q)
   if(i===5){g.beginPath();g.arc(u+27,v,22,0,7);g.fillStyle='#2b1622';g.fill();g.save();g.beginPath();g.arc(u+27,v,22,0,7);g.clip();portrait(true,q.foe,u+27,v+3,48,q.tint);g.restore();node(11,u+27,v,22,1.48);continue}
   const r=14+(now?1.5*Math.sin(clock*5):0)
   g.beginPath();g.arc(u,v-4,r-2,0,7);g.fillStyle=done?'#5a4310':now?'#0d4d5c':'#101c2d';g.fill();node(done?5:now?4:q.elite?12:q.event>=0?9:6,u,v-4,r-1,1.58)
   label(s,u,v-3,s>99?9:12,white)
   if(done)for(let j=0;j<3;j++)meta.star(u+(j-1)*11,v+18,5,j<(stars[s]||0))
   else if(q.elite||q.event>=0)label(q.elite?'ELITE':'EVENTO',u,v+18,9,c)
  }
  buttons.push({x:38,y:v-29,w:374,h:58,fn:()=>open()})
 }

 // --- Doors ---------------------------------------------------------------
 // The two leaves of a hangar gate slide in, stop for a breath and slam. Dust, sparks and plates fly from the seam.
 const SLAM=.62,OPEN=1.72,END=2.3
 let bits=[],jolt=0
 function launch(s){if(door)return;door={s,t:0,ready:false};bits=[];jolt=0;mix.play('door')}
 function slam(){
  jolt=1;mix.play('clang');mix.boom(1);mix.buzz([70,30,40])
  const add=(i,u,v,a,b,z,d,o={})=>bits.push({i,u,v,a,b,z,d,t:0,r:0,s:0,...o})
  for(let y=20-up;y<800+low;y+=62)for(const s of [-1,1])add(4,225+s*20,y+Math.random()*30,s*(70+Math.random()*110),-14-Math.random()*26,96+Math.random()*60,.8+Math.random()*.55,{puff:true})
  for(let i=0;i<9;i++)add(0,225,50+i*90,0,0,150+Math.random()*70,.36+Math.random()*.16,{spark:true})
  for(let i=0;i<26;i++){const s=i%2?1:-1;add(14,225,Math.random()*(800+up+low)-up,s*(160+Math.random()*420),-220+Math.random()*320,26+Math.random()*26,.45+Math.random()*.4,{g:620,aim:true})}
  for(let i=0;i<16;i++){const s=i%2?1:-1;add(12+i%2,225,Math.random()*760,s*(60+Math.random()*250),-260+Math.random()*200,12+Math.random()*16,.9+Math.random()*.5,{g:980,s:(Math.random()-.5)*20})}
  for(const y of [12-up,790+low])for(let i=0;i<7;i++)add(15,20+i*68,y,(Math.random()-.5)*60,(y<400?1:-1)*(16+Math.random()*30),110+Math.random()*50,1+Math.random()*.4,{puff2:true})
 }
 function flow(real){
  if(!door)return 1
  const was=door.t;door.t+=real
  if(was<SLAM&&door.t>=SLAM)slam()
  if(!door.ready&&door.t>=SLAM+.02){door.ready=true;stage=door.s;start()}
  if(was<OPEN&&door.t>=OPEN){mix.play('door');jolt=.35;for(let i=0;i<10;i++)bits.push({i:15,u:225,v:i*86,a:(i%2?1:-1)*(30+Math.random()*50),b:-10,z:90,d:.7,t:0,r:0,s:0,puff2:true})}
  jolt*=Math.exp(-real*7)
  for(const p of bits){p.t+=real;p.u+=p.a*real;p.v+=p.b*real;if(p.g)p.b+=p.g*real;else{p.a*=1-real*2.2}p.r+=p.s*real}bits=bits.filter(p=>p.t<p.d)
  if(door.t>=END)door=null
  return door?0:1
 }
 function doors(){
  if(!door)return
  const t=door.t,q=peek(door.s),c=color(q),e=k=>k*k*(3-2*k)
  // 0 open, 1 shut: fast run, short stop at 72%, then the slam.
  const k=t<.3?.72*e(t/.3):t<.44?.72+.02*Math.sin((t-.3)*90)*(1-(t-.3)/.14):t<SLAM?.72+.28*((t-.44)/(SLAM-.44))**2.4:t<OPEN?1:1-Math.min(1,(t-OPEN)/(END-OPEN))**2.2
  const sh=mix.prefs.shake?jolt*11:0;g.save();g.translate((Math.random()-.5)*sh,(Math.random()-.5)*sh)
  g.save();g.globalAlpha=.6*k;rect(-12,-12,474,824,'#02050b');g.restore()
  for(const s of [-1,1]){
   const off=(s<0?-1:1)*238*(1-k),rebound=s*-3*jolt*Math.sin(t*60)
   g.save();g.translate(off+rebound,0)
   if(gateArt.naturalWidth){const w=gateArt.naturalWidth,h=gateArt.naturalHeight;const H=812+up+low,cut=w/2*812/H;g.drawImage(gateArt,s<0?w/2-cut:w/2,0,cut,h,s<0?-6:225,-6-up,231,H)}else rect(s<0?-6:225,-6,231,812,'#1b2b44')
   // Moving edge throws a shadow on the arena.
   if(k<1){const m=s<0?225:225,f=g.createLinearGradient(m,0,m+s*-34,0);f.addColorStop(0,'#000000aa');f.addColorStop(1,'#00000000');g.fillStyle=f;g.fillRect(s<0?225:191,-6,34,812)}
   // Warning lamps pulse while it moves.
   const l=k<1?.35+.65*Math.abs(Math.sin(t*14)):.5+.2*Math.sin(t*5);for(const y of [332,489]){g.save();g.globalAlpha=l;const u=s<0?112:338,f=g.createRadialGradient(u,y,2,u,y,60);f.addColorStop(0,'#ff3a2a');f.addColorStop(1,'#ff3a2a00');g.globalCompositeOperation='lighter';g.fillStyle=f;g.fillRect(u-60,y-60,120,120);g.restore()}
   g.restore()
  }
  if(jolt>.25){g.save();g.globalAlpha=(jolt-.25)*1.1;g.globalCompositeOperation='lighter';const f=g.createLinearGradient(165,0,285,0);f.addColorStop(0,'#ffb04a00');f.addColorStop(.5,'#fff0c8');f.addColorStop(1,'#ffb04a00');g.fillStyle=f;g.fillRect(165,-6,120,812);g.restore()}
  for(const p of bits){const n=p.t/p.d;g.save();g.globalAlpha=p.puff||p.puff2?.8*(1-n):Math.min(1,(1-n)*2.5);const i=p.puff?4+Math.min(3,Math.floor(n*4)):p.spark?Math.min(3,Math.floor(n*4)):p.i,z=p.z*(p.puff||p.puff2?.7+n*.9:1);tile(dustArt,i,p.u,p.v,z,z,p.aim?Math.atan2(p.b,p.a)+Math.PI/4:p.puff?(p.a>0?1.57:-1.57):p.r);g.restore()}
  const pop=Math.min(1,Math.max(0,(t-SLAM-.12)/.2))*Math.min(1,Math.max(0,(OPEN-t)/.1))
  if(pop>0){
   g.save();g.globalAlpha=pop;g.translate(225,388);g.scale(1.25-.25*pop,1.25-.25*pop);g.translate(-225,-388)
   rect(30,274,390,228,'#05090fcc',22);rect(38,282,374,212,'#13243af2',20);rect(38,282,374,5,c,3);rect(38,489,374,5,c,3)
   atos.pilotArt(eq[2],124,370,108);portrait(q.boss,q.foe,326,370,108,q.tint)
   label('VS',225,370,40,white,6);label((q.boss?'CHEFE ':'FASE ')+door.s,225,312,22,gold)
   fitName(playerName||storeItems[eq[2]][0],124,446,140,17,ice);fitName(q.name,326,446,150,17,c)
   label(q.special?q.special[0]:q.event>=0?kinds[q.event][1]:scenes[sceneOf(Math.floor((door.s-1)/6))],225,474,14,white)
   g.restore()
  }
  g.restore()
 }
 // Announcement for elites and events, after the doors open.
 function alert(){
  buttons=[];const c=elite?violet:kinds[event][2]
  rect(0,82,450,718,'#050d1caa');rect(23,236,404,252,ink,22,3);rect(23,236,404,6,c,3)
  label(elite?'ELITE  •  LV '+enemyLevel():'FASE ESPECIAL',225,270,24,c)
  if(elite){portrait(false,foe,122,358,116,tint());tank(320,358,122,enemy,Math.PI);fitName(name().toUpperCase(),225,436,360,20,white);label('Duas fases  •  '+chief.name()[0],225,463,15,ice)}
  else{eventIcon(event,225,350,112);label(kinds[event][0].toUpperCase(),225,426,25,white);label(kinds[event][1],225,458,16,ice)}
 }
 return {plan,dress,name,tint,portrait,peek,reset,tick,pace,coinCrate,fury,open,map,strip,launch,flow,doors,alert,busy:()=>!!door,special:()=>zone<9?(zone+4)%9:zone<18?9+(zone-5)%9:(zone*5+4)%18}
})()
