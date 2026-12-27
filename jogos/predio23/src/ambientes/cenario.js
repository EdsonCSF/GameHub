// Aparelhos, itens, elevador e trajetos.
// Cada peça procura primeiro a arte do kit (assets/kit.json). Sem arquivo, usa o desenho em código.
const kit40={}
fetch('assets/kit.json?v=0.41.0').then(r=>r.ok?r.json():{}).then(lista=>{for(const [nome,url] of Object.entries(lista)){const im=new Image();im.onload=()=>kit40[nome]=im;im.src=url}}).catch(()=>{})
function cel40(nome,i,cols,lins,x,y,w,h,vira=1){
 const im=kit40[nome];if(!im)return false
 const a=im.naturalWidth/cols,b=im.naturalHeight/lins
 g.save();g.translate(x+w/2,y);g.scale(vira,1);g.drawImage(im,i%cols*a,Math.floor(i/cols)*b,a,b,-w/2,0,w,h);g.restore();return true
}
const aco40={e:'#0a1427',s:'#2a3d5c',m:'#48648a',c:'#8fabc8',b:'#dcecfb'}
const luz40=(x,y,r,cor,a=.5)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,cor);q.addColorStop(1,'transparent');g.save();g.globalCompositeOperation='screen';g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
const caixa40=(x,y,w,h,c=aco40.s)=>{rect(x-2,y-2,w+4,h+4,aco40.e);rect(x,y,w,h,c);rect(x,y,w,2,aco40.c);rect(x,y+h-3,w,3,'#0003')}
const linha40=(ps,c,w=3)=>{g.beginPath();ps.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.stroke()}
const disco40=(x,y,r,c,s)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();if(s){g.strokeStyle=s;g.lineWidth=2;g.stroke()}}
const led40=(x,y,c,pisca=0)=>{const on=!pisca||Math.sin(time*pisca)>0;rect(x-1,y-1,6,6,aco40.e);rect(x,y,4,4,on?c:'#1b2a44');if(on)luz40(x+2,y+2,11,c,.7)}
const ordem40='AVCBETLMRFHGDSWYKP'
// Origem no chão, centro da sala. t = tempo, c = cor do estado, q = progresso 0–1.
const aparelhos40={
 A(t,c,q){linha40([[-19,0],[0,-26],[19,0]],aco40.e,7);linha40([[-19,0],[0,-26],[19,0]],aco40.m,4);linha40([[0,0],[0,-34]],aco40.c,4);rect(-9,-20,18,9,aco40.s)
  g.save();g.translate(0,-38);g.rotate(q>0?-.55:Math.sin(t*.9)*.7-.25);g.beginPath();g.ellipse(0,-6,25,11,0,0,Math.PI);g.closePath();g.fillStyle=aco40.e;g.fill();g.beginPath();g.ellipse(0,-7,22,9,0,0,Math.PI);g.closePath();g.fillStyle='#b9d2e8';g.fill();g.beginPath();g.ellipse(0,-7,22,4,0,0,7);g.fillStyle='#eaf6ff';g.fill();g.strokeStyle=aco40.m;g.lineWidth=1.5;g.stroke();linha40([[-12,-7],[0,-21],[12,-7]],aco40.c,1.5);disco40(0,-22,3.5,c);luz40(0,-22,14,c,.8)
  if(q>0)for(let i=0;i<3;i++){const e=(t*1.5+i/3)%1;g.globalAlpha=1-e;g.beginPath();g.arc(0,-22,6+e*34,-2.2,-.95);g.strokeStyle=c;g.lineWidth=3;g.stroke()}g.restore();led40(-3,-17,c,q?14:3)},
 V(t,c){caixa40(-31,-36,62,36,aco40.m);rect(-25,-31,50,28,'#030813');for(let i=0;i<5;i++)rect(-25,-29+i*6,50,2,aco40.c);for(const x of [-29,26])for(const y of [-34,-4])rect(x,y,3,3,aco40.b);for(let i=0;i<6;i++){const e=(t*.9+i/6)%1;g.globalAlpha=.7*(1-e);rect(-20+i*8,-6-e*30,3,6,c)}g.globalAlpha=1;led40(-2,-44,c,3)},
 C(t,c){rect(-44,-50,88,9,aco40.e);rect(-42,-48,84,5,aco40.m);for(const x of [-28,0,28]){linha40([[x,-43],[x,-34]],aco40.c,3);disco40(x,-29,6,aco40.s,aco40.c);for(let k=0;k<2;k++){const e=(t+k*.5)%1;g.globalAlpha=(1-e)*.7;g.beginPath();g.arc(x,-29,7+e*13,.4,2.7);g.strokeStyle='#ff6f85';g.lineWidth=1.5;g.stroke()}g.globalAlpha=1}g.save();g.globalAlpha=.16;rect(-46,-41,92,16,'#ff4d6a');g.restore()},
 B(t,c,q){caixa40(-22,-52,44,52);for(const [y,r] of [[-37,9],[-16,13]]){const p=r+Math.sin(t*(q?22:6))*1.2;disco40(0,y,r+2,aco40.e);disco40(0,y,p,'#22344f',aco40.c);disco40(0,y,p*.4,aco40.m)}for(let i=0;i<7;i++)rect(28+i*4,-10-(q>0?18*Math.abs(Math.sin(t*9+i)):5),3,10+(q>0?18*Math.abs(Math.sin(t*9+i)):5),c);led40(14,-49,c,4)},
 E(t,c){caixa40(-26,-62,52,62,'#7a4a24');rect(-21,-57,42,48,aco40.e);for(let i=0;i<3;i++){rect(-15+i*12,-50,6,28,aco40.c);rect(-15+i*12,-43+i%2*3,6,13,power?'#ff5b4a':c);luz40(-12+i*12,-37,10,power?'#ff5b4a':c,.6)}rect(-17,-17,34,4,gold);if(power&&Math.sin(t*17)>.6)linha40([[-9,-52],[-2,-60],[4,-54],[11,-64]],'#ffe98a',2)},
 T(t,c){for(const x of [-38,28]){caixa40(x,-22,10,22);disco40(x+5,-14,4,'#ff5b6f');luz40(x+5,-14,13,'#ff5b6f',.8)}g.save();g.shadowBlur=11;g.shadowColor='#ff3a58';rect(-28,-15,56,3,'#ff8898');g.restore();rect(-28,-3,56,3,gold);for(let i=0;i<7;i++)rect(-28+i*8,-3,4,3,aco40.e)},
 L(t,c){disco40(-9,-20,19,aco40.e);disco40(-9,-20,16,aco40.s,aco40.c);disco40(-9,-20,7,aco40.e);for(let i=0;i<3;i++){g.beginPath();g.arc(-9,-20,9+i*2.6,0,7);g.strokeStyle='#ff9d47';g.lineWidth=2;g.stroke()}linha40([[7,-12],[22,-8],[28,-20]],'#ff9d47',4);caixa40(23,-32,13,13,aco40.m);rect(26,-39,2,6,aco40.b);rect(31,-39,2,6,aco40.b);led40(27,-28,c,5)},
 M(t,c){caixa40(-32,-46,64,46,'#8a5a2c');rect(-32,-28,64,5,'#5d391a');linha40([[-30,-44],[30,-3]],'#b67d42',4);linha40([[30,-44],[-30,-3]],'#b67d42',4);rect(-13,-34,26,19,aco40.e);txt('×2',0,-24,13,gold)},
 R(t,c){caixa40(-19,-11,38,11);g.save();g.translate(0,-36);for(let i=0;i<3;i++){g.save();g.rotate(t*(i%2?-1.4:1.1)+i);g.beginPath();g.ellipse(0,0,24-i*5,9,0,0,7);g.strokeStyle=i===1?c:aco40.c;g.lineWidth=3;g.stroke();g.restore()}disco40(0,0,6,c);luz40(0,0,24,c,.7);g.restore()},
 F(t,c){const f=lockId===target()?1:.5+.12*Math.sin(t*3);for(const s of [-1,1]){g.save();g.scale(s,1);caixa40(30-f*13,-48,13,48);rect(27-f*13,-42,5,36,gold);g.restore()}caixa40(-11,-32,22,21,aco40.m);g.beginPath();g.arc(0,-32,8,Math.PI,0);g.strokeStyle=aco40.b;g.lineWidth=4;g.stroke();led40(-2,-23,c,3)},
 H(t,c){const ok=warm()||time<frozen;caixa40(-37,-13,74,13);for(let i=0;i<5;i++)rect(-31+i*14,-10,8,5,'#02060f');linha40([[-37,-7],[-46,-7],[-46,-34]],aco40.c,5);disco40(-46,-38,8,aco40.s,'#ff6a5a');if(!ok)for(let i=0;i<16;i++){const e=(t*1.5+i*.29)%1;g.globalAlpha=.42*(1-e);disco40(-26+i*13%54+Math.sin(i+t*4)*4,-13-e*76,5+e*11,'#e6f3ff')}g.globalAlpha=1;led40(33,-24,ok?'#7bffbb':'#ff5348')},
 G(t,c){const q=warm();caixa40(-33,-10,66,10);for(let i=0;i<5;i++){g.beginPath();g.arc(-24+i*12,-20,8,0,7);g.strokeStyle=q?'#ff9d47':'#8fd0ff';g.lineWidth=4;g.stroke()}luz40(0,-20,46,q?'#ff8a3c':'#6fc4ff',.55);if(!q)for(let i=0;i<7;i++){g.beginPath();g.moveTo(-30+i*9,-34);g.lineTo(-26+i*9,-34);g.lineTo(-28+i*9,-22-i%3*4);g.fillStyle='#d8f3ff';g.fill()}},
 D(t,c){for(const s of [-1,1]){caixa40(s<0?-44:33,-60,11,60);led40(s<0?-41:36,-54,c,6)}for(let i=0;i<4;i++){const e=(t*2+i/4)%1;g.globalAlpha=Math.sin(e*Math.PI);linha40([[-28+e*46,-44],[-14+e*46,-30],[-28+e*46,-16]],c,5)}g.globalAlpha=1;rect(-32,-3,64,3,c)},
 S(t,c){const ok=warm();caixa40(-25,-13,50,13);disco40(0,-35,24,aco40.e);disco40(0,-35,21,ok?'#0b3a40':'#461224',ok?cyan:'#ff4d6a');for(const r of [7,14]){g.beginPath();g.arc(0,-35,r,0,7);g.strokeStyle=ok?'#2a8c92':'#a02c48';g.lineWidth=1;g.stroke()}g.save();g.translate(0,-35);g.rotate(t*3);g.beginPath();g.moveTo(0,0);g.arc(0,0,20,0,.8);g.closePath();g.fillStyle=(ok?'#43fff9':'#ff4d6a')+'88';g.fill();g.restore();disco40(9,-42,2.5,'#fff')},
 W(t,c,q){caixa40(-24,-34,48,34);rect(-18,-29,36,20,'#04202a');for(let i=0;i<9;i++)rect(-16+i*4,-12-14*Math.abs(Math.sin(t*(q?9:2)+i)),3,3+14*Math.abs(Math.sin(t*(q?9:2)+i)),c);linha40([[14,-34],[20,-64]],aco40.c,3);disco40(20,-65,4,c);luz40(20,-65,17,c,.8);if(q>0)for(let i=0;i<3;i++){const e=(t*1.7+i/3)%1;g.globalAlpha=1-e;g.beginPath();g.arc(20,-65,5+e*26,-.9,.9);g.strokeStyle=c;g.lineWidth=2.5;g.stroke()}g.globalAlpha=1},
 Y(t,c){g.beginPath();g.ellipse(0,-4,34,8,0,0,7);g.fillStyle=aco40.e;g.fill();g.beginPath();g.ellipse(0,-6,30,6,0,0,7);g.fillStyle=aco40.s;g.fill();g.strokeStyle=c;g.lineWidth=2;g.stroke();g.save();g.globalAlpha=.35+.18*Math.sin(t*5);g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,-78,0,-6);q.addColorStop(0,'transparent');q.addColorStop(1,c);g.fillStyle=q;g.fillRect(-23,-78,46,72);sprite31('nico_idle',0,-6,t*4,1,1.35);g.restore()},
 K(t,c){rect(-44,-30,88,7,'#a86b36');rect(-44,-30,88,2,'#dd9b57');for(const x of [-39,32])rect(x,-23,7,23,'#6b4222');caixa40(-35,-44,20,14,aco40.m);linha40([[-7,-31],[0,-41],[9,-34],[17,-41]],'#ff9d47',3);rect(23,-43,9,13,gold);rect(25,-46,5,3,aco40.b);if(Math.sin(t*13)>.5)luz40(4,-37,18,'#fff2b0',.9);led40(-27,-39,c,4)},
 P(t,c){caixa40(-23,-13,46,13);if(!kit30.load){rect(-11,-48,22,35,'#cfeeff44');rect(-8,-34+Math.sin(t*3)*1.5,16,20,'#7dff8a');rect(-13,-52,26,5,aco40.c);for(let i=0;i<4;i++)rect(-6+i*4,-17-(t*15+i*7)%17,2,2,'#eaffea');luz40(0,-28,30,'#7dff8a',.6)}else led40(-2,-22,gold,6)},
 L2(t,c){caixa40(-23,-52,46,52);rect(-15,-43,30,23,aco40.e);rect(-9,-37,5,11,'#02050c');rect(4,-37,5,11,'#02050c');rect(-11,-39,9,15,'#33507a55');led40(-2,-13,c,5);luz40(0,-32,22,c,.35)},
 V2(t,c){aparelhos40.V(t,c)},
 P2(t,c){caixa40(-28,-15,56,15);rect(-22,-66,44,51,'#bfe9ff30');rect(-22,-38,44,23,'#3fae6d99');rect(-24,-70,48,6,aco40.c);for(let i=0;i<6;i++)rect(-16+i*7,-18-(t*17+i*9)%19,3,3,'#dfffe8aa');led40(18,-10,c,4)}
}
function aparelho40(k,X,Y,feito=false,par=false){
 const t=quiet?1:time,c=feito?'#7bffbb':k==='S'&&!warm()?'#ff4d6a':cyan
 const q=feito||par||p!==target()?0:Math.min(1,(job.dwell||0)/({A:1,B:3,W:3,S:.45}[k]||1e9))
 g.save();g.translate(X+120,Y+125)
 g.beginPath();g.ellipse(0,-1,46,5,0,0,7);g.fillStyle='#01040dbb';g.fill()
 if(!feito)luz40(0,-24,64,c,.2+.09*Math.sin(t*4))
 const i=ordem40.indexOf(k)
 if(!(par?cel40('aparelhos-par','LVP'.indexOf(k),6,1,-48,-80,96,80):cel40('aparelhos',i,6,3,-48,-80,96,80)))aparelhos40[par?k+'2':k]?.(t,c,q)
 g.restore()
 if(q>.02){rect(X+82,Y+34,76,10,'#020a1b',c);rect(X+84,Y+36,72*q,6,c);txt(Math.floor(q*100)+'%',X+120,Y+27,12,'white')}
}
// ---------- Itens ----------
const cores40=[gold,'#41baff','#ff7163']
function brilho40(X,Y,c,raio=30){
 const t=quiet?0:performance.now()/1000
 g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,Y-46,0,Y+26);q.addColorStop(0,'transparent');q.addColorStop(1,c+'77');g.fillStyle=q;g.beginPath();g.moveTo(X-9,Y-50);g.lineTo(X+9,Y-50);g.lineTo(X+23,Y+26);g.lineTo(X-23,Y+26);g.fill();g.restore()
 luz40(X,Y,raio,c,.62)
 for(let i=0;i<5;i++){const a=t*1.7+i*1.257;g.globalAlpha=.5+.5*Math.sin(t*5+i*2);rect(X+Math.cos(a)*25-1,Y+Math.sin(a)*13-1,3,3,'white')}g.globalAlpha=1
}
function item40(tipo,X,Y,c=gold){
 const t=quiet?0:performance.now()/1000,y=Y+4*Math.sin(t*2.6)
 g.beginPath();g.ellipse(X,Y+30,17-2*Math.sin(t*2.6),4,0,0,7);g.fillStyle='#01040daa';g.fill();brilho40(X,y,c)
 const n={cartao0:0,cartao1:1,cartao2:2,pilha:3,spray:4,arquivo:5,kit:6}[tipo]
 if(cel40('itens',n,7,1,X-24,y-24,48,48))return
 g.save();g.translate(X,y);g.scale(tipo.startsWith('cartao')&&!quiet?Math.max(.22,Math.abs(Math.cos(t*1.5))):1,1)
 if(tipo.startsWith('cartao')){rect(-20,-14,40,28,aco40.e);rect(-18,-12,36,24,c);rect(-18,-12,36,3,'#fff9');rect(-18,-6,36,5,'#172038');rect(-14,3,11,6,'#fff3c9');rect(3,3,11,2,'#0006');rect(3,7,8,2,'#0006')}
 if(tipo==='pilha'){rect(-10,-17,20,34,aco40.e);rect(-5,-20,10,5,aco40.b);rect(-8,-15,16,30,'#2b3c58');rect(-8,-3,16,18,gold);rect(-8,-15,4,30,'#fff3');linha40([[2,-9],[-4,3],[3,3],[-2,12]],'white',2.5)}
 if(tipo==='arquivo'){rect(-19,-15,38,31,aco40.e);rect(-17,-13,15,5,'#7cc8ff');rect(-17,-9,34,23,'#3a8fd6');rect(-12,-6,24,16,'#eefaff');for(let i=0;i<4;i++)rect(-9,-3+i*3,i===3?10:18,1.5,'#5a7ea0')}
 if(tipo==='kit'){rect(-17,-11,34,25,aco40.e);rect(-15,-9,30,21,'#f44961');rect(-6,-15,12,5,aco40.c);rect(-3,-6,6,15,'white');rect(-7,-2,14,6,'white')}
 g.restore()
}
// ---------- Leitor, energia e central das câmeras ----------
function leitor40(X,Y){
 const c=remaining()>0?gold:'#ff6b5e',t=time
 g.save();g.translate(X+120,Y+125)
 if(!cel40('aparelhos-par',3,6,1,-48,-80,96,80)){caixa40(-9,-24,18,24);caixa40(-25,-68,50,45,aco40.m);rect(-20,-63,40,17,'#04202a');txt(remaining()>0?'PASSE':'CARTÃO',0,-54,remaining()>0?11:9.5,c);rect(-18,-41,36,5,'#02050c');rect(-18,-36,36,2,c);g.save();g.globalAlpha=.5+.5*Math.sin(t*5);rect(-14+((t*26)%26),-41,4,5,c);g.restore();led40(16,-31,c,5)}
 luz40(0,-45,46,c,.3);g.restore()
}
function energia40(X,Y){
 const c=power?gold:cyan,t=time
 g.save();g.translate(X+120,Y+125)
 if(!cel40('aparelhos-par',4,6,1,-48,-80,96,80)){caixa40(-27,-66,54,66,aco40.m);rect(-21,-60,42,24,'#04111f');for(let i=0;i<8;i++){const h=power?4+14*Math.abs(Math.sin(t*4+i)):2;rect(-18+i*5,-39-h,3,h,c)}g.save();g.translate(0,-19);g.rotate(power?-.7:.7);rect(-3,-17,6,19,aco40.b);disco40(0,-18,5,power?'#ff5b4a':'#7bffbb');g.restore();disco40(0,-19,5,aco40.e)
  if(power&&Math.sin(t*9)>.7)linha40([[-24,-68],[-17,-77],[-10,-70],[-3,-80]],'#ffe98a',2)}
 luz40(0,-34,52,c,.3);g.restore()
}
function central40(X,Y){
 g.save();g.translate(X+52,Y+125)
 if(!cel40('aparelhos-par',5,6,1,-48,-80,96,80)){caixa40(-25,-17,50,17);for(const [x,y] of [[-25,-50],[2,-50]]){caixa40(x,y,23,18,aco40.s);rect(x+3,y+3,17,12,'#3b0f22');rect(x+3+(time*9+x)%14,y+3,2,12,'#ff6b86')}caixa40(-12,-30,24,13);led40(-19,-12,'#ff5b6f',5);led40(-10,-12,gold,3)}
 g.restore()
}
// ---------- Elevador da fase ----------
const falta40=()=>{
 if(canLeave())return null
 if(op())return ['bolt',ops[op()][0]]
 if(marks.length)return ['radar','Chefe']
 const h=hint();return [/cart/i.test(h)?'card':/arquivo|decifrar/i.test(h)?'doc':/técnico/i.test(h)?'cross':/painel|gerador/i.test(h)?'bolt':'card',h]
}
elevator=function(X,Y){
 const rua=toStreet(),falta=falta40(),ok=!falta,cor=ok?'#5dffa4':'#ff5b5b',t=quiet?1:performance.now()/1000
 const abre=opening<=0?0:opening<.38?smooth31(opening/.38):opening>.72?1-smooth31((opening-.72)/.28):1
 g.save();g.translate(X+120,Y+125)
 if(ok){g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,-90,0,6);q.addColorStop(0,'#5dffa400');q.addColorStop(1,'#5dffa466');g.fillStyle=q;g.beginPath();g.moveTo(-46,-90);g.lineTo(46,-90);g.lineTo(82,4);g.lineTo(-82,4);g.fill();g.restore()}
 // moldura
 if(!cel40('elevador-moldura',0,1,1,-64,-122,128,122)){rect(-62,-122,124,122,aco40.e);rect(-60,-120,120,120,'#33476a');rect(-60,-120,120,3,aco40.c);rect(-57,-117,9,117,aco40.m);rect(48,-117,9,117,aco40.m);for(let y=-108;y<-6;y+=17){rect(-55,y,5,2,aco40.c);rect(50,y,5,2,aco40.c)}}
 // cabine
 rect(-46,-92,92,92,'#050b18')
 if(abre>0){
  if(rua){const q=g.createLinearGradient(0,-92,0,0);q.addColorStop(0,'#2a1a57');q.addColorStop(1,'#a04a8c');g.fillStyle=q;g.fillRect(-46,-92,92,92);for(let i=0;i<7;i++){rect(-46+i*14,-52-i*17%25,12,60,'#140f33');rect(-42+i*14,-44-i*7%12,3,4,'#ffd36b')}rect(-46,-7,92,7,'#22284a')}
  else if(!cel40('elevador-cabine',0,1,1,-46,-92,92,92)){const q=g.createLinearGradient(0,-92,0,0);q.addColorStop(0,'#ffe9b8');q.addColorStop(.35,'#c98f55');q.addColorStop(1,'#5b3a2a');g.fillStyle=q;g.fillRect(-46,-92,92,92);for(const x of [-30,0,30])rect(x-1,-92,2,86,'#6b432b');rect(-46,-34,92,4,'#ffe6b0');rect(-46,-7,92,7,'#3a2a2a');rect(-22,-92,44,4,'#fff9e6')}
  if(opening>.3)sprite31(opening<.55?'nico_walk':'nico_idle',0,-2,opening<.55?opening*46:t*5,face,1.42)
 }
 // folhas da porta
 for(const s of [-1,1]){g.save();g.beginPath();g.rect(-46,-92,92,92);g.clip();g.scale(s,1);const d=abre*45
  if(!cel40('elevador-porta',rua?1:0,2,1,d,-92,46,92)){if(rua){rect(d,-92,46,92,'#1b4f63d8');rect(d+4,-86,37,36,'#6fe4ef66');rect(d+4,-45,37,40,'#6fe4ef3a');linha40([[d+9,-54],[d+29,-84]],'#ffffff66',4);rect(d+3,-48,40,4,aco40.b)}else{const q=g.createLinearGradient(d,0,d+46,0);q.addColorStop(0,'#dbe6f2');q.addColorStop(.2,'#8d9fb8');q.addColorStop(.6,'#b4c4d8');q.addColorStop(1,'#5b6f8d');g.fillStyle=q;g.fillRect(d,-92,46,92);rect(d+8,-84,29,34,'#4c5f7c');rect(d+10,-82,25,30,'#a3b5cb');rect(d+8,-42,29,34,'#4c5f7c');rect(d+10,-40,25,30,'#95a8c0')}}
  rect(d,-92,2,92,'#0b1427');g.restore()}
 // visor e sinalizador
 rect(-46,-117,92,22,'#040b18',cor);txt(rua?'SAÍDA':floorCode(),rua?0:-15,-105,13.500,'#ffcf6a')
 if(!rua){const m=ok?(t*22)%9:0;linha40([[16,-111+m*.4],[23,-103+m*.4],[30,-111+m*.4]],ok?'#5dffa4':'#4c5f7c',3)}
 const pul=ok?1:.55+.45*Math.sin(t*5);disco40(0,-124,6,cor);luz40(0,-124,24*pul,cor,.95)
 // botoeira com o motivo do bloqueio
 rect(64,-83,36,62,aco40.e);rect(66,-81,32,58,'#2b3d5a');rect(66,-81,32,2,aco40.c)
 disco40(82,-63,12,aco40.e);disco40(82,-63,10,ok?'#18a863':'#a52a3c',cor);glyph(ok?rua?'r':'lift':'hide',82,-63,13,'white');luz40(82,-63,21,cor,ok?.8:.4)
 if(required){glyph('card',76,-38,12,gold);txt(used+'/'+required,82,-28,10,gold)}else led40(80,-37,cor)
 g.restore()
 // aviso ao chegar perto
 if(p===lift&&mode==='play'&&opening<=0&&Math.abs(x-120)<74){
  const s=ok?'LIBERADO':'FALTA: '+falta[1],w=Math.min(228,s.length*8.4+42)
  plate33(X+120-w/2,Y+4,w,25,ok?'#07432cf5':'#43111bf5',cor);glyph(ok?'play':falta[0],X+120-w/2+16,Y+17,16,cor);txt(s,X+131,Y+17.500,Math.min(13,(w-38)/(s.length*.6)),'white')
 }
}
const nicoBase40=nico31
nico31=function(X,Y){if(opening>.3&&p===lift)return;nicoBase40(X,Y)}
accessTick=function(dt){
 detectHatch();if(p===relay&&Math.abs(x-120)<30&&remaining()>0){used++;relay=-1;beep(480);const [X,Y]=nicoXY34();solta34(X,Y-50,20,['#7bffbb','#fff'],{v:120});aviso34(X,Y-74,'LIDO',"#7bffbb")}
 if(p===lift&&Math.abs(x-120)<52&&relay<0&&remaining()>0){used+=remaining();beep(700)}
 if(canLeave()&&p===lift&&Math.abs(x-120)<50&&!j){
  if(opening===0){beep(1180,.35);setTimeout(()=>beep(880,.5),140);ruido35(.5,500,1400,.06,'bandpass')}
  opening=Math.min(1,opening+dt*.72);if(opening>=1)finish()
 }else opening=0
}
// ---------- Chegada na fase ----------
const DUR40=1.7
const startBase40=start
start=function(...a){const r=startBase40(...a);arrival=DUR40;return r}
enterRoom=function(X,Y){
 const u=Math.min(1,passou48()/PORTA48),ab=u<.3?smooth31(u/.3):u>.72?1-smooth31((u-.72)/.2):1,some=u>.9?1-(u-.9)/.1:1,anda=clamp31((u-.3)/.38)
 g.save();g.beginPath();g.rect(X,Y,240,125);g.clip();g.globalAlpha=some
 g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(X+40,0,X+190,0);q.addColorStop(0,'#ffdf9a99');q.addColorStop(1,'transparent');g.globalAlpha=.7*ab*some;g.fillStyle=q;g.beginPath();g.moveTo(X+20,Y+42);g.lineTo(X+76,Y+42);g.lineTo(X+190,Y+125);g.lineTo(X+10,Y+125);g.fill();g.restore()
 rect(X+4,Y+20,86,105,aco40.e);rect(X+6,Y+22,82,103,'#33476a');rect(X+6,Y+22,82,2,aco40.c)
 rect(X+13,Y+39,68,86,'#c98f55');rect(X+13,Y+39,68,5,'#fff2cf');rect(X+13,Y+88,68,3,'#ffe6b0');rect(X+13,Y+118,68,7,'#3a2a2a');for(const k of [30,47,64])rect(X+k,Y+44,2,74,'#7a4c30')
 g.save();g.beginPath();g.rect(X+13,Y+39,68,86);g.clip();if(anda<.45)sprite31(anda>0?'nico_walk':'nico_idle',X+47+16*anda,Y+124,anda*30,1,1.35+.15*anda);for(const s of [-1,1]){const d=ab*33,x0=s<0?X+13-d:X+47+d,q=g.createLinearGradient(x0,0,x0+34,0);q.addColorStop(0,'#6b7f9c');q.addColorStop(.5,'#d3dfec');q.addColorStop(1,'#6b7f9c');g.fillStyle=q;g.fillRect(x0,Y+39,34,86);rect(s<0?x0+32:x0,Y+39,2,86,aco40.e)}g.restore()
 rect(X+23,Y+24,48,13,'#040b18','#5dffa4');txt(floorCode(),X+47,Y+31,11,'#5dffa4')
 g.globalAlpha=1
 if(anda>=.45)sprite31(anda<1?'nico_walk':'nico_idle',X+47+16*anda,Y+125,anda<1?anda*30:time*5,1,1.5)
 g.restore()
}
// Faixa com o nome da fase, por cima do cenário.
function faixa40(){
 if(!(arrival>0)||mode!=='play')return
 const u=1-arrival/DUR40,e=smooth31(u/.18)*(1-smooth31((u-.8)/.2)),y=205
 g.save();g.globalAlpha=e;const q=g.createLinearGradient(0,0,960,0);q.addColorStop(0,'transparent');q.addColorStop(.25,'#040a1cf2');q.addColorStop(.75,'#040a1cf2');q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(0,y,960,92)
 const l=480*e;rect(480-l,y,l*2,3,palettes[level-1]);rect(480-l,y+89,l*2,3,palettes[level-1])
 txt(site(level),480-40*(1-e),y+34,31,'white');txt((fighting()?encounters[level]?.[0]||'Chefe':floorCode()+' · '+(annex()?'Secreto':floorName(sector)+' · '+tower()[0])),480+40*(1-e),y+66,17,palettes[level-1]);g.restore()
}
// ---------- Rua ----------
function carro40(X,Y,c,d,i=0,e=1){
 if(cel40('carros',i%6,6,1,X-48*e,Y-48*e,96*e,48*e,d))return
 g.save();g.translate(X,Y);g.scale(d*e,e);g.beginPath();g.ellipse(0,0,44,4,0,0,7);g.fillStyle='#01030aaa';g.fill()
 g.beginPath();g.moveTo(-40,-6);g.lineTo(-39,-17);g.lineTo(-25,-20);g.lineTo(-14,-32);g.lineTo(10,-32);g.lineTo(22,-20);g.lineTo(39,-16);g.lineTo(41,-6);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#060b1a';g.lineWidth=2.5;g.stroke()
 g.beginPath();g.moveTo(-20,-20);g.lineTo(-12,-29);g.lineTo(-2,-29);g.lineTo(-2,-20);g.closePath();g.moveTo(2,-29);g.lineTo(9,-29);g.lineTo(17,-20);g.lineTo(2,-20);g.closePath();g.fillStyle='#8fdcff';g.fill();rect(-37,-13,74,2,'#ffffff55')
 for(const x of [-24,25]){disco40(x,-5,8,'#060913','#69799a');disco40(x,-5,3,'#c4d2e6')}
 rect(37,-15,5,5,'#fff6cf');rect(-41,-15,4,5,'#ff4a62');luz40(-42,-12,15,'#ff4a62',.6)
 g.globalCompositeOperation='screen';const q=g.createLinearGradient(40,0,130,0);q.addColorStop(0,'#fff2b466');q.addColorStop(1,'transparent');g.fillStyle=q;g.beginPath();g.moveTo(41,-14);g.lineTo(130,-24);g.lineTo(130,2);g.lineTo(41,-9);g.fill();g.restore()
}
function poste40(X,Y,h=112){if(cel40('mobiliario',0,8,1,X-h/4,Y-h,h/2,h))return;rect(X-3,Y-h,6,h,aco40.e);rect(X-1.500,Y-h,3,h,aco40.m);rect(X-7,Y-6,14,6,aco40.s);rect(X-2,Y-h,28,4,aco40.m);rect(X+16,Y-h+3,13,5,'#fff0bd');g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(0,Y-h,0,Y);q.addColorStop(0,'#ffdf9a77');q.addColorStop(1,'transparent');g.fillStyle=q;g.beginPath();g.moveTo(X+17,Y-h+8);g.lineTo(X+28,Y-h+8);g.lineTo(X+56,Y);g.lineTo(X-12,Y);g.fill();g.restore()}
function rua40(ms,chao,desl=0,carros=5){
 if(kit40.rua){const w=960;for(let x=-(desl%w+w)%w;x<960;x+=w)g.drawImage(kit40.rua,x,chao,w,530-chao)}
 else{
  rect(0,chao,960,20,'#3b3c66');rect(0,chao,960,3,'#7f80b4');for(let x=-((desl%48)+48)%48;x<960;x+=48)rect(x,chao+3,2,17,'#25264a')
  rect(0,chao+20,960,5,'#191a38');const q=g.createLinearGradient(0,chao+25,0,530);q.addColorStop(0,'#14162f');q.addColorStop(1,'#080a1a');g.fillStyle=q;g.fillRect(0,chao+25,960,530)
  for(let x=-((desl%92)+92)%92;x<960;x+=92)rect(x,chao+52,46,3,'#b99a4a')
 }
 // brilho molhado
 g.save();g.globalCompositeOperation='screen';for(let i=0;i<16;i++){const x=((i*131-desl)%1100+1100)%1100-70;g.globalAlpha=.1+.05*Math.sin(ms/400+i);const q=g.createLinearGradient(0,chao+22,0,chao+92);q.addColorStop(0,['#ff62d0','#43fff9','#ffda55','#8d6bff'][i%4]);q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(x,chao+22,24+i%3*13,70)}g.restore()
 if(!quiet)for(let i=0;i<carros;i++){const d=i%2?1:-1,x=((d*ms/1000*(95+i*29)+i*310-desl)%1300+1300)%1300-170;carro40(x,i%2?chao+80:chao+49,['#e2465f','#2fb7c4','#e0a92f','#7a5be0','#d9e4f2'][i%5],d,i,i%2?1:.82)}
}
function ceu40(b,ms,desl=0){
 const im=kit40['ceu'+b];if(im){g.drawImage(im,0,0,960,530);return}
 const cs=[['#070822','#2a1a57','#7a3585'],['#0b0a1c','#3a1f3c','#a34f35'],['#050816','#141c4a','#3f2f86']][b],q=g.createLinearGradient(0,0,0,440);cs.forEach((c,i)=>q.addColorStop(i/2,c));g.fillStyle=q;g.fillRect(0,0,960,530)
 luz40(790,95,130,'#ffe9ff',.4);disco40(790,95,27,'#f6e6ff');disco40(782,88,5,'#dcc6ec');disco40(799,103,7,'#e4d0f2');disco40(794,84,3,'#dcc6ec')
 for(let cam=0;cam<3;cam++)for(let i=0;i<30;i++){
  const w=30+i*(17+cam*3)%30,X=((i*46-desl*(.12+cam*.16)-b*37)%1380+1380)%1380-210,H=(190-cam*42)+(i*(53+cam*20)+b*31)%110,Y=445-H
  rect(X,Y,w,H,[['#231a4d','#1a143d','#120f2d'],['#2b1a30','#201426','#160f1d'],['#17204a','#111839','#0b112a']][b][cam]);if(i%4===cam)rect(X+w/2-1,Y-18,2,18,'#3a3470')
  if(cam)for(let u=5;u<w-6;u+=8)for(let v=9;v<H-60;v+=12)if((u*7+v*3+i*11)%7<2)rect(X+u,Y+v,3,5,['#6a5bb0','#c79a55'][cam-1]+'aa')
 }
}
// Fachada compartilhada pelo mapa e pela rua. base = calçada.
function fachada40(n,X,base,w,h,t,mapa){
 const ab=!mapa||unlocked(n),fs=andares37(n).reverse(),cor=palettes[n-1],ter=30,H=fs.length*h+ter,Y=base-H,fim=fs.every(f=>f.v)
 g.save();if(fim&&mapa){g.shadowBlur=22;g.shadowColor=cor}
 rect(X-7,Y-4,w+14,H+4,ab?'#262750':'#14142c');g.shadowBlur=0
 // colunas laterais e tijolos
 for(let y=Y+4;y<base-ter;y+=9){rect(X-7,y,6,2,ab?'#3c3e74':'#1d1d3c');rect(X+w+1,y+4,6,2,ab?'#3c3e74':'#1d1d3c')}
 rect(X-12,Y-11,w+24,9,ab?'#5a5c96':'#24244a');rect(X-12,Y-11,w+24,2,ab?cor:'#34335c')
 fs.forEach((f,q)=>{
  const y=Y+q*h,on=f.ab||f.v||!mapa
  if(on)corte37(salaDe37(n,f.k),X,y+2,w,h-8);else{rect(X,y+2,w,h-8,'#0b0b20');for(let u=0;u<3;u++){const W=(w-24)/3;rect(X+6+u*(W+6),y+9,W,h-24,'#16163a');rect(X+6+u*(W+6),y+9,W,2,'#23234e');rect(X+6+u*(W+6)+W/2-1,y+9,2,h-24,'#0b0b20')}}
  rect(X-4,y+h-7,w+8,6,ab?'#4b4d85':'#1f1f42');rect(X-4,y+h-7,w+8,1.500,ab?'#8183bd':'#2c2c58')
  if(!mapa)return
  if(f.ab&&!f.v){rect(X,y+2,w,h-8,'#050a1c80');g.globalAlpha=.55+.45*Math.sin(t*5);rect(X+1.500,y+3.500,w-3,h-11,'#0000',f.boss?'#ff5b6f':cyan);g.globalAlpha=1;txt(f.boss?'CHEFE':'JOGAR',X+w/2,y+h/2-2,14,'white')}
  if(f.v){rect(X,y+h-21,w,14,'#040a1cb8');txt(f.boss?'CHEFE ✓':'★'.repeat(f.v.stars)+'☆'.repeat(3-f.v.stars),X+w/2,y+h-13,12,gold)}
 })
 // térreo: porta, vitrines e toldo
 const y=base-ter;rect(X-7,y,w+14,ter,ab?'#1b1c3e':'#101026');for(const u of [X,X+w-27]){rect(u,y+6,27,17,ab?'#ffcf7a':'#15152f');if(ab){rect(u+12,y+6,2,17,'#1b1c3e');luz40(u+13,y+14,22,'#ffb84f',.4)}}
 rect(X+w/2-13,y+3,26,ter-3,ab?'#0c2a36':'#0c0c20',ab?cor:'#2a2a50');if(ab){rect(X+w/2-1,y+4,2,ter-4,cor);luz40(X+w/2,y+16,26,cor,.5)}
 for(let i=0;i<6;i++){g.beginPath();g.moveTo(X+w/2-24+i*8,y-3);g.lineTo(X+w/2-16+i*8,y-3);g.lineTo(X+w/2-15+i*8,y+5);g.lineTo(X+w/2-25+i*8,y+5);g.fillStyle=ab?(i%2?'#e9eefb':cor):(i%2?'#26264c':'#1b1b3c');g.fill()}
 // letreiro e enfeite do telhado
 const nome=sites[n-1],s='P'+String(n).padStart(2,'0')+' '+nome;rect(X-2,Y-35,w+4,21,'#060b1f',ab?cor:'#34335c');txt(s,X+w/2,Y-24,Math.min(13,(w-6)/(s.length*.6)),ab?'white':'#8482b4');rect(X+10,Y-14,3,4,'#5d5c94');rect(X+w-13,Y-14,3,4,'#5d5c94')
 if(!cel40('telhados',n-1,8,3,X+w/2-24,Y-83,48,48)&&!ab){rect(X+w/2-8,Y-49,16,12,'#8b88bd');g.beginPath();g.arc(X+w/2,Y-49,5,Math.PI,0);g.strokeStyle='#8b88bd';g.lineWidth=2.500;g.stroke()}
 else if(ab&&!kit40.telhados){rect(X+w/2-1,Y-55,2,20,'#8b88bd');if(Math.sin(t*3+n)>0){disco40(X+w/2,Y-56,3,cor);luz40(X+w/2,Y-56,15,cor,.9)}}
 g.restore();return {Y:Y-35,H:H+35}
}
mapaDraw37=function(ms){
 const t=quiet?1:ms/1000,atual=1+Math.floor(nextId()/3),base=424,ini=bairro37*8,lista=sites.slice(ini,ini+8),passo=lista.length===8?117:132
 ceu40(bairro37,ms);let nx=null,topo=0
 lista.forEach((_,j)=>{const n=ini+j+1,X=17+j*passo+(lista.length<8?10:0),q=fachada40(n,X,base,96,kit40.portarias?51:58,t,true);if(n===atual){nx=X+48;topo=q.Y}zones.push([X-9,q.Y,114,q.H,()=>unlocked(n)?sectors(n):beep(110,.2)])})
 rua40(ms,base,0,4)
 for(let j=0;j<=lista.length;j+=2)poste40(8+j*passo,base+16,74)
 if(nx!=null){g.beginPath();g.ellipse(nx,base+17,17,4,0,0,7);g.fillStyle='#01030aaa';g.fill();g.beginPath();g.ellipse(nx,base+17,21+3*Math.sin(t*4),6,0,0,7);g.strokeStyle=gold;g.lineWidth=2;g.stroke();sprite31('nico_idle',nx,base+17,t*6,1,1.12);const y=(kit40.portarias?base-44:topo-20)-5*Math.abs(Math.sin(t*3));g.beginPath();g.moveTo(nx-10,y);g.lineTo(nx+10,y);g.lineTo(nx,y+13);g.closePath();g.fillStyle=gold;g.fill();luz40(nx,y+5,22,gold,.8)}
 if(!quiet)rain(ms)
 rect(0,0,960,44,'#050a1ee0');rect(0,43,960,2,palettes[ini]);txt('NOVA AURORA · '+bairros37[bairro37],480,23,20,cyan);txt('★ '+total37()+'/273',885,23,16,gold)
 placa34(10,487,150,38,'undo','Central',central);placa34(330,487,96,38,'','◀',()=>mapa37(bairro37-1));placa34(534,487,96,38,'','▶',()=>mapa37(bairro37+1));txt((bairro37+1)+' / 3',480,507,17,'white');placa34(770,487,180,38,'play','Jogar P'+String(atual).padStart(2,'0'),proxima37,gold,true)
}
// ---------- Trajetos ----------
journey=function(t){
 const rua=toStreet(),e=t-tripStart,total=rua?3900:3700
 zones=[];g.save();rua?trajetoRua40(t,e/1000):trajetoElevador40(t,e/1000);g.restore()
 g.globalAlpha=1;const some=e<260?1-e/260:e>total-320?(e-total+320)/320:0;if(some>0)rect(0,0,960,530,'rgba(2,4,14,'+Math.min(1,some)+')')
 plate33(806,484,146,38,'#0b1834ea','#4a78a4');txt('Pular ›',879,503,15,'white');zones.push([780,470,180,60,leaveFloor])
 if(e>=total)return leaveFloor()
}
function trajetoRua40(ms,s){
 const base=418,dist=1080,f=smooth31((s-.35)/2.65),cam=f*dist,b=Math.min(2,Math.floor(level/8)),anda=f>0&&f<1,n2=Math.min(23,level+1)
 ceu40(b,ms,cam)
 const A=150-cam,B=150+dist-cam
 // prédios de ligação
 for(let i=0;i<4;i++){const X=345+i*205-cam,H=150+i*47%90;if(X>-190&&X<990){rect(X,base-H,170,H,'#1b1b3d');rect(X-4,base-H-7,178,7,'#34345f');for(let u=12;u<150;u+=28)for(let v=14;v<H-46;v+=27)rect(X+u,base-H+v,16,15,(u+v*3+i)%5<2?'#ffcf7a':'#11122c');rect(X+12,base-32,146,32,'#111230');rect(X+20,base-26,58,20,['#ff62d0','#43fff9','#ffb84f','#8d6bff'][i]);txt(['BAR','LIVROS','CAFÉ','RÁDIO'][i],X+49,base-15,13,'#0a0a20')}}
 for(const [n,X] of [[level,A],[n2,B]])if(X>-260&&X<1000)fachada40(n,X-30,base,190,kit40.portarias?68:82,ms/1000,false)
 for(let i=0;i<8;i++){const X=60+i*215-cam;if(X>-60&&X<1000)poste40(X,base+14)}
 rua40(ms,base,cam,3)
 if(kit40.mobiliario)for(let i=0;i<9;i++){const X=170+i*138-cam;if(X>-90&&X<1050)movel45([5,1,2,6,3,4,5,7,2][i],X,base+15,[118,120,120,122,120,122,118,128,120][i])}
 const px=A+65+(f<=0?0:0)+(480-215)*Math.min(1,f*5)*(1-Math.max(0,(f-.8)*5))+f*dist*0,centro=f<=0?A+65:f>=1?B+65:215+265*Math.sin(Math.min(1,Math.min(f*4,(1-f)*4))*Math.PI/2)
 const entra=clamp31((s-3.05)/.5)
 g.save();g.globalAlpha=1-entra;g.beginPath();g.ellipse(centro,base+14,25,5,0,0,7);g.fillStyle='#01030a99';g.fill();sprite31(anda?'nico_run':'nico_idle',centro,base+14,anda?s*19:s*6,1,2.35-.45*entra);g.restore()
 if(anda&&!quiet)for(let i=0;i<9;i++){const q=(s*3+i/9)%1;g.globalAlpha=1-q;rect(centro-16-q*46-i%3*5,base+11-Math.sin(q*3.1)*(9+i%4*4),3,3,'#bfeaff')}
 g.globalAlpha=1;if(!quiet)rain(ms)
 letreiro40('PRÓXIMO DESTINO',site(n2),palettes[n2-1])
}
function letreiro40(a,b,c){const w=Math.max(330,b.length*17+60);plate33(480-w/2,16,w,62,'#050c20ee',c);txt(a,480,34,12.500,'#a9c6ea');txt(b,480,57,22,'white')}
function trajetoElevador40(ms,s){
 const t=s,ida=smooth31((s-.75)/2),vel=s>.75&&s<2.75?Math.sin((s-.75)/2*Math.PI):0,desl=ida*620,cx=480,topo=118,W=216,H=270
 const treme=quiet?0:Math.sin(s*70)*1.6*vel+(s>2.75&&s<3?Math.sin(s*90)*5*(1-(s-2.75)/.25):0)
 rect(0,0,960,530,'#050917')
 // salas do prédio passam dos dois lados do poço
 for(let i=-1;i<6;i++){const y=60+i*180-desl%180*1,k=(i+Math.floor(desl/180))
  for(const [X,o] of [[-10,0],[640,3]]){const num=wings[level-1][Math.abs(k*2+o)%wings[level-1].length];corte37(num,X,y,330,162);rect(X,y,330,162,'#04081a99');rect(X-4,y+162,338,18,'#2c3358');rect(X-4,y+162,338,3,'#6a74ab')}}
 // poço
 rect(316,0,328,530,'#0a1122');for(let y=-40;y<560;y+=60){const Y=((y-desl*1.6)%600+600)%600-40;rect(322,Y,316,8,'#1a2744');rect(322,Y,316,2,'#33476a');for(const x of [334,614]){rect(x,Y+24,12,20,vel>.2?'#ffda55':'#5a5030');if(vel>.2)luz40(x+6,Y+34,26,'#ffda55',.5)}}
 for(const x of [348,604]){rect(x,0,9,530,aco40.s);rect(x,0,3,530,aco40.c)}
 for(const x of [462,480,498])rect(x-1.500,0,3,topo,'#8fabc8')
 g.save();g.translate(0,treme)
 // cabine
 if(!cel40('cabine-grande',0,1,1,cx-W/2-14,topo-26,W+28,H+44)){
  rect(cx-W/2-14,topo-14,W+28,H+30,aco40.e);rect(cx-W/2-11,topo-11,W+22,H+24,'#3a5073');rect(cx-W/2-11,topo-11,W+22,3,aco40.c);rect(cx-46,topo-26,92,14,aco40.m)
  const q=g.createLinearGradient(0,topo,0,topo+H);q.addColorStop(0,'#fff0cc');q.addColorStop(.3,'#d39a5f');q.addColorStop(1,'#64402d');g.fillStyle=q;g.fillRect(cx-W/2,topo,W,H)
  for(let i=1;i<4;i++)rect(cx-W/2+i*W/4-1.500,topo,3,H-16,'#7d5034');rect(cx-W/2,topo+162,W,8,'#ffe6b0');rect(cx-W/2,topo+170,W,3,'#6b432b');rect(cx-W/2,topo+H-17,W,17,'#33262b');rect(cx-54,topo,108,9,'#fffdf0')}
 luz40(cx,topo+12,170,'#ffe9b0',.35+.15*Math.sin(s*27)*vel)
 const fora=clamp31((s-3.05)/.5),dentro=clamp31(s/.45)
 g.save();g.beginPath();g.rect(cx-W/2,topo,W,H);g.clip()
 sprite31(dentro<1||fora>0?'nico_walk':'nico_idle',cx-70*(1-dentro)+120*fora,topo+H-12,s*(dentro<1||fora>0?22:6),1,3.05+(quiet?0:.06*vel))
 // portas de vidro com brilho
 const ab=s<.75?1-smooth31((s-.4)/.35):smooth31((s-2.8)/.35)
 for(const d of [-1,1]){const x0=d<0?cx-W/2-ab*(W/2-9):cx+ab*(W/2-9);rect(x0,topo,W/2,H,'#7fd8e833');rect(d<0?x0+W/2-6:x0,topo,6,H,'#a9bdd4');rect(x0,topo+128,W/2,5,'#a9bdd4');linha40([[x0+18,topo+H],[x0+78,topo]],'#ffffff30',14)}
 // faixas de luz sobem enquanto a cabine desce
 if(vel>.1)for(let i=0;i<3;i++){const y=topo+H-((s*760+i*140)%420);g.globalAlpha=.28*vel;rect(cx-W/2,y,W,26,'#fff4c9')}
 g.restore();g.globalAlpha=1
 if(vel>.35&&!quiet)for(let i=0;i<18;i++){const q=(s*3.300+i*.21)%1;g.globalAlpha=1-q;rect((i%2?356:604)+(i%2?1:-1)*q*26*(i%3),topo+H-q*92,3,8,i%3?'#ffd76b':'#ff8a3c')}
 g.globalAlpha=1;g.restore()
 // painel digital
 const de=floorCode(),para=destination(),chegou=s>2.7;rect(cx-74,26,148,58,aco40.e);rect(cx-70,30,140,50,'#0b0d18',chegou?'#5dffa4':'#ffb84f');txt(ida<.5?de:para,cx-16,56,29,chegou?'#5dffa4':'#ffb84f')
 for(let i=0;i<2;i++){const y=44+i*13+(vel>0?(s*30)%6:0);linha40([[cx+36,y],[cx+45,y+8],[cx+54,y]],chegou?'#1f4a37':'#ffb84f',4)}
 plate33(300,452,360,54,'#050c20ee',palettes[level-1]);txt(site(level),480,470,14,'#a9c6ea');txt(chegou?para+' · chegou':de+'  ›  '+para,480,491,17,'white')
}
