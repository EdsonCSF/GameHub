// Border Rebote 0.16 • special stages, pilot variants, campaign map and arena doors.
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
 function road(to,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let k=0;k<=to+.001;k+=.05)g.lineTo(...point(k));g.stroke()}
 const limit=()=>Math.max(17,Math.floor((frontier-1)/6)+1)
 function map(){
  buttons=[];const base=sector*6,reach=frontier-base-1
  backdrop(sceneOf(sector));rect(-4,0,458,800,'#07101dA0')
  g.save();g.lineCap=g.lineJoin='round'
  road(5,'#0a1422',30);road(5,'#33475f',22);road(5,'#22334a',14)
  const travel=moving?Math.min(1,(clock-at)/1.15):1,ease=travel*travel*(3-2*travel)
  const fresh=moving&&(frontier-1)%6===0,goal=Math.min(5,reach),pos=reach>=0&&reach<=5?(moving&&!fresh?goal-1+ease:goal):-1
  if(reach>0){road(Math.min(5,pos<0?5:pos),gold,9)}
  // Moving studs show the direction of travel.
  for(let i=0;i<20;i++){const k=(i/20+clock*.045)%1*5,[u,v]=point(k);g.globalAlpha=k<=(pos<0?(reach>5?5:-1):pos)?.95:.28;rect(u-2,v-2,4,4,white,2)}
  g.restore();g.globalAlpha=1
  for(let i=0;i<6;i++){
   const s=base+i+1,q=peek(s),[u,v]=nodes[i],done=s<frontier,now=s===frontier,lock=s>frontier,c=color(q),r=i===5?62:q.elite||q.event>=0?33:27
   const p=now&&!moving?.5+.5*Math.sin(clock*5):0
   if(now&&!moving){g.save();const k=clock*.9%1;g.globalAlpha=1-k;g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(u,v,r+k*30,0,7);g.stroke();g.restore()}
   if(s===sel&&!now){g.beginPath();g.arc(u,v,r+7,0,7);g.strokeStyle=white;g.lineWidth=3;g.stroke()}
   g.beginPath();g.arc(u,v+4,r+2,0,7);g.fillStyle='#050b14';g.fill()
   g.beginPath();g.arc(u,v,r+p*3,0,7);g.fillStyle=lock?'#1a2a3f':done?'#2a3f5a':'#214a63';g.fill();g.lineWidth=5;g.strokeStyle=lock&&!q.boss?'#48607c':done?gold:c;g.stroke()
   if(q.boss||q.elite){g.save();g.beginPath();g.arc(u,v,r-2,0,7);g.clip();portrait(q.boss,q.foe,u,v+r*.1,r*2.05,q.tint,-1,lock);g.restore()}
   else if(q.event>=0){g.save();if(lock)g.globalAlpha=.4;eventIcon(q.event,u,v,54);g.restore()}
   else label(s,u,v+1,24,lock?'#7f93ad':white)
   if(q.boss){rect(u-72,v+48,144,27,ink,8,2);fitName(q.name.toUpperCase(),u,v+62,132,16,done?gold:red)}
   else if(q.elite||q.event>=0){rect(u-37,v+r-6,74,17,ink,6);fitName(kind(q),u,v+r+3,68,11,c)}
   if(done){const w=q.boss?v+88:v+r+(q.elite||q.event>=0?20:14);for(let j=0;j<3;j++)meta.star(u+(j-1)*17,w,7.5,j<(stars[s]||0))}
   if(lock)padlock(u+r*.72,v-r*.72)
   if(!lock&&!moving||q.boss)buttons.push({x:u-r-8,y:v-r-8,w:r*2+16,h:r*2+22,fn:()=>{if(s===frontier&&sel===s&&!lock)launch(s);else sel=s}})
  }
  if(pos>=0){
   let [u,v]=fresh&&moving?[nodes[0][0],690-(690-nodes[0][1])*ease]:point(pos),[n,m]=point(Math.min(5,pos+.06)),turn=moving?fresh?0:Math.atan2(n-u,-(m-v)):0
   const side=moving?0:goal===5?84:goal===2?-50:48;if(!moving)u+=side
   tank(u,v+(moving?0:-4+Math.sin(clock*3)*2),58,0,turn,0,eq)
   if(moving&&Math.random()<.5)burstDust(u,v+20)
  }
  dustPaint()
  if(moving&&travel>=1){moving=false;mix.play('unlock');mix.buzz(20);at=clock}
  // Header
  rect(0,0,450,86,ink);button('‹',12,20,54,48,()=>sector=Math.max(0,sector-1),sector?ice:'#8293aa',24);button('›',384,20,54,48,()=>sector=Math.min(limit(),sector+1),sector<limit()?ice:'#8293aa',24)
  fitName('SETOR '+(sector+1)+(sector<18?' DE 18':'')+'  •  '+scenes[sceneOf(sector)].toUpperCase(),225,28,300,20,gold)
  let sum=0;for(let i=1;i<=6;i++)sum+=stars[base+i]||0;label(sector<9?'ATO 1':sector<18?'ATO 2':'INFINITO',135,58,14,ice);meta.star(192,58,9,true);label(sum+' / 18',234,59,16)
  button(sector<9?'VER ATO 2':'VER ATO 1',276,46,98,30,()=>sector=sector<9?9:0,white,11)
  card()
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
  rect(38,v-29,374,58,'#081320c8',14);rect(66,v-6,290,5,'#33475f',3);rect(66,v-6,Math.max(0,(frontier-base-1)*55),5,gold,3)
  for(let i=0;i<6;i++){
   const s=base+i+1,q=peek(s),u=66+i*55,done=s<frontier,now=s===frontier,c=color(q)
   if(i===5){g.beginPath();g.arc(u+27,v,27,0,7);g.fillStyle='#2b1622';g.fill();g.lineWidth=3;g.strokeStyle=red;g.stroke();g.save();g.beginPath();g.arc(u+27,v,25,0,7);g.clip();portrait(true,q.foe,u+27,v+3,54,q.tint);g.restore();continue}
   const r=14+(now?1.5*Math.sin(clock*5):0)
   g.beginPath();g.arc(u,v-4,r,0,7);g.fillStyle=done?gold:now?ice:'#1c2d43';g.fill();g.lineWidth=3;g.strokeStyle=done||now?ink:c;g.stroke()
   label(s,u,v-3,s>99?10:13,done||now?ink:white)
   if(done)for(let j=0;j<3;j++)meta.star(u+(j-1)*11,v+18,5,j<(stars[s]||0))
   else if(q.elite||q.event>=0)label(q.elite?'ELITE':'EVENTO',u,v+18,9,c)
  }
  buttons.push({x:38,y:v-29,w:374,h:58,fn:()=>open()})
 }

 // --- Doors ---------------------------------------------------------------
 function launch(s){if(door)return;door={s,t:0,ready:false};mix.play('door')}
 function flow(real){
  if(!door)return 1
  door.t+=real
  if(!door.ready&&door.t>=.42){door.ready=true;stage=door.s;start();mix.play('clang');mix.buzz(30)}
  if(door.t>=1.55)door=null
  return door?0:1
 }
 function doors(){
  if(!door)return
  const t=door.t,k=t<.42?(t/.42)**2:t<1.12?1:1-((t-1.12)/.43)**2,q=peek(door.s),c=color(q)
  for(const s of [-1,1]){
   g.save();g.translate(s<0?-232*(1-k):232*(1-k),0);const a=s<0?0:225
   const h=g.createLinearGradient(a,0,a+225,0);h.addColorStop(s<0?0:1,'#101d30');h.addColorStop(s<0?1:0,'#2d435f');g.fillStyle=h;g.fillRect(a-(s<0?8:0),-8,233,816)
   for(let i=0;i<5;i++)rect(a+20,28+i*158,185,128,'#0c172640',10,2)
   const e=s<0?203:225;g.save();g.beginPath();g.rect(e,-8,22,816);g.clip();g.fillStyle=gold;g.fillRect(e,-8,22,816);g.fillStyle=ink;for(let y=-30;y<830;y+=36){g.beginPath();g.moveTo(e,y);g.lineTo(e+22,y+(s<0?-18:18));g.lineTo(e+22,y+18+(s<0?-18:18));g.lineTo(e,y+18);g.fill()}g.restore();g.restore()
  }
  if(k>.98){
   rect(38,282,374,212,ink,20,3);rect(38,282,374,212,'#13243a',20)
   atos.pilotArt(eq[2],124,370,108);portrait(q.boss,q.foe,326,370,108,q.tint)
   label('VS',225,370,40,white,6);label((q.boss?'CHEFE ':'FASE ')+door.s,225,312,22,gold)
   fitName(playerName||storeItems[eq[2]][0],124,446,140,17,ice);fitName(q.name,326,446,150,17,c)
   label(q.special?q.special[0]:q.event>=0?kinds[q.event][1]:scenes[sceneOf(Math.floor((door.s-1)/6))],225,474,14,white)
  }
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
