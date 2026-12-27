// Border Shooter Duel 0.32 • the twelve cannons of the third batch: their own shot, muzzle flash, impact, special and sounds.
// Cannons 24–35 follow the order of the sheets: Rebite, Tesoura, Cobra, Falcão, Coral, Cometa, Trovão, Víbora, Titânio, Boreal, Eclipse, Infinito.
const salvas=(()=>{
 const FIRST=24,TAU=Math.PI*2,C=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=k=>1-(1-C(k))**3,smooth=k=>{k=C(k);return k*k*(3-2*k)},sn=Math.sin,cs=Math.cos,mix2=(a,b,k)=>a+(b-a)*k,noise=i=>(Math.sin(i*127.1)*43758.5453%1+1)%1
 const files=['rebite','tesoura','cobra','falcao','coral','cometa','trovao','vibora','titanio','boreal','eclipse','infinito']
 const tint=['#ffb43a','#ff4a5a','#8dff3a','#4fb8ff','#8fe0ff','#59a8ff','#6fd0ff','#b8ff3a','#ffd9a0','#6dffb0','#ff8a2a','#ffe07a']
 // Size on screen, how it turns: 0 points where it flies, 1 spins.
 const bullet=[[25,38,0],[34,46,0],[40,46,0],[24,52,0],[34,48,0],[40,48,0],[40,46,0],[28,44,0],[44,62,0],[40,54,0],[44,44,1],[38,48,0]]
 const flare=[50,58,62,64,62,66,62,62,92,66,66,70],blast=[52,58,68,62,68,62,68,64,104,84,70,72]
 let shotArt,showArt,flareArt,blastArt
 const own=w=>w>=FIRST&&w<FIRST+12,n_=w=>w-FIRST
 // The four sheets have 4 columns and 3 rows.
 function cell(im,i,u,v,w,h=w,r=0){
  if(!im?.naturalWidth||w<=0||h<=0)return
  const a=im.naturalWidth/4,b=im.naturalHeight/3
  g.save();g.translate(u,v);if(r)g.rotate(r);g.drawImage(im,i%4*a+1,Math.floor(i/4)*b+1,a-2,b-2,-w/2,-h/2,w,h);g.restore()
 }
 const P=(i,u,v,w,h=w,r=0)=>cell(showArt,i,u,v,w,h,r),T=(i,u,v,w,h=w,r=0)=>cell(shotArt,i,u,v,w,h,r)
 // --- In the duel ----------------------------------------------------------------
 function draw(s){
  const i=n_(s.cannon),[w,h,spin]=bullet[i],z=1+.05*sn(time*26+s.x*.05),flip=i===1&&s.v>0?-1:1
  g.save();g.translate(s.x,s.y);g.rotate(spin?time*14:Math.atan2(s.v,-s.w)+(i===2?.16*sn(time*13+s.y*.03):0));g.scale(flip,1);cell(shotArt,i,0,0,w*1.25*z*(h/w>1.6?1.35:1),h*1.25*z);g.restore()
 }
 function muzzle(w){
  const i=n_(w),k=(time-fireAt)/.12;if(k>=1)return
  const z=flare[i]*(.72+.42*ease(k));g.save();g.globalAlpha=1-k*k;cell(flareArt,i,x,622-z*.44,z);g.restore()
 }
 function hit(w,u,v){events.push({salva:n_(w),u,y:v,size:blast[n_(w)],r0:Math.random()*TAU,t:time})}
 function burst_(a,t){const k=ease(t);g.save();g.globalAlpha=1-t*t;cell(blastArt,a.salva,a.u,a.y,a.size*(.6+.6*k),a.size*(.6+.6*k),[2,8,11,3,1].includes(a.salva)?0:a.r0);g.restore()}
 // Boreal: the ribbon of light runs up the beam.
 function aurora(a,t){
  g.save();g.globalAlpha=(1-t)**1.5;cena.kit.beam(a.u,146,618,20,tint[9],1);const run=(time*1500)%92
  for(let v=606+run-92;v>150;v-=92)cell(shotArt,9,a.u,v,58,104);g.restore()
 }
 // --- Specials ---------------------------------------------------------------------
 // fx: K is the kit of cena.js. T0 is where the blow lands in the recording, so sight and sound meet.
 const START=.05
 const sound=(K,i,old)=>K.cue(START,()=>{mix.dip(1);if(!mix.take('super-'+files[i],1,1,.2))mix.play('super',old)})
 const bang=(i,t,at,z,u,v=146,r=0,d=.62)=>{const q=(t-at)/d;if(q>0&&q<1){g.save();g.globalAlpha*=1-q*q;const s=z*(.45+.75*ease(q));cell(blastArt,i,u,v,s,s,r);g.restore()}}
 const shows=[
  // Small rivets nail the rival, then the red hot giant is hammered in.
  {name:'Chuva de rebites',len:2.5,total:62,text:'Uma rajada prega o rival e um rebite em brasa fecha a conta.',old:0,make(d,K){
   const N=12,go=i=>.12+i*.085,off=i=>[-46,30,-14,48,0,-32,18,-50,40,-6,26,-24][i];sound(K,0,0)
   for(let i=0;i<N;i++)K.cue(go(i)+.2,()=>{K.deal(d*.42/N,0);K.quake(4);K.spray(K.ex+off(i),150,5,'#ffb43a',240,.4)})
   K.cue(1.55,()=>{K.deal(d*.58,10);K.hitAt(230,1.7);K.ring(K.ex,146,380,'#ffb43a',14,.9);K.spray(K.ex,150,70,'#ffb43a',480,1.1,520,6)})
   return t=>{K.sky('#3a1400',.4*C(t*4)*C((2.4-t)*3))
    for(let i=0;i<N;i++){const q=(t-go(i))/.2,u=K.ex+off(i);if(q>0&&q<1){const a=mix2(K.px,u,q),b=mix2(600,150,q);for(let j=1;j<4;j++)K.glow(a,b+j*18,13,'#ffb43a',.5);T(0,a,b,46,66,Math.atan2(u-K.px,450))}bang(0,t,go(i)+.2,70,u,150,i,.3)}
    if(t>1.02&&t<1.98){const q=C((t-1.02)/.53),v=q<1?mix2(-120,150,q*q*q):150,z=q<1?190:190*(1-.35*C((t-1.55)*2.6));g.save();g.globalAlpha=C((1.98-t)*5);K.glow(K.ex,v,z*.7,'#ff6a1f',.8);if(q<1)for(let j=1;j<6;j++)K.glow(K.ex,v-j*30,60-j*8,'#ff8a2a',.5);P(0,K.ex,v,z,q<1?z:z*.72);g.restore()}
    bang(0,t,1.55,330,K.ex)}}},
  // The scissors close twice around the rival.
  {name:'Corte duplo',len:2.2,total:60,text:'Uma tesoura de plasma se fecha duas vezes no rival.',old:13,make(d,K){
   const A=1.01,B=1.25;sound(K,1,13)
   K.cue(A,()=>{K.deal(d*.4,1);K.hitAt(130,1);K.spray(K.ex,150,30,'#ff4a5a',420,.7)});K.cue(B,()=>{K.deal(d*.6,1);K.hitAt(220,1.6);K.flash(.25,'#ffd0d6');K.spray(K.ex,150,60,'#ff4a5a',520,1)})
   return t=>{K.sky('#30000a',.42*C(t*4)*C((2.1-t)*3));const k=smooth(t/.72),u=mix2(K.px,K.ex,k),v=mix2(600,226,k),shut=q=>q<0?0:q<.09?q/.09:C(1-(q-.09)/.1),s=Math.max(shut(t-A+.07),shut(t-B+.07)),f=C((1.75-t)*4)
    if(f>0){g.save();g.globalAlpha=f;K.glow(u,v-40,130,'#ff4a5a',.5);P(1,u,v,(130+110*k)*(1.08-.62*s),130+110*k,.12*sn(t*9)*(1-k));g.restore()}
    for(const [at,r] of [[A,.62],[B,-.62]]){const q=(t-at)/.3;if(q>0&&q<1)for(const c of [r,r+1.9]){g.save();g.translate(K.ex,146);g.rotate(c);K.beam(0,-260,260,26*(1-q),'#ff4a5a',1-q);g.restore()}}
    bang(1,t,A,200,K.ex);bang(1,t,B,330,K.ex)}}},
  // It rises from the tank, sways and strikes.
  {name:'Bote da serpente',len:2.4,total:58,text:'A serpente se ergue, balança e morde o rival.',old:4,make(d,K){
   const B=1.4;sound(K,2,4);K.cue(B,()=>{K.deal(d*.7,4);K.hitAt(210,1.5);K.spray(K.ex,150,60,'#8dff3a',460,1.1)});for(let i=0;i<3;i++)K.cue(B+.18+i*.16,()=>{K.deal(d*.1,8);K.spray(K.ex,150,10,'#8dff3a',240,.6)})
   return t=>{K.sky('#0c2a00',.45*C(t*3)*C((2.3-t)*3));const up=ease(t/.55),go=C((t-B+.2)/.2)**2,u=mix2(K.px+26*sn(t*6)*up,K.ex,go),v=mix2(600-150*up+8*sn(t*12),176,go),z=(90+130*up)*(1+.12*go),f=C((1.95-t)*4)
    for(let i=0;i<26;i++){const q=(noise(i)+t*.8)%1;K.glow(K.px+(noise(i*3)-.5)*220*up,620-q*300,8+6*noise(i*5),'#8dff3a',.55*(1-q)*C((B-t)*4))}
    if(go>0&&go<1)for(let j=1;j<7;j++){g.save();g.globalAlpha=.1;P(2,mix2(K.px,K.ex,go-j*.07),mix2(450,176,go-j*.07),z);g.restore()}
    if(f>0){g.save();g.globalAlpha=f;K.glow(u,v,z*.7,'#8dff3a',.55);P(2,u,v,z,z,.1*sn(t*6)*(1-go));g.restore()}
    const q=(t-B+.08)/.7;if(q>0&&q<1){const s=250*(1+.2*q),h=s*(q<.16?1.5-.75*q/.16:.75+.35*C((q-.16)*4));g.save();g.globalAlpha=1-q**3;cell(blastArt,2,K.ex,146,s,h);g.restore()}}}},
  // It climbs in a spiral of light and dives through the rival.
  {name:'Mergulho do falcão',len:2.2,total:68,text:'O falcão abre as asas e atravessa o rival num só mergulho.',old:10,make(d,K){
   const B=1.24;sound(K,3,10);K.cue(B,()=>{K.deal(d,10);K.hitAt(230,1.8);K.flash(.3,'#d6ecff');K.spray(K.ex,150,80,'#4fb8ff',560,1);K.ring(K.ex,146,420,'#8fd0ff',12,.8)})
   return t=>{K.sky('#021a3a',.55*C(t*3)*C((2.1-t)*3));const open=ease(t/.6),go=C((t-.95)/.42),k=go*go,u=mix2(mix2(K.px,225,open),K.ex,Math.min(1,k*1.5))+(1-go)*14*sn(t*5),v=mix2(600-190*open,-170,k),z=70+190*open,flap=1+.1*sn(t*(go?6:15))
    for(let i=0;i<30;i++){const q=1-(noise(i)+t*1.2)%1,a=i*2.4;if(!go)K.glow(u+cs(a)*q*180,v+sn(a)*q*180,6,'#8fd0ff',1-q)}
    if(go>0&&t<B+.25){g.save();g.globalAlpha=C((B+.25-t)*5);K.beam(K.ex,60,mix2(420,640,go),54*go,'#4fb8ff',1);g.restore()}
    if(v>-150){for(let j=1;j<6;j++){g.save();g.globalAlpha=.12*(go?1:.4);P(3,u,v+j*(go?34:5),z*flap*(go?.86:1),z);g.restore()}K.glow(u,v,z*.7,'#4fb8ff',.6);P(3,u,v,z*flap*(go?.86:1),z*(go?1.15:1))}
    for(let i=0;i<8;i++){const q=(t-B-.04-i*.05)/.24;if(q>0&&q<1)T(3,K.ex+(i-3.5)*26,mix2(620,130,q),30,70)}
    bang(3,t,B,380,K.ex,146,(t-B)*.7)}}},
  // Reef after reef closes over the rival, then everything breaks.
  {name:'Recife de gelo',len:2.5,total:56,text:'Corais de cristal cobrem o rival, congelam os tiros e se quebram.',old:19,make(d,K){
   const B=1.41,R=[[-112,190,118],[108,196,124],[-62,214,136],[64,218,140],[0,190,214]];sound(K,4,19)
   R.forEach((r,i)=>K.cue(.2+i*.17,()=>{K.deal(d*.08,7);K.quake(5);K.spray(K.ex+r[0],r[1],12,'#aef0ff',240,.6)}))
   K.cue(B,()=>{K.deal(d*.6,7);if(!K.demo)iceTime=Math.max(iceTime,time+2.2);K.hitAt(230,1.6);K.flash(.28,'#e6fbff');K.spray(K.ex,150,100,'#bff3ff',540,1.2,420,8);K.spray(K.ex,150,30,'#ff8ac8',460,1.1,420,7)})
   return t=>{K.sky('#063a5c',.5*C(t*3)*C((2.4-t)*3));for(let i=0;i<36;i++){const q=(noise(i)+t*.4)%1;g.save();g.globalAlpha=.6*sn(q*Math.PI);K.glow(noise(i*3)*450,90+q*640,5+noise(i*7)*5,'#bff3ff',1);g.restore()}
    if(t<B)R.forEach(([a,b,z],i)=>{const q=ease((t-.12-i*.17)/.3);if(!q)return;const s=z*q*(1+.03*sn(t*30+i)*C((t-1.1)*4));g.save();g.translate(K.ex+a,b+z*.42);K.glow(0,-z*.4,z*.6,'#8fe0ff',.45);P(4,0,-s*.5,s,s);g.restore()})
    else R.forEach(([a,b,z],i)=>bang(4,t,B+i*.03,z*1.25,K.ex+a,b-20,i));bang(4,t,B,360,K.ex)}}},
  // Five comets, each on one of the blasts of the recording.
  {name:'Chuva de cometas',len:2.8,total:64,text:'Quatro cometas abrem caminho e o maior cai em cima do rival.',old:9,make(d,K){
   const H=[[.85,-78,120],[1.13,70,130],[1.41,-40,140],[1.65,48,150],[1.93,0,250]];sound(K,5,9)
   H.forEach(([at,o,z],i)=>K.cue(at,()=>{K.deal(d*(i<4?.14:.44),2);K.hitAt(i<4?120:240,i<4?.8:1.7,146,K.ex+o);K.spray(K.ex+o,150,i<4?18:70,i%2?'#ffd35c':'#59a8ff',420,.9);if(i===4)K.ring(K.ex,146,400,'#59a8ff',14,.9)}))
   return t=>{K.sky('#03063a',.62*C(t*3)*C((2.7-t)*3));for(let i=0;i<50;i++){g.save();g.globalAlpha=C(t*3)*C((2.7-t)*3)*(.3+.6*Math.abs(sn(t*4+i)));rect(noise(i)*450,86+noise(i*3)*680,2,2,'#ffffff',1);g.restore()}
    if(t<.5){const q=t/.5;for(const s of [-1,0,1])T(5,K.px+s*70*q,mix2(600,-60,q*q),52,66,s*.12)}
    H.forEach(([at,o,z],i)=>{const q=(t-at+.55)/.55;if(q>0&&q<1){const s=i%2?1:-1,b=s*(i<4?240:120),u=K.ex+o+b*(1-q),v=mix2(-130,146,q),r=Math.atan2(-b,276)+Math.PI;K.glow(u,v,z*.55,'#59a8ff',.6);P(5,u,v,z*1.1,z*1.4,-r)}bang(5,t,at,z*1.35,K.ex+o,146,i)})}}},
  // The hammer spins up, hangs above and comes down with the thunder.
  {name:'Martelo do trovão',len:2.5,total:66,text:'O martelo desce com o trovão e apaga os tiros inimigos.',old:5,make(d,K){
   const B=1.24;sound(K,6,5);K.cue(B,()=>{if(!K.demo){for(const s of shots)if(s.w>0){s.dead=true;burst(s.x,s.y,ice,4)}laser=0}K.deal(d*.64,5);K.hitAt(250,1.9);K.flash(.35,'#d6f2ff');K.ring(K.ex,146,460,'#6fd0ff',16,.9);K.spray(K.ex,150,80,'#6fd0ff',560,1)});for(let i=0;i<3;i++)K.cue(B+.2+i*.17,()=>{K.deal(d*.12,5);K.mark(i);K.quake(7)})
   return t=>{K.sky('#020c26',.62*C(t*3)*C((2.4-t)*3));const k=smooth(t/.62),fall=C((t-B+.2)/.2)**2,a=K.px>K.ex?1:-1,u=mix2(K.px,K.ex+a*74,k),v=mix2(600,214,k)-34*C((t-.7)*4)*(1-fall)+10*fall,r=t<.62?t*13:mix2(a*(.5+.12*sn(t*20)),-a*.95,fall),z=110+130*k,f=C((1.85-t)*4)
    if(t<B)for(let i=0;i<3;i++)K.bolt(u+cs(i*2.1+t*3)*120,v+sn(i*2.1+t*3)*120,u,v-40,'#6fd0ff',i*7+Math.floor(t*18),3,18)
    if(f>0){g.save();g.globalAlpha=f;K.glow(u,v,z*.75,'#6fd0ff',.5);g.translate(u,v);g.rotate(r);P(6,0,-z*.12,z,z);g.restore()}
    const q=(t-B)/.32;if(q>0&&q<1){g.save();g.globalAlpha=1-q;for(const o of [-120,0,120])K.bolt(K.ex+o,84,K.ex,150,'#9fe4ff',o+Math.floor(q*6),9,34);g.restore()}
    for(const [at,i] of K.marks){const q=(t-at)/.26;if(q<1){g.save();g.globalAlpha=1-q;K.bolt(K.ex,146,K.ex+[-190,180,-30][i],[330,360,520][i],'#6fd0ff',i*9+Math.floor(q*5),6,36);g.restore()}}
    bang(6,t,B,380,K.ex)}}},
  // Two bites from above. The venom keeps burning.
  {name:'Ninho de víboras',len:2.5,total:58,text:'Presas gigantes mordem duas vezes e o veneno segue corroendo.',old:8,make(d,K){
   const A=1.01,B=1.41;sound(K,7,8);K.cue(A,()=>{K.deal(d*.35,8);K.hitAt(130,1);K.spray(K.ex,150,30,'#b8ff3a',340,.9)});K.cue(B,()=>{K.deal(d*.45,8);if(!K.demo){acid=12;armor=0;front.status(1)}K.hitAt(210,1.5);K.spray(K.ex,150,40,'#c05bff',420,1.1);K.spray(K.ex,150,40,'#b8ff3a',420,1.1)});for(let i=0;i<2;i++)K.cue(B+.3+i*.2,()=>K.deal(d*.1,8))
   return t=>{K.sky('#1c0030',.5*C(t*3)*C((2.4-t)*3));for(let i=0;i<5;i++){const q=ease((t-.1-i*.1)/.4),u=[60,392,120,330,225][i],v=[420,350,560,520,300][i];if(q){g.save();g.globalAlpha=.75*C((2.3-t)*3);g.translate(u,v);g.scale(1,.55);cell(blastArt,7,0,0,120*q,120*q,i);g.restore()}}
    const bite=(at)=>{const q=(t-at+.16)/.16;return q<0?0:q<1?q*q:C(1-(q-1)/1.1)},b=Math.max(bite(A),bite(B)),k=ease(t/.5),f=C((1.95-t)*4),v=mix2(-90,96,k)+66*b-14*sn(t*8)*(1-b),z=220
    if(f>0){g.save();g.globalAlpha=f;K.glow(K.ex,v+20,130,'#c05bff',.5);P(7,K.ex,v,z*(1-.18*b),z);for(let i=0;i<8;i++){const q=(t*1.4+noise(i))%1;K.glow(K.ex+(i<4?-52:52)+(noise(i*3)-.5)*30,v+90+q*170,8*(1-q)+2,'#b8ff3a',.9*(1-q))}g.restore()}
    bang(7,t,A,210,K.ex,150);bang(7,t,B,340,K.ex,150,2)}}},
  // A shadow grows, the fist falls and the floor cracks.
  {name:'Queda do titã',len:2.7,total:66,text:'Um punho de titânio despenca e o tremor deixa o rival lento.',old:16,make(d,K){
   const B=1.41;sound(K,8,16);K.cue(B,()=>{K.deal(d*.7,10);if(!K.demo)frozen=Math.max(frozen,time+2);K.hitAt(270,2);K.quake(22);K.ring(K.ex,150,480,'#ffd9a0',18,1);K.spray(K.ex,170,90,'#c9b08a',540,1.3,620,8)});for(let i=0;i<2;i++)K.cue(B+.28+i*.22,()=>{K.deal(d*.15,2);K.quake(13);mix.boom(1)})
   return t=>{const q=C((t-.75)/(B-.75)),v=mix2(-190,132,q**3),s=C(t/1.2),out=C((2.45-t)*3);K.sky('#1a1206',.5*C(t*3)*out)
    g.save();g.globalAlpha=.6*s*C((B-t)*20);g.fillStyle='#000';g.beginPath();g.ellipse(K.ex,172,24+92*s,(24+92*s)*.42,0,0,TAU);g.fill();g.restore()
    if(t>=B){const k=ease((t-B)/.2);g.save();g.globalAlpha=out;cell(blastArt,8,K.ex,160,330*k);g.restore()}
    if(t>.7&&out>0){g.save();g.globalAlpha=out*(t>B?C((2.15-t)*4):1);if(q<1)for(let j=1;j<6;j++)K.glow(K.ex,v-60-j*30,70-j*9,'#ffb070',.45);P(8,K.ex,v+(t>B?sn(t*60)*3*C((1.7-t)*5):0),260,260,Math.PI);g.restore()}
    for(let i=0;i<14;i++){const p=(t-B-noise(i)*.1)/1;if(p>0&&p<1){const a=-Math.PI*(.1+.8*noise(i*3)),l=(150+160*noise(i*7))*ease(p);K.glow(K.ex+cs(a)*l,190+sn(a)*l*.7+230*p*p,5+6*noise(i),'#ffd9a0',1-p)}}}}},
  // Curtains of light cross the sky and rain down on the rival.
  {name:'Aurora boreal',len:2.5,total:62,text:'Cortinas de luz descem do céu e queimam o rival sem parar.',old:15,make(d,K){
   const B=1.24;sound(K,9,15);for(let i=0;i<4;i++)K.cue(.55+i*.16,()=>{K.deal(d*.1,3);K.quake(4);K.spray(K.ex,150,10,i%2?'#c79bff':'#6dffb0',300,.6)});K.cue(B,()=>{K.deal(d*.6,3);K.hitAt(230,1.7);K.flash(.35,'#d8ffe8');K.ring(K.ex,146,420,'#6dffb0',14,1);K.ring(K.ex,146,300,'#c79bff',10,1);K.spray(K.ex,150,60,'#6dffb0',460,1.2)})
   return t=>{const f=C(t*3)*C((2.4-t)*2.4);K.sky('#001c1a',.66*f);const near=smooth((t-.4)/.8)
    for(let i=0;i<5;i++){const u=mix2(45+i*90,K.ex+(i-2)*34,near)+16*sn(t*2+i),k=ease((t-i*.07)/.45);g.save();g.globalAlpha=f*.8*k;P(9,u,mix2(210,190,near)+8*sn(t*3+i*2),170,250*k,.06*sn(t*2.4+i));g.restore()}
    if(t>.5){const w=t<B?12+16*C((t-.5)/.7):80*C(1-(t-B)/.75);for(const s of [-1,0,1])K.beam(K.ex+s*(t<B?40*(1-near)+12:30*C(1-(t-B)*3)),84,mix2(170,690,C((t-B)*6)),w*(s?.6:1),s?'#c79bff':'#6dffb0',f)}
    bang(9,t,B,380,K.ex,146,t)}}},
  // The black sun swallows shots, then bursts.
  {name:'Eclipse total',len:2.6,total:66,text:'O sol negro engole os tiros inimigos e explode sobre o rival.',old:22,make(d,K){
   const B=1.24;sound(K,10,22);for(let i=0;i<3;i++)K.cue(.55+i*.2,()=>{K.deal(d*.08,6);K.quake(5)});K.cue(B,()=>{if(!K.demo){for(const s of shots)if(s.w>0)s.dead=true;laser=0}K.deal(d*.76,6);K.hitAt(280,2);K.flash(.5,'#ffe0c0');K.quake(18);K.ring(K.ex,146,540,'#ff8a2a',18,1);K.spray(K.ex,150,90,'#ff8a2a',560,1.3)})
   return t=>{const k=ease(t/.6),go=smooth((t-.45)/.6),c=C((t-1.02)/.22),u=mix2(225,K.ex,go),v=mix2(330,150,go),z=(60+210*k)*(1-.86*c*c),f=C(t*3)*C((2.5-t)*2.4);K.sky('#000000',.82*f)
    if(t<B){for(let i=0;i<44;i++){const q=1-(noise(i)+t*1.1)%1,a=i*2.4+t*2+(1-q)*3;K.glow(u+cs(a)*(z*.4+q*280),v+sn(a)*(z*.4+q*280),5+7*q,i%3?'#ff8a2a':'#ffd35c',.8*(1-q))}K.glow(u,v,z*.95,'#ff6a1f',.7);P(10,u,v,z,z,t*.8);g.save();g.globalAlpha=.4;P(10,u,v,z*1.12,z*1.12,-t*1.3);g.restore()}
    for(let i=0;i<10;i++){const q=(t-B-.02)/.7;if(q>0&&q<1){const a=i*TAU/10+.3,l=300*ease(q);g.save();g.globalAlpha=1-q;T(10,K.ex+cs(a)*l,146+sn(a)*l,52,52,t*12);g.restore()}}
    bang(10,t,B,430,K.ex,146,t*3,.8)}}},
  // Lights run along the symbol until it closes on the rival.
  {name:'Infinito',len:2.8,total:66,text:'A energia corre pelo infinito até cair inteira no rival.',old:22,make(d,K){
   const B=1.49;sound(K,11,22);for(let i=0;i<5;i++)K.cue(.5+i*.16,()=>{K.deal(d*.07,11);K.quake(4);K.spray(K.ex,150,8,i%2?'#59f0ff':'#ffe07a',320,.5)});K.cue(B,()=>{K.deal(d*.65,11);K.hitAt(290,2);K.flash(.5,'#fff6d6');K.quake(20);K.ring(K.ex,146,560,'#ffe07a',18,1);K.ring(K.ex,146,400,'#59f0ff',14,1.1);K.spray(K.ex,150,50,'#ffe07a',560,1.3);K.spray(K.ex,150,50,'#59f0ff',560,1.3)})
   return t=>{const f=C(t*3)*C((2.7-t)*2.4),k=ease(t/.55),go=smooth((t-.95)/.5),u=mix2(mix2(K.px,225,k),K.ex,go),v=mix2(mix2(600,340,k),150,go),z=(90+230*k)*(1-.55*go),path=q=>{const a=q*TAU,s=1+sn(a)*sn(a);return [u+z*.42*cs(a)/s,v+z*.42*sn(a)*cs(a)/s*1.05]};K.sky('#0a0a26',.66*f)
    if(t<B){K.glow(u,v,z*.6,'#ffe07a',.55);P(11,u,v,z,z);for(let i=0;i<6;i++)for(let j=0;j<7;j++){const [a,b]=path(t*.9+i/6-j*.012);K.glow(a,b,15-j*1.7,i%2?'#59f0ff':'#ffe07a',.9-j*.12)}
     for(let i=0;i<5;i++){const q=(t-.34-i*.16)/.2;if(q>0&&q<1){const a=K.ex+(i-2)*20;T(11,mix2(u,a,q),mix2(v,146,q),46,58,Math.atan2(a-u,v-146))}}}
    else{const q=(t-B)/.6;if(q<1)for(const s of [-1,0,1])K.beam(K.ex+s*46*(1-q*.6),84,680,(s?34:60)*(1-q),s?'#59f0ff':'#ffe07a',1-q);g.save();g.globalAlpha=C(1-(t-B)/.8);P(11,K.ex,150,150+330*ease((t-B)/.8));g.restore()}
    bang(11,t,B,440,K.ex,146,t*.6,.8)}}}]
 function register(){
  shotArt=art('tiros3');showArt=art('golpes3');flareArt=art('claroes3');blastArt=art('impactos3')
  shows.forEach((s,i)=>{atos.supers[FIRST+i]=s.name;cena.add('c'+(FIRST+i),[tint[i],s.len,s.text],s.make)})
 }
 return {own,draw,muzzle,hit,burst:burst_,aurora,register,tint:w=>tint[n_(w)],total:s=>shows[n_(s)].total,badge:(w,u,v,z)=>P(n_(w),u,v,z),files}
})()
