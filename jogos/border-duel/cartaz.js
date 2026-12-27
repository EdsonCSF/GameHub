// Border Shooter Duel 0.29 • posters: the versus screen on the gate and the entrance of chiefs, elites and events.
const cartaz=(()=>{
 const TAU=Math.PI*2,C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>1-(1-C(k))**3,back=k=>{k=C(k)-1;return 1+2.4*k*k*k+1.4*k*k},noise=i=>(Math.sin(i*127.1)*43758.5453%1+1)%1
 const path=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath()}
 // Big lettering: dark body, bright rim and a two tone face.
 function word(s,u,v,z,w,top='#ffffff',base='#ffd35c',side='center'){
  g.save();g.font='italic 900 '+z+'px Arial,sans-serif';const l=g.measureText(s).width;if(l>w)z*=w/l
  g.font='italic 900 '+z+'px Arial,sans-serif';g.textAlign=side;g.textBaseline='middle';g.lineJoin='round'
   if(z<31){g.strokeStyle='#050a14';g.lineWidth=z*.22;g.strokeText(s,u,v+1);g.fillStyle=base;g.fillText(s,u,v);g.restore();return}
  g.strokeStyle='#050a14';g.lineWidth=z*.26;g.strokeText(s,u,v+z*.06);g.strokeStyle='#ffffff';g.lineWidth=z*.1;g.strokeText(s,u,v);g.strokeStyle='#0b1526';g.lineWidth=z*.05;g.strokeText(s,u,v)
  const f=g.createLinearGradient(0,v-z*.45,0,v+z*.45);f.addColorStop(0,top);f.addColorStop(.5,top);f.addColorStop(.52,base);f.addColorStop(1,base);g.fillStyle=f;g.fillText(s,u,v);g.restore()
 }
 const small=(s,u,v,z,c=white,side='left',w=400)=>{g.save();g.font='900 '+z+'px Arial,sans-serif';const l=g.measureText(s).width;equip.text(s,u,v,l>w?z*w/l:z,c,side);g.restore()}
 // Slanted steel plate with a lit edge.
 function plate(u,v,w,h,c,face='#14253d',lean=12){
  path(u+lean,v,u+w+lean,v,u+w,v+h,u,v+h);g.fillStyle='#050a14';g.fill();g.lineWidth=5;g.strokeStyle='#050a14';g.lineJoin='round';g.stroke()
  const f=g.createLinearGradient(0,v,0,v+h);f.addColorStop(0,'#ffffff30');f.addColorStop(.12,face);f.addColorStop(1,'#0a1424');path(u+lean,v,u+w+lean,v,u+w,v+h,u,v+h);g.fillStyle=face;g.fill();g.fillStyle=f;g.fill();g.lineWidth=2.5;g.strokeStyle=c;g.stroke()
 }
 // Moving hazard tape between two points.
 function tape(a,b,x,y,h,c){g.save();const r=Math.atan2(y-b,x-a),l=Math.hypot(x-a,y-b);g.translate(a,b);g.rotate(r);g.beginPath();g.rect(0,0,l,h);g.fillStyle='#0a0f1a';g.fill();g.clip();g.fillStyle=c;const s=(clock*46)%34;for(let i=-34;i<l+34;i+=34){path(i+s,h,i+s+15,h,i+s+15+h,0,i+s+h,0);g.fill()}g.restore();g.save();g.strokeStyle='#ffffffb0';g.lineWidth=1.5;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke();g.restore()}
 function rays(u,v,c,n=16,k=1){g.save();g.translate(u,v);g.rotate(clock*.16);g.globalAlpha*=.3*k;g.fillStyle=c;for(let i=0;i<n;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,720,i*TAU/n,(i+.46)*TAU/n);g.closePath();g.fill()}g.restore();cena.kit.glow(u,v,230,c,.75*k)}
 function streaks(y0,y1,dir,c='#ffffff',n=20){g.save();for(let i=0;i<n;i++){const w=60+150*noise(i*3),u=((noise(i)*700+clock*dir*(500+700*noise(i*7)))%700+700)%700-150;g.globalAlpha=.07+.15*noise(i*5);g.fillStyle=c;g.fillRect(u,y0+(y1-y0)*noise(i*11),w,1.5+3*noise(i*2))}g.restore()}
 function mesh(y0,y1){g.save();g.globalAlpha=.1;g.strokeStyle='#ffffff';g.lineWidth=1;const s=26;g.beginPath();for(let r=0,y=y0;y<y1;y+=s*.75,r++)for(let u=r%2?-s*.43:0;u<470;u+=s*.87){g.moveTo(u,y);g.lineTo(u+s*.43,y+s*.25);g.lineTo(u+s*.43,y+s*.75)}g.stroke();g.restore()}
 function stand(u,v,r,c){g.save();g.translate(u,v);g.scale(1,.36);for(const [z,a] of [[1,.95],[.78,.5]]){g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=5;g.setLineDash(z===1?[r*.5,r*.18]:[]);g.lineDashOffset=clock*30;g.beginPath();g.arc(0,0,r*z,0,TAU);g.stroke()}g.restore();cena.kit.glow(u,v,r,c,.5)}
 function meter(name,k,s,u,v,w,c){small(name,u,v,12,'#d7e4f5');small(s,u+w,v,13,white,'right');path(u+3,v+9,u+w+3,v+9,u+w,v+17,u,v+17);g.fillStyle='#07101f';g.fill();const q=w*C(k);path(u+3,v+9,u+q+3,v+9,u+q,v+17,u,v+17);g.fillStyle=c;g.fill()}

 // --- Versus --------------------------------------------------------------------
 // t counts from the slam and stay is how long the gate stays shut.
 function versus(q,t,stay,c,kindName,line){
  const i=ease(t/.26),o=C((stay-t)/.14),hit=C((t-.22)/.16),after=t-.24
  if(i<=0||o<=0)return
  const jolt=after>0&&mix.prefs.shake?10*Math.exp(-after*13):0,me=ice
  g.save();g.globalAlpha=o;g.translate((Math.random()-.5)*jolt,(Math.random()-.5)*jolt)
  // Player, above the cut.
  g.save();g.translate(-520*(1-i),0);path(-12,112,462,112,462,322,-12,446);g.save();g.clip()
  let f=g.createLinearGradient(0,112,450,430);f.addColorStop(0,'#0f8fa8');f.addColorStop(.55,'#0d3f66');f.addColorStop(1,'#0a1c38');g.fillStyle=f;g.fillRect(-12,100,474,360);rays(112,280,me,14,.7);mesh(112,446);streaks(116,430,1)
  g.translate(8*Math.sin(clock*2),0);atos.pilotArt(eq[2],116,288,302);g.restore();g.restore()
  // Rival, below it.
  g.save();g.translate(520*(1-i),0);path(-12,458,462,334,462,672,-12,672);g.save();g.clip()
  f=g.createLinearGradient(0,672,450,340);f.addColorStop(0,'#12091c');f.addColorStop(.5,'#3a1230');f.addColorStop(1,c);g.fillStyle=f;g.fillRect(-12,320,474,360);rays(336,520,c,14,.8);mesh(334,672);streaks(350,666,-1)
  g.translate(-8*Math.sin(clock*2),0);route.portrait(q.boss,q.foe,334,520,304,q.tint);g.restore();g.restore()
  tape(-12,100,462,100,12,me);tape(-12,672,462,672,12,c)
  const n=ease((t-.12)/.24)
  g.save();g.translate(260*(1-n),0);tank(358,188,104,eq[0],0,0,eq);word((playerName||storeItems[eq[2]][0]).toUpperCase(),334,262,34,220,'#ffffff',me);plate(270,284,122,25,me);small('LV '+level()+'  •  PODER '+equip.of(eq,level(),false).power,337,297,12,white,'center',112);g.restore()
  g.save();g.translate(-260*(1-n),0);const w=q.tank;if(w)tank(86,512,104,enemy,Math.PI);word(q.name.toUpperCase(),116,590,36,226,'#ffffff',c);plate(32,614,166,25,c);small(kindName+'  •  LV '+q.lv,121,627,12,white,'center',150);g.restore()
  // The cut between them and the letters that land on it.
  g.save();g.strokeStyle='#ffffff';g.shadowColor=gold;g.shadowBlur=18;g.lineWidth=5+7*Math.exp(-Math.max(0,after)*6);g.beginPath();for(let j=0;j<=18;j++)g.lineTo(-12+j*26.4,452-j*6.9+(j%2?1:-1)*(4+3*Math.sin(clock*40+j)));g.stroke();g.restore()
  if(hit>0){
   const z=3-2*ease(hit);g.save();g.translate(225,390);g.rotate(-.1)
   cena.kit.glow(0,0,150,gold,.9);g.save();g.rotate(clock*.5);g.fillStyle='#fff3c4';g.globalAlpha*=.85;for(let j=0;j<12;j++){g.rotate(TAU/12);path(0,-7,(j%2?108:78),0,0,7);g.fill()}g.restore()
   g.scale(z,z);word('VS',0,0,112,300,'#fff7d8','#ff9b21');g.restore()
   if(after<.22){g.save();g.globalAlpha=o*.8*(1-after/.22);g.globalCompositeOperation='lighter';g.fillStyle='#ffeec0';g.fillRect(-12,100,474,584);g.restore()}
  }
  const m=ease((t-.3)/.2)
  g.save();g.translate(0,-70*(1-m));g.globalAlpha=o*m;plate(118,74,202,40,c,'#0f1c31',12);word('FASE '+q.stage,225,95,25,180,'#fff7d8',gold);g.restore()
  g.save();g.translate(0,70*(1-m));g.globalAlpha=o*m;plate(56,676,326,36,c,'#0f1c31',12);small(line,225,694,16,white,'center',300);g.restore()
  g.restore()
 }

 // --- Entrance --------------------------------------------------------------------
 function entrance(){
  buttons=[]
  const event_=!boss&&!elite,len=boss?3:2,t=len-warning,i=ease(t/.28),o=C(warning/.16),info=event_?route.eventInfo():null,c=boss?red:elite?'#c58bff':info[2],a=rivalStats(),s=boss?bossId:route.special()
  g.save();g.globalAlpha=o;const sl=480*(1-i)
  // Board
  g.save();g.translate(sl*(t<.4?1:0),0);path(-12,164,462,120,462,634,-12,680);g.save();g.clip()
  let f=g.createLinearGradient(0,140,450,660);f.addColorStop(0,'#0a1222');f.addColorStop(.5,boss?'#3b0d1a':elite?'#2a1648':'#12304a');f.addColorStop(1,'#0a1222');g.fillStyle=f;g.fillRect(-12,110,474,580);rays(322,318,c,18,1);mesh(120,680);streaks(130,670,-1)
  const p=back((t-.12)/.34),bob=4*Math.sin(clock*2.2)
  if(event_)route.eventIcon(event,320,322+bob,250*p);else{g.save();g.translate(330*(1-ease((t-.1)/.32)),0);route.portrait(boss,foe,322,316+bob*.4,boss?344:326,route.tint());g.restore()}
  // Lower part sinks into shade so the text reads.
  f=g.createLinearGradient(0,400,0,520);f.addColorStop(0,'#0a122200');f.addColorStop(1,'#0a1222f2');g.fillStyle=f;g.fillRect(-12,400,474,300);g.restore();g.restore()
  tape(-12,152,462,108,14,c);tape(-12,680,462,634,14,c)
  const n=ease((t-.2)/.26);g.save();g.translate(-300*(1-n),0)
  plate(14,176,event_?166:176,34,c,'#0f1c31',10);small(boss?'CHEFE':elite?'ELITE':'FASE ESPECIAL',30,194,18,c);if(!event_)small('LV '+enemyLevel(),184,194,16,white,'right')
  const name=event_?info[0].toUpperCase():rivalName().toUpperCase()
  if(event_){word(name,16,450,48,410,'#ffffff',c,'left')}
  else{word(name,14,250,46,214,'#ffffff',c,'left')
   const mark=v=>equip.of(eq,level(),false)[v]
   meter('VIDA',C(bmax/(bmax+equip.of().power*6)*1.25),String(bmax),18,290,168,'#ff6b6b');meter('DANO',C(a.dmg/(playerHP()*.22)),String(a.dmg),18,324,168,'#ffb14a');meter('VELOCIDADE',bodies[enemyBody][1]/150,bodies[enemyBody][1]+'%',18,358,168,'#5fe0ff')}
  g.restore()
  if(event_){g.save();g.globalAlpha=o*C((t-.35)*5);plate(16,498,404,58,c,'#0f1c31',10);small(info[1],224,528,19,white,'center',380);small('FASE '+stage+'  •  '+rivalName()+'  •  LV '+enemyLevel(),224,590,16,gold,'center');g.restore()}
  else{
   g.save();g.globalAlpha=o*C((t-.25)*6);stand(100,508,70,c);tank(100,476+bob*.5,boss?150:136,enemy,Math.PI);g.restore()
   // Phases as lit pips
   const parts=boss?3:2;g.save();g.globalAlpha=o*C((t-.4)*5);small(parts+' FASES',196,498,14,white);for(let j=0;j<parts;j++){const u=278+j*27,k=C((t-.45-j*.1)*6);g.save();g.translate(u,498);g.rotate(Math.PI/4);g.scale(k,k);rect(-8,-8,16,16,'#050a14',3);rect(-6,-6,12,12,c,2);g.restore()}g.restore()
   const m=back((t-.42)/.3);g.save();g.translate(480*(1-C(m)),0);plate(18,560,400,76,c,'#0f1c31',12);cena.kit.glow(68,597,52,c,.8);cena.avatar(s,boss,68,595,98+4*Math.sin(clock*6));const [title,tip]=chief.name();small('ESPECIAL',126,577,12,c);word(title.toUpperCase(),126,598,23,276,'#ffffff','#ffd98a','left');small(tip,126,621,13,'#dce8f7','left',278);g.restore()
  }
  if(boss){const k=1-(warning%1),z=1+.5*(1-ease(k*4));g.save();g.translate(384,498);g.scale(z,z);g.beginPath();g.arc(0,0,33,0,TAU);g.fillStyle='#0a0f1ae0';g.fill();g.lineWidth=6;g.strokeStyle='#ffffff30';g.stroke();g.strokeStyle=c;g.beginPath();g.arc(0,0,33,-1.57,-1.57+TAU*(1-k));g.stroke();word(String(Math.max(1,Math.ceil(warning))),-2,2,42,60,'#ffffff',c);g.restore()}
  if(t<.2){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.5*(1-t/.2);g.fillStyle=c;g.fillRect(-12,82,474,718);g.restore()}
  g.restore()
 }
 return {versus,entrance}
})()
