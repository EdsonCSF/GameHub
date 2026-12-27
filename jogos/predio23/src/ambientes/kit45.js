// Arte do kit nas cenas: elevador, garra, efeitos, perigos, PIP e passos.
const tem45=n=>!!kit40[n]
// ---------- Animações curtas ----------
let clipes45=[],ondas45=[],frente45=null
function clipe45(nome,cols,x,y,w,d=.5,base=false){if(!quiet&&tem45(nome))clipes45.push({nome,cols,x,y,w,d,t:0,base})}
const desenhaBase45=desenha34
desenha34=function(){
 const dt=Math.min(.05,agora34()-rel34)
 // passos: onda no chão, vermelha quando um guarda escuta
 g.save()
 for(const o of ondas45){o.t+=dt;const f=o.t/o.d;if(f>=1)continue
  g.strokeStyle=o.isca?gold:o.ouviu?'#ff5b6f':'#e9f3ff'
  for(const at of [0,.24]){const e=f-at;if(e<=0)continue;g.globalAlpha=(1-e)*(o.ouviu||o.isca?.95:.6);g.lineWidth=(o.isca?3.4:2.6)*(1-e)+.6;g.beginPath();g.ellipse(o.x,o.y,8+e*o.r,(8+e*o.r)*.2,0,0,7);g.stroke()}
  if(o.isca||o.ouviu)for(const s of [-1,1])for(let k=0;k<3;k++){g.globalAlpha=(1-f)*.8;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y-20,16+k*8+f*14,s>0?-.45:Math.PI-.45,s>0?.45:Math.PI+.45);g.stroke()}
 }
 ondas45=ondas45.filter(o=>o.t<o.d);g.restore()
 for(const c of clipes45){c.t+=dt;const i=Math.floor(c.t/c.d*c.cols);if(i<c.cols)cel40(c.nome,i,c.cols,1,c.x-c.w/2,c.base?c.y-c.w*.96:c.y-c.w/2,c.w,c.w)}
 clipes45=clipes45.filter(c=>c.t<c.d)
 desenhaBase45()
}
const noiseBase45=noise
noise=function(id,pos,range){
 noiseBase45(id,pos,range)
 if(id!==p||slide)return
 const [X,Y]=salaXY34(p)||[0,0],passo=range===1
 ondas45.push({x:X+pos,y:Y+124,t:0,d:passo?.55:.8,r:passo?34:70,ouviu:pulse.ouviu});if(ondas45.length>8)ondas45.shift()
}
const lureBase45=lure
lure=function(){const n=bait;lureBase45();if(bait<n&&ondas45.length)ondas45.at(-1).isca=true}
const travaBase45=trava34
trava34=function(a){
 travaBase45(a)
 const X=a.x+a.dx,Y=a.y+a.dy,h=Math.abs(a.dx)>Math.abs(a.dy),s=Math.sign(h?a.dx:a.dy)
 som45(a.heavy?'m23-bater-pesado':'m23-bater',1)
 clipe45('poeira',8,X+38,Y+136,130,.75,true);clipe45('poeira',8,X+202,Y+136,130,.75,true);if(a.heavy)clipe45('poeira',8,X+120,Y+136,170,.9,true)
 clipe45('impacto',8,h?X+(s>0?236:4):X+60,h?Y+38:Y+(s>0?130:4),150,.42);clipe45('impacto',8,h?X+(s>0?236:4):X+180,h?Y+98:Y+(s>0?130:4),120,.5)
 if(tem45('estilhacos')&&!quiet)for(let i=0;i<(a.heavy?9:5);i++)cacos45.push({i:i%8,x:h?X+(s>0?232:8):X+20+i*25,y:h?Y+18+i*14:Y+(s>0?126:8),vx:(h?-s:(i%2?1:-1))*(40+i*23%90),vy:-60-i*31%110,r:i,t:0})
}
let cacos45=[]
const desenhaBase46=desenha34
desenha34=function(){
 const dt=Math.min(.05,agora34()-rel34)
 for(const c of cacos45){c.t+=dt;c.vy+=430*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=dt*7;g.save();g.globalAlpha=Math.max(0,1-c.t/.8);g.translate(c.x,c.y);g.rotate(c.r);cel40('estilhacos',c.i,8,1,-7,-7,14,14);g.restore()}
 cacos45=cacos45.filter(c=>c.t<.8);desenhaBase46()
}
const fechaOp45=completeOp
completeOp=function(){
 if(op()){const q=salaXY34(target());if(q)clipe45('energia',8,q[0]+120,q[1]+80,190,.6)}
 fechaOp45()
}
// ---------- Garra ----------
const garraBase45=garra35
garra35=function(x,y,sx,sy,fecha,cor,t){
 if(!tem45('garra'))return garraBase45(x,y,sx,sy,fecha,cor,t)
 g.save();g.translate(x,y);g.scale(sx,sy);const sobe=(1-fecha)*14
 cel40('garra',Math.min(5,Math.floor(fecha*5.99)),6,1,-33,-56-sobe,66,66)
 rect(-7,-21-sobe,14,3,cor);luz40(0,-19-sobe,20,cor,.75*fecha);g.restore()
}
// ---------- Elevador ----------
// Vão de 92 × 92 na escala 1, com a base em Y e o centro em X.
function vao45(X,Y,k,abre,rua,dentro){
 g.save();g.translate(X,Y);g.scale(k,k)
 if(rua){const im=kit40['ceu'+Math.min(2,Math.floor((level-1)/8))];rect(-46,-92,92,92,'#0b1030');if(im)g.drawImage(im,500,420,620,620,-46,-92,92,92)}
 else cel40('elevador-cabine',0,1,1,-46,-92,92,92)
 dentro?.()
 g.beginPath();g.rect(-46,-92,92,92);g.clip()
 for(const s of [-1,1]){g.save();g.scale(s,1);const d=abre*46;cel40('elevador-porta',rua?1:0,2,1,d,-92,46,92);rect(d,-92,1.500,92,'#050914');g.restore()}
 g.restore();g.save();g.translate(X,Y);g.scale(k,k);cel40('elevador-moldura',0,1,1,-64,-122,128,122);g.restore()
}
const elevadorBase45=elevator
elevator=function(X,Y){
 if(!tem45('elevador-cabine')||!tem45('elevador-porta')||!tem45('elevador-moldura'))return elevadorBase45(X,Y)
 const rua=toStreet(),falta=falta40(),ok=!falta,cor=ok?'#5dffa4':'#ff5b5b',t=quiet?1:performance.now()/1000
 const abre=opening<=0?0:opening<.38?smooth31(opening/.38):opening>.72?1-smooth31((opening-.72)/.28):1
 if(ok){g.save();g.translate(X+120,Y+125);g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,-90,0,6);q.addColorStop(0,'#5dffa400');q.addColorStop(1,'#5dffa477');g.fillStyle=q;g.beginPath();g.moveTo(-46,-90);g.lineTo(46,-90);g.lineTo(86,4);g.lineTo(-86,4);g.fill();g.restore()}
 vao45(X+120,Y+125,1,abre,false,()=>{if(opening>.3){const m=smooth31((opening-.3)/.24);if(!porta51(1,opening<.54?(opening-.3)/.24*4:null,0,-1-4*m,1.5-.12*m))sprite31(opening<.55?'nico_walk':'nico_idle',0,-3,opening<.55?(opening-.3)*28:t*5,face,1.42)}})
 g.save();g.translate(X+120,Y+125)
 rect(-31,-112,62,15,'#02060f',cor);txt(rua?'RUA':meia55()?'2/2':floorCode(),-8,-104,rua||meia55()||floorCode().length<4?11.500:9,'#ffcf6a');{const v=rua?1:-1;linha40([[13,-104.500-2.500*v],[18,-104.500+2.500*v],[23,-104.500-2.500*v]],ok?'#5dffa4':'#4c5f7c',2.500)}
 const pul=ok?1:.55+.45*Math.sin(t*5);luz40(0,-119,30*pul,cor,1);rect(-9,-121,18,4,cor)
 rect(66,-83,36,62,aco40.e);rect(68,-81,32,58,'#262a4a');rect(68,-81,32,2,'#7f80b4');disco40(84,-63,12,aco40.e);disco40(84,-63,10,ok?'#18a863':'#a52a3c',cor);glyph(ok?'lift':'hide',84,-63,13,'white');luz40(84,-63,22,cor,ok?.85:.45)
 if(required){glyph('card',78,-38,12,gold);txt(used+'/'+required,84,-28,10,gold)}else led40(82,-37,cor)
 g.restore()
 if(p===lift&&mode==='play'&&opening<=0&&Math.abs(x-120)<74){
  const s=ok?'LIBERADO':'FALTA: '+falta[1],w=Math.min(228,s.length*8.4+42)
  frente45?.push(()=>{plate33(X+120-w/2,Y+4,w,25,ok?'#07432cf5':'#43111bf5',cor);glyph(ok?'play':falta[0],X+120-w/2+16,Y+17,16,cor);txt(s,X+131,Y+17.500,Math.min(13,(w-38)/(s.length*.6)),'white')})
  if(!ok&&!negou45){negou45=true;som45('elevador-negado',.55)}
 }else if(p!==lift)negou45=false
}
let negou45=false
const entradaBase45=enterRoom
enterRoom=function(X,Y){
 if(!tem45('elevador-cabine')||!tem45('elevador-porta')||!tem45('elevador-moldura'))return entradaBase45(X,Y)
 const u=Math.min(1,passou48()/PORTA48),ab=u<.3?smooth31(u/.3):u>.72?1-smooth31((u-.72)/.18):1,some=u>.9?1-(u-.9)/.1:1,anda=clamp31((u-.3)/.38)
 g.save();g.beginPath();g.rect(X-2,Y,242,125);g.clip();g.globalAlpha=some
 vao45(X+52,Y+125,.86,ab,false,()=>{if(anda<.45)sprite31(anda>0?'nico_walk':'nico_idle',11*anda,-4,anda*30,1,1.62)})
 rect(X+27,Y+30,50,12,'#02060f','#5dffa4');txt(floorCode(),X+52,Y+36.500,10,'#5dffa4')
 g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(X+50,0,X+200,0);q.addColorStop(0,'#ffcf7a88');q.addColorStop(1,'transparent');g.globalAlpha=.6*ab*some;g.fillStyle=q;g.beginPath();g.moveTo(X+92,Y+60);g.lineTo(X+205,Y+125);g.lineTo(X+40,Y+125);g.fill();g.restore()
 g.globalAlpha=1;if(anda>=.45)sprite31(anda<1?'nico_walk':'nico_idle',X+47+16*anda,Y+125,anda<1?anda*30:time*5,1,1.5)
 g.restore()
}
// ---------- Viagem de elevador ----------
const viagemBase45=trajetoElevador40
trajetoElevador40=function(ms,s){
 if(!tem45('cabine-grande')||!tem45('poco'))return viagemBase45(ms,s)
 const ida=smooth31((s-.75)/2),vel=s>.75&&s<2.75?Math.sin((s-.75)/2*Math.PI):0,desl=ida*620,cx=480,W=216,H=296,topo=122
 const treme=quiet?0:Math.sin(s*70)*1.6*vel+(s>2.75&&s<3?Math.sin(s*90)*5*(1-(s-2.75)/.25):0)
 rect(0,0,960,530,'#050917')
 for(let i=-1;i<5;i++){const y=60+i*180-desl%180,k=i+Math.floor(desl/180);for(const [X,o] of [[-10,0],[640,3]]){const l=wings[level-1];corte37(l[Math.abs(k*2+o)%l.length],X,y,330,162);rect(X,y,330,162,'#04081a80');rect(X-4,y+162,338,18,'#2c2a55');rect(X-4,y+162,338,3,'#7f80b4')}}
 for(let y=-((desl*1.6)%530);y<530;y+=530)g.drawImage(kit40.poco,312,y,336,530.500)
 g.save();g.translate(0,treme)
 const e=.3803,ix=199*e,iy=1140*e
 rect(cx-3,-20,2,120,'#a9bdd4');rect(cx+3,-20,2,120,'#a9bdd4')
 g.drawImage(kit40['cabine-grande'],cx-W/2-ix,topo+H-iy,976*e,1256*e)
 const fora=clamp31((s-3.05)/.5),dentro=clamp31(s/.45)
 g.save();g.beginPath();g.rect(cx-W/2,topo,W,H);g.clip()
 sprite31(dentro<1||fora>0?'nico_walk':'nico_idle',cx-70*(1-dentro)+120*fora,topo+H-14,s*(dentro<1||fora>0?22:6),1,3.05+(quiet?0:.06*vel))
 const ab=s<.75?1-smooth31((s-.4)/.35):smooth31((s-2.8)/.35)
 for(const d of [-1,1]){const x0=d<0?cx-W/2-ab*(W/2-6):cx+ab*(W/2-6);rect(x0,topo,W/2,H,'#7fd8e82b');rect(d<0?x0+W/2-5:x0,topo,5,H,'#9fa6d0');rect(x0,topo+140,W/2,4,'#9fa6d0');linha40([[x0+18,topo+H],[x0+80,topo]],'#ffffff26',14)}
 if(vel>.1)for(let i=0;i<3;i++){const y=topo+H-((s*760+i*150)%450);g.globalAlpha=.2*vel;rect(cx-W/2,y,W,26,'#fff4c9')}
 g.restore();g.globalAlpha=1
 if(vel>.35&&!quiet)for(let i=0;i<22;i++){const q=(s*3.300+i*.21)%1;g.globalAlpha=1-q;rect((i%2?350:608)+(i%2?1:-1)*q*26*(i%3),topo+H-q*110,3,8,i%3?'#ffd76b':'#ff8a3c')}
 g.globalAlpha=1;g.restore()
 const de=floorCode(),para=destination(),chegou=s>2.7,cor=chegou?'#5dffa4':'#ffb84f';plate33(692,22,150,62,'#0b0d18f2',cor);txt(ida<.5?de:para,692+58,54,30,cor)
 for(let i=0;i<2;i++){const y=41+i*13+(vel>0?(s*30)%6:0);linha40([[800,y],[809,y+8],[818,y]],chegou?'#1f4a37':cor,4)}
 plate33(300,466,360,54,'#050c20ee',palettes[level-1]);txt(site(level),480,484,14,'#a9c6ea');txt(chegou?para+' · chegou':de+'  ›  '+para,480,505,17,'white')
}
let viagemSom45=null
const showBase45=show
show=function(m){if(viagemSom45){viagemSom45.ganho.gain.setTargetAtTime(0,audio.currentTime,.05);viagemSom45.stop(audio.currentTime+.3);viagemSom45=null}showBase45(m);if(m==='trip')setTimeout(()=>{if(mode==='trip')viagemSom45=som45('elevador-viagem',.6)},650)}
// ---------- Rua e mapa ----------
letreiro40=function(a,b,c){const w=Math.max(300,b.length*13+50);plate33(18,460,w,56,'#050c20ee',c);txt(a,18+w/2,476,12,'#a9c6ea');txt(b,18+w/2,498,18,'white')}
const carroBase45=carro40
carro40=function(X,Y,c,d,i=0,e=1){
 if(!tem45('carros'))return carroBase45(X,Y,c,d,i,e)
 g.beginPath();g.ellipse(X,Y,46*e,4,0,0,7);g.fillStyle='#01030aaa';g.fill();cel40('carros',i%6,6,1,X-50*e,Y-48*e,100*e,50*e,d)
 g.save();g.translate(X,Y);g.scale(d*e,e);g.globalCompositeOperation='screen';const q=g.createLinearGradient(46,0,140,0);q.addColorStop(0,'#fff2b477');q.addColorStop(1,'transparent');g.fillStyle=q;g.beginPath();g.moveTo(46,-19);g.lineTo(140,-28);g.lineTo(140,3);g.lineTo(46,-12);g.fill();g.restore();luz40(X-46*d*e,Y-20*e,15,'#ff4a8a',.6)
}
function movel45(i,X,Y,h){return cel40('mobiliario',i,8,1,X-h*.369,Y-h*.985,h*.738,h)}
poste40=(b=>function(X,Y,h=112){
 if(!tem45('mobiliario'))return b(X,Y,h)
 const k=h*1.18;movel45(0,X,Y,k);const lx=X+k*.215,ly=Y-k*.62;g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,ly,0,Y);q.addColorStop(0,'#ffcf7a88');q.addColorStop(1,'transparent');g.fillStyle=q;g.beginPath();g.moveTo(lx-7,ly);g.lineTo(lx+7,ly);g.lineTo(lx+k*.24,Y);g.lineTo(lx-k*.24,Y);g.fill();g.restore();luz40(lx,ly,16,'#ffcf7a',.8)
})(poste40)
const fachadaBase45=fachada40
fachada40=function(n,X,base,w,h,t,mapa){
 if(!tem45('portarias')||!tem45('telhados'))return fachadaBase45(n,X,base,w,h,t,mapa)
 const ab=!mapa||unlocked(n),fs=andares37(n).reverse();h=Math.min(h,(mapa?222:206)/fs.length);const cor=palettes[n-1],m52=muro52[predios52[n].tipo],ter=Math.round((w+16)*.442),H=fs.length*h+ter,Y=base-H,fim=fs.every(f=>f.v),k=mapa?72:96
 g.save();if(!ab)g.globalAlpha=.4;cel40('telhados',n-1,8,3,X+w/2-k/2,Y-33-k*.97,k,k);g.globalAlpha=1
 if(ab&&!quiet)luz40(X+w/2,Y-33-k*.45,k*.62,cor,.13+.07*Math.sin(t*2+n))
 if(fim&&mapa){g.shadowBlur=22;g.shadowColor=cor}rect(X-7,Y-4,w+14,H-ter+8,ab?m52[0]:'#14142c');g.shadowBlur=0
 for(let y=Y+4;y<base-ter;y+=9){rect(X-7,y,6,2,ab?m52[1]:'#1d1d3c');rect(X+w+1,y+4,6,2,ab?m52[1]:'#1d1d3c')}
 rect(X-12,Y-11,w+24,9,ab?m52[2]:'#24244a');rect(X-12,Y-11,w+24,2,ab?cor:'#34335c')
 fs.forEach((f,q)=>{
  const y=Y+q*h,on=f.ab||f.v||!mapa
  if(on)corte37(salaDe37(n,f.k),X,y+2,w,h-8,n);else{rect(X,y+2,w,h-8,'#0b0b20');for(let u=0;u<3;u++){const W=(w-24)/3;rect(X+6+u*(W+6),y+8,W,h-21,'#16163a');rect(X+6+u*(W+6),y+8,W,2,'#26265a');rect(X+6+u*(W+6)+W/2-1,y+8,2,h-21,'#0b0b20')}}
  rect(X-4,y+h-7,w+8,6,ab?m52[2]:'#1f1f42');rect(X-4,y+h-7,w+8,1.500,ab?m52[3]:'#2c2c58')
  if(!mapa)return
  if(f.ab&&!f.v){rect(X,y+2,w,h-8,'#050a1c80');g.globalAlpha=.55+.45*Math.sin(t*5);rect(X+1.500,y+3.500,w-3,h-11,'#0000',f.boss?'#ff5b6f':cyan);g.globalAlpha=1;txt(f.boss?'CHEFE':'JOGAR',X+w/2,y+h/2-2,14,'white')}
  if(f.v){rect(X,y+h-20,w,13,'#040a1cb8');txt(f.boss?'CHEFE ✓':'★'.repeat(f.v.stars)+'☆'.repeat(3-f.v.stars),X+w/2,y+h-13,12,gold)}
 })
 cel40('portarias',m52[4],9,1,X-8,base-ter,w+16,ter);if(!ab)rect(X-8,base-ter,w+16,ter,'#0a0a1ec8')
 const s='P'+String(n).padStart(2,'0')+' '+sites[n-1];rect(X-2,Y-33,w+4,20,ab?'#060b1f':'#0c0c22',ab?cor:'#34335c');txt((ab?'':'🔒')+s,X+w/2,Y-22.500,Math.min(13,(w-6)/((s.length+(ab?0:2))*.6)),ab?'white':'#8482b4')
 selo53(n,X,Y,w,t,mapa&&ab);g.restore();return {Y:Y-33-(mapa?30:0),H:H+33+(mapa?30:0)}
}
// ---------- Armário, perigos e saída secreta ----------
const armarioBase45=lockerArt
lockerArt=function(id,X,Y){
 if(!tem45('armario'))return armarioBase45(id,X,Y)
 const dentro=hidden()&&p===id,perto=!dentro&&p===id&&atLocker()&&!j
 cel40('armario',dentro?2:perto?1:0,3,1,X+120-50,Y+126-148,100,150)
 if(dentro)tag33(X+120,Y+24,'hide','Oculto',gold)
}
hatchSign=function(id,X,Y){
 if(hatch!==id||!decoded)return
 g.save();g.translate(X+120,Y+125);if(!cel40('aparelhos-par',1,6,1,-48,-80,96,80))aparelhos40.V(time,'#e297ff',0);luz40(0,-34,60,'#c865ff',.4+.15*Math.sin(time*4));g.restore()
 tag33(X+120,Y+16,'room',discovered?'2S descoberto':'Passagem?','#e297ff')
}
// Sobreposições animadas nos aparelhos do kit.
const vivo45={
 A(t,c,q){if(q>0)for(let i=0;i<3;i++){const e=(t*1.5+i/3)%1;g.globalAlpha=1-e;g.beginPath();g.arc(23,-62,6+e*38,-1.5,.2);g.strokeStyle=c;g.lineWidth=3;g.stroke()}luz40(23,-62,13,gold,.6+.4*Math.sin(t*4))},
 V(t,c){for(let i=0;i<6;i++){const e=(t*.9+i/6)%1;g.globalAlpha=.75*(1-e);rect(-22+i*9,-20-e*40,3,7,c)}},
 C(t){for(const x of [-23,0,23])for(let k=0;k<2;k++){const e=(t+k*.5)%1;g.globalAlpha=(1-e)*.8;g.beginPath();g.arc(x,-10,8+e*13,-2.6,-.5);g.strokeStyle='#ff6f9c';g.lineWidth=1.500;g.stroke()}},
 B(t,c,q){for(const s of [-1,1])for(let k=0;k<3;k++){const e=(t*(q?2.4:.9)+k/3)%1;g.globalAlpha=1-e;g.beginPath();g.arc(0,-40,26+e*22,s>0?-.5:Math.PI-.5,s>0?.5:Math.PI+.5);g.strokeStyle=c;g.lineWidth=2.500;g.stroke()}},
 E(t){if(power){luz40(5,-38,30,'#ffb03d',.4+.3*Math.sin(t*9));if(Math.sin(t*17)>.6)linha40([[-6,-66],[1,-74],[7,-68],[14,-78]],'#ffe98a',2)}},
 T(t){luz40(0,-15,34,'#ff3a78',.4+.2*Math.sin(t*8))},
 L(t,c){luz40(37,-9,16,c,.5+.4*Math.sin(t*5))},
 M(){txt('×2',0,-28,15,gold)},
 R(t,c){for(let i=0;i<4;i++){const a=t*2+i*1.57;rect(Math.cos(a)*24-1,-48+Math.sin(a)*10-1,3,3,c)}luz40(2,-48,26,c,.5)},
 F(t,c){luz40(0,-20,28,lockId===target()?'#5dffa4':gold,.4+.2*Math.sin(t*4))},
 H(t){if(!(warm()||time<frozen)){cel40('fogo-vapor',8+Math.floor(t*11)%8,8,2,-46,-104,46,62);cel40('fogo-vapor',8+Math.floor(t*11+4)%8,8,2,0,-104,46,62);cel40('fogo-vapor',8+Math.floor(t*11+2)%8,8,2,-36,-70,72,74)}else luz40(0,-14,44,'#5dffa4',.45)},
 G(t){luz40(0,-34,56,warm()?'#ff8a3c':'#5bb8ff',.55);if(!warm()){g.save();g.globalAlpha=.5;rect(-30,-58,60,40,'#5bb8ff');g.restore()}},
 D(t,c){for(let i=0;i<4;i++){const e=(t*2+i/4)%1;g.globalAlpha=Math.sin(e*Math.PI);linha40([[-20+e*32,-52],[-10+e*32,-38],[-20+e*32,-24]],c,4)}},
 S(t){const ok=warm(),k=ok?'#43fff9':'#ff4d6a';if(!ok){g.save();g.globalAlpha=.45;disco40(0,-48,21,'#ff2f52');g.restore()}g.save();g.translate(0,-48);g.rotate(t*3);g.beginPath();g.moveTo(0,0);g.arc(0,0,20,0,.8);g.closePath();g.fillStyle=k+'88';g.fill();g.restore();luz40(0,-48,38,k,.4)},
 W(t,c,q){luz40(2,-73,14,gold,.8);if(q>0)for(const s of [-1,1])for(let i=0;i<3;i++){const e=(t*1.7+i/3)%1;g.globalAlpha=1-e;g.beginPath();g.arc(2,-73,5+e*28,s>0?-.8:Math.PI-.8,s>0?.8:Math.PI+.8);g.strokeStyle=c;g.lineWidth=2.500;g.stroke()}},
 Y(t,c){g.save();g.globalAlpha=.42+.18*Math.sin(t*5);g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,-96,0,-22);q.addColorStop(0,'transparent');q.addColorStop(1,c);g.fillStyle=q;g.fillRect(-21,-96,42,74);sprite31('nico_idle',0,-22,t*4,1,1.35);g.restore()},
 K(t){if(Math.sin(t*13)>.5)luz40(-6,-34,18,'#fff2b0',.9)},
 P(t){if(!kit30.load)luz40(3,-36,32,'#7dff8a',.55+.15*Math.sin(t*3))}
}
const aparelhoBase45=aparelho40
aparelho40=function(k,X,Y,feito=false,par=false){
 aparelhoBase45(k,X,Y,feito,par)
 if(par||!tem45('aparelhos')||feito){if(feito){g.save();g.translate(X+120,Y+125);disco40(38,-72,8,'#0b3a26','#5dffa4');linha40([[34,-72],[37,-69],[42,-76]],'#5dffa4',2.500);g.restore()}return}
 const q=p!==target()?0:Math.min(1,(job.dwell||0)/({A:1,B:3,W:3,S:.45}[k]||1e9)),t=quiet?1:time
 g.save();g.translate(X+120,Y+125);vivo45[k]?.(t,cyan,q);g.restore()
 if(k==='A'&&q>.02&&!sintonia45){sintonia45=true;som45('antena',.6)}else if(q<=.02)sintonia45=false
}
let sintonia45=false
leitor40=(b=>function(X,Y){b(X,Y);if(tem45('aparelhos-par')){const ok=remaining()>0,c=ok?gold:'#ff6b5e',t=time;g.save();g.translate(X+120,Y+125);glyph(ok?'play':'card',0,-55,13,c);luz40(0,-55,24,c,.45+.3*Math.sin(t*5));g.restore()}})(leitor40)
energia40=(b=>function(X,Y){b(X,Y);if(tem45('aparelhos-par')){const c=power?gold:cyan,t=time;g.save();g.translate(X+120,Y+125);for(let i=0;i<8;i++){const h=power?2+9*Math.abs(Math.sin(t*4+i)):1.500;rect(-12+i*4,-52-h,2.500,h,c)}luz40(3,-57,24,c,.5);g.restore()}})(energia40)
threatArt=(b=>function(id,X,Y){
 if(!tem45('perigos'))return b(id,X,Y)
 if(id===job.rubble){cel40('perigos',0,6,1,X+40,Y+47,80,80);const r=job.rubble;job.rubble=-9;b(id,X,Y);job.rubble=r;return}
 if(time>=frozen&&id===job.ids.at(-1)&&level>=10&&level<=12){const u=job.ids;job.ids=[...u,-9];b(id,X,Y);job.ids=u;cel40('perigos',2,6,1,X+90,Y+67,60,60);luz40(X+120,Y+112,20+6*Math.sin(time*9),'#ff3a4d',.8);return}
 b(id,X,Y)
 if(kit30.crack?.id===id&&time<kit30.crack.end){cel40('perigos',1,6,1,X+76,Y+44,88,82)}
 if([13,18,19].includes(level)&&id>=0&&id%5===sector&&id!==lift&&id!==8&&id!==target()&&!lockers.includes(id))cel40('perigos',id%2?3:4,6,1,X+4,Y+73,54,54)
})(threatArt)
// ---------- PIP acompanha Nico depois de comprado ----------
const visuaisPip45={'':0,camuflado:1,dourado:2,fantasma:3}
let pip45={x:null,y:0,f:1}
function pipVoa45(){
 if(!log.tools.pip||!tem45('pip-visuais')||hidden()||arrival>0||mode==='trip'||opening>.3&&p===lift)return
 const [X,Y]=nicoXY34(),alvo=X-face*40
 if(pip45.x===null||Math.abs(pip45.x-X)>190||Math.abs(pip45.y-Y)>90){pip45.x=alvo;pip45.y=Y}
 const antes=pip45.x;pip45.x+=(alvo-pip45.x)*.09;pip45.y+=(Y+j-pip45.y)*.3;if(Math.abs(pip45.x-antes)>.25)pip45.f=Math.sign(pip45.x-antes)
 const t=quiet?0:performance.now()/1000;g.beginPath();g.ellipse(pip45.x,pip45.y,13,3,0,0,7);g.fillStyle='#01040d99';g.fill();cel40('pip-visuais',visuaisPip45[log.uso?.pip||'']||0,4,1,pip45.x-16,pip45.y-30-1.500*Math.abs(Math.sin(t*6)),32,32,pip45.f)
}
