// Movimento do M-23 em quatro tempos: agarrar, arrancar, correr e bater.
// Só muda a apresentação. O relógio de infiltração continua parado durante a troca.
const coresM23={ciano:'#43fff9',magma:'#ff8a3c',acido:'#9dff4a',neon:'#ff62d0',ouro:'#ffd84f'}
const corM23=()=>coresM23[log.uso?.m23]||cyan
const INI35=.2,FIM35=.78
travel31=function(t){const v=clamp31((t-INI35)/(FIM35-INI35)),a=v**2.1;return a/(a+(1-v)**1.35)}
const railStateBase35=railState
railState=function(...q){const a=railStateBase35(...q);a.duration=(.98+.0009*a.length*(1-a.from)+(a.heavy?.32:0)+(a.other!=null?.18:0))/(1+.155*rank('motor'));return a}
function ruido35(dur,f0,f1,vol,tipo='lowpass',atraso=0){
 if(!sound||!audio)return
 const n=Math.ceil(audio.sampleRate*dur),b=audio.createBuffer(1,n,audio.sampleRate),d=b.getChannelData(0)
 for(let i=0;i<n;i++)d[i]=Math.random()*2-1
 const s=audio.createBufferSource(),f=audio.createBiquadFilter(),v=audio.createGain(),t=audio.currentTime+atraso
 s.buffer=b;f.type=tipo;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur)
 v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+dur)
 s.connect(f).connect(v).connect(audio.destination);s.start(t);s.stop(t+dur)
}
const engageBase35=engage31
engage31=function(...q){engageBase35(...q);ruido35(slide.duration*.62,260,1500,.09,'bandpass',slide.duration*.16)}
let golpe35=-9,forca35=1
const travaBase35=trava34
trava34=function(a){
 travaBase35(a);golpe35=agora34();forca35=a.heavy?1.5:1
 if(sound&&audio){note(74,.42,.3,27);ruido35(.32,1900,90,.22*forca35)}
 const X=a.x+a.dx,Y=a.y+a.dy,h=Math.abs(a.dx)>Math.abs(a.dy),s=Math.sign(h?a.dx:a.dy),cor=corM23()
 // o choque sai pela face que encosta
 const px=h?X+(s>0?240:0):X+120,py=h?Y+67:Y+(s>0?134:0)
 solta34(px,py,46,['#fff3b8','#ffb347',cor],{w:h?8:220,h:h?118:8,v:270,d:.55,s:4,g:420})
 solta34(px,py,18,['#c4d2e8','#7d8fb0'],{w:h?20:230,h:h?120:20,v:60,d:1.1,s:9,g:-24,po:1})
 if(log.cont)log.cont.salas=(log.cont.salas||0)+1;else log.cont={salas:1}
}
// Tremor de câmera, somado à posição do cenário.
function camera35(){
 if(quiet)return [0,0,1]
 const e=agora34()-golpe35;if(e>.45||e<0)return [0,0,1]
 const k=Math.exp(-e*10)*forca35
 return [tranco34.dx*Math.sin(e*58)*8*k,(tranco34.dy*Math.sin(e*58)*7+Math.sin(e*83)*2.4)*k,1+.022*k]
}
function garra35(x,y,sx,sy,fecha,cor,t){
 // braço hidráulico preso ao trilho, com roda girando
 g.save();g.translate(x,y);g.scale(sx,sy)
 const a=(1-fecha)*15
 rect(-23,-15-a,46,10,'#0a1428');rect(-21,-14-a,42,7,'#8ba4bf');rect(-21,-14-a,42,2,'#e2efff');rect(-21,-8-a,42,2,'#39506d')
 for(const u of [-14,14]){g.save();g.translate(u,-16-a);g.rotate(t);g.beginPath();g.arc(0,0,6,0,7);g.fillStyle='#16243d';g.fill();g.strokeStyle='#a9c0d8';g.lineWidth=2;g.stroke();rect(-5,-1,10,2,'#dce9f7');g.restore()}
 rect(-5,-7-a,10,9+a,'#50688a');rect(-3,-7-a,3,9+a,'#b7cbe0')
 rect(-17,-3,34,7,'#0a1428');rect(-15,-2,30,5,cor);rect(-15,3,6,9,'#c9d8ea');rect(9,3,6,9,'#c9d8ea')
 g.restore()
}
railDraw31=function(a,preview=false){
 const {i,b,t,x,y,dx,dy,other}=a,cor=a.heavy?gold:corM23(),h=Math.abs(dx)>Math.abs(dy),s=Math.sign(h?dx:dy)
 const agarra=preview?.75:smooth31(t/.17)*(1-smooth31((t-.9)/.1)),solto=preview?.55:smooth31((t-.06)/.14)*(1-smooth31((t-.74)/.05))
 const f=preview?a.from:a.from+(1-a.from)*travel31(t),anda=!preview&&t>INI35&&t<FIM35
 const vel=anda?Math.min(1,(travel31(Math.min(1,t+.012))-travel31(t-.012))/.075):0
 const pos=t>FIM35&&!preview?Math.sin((t-FIM35)*Math.PI*13)*Math.exp(-(t-FIM35)*21)*9:0
 // recuo curto antes da arrancada
 const recua=preview||quiet?0:-6*Math.sin(clamp31((t-.1)/.12)*Math.PI)*(t<.22?1:0)
 railBed31(x,y,!h);railBed31(x+dx,y+dy,!h)
 for(let k=1;k<Math.round(a.length/(h?240:136));k++)railBed31(x+dx*k/(a.length/(h?240:136)),y+dy*k/(a.length/(h?240:136)),!h)
 // vaga de destino chama a sala
 if(other==null&&(preview||t<FIM35)){
  const p2=performance.now()/1000,X=x+dx,Y=y+dy
  g.save();g.globalAlpha=.5+.4*Math.sin(p2*9);g.strokeStyle=cor;g.lineWidth=4
  for(const [u,v] of [[1,1],[-1,1],[1,-1],[-1,-1]]){const cx=X+120-u*112,cy=Y+67-v*58;g.beginPath();g.moveTo(cx+u*30,cy);g.lineTo(cx,cy);g.lineTo(cx,cy+v*26);g.stroke()}
  g.translate(X+120,Y+67);g.rotate(h?(s>0?0:Math.PI):s*Math.PI/2);g.lineWidth=6
  for(let k=0;k<3;k++){g.globalAlpha=.2+.75*Math.max(0,Math.sin(p2*9-k*1.1));g.beginPath();g.moveTo(-32+k*24,-15);g.lineTo(-16+k*24,0);g.lineTo(-32+k*24,15);g.stroke()}
  g.restore()
 }
 function sala(index,X,Y,U,V,baixo){
  const d=(recua+pos)*s*(baixo?-1:1),px=X+U*f+(h?d:0),py=Y+V*f+(h?0:d),desvio=other!=null?Math.sin(f*Math.PI)*(baixo?-1:1):0
  // rastro de luz e contornos atrasados
  if(!quiet&&vel>.05&&!baixo){
   g.save();g.globalCompositeOperation='screen'
   const ds=h?1:0,comp=Math.min(210,vel*210),q=h?g.createLinearGradient(px+(s>0?0:240),0,px+(s>0?-comp:240+comp),0):g.createLinearGradient(0,py+(s>0?0:134),0,py+(s>0?-comp:134+comp))
   q.addColorStop(0,cor+'aa');q.addColorStop(1,cor+'00');g.fillStyle=q
   if(ds)g.fillRect(s>0?px-comp:px+240,py+5,comp,124);else g.fillRect(px+5,s>0?py-comp:py+134,230,comp)
   g.lineWidth=3;g.strokeStyle=cor
   for(let k=1;k<5;k++){g.globalAlpha=.5*vel*(1-k/5);const z=k*20*vel*s;g.strokeRect(px-(h?z:0)+4,py-(h?0:z)+4,232,126)}
   // linhas de velocidade
   g.lineWidth=2;for(let k=0;k<16;k++){const w=(k*37%116)+9,l=30+k*23%70,o=(k*53+t*900)%150;g.globalAlpha=.55*vel;g.beginPath();if(h){const q=s>0?px-o:px+240+o;g.moveTo(q,py+w);g.lineTo(q-s*l,py+w)}else{const q=s>0?py-o:py+134+o;g.moveTo(px+w*2,q);g.lineTo(px+w*2,q-s*l)}g.stroke()}
   g.restore()
  }
  const alto=quiet?0:solto*(baixo?-.09:.085),esmaga=t>FIM35&&!preview&&!quiet?Math.exp(-(t-FIM35)*26)*.05:0
  const sx=1+alto-(h?esmaga:-esmaga*.5),sy=1+alto-(h?-esmaga*.5:esmaga)
  g.save();g.translate(px+120+(h?0:desvio*42),py+67+(h?desvio*32:0))
  g.rotate(quiet||preview?0:(h?s:s*.5)*-.03*vel);g.scale(sx,sy);g.translate(-120,-67)
  if(alto>0){g.save();g.globalAlpha=.55*solto;rect(10,18,240,136,'#01030b');g.globalAlpha=.3*solto;rect(20,30,240,136,'#01030b');g.restore()}
  room(index,0,0)
  if(vel>.1&&!quiet){g.save();g.globalCompositeOperation='screen';g.globalAlpha=.3*vel*(.6+.4*Math.sin(t*160));rect(0,0,240,125,cor);g.restore()}
  if(baixo)rect(0,0,240,134,'#06133366')
  // moldura acesa
  g.save();g.shadowBlur=16*agarra;g.shadowColor=cor;g.strokeStyle=cor;g.lineWidth=2+3*agarra;g.strokeRect(2,2,236,130);g.restore()
  const roda=(h?px:py)*s/6
  if(h)for(const u of [52,188]){garra35(u,3,1,1,agarra,cor,roda);garra35(u,131,1,-1,agarra,cor,roda)}
  else for(const v of [37,97]){g.save();g.translate(3,v);g.rotate(-Math.PI/2);garra35(0,0,1,1,agarra,cor,roda);g.restore();g.save();g.translate(237,v);g.rotate(Math.PI/2);garra35(0,0,1,1,agarra,cor,roda);g.restore()}
  if(!preview&&!quiet&&t>FIM35&&t<.95){g.save();g.globalAlpha=.8*(1-(t-FIM35)/.17);rect(0,0,240,134,'#e8ffff');g.restore()}
  g.restore()
  // faíscas saem das rodas enquanto corre
  if(anda&&!quiet&&!baixo)for(let k=0;k<2;k++){const u=Math.random()<.5?0:1;solta34(h?px+(s>0?20:220):px+u*240,h?py+u*134:py+(s>0?20:114),2,['#fff2b0','#ffb03d',cor],{a:h?(s>0?Math.PI:0):-s*Math.PI/2,arco:1.5,v:240*vel+40,d:.38,s:3,g:300})}
 }
 if(other!=null)sala(b,x+dx,y+dy,-dx,-dy,true)
 sala(i,x,y,dx,dy,false)
}
// O prédio inteiro reage: salas perto do choque pulam mais.
desloca34=function(i){
 if(!tranco34||quiet)return [0,0]
 const e=agora34()-tranco34.t;if(e>.6)return [0,0]
 const [X,Y]=railXY(i),[U,V]=railXY(tranco34.b),d=Math.hypot((X-U)/240,(Y-V)/136),w=e-d*.05
 if(w<0)return [0,0]
 const k=Math.sin(w*40)*Math.exp(-w*9)*9*tranco34.f/(1+d*.8)
 return [tranco34.dx*k,tranco34.dy*k]
}
// Rastro comprado na loja aparece só durante a corrida.
const rastros35={faisca:['#fff2b0','#ffb03d'],dados:['#43fff9','#2a8dff'],fogo:['#ff5b2e','#ffc134'],arco:['#ff5b78','#ffd84f','#6affc1','#55b8ff','#c17bff']}
function rastro35(dt){
 const c=rastros35[log.uso?.rastro]
 if(c&&!quiet&&kit30.going&&!j&&Math.random()<dt*34){const [X,Y]=nicoXY34();solta34(X-face*12,Y-6-Math.random()*26,1,[c[Math.floor(Math.random()*c.length)]],{a:face>0?Math.PI:0,arco:.8,v:45,d:.5,s:3.4,g:-30})}
}
