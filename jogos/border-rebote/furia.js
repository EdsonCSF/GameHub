// Border Rebote 0.25 • living specials. The summoned creature IS the attack: 18 for chiefs, 18 for elites, none shared.
// Everything runs on the play clock. Red marks where it will hurt, blue marks where to stand.
const furia=(()=>{
 const TAU=Math.PI*2,FLOOR=660,TOP=196
 const C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>1-(1-C(k))**3,smooth=k=>{k=C(k);return k*k*(3-2*k)},mix2=(a,b,k)=>a+(b-a)*k
 const rnd=(a,b)=>a+Math.random()*(b-a),noise=i=>(Math.sin(i*127.1)*43758.5453%1+1)%1,cs=Math.cos,sn=Math.sin,pick=l=>l[Math.floor(Math.random()*l.length)]
 const val=v=>typeof v==='function'?v():v,lim=(u,a=52,b=398)=>C(u,a,b)
 const glow=(...a)=>cena.kit.glow(...a),beam=(...a)=>cena.kit.beam(...a),bolt=(...a)=>cena.kit.bolt(...a)
 const foeA=(i,u,v,z,r=0,h=z)=>tile(enemyArt,i,u,v,z,h,r),gun_=(i,u,v,z,r=0,h=z)=>tile(strikeArt,i,u,v,z,h,r),big2=(i,u,v,z,r=0,h=z)=>tile(specialVfx2,i,u,v,z,h,r)
 let A=null,parts=[],booms=[],rings=[],trail=[]
 // --- Effects ------------------------------------------------------------------
 function spray(u,v,n,c,speed=300,life=.7,grav=420,z=5){if(parts.length>420)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,s=speed*rnd(.25,1);parts.push({u,v,a:cs(a)*s,b:sn(a)*s-90,c:i%4?c:'#ffffff',t:0,d:life*rnd(.5,1),g:grav,z:z*rnd(.5,1.5)})}}
 function boom(u,v,z,c=A?.c||red,big=false){booms.push({u,v,z,t:0,d:big?.75:.55,r:Math.random()*TAU});rings.push({u,v,z:z*.8,c,t:0,d:.5});spray(u,v,big?34:14,c,big?430:290);shake=Math.max(shake,big?12:6);mix.boom(big?2:z>110?1:0);if(big)mix.buzz([40,20,70])}
 // --- Contact ---------------------------------------------------------------------
 function strike(k,o){
  if(shield>0){
   if(o&&o.back)return true
   if(o)o.back=true
   if(A&&A.backs<4){A.backs++;record.returns=(record.returns||0)+1;tactics.reflected();damage(reflectDamage(x,585)*(o&&o.small?.45:.8),6,6,true);events.push({returnBeam:true,t:time,u:x,x2:bx});impact(3,bx,146,110)}
   return true
  }
  if(o&&o.back)return true
  const before=hp;hurt(rivalStats().dmg*k*(eq[0]===60?.6:1)*.84**(A?.blows||0),6);if(A&&hp<before)A.blows=(A.blows||0)+1;return false
 }
 // --- Pieces ---------------------------------------------------------------------
 const at=(t,fn)=>A.cues.push({t,fn}),every=(n,t,d,fn)=>{for(let i=0;i<n;i++)at(t+i*d,()=>fn(i))}
 // A stretch of floor. It warns for `warn`, burns for `dur`, then is gone.
 function zone(a,b,o={}){const z={a,b,t:0,warn:.75,dur:.3,k:1,look:'lane',...o};A.zones.push(z);if(!z.quiet)mix.play('danger','mine');return z}
 const lane=(u,w,o)=>zone(typeof u==='function'?()=>u()-w/2:u-w/2,typeof u==='function'?()=>u()+w/2:u+w/2,o)
 const spot=(u,w,o)=>lane(u,w,{look:'spot',...o})
 // Everything burns except a stretch around c.
 function gap(c,w,o={}){const m={};A.safe.push({c,w,t:0,d:(o.warn??.75)+(o.dur??.3)});zone(-20,()=>val(c)-w/2,{look:'floor',mate:m,...o});zone(()=>val(c)+w/2,470,{look:'floor',mate:m,quiet:true,...o,hit:null})}
 // A flying piece with a painter. Rebote sends it home.
 function fly(o){A.flies.push({t:0,r:34,k:.8,v:TOP,a:0,b:0,g:0,small:true,...o})}
 const arrive=(z,p)=>ease(p)
 // --- Shared painters ---------------------------------------------------------------
 function chain(u,v,a,b,z=34){const l=Math.hypot(a-u,b-v),n=Math.ceil(l/(z*.62)),r=Math.atan2(b-v,a-u)+Math.PI/4;for(let i=0;i<n;i++)tile(perils,15,u+(a-u)*i/n,v+(b-v)*i/n,z,z,r)}
 function fire(u,v,a,b,w,k,c='#ff6a1f'){const n=22;for(let i=0;i<n;i++){const q=(i/n+A.t*2.3)%1;if(q>k)continue;const s=w*(.3+.7*q),j=(noise(i*3)-.5)*s*.7;glow(u+(a-u)*q+j,v+(b-v)*q,s*.75,i%3?c:'#ffd23a',.6);if(i%2)gun_(2,u+(a-u)*q+j*.6,v+(b-v)*q,s*1.05,0,s*1.2)}}
 function crystals(u,w,k){for(let i=-1;i<=1;i++)big2(12,u+i*w*.34,FLOOR+44-(i?52:72)*k,w*(i?.62:.86)*C(k*1.4),0,(i?120:168)*k)}
 // ====================================================================================
 // CHIEFS. s speeds the later phases up, L is the phase.
 const chiefs=[
 ['Chuva de brasas','Fuja das marcas e do fogo',(L,s)=>{ // Ígneo: spits rocks, then chases with a torrent.
  const n=5+L*2;let f=x,on=0
  every(n,.55,.24*s,i=>spot(i%3===0?x:rnd(50,400),96,{warn:.78*s,k:1,drop:(q,u)=>{const v=mix2(A.v+30,FLOOR,q*q),w=mix2(A.u,u,q);for(let j=1;j<6;j++)glow(w,v-j*20,30-j*4,'#ff7a1f',.6);foeA(0,w,v,96)},boom:140}))
  const T=.55+n*.24*s+.75
  at(T,()=>{f=x;mix.play('super',2);lane(()=>f,104,{warn:.7,dur:1.7,look:'follow',k:.9,pad:80})})
  A.tick=(t,dt)=>{if(t>T+.35){f+=C(x-f,-1,1)*Math.min(Math.abs(x-f),dt*(72+12*L)*(t>T+.7?1:.3))}on=C((t-T-.55)*5)*C((T+2.45-t)*5)}
  A.pose=t=>t<T?[225+70*sn(t*2.2),288+10*sn(t*17),1,0]:[mix2(225,f,.75),275,1.12,sn(t*40)*.02]
  A.over=()=>{if(on>0){fire(A.u,A.v+88,f,FLOOR+20,112,on);glow(f,FLOOR+10,120*on,'#ffb347',.8)}}
  return T+2.6}],
 ['Enxame','Rebata os mísseis um a um',(L,s)=>{ // Vespa: missiles leave, circle and dive from alternating sides.
  const n=5+L*2,go=i=>1.1+i*.54*s
  every(n,.45,.05,i=>{const side=i%2?1:-1;let tx=0;fly({r:34,k:.75,life:go(i)+.9,path:(m,t)=>{const T=go(i)-.45-i*.05,k=smooth(t/.5);if(t<T){const a=t*3+i*TAU/n;return [mix2(A.u,225+cs(a)*178,k),mix2(A.v,360+sn(a)*92,k)]}if(!tx){m.sx=m.u;m.sy=m.v;tx=x;m.aim=tx;m.eta=T+.7;mix.play('warn')}const q=(t-T)/.7;return [mix2(m.sx,tx,q)+side*sn(q*Math.PI)*70,mix2(m.sy,FLOOR+60,q*q)]},draw:m=>{if(m.aim){g.save();g.globalAlpha*=.9;gun_(10,m.aim,FLOOR,66,A.t*4);g.restore()}for(let j=1;j<5;j++)glow(m.u-m.du*j*9,m.v-m.dv*j*9,16-j*2,'#ffb070',.7);foeA(1,m.u,m.v,72,Math.atan2(-m.du,m.dv))}})})
  const T=go(n)+.35;let ux=0
  at(T,()=>{ux=x;spot(ux,128,{warn:.75*s,k:1.2,boom:210,big:true})})
  A.pose=t=>{const h=[225+120*sn(t*2.1),290+38*sn(t*4.2),.86,.16*cs(t*2.1)];if(t<T)return h;const q=(t-T)/(.75*s);return q<1?[mix2(h[0],ux,smooth(q*2)),mix2(270,FLOOR-70,C(q*2-1)**2),1.05,0]:[ux,FLOOR-70-420*smooth((q-1)*1.5),1,0]}
  A.top=t=>t>T;return T+1.5}],
 ['Corredor','Entre pela porta do castelo',(L,s)=>{ // Caveira: spiked walls with a doorway, then the fortress itself rolls over.
  let door=rnd(110,340);const n=1+L
  every(n,.5,1.05*s,()=>{const c=door;door=C(door+pick([-1,1])*rnd(90,150),95,355);gap(c,128,{warn:1*s,dur:.22,k:1,look:'gate',draw:(z,q)=>{const v=mix2(TOP+20,FLOOR,q*q);for(let u=22;u<450;u+=52)if(Math.abs(u-c)>82){foeA(2,u,v,72,Math.PI);glow(u,v+30,22,'#ff8a2a',.35)}for(const d of [-1,1]){rect(c+d*66-4,v-34,8,68,'#ffd35c',3)}}})})
  const T=.5+n*1.05*s+.35;let c=225
  at(T,()=>{c=C(x+pick([-1,1])*110,105,345);gap(()=>c,112,{warn:1.05*s,dur:.5,k:1.3,big:true})})
  const q=t=>(t-T)/(1.05*s)
  A.pose=t=>t<T?[225+30*sn(t*1.6),268,1,sn(t*30)*.01]:[mix2(225,c,smooth(q(t)*2)),mix2(268,FLOOR-96,C(q(t))**2.4),mix2(1,1.7,C(q(t))),0]
  A.top=t=>t>T
  A.over=t=>{if(t>T&&t<T+1.6*s){const v=A.v+62;g.save();g.globalAlpha*=C(q(t)*3);const f=g.createLinearGradient(0,v-60,0,v+90);f.addColorStop(0,'#061018');f.addColorStop(1,'#0a3a4acc');g.fillStyle=f;g.beginPath();g.roundRect(c-52,v-60,104,160,[50,50,0,0]);g.fill();g.strokeStyle='#59e6ff';g.lineWidth=4;g.stroke();g.restore();for(const d of [-1,1])for(let i=0;i<4;i++)foeA(2,c+d*(100+i*66),FLOOR+8,78,Math.PI)}}
  return T+1.75*s}],
 ['Laser triplo','Ande entre os feixes',(L,s)=>{ // Espectro: three volleys, then three beams walk together.
  const n=1+L,W=64
  every(n,.5,1.05*s,i=>{const o=i%2?75:0;for(const u of [75+o-20,225+(i%2?-20:0),375-(i%2?20:0)])lane(i%2?u-0:u,W,{warn:.75*s,dur:.38,look:'laser',k:1,quiet:u>200})})
  const T=.5+n*1.05*s+.2,dir=x<225?1:-1;let p=0
  at(T,()=>{mix.play('super',3);for(const o of [-150,0,150])lane(()=>225+o+p,48,{warn:.8,dur:1.75,look:'laser',k:1,quiet:o!==0})})
  A.tick=t=>{const q=C((t-T-.9)/1.6);p=dir*84*sn(q*TAU*.5)}
  A.pose=t=>[225+(t>T?p:10*sn(t*2)),252+6*sn(t*22),1.12,0]
  return T+2.75}],
 ['Decreto','Bordas primeiro. Centro depois',(L,s)=>{ // Imperador: the eagle lays royal bombs by decree.
  const n=2+L*1
  every(n,.5,1.02*s,i=>{const mid=i%2;mix.play('foe');for(const u of mid?[172,225,278]:[48,105,345,402])spot(u,70,{warn:.88*s,dur:.28,k:1.1,quiet:u!==225&&u!==48,boom:150,drop:(q)=>{const v=mix2(A.v+40,FLOOR-10,q**1.7),w=mix2(A.u,u,ease(q*1.4));foeA(4,w,v,82,sn(q*9+u)*.3)}});A.safe.push(mid?{c:92,w:120,t:0,d:.9*s}:{c:225,w:130,t:0,d:.9*s},...(mid?[{c:358,w:120,t:0,d:.9*s}]:[]))})
  const T=.5+n*1.02*s+.15;let u=225
  at(T,()=>{u=x;spot(u,190,{warn:.8*s,dur:.35,k:1.3,boom:300,big:true})})
  A.pose=t=>t<T?[225,275+16*sn(t*5),1+.05*sn(t*10),0]:[mix2(225,u,smooth((t-T)*4)),mix2(250,FLOOR-88,C((t-T-.4*s)/(.4*s))**2),1.15,0]
  A.top=t=>t>T;return T+1.45*s}],
 ['Olho vermelho','A seta mostra para onde o feixe vai',(L,s)=>{ // Ciclope: locks on and drags the beam sideways.
  const n=2+L;let f=225,d=1,st=0
  every(n,.5,1.25*s,i=>{f=x;d=i%2?-1:1;if(f<150)d=1;if(f>300)d=-1;const f0=f;st=A.t;mix.play('warn');A.arrow={u:()=>f,d,t:A.t,w:.7*s};lane(()=>f,58,{warn:.75*s,dur:.5*s,look:'laser',k:1.05,reach:d>0?[f-30,f+175]:[f-175,f+30]});A.sweep=t=>{const q=C((t-st-.75*s)/(.5*s));f=f0+d*145*q}})
  const T=.5+n*1.25*s+.1;let c=225
  at(T,()=>{A.sweep=null;c=C(x+pick([-90,90]),110,340);let o=0;const t0=A.t;A.sweep=t=>{o=smooth((t-t0-.75)/.9)};const m=()=>mix2(190,58,o);lane(()=>c-m(),54,{warn:.75,dur:1.2,look:'laser',k:1.1});lane(()=>c+m(),54,{warn:.75,dur:1.2,look:'laser',k:1.1,quiet:true});A.safe.push({c:()=>c,w:80,t:0,d:1.9})})
  A.tick=t=>A.sweep?.(t)
  A.pose=t=>t<T?[mix2(225,f,.55),262,1.08,C((f-225)/900,-.2,.2)*-1]:[c,250,1.3+.05*sn(t*30),0]
  return T+2.15}],
 ['Julgamento','Fuja para o lado azul',(L,s)=>{ // Anúbis: the khopesh cuts half of the temple.
  const n=2+L;let side=1,k=0,t0=0
  every(n,.5,1.12*s,i=>{side=i?(Math.random()<.72?-side:side):(x<225?-1:1);t0=A.t;const a=side<0?-20:232,b=side<0?218:470;zone(a,b,{warn:.82*s,dur:.22,look:'floor',k:1.2,hit:()=>{boom(side<0?110:340,FLOOR,230,'#64dfff',true);for(let j=0;j<4;j++)spray(side<0?30+j*55:250+j*55,FLOOR,8,'#ffd35c',380)}});A.safe.push({c:side<0?338:112,w:200,t:0,d:1*s})})
  A.pose=t=>[225+(t>t0&&t0?side*36*smooth((t-t0)/(.7*s)):0),278,1.06,(t0?side*.14*smooth((t-t0)/(.7*s)):0)]
  A.over=t=>{if(!t0)return;const q=(t-t0)/(.82*s),r=q<1?-1.5*smooth(q*1.2):mix2(-1.5,1.15,ease((q-1)*4)),o=C((1.45-q)*4),u=225+side*20;if(o<=0)return;for(let j=q>1?6:0;j>=0;j--){g.save();g.globalAlpha*=o*(j?.12:1);g.translate(u,250);g.rotate(side*-(r-j*.09));g.translate(0,240);foeA(6,0,40,210,t*(q>1?16:3));g.fillStyle='#ffc93c';g.fillRect(-6,-230,12,200);g.strokeStyle='#4a2c05';g.lineWidth=3;g.strokeRect(-6,-230,12,200);g.restore()}}
  return .5+n*1.12*s+.5}],
 ['Rolo compressor','Passe por baixo da esfera',(L,s)=>{ // Escaravelho: a golden sphere bounces across the floor.
  const pass=1+(L>1),st=[];let dir=x<225?1:-1,T=.6
  for(let p=0;p<pass;p++){const n=4,d=.62*s;for(let i=0;i<n;i++){const u=dir>0?54+i*114:396-i*114;st.push({t:T+(i+1)*d,u,d,first:!i});at(T+i*d,()=>spot(u,104,{warn:d,dur:.13,k:1.15,boom:170}))}T+=(n+1)*d+.15;dir=-dir}
  let u=225;at(T,()=>{u=x;spot(u,170,{warn:.8*s,dur:.35,k:1.3,boom:280,big:true})})
  A.pose=t=>t<T?[225+26*sn(t*3),262,.92,sn(t*26)*.03]:[mix2(225,u,smooth((t-T)*4)),mix2(262,FLOOR-86,C((t-T-.35*s)/(.45*s))**2.2),1.2,0]
  A.top=t=>t>T
  A.over=t=>{const i=st.findIndex(q=>q.t>t);if(i<0||t<.6)return;const q=st[i],p=1-(q.t-t)/q.d,o=q.first?null:st[i-1],su=o?o.u:A.u,sv=o?FLOOR-18:A.v+50,w=mix2(su,q.u,p),v=mix2(sv,FLOOR-18,p)-(o?215:60)*4*p*(1-p);for(let j=1;j<5;j++){glow(w,v,96,'#ffc733',.12)}g.save();g.globalAlpha*=.35;g.fillStyle='#000';g.beginPath();g.ellipse(w,FLOOR+24,52-26*C((FLOOR-v)/300),12,0,0,TAU);g.fill();g.restore();g.save();g.translate(w,v);g.beginPath();g.arc(0,0,60,0,TAU);const f=g.createRadialGradient(-20,-24,6,0,0,62);f.addColorStop(0,'#fff3b0');f.addColorStop(.4,'#e8a51e');f.addColorStop(1,'#5a3303');g.fillStyle=f;g.fill();g.strokeStyle='#3a2002';g.lineWidth=5;g.stroke();g.rotate(t*8*(w>su?1:-1));foeA(7,0,0,98);g.restore()}
  return T+1.45*s}],
 ['Maré','Entre no canal calmo da onda',(L,s)=>{ // Abissal: the serpent rides a full-width wave.
  const n=1+L;let c=rnd(110,340),t0=9,prev=c
  every(n,.5,1.5*s,()=>{prev=c;c=C(c+pick([-1,1])*rnd(110,190),80,370);const q=c;t0=A.t;gap(q,118,{warn:1.05*s,dur:.3,k:1,look:'gate',draw:(z,p)=>{const v=mix2(TOP+30,FLOOR+10,p**1.6);g.save();const f=g.createLinearGradient(0,v-150,0,v+30);f.addColorStop(0,'#22edff00');f.addColorStop(1,'#1595a8aa');g.fillStyle=f;g.fillRect(-10,v-150,q-54,170);g.fillRect(q+62,v-150,460,170);g.restore();for(let i=-1;i<7;i++){const u=i*76+((A.t*70)%76);if(Math.abs(u-q)>92)foeA(8,u,v-8+10*sn(A.t*7+i),124)}},hit:()=>{for(let u=30;u<450;u+=60)if(Math.abs(u-q)>70)spray(u,FLOOR,8,'#aef6ff',380)}})})
  const T=.5+n*1.5*s+.1
  every(3+L,T,.36*s,()=>spot(x,84,{warn:.72*s,dur:.4,k:1,look:'geyser',boom:120}))
  A.pose=t=>{if(t<T){const p=C((t-t0)/(1.05*s));return [225+110*sn(t*1.7),mix2(255,430,sn(p*Math.PI)),1.02,.12*sn(t*1.7)]}return [225,262+12*sn(t*6),1.12,.08*sn(t*9)]}
  return T+(3+L)*.36*s+1}],
 ['Polaridade','O ímã puxa. Corra ao contrário',(L,s)=>{ // Magnetar: pull towards a live pole, then swap.
  const n=1+L;let d=x<225?1:-1,on=0,P=0
  every(n,.5,1.75*s,()=>{d=-d;P=A.t;mix.play('danger','magnet');const e=d;zone(e>0?300:-20,e>0?470:150,{warn:.85*s,dur:.75*s,look:'arc',k:1});A.safe.push({c:e>0?95:355,w:130,t:0,d:1.6*s});every(2,A.t+.35*s,.5*s,()=>spot(lim(e>0?rnd(60,235):rnd(215,390)),60,{warn:.78*s,dur:.22,look:'thunder',k:.9,quiet:true}))})
  const T=.5+n*1.75*s+.1
  at(T,()=>{P=0;for(const e of [0,1])zone(e?318:-20,e?470:132,{warn:.85*s,dur:.5,look:'arc',k:1.2,quiet:!!e});A.safe.push({c:225,w:150,t:0,d:1.35*s})})
  A.tick=t=>{const p=(t-P)/s;A.pull=P&&p>.12&&p<1.55?d*(82+10*L):0}
  A.pose=t=>[225+(P?d*40*C((t-P)*3):0),272,1.08,(P?d*-.5*smooth((t-P)*2.5):sn(t*30)*.03)]
  A.under=t=>{if(!A.pull)return;g.save();g.strokeStyle='#d46bff';g.lineWidth=4;g.lineCap='round';for(let i=0;i<9;i++){const q=(t*1.6+i/9)%1,u=d>0?q*440:450-q*440,v=560+(i%3)*50;g.globalAlpha=.6*sn(q*Math.PI);g.beginPath();g.moveTo(u-d*12,v-14);g.lineTo(u+d*4,v);g.lineTo(u-d*12,v+14);g.stroke()}g.restore()}
  A.over=t=>{const e=P?[d]:[-1,1];for(const q of e){const u=q>0?420:30;glow(u,610,96,'#d46bff',.6);foeA(9,u,610,116,q*1.57)}}
  return T+1.5*s}],
 ['Arpoada','Fuja das âncoras e da mordida',(L,s)=>{ // Leviatã: anchors, then the jaws follow a shadow.
  const n=1+L
  every(n,.5,1.2*s,i=>{const l=[x,x<225?x+150:x-150];if(L>1)l.push(x<225?x+290:x-290);for(const u of l)if(u>20&&u<430)lane(u,70,{warn:.72*s,dur:.62*s,look:'anchor',k:1,quiet:u!==x})})
  const T=.5+n*1.2*s+.25;let f=x,go=0
  at(T,()=>{f=x;go=1;mix.play('super',10);spot(()=>f,150,{warn:1.25*s,dur:.3,k:1.35,boom:300,big:true})})
  A.tick=(t,dt)=>{if(go&&t<T+.85*s)f+=C(x-f,-1,1)*Math.min(Math.abs(x-f),dt*330)}
  A.pose=t=>{if(t<T)return [225+24*sn(t*2),256,1.04,0];const q=(t-T)/(1.25*s);return q<.7?[mix2(225,f,smooth(q*3)),mix2(256,-60,smooth(q*1.6)),1.1,0]:q<1?[f,mix2(-60,FLOOR-70,((q-.7)/.3)**1.6),1.35,0]:[f,FLOOR-70+500*C(q-1.15),1.35,0]}
  A.top=t=>t>T
  return T+1.85*s}],
 ['Colheita','A foice deixa um canto livre',(L,s)=>{ // Ceifador: a scythe sweeps most of the floor from alternating sides.
  const n=2+L;let e=1,t0=0;const W=1.2*s
  every(n,.5,W,i=>{e=x<225?(i%3===2?1:-1):(i%3===2?-1:1);t0=A.t;const q=e;zone(q<0?-20:150,q<0?300:470,{warn:.88*s,dur:.24,look:'floor',k:1.15,hit:()=>{for(let j=0;j<6;j++)spray(q<0?20+j*52:430-j*52,FLOOR-10,9,'#89ff35',400);boom(q<0?120:330,FLOOR,190,'#89ff35',true);mix.play('danger','saw')}});A.safe.push({c:q<0?372:78,w:118,t:0,d:.95*s})})
  const T=.5+n*W+.1
  every(5+L,T,.17,i=>{const u=i%2?450-(i*47)%210:(i*61)%210;fly({u,v:TOP+10,a:0,b:0,r:32,k:.8,life:2.4,path:(m,t)=>[m.u0+34*sn(t*5+i),TOP+20+C(t-.35,0,9)**1.5*560],u0:C(u,40,410),draw:m=>{glow(m.u,m.v,44,'#89ff35',.6);foeA(11,m.u,m.v,76,m.t*13);g.save();g.globalAlpha*=.35*C(1-m.t*1.2);rect(m.u0-20,TOP,40,500,'#ff4141');g.restore()}})})
  A.pose=t=>t<T?[225+(t0?-e*46*smooth((t-t0)/(.88*s))*C(2-(t-t0)):0),270,1.1,(t0?e*.16*smooth((t-t0)/(.6*s)):0)]:[225+60*sn(t*8),262,1.05,0]
  A.over=t=>{if(!t0||t>T)return;const q=(t-t0)/(.88*s),o=C(q*4)*C((1.62-q)*5);if(o<=0)return;const a=q<1?mix2(1.2,1.75,smooth(q)):mix2(1.75,-.6,ease((q-1)*2.6));for(let j=q>1?7:0;j>=0;j--){g.save();g.globalAlpha*=o*(j?.13:1);g.translate(e<0?300:150,330);g.scale(e<0?-1:1,1);g.rotate(-a+j*.1);g.translate(0,0);scythe(330);g.restore()}}
  return T+(5+L)*.17+1.35}],
 ['Ninho','Ache o vão entre as patas',(L,s)=>{ // Arachne: eight legs stab across the web.
  const n=1+L,legs=[];let dir=x<225?1:-1
  every(n,.55,1.5*s,()=>{dir=-dir;const skip=C(Math.round((x-30)/56)+pick([-2,-1,1,2]),0,7);for(let i=0;i<8;i++){const j=dir>0?i:7-i;if(j===skip)continue;const u=30+j*56,o={t:A.t,w:.62*s+i*.085,u};legs.push(o);lane(u,46,{warn:o.w,dur:.3,look:'thin',k:1,quiet:i>0,boom:86})}A.safe.push({c:30+skip*56,w:62,t:0,d:1.35*s})})
  const T=.55+n*1.5*s+.1
  every(2+L,T,.3,i=>{const u=[70,380,225,140,310][i];fly({u:A.u,v:A.v,r:0,k:0,life:1.35*s,path:(m,t)=>{const q=C(t/.5);return [mix2(m.s?.[0]??(m.s=[A.u,A.v])[0],u,q),mix2(m.s[1],FLOOR,q)-130*4*q*(1-q)]},draw:m=>{const hot=m.t>.75*s&&sn(m.t*34)>0;glow(m.u,m.v,hot?60:34,'#ff304d',.6);foeA(12,m.u,m.v,78+(hot?8:0),sn(m.t*7)*.1)}});at(A.t+.45,()=>spot(u,104,{warn:.88*s,dur:.25,k:1.1,boom:170,quiet:true}))})
  A.under=()=>{g.save();g.globalAlpha*=.5*C(A.t*2)*C((A.len-A.t)*2);tile(perils,7,225,430,540,540);g.restore()}
  A.pose=t=>[225+sn(t*26)*2,300,1.12,sn(t*3)*.03]
  A.over=t=>{for(const l of legs){const q=(t-l.t)/l.w;if(q<.35||q>1.6)continue;const k=q<1?C((q-.72)/.28)**2:1-C((q-1.25)/.35),v=mix2(330,FLOOR+6,k),r=l.u<225?-1:1,ku=mix2(A.u,l.u,.62)+r*34,kv=mix2(270,190,1-k*.6);g.save();g.lineCap='round';for(const [w,c] of [[21,'#1c0508'],[13,'#8c1424'],[4,'#ff5a68']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(A.u+r*40,A.v);g.lineTo(ku,kv);g.lineTo(l.u,v-34);g.stroke()}g.fillStyle='#ffd35c';g.strokeStyle='#1c0508';g.lineWidth=3;g.beginPath();g.moveTo(l.u-11,v-44);g.lineTo(l.u+11,v-44);g.lineTo(l.u,v+10);g.closePath();g.stroke();g.fill();g.restore()}}
  return T+(2+L)*.3+1.5*s}],
 ['Enxame real','Procure a célula sem mel',(L,s)=>{ // Rainha: honey fills cells until one is left.
  const order=[0,1,2,3,4,5].sort(()=>Math.random()-.5),cell=j=>45+j*72,fill=[],n=4,D=.78*s,end=.5+n*D+1.75*s
  every(n,.5,D,i=>{const j=order[i],o={j,t:A.t};fill.push(o);zone(cell(j)-36,cell(j)+36,{warn:.72*s,dur:end-A.t-.72*s-.35,look:'none',k:.75,soft:true})})
  const free=order.slice(n)
  at(.5+n*D+.1,()=>{const u=cell(free[0]);spot(u,74,{warn:.95*s,dur:.35,k:1.3,boom:230,big:true});A.safe.push({c:cell(free[1]),w:66,t:0,d:1.3*s});A.sting=[u,A.t]})
  A.under=t=>{for(let j=0;j<6;j++){const o=fill.find(q=>q.j===j),k=o?C((t-o.t)/(.72*s)):0,h=C(t*2)*C((A.len-t)*3);hexa(cell(j),FLOOR+8,41*h,k)}}
  A.over=t=>{for(const o of fill){const q=(t-o.t)/(.72*s);if(q<1){const u=mix2(A.u,cell(o.j),q),v=mix2(A.v+40,FLOOR,q*q);glow(u,v,40,'#ffc029',.8);g.fillStyle='#ffb21a';g.beginPath();g.ellipse(u,v,17,25,0,0,TAU);g.fill();g.fillStyle='#fff3b0';g.beginPath();g.ellipse(u-5,v-7,5,8,0,0,TAU);g.fill()}}for(let i=0;i<4;i++)foeA(13,A.u+130*cs(t*2.6+i*TAU/4),A.v+18+62*sn(t*2.6+i*TAU/4),62)}
  A.pose=t=>{if(!A.sting)return [225+70*sn(t*2.4),272+16*sn(t*5),1,0];const [u,t1]=A.sting,q=(t-t1)/(.95*s);return [mix2(225,u,smooth(q*2)),q<1?mix2(272,FLOOR-88,C(q*2-1)**2):FLOOR-88-300*smooth((q-1.3)*2),1.15,0]}
  A.top=()=>!!A.sting
  return end}],
 ['Prensa de luz','A boca fecha. Fique no vão',(L,s)=>{ // Prisma: two walls of teeth close from the sides.
  const n=2+L;let c=225,t0=0;const W=1.2*s
  every(n,.5,W,i=>{const p=c;c=i?C(p+pick([-1,1])*rnd(95,170),80,370):rnd(110,340);if(Math.abs(c-p)<60)c=p>225?p-120:p+120;t0=A.t;gap(c,Math.max(92,112-L*6),{warn:.86*s,dur:.24,look:'floor',k:1.2,hit:()=>{shake=14;mix.boom(2);rings.push({u:c,v:520,z:240,c:'#ff843b',t:0,d:.45});spray(c-60,520,18,'#ffd35c',420);spray(c+60,520,18,'#ffd35c',420)}})})
  A.pose=t=>[225+(c-225)*.4*smooth((t-t0)*2),262,1.02+.2*C(1-Math.abs((t-t0)/(.86*s)-1.05)*5),0]
  A.over=t=>{if(!t0)return;const q=(t-t0)/(.86*s),k=q<1?.34*smooth(q*1.6)+.66*C((q-.72)/.28)**3:1-smooth((q-1.22)*4.5);for(const d of [-1,1]){const u=mix2(d<0?-90:540,c+d*108,k);for(let i=0;i<4;i++){const v=330+i*104;glow(u-d*40,v,64,'#ff843b',.35*k);foeA(14,u,v,132,d<0?0:Math.PI)}g.save();g.globalAlpha*=k;rect(c+d*48-2,240,4,460,'#fff3c4');g.restore()}}
  return .5+n*W+.45}],
 ['Eclipse','Ande dentro da sombra azul',(L,s)=>{ // Eclipse: a moving shadow is the only shelter.
  let c=x;const T=1.55,D=2.4+L*.55,a=pick([-1,1]),c0=C(x,120,330)
  at(.45,()=>{mix.play('dark');gap(()=>c,140,{warn:T-.45,dur:D,look:'burn',k:.7,soft:true})})
  A.tick=t=>{const q=C((t-T-.1)/D);c=C(mix2(c0,225+a*130*sn(q*TAU*(.45+.12*L)),smooth((t-T+.4)*1.4)),70,380)}
  A.under=t=>{const k=C(t*1.6)*C((A.len-t)*2.5);g.save();g.globalAlpha*=.62*k;rect(-10,82,470,730,'#0a0306');g.restore();const on=C((t-T)*4)*C((T+D-t)*4);if(on>0){g.save();g.globalAlpha*=on*(.34+.06*sn(t*30));const f=g.createLinearGradient(0,260,0,720);f.addColorStop(0,'#ff3a1a00');f.addColorStop(1,'#ff7a1f');g.fillStyle=f;for(const [p,q,r,o] of [[A.u-30,-20,c-62,c-62],[A.u+30,470,c+62,c+62]]){g.beginPath();g.moveTo(p,A.v);g.lineTo(q,A.v+60);g.lineTo(q,720);g.lineTo(r,720);g.closePath();g.fill()}g.restore();for(let i=0;i<14;i++){const u=noise(i)*450,q=(noise(i*3)+t*1.3)%1;if(Math.abs(u-c)>70)glow(u,715-q*170,24*(1-q)+6,i%2?'#ff5012':'#ffb347',.8*on*(1-q))}}}
  A.over=t=>{const h=C((t-.5)*2)*C((A.len-t)*3),v=505;g.save();g.globalAlpha*=h;glow(c,v,90,'#22a7ff',.35);g.fillStyle='#0b1220';g.strokeStyle='#59e6ff';g.lineWidth=4;g.beginPath();g.moveTo(c-58,v-14);g.quadraticCurveTo(c,v-56,c+58,v-14);g.lineTo(c+44,v+14);g.quadraticCurveTo(c,v-14,c-44,v+14);g.closePath();g.fill();g.stroke();g.restore()
   const k=C((t-.3)*2);glow(A.u,A.v,170+16*sn(t*9),'#ff5012',.45*k)}
  A.pose=t=>[225,278,mix2(.9,1.3,smooth(t/1.4)),sn(t*2)*.05]
  return T+D+.45}],
 ['Miragem','Só a brilhante morde. Vá até um fantasma',(L,s)=>{ // Quimera: three heads, one is real.
  const n=1+L,X=[78,225,372];let r=1,t0=0,P=[0,1,2]
  every(n,.55,1.75*s,i=>{t0=A.t;const k=C(Math.round((x-78)/147),0,2);r=i%2?pick([0,1,2].filter(j=>j!==k)):k;at(A.t+.55*s,()=>{for(const j of [0,1,2])if(j!==r)A.safe.push({c:X[j],w:110,t:0,d:.75*s});lane(X[r],142,{warn:.62*s,dur:.3,look:'lane',k:1.25,boom:240,big:true})})})
  A.pose=t=>null
  A.over=t=>{const q=t0?(t-t0)/s:-1,o=C(t*3)*C((A.len-t)*4);for(let j=0;j<3;j++){const real=j===r&&q>.35,dive=q>.95?C((q-.95)/.22)**2:0,back=C((q-1.45)*4),v=mix2(mix2(288+14*sn(t*4+j*2),FLOOR-64,dive),288,back),u=t<.5?mix2(A.u0,X[j],ease(t*2)):X[j];g.save();g.globalAlpha*=o*(q<.35?.8:real?1:.34);if(real){glow(u,v,130,'#ff5a4a',.75)}else glow(u,v,96,'#8a4bff',.35);if(!real&&q>.35)g.filter='saturate(.3)';cena.avatar(16,true,u,v,(real?232:196)*mix2(1,1.22,dive)*C(t*3),real?sn(t*40)*.03:0);g.restore()}}
  return .55+n*1.75*s+.35}],
 ['Convergência','Entre no círculo azul',(L,s)=>{ // Arquiteto: the universe folds, a circle is spared.
  const n=2+L,W=1.35*s;let c=225,t0=0
  every(n,.6,W,i=>{const p=i?c:x;c=C(p+pick([-1,1])*rnd(100,200),65,385);if(Math.abs(c-p)<80)c=p>225?p-140:p+140;t0=A.t;gap(c,98-L*3,{warn:.98*s,dur:.22,look:'void',k:1.2,hit:()=>{for(const u of [c-150,c+150])if(u>10&&u<440)boom(u,FLOOR,200,'#5decff',true);A.nova=A.t;A.novaC=c;rings.push({u:225,v:430,z:420,c:'#5decff',t:0,d:.6});for(let u=25;u<450;u+=50)if(Math.abs(u-c)>60)spray(u,FLOOR,7,'#9fdcff',380)}})})
  A.under=t=>{const q=t0?C((t-t0)/(.98*s)):0,k=C(t*2)*C((A.len-t)*3);g.save();g.globalAlpha*=.55*k;rect(-10,82,470,730,'#040a1e');g.globalAlpha=k*.55;g.strokeStyle='#5decff';g.lineWidth=1.6;for(let i=0;i<9;i++){const u=mix2(i*56,c,q*.75);g.beginPath();g.moveTo(i*56,90);g.quadraticCurveTo(u,430,u,720);g.stroke()}for(let i=0;i<8;i++){const v=150+i*76+((t*60)%76);g.globalAlpha=k*.3;g.beginPath();g.moveTo(0,v);g.quadraticCurveTo(c,v+70*q,450,v);g.stroke()}g.restore()}
  A.over=t=>{const q=t0?C((t-t0)/(.98*s)):0,h=C(t*2)*C((A.len-t)*3);for(let i=0;i<8;i++){const a=i*TAU/8+t*1.5,r=mix2(190,96,q*q),u=225+r*cs(a),v=A.v+50+r*.72*sn(a);g.save();g.globalAlpha*=h;bolt(A.u,A.v+40,u,v,'#5decff',i*9+Math.floor(t*14),1.6,10);foeA([0,3,4,6,8,9,12,15][i],u,v,50,sn(t*3+i)*.3);g.restore()}
   g.save();g.globalAlpha*=h*C(q*3);g.translate(c,FLOOR);g.rotate(t*2);g.strokeStyle='#7df3ff';g.lineWidth=5;g.setLineDash([22,12]);g.beginPath();g.arc(0,0,54+16*(1-q),0,TAU);g.stroke();g.restore()}
  const over=A.over;A.over=t=>{over(t);const q=(t-A.nova)/.42;if(q>=0&&q<1)for(let u=20;u<450;u+=44)if(Math.abs(u-A.novaC)>58){g.save();beam(u,A.v+60,712,30*(1-q),'#5decff',1-q);g.restore()}}
  A.pose=t=>[225,300+8*sn(t*3),1.14,0]
  return .6+n*W+.45}]]
 // ====================================================================================
 const elites=[
 ['Rasante de fogo','Ache a falha na linha de fogo',(L,s)=>{ // A strafing run lights the floor with one break.
  const n=1+L,D=1.35*s;let dir=x<225?-1:1,t0=0
  every(n,.5,D+.2,()=>{dir=-dir;t0=A.t;const hole=C(x+pick([-1,1])*rnd(80,150),70,380);for(let i=0;i<10;i++){const u=dir>0?22+i*45:428-i*45;if(Math.abs(u-hole)<58)continue;spot(u,46,{warn:.62*s+i*.07,dur:.45,look:'fire',k:.95,quiet:i>0,drop:(q,w)=>{if(q>.0){const v=mix2(330,FLOOR,q*q);foeA(0,w,v,44)}}})}A.safe.push({c:hole,w:84,t:0,d:1.5*s})})
  A.pose=t=>{if(!t0)return [225,300,.9,0];const q=(t-t0)/(.95*s);return [dir>0?mix2(-140,600,q):mix2(590,-150,q),318,1.05,dir>0?-Math.PI/2:Math.PI/2]}
  return .5+n*(D+.2)+.25}],
 ['Vespas guiadas','Elas seguem você e caem retas',(L,s)=>{ // Hover over the player, lock, drop.
  const n=4+L*2
  every(n,.5,.5*s,i=>{let lock=0;fly({r:34,k:.85,life:2.6,path:(m,t)=>{const T=.62*s;if(t<T)return [mix2(m.s?.[0]??(m.s=[A.u,A.v])[0],x+(i%2?34:-34)*(1-t/T),ease(t*2.4)),mix2(m.s[1],452,ease(t*2.4))+8*sn(t*20)];if(!lock){lock=m.u;m.aim=lock;m.eta=T+.56;mix.play('warn')}const q=t-T;return [lock,q<.36?452-22*q/.36:430+(q-.36)*1080]},draw:m=>{if(lock&&m.v<470){g.save();g.globalAlpha*=.4;rect(lock-22,470,44,230,'#ff4141');g.restore();gun_(10,lock,FLOOR,58,m.t*4)}for(let j=1;j<4;j++)glow(m.u,m.v-j*14,13,'#4fe6ff',.5);foeA(1,m.u,m.v,66)}})})
  A.pose=t=>[225+95*sn(t*2.6),290+24*sn(t*5.2),.95,.12*cs(t*2.6)]
  return .5+n*.5*s+1.4}],
 ['Investida de aço','Saia da frente do rinoceronte',(L,s)=>{ // Repeated full-body charges.
  const n=2+L,W=1.18*s;let u=225,t0=9e9,p=225
  every(n,.5,W,i=>{p=i?u:225;u=x;t0=A.t;lane(u,128,{warn:.72*s,dur:.26,look:'charge',k:1.15,boom:200,big:i===n-1})})
  A.pose=t=>{const q=(t-t0)/(.72*s);if(q<0)return [225,280,1,0];if(q<.62)return [mix2(p,u,ease(q*2.2)),mix2(280,236,smooth(q*1.6)),1.05,sn(t*60)*.035];if(q<1)return [u,mix2(236,FLOOR-54,((q-.62)/.38)**2),1.28,0];return [u,mix2(FLOOR-54,270,smooth((q-1.22)*2.4)),mix2(1.28,1,C((q-1.2)*3)),0]}
  A.top=t=>(t-t0)/(.72*s)>.6;A.dust=true
  return .5+n*W+.35}],
 ['Tríade orbital','As miras param e o céu dispara',(L,s)=>{ // Moving reticles freeze, then orbital beams land.
  const n=2+L,W=1.3*s;let f=[225,225,225],t0=0
  every(n,.5,W,i=>{t0=A.t;at(A.t+.6*s,()=>{f.forEach((u,j)=>lane(u,68,{warn:.42*s,dur:.34,look:'orbital',k:1.05,quiet:j>0,boom:130}))})})
  A.tick=t=>{const q=t-t0;if(q<.6*s||q>1.1*s)f=[0,1,2].map(j=>j===2&&t0?mix2(f[2],x,.12):225+172*sn(t*(2.1+j*.5)+j*2.4))}
  A.over=t=>{if(t<.4||t>A.len-.4)return;f.forEach((u,j)=>{g.save();g.globalAlpha*=.95;gun_(10,u,FLOOR,82,t*(j%2?3:-3));g.globalAlpha*=.4;g.strokeStyle='#ff4055';g.lineWidth=2;g.beginPath();g.moveTo(A.u+(j-1)*70,A.v+50);g.lineTo(u,FLOOR);g.stroke();g.restore()})}
  A.pose=t=>[225+20*sn(t*1.8),258,1.12,.05*sn(t*3)]
  return .5+n*W+.35}],
 ['Coroa explosiva','Fuja para longe da coroa',(L,s)=>{ // Tracks overhead, slams, sends shockwaves along the floor.
  const n=1+L,W=1.75*s;let f=225,t0=9e9
  every(n,.5,W,()=>{t0=A.t;spot(()=>f,132,{warn:1*s,dur:.22,k:1.2,boom:210,big:true,hit:()=>{for(const d of [-1,1])fly({u:f,v:FLOOR,a:d*330,b:0,r:22,k:.8,life:.46,draw:m=>{for(let j=0;j<4;j++)glow(m.u-d*j*20,FLOOR+8,34-j*6,'#ffce40',.7);tile(pulseArt,12+Math.floor(m.t*12)%4,m.u,FLOOR-4,74)}})}})})
  A.tick=(t,dt)=>{const q=(t-t0)/s;if(q<0||q<.68)f+=C(x-f,-1,1)*Math.min(Math.abs(x-f),dt*420)}
  A.pose=t=>{const q=(t-t0)/(1*s);if(q<0)return [f,300,.9,0];return q<.7?[f,430-10*sn(t*18),.95,sn(t*14)*.08]:q<1?[f,mix2(430,FLOOR-40,((q-.7)/.3)**2),1.05,0]:[f,mix2(FLOOR-40,400,smooth((q-1.25)*2.4)),1,0]}
  A.top=()=>true
  return .5+n*W+.45}],
 ['Presa rubra','Desvie do bote e do veneno no chão',(L,s)=>{ // Bites leave puddles that shrink the arena.
  const n=2+L,W=1.05*s;let u=225,t0=9e9,p=225
  every(n,.5,W,()=>{p=u;u=x;t0=A.t;const w=u;spot(w,96,{warn:.66*s,dur:.2,k:1.1,boom:130,hit:()=>{zone(w-34,w+34,{warn:.35,dur:1.9,look:'venom',k:.45,soft:true,quiet:true})}})})
  A.pose=t=>{const q=(t-t0)/(.66*s);if(q<0)return [225,300,1,0];if(q<.7)return [mix2(p,u,ease(q*1.8)),330-60*smooth(q*1.4),1,.1*sn(t*22)];if(q<1)return [u,mix2(270,FLOOR-62,((q-.7)/.3)**2),1.15,0];return [u,mix2(FLOOR-62,330,smooth((q-1.12)*3)),1.02,0]}
  A.top=t=>(t-t0)/(.66*s)>.65
  A.under=t=>{if(!A.shown)return;g.save();g.lineCap='round';for(const [w,c] of [[58,'#2a0509'],[46,'#a01424'],[14,'#ffb23a']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(bx,176);g.bezierCurveTo(bx+70*sn(t*4),250,A.u-90*sn(t*4),A.v-130,A.u,A.v-40);g.stroke()}g.restore()}
  return .5+n*W+1}],
 ['Shuriken de vidro','A linha mostra o ricochete',(L,s)=>{ // One huge blade, predicted bounce path.
  const n=1+L,W=1.62*s;let pts=null,t0=0
  every(n,.5,W,()=>{t0=A.t;const a=pick([-1,1]),w=a<0?28:422,l=C(x+rnd(-30,30),60,390),out=w===28?422:28;pts=[[225,270],[w,430],[l,FLOOR+4],[mix2(l,out,.86),380],[225,270]];spot(l,104,{warn:.98*s,dur:.2,k:1.2,boom:150});});
  const pos=q=>{if(!pts)return [225,270];const S=[0,.42,1,1.3,1.6],i=q<.42?0:q<1?1:q<1.3?2:3,k=C((q-S[i])/(S[i+1]-S[i]));return [mix2(pts[i][0],pts[i+1][0],k),mix2(pts[i][1],pts[i+1][1],k)]}
  A.pose=t=>{const [u,v]=pos((t-t0)/(.98*s));return [u,v,.86,t*17]}
  A.top=()=>true
  A.over=t=>{const q=(t-t0)/(.98*s);if(!pts||q>1)return;g.save();g.globalAlpha*=.8;g.strokeStyle='#64dfff';g.lineWidth=4;g.setLineDash([14,10]);g.lineDashOffset=-t*90;g.beginPath();pts.slice(0,3).forEach(p=>g.lineTo(...p));g.stroke();g.restore()}
  return .5+n*W+.3}],
 ['Pêndulo de ferro','Só as paredes escapam do arco',(L,s)=>{ // A wrecking ball swings, the pivot follows the player.
  const n=2+L,W=1.24*s,R=262;let c=225,t0=9e9,d=1
  every(n,.6,W,i=>{c=C(x,120,330);d=-d;t0=A.t;lane(c,205,{warn:.84*s,dur:.24,look:'arcfloor',k:1.15,hit:()=>{spray(c,FLOOR+10,26,'#ffd35c',460);shake=10;mix.play('clang')}});if(c>225)A.safe.push({c:62,w:90,t:0,d:.95*s});else A.safe.push({c:388,w:90,t:0,d:.95*s})})
  const ang=t=>{const q=(t-t0)/(.98*s);return q<0?.9*d:-d*.98*cs(C(q,0,1.35)*Math.PI)}
  A.pose=t=>[c+R*sn(ang(t)),398+R*cs(ang(t))*.98,.92,-ang(t)]
  A.over=()=>{g.save();g.beginPath();g.rect(-10,196,470,600);g.clip();chain(c,170,A.u,A.v-70,36);g.restore()}
  A.top=()=>true
  return .6+n*W+.3}],
 ['Tridente polar','Corra para longe do impacto',(L,s)=>{ // Trident lands, crystals spread outwards and stop.
  const n=1+L,W=1.6*s;let u=225,t0=9e9;const ice_=[]
  every(n,.5,W,()=>{u=x;t0=A.t;const w=u;spot(w,72,{warn:.66*s,dur:.2,k:1.1,boom:150});for(let i=1;i<4;i++)for(const d of [-1,1]){const c=w+d*i*54;if(c>-10&&c<460){ice_.push({u:c,t:A.t+.66*s+i*.13});lane(c,50,{warn:.66*s+i*.13,dur:.32,look:'none',k:.95,cold:true,quiet:true})}}ice_.push({u:w,t:A.t+.66*s});A.safe.push(w<225?{c:mix2(w+190,410,.5),w:80,t:0,d:1.1*s}:{c:mix2(40,w-190,.5),w:80,t:0,d:1.1*s})})
  A.pose=t=>{const q=(t-t0)/(.66*s);if(q<0)return [225,280,.95,0];if(q<.55)return [mix2(225,u,ease(q*2)),mix2(280,240,q),1,Math.PI*0+sn(t*50)*.03];if(q<1)return [u,mix2(240,FLOOR-70,((q-.55)/.45)**2),1.1,Math.PI];return [u,FLOOR-70-360*smooth((q-1.5)*1.6),1.1,Math.PI*(1-smooth((q-1.5)*2))]}
  A.top=t=>(t-t0)>.4*s
  A.over=t=>{for(const o of ice_){const q=t-o.t;if(q<-.5||q>.62)continue;if(q<0){g.save();g.globalAlpha*=.6;glow(o.u,FLOOR+20,34*C((q+.5)*2),'#22edff',.7);g.restore()}else{g.save();g.globalAlpha*=C((.62-q)*5);crystals(o.u,58,ease(q*7));g.restore()}}}
  return .5+n*W+.35}],
 ['Bobina inversa','Troque de faixa a cada pulso',(L,s)=>{ // Two sets of floor plates alternate.
  const n=4+L*2,W=.78*s;let k=0,t0=0
  every(n,.5,W,i=>{k=i%2;t0=A.t;for(let j=0;j<6;j++)if(j%2===k)zone(j*75,j*75+75,{warn:.58*s,dur:.2,look:'plate',k:1,quiet:j>1})})
  A.under=t=>{const h=C(t*3)*C((A.len-t)*4);g.save();g.globalAlpha*=h;for(let j=0;j<6;j++){g.fillStyle=j%2?'#2a1240cc':'#10233acc';g.strokeStyle=j%2?'#d46bff':'#4fc8ff';g.lineWidth=2.5;g.beginPath();g.roundRect(j*75+4,FLOOR-46,67,92,10);g.fill();g.stroke()}g.restore()}
  A.over=t=>{const h=C(t*3)*C((A.len-t)*4),q=(t-t0)/(.58*s);g.save();g.globalAlpha*=h;for(const u of [22,428])gun_(13,u,FLOOR-86,92);if(t0&&q>1&&q<1.4)for(let j=k;j<6;j+=2){const u=j*75+37;bolt(A.u,A.v+90,u,FLOOR-30,'#d46bff',j*9+Math.floor(t*30),6,30);glow(u,FLOOR,62,'#e6b0ff',.9)}g.restore()}
  A.pose=t=>[225,284+7*sn(t*12),1.05+.08*((t-t0)/(.58*s)>1),sn(t*2.6)*.1]
  return .5+n*W+.35}],
 ['Besta abissal','A flecha crava e depois explode',(L,s)=>{ // Bolts stick to the floor, then detonate wider.
  const n=3+L*2,W=.82*s,S=[]
  every(n,.5,W,i=>{const u=x;S.push({u,t:A.t});lane(u,50,{warn:.54*s,dur:.16,look:'thin',k:.95});at(A.t+.54*s,()=>{shake=6;mix.play('clang')});spot(u,100,{warn:1.4*s,dur:.22,k:1.1,quiet:true,boom:180,late:.5})})
  A.pose=t=>{const o=S.at(-1),q=o?(t-o.t)/(.54*s):0;return [o?mix2(A.u||225,o.u,.16):225,262-(q>1&&q<1.3?26:0),1.05,0]}
  A.over=t=>{for(const o of S){const q=(t-o.t)/(.54*s),e=t-o.t;if(e>1.4*s||q<.7)continue;const v=mix2(300,FLOOR-34,C((q-.7)/.3)**1.4),hot=e>1*s&&sn(t*38)>0;if(q>1){glow(o.u,FLOOR-10,hot?84:46,hot?'#ff5a4a':'#41baff',.7)}foeA(10,o.u,v,96,0,140)}}
  return .5+n*W+1.1*s}],
 ['Corte tóxico','Fique no meio. Depois saia dele',(L,s)=>{ // Saws close along the floor, then acid falls in the middle.
  const n=1+L,W=2.05*s;let c=225,t0=9e9
  every(n,.5,W,()=>{c=rnd(130,320);t0=A.t;gap(c,132,{warn:.85*s,dur:.5*s,look:'floor',k:1.05});at(A.t+1.12*s,()=>spot(c,136,{warn:.72*s,dur:.25,k:1.05,boom:190,drop:(q,u)=>{gun_(8,u,mix2(A.v+60,FLOOR,q*q),110)}}))})
  A.over=t=>{const e=(t-t0)/s;if(e<0)return;const k=e<.85?.12*smooth(e*3)+.88*C((e-.55)/.3)**1.6:1-smooth((e-1.3)*3);for(const d of [-1,1]){const u=mix2(d<0?-60:510,c+d*112,k);for(let j=1;j<5;j++){glow(u+d*j*22,FLOOR+22,20,'#89ff35',.5*k)}if(k>.6)spray(u,FLOOR+30,1,'#c6ff6a',260,.35);foeA(11,u,FLOOR-6,122,t*18*-d)}}
  A.pose=t=>[mix2(225,c,.7),276,1.05,sn(t*34)*.025]
  return .5+n*W+.35}],
 ['Incubadora','Rebata as crias ou fuja delas',(L,s)=>{ // Eggs hatch into chasers.
  const n=2+L*2
  every(n,.5,.7*s,i=>{const u=x>225?rnd(38,90):rnd(360,412);fly({r:30,k:1,life:1.95,path:(m,t)=>{const T=.55*s;if(t<T){const q=t/T;m.u0??=A.u;return [mix2(m.u0,u,q),mix2(300,FLOOR+4,q*q)]}m.live=true;const d=t<T+.2||t>1.4?0:Math.sign(x-m.u)*Math.min(Math.abs(x-m.u),m.dt*(135+25*L));return [m.u+d,FLOOR+4]},draw:m=>{const T=.55*s;if(m.t<T){glow(m.u,m.v,34,'#ff304d',.7);g.fillStyle='#ff5a3a';g.strokeStyle='#3a0508';g.lineWidth=4;g.beginPath();g.ellipse(m.u,m.v,19,25,m.t*9,0,TAU);g.stroke();g.fill()}else{const hot=m.t>1.4&&sn(m.t*40)>0;glow(m.u,m.v,hot?52:30,'#ff304d',.6);foeA(12,m.u,m.v-8+3*sn(m.t*30),88+(hot?10:0),sn(m.t*22)*.12)}},end:m=>{spot(m.u,92,{warn:.02,dur:.16,look:'none',quiet:true,k:1});boom(m.u,FLOOR,130)}})})
  A.pose=t=>[225+36*sn(t*2),284,1.05+.06*sn(t*9),0]
  return .5+n*.7*s+1.75}],
 ['Patrulha dourada','A rajada segue você. Não pare',(L,s)=>{ // A gatling stream lags behind the player.
  const D=2+L*.3;let f=x,n=0,sp=0;const B=L
  every(B,.55,D+.55,()=>{f=x<225?430:20;sp=A.t})
  A.tick=(t,dt)=>{const e=t-sp;if(!sp||e>D)return;f+=C(x-f,-1,1)*Math.min(Math.abs(x-f),dt*(118+16*L));if(e>.5&&(n+=dt)>.075){n=0;const u=A.u+(Math.floor(e*13)%2?52:-52),v=A.v+38,tx=f+rnd(-13,13),T=.36;fly({u,v,a:(tx-u)/T,b:(FLOOR-v)/T,r:19,k:.55,life:.5,draw:m=>{const r=Math.atan2(m.b,m.a);glow(m.u,m.v,15,'#ffc029',.8);g.save();g.translate(m.u,m.v);g.rotate(r);rect(-22,-3.5,30,7,'#ffe9a0',3);g.restore()}});spray(tx,FLOOR+18,1,'#ffd35c',200,.3);if(Math.floor(e*13)%3===0)mix.play('clang')}}
  A.over=t=>{const e=t-sp;if(!sp||e>D+.2)return;g.save();g.globalAlpha*=.85;gun_(10,f,FLOOR,70,t*5);g.restore();if(e>.5)for(const d of [-52,52])glow(A.u+d,A.v+40,26+14*Math.random(),'#fff0a0',.9)}
  A.pose=t=>[mix2(225,450-f,.45),276+10*sn(t*6),1.05,C((f-A.u)/900,-.25,.25)*-1]
  return .55+B*(D+.55)+.2}],
 ['Armadilha de aço','Nascem onde você pisa. Não pare',(L,s)=>{ // Traps snap at every footprint.
  const n=6+L*2,S=[]
  every(n,.5,.34*s,()=>{const u=x;S.push({u,t:A.t});spot(u,84,{warn:.74*s,dur:.18,look:'none',k:1.05,hit:()=>{mix.play('clang');shake=6;spray(u,FLOOR-10,12,'#ffd35c',330)}})})
  const T=.5+n*.34*s+.45;let c=225
  at(T,()=>{c=x;spot(c,176,{warn:.85*s,dur:.3,k:1.3,boom:260,big:true})})
  A.over=t=>{for(const o of S){const e=(t-o.t)/(.74*s);if(e>1.7)continue;const k=e<1?C((e-.86)/.14):1,a=mix2(1.05,.1,k),h=C(e*4)*C((1.7-e)*4);g.save();g.globalAlpha*=h;g.translate(o.u,FLOOR+16);g.strokeStyle='#ff4055';g.lineWidth=3;g.beginPath();g.ellipse(0,6,42,13,0,0,TAU);g.stroke();for(const d of [-1,1]){g.save();g.scale(d,1);g.rotate(a);jaw(46);g.restore()}g.restore()}}
  A.pose=t=>t<T?[mix2(225,x,.35),270+8*sn(t*14),1,0]:[mix2(225,c,smooth((t-T)*4)),mix2(260,FLOOR-70,C((t-T-.4*s)/(.45*s))**2),1.35,0]
  A.top=t=>t>T
  return T+1.5*s}],
 ['Asas da noite','Escape entre as asas da formação',(L,s)=>{ // V-formations of bats in the dark, then the big one.
  const n=1+L,W=1.25*s
  at(.2,()=>mix.play('dark'))
  every(n,.6,W,i=>{const c=C(x,110,340),flip=i%2;for(let j=-2;j<=2;j++){const u=c+j*118,lag=(flip?2-Math.abs(j):Math.abs(j))*.1;fly({u,v:TOP+30,r:21,k:.85,life:1.7,small:true,path:(m,t)=>[u+7*sn(t*12+j),TOP+40+C(t-lag-.4*s,0,9)*620/s],draw:m=>{if(m.t<lag+.4*s){g.save();g.globalAlpha*=.4;rect(u-20,TOP+60,40,440,'#ff4141');g.restore()}for(let q=1;q<4;q++)glow(m.u,m.v-q*16,16,'#ff3047',.45);const f=1-.3*Math.abs(sn(m.t*15));cena.avatar(15,false,m.u,m.v,112*f+16,0)}})}for(const d of [-59,59])A.safe.push({c:C(c+d,50,400),w:48,t:0,d:1*s})})
  const T=.6+n*W+.45;let u=225
  at(T,()=>{u=x;lane(u,140,{warn:.78*s,dur:.28,k:1.2,look:'lane',boom:230,big:true})})
  A.under=()=>{const k=C(A.t*2)*C((A.len-A.t)*2.5);g.save();g.globalAlpha*=.66*k;rect(-10,82,470,730,'#05020c');g.restore();glow(225,250,150,'#ff3047',.35*k)}
  A.pose=t=>t<T?[225,270+18*sn(t*5),1.05-.08*Math.abs(sn(t*9)),0]:[mix2(225,u,smooth((t-T)*4)),(t-T)<.78*s?mix2(260,FLOOR-60,C((t-T-.42*s)/(.36*s))**2):FLOOR-60+420*(t-T-.9*s),1.4,0]
  A.top=t=>t>T
  return T+1.35*s}],
 ['Ilusão da raposa','Fique entre as chamas do anel',(L,s)=>{ // Teleports, each time opening a rotating ring.
  const n=2+L,W=1.35*s;let p=[225,290],t0=0
  every(n,.5,W,i=>{p=[[135,340],[315,320],[225,400],[150,300],[300,360]][i%5];t0=A.t;const N=11,r0=rnd(0,1),dir=i%2?1:-1,[cu,cv]=p;at(A.t+.5*s,()=>{mix.play('super',22);for(let j=0;j<N;j++){const a=(j+r0)/N*TAU;fly({r:23,k:.85,life:2.3,path:(m,t)=>{const R=40+t*265/s,b=a+dir*t*.32;return [cu+cs(b)*R,cv+sn(b)*R]},draw:m=>{glow(m.u,m.v,32,'#bf68ff',.85);glow(m.u,m.v,12,'#ffffff',.9);big2(15,m.u,m.v,46,m.t*5)}})}})})
  A.pose=t=>{const q=(t-t0)/s;return t0?[p[0],p[1]+8*sn(t*6),.98,0]:[225,290,.9,0]}
  A.fade=t=>{const q=(t-t0)/s;return t0?C(q*5)*C((1.25-q)*6):1}
  A.over=t=>{const q=(t-t0)/s;if(t0&&q<.35)rings.length<8&&Math.random()<.3&&rings.push({u:p[0],v:p[1],z:150,c:'#bf68ff',t:0,d:.4})}
  return .5+n*W+1.1}],
 ['Giro astral','Desvie das colunas e das estrelas',(L,s)=>{ // A carousel of star columns.
  const D=3.6+L*.6,w=(1.2+.15*L)*pick([-1,1]),N=2,col=(j,t)=>{const a=j*TAU/N+w*Math.max(0,t-1.2)+1;return [225+186*cs(a),sn(a)]}
  let T=0;for(let j=0;j<N;j++)at(.5,()=>lane(()=>col(j,A.t)[0],52,{warn:.9,dur:D-1.2,look:'none',k:.95,quiet:j>0,when:()=>col(j,A.t)[1]>.68,soon:()=>col(j,A.t+.4)[1]>.6||col(j,A.t)[1]>.6,reach:()=>{const p=col(j,A.t)[0],q=col(j,A.t+.45)[0];return [Math.min(p,q)-26,Math.max(p,q)+26]}}))
  every(Math.floor(D/1.15),1.2,1.15,i=>{const u=x<225?66:384;spot(u,104,{warn:1*s,dur:.22,k:1,boom:150,drop:(q,w)=>big2(15,w,mix2(TOP,FLOOR,q*q),84,q*6)})})
  A.over=t=>{const h=C((t-.4)*2)*C((A.len-t)*3);[0,1].map(j=>[...col(j,t),j]).sort((a,b)=>a[1]-b[1]).forEach(([u,z,j])=>{const f=z>.68,k=(f?1:.28)*h,on=C((t-1.4)*4);g.save();g.globalAlpha*=k;if(on<1&&f){rect(u-26,TOP+80,52,430,'#ff41414d')}beam(u,TOP+84,712,(f?44:18)*Math.max(.12,on),['#5decff','#c79bff','#ff8ad8'][j],1);big2(15,u,FLOOR+8,(f?86:44)*Math.max(.4,on),t*3);big2(15,u,TOP+92,f?70:40,-t*3);g.restore()});g.save();g.globalAlpha*=h*.7;g.strokeStyle='#ffd35c';g.lineWidth=3;for(const v of [TOP+92,FLOOR+8]){g.beginPath();g.ellipse(225,v,186,16,0,0,TAU);g.stroke()}g.restore()}
  A.pose=t=>[225,288,1.05,t*w*.5]
  return D+.45}]]
 // --- Vector props -------------------------------------------------------------------
 function scythe(l){g.lineJoin='round';g.strokeStyle='#14210a';g.lineWidth=16;g.beginPath();g.moveTo(0,-40);g.lineTo(0,l-40);g.stroke();g.strokeStyle='#5a6470';g.lineWidth=9;g.stroke();const y=l-54;glow(-60,y+16,110,'#89ff35',.5);g.beginPath();g.moveTo(8,y-14);g.quadraticCurveTo(-120,y-26,-190,y+92);g.quadraticCurveTo(-96,y+18,8,y+26);g.closePath();g.fillStyle='#c9ff8a';g.strokeStyle='#14210a';g.lineWidth=5;g.fill();g.stroke();g.beginPath();g.moveTo(-6,y+2);g.quadraticCurveTo(-108,y-4,-182,y+84);g.strokeStyle='#ffffff';g.lineWidth=3;g.stroke()}
 function jaw(w){g.fillStyle='#9aa7b8';g.strokeStyle='#141a24';g.lineWidth=3;g.beginPath();g.moveTo(0,4);g.lineTo(w,4);g.lineTo(w,-7);for(let i=4;i>0;i--){g.lineTo(w*(i-.0)/4,-7);g.lineTo(w*(i-.5)/4,-25)}g.lineTo(0,-7);g.closePath();g.stroke();g.fill();g.fillStyle='#ffc93c';g.fillRect(w*.35,-3,w*.3,5)}
 function hexa(u,v,z,k){if(z<=2)return;g.save();g.beginPath();for(let i=0;i<6;i++)g.lineTo(u+z*sn(i*TAU/6),v+z*cs(i*TAU/6));g.closePath();g.fillStyle='#1c1405dd';g.fill();if(k>0){g.save();g.clip();g.fillStyle=k<1?'#ff9a1f99':'#ffb21a';g.fillRect(u-z,v+z-2*z*k,z*2,z*2);if(k>=1){g.fillStyle='#fff0a0aa';for(let i=0;i<4;i++){const q=(clock*.7+i*.27+u*.01)%1;g.beginPath();g.arc(u+(noise(i+u)-.5)*z,v+z*.7-q*z*1.4,4*(1-q)+1,0,TAU);g.fill()}}g.restore()}g.strokeStyle=k>0?k<1?'#ff5a2a':'#ffe08a':'#8a6a1a';g.lineWidth=k>0&&k<1?5:3;g.stroke();g.restore()}
 // --- Zones on screen ------------------------------------------------------------------
 function paintZone(z,low){
  const a=C(val(z.a),-10,460),b=C(val(z.b),-10,460),w=b-a,u=(a+b)/2,c=A.c;if(w<=0||z.look==='none'||z.back&&z.look!=='laser')return
  if(z.late&&z.t<z.warn*z.late)return
  const q=C(z.t/z.warn),on=z.t>=z.warn,p=(z.t-z.warn)/z.dur,pulse=.5+.5*sn(A.t*(12+18*q))
  g.save()
  if(low&&!on){ // Warning: always red, always on the floor.
   if(['lane','laser','charge','anchor','orbital','thin','thunder'].includes(z.look)){const f=g.createLinearGradient(0,TOP+40,0,700);f.addColorStop(0,'#ff303000');f.addColorStop(1,'#ff3030');g.fillStyle=f;g.globalAlpha*=.16+.26*q+.08*pulse;g.fillRect(a,TOP+40,w,506);g.globalAlpha=1;g.strokeStyle='#ff5a4a';g.lineWidth=2;for(const e of [a,b]){g.globalAlpha=.75;g.beginPath();g.moveTo(e,TOP+110);g.lineTo(e,702);g.stroke()}
    if(z.look==='charge'){g.strokeStyle='#ffd35c';g.lineWidth=6;g.lineCap='round';for(let i=0;i<4;i++){const v=330+((A.t*330+i*92)%368);g.globalAlpha=.75;g.beginPath();g.moveTo(u-w*.26,v-16);g.lineTo(u,v+6);g.lineTo(u+w*.26,v-16);g.stroke()}}}
   if(['spot','fire','geyser','lane','charge','anchor','orbital','follow','thunder','thin'].includes(z.look)){g.globalAlpha=.9;g.strokeStyle='#ff4a3a';g.fillStyle='#ff303044';g.lineWidth=4;g.beginPath();g.ellipse(u,FLOOR+18,w/2,Math.min(30,w*.24),0,0,TAU);g.fill();g.stroke();g.fillStyle='#ff5a3acc';g.beginPath();g.ellipse(u,FLOOR+18,w/2*q,Math.min(30,w*.24)*q,0,0,TAU);g.fill()}
   if(['floor','gate','void','burn','arc','plate','arcfloor'].includes(z.look)){const f=g.createLinearGradient(0,FLOOR-90,0,FLOOR+52);f.addColorStop(0,'#ff303000');f.addColorStop(1,'#ff3030');g.fillStyle=f;g.globalAlpha=.25+.4*q*(.7+.3*pulse);g.fillRect(a,FLOOR-90,w,142);g.beginPath();g.rect(a,FLOOR+34,w,14);g.clip();g.globalAlpha=.9;g.fillStyle='#ff4a3a';for(let i=a-40;i<b+20;i+=26){g.beginPath();g.moveTo(i+((A.t*40)%26),FLOOR+48);g.lineTo(i+12+((A.t*40)%26),FLOOR+34);g.lineTo(i+24+((A.t*40)%26),FLOOR+34);g.lineTo(i+12+((A.t*40)%26),FLOOR+48);g.fill()}}
  }
  if(!low&&!on){if(z.drop&&q>.12)z.drop(C((q-.12)/.88),u);if(z.draw)z.draw(z,q)
   if(z.look==='laser'){g.globalAlpha=.5+.5*pulse;rect(u-1.5,A.v+30,3,FLOOR-A.v,'#ffd0c8')}}
  if(!low&&on&&p<1.0001){const k=1-p,e=C(k*4)*C(p*12+.35)
   if(z.draw&&p<.6){g.globalAlpha=1-p*1.6;z.draw(z,1);g.globalAlpha=1}
   if(z.look==='laser'){const wob=1+.12*sn(A.t*70);glow(u,A.v+52,w*.9,c,e);beam(u,A.v+46,712,w*.78*wob*e,c,1);glow(u,FLOOR+18,w*1.1,'#ffffff',.55*e);if(Math.random()<.5)spray(u,FLOOR+20,1,c,300,.35)}
   if(z.look==='orbital'){beam(u,84,712,w*.9*e,c,1);glow(u,FLOOR+10,w*1.3,'#ffffff',.7*e)}
   if(z.look==='lane'||z.look==='charge'){g.globalAlpha=.5*k;const f=g.createLinearGradient(a,0,b,0);f.addColorStop(0,c+'00');f.addColorStop(.5,c);f.addColorStop(1,c+'00');g.fillStyle=f;g.fillRect(a,TOP,w,510)}
   if(z.look==='geyser'){const h=e*210;const f=g.createLinearGradient(0,FLOOR+30-h,0,FLOOR+30);f.addColorStop(0,'#ffffff00');f.addColorStop(.3,'#8ff4ffcc');f.addColorStop(1,'#22edff');g.fillStyle=f;g.fillRect(u-w*.36,FLOOR+30-h,w*.72,h);foeA(8,u,FLOOR+30-h*.92,w*1.25);foeA(8,u,FLOOR+6,w*1.35)}
   if(z.look==='fire'){for(let i=0;i<3;i++)glow(u+(i-1)*12,FLOOR+8-i*16,34,i%2?'#ffd23a':'#ff5a1f',.8*e);gun_(2,u,FLOOR-22,64*e+8,Math.PI,96*e+8)}
   if(z.look==='arc'){const l=a<100?a+6:a,r=b>400?b-6:b;for(let i=0;i<4;i++)bolt(l,560+i*34,r,575+i*32,'#d46bff',i*13+Math.floor(A.t*26),4,24);glow(u,630,w*.55,'#d46bff',.5*e)}
   if(z.look==='plate'){g.globalAlpha=.8*e;rect(a+4,FLOOR-46,w-8,92,'#e6b0ff',10)}
   if(z.look==='thunder'){bolt(u+20,90,u,FLOOR,'#e6b0ff',Math.floor(A.t*24)+u,7,34);glow(u,FLOOR,60,'#ffffff',.8*e)}
   if(z.look==='floor'||z.look==='void'||z.look==='arcfloor'){g.globalAlpha=.75*k;const f=g.createLinearGradient(0,FLOOR-230,0,FLOOR+52);f.addColorStop(0,c+'00');f.addColorStop(1,c);g.fillStyle=f;g.fillRect(a,FLOOR-230,w,282);if(p<.35){g.globalAlpha=.8*(1-p/.35);const h=g.createLinearGradient(0,FLOOR-70,0,FLOOR+52);h.addColorStop(0,'#ffffff00');h.addColorStop(1,'#ffffff');g.fillStyle=h;g.fillRect(a,FLOOR-70,w,122)}}
   if(z.look==='venom'){g.globalAlpha=C(p*8)*C(k*5);glow(u,FLOOR+18,w*.8,'#ff304d',.5);g.fillStyle='#8c1030';g.strokeStyle='#ff5a78';g.lineWidth=3;g.beginPath();g.ellipse(u,FLOOR+20,w/2+4*sn(A.t*6),16+2*sn(A.t*8),0,0,TAU);g.fill();g.stroke();g.fillStyle='#ff8aa0';for(let i=0;i<3;i++){const h=(A.t*1.2+i*.33)%1;g.beginPath();g.arc(u+(i-1)*17,FLOOR+18-h*24,4*(1-h)+1,0,TAU);g.fill()}}
   if(z.look==='anchor'){const v=p<.45?mix2(A.v,FLOOR-34,C(p/.12)):mix2(FLOOR-34,TOP,smooth((p-.45)/.5));chain(u,TOP-10,u,v-54,34);anchor(u,v,1.15);glow(u,v+30,60,'#41baff',.5)}
   if(z.look==='thin'){g.globalAlpha=.5*k;rect(a+w*.3,TOP+60,w*.4,460,c)}
  }
  g.restore()
 }
 function anchor(u,v,z){g.save();g.translate(u,v);g.scale(z,z);g.lineCap=g.lineJoin='round';for(const [w,c] of [[21,'#0c1a2a'],[12,'#8fb4c8'],[4,'#e8f8ff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,-46,9,0,TAU);g.moveTo(0,-36);g.lineTo(0,36);g.moveTo(-20,-22);g.lineTo(20,-22);g.moveTo(-34,8);g.quadraticCurveTo(-28,38,0,40);g.quadraticCurveTo(28,38,34,8);g.stroke()}g.restore()}
 // --- Run -------------------------------------------------------------------------------
 const colors=['#ff6327','#ffc84a','#ffa74a','#ff4055','#ffce40','#ff3254','#64dfff','#ffc733','#22edff','#d46bff','#41baff','#89ff35','#ff304d','#ffc029','#ff843b','#ff3047','#bf68ff','#5decff']
 const book=b=>b?chiefs:elites
 function begin(id,b,L){
  const s=1-.09*(L-1);A={id,b,L,t:0,c:colors[id],cues:[],zones:[],flies:[],safe:[],backs:0,u:bx,v:176,z:.2,r:0,u0:bx,pull:0,top:()=>false,pose:()=>[225,280,1,0],tick(){},under(){},over(){},len:4}
  parts=[];booms=[];rings=[];trail=[];A.len=book(b)[id][2](L,s);A.say=time+2.6
  rings.push({u:bx,v:150,z:260,c:A.c,t:0,d:.6});spray(bx,170,30,A.c,380);return A.len
 }
 function stop(){A=null}
 function reset(){A=null;parts=[];booms=[];rings=[];trail=[]}
 function tick(dt){
  for(const p of parts){p.t+=dt;p.u+=p.a*dt;p.v+=p.b*dt;p.b+=p.g*dt}parts=parts.filter(p=>p.t<p.d)
  for(const p of booms)p.t+=dt;booms=booms.filter(p=>p.t<p.d);for(const p of rings)p.t+=dt;rings=rings.filter(p=>p.t<p.d)
  if(!A)return
  if(bh<=0||hp<=0){stop();return}
  if(time<iceTime)return
  A.t+=dt;const now=A
  for(const c of now.cues)if(!c.done&&c.t<=now.t){c.done=true;c.fn()}
  now.tick(now.t,dt);if(A!==now)return
  for(const z of now.zones){
   z.t+=dt;if(z.t<z.warn)continue
   if(!z.fired){z.fired=true;const u=(C(val(z.a),0,450)+C(val(z.b),0,450))/2;z.hit?.();if(z.boom)boom(u,FLOOR,z.boom,now.c,z.big);if(['laser','orbital'].includes(z.look))mix.play('rail');if(z.look==='thunder'||z.look==='arc')mix.play('rail')}
   if(z.t<z.warn+z.dur&&(!z.when||z.when())&&x>val(z.a)-9&&x<val(z.b)+9){strike(z.k,z.mate||z);if(A!==now)return;if(z.cold&&shield<=0&&eq[2]!==17&&eq[0]!==24)slow=Math.max(slow,time+.9)}
  }
  now.zones=now.zones.filter(z=>z.t<z.warn+z.dur);for(const q of now.safe)q.t+=dt;now.safe=now.safe.filter(q=>q.t<q.d)
  for(const m of now.flies){
   m.t+=dt;m.dt=dt;m.u??=now.u
   const ou=m.u,ov=m.v;if(m.path)[m.u,m.v]=m.path(m,m.t);else{m.u+=m.a*dt;m.v+=m.b*dt;m.b+=m.g*dt}
   const l=Math.hypot(m.u-ou,m.v-ov)||1;m.sp=l/dt;m.du=(m.u-ou)/l;m.dv=(m.v-ov)/l
   if(m.k&&m.r&&Math.abs(m.v-FLOOR)<m.r+20&&Math.abs(m.u-x)<m.r+16&&(m.live!==undefined||m.t>.1)){const back=shield>0;strike(m.k,m);if(A!==now)return;burst(m.u,m.v,back?gold:now.c,12);m.dead=true}
   else if(shield>0&&m.k&&Math.hypot(m.u-x,m.v-FLOOR)<80){strike(m.k,m);if(A!==now)return;burst(m.u,m.v,gold,10);m.dead=true}
   if(m.t>m.life||m.v>760){if(!m.dead)m.end?.(m);m.dead=true}
  }
  now.flies=now.flies.filter(m=>!m.dead)
  // Where the creature is. It grows out of the rival tank and dissolves at the end.
  const p=now.pose(now.t);now.shown=!!p
  if(p){const k=smooth(now.t/.5),[u,v,z,r]=p;now.u=mix2(now.u0,u,k);now.v=mix2(176,v,k);now.z=mix2(.18,z,k);now.r=r}else{now.u=225;now.v=280}
  trail.push([now.u,now.v,now.z,now.r]);if(trail.length>10)trail.shift()
  if(now.t>=now.len){rings.push({u:now.u,v:now.v,z:230,c:now.c,t:0,d:.5});if(now.shown)spray(now.u,now.v,30,now.c,360);stop()}
 }
 function body(){
  if(!A.shown)return
  const o=C((A.len-A.t)*5)*C(A.t*6)*(A.fade?A.fade(A.t):1),z=(A.b?298:236)*A.z,q=trail[0],d=q?Math.hypot(A.u-q[0],A.v-q[1]):0
  g.save();g.globalAlpha*=o;glow(A.u,A.v,z*.62,A.c,.42+.08*sn(A.t*9))
  if(d>26)for(let i=1;i<trail.length-2;i+=2){const [u,v,s,r]=trail[i];g.save();g.globalAlpha*=.07+.03*i;cena.avatar(A.id,A.b,u,v,(A.b?298:236)*s,r);g.restore()}
  cena.avatar(A.id,A.b,A.u,A.v,z*(1+.018*sn(A.t*7)),A.r);g.restore()
 }
 const clip=()=>{g.save();g.beginPath();g.rect(-10,82,470,640);g.clip()}
 // Below shots and tanks.
 function low(){
  if(!A)return
  clip();g.save();g.globalAlpha*=.34*C(A.t*4)*C((A.len-A.t)*4);rect(-10,82,470,640,'#050814');g.restore()
  g.save();A.under(A.t);g.restore();for(const z of A.zones)paintZone(z,true)
  for(const q of A.safe){const c=val(q.c),k=C(q.t*6)*C((q.d-q.t)*6),w=q.w;g.save();g.globalAlpha*=k;const f=g.createLinearGradient(0,FLOOR-110,0,FLOOR+50);f.addColorStop(0,'#35d6ff00');f.addColorStop(1,'#35d6ff');g.save();g.globalAlpha*=.42+.12*sn(A.t*10);g.fillStyle=f;g.fillRect(c-w/2,FLOOR-110,w,158);g.restore();rect(c-w/2,FLOOR+42,w,6,'#7df3ff',3);g.strokeStyle='#7df3ff';g.lineWidth=5;g.lineCap='round';const v=FLOOR-92+7*sn(A.t*9);g.beginPath();g.moveTo(c-13,v-8);g.lineTo(c,v+5);g.lineTo(c+13,v-8);g.stroke();g.restore()}
  if(!A.top(A.t))body();g.restore()
 }
 // Above everything in the arena.
 function high(){
  clip()
  if(A){
   if(A.top(A.t)){body();if(Math.abs(A.u-x)<120&&A.v>FLOOR-190&&hp>0){g.save();g.globalAlpha*=.5;g.strokeStyle='#7df3ff';g.lineWidth=3;g.beginPath();g.arc(x,FLOOR,46,0,TAU);g.stroke();g.restore()}}
   for(const z of A.zones)paintZone(z,false)
   g.save();A.over(A.t);g.restore()
   for(const m of A.flies){g.save();m.draw(m);g.restore()}
   if(A.arrow&&A.t-A.arrow.t<A.arrow.w){const {u,d}=A.arrow,c=val(u);g.save();g.strokeStyle=gold;g.lineWidth=7;g.lineCap='round';for(let i=0;i<3;i++){const e=c+d*(46+i*24+((A.t*60)%24));g.globalAlpha=.9-.25*i;g.beginPath();g.moveTo(e-d*7,FLOOR-86);g.lineTo(e+d*7,FLOOR-72);g.lineTo(e-d*7,FLOOR-58);g.stroke()}g.restore()}
  }
  for(const o of booms){const k=o.t/o.d;g.save();g.globalAlpha=1-k*k;glow(o.u,o.v,o.z*.8*(1-k*.4),'#ffd9a0',.7);tile(specialVfx,12+Math.min(3,Math.floor(k*4)),o.u,o.v-o.z*.12,o.z*(.75+.6*k),o.z*(.75+.6*k),o.r);g.restore()}
  for(const r of rings){const k=ease(r.t/r.d);g.save();g.globalAlpha=1-k;g.strokeStyle=r.c;g.lineWidth=10*(1-k)+1;g.beginPath();g.arc(r.u,r.v,r.z*k,0,TAU);g.stroke();g.restore()}
  g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const p of parts){const k=1-p.t/p.d;g.globalAlpha=k;g.strokeStyle=p.c;g.lineWidth=p.z*k;g.beginPath();g.moveTo(p.u,p.v);g.lineTo(p.u-p.a*.04,p.v-p.b*.04);g.stroke()}g.restore()
  g.restore()
  if(A&&A.say>time){const k=C((A.say-time)*3)*C((time-A.say+2.6)*5);g.save();g.globalAlpha=k;fitTip(book(A.b)[A.id][1]);g.restore()}
 }
 function fitTip(t){g.save();g.globalAlpha*=.8;rect(66,537,318,32,'#060a16',9);g.restore();fitName(t,225,559,300,17,white)}
 // For the test bots: how bad is standing at u during the next h seconds?
 function danger(u,h=.45){
  if(!A)return 0;let n=0
  for(const z of A.zones){const q=z.warn-z.t,[a,b]=val(z.reach)||[val(z.a),val(z.b)],p=16+(z.pad||0);if(q<h&&u>a-p&&u<b+p&&(!z.when||z.soon()))n+=1+(h-Math.max(0,q))}
  for(const m of A.flies)if(m.k&&m.dt){
   if(m.aim){if(m.eta-m.t<h&&Math.abs(m.aim-u)<m.r+26)n+=1;continue}
   const v=m.dv*m.sp,w=m.du*m.sp,q=v>60?(FLOOR-m.v)/v:Math.abs(m.v-FLOOR)<60?0:9;if(q<-.08||q>=h)continue
   const a=m.u+w*Math.max(0,q),b=v>60?a:a+w*h;if(u>Math.min(a,b)-m.r-26&&u<Math.max(a,b)+m.r+26)n+=1
  }
  return n
 }
 return {begin,stop,reset,tick,low,high,danger,on:()=>!!A,pull:()=>A?.pull||0,name:(id,b)=>book(b)[id][0],tip:(id,b)=>book(b)[id][1],color:id=>colors[id],now:()=>A}
})()
