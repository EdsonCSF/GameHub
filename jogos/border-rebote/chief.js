// Border Rebote 0.15 • three-phase chiefs. Every special leaves a way out and is announced first.
const chief=(()=>{
 const specials=[['Chuva de brasas','Use a faixa livre'],['Enxame','Rebata os mísseis em sequência'],['Corredor','Siga a brecha'],['Laser triplo','Mova-se a cada mira'],['Decreto','Bordas primeiro, centro depois'],
  ['Olho vermelho','Fuja do feixe ou rebata'],['Espelhos','Os tiros voltam pelas paredes'],['Rolo compressor','Tiros lentos em curva'],['Maré','Atravesse a onda pela brecha'],
  ['Polaridade','O ímã puxa. Resista!'],['Arpoada','Corte a corrente com o Rebote'],['Colheita','As serras vão e voltam'],['Ninho','Não encoste nas minas'],['Enxame real','Derrube os drones'],['Prensa de luz','Fique entre os feixes'],['Eclipse','Escuridão com mísseis'],['Miragem','Só um deles é real'],['Convergência','Tudo ao mesmo tempo']]
 const eliteNames=['Rasante de fogo','Vespas guiadas','Investida de aço','Tríade orbital','Coroa explosiva','Presa rubra','Shuriken de vidro','Pêndulo de ferro','Tridente polar','Bobina inversa','Besta abissal','Corte tóxico','Incubadora','Patrulha dourada','Armadilha de aço','Asas da noite','Ilusão da raposa','Giro astral']
 const title=id=>boss?specials[id][0]:eliteNames[id]
 let shown=0,part=1,immune=0,busy=0,next=0,queue=[],sweep=null,open=-9
 const big=()=>boss||elite,parts=()=>boss?3:2,move=()=>boss?bossId:route.special()
 function reset(){shown=0;part=1;immune=busy=0;next=boss?12:9;queue=[];sweep=null;open=-9}
 let cast=null
 function casting(id,fn){const prev=cast;cast=id;try{return fn()}finally{cast=prev}}
 const later=(d,fn,id=cast)=>queue.push({at:time+d,fn:()=>casting(id,fn)})
 function send(u,y,dx,more={},speed=1){
  const s=rivalStats();shot(u,y,dx,s.v*speed,s.dmg,red)
  Object.assign(shots.at(-1),{cast,ammo,source:enemyStyle,born:time},more)
 }
 const lane=(u,more)=>send(u,190,0,{bomb:true,signal:.85,...more},.9)
 const row=(gap,more={},lag=0)=>{for(let i=0,u=30;u<=420;u+=39,i++)if(Math.abs(u-gap)>56)lag?later(i*lag,()=>send(u,190,0,more,.8)):send(u,190,0,more,.8)}
 const rnd=(a,b)=>a+Math.random()*(b-a)
 // Each entry returns how long the ordinary gun stays silent.
 const moves=[
  L=>{for(let w=0;w<L;w++){const safe=Math.floor(rnd(1,6)),flip=w%2;for(let i=0;i<7;i++)if(i!==safe)later(w*1.75+(flip?6-i:i)*.11,()=>lane(45+i*60,{flame:true}))}return L*1.75+.9},
  L=>{for(let i=0;i<3+L;i++)later(i*.42,()=>send(i%2?405:45,190,0,{track:true},.92));return 1.2+L*.4},
  L=>{let gap=rnd(120,330);for(let i=0;i<L+1;i++){const at=gap;later(i*1.05,()=>row(at));gap=Math.max(85,Math.min(365,gap+(Math.random()<.5?-1:1)*rnd(70,115)))}return L*1.05+1.5},
  L=>{for(let i=0;i<L+1;i++)later(i*1.2,()=>{aim=x;laser=1.05;mix.play('warn')});return L*1.2+1.5},
  L=>{for(let w=0;w<L;w++){const mid=[170,225,280],side=[45,100,350,405];for(const u of w%2?mid:side)later(w*2.2,()=>lane(u));for(const u of w%2?side:mid)later(w*2.2+1.1,()=>lane(u))}return L*2.2+.6},
  L=>{const left=x<225,go=(from,to)=>{aim=from;laser=1.15;sweep={to,hot:false};mix.play('warn')};later(0,()=>left?go(30,275):go(420,175));if(L>1)later(3.7,()=>x<225?go(30,275):go(420,175));return L>1?7:3.6},
  L=>{for(let i=0;i<2+L;i++)later(i*.5,()=>{for(const d of [-1,1])send(bx,190,d*(200+i*26),{bounce:true})});return 1.3+L*.5},
  L=>{for(let i=0;i<2+L;i++)later(i*.6,()=>send(rnd(90,360),190,0,{heavy:true,orbit:i%2?.75:-.75},.72));return 1.5+L*.6},
  L=>{for(let i=0;i<L+1;i++)later(i*1.35,()=>row(rnd(100,350),{freeze:true},.05));return L*1.35+1.6},
  L=>{const d=Math.random()<.5?-1:1;later(0,()=>hazard.magnet(d,2.4+L*.5));for(let i=0;i<1+L;i++)later(1+i*.75,()=>{for(const k of [0,1])lane(225+d*(95+k*62))});return 2.8+L*.75},
  L=>{for(let i=0;i<1+L;i++)later(i*1.05,()=>{hazard.harpoon(x);if(L>1)hazard.harpoon(x+(x>225?-120:120))});return 1.4+L*1.05},
  L=>{for(let i=0;i<1+L;i++)later(i*.8,()=>hazard.saw(i%2?rnd(60,390):x,2));return 3.2+L*.6},
  L=>{for(let i=0;i<2+L*2;i++)later(i*.34,()=>hazard.mine(i%2?rnd(50,400):x));later(1.6,()=>hazard.harpoon(x));return 2.6+L*.5},
  L=>{for(let i=0;i<1+L;i++)later(i*.3,()=>hazard.drone(80+i*(290/L)));return 2},
  L=>{later(0,()=>hazard.squeeze());if(L>1)later(2,()=>send(bx,190,0,{track:true},.85));if(L>2)later(3,()=>send(bx,190,0,{track:true},.85));return 4.4},
  L=>{later(0,()=>hazard.night(2.6+L*.7));for(let i=0;i<2+L;i++)later(.5+i*.55,()=>send(bx+(i%2?30:-30),190,0,{track:true},.82));return 2+L*.6},
  L=>{for(const u of L>1?[95,355]:[bx>225?95:355])later(0,()=>hazard.drone(u,true));later(1.2,()=>hazard.portal());return 3.2},
  L=>{const a=9+Math.floor(Math.random()*8),b=9+(a-9+1+Math.floor(Math.random()*7))%8,t=perform(a,Math.max(1,L-1));const n=queue.length,s=perform(b,1);for(const q of queue.slice(n))q.at+=1.3;return Math.max(t,s+1.3)+.4}]
 function perform(i,L){return casting(i===14?17:16+i,()=>moves[i](L))}
 function special(){
  const id=move()
  const at=time;later(.75,()=>{});let before=queue.length,len=perform(id,boss?part:part>1&&zone>1?2:1)
  for(const q of queue.slice(before))q.at+=.75
  busy=at+.75+len;next=busy+9-part;attack=Math.max(attack,.6)
  cena.rival(title(id),specials[id][1],.75+len,shown!==part,id);shown=part
 }
 // Health stops at each third, so no burst can skip a phase.
 function gate(){
  if(!big()||part>=parts())return
  const limit=bmax*(1-part/parts());if(bh>limit)return
  bh=limit;part++;immune=time+1.5;open=time;embers=acid=laser=0;sweep=null;hazard.clean();queue=[];busy=time+1.5;next=time+1.5
  for(const p of shots)if(!p.reflected&&p.w>0){p.dead=true;burst(p.x,p.y,gold,5)}
  juice.slowmo(.45,.3);juice.banner('FASE '+part+' DE '+parts(),boss&&part>2?'Fúria total':rivalName()+' mudou de tática',red,1.7)
  mix.play('phase');mix.buzz([40,40,90]);shake=11;impact(2,bx,146,240)
  boxes.push({x:-25,t:part>2?3:0,n:1})
 }
 function tick(dt){
  if(!big()&&!queue.length)return
  if(sweep){
   if(laser<=0)sweep=null
   else if(sweep.hot||laser<.28){sweep.hot=true;const d=sweep.to-aim;if(Math.abs(d)<4){sweep=null;laser=0}else{laser=.2;aim+=Math.sign(d)*Math.min(Math.abs(d),dt*150)}}
  }
  if(time<iceTime){for(const q of queue)q.at+=dt;busy+=dt;return}
  if(queue.length){const due=queue.filter(q=>q.at<=time);if(due.length){queue=queue.filter(q=>q.at>time);due.forEach(q=>q.fn())}}
  if(big()&&time>=next&&bh>0&&!queue.length&&laser<=0&&!cena.on())special()
 }
 function paint(){
  if(!big()||bh<=0)return
  if(elite){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#b06cff';g.lineWidth=3;g.globalAlpha=.55+.25*Math.sin(clock*6);g.beginPath();g.arc(bx,146,57,clock,clock+2.1);g.stroke();g.beginPath();g.arc(bx,146,57,clock+3.14,clock+5.24);g.stroke();g.restore()}
  const age=time-open
  if(time<immune){tile(pulseArt,12+Math.floor(time*9)%4,bx,146,174);g.save();g.globalAlpha=.6+.3*Math.sin(clock*30);g.strokeStyle=gold;g.lineWidth=5;g.beginPath();g.arc(bx,146,74,0,7);g.stroke();g.restore()}
  if(age<.7){const k=age/.7;g.save();g.globalAlpha=1-k;g.strokeStyle=red;g.lineWidth=16*(1-k);g.beginPath();g.arc(bx,146,60+k*560,0,7);g.stroke();g.restore()}
  if(part>1){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<part*5;i++){const k=(clock*(.7+i%3*.2)+i*.37)%1;g.globalAlpha=.8*(1-k);g.fillStyle=part>2?'#ff4a2a':'#ffb03a';const z=5*(1-k)+1;g.fillRect(bx+Math.sin(i*9.7+k*3)*52,176-k*88,z,z)}g.restore()}
 }
 // Notches on the rival health bar.
 function notches(u,v,w){if(big())for(const k of boss?[1/3,2/3]:[1/2])rect(u+w*k-1,v-1,2,12,ink)}
 return {casting,later,send,reset,tick,gate,paint,notches,lane,immune:()=>big()&&time<immune,busy:()=>big()&&time<busy,phase:()=>boss?part:1,name:()=>[title(move()),specials[move()][1]],next:()=>Math.max(0,next-time)}
})()
