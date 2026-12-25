// Border Rebote 0.19 • staged specials: pilot cut-in, full-screen show and a counted final blow.
// Keys: c0–c11 are cannon specials by ammunition family, p1–p16 are the purchased ones.
const cena=(()=>{
 const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>1-(1-clamp(k))**3,smooth=k=>{k=clamp(k);return k*k*(3-2*k)}
 const rnd=(a,b)=>a+Math.random()*(b-a),noise=i=>(Math.sin(i*127.1)*43758.5453%1+1)%1
 const INTRO=.95
 let now=null,parts=[],rings=[],flashes=[],total=0,debt=0,tally=null,quake=0,ex=225,px=225
 // colour, length, name, what the player reads
 const book={
  c0:['#ffb43a',2.3,'Um obus gigante sobe e explode no rival.'],c1:['#4fdcff',2.4,'Duas esferas de plasma se cruzam e se fundem no alvo.'],c2:['#ff6a1f',2.7,'Torrente de fogo que deixa o rival queimando.'],c3:['#c06bff',2.5,'Três feixes seguidos atravessam a blindagem.'],
  c4:['#ff5a4a',2.6,'Dezesseis mísseis sobem em leque e caem no rival.'],c5:['#6fd0ff',2.6,'Seis raios caem e apagam os tiros inimigos.'],c6:['#d6e2f4',2.8,'Uma serra enorme fica presa no rival, cortando.'],c7:['#9deaff',2.7,'Lanças de gelo caem e congelam os tiros por 2 s.'],
  c8:['#8dff3a',2.7,'Chuva ácida derrete a blindagem e segue corroendo.'],c9:['#ffd35c',2.3,'Cinco salvas de projéteis varrem o topo da arena.'],c10:['#ff4d6d',2.5,'A mira trava no rival e um único tiro o atravessa.'],c11:['#ff3b30',2.5,'Três lanças de energia empalam o rival.'],
  p1:['#ff3a2a',2.9],p2:['#63ff98',1.5],p3:['#4fb8ff',1.6],p4:['#ffc93c',3.1],p5:['#ffb03a',2.8],p6:['#63ff98',1.6],p7:['#ff7a2e',3.5],p8:['#b48bff',1.7],p9:['#9deaff',2.8],p10:['#ffb03a',1.7],p11:['#a24bff',3.6],p12:['#ffb52e',2.1],p13:['#ff5a22',3.3],p14:['#59a8ff',2.8],p15:['#ffd860',3.6],p16:['#59f0ff',1.6]}

 // --- Damage --------------------------------------------------------------------
 // A chief that changes phase mid-show is briefly immune. The rest lands afterwards.
 function deal(d,k=3){
  if(now?.demo){now.sum+=Math.round(d);return}
  if(bh<=0||state!=='play')return
  if(chief.immune()){debt+=d;return}
  const before=bh;armor=0;damage(d,k,k);const n=Math.max(0,before-bh);total+=n;if(now)now.sum+=n
 }
 function hitAt(size,power=1,v=146,u=ex){
  boomAt(u,v,size);ring(u,v,size*1.5,now.c,9*power);quake=Math.max(quake,9*power);mix.boom(power>1.2?2:1);mix.buzz(power>1.2?[50,30,90]:35)
  if(power>=1.3)flash(.2)
 }
 // --- Drawing pieces --------------------------------------------------------------
 const ring=(u,v,r,c,w=6,d=.7)=>rings.push({u,v,r,c,w,d,t:0}),flash=(d,c='#fffaf0')=>flashes.push({d,c,t:0})
 const booms=[]
 const boomAt=(u,v,z,d=.75)=>booms.push({u,v,z,d,t:0,r:Math.random()*TAU})
 function spray(u,v,n,c,speed=260,life=.8,grav=260,z=5){for(let i=0;i<n;i++){const a=Math.random()*TAU,s=speed*(.25+Math.random()*.75);parts.push({u,v,a:Math.cos(a)*s,b:Math.sin(a)*s,c:i%4?c:'#ffffff',t:0,d:life*(.5+Math.random()*.5),g:grav,z:z*(.5+Math.random())})}}
 function glow(u,v,r,c,k=1){if(r<=0||k<=0)return;const q=g.createRadialGradient(u,v,0,u,v,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.save();g.globalAlpha*=clamp(k);g.fillStyle=q;g.fillRect(u-r,v-r,r*2,r*2);g.restore()}
 function beam(u,top,base,w,c,k=1){
  if(k<=0||w<=0)return
  g.save();g.globalAlpha*=clamp(k);const q=g.createLinearGradient(u-w,0,u+w,0);q.addColorStop(0,c+'00');q.addColorStop(.3,c+'aa');q.addColorStop(.5,'#ffffff');q.addColorStop(.7,c+'aa');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(u-w,top,w*2,base-top);g.restore()
 }
 function bolt(u,v,a,b,c,seed,w=5,jag=26){
  g.save();g.lineCap=g.lineJoin='round';const n=11,pts=[];for(let i=0;i<=n;i++){const k=i/n,o=(i%n?1:0)*jag;pts.push([u+(a-u)*k+(noise(seed+i*3.1)-.5)*2*o,v+(b-v)*k+(noise(seed+i*7.7)-.5)*o])}
  for(const [z,s] of [[w*3,c+'55'],[w*1.4,c],[w*.5,'#ffffff']]){g.strokeStyle=s;g.lineWidth=z;g.beginPath();pts.forEach(p=>g.lineTo(...p));g.stroke()}
  for(let j=2;j<n;j+=3){const [q,r]=pts[j];g.strokeStyle=c;g.lineWidth=w*.5;g.beginPath();g.moveTo(q,r);g.lineTo(q+(noise(seed+j)-.5)*110,r+30+noise(seed+j*2)*50);g.stroke()}
  g.restore()
 }
 const sky=(c,k)=>{g.save();g.globalAlpha=k;const q=g.createLinearGradient(0,82,0,800);q.addColorStop(0,c);q.addColorStop(1,c+'22');g.fillStyle=q;g.fillRect(-10,82,470,728);g.restore()}
 const cue=(at,fn)=>now.cues.push({at,fn})
 const vfx=(i,u,v,w,h=w,r=0)=>tile(specialVfx,i,u,v,w,h,r)

 // --- Scenes: a list of timed blows and a painter ------------------------------------
 const make={
  c0(d){cue(.05,()=>{mix.play('super',0);quake=6;spray(px,610,26,'#ffb43a',240)});cue(1.15,()=>{deal(d,10);hitAt(230,1.5);spray(ex,150,70,'#ffb43a',430,1.1)});for(const i of [0,1,2])cue(1.4+i*.17,()=>hitAt(105,.6,130+i*22,ex+[-74,70,-10][i]))
   return t=>{if(t<1.15){const k=smooth(t/1.15),v=610-464*k,z=70+120*Math.sin(k*Math.PI*.8),u=px+(ex-px)*k;for(let i=1;i<9;i++)glow(u+(noise(i+t*9)-.5)*20,v+z*.4+i*19,30+i*5,'#ff8a2a',.6-i*.06);vfx(3,u,v,z,z*1.5,Math.sin(t*30)*.03)}}},
  c1(d){cue(.05,()=>mix.play('super',1));cue(1.35,()=>{deal(d,1);hitAt(240,1.4);spray(ex,150,60,'#4fdcff',420)});cue(1.6,()=>hitAt(150,.7))
   return t=>{if(t<1.35){const grow=ease(t/.45),k=smooth((t-.4)/.95);for(const s of [-1,1]){const pos=q=>[px+(ex-px)*q+s*Math.cos(q*Math.PI*2.5)*115*(1-q*.92),600-454*q],[u,v]=pos(k);for(let i=1;i<12;i++){const [a,b]=pos(Math.max(0,k-i*.022));glow(a,b,34-i*2,s<0?'#4fdcff':'#7affb0',.55-i*.04)}glow(u,v,72*grow,s<0?'#4fdcff':'#7affb0');glow(u,v,30*grow,'#ffffff');tile(perils,5,u,v,62*grow,62*grow,t*12*s)}if(k<.6)bolt(...[px-115*Math.cos(k*7.8),600-454*k],...[px+115*Math.cos(k*7.8),600-454*k],'#bff4ff',Math.floor(t*24),2,14)}
    else{const k=(t-1.35)/.6;if(k<1){g.save();g.translate(ex,146);for(const r of [.78,-.78]){g.save();g.rotate(r);beam(0,-420,420,40*(1-k),'#4fdcff',1-k);g.restore()}g.restore()}}}},
  c2(d){cue(.05,()=>mix.play('super',2));for(let i=0;i<10;i++)cue(.35+i*.15,()=>{deal(d/10,2);quake=Math.max(quake,5);if(i%3===0)hitAt(110,.5,146,ex+rnd(-40,40))});cue(1.9,()=>{if(!now.demo)embers=8;hitAt(190,1.1);spray(ex,150,44,'#ff7a1f',360,1,-120)})
   return t=>{sky('#5a1400',.32*clamp(t*4));if(t<2.1){const reach=ease(t/.4);for(let i=0;i<54;i++){const q=(i/54+t*1.7)%1;if(q>reach)continue;const w=16+100*q,u=px+(ex-px)*q+(noise(i*3)-.5)*w*1.3+Math.sin(t*14+i)*8,v=600-460*q;glow(u,v,24+48*q,i%3?'#ff6a1f':'#ffd23a',.5*(1-q*.35));if(i%2)sprite(2,0,u,v,30+44*q,46+56*q,.85)}glow(px,604,60,'#fff2b0')}}},
  c3(d){for(let i=0;i<3;i++){cue(.35+i*.55,()=>{mix.play('rail');mix.play('super',3);deal(d/3,3);hitAt(150+i*45,.9+i*.3);spray(ex,150,30,'#c06bff',380);now.b=now.t})}
   return t=>{sky('#1c0538',.4);for(let i=0;i<3;i++){const a=.35+i*.55,u=ex+[-46,46,0][i],q=t-a;if(q<0&&q>-.35){g.save();g.globalAlpha=.8;g.strokeStyle='#ff6bff';g.lineWidth=2;g.setLineDash([12,8]);g.beginPath();g.moveTo(px+[-20,20,0][i],600);g.lineTo(u,90);g.stroke();g.restore();glow(px,600,50*(1+q/.35),'#c06bff')}else if(q>=0&&q<.42){const k=1-q/.42;beam(u,82,612,(58+i*26)*k,'#b04bff',k);for(let j=0;j<7;j++){const v=590-((q*2600+j*85)%510);g.save();g.globalAlpha=k;g.strokeStyle='#e9c8ff';g.lineWidth=3;g.beginPath();g.ellipse(u,v,(58+i*20)*k,12*k,0,0,TAU);g.stroke();g.restore()}}}}},
  c4(d){cue(.02,()=>mix.play('super',4));for(let i=0;i<16;i++)cue(1.05+i*.075,()=>{deal(d/16,4);boomAt(ex+rnd(-85,85),146+rnd(-30,34),rnd(70,120),.6);quake=Math.max(quake,6);mix.boom(0)});cue(2.25,()=>{hitAt(220,1.3);spray(ex,150,50,'#ff8a4a',400)})
   return t=>{for(let i=0;i<16;i++){const a=.1+i*.04,b=1.05+i*.075,q=(t-a)/(b-a);if(q<0||q>1)continue;const s=(i%2?1:-1)*(.3+.7*i/15),path=q=>{const w=1-q;return [w*w*w*px+3*w*w*q*(px+s*330)+3*w*q*q*(ex+s*250)+q*q*q*ex,w*w*w*600+3*w*w*q*520+3*w*q*q*230+q*q*q*150]},[u,v]=path(q),[m,n]=path(Math.min(1,q+.02));for(let j=1;j<8;j++){const [r,o]=path(Math.max(0,q-j*.025));glow(r,o,15-j*1.4,'#ffb070',.7-j*.08)}tile(pack,8,u,v,42,42,Math.atan2(m-u,-(n-v)))}}},
  c5(d){cue(0,()=>{mix.play('super',5);if(!now.demo)for(const s of shots)if(s.w>0){s.dead=true;burst(s.x,s.y,ice,4)}laser=0});for(let i=0;i<6;i++)cue(.55+i*.27,()=>{now.hits.push([now.t,rnd(-70,70),i]);deal(d/6,5);hitAt(130+i*14,i===5?1.4:.8,146,ex);mix.play('rail');spray(ex,150,16,'#9fe4ff',330)})
   return t=>{sky('#030b1e',.62*clamp(t*3)*clamp((2.5-t)*2));for(let i=0;i<11;i++){const u=i*46+Math.sin(t*.8+i)*18;glow(u,104+12*Math.sin(i*2+t),78,'#3c4c70',.85*clamp(t*3));glow(u+20,88,56,'#6f83b0',.5*clamp(t*3))}for(const [a,o,i] of now.hits){const q=(t-a)/.3;if(q<1){g.save();g.globalAlpha=1-q;bolt(ex+o*2.4,84,ex,150,'#6fd0ff',i*31+Math.floor(q*5),9,34);bolt(ex,150,ex+o*3,620,'#6fd0ff',i*17+Math.floor(q*5),4,40);g.restore()}}}},
  c6(d){cue(.05,()=>mix.play('super',6));for(let i=0;i<9;i++)cue(.85+i*.15,()=>{deal(d/9,6);quake=Math.max(quake,8);spray(ex+rnd(-40,40),165,18,i%2?'#ffd35c':'#ffffff',430,.6,520,4);if(i%3===0)mix.play('danger','saw')});cue(2.3,()=>{hitAt(210,1.3);if(!now.demo)impact(1,bx,146,160)})
   return t=>{const k=smooth(t/.8),out=clamp((t-2.25)/.4),u=px+(ex-px)*k,v=610-430*k+(k>=1?Math.sin(t*50)*4:0)-out*230,z=70+190*ease(t/.7);if(out<1){g.save();g.globalAlpha=1-out;for(let i=1;i<5;i++){g.save();g.globalAlpha*=.16;tile(perils,0,u,v+i*13*(1-k),z,z,t*26-i*.2);g.restore()}glow(u,v,z*.75,'#ffc36a',.5);tile(perils,0,u,v,z,z,t*26);g.restore()}}},
  c7(d){cue(.05,()=>mix.play('super',7));for(let i=0;i<8;i++)cue(.6+i*.17,()=>{deal(d/8,7);boomAt(ex+rnd(-60,60),150,90,.5);spray(ex,150,14,'#d8f7ff',300,.8);quake=Math.max(quake,6);mix.play('clang')});cue(2.05,()=>{if(!now.demo)iceTime=Math.max(iceTime,time+2.2);hitAt(210,1.2);spray(ex,150,60,'#aef0ff',420,1.1)})
   return t=>{sky('#0b3a5c',.42*clamp(t*3));g.save();g.lineCap='round';for(let i=0;i<70;i++){const s=520+noise(i)*420,u=(noise(i*2)*560+t*s)%560-50,v=90+(noise(i*5)*640+t*s*.5)%640;g.globalAlpha=.25+.5*noise(i*9);g.strokeStyle='#e6fbff';g.lineWidth=1+2*noise(i*4);g.beginPath();g.moveTo(u,v);g.lineTo(u-26,v-13);g.stroke()}g.restore();for(let i=0;i<8;i++){const q=(t-.25-i*.17)/.35;if(q>0&&q<1)vfx(4,ex+(i%2?1:-1)*(110-i*8)*(1-q),-30+185*q*q+82*(1-q),62,104,(i%2?1:-1)*.25*(1-q))}const f=clamp((t-.6)/1.3)*clamp((2.7-t)*3);if(f>0){g.save();g.globalAlpha=.75*f;for(let i=0;i<7;i++){const a=i*TAU/7;tile(pack,11,ex+Math.cos(a)*48,146+Math.sin(a)*42,46,58,a+1.57)}glow(ex,146,85,'#bff3ff');g.restore()}}},
  c8(d){cue(.05,()=>mix.play('super',8));cue(.75,()=>{hitAt(200,1.1);spray(ex,130,60,'#8dff3a',340,1.2,520,8)});for(let i=0;i<8;i++)cue(.75+i*.17,()=>{deal(d/8,8);quake=Math.max(quake,4);if(i%2)mix.play('danger','pool')});cue(2.1,()=>{if(!now.demo){acid=12;armor=0;front.status(1)}hitAt(150,.8)})
   return t=>{sky('#123a00',.38*clamp(t*3));if(t<.75){const k=smooth(t/.75);glow(px+(ex-px)*k,600-460*k,90,'#8dff3a',.8);tile(perils,6,px+(ex-px)*k,600-460*k,120,120,t*5)}else{const k=clamp((t-.75)/.3)*clamp((2.7-t)*3);g.save();g.globalAlpha=k;for(let i=0;i<34;i++){const q=(noise(i)+t*(.9+noise(i*3)*.6))%1,u=ex+(noise(i*7)-.5)*230,v=88+q*150;g.fillStyle=i%3?'#7cf02e':'#d6ff7a';g.beginPath();g.ellipse(u,v,4+noise(i)*5,13+noise(i*2)*12,0,0,TAU);g.fill()}tile(perils,6,ex,168,190+8*Math.sin(t*9),96);for(let i=0;i<6;i++)glow(ex+(i-2.5)*34,176+((t*70+i*23)%74),13,'#b6ff57',.9);g.restore()}}},
  c9(d){for(let i=0;i<5;i++)cue(.2+i*.3,()=>{now.hits.push([now.t,i]);mix.play('super',9);quake=Math.max(quake,8);glow(px,590,120,'#fff0b0')});for(let i=0;i<5;i++)cue(.42+i*.3,()=>{deal(d/5,9);for(let j=0;j<4;j++)boomAt(ex+rnd(-120,120),rnd(110,190),rnd(60,105),.5);mix.boom(i===4?1:0)});cue(1.75,()=>{hitAt(230,1.3)})
   return t=>{for(const [a,i] of now.hits){const q=(t-a)/.26;if(q>1.3)continue;glow(px,596,110*(1-q*.7),'#ffe08a',1-q*.7);for(let j=-6;j<=6;j++){const r=j*.105+(i%2?.05:-.05),l=q*560,u=px+Math.sin(r)*l,v=600-Math.cos(r)*l;if(v<86)continue;g.save();g.translate(u,v);g.rotate(r);g.globalAlpha=1;const f=g.createLinearGradient(0,-20,0,70);f.addColorStop(0,'#ffffff');f.addColorStop(.3,'#ffd35c');f.addColorStop(1,'#ffd35c00');g.fillStyle=f;g.fillRect(-5,-20,10,90);g.restore()}}}},
  c10(d){cue(.1,()=>mix.play('warn'));cue(.5,()=>mix.play('warn'));cue(.9,()=>mix.play('warn'));cue(1.3,()=>{mix.play('super',10);mix.play('rail');deal(d,10);hitAt(250,1.7);flash(.4);spray(ex,150,80,'#ff4d6d',520,1)})
   return t=>{sky('#000000',.72*clamp(t*4)*clamp((2.4-t)*3));if(t<1.3){const k=ease(t/1.1),z=230-168*k,s=(1-k)*70;const u=ex+Math.sin(t*7)*s,v=146+Math.cos(t*5)*s*.6;glow(u,v,z*1.2,'#ff4d6d',.35);g.save();g.translate(u,v);g.strokeStyle=k>.97?'#ffffff':'#ff4d6d';g.lineWidth=4;g.beginPath();g.arc(0,0,z,0,TAU);g.stroke();g.rotate(t*2.4*(1-k));g.lineWidth=7;for(let i=0;i<4;i++){g.rotate(TAU/4);g.beginPath();g.moveTo(0,-z-16);g.lineTo(0,-z*.45);g.stroke()}g.beginPath();g.arc(0,0,5,0,TAU);g.fillStyle='#ff4d6d';g.fill();g.restore();g.save();g.strokeStyle='#ff4d6d88';g.lineWidth=2;g.beginPath();g.moveTo(px,600);g.lineTo(u,v);g.stroke();g.restore();if(k>.97)label('ALVO TRAVADO',ex,262,19,red,5)}
    else{const q=(t-1.3)/.7;if(q<1){g.save();g.translate(px,606);g.rotate(Math.atan2(ex-px,460));beam(0,-640,0,70*(1-q),'#ff4d6d',1-q);g.restore();g.save();g.globalAlpha=1-q;g.strokeStyle='#ffffff';g.lineWidth=2.5;for(let i=0;i<11;i++){const a=i*.571;g.beginPath();g.moveTo(ex,146);for(let j=1;j<5;j++)g.lineTo(ex+Math.cos(a+(noise(i*j)-.5)*.35)*j*95*ease(q*3),146+Math.sin(a+(noise(i+j*4)-.5)*.35)*j*95*ease(q*3));g.stroke()}g.restore()}}}},
  c11(d){cue(.05,()=>mix.play('super',11));for(let i=0;i<3;i++)cue(.95+i*.32,()=>{deal(d/3,4);hitAt(165+i*30,.9+i*.3,146,ex+[-44,44,0][i]);spray(ex+[-44,44,0][i],150,26,'#ff5a3a',360)})
   return t=>{sky('#3a0500',.3);for(let i=0;i<3;i++){const s=[-1,1,0][i],b=.95+i*.32,q=clamp((t-.1)/.5),h=clamp((t-(b-.22))/.22),u=(px+s*74)*(1-h)+(ex+s*44)*h,v=600-60*ease(q)*(1-h)-(454-60)*h*h-(h?60*h:0),gone=clamp((t-b-.55)/.4);if(gone>=1)continue;g.save();g.globalAlpha=q*(1-gone);glow(u,v,72,'#ff3b30',.7);if(h>0)for(let j=1;j<7;j++)glow(u,v+j*24,30-j*3,'#ff6a4a',.6-j*.08);tile(perils,1,u,v,96*ease(q),130*ease(q),Math.PI);g.restore()}}},

  p1(d){cue(.05,()=>mix.play('ultimate',1));for(let i=0;i<3;i++)cue(.85+i*.55,()=>{deal(d/3,3);now.b=now.t;hitAt(170+i*45,1+i*.3);mix.play('rail');spray(ex,150,34,'#ff6a4a',420)})
   return t=>{sky('#2a0505',.45);const lock=clamp(t/.7);g.save();g.translate(ex,150);g.scale(1,.55);g.strokeStyle='#ff5a4a';for(let i=0;i<3;i++){g.save();g.rotate(t*(i%2?2:-2.6));g.lineWidth=5-i;g.setLineDash([30,16]);g.beginPath();g.arc(0,0,(210-150*lock)*(1-i*.24)+36,0,TAU);g.stroke();g.restore()}g.restore();if(t<.85)beam(ex,82,150,5,'#ff3a2a',.8);if(now.b!=null){const q=(t-now.b)/.5;if(q<1)beam(ex,60,90+ease(q*5)*640,120*(1-q)+14,'#ff3a2a',1-q*.6),glow(ex,172,120*(1-q)+20,'#ffd0b0',1-q)}}},
  p4(d){cue(.02,()=>mix.play('ultimate',4));for(let i=0;i<8;i++)cue(1.05+i*.16,()=>{deal(d/8,2);boomAt(40+((i*157)%380),130+(i%3)*34,rnd(120,175),.75);if(i%2)boomAt(ex+rnd(-30,30),146,130);quake=Math.max(quake,10);mix.boom(i%3===2?1:0)});cue(2.4,()=>{hitAt(260,1.5)})
   return t=>{for(let j=0;j<3;j++){const k=(t-.15-j*.22)/1.45;if(k<0||k>1)continue;const u=[118,332,225][j]+Math.sin(k*3+j)*16,v=860-900*k,z=150;g.save();g.globalAlpha=.3;g.fillStyle='#000';g.beginPath();g.ellipse(u+26,v+44,z*.4,z*.3,0,0,TAU);g.fill();g.restore();for(let i=1;i<7;i++)for(const s of [-1,1])glow(u+s*17,v+44+i*21,20-i*1.6,i<3?'#ffb03a':'#8f98a8',.8-i*.1);vfx(0,u,v,z,z,Math.sin(k*5+j)*.12);if(v<520&&v>90)for(let i=0;i<3;i++){const q=(t*2.4+i/3)%1;tile(perils,2,u+(ex-u)*q*.6,v+(130-v)*q,26,26,t*9)}}}},
  p5(d){cue(.02,()=>mix.play('ultimate',5));for(let i=0;i<3;i++)cue(.95+i*.52,()=>{deal(d/3,10);hitAt(200+i*30,1.1+i*.2,146,ex+[-34,34,0][i]);spray(ex,150,40,'#ffb03a',430)})
   return t=>{for(let i=0;i<3;i++){const b=.95+i*.52,u=ex+[-34,34,0][i],q=(t-(b-.55))/.55,m=clamp((t-(b-.8))/.25);if(t<b&&m>0){g.save();g.globalAlpha=m;g.strokeStyle=red;g.lineWidth=4;g.beginPath();g.arc(u,150,66-30*m+6*Math.sin(t*20),0,TAU);g.stroke();g.beginPath();g.moveTo(u-50,150);g.lineTo(u+50,150);g.moveTo(u,100);g.lineTo(u,200);g.stroke();g.restore()}if(q>0&&q<1){const v=-120+270*q*q,z=100+30*(1-q);for(let j=1;j<6;j++)glow(u,v-j*24,26-j*3,'#ffb070',.7-j*.1);vfx(3,u,v,z*.7,z,Math.PI)}}if(t<.6){for(let i=0;i<3;i++){const q=(t-i*.16)/.3;if(q>0&&q<1){glow(px,600-q*600,40,'#ffd08a');vfx(3,px+(i-1)*24,600-q*640,40,62)}}}}},
  p7(d){cue(.02,()=>mix.play('ultimate',7));cue(.9,()=>{flash(.75);deal(d,2);hitAt(300,2);quake=22;ring(ex,146,640,'#ffffff',22,1.1);ring(ex,146,520,'#ff9a3a',14,1.3);spray(ex,150,110,'#ff9a3a',560,1.5);mix.boom(2);if(!now.demo)for(const s of shots)if(s.w>0)s.dead=true});cue(1.5,()=>mix.boom(1))
   return t=>{if(t<.9){const q=t/.9,v=-80+226*q*q;sky('#000000',.35*q);for(let i=1;i<7;i++)glow(ex,v-i*24,26-i*2,'#ffcf8a',.7-i*.09);tile(pack,8,ex,v,86,86,Math.PI);if(Math.sin(t*26)>0)label('!',ex,235,46,red,7)}
    else{const q=clamp((t-.9)/2.3),k=ease(q*1.5),f=clamp((3.5-t)*1.6);sky('#ff7a1a',.38*(1-q));g.save();g.globalAlpha=f;for(let i=0;i<16;i++){const a=i*TAU/16+t*.5,r=(70+75*k)*(.62+.38*noise(i));glow(ex+Math.cos(a)*r*1.25,182-120*k*.3+Math.sin(a)*r*.52,62+44*k,i%3?'#c2451a':'#5b3a3a',.75)}for(let i=0;i<8;i++)glow(ex+(noise(i*3+Math.floor(t*4))-.5)*34,210+i*28*k,38+i*5,i%2?'#e2701f':'#6a4540',.7);glow(ex,165,130*(1-q)+44,'#fff0b0',1-q*.55);g.restore()}}},
  p9(d){cue(.02,()=>mix.play('ultimate',9));for(let i=0;i<6;i++)cue(.55+i*.3,()=>{deal(d/6,7);hitAt(120+i*14,i===5?1.4:.7,150,ex+[-50,42,-18,58,-40,0][i]);spray(ex,150,24,'#cdf5ff',360,.9);mix.play('clang')});cue(2.2,()=>{if(!now.demo)frozen=Math.max(frozen,time+5)})
   return t=>{sky('#0a2f4e',.45*clamp(t*3));for(let i=0;i<6;i++){const b=.55+i*.3,q=(t-(b-.42))/.42,u=ex+[-50,42,-18,58,-40,0][i];if(q>0&&q<1){const v=-130+280*q*q;glow(u,v-40,60,'#9deaff',.6);vfx(4,u,v,98,158)}else if(q>=1&&t<b+.7){g.save();g.globalAlpha=1-(t-b)/.7;vfx(4,u,150,98*.8,120);g.restore()}}for(let i=0;i<40;i++){const q=(noise(i)+t*1.5)%1;g.save();g.globalAlpha=.7;g.fillStyle='#e9fbff';g.beginPath();g.arc(noise(i*3)*450+q*30,90+q*620,1.5+noise(i*7)*4,0,TAU);g.fill();g.restore()}}},
  p11(d){cue(.02,()=>mix.play('ultimate',11));cue(2.55,()=>{const n=now.demo?6:shots.filter(s=>s.w>0&&!s.dead).length;if(!now.demo)for(const s of shots)if(s.w>0)s.dead=true;deal(d+Math.min(80,n*10),6);flash(.5,'#e9d0ff');hitAt(300,1.9);ring(225,300,560,'#c98bff',18,1);spray(ex,160,100,'#b56bff',540,1.3)})
   return t=>{const k=ease(t/.8),c=clamp((t-2.15)/.4),z=(110+190*k)*(1-.92*c),v=330-110*smooth(t/2.4);sky('#0a0018',.68*clamp(t*2.5)*clamp((3.4-t)*2));if(t<2.55){g.save();g.translate(225,v);for(let i=0;i<46;i++){const q=1-(noise(i)+t*.75)%1,r=70+q*330,a=i*2.4+t*2.6+(1-q)*4;g.globalAlpha=.7*(1-q);g.strokeStyle=i%3?'#a865ff':'#f0dcff';g.lineWidth=2+2*noise(i*2);g.beginPath();g.arc(0,0,r,a,a+.34);g.stroke()}g.restore();glow(225,v,z*.95,'#8a3aff',.7);vfx(8+Math.floor(t*10)%4,225,v,z*1.35,z*1.35,t*3.2);g.save();g.globalAlpha=.55;g.strokeStyle='#d8b0ff';g.lineWidth=3;g.setLineDash([10,9]);g.lineDashOffset=t*160;g.beginPath();g.moveTo(ex,160);g.quadraticCurveTo(ex+60,230,225,v);g.stroke();g.restore()}if(!now.demo&&t<2.5)for(const s of shots)if(s.w>0&&!s.dead){s.x+=(225-s.x)*.05;s.y+=(v-s.y)*.05}}},
  p13(d){cue(.02,()=>mix.play('ultimate',13));for(let i=0;i<9;i++)cue(.7+i*.23,()=>{deal(d/9,2);const u=i===8?ex:i%2?ex+rnd(-30,30):60+(i*139)%340;boomAt(u,150+(i%3)*30,i===8?270:rnd(130,180));quake=Math.max(quake,i===8?18:9);mix.boom(i===8?2:i%2);spray(u,150,20,'#ff7a2a',360);if(i===8){flash(.4);ring(ex,146,420,'#ff8a3a',14,.9)}})
   return t=>{sky('#4a0d00',.5*clamp(t*2.5)*clamp((3.2-t)*2));for(let i=0;i<9;i++){const b=.7+i*.23,q=(t-(b-.6))/.6;if(q<0||q>1)continue;const u=i%2||i===8?ex:60+(i*139)%340,z=i===8?230:120+noise(i)*46,a=u+210*(1-q),v=-140+300*q;for(let j=1;j<7;j++)glow(a+j*20,v-j*29,z*.3-j*3,'#ff8a2a',.65-j*.09);vfx(5,a,v,z,z*1.15,.6)}for(let i=0;i<26;i++){const q=(noise(i)+t*.6)%1;glow(noise(i*5)*450,780-q*700,5+noise(i)*5,'#ffb04a',.9*(1-q))}}},
  p14(d){cue(.02,()=>{mix.play('ultimate',14);if(!now.demo)for(const s of shots)if(s.w>0){s.dead=true;burst(s.x,s.y,ice,3)}});for(let i=0;i<4;i++)cue(.75+i*.45,()=>{now.hits.push([now.t,i]);deal(d/4,5);hitAt(150+i*30,.9+i*.2);mix.play('rail');spray(ex,150,26,'#8fd0ff',420)})
   return t=>{sky('#020a22',.6*clamp(t*3));const p=[[26,190],[424,190],[26,560],[424,560]],k=clamp(t/.5);p.forEach(([u,v],i)=>{glow(u,v,58*k*(1+.15*Math.sin(t*22+i)),'#59a8ff');glow(u,v,22*k,'#ffffff');const [a,b]=p[(i+1)%4===0?0:[1,3,0,2][i]];if(t>.4)bolt(u,v,a,b,'#59a8ff',i*9+Math.floor(t*16),2.4,18)});for(const [a,i] of now.hits){const q=(t-a)/.38;if(q<1){g.save();g.globalAlpha=1-q;p.forEach(([u,v],j)=>bolt(u,v,ex,146,'#59a8ff',i*13+j*7+Math.floor(q*6),7,32));g.restore()}}}},
  p15(d){cue(.02,()=>mix.play('ultimate',15));for(let i=0;i<3;i++)cue(1.35+i*.6,()=>{if(!now.demo){armor=0;for(const s of shots)if(s.w>0)s.dead=true}deal(d/3,3);if(i===2)flash(.45);hitAt(220+i*60,1.2+i*.4);ring(225,250,300+i*170,i%2?'#ffffff':'#ffd860',20,1);spray(225,250,44,'#ffd860',560,1.2);now.w=now.t})
   return t=>{const k=ease(t/1.3),v=250,z=30+100*k+(now.w!=null?90*(1-clamp((t-now.w)/.5)):0)+6*Math.sin(t*30),f=clamp((3.5-t)*2);sky('#1a0b00',.62*clamp(t*2)*f);g.save();g.globalAlpha=f;if(t<1.3)for(let i=0;i<34;i++){const q=1-(noise(i)+t*.9)%1,a=i*2.4;glow(225+Math.cos(a)*q*330,v+Math.sin(a)*q*330,7,'#ffd860',1-q)}g.save();g.translate(225,v);for(let i=0;i<14;i++){g.rotate(TAU/14);g.save();g.rotate(t*.5*(i%2?1:-1));const q=g.createLinearGradient(0,0,0,-z*2.6);q.addColorStop(0,'#fff3b0cc');q.addColorStop(1,'#ffb52e00');g.fillStyle=q;g.beginPath();g.moveTo(-z*.13,0);g.lineTo(0,-z*(2.1+.5*Math.sin(t*9+i)));g.lineTo(z*.13,0);g.fill();g.restore()}g.restore();glow(225,v,z*2.1,'#ffb52e',.85);glow(225,v,z*1.25,'#fff3c0');glow(225,v,z*.75,'#ffffff');g.restore()}},

  p2(){cue(0,()=>{mix.play('ultimate',2)});cue(.5,()=>{ring(px,660,190,'#63ff98',12);spray(px,650,40,'#8dffb4',240,1.2,-260)});return t=>pillar(t,'#63ff98')},
  p6(){cue(0,()=>mix.play('ultimate',6));cue(.95,()=>{ring(px,640,150,'#63ff98',9);spray(px,620,26,'#8dffb4',200,1,-200)});return t=>{pillar(t-.5,'#63ff98');const k=ease(t/.9),u=480-(480-px)*k,v=90+480*k;glow(u,v+20,90,'#63ff98',.5);vfx(1,u,v,190-90*k,190-90*k,Math.sin(t*9)*.12)}},
  p3(){cue(0,()=>{mix.play('ultimate',3);if(!now.demo){for(const s of shots)if(s.w>0){s.dead=true;burst(s.x,s.y,ice,3)}laser=0}});cue(.8,()=>{ring(225,510,420,'#4fb8ff',12);quake=9;mix.play('clang')});return t=>{sky('#04204a',.35);for(let r=0;r<4;r++)for(let i=-1;i<10;i++){const u=i*52+(r%2)*26+10,v=462+r*45,q=clamp((t-.05-Math.abs(u-225)*.0022-r*.05)/.3);if(!q)continue;const z=30*ease(q),y=v-260*(1-ease(q));g.save();g.globalAlpha=.9*q;g.beginPath();for(let j=0;j<6;j++)g.lineTo(u+z*Math.sin(j*Math.PI/3),y+z*Math.cos(j*Math.PI/3));g.closePath();g.fillStyle=q<1?'#ffffff':'#1f9dff66';g.fill();g.strokeStyle='#aef0ff';g.lineWidth=3;g.stroke();g.restore()}}},
  p8(){cue(0,()=>mix.play('ultimate',8));cue(.75,()=>{ring(225,390,520,'#c9a8ff',16,1);flash(.25,'#d8c4ff')});return t=>{const f=clamp(t*3)*clamp((1.7-t)*3),k=smooth(t/1.1);sky('#12063a',.55*f);g.save();g.globalAlpha=f;g.translate(225,380);g.strokeStyle='#cdb4ff';g.lineWidth=7;g.beginPath();g.arc(0,0,165,0,TAU);g.stroke();for(let i=0;i<12;i++){g.save();g.rotate(i*TAU/12);g.fillStyle='#e9dcff';g.fillRect(-3,-158,6,i%3?16:30);g.restore()}for(const [l,w,s] of [[132,8,9],[88,11,2.2]]){g.save();g.rotate(s*(1-(1-k)**2));g.fillStyle='#ffffff';g.fillRect(-w/2,-l,w,l);g.restore()}g.beginPath();g.arc(0,0,12,0,TAU);g.fill();g.restore();if(t>.8)label('TEMPO PARADO',225,590,25,'#e3d2ff',6)}},
  p10(){cue(0,()=>mix.play('ultimate',10));for(const i of [0,1])cue(.6+i*.25,()=>{const u=i?346:104;quake=11;mix.boom(1);ring(u,560,130,'#ffb03a',9);spray(u,570,26,'#cdb089',260,.7,300,7)});return t=>{for(const i of [0,1]){const u=i?346:104,q=clamp((t-.15-i*.25)/.45),v=-60+596*q*q;if(t<.15+i*.25)continue;if(q<1)for(let j=1;j<6;j++)glow(u,v-40-j*20,24-j*3,'#ffb070',.7);vfx(2,u,v,q<1?104:84,q<1?104:84,q<1?0:Math.sin(t*12)*.25)}}},
  p12(){cue(0,()=>mix.play('ultimate',12));cue(.85,()=>{flash(.3,'#ffe6a0');ring(px,640,380,'#ffb52e',16,1);spray(px,600,70,'#ffb52e',420,1.4,-160);quake=11});return t=>{const f=clamp(t*3)*clamp((2.1-t)*2.4),k=ease(t/1.3);sky('#3a1500',.5*f);g.save();g.globalAlpha=f;const v=640-330*k,z=120+300*k,flap=1+.09*Math.sin(t*13);glow(225,v,z*.8,'#ff9a2a',.75);for(let i=0;i<26;i++){const q=(noise(i)+t*.9)%1;glow(px+(noise(i*3)-.5)*260*q,650-q*430,18*(1-q)+4,i%2?'#ff8a1f':'#ffe07a',1-q)}vfx(7,225,v,z*flap,z*.94);g.restore()}},
  p16(){cue(0,()=>mix.play('ultimate',16));for(const i of [0,1,2])cue(.35+i*.25,()=>{mix.play('clang');ring(px+Math.cos(i*2.094-1.57)*92,640+Math.sin(i*2.094-1.57)*80,70,'#59f0ff',7,.5)});cue(1.15,()=>{ring(px,650,230,'#aef9ff',12);flash(.16,'#c8fbff')});return t=>{sky('#022c38',.4*clamp(t*4)*clamp((1.6-t)*3));for(let i=0;i<3;i++){const q=clamp((t-.1-i*.25)/.25),a=i*2.094-1.57+t*1.4,r=92*(1-clamp((t-1.05)/.35)*.45)+240*(1-ease(q)),z=(104-clamp((t-1.05)/.35)*58)*ease(q);if(q)glow(px+Math.cos(a)*r,650+Math.sin(a)*r*.9,z*.8,'#59f0ff',.5),vfx(6,px+Math.cos(a)*r,650+Math.sin(a)*r*.9,z)}}}}
 function pillar(t,c){if(t<=0)return;const k=clamp(t*3)*clamp((1.5-t)*2.4);beam(px,82,700,78*k,c,.75*k);for(let i=0;i<16;i++){const q=(noise(i)+t*1.1)%1,u=px+(noise(i*4)-.5)*130,v=700-q*480,z=9+noise(i)*12;g.save();g.globalAlpha=k*Math.sin(q*Math.PI);rect(u-z,v-z/3,z*2,z*.66,c,2);rect(u-z/3,v-z,z*.66,z*2,c,2);g.restore()}}

 // --- Flow -------------------------------------------------------------------------
 // done runs when the show ends, for specials that go on during the duel.
 function play(key,name,iconId,damageTotal,done=null,demo=false){
  const quick=!demo&&mix.prefs.scene===false
  ex=demo?225:bx;px=demo?225:x;parts=[];rings=[];flashes=[];booms.length=0;total=0;quake=0
  now={key,name,iconId,done,demo,c:book[key][0],len:book[key][1],t:0,i:0,intro:quick?.28:INTRO,rate:quick?1.5:1,cues:[],hits:[],sum:0,b:null,w:null}
  now.draw=make[key](damageTotal);now.cues.sort((a,b)=>a.at-b.at)
  mix.play('gather');mix.buzz(30)
 }
 function flow(real){
  if(tally&&(tally.t+=real)>1.5)tally=null
  if(debt&&state==='play'&&!now&&!chief.immune()){const d=debt;debt=0;damage(d,3,3,true)}
  const pace=foeFlow(real);if(!now)return pace
  if(!now.demo&&state!=='play'){if(state!=='paused')now=null;return state==='paused'?0:1}
  real*=now.rate
  if(now.i<now.intro){now.i+=real;if(now.i>=now.intro){ex=now.demo?225:bx;px=now.demo?225:x;mix.play('release')}return 0}
  now.t+=real;if(!now.demo)px+=(x-px)*Math.min(1,real*9),ex+=(bx-ex)*Math.min(1,real*9)
  while(now.cues.length&&now.cues[0].at<=now.t)now.cues.shift().fn()
  for(const p of parts){p.t+=real;p.u+=p.a*real;p.v+=p.b*real;p.b+=p.g*real}parts=parts.filter(p=>p.t<p.d)
  for(const r of rings)r.t+=real;rings=rings.filter(r=>r.t<r.d)
  for(const f of flashes)f.t+=real;flashes=flashes.filter(f=>f.t<f.d)
  for(const b of booms)b.t+=real;for(let i=booms.length;i--;)if(booms[i].t>=booms[i].d)booms.splice(i,1)
  quake*=Math.exp(-real*5)
  if(now.t>=now.len){
   const n=now;now=null;if(n.sum>=1)tally={v:Math.round(n.sum),c:n.c,t:0,u:ex};n.done?.()
   return 1
  }
  // The duel crawls while the show plays, so nothing is missed.
  return now.demo?1:.1
 }
 const shakeBy=()=>now&&mix.prefs.shake?[(Math.random()-.5)*quake,(Math.random()-.5)*quake]:[0,0]
 // Drawn in the arena, below the HUD.
 function paint(){
  if(now&&now.i>=now.intro){
   g.save();g.beginPath();g.rect(-10,82,470,728);g.clip();const [a,b]=shakeBy();g.translate(a,b)
   g.save();g.globalAlpha=.34*clamp(now.t*5)*clamp((now.len-now.t)*4);g.fillStyle='#040914';g.fillRect(-20,82,490,728);g.restore()
   if(now.key[0]==='c'||['p1','p5','p9','p14','p15'].includes(now.key)){if(now.demo||bh>0)tank(ex,146,boss?112:96,enemy,Math.PI,quake>9?1:0)}
   // Beams and bolts read better on top of their own blasts.
   for(const o of booms){const k=o.t/o.d;g.save();g.globalAlpha=1-k*k;glow(o.u,o.v,o.z*.8*(1-k*.4),'#ffd9a0',.7);vfx(12+Math.min(3,Math.floor(k*4)),o.u,o.v,o.z*(.7+.6*k),o.z*(.7+.6*k),o.r);g.restore()}
   g.save();now.draw(now.t);g.restore()
   for(const r of rings){const k=ease(r.t/r.d);g.save();g.globalAlpha=1-k;g.strokeStyle=r.c;g.lineWidth=r.w*(1-k)+1;g.beginPath();g.arc(r.u,r.v,r.r*k,0,TAU);g.stroke();g.restore()}
   g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const p of parts){const k=1-p.t/p.d;g.globalAlpha=k;g.strokeStyle=p.c;g.lineWidth=p.z*k;g.beginPath();g.moveTo(p.u,p.v);g.lineTo(p.u-p.a*.045,p.v-p.b*.045);g.stroke()}g.restore()
   for(const f of flashes){g.save();g.globalAlpha=(f.d>.6?.7:.32)*(1-f.t/f.d)**1.6;g.fillStyle=f.c;g.fillRect(-20,60,490,760);g.restore()}
   if(now.t<.9){g.save();g.globalAlpha=clamp((.9-now.t)*4);label(now.name,225,398,Math.min(31,560/now.name.length),now.c,7);g.restore()}
   if(now.sum>=1){label('-'+Math.round(now.sum),Math.max(95,Math.min(355,ex)),238,34+5*Math.sin(now.t*30)*clamp(quake/9),gold,7)}
   g.restore()
  }
  if(tally){const k=tally.t/1.5;g.save();g.globalAlpha=k>.7?(1-k)/.3:1;label('-'+tally.v,Math.max(95,Math.min(355,tally.u)),238-26*k,46*(k<.12?1.5-k*4:1),gold,8);label('DANO TOTAL',Math.max(95,Math.min(355,tally.u)),272-26*k,14,white,5);g.restore()}
 }
 // Cut-in over everything: speed lines, pilot, icon and name.
 function cover(){
  foeCover()
  if(!now||now.i>=now.intro)return
  const k=now.i/now.intro,a=ease(k/.28),o=clamp((1-k)/.16),c=now.c
  g.save();g.globalAlpha=.8*a*o;g.fillStyle='#030812';g.fillRect(0,0,450,800);g.globalAlpha=o
  g.translate(0,400);g.rotate(-.13);const h=122*a*o;g.save();g.beginPath();g.rect(-60,-h,580,h*2);g.clip()
  const q=g.createLinearGradient(-60,0,520,0);q.addColorStop(0,c);q.addColorStop(.5,'#0d1d33');q.addColorStop(1,c);g.fillStyle=q;g.fillRect(-60,-h,580,h*2)
  for(let i=0;i<26;i++){const u=560-((noise(i)*760+now.i*1500*(.6+noise(i*3)))%760);g.globalAlpha=.16+.3*noise(i*5);g.fillStyle='#ffffff';g.fillRect(u,-h+noise(i*7)*h*2,60+130*noise(i*9),2+3*noise(i*2))}
  g.globalAlpha=1;const s=ease(k/.34);atos.pilotArt(eq[2],-150+252*s+k*14,2,234);g.restore()
  for(const y of [-h,h])rect(-60,y-3,580,6,'#ffffff')
  const m=ease((k-.16)/.3);if(m>0){g.save();g.translate(320,-46);g.scale(m,m);glow(0,0,86,c,.9);now.iconId>=0&&tile(now.iconId<100?specialsArt:cannonArt,now.iconId%100,0,0,104);g.restore();fitName(now.name,320+130*(1-m),38,226,27,white);label('ESPECIAL',320+170*(1-m),70,15,'#ffffff',4)}
  g.restore()
 }
 // Shop preview: the real show on an empty arena, without touching the duel.
 function preview(key,name,iconId,total){plan();play(key,name,iconId,total,null,true)}
 function theater(){if(!now?.demo)return false;buttons=[];backdrop(arenaIndex());tank(225,660,95,eq[0]);tank(225,146,96,enemy,Math.PI);paint();label('TOQUE PARA FECHAR',225,776,14,white,5);cover();buttons.push({x:0,y:0,w:450,h:800,fn:()=>now=null});return true}
 // --- Rivals ------------------------------------------------------------------------
 // Chiefs and elites stop the duel for a cut-in. Their attack then runs at full speed, because the player must dodge it.
 const tones=['#ff5a2a','#ff4fb0','#ff9a2e','#59e6ff','#ffc93c','#b266ff','#ff4a3a','#ffd23a','#38e0c0','#ff4fd8','#35d6e8','#7dff4a','#ff3d4d','#ffc23a','#d9a8ff','#ff9a2a','#b06bff','#ffe08a']
 let foe=null,aura=null,strip=null
 function rival(name,tip,len,full){
  const c=boss?tones[bossId%18]:'#c28bff'
  foe={name:name.toUpperCase(),tip,c,i:0,len,intro:(full?1.15:.7)*(mix.prefs.scene===false?.4:1),rank:boss?'CHEFE':'ELITE',who:rivalName()}
  mix.play('menace',boss);mix.buzz(boss?[50,40,50]:35)
 }
 function flash2(name){strip={name,t:0,who:rivalName()};mix.play('foe')}
 function foeFlow(real){
  if(strip&&(strip.t+=real)>1.25)strip=null
  if(foe){
   if(state!=='play'){if(state!=='paused')foe=null;return 0}
   foe.i+=real
   if(foe.i>=foe.intro){aura={c:foe.c,len:foe.len,t:0,start:time,key:time};juice.banner(foe.name,foe.tip,foe.c,1.6);mix.play('unleash',boss);mix.buzz(60);shake=boss?14:9;burst(bx,146,foe.c,34);foe=null}
   return 0
  }
  if(aura){aura.t+=real;if(time-aura.start>aura.len||bh<=0||state!=='play'&&state!=='paused')aura=null}
  return strip&&strip.t<.42?.3:1
 }
 // A huge portrait looms behind the arena while the special lasts.
 function loom(){
  if(!aura||state!=='play')return
  const t=time-aura.start,k=clamp(t*2.5)*clamp((aura.len-t)*2)
  if(k<=0)return
  g.save();g.beginPath();g.rect(0,82,450,718);g.clip()
  sky(aura.c,.09*k);g.globalAlpha=.16*k;route.portrait(boss,foe_(),225,360+8*Math.sin(clock*1.7),430+20*Math.sin(clock*2.3),route.tint())
  g.restore()
 }
 const foe_=()=>rivalFace()
 function menacePaint(){
  if(aura&&bh>0){
   const t=time-aura.start,k=clamp(t*4)*clamp((aura.len-t)*3),c=aura.c
   g.save();g.beginPath();g.rect(0,82,450,718);g.clip()
   if(aura.t<.6){const q=aura.t/.6;for(const s of [1,.62]){g.globalAlpha=1-q;g.strokeStyle=s===1?c:'#ffffff';g.lineWidth=16*(1-q)*s+1;g.beginPath();g.arc(bx,146,30+620*ease(q)*s,0,TAU);g.stroke()}}
   g.globalAlpha=k;glow(bx,146,98+8*Math.sin(clock*11),c,.42)
   g.lineCap='round';g.strokeStyle=c;for(let i=0;i<3;i++){g.lineWidth=4-i;g.beginPath();g.arc(bx,146,66+i*11,clock*(i%2?-3:3.6)+i*2,clock*(i%2?-3:3.6)+i*2+1.7);g.stroke()}
   for(let i=0;i<16;i++){const q=1-(noise(i)+clock*1.2)%1,a=i*2.4;g.globalAlpha=k*(1-q);g.lineWidth=3;g.beginPath();g.moveTo(bx+Math.cos(a)*(52+q*95),146+Math.sin(a)*(52+q*95));g.lineTo(bx+Math.cos(a)*(60+q*120),146+Math.sin(a)*(60+q*120));g.stroke()}
   for(const s of [0,1]){const q=g.createLinearGradient(s?450:0,0,s?414:36,0);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.globalAlpha=k*(.4+.18*Math.sin(clock*9));g.fillStyle=q;g.fillRect(s?414:0,82,36,718)}
   g.restore()
  }
  if(strip){
   const t=strip.t,a=ease(t/.18),o=clamp((1.25-t)/.22),x0=450*(1-a)+450*(1-o)*.6
   g.save();g.globalAlpha=o;g.translate(x0,0);poly('#ffffff',96,246,450,226,450,306,72,314);const q=g.createLinearGradient(90,0,450,0);q.addColorStop(0,'#3a0a12');q.addColorStop(1,'#e2303c');poly(q,101,250,450,231,450,301,78,310)
   g.save();g.beginPath();g.rect(300,196,150,110);g.clip();route.portrait(false,foe_(),392,262,112,route.tint());g.restore()
   fitName(strip.name,214,268,196,21,'#ffffff');label(strip.who.toUpperCase(),208,291,12,'#ffd0c8');g.restore()
  }
 }
 function foeCover(){
  if(!foe)return
  const k=foe.i/foe.intro,a=ease(k/.24),o=clamp((1-k)/.14),c=foe.c
  g.save();g.globalAlpha=.86*a*o;g.fillStyle='#0a0206';g.fillRect(0,0,450,800)
  // Warning stripes slide in from both ends.
  for(const y of [0,1]){g.save();g.globalAlpha=o;g.translate(0,y?800-58*a:58*a-58);g.fillStyle='#14060a';g.fillRect(0,0,450,58);g.beginPath();g.rect(0,y?0:40,450,18);g.clip();for(let i=-2;i<16;i++)poly(c,i*36+(clock*60)%36,y?18:58,i*36+18+(clock*60)%36,y?18:58,i*36+34+(clock*60)%36,y?0:40,i*36+16+(clock*60)%36,y?0:40);g.restore()}
  g.globalAlpha=o;g.translate(0,392);g.rotate(.13);const h=140*a*o
  g.save();g.beginPath();g.moveTo(-60,-h);for(let i=0;i<=14;i++)g.lineTo(-60+i*42,-h+(i%2?-9:7)*a);for(let i=14;i>=0;i--)g.lineTo(-60+i*42,h+(i%2?9:-7)*a);g.closePath();g.fillStyle='#ffffff';g.fill();g.clip()
  const q=g.createLinearGradient(-60,0,500,0);q.addColorStop(0,'#1a0509');q.addColorStop(.45,'#3a0b14');q.addColorStop(1,c);g.fillStyle=q;g.fillRect(-60,-h+5,590,h*2-10)
  for(let i=0;i<30;i++){const u=-140+((noise(i)*800+foe.i*1700*(.6+noise(i*3)))%800);g.globalAlpha=.14+.3*noise(i*5);g.fillStyle=i%3?c:'#ffffff';g.fillRect(u,-h+noise(i*7)*h*2,70+140*noise(i*9),2+3*noise(i*2))}
  g.globalAlpha=1;glow(336,0,190,c,.75);const s=ease(k/.3);route.portrait(boss,foe_(),600-266*s-k*14,0,284,route.tint());g.restore()
  const m=ease((k-.14)/.26)
  if(m>0){g.save();g.translate(-190*(1-m),0);g.globalAlpha=o*m;rect(20,-78,96,25,c,5);label(foe.rank,68,-65,15,'#180408');fitName(foe.who.toUpperCase(),116,-28,196,31,'#ffffff');rect(20,-6,190,3,c);fitName(foe.name,116,20,196,23,c);const w=foe.tip.split(' ');let l=['',''];for(const x of w)(l[0]+x).length<24&&!l[1]?l[0]+=x+' ':l[1]+=x+' ';l.forEach((x,i)=>x&&fitName(x.trim(),116,49+i*19,194,14,'#ffe3dc'));g.restore()}
  g.restore()
 }
 function reset(){now=null;tally=null;debt=0;foe=aura=strip=null}
 return {play,flow,paint,cover,preview,theater,reset,on:()=>!!foe||!!now&&!now.demo,rival,strip:flash2,loom,menacePaint,menaced:()=>!!aura,demo:()=>!!now?.demo,text:k=>book[k][2],finish(){let n=0;while((now||foe)&&n++<600)flow(.05)},last:()=>total}
})()
