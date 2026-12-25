// Border Rebote 0.17 • Act 2 catalogue, cannon specials and story.
// Ids 58–113 are permanent: hulls 58–68, cannons 69–79, pilots 80–87, paint 88–95, effects 96–101, skills 102–107, shields 108–113.
const atos=(()=>{
 const span=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
 const ids=[span(58,68),span(69,79),span(80,87),span(88,95),span(96,101),span(102,107)],shieldIds=span(108,113)
 const items=[
 ['Mamute','Começa com 20 PV de proteção',760],['Mangusto','O casco mais veloz da fronteira',820],['Couraça','Sofre 40% menos com minas, serras e arpões',880],['Vetor','Especial do canhão carrega 20% mais rápido',940],['Relicário','Moedas das caixas valem 50% a mais',980],['Fantasma','15% de chance de ignorar um golpe',1060],
 ['Aríete','Rebote perfeito causa mais 25%',1120],['Guardião','Abaixo de 30% de vida, recupera 2 PV por segundo',1180],['Órbita','Efeitos das caixas duram mais 2 s',1240],['Vulcânico','Ao ser atingido, incendeia o rival',1320],['Apogeu','Forte em tudo',1600],
 ['Arpão','Lança pesada • A cada 5, dano dobrado',780],['Lâmina','Serras gêmeas pelas paredes',820],['Enxame','Três mísseis curtos por salva',860],['Prisma','Leque de luz concentrada',920],['Morteiro','Explosivo lento e brutal',960],['Íon','Esferas que saltam entre projéteis',1020],
 ['Dragão','Rajada de fogo contínua',1080],['Criogênio','Gelo em alta cadência',1140],['Peste','Ácido duplo corrói tudo',1200],['Gauss','Feixe instantâneo reforçado',1300],['Singularidade','Cinco núcleos por salva',1600],
 ['Kaya','Especial do canhão causa mais 25%',700],['Ivo','+20 PV base',760],['Suri','Ao ser atingida, perde só metade do combo',820],['Tito','Moedas das caixas valem 30% a mais',860],['Naomi','Janela maior para o rebote perfeito',940],['Dante','Sofre 20% menos de chefes e elites',1000],['Luna','Começa com o especial pela metade',1060],['Zeca','Efeitos das caixas duram mais 2 s',1120],
 ...['Magenta','Turquesa','Lima','Cobre','Índigo','Coral','Areia','Obsidiana'].map((n,i)=>[n,'Pintura da carenagem • Apenas visual',200+i*25]),
 ['Vampiro','Cada acerto recupera um pouco de vida',700],['Crítico','A cada 8 acertos, dano dobrado',780],['Eco','A cada 6 tiros, um disparo extra',860],['Marca','10 acertos seguidos: +15% de dano por 3 s',920],['Gravidade','A cada 5 acertos, freia o rival',980],['Sobretensão','Especial carrega 30% mais rápido',1080],
 ['Barreira','Proteção de 30 PV contra o próximo golpe',720],['Isca','O rival mira num holograma por 3 s',800],['Sobrecarga','+40% de dano por 4 s',900],['Reflexo','Devolve todos os tiros da arena',1100],['Drone','Um drone atira com você por 5 s',980],['Fase','Intangível por 1,5 s',1040]]
 const recharge=[17,18,20,24,19,17]
 const bodies=[[140,84],[100,142],[136,94],[114,119],[120,106],[106,126],[132,99],[142,92],[112,117],[126,104],[146,110],[150,96]],res=[18,4,17,7,11,6,13,19,8,12,16,20]
 // Damage, seconds between volleys, projectiles, speed. The last row belongs to the Architect.
 const barrels=[[16,.5,1,940],[5.9,.46,2,760],[3,.37,3,700],[3.5,.262,3,960],[17,.5,1,760],[9,.245,1,880],[1.5,.066,1,860],[6,.185,1,980],[4,.26,2,820],[10.5,.5,1,0],[2.6,.32,5,880],[5.4,.24,3,900]]
 const styles=[0,1,2,3,4,5,6,7,8,9,10,11,7,6,4,9,0,5,2,7,8,3,9,11]
 const hullNames=i=>i===11?'Colosso':i===23?'Monólito':storeItems[i<11?mainIds(0)[i]:46+i][0]
 const gunNames=i=>i===11?'Tridente':i===23?'Convergente':storeItems[i<11?mainIds(1)[i]:57+i][0]
 const mainIds=n=>globalIds()[n]
 let globalIds=()=>[]
 const body=id=>id<58?globalIds()[0].indexOf(id):id-46
 const gunOf=id=>id<58?globalIds()[1].indexOf(id):id-57
 const skillOf=id=>id<58?id-45:id-96,skillId=k=>k<6?45+k:96+k
 const shieldOf=id=>id<58?id-51:id-101,shieldId=i=>i<7?51+i:101+i
 const newer=id=>id>=58,open=()=>frontier>54||record.final1>0
 const fx=(e,u,v,z)=>e<58?tile(badges,modsFX[e-38],u,v,z):tile(badges2,e-96,u,v,z)
 const skillArt=(k,u,v,z)=>k<6?tile(badges,k,u,v,z):tile(badges2,k,u,v,z)
 const pilotArt=(id,u,v,z)=>id<58?tile(crew,id<12?id-8:id-12,u,v,z):tile(crew2,id-80,u,v,z)

 // --- Cannon special --------------------------------------------------------
 const supers=['Obus titânico','Plasma cruzado','Lança-chamas','Trilho triplo','Enxame','Tempestade','Serra gigante','Nevasca','Dilúvio ácido','Leque de aço','Tiro perfeito','Tridente']
 let charge=0,queue=[],mark=0,over=0,streak=0,bait=0,baitX=0,ally=0,allyShot=0,grind=0,used=0,was=false
 let pulseAt=-1,pulseKind=0,pulseX=0
 function reset(){pulseAt=-1;charge=eq[2]===86?50:0;queue=[];mark=over=streak=bait=ally=grind=used=0;was=false;if(eq[0]===58)barrier+=20}
 const later=(d,fn)=>queue.push({at:time+d,fn})
 function gain(n){charge=Math.min(100,charge+n*(eq[0]===61?1.2:1)*(currentEffect()===101?1.3:1));if(charge>=100&&!was){was=true;mix.play('ready')}}
 function big(d,art,size,speed=-620,dx=0,extra={}){shot(x+dx,600,0,speed,d,gold,true);Object.assign(shots.at(-1),{art,size,giant:true},extra)}
 function fire(){
  if(charge<100||state!=='play'||warning>0||hp<=0)return
  const w=gun(),s=styles[w],m=(w>11?1.25:1)*(eq[2]===80?1.25:1);charge=0;was=false;used++;record.supers=(record.supers||0)+1
  juice.banner(supers[s].toUpperCase(),'',gold,.9);juice.slowmo(.14,.3);mix.play('super',s);mix.buzz(45);shake=6;sprite&&events.push({r:[0,1,2,3,0,1,3,1,1,0,3,2][s],u:x,y:590,size:150,t:time})
  if(s===0)big(44*m,12,74)
  if(s===1)for(const i of [-1,1])big(22*m,5,46,-680,i*70)
  if(s===2){embers=8;for(let i=0;i<13;i++)later(i*.06,()=>{shot(x+(Math.random()-.5)*30,615,0,-760,3*m,gold,true);shots.at(-1).flameArt=true});later(.8,()=>embers=8)}
  if(s===3)for(let i=0;i<3;i++)later(i*.17,()=>beam(15*m))
  if(s===4)for(let i=0;i<8;i++)later(i*.07,()=>shot(x+(i%2?24:-24),610,0,-640,5.6*m,gold,true))
  if(s===5){let n=0;for(const p of shots)if(p.w>0&&!p.dead&&n<12){p.dead=true;n++;events.push({arc:true,t:time,u:x,y:620,x2:p.x,y2:p.y});burst(p.x,p.y,ice,6)}laser=0;events.push({arc:true,t:time,u:x,y:620,x2:bx,y2:146});damage((28+n*2)*m,5,5,true);impact(1,bx,146,150)}
  if(s===6)big(12*m,0,84,-560,0,{onHit:()=>grind=2})
  if(s===7){iceTime=Math.max(iceTime,time+2.2);big(32*m,1,70,-820)}
  if(s===8)big(26*m,6,70,-600,0,{onHit:()=>{acid=12;armor=0}})
  if(s===9)for(let i=-6;i<=6;i++){shot(x,620,i*46,-860,i?4.2*m:9*m,gold);shots.at(-1).kind=9;later(0,()=>{})}
  if(s===10)beam(46*m)
  if(s===11)for(const i of [-1,0,1])big(15*m,12,46,-700,i*40)
 }
 function beam(d){events.push({beam:true,u:bx,t:time});damage(d,3,3,true);impact(3,bx,146,120);shake=7;mix.play('rail')}
 function tick(dt){
  gain(dt*4.6)
  if(queue.length){const due=queue.filter(q=>q.at<=time);if(due.length){queue=queue.filter(q=>q.at>time);due.forEach(q=>q.fn())}}
  if(grind>0){grind-=dt;damage(dt*22*(gun()>11?1.25:1),6);if(Math.random()<.4)burst(bx+(Math.random()-.5)*50,146,gold,2)}
  if(ally>time&&time>=allyShot){allyShot=time+.32;shot(allyX(),590,0,-720,5,ice,true);mix.shot(17)}
  if(eq[0]===65&&hp<max*.3&&hp>0)hp=Math.min(max*.3,hp+heal(2)*dt)
 }
 const allyX=()=>Math.max(40,Math.min(410,x+(x>225?-62:62)))
 const power=()=>(mark>time?1.15:1)*(over>time?1.4:1)
 function strike(e,s){
  streak++
  if(e===96)hp=Math.min(max,hp+Math.min(.5,s.d*.05))
  if(e===97&&streak%8===0){s.d*=2;juice.pop('CRÍTICO',bx,122,gold,15)}
  if(e===99&&streak%10===0)mark=time+3
  if(e===100&&streak%5===0)frozen=time+.5
 }
 function extra(e){if(e===98&&serialPair%6===0){const [d,,n]=barrels[0]&&allBarrels()[gun()];shot(x,612,0,-900,d*Math.min(2,n),ice);shots.at(-1).kind=0}}
 let allBarrels=()=>barrels
 function skill(k){
  mix.play('ability',k)
  pulseAt=time;pulseKind=k;pulseX=x
  if(k===6)barrier=Math.max(barrier,heal(30))
  if(k===7){bait=time+3;baitX=x}
  if(k===8)over=time+4
  if(k===9){for(const s of shots)if(s.w>0&&!s.dead&&!(s.signal>0)){s.reflected=true;s.seek=true;s.w=-740;s.d=reflectDamage(s.x,s.y)*.6}laser=0}
  if(k===10){ally=time+5;allyShot=time}
  if(k===11)hit=1.5
 }
 // Twists that separate new cannons from the ones they share ammunition with.
 function volley(w,d,v){
  if(w===14)for(const i of [-1,0,1]){shot(x+i*13,620,i*90,-v,d,red);Object.assign(shots.at(-1),{kind:4})}
  else if(w===22)for(let i=-2;i<=2;i++){shot(x+i*17,619,-i*38,-v,d,'#c79bff');shots.at(-1).kind=9}
  else return false
  return true
 }
 function taken(d){
  if(eq[0]===63&&Math.random()<.15){juice.pop('ESQUIVA',x,610,ice,17);return 0}
  if(eq[0]===67)embers=Math.min(8,embers+4)
  if(eq[2]===85&&(boss||elite))d*=.8
  return d
 }
 const coins=n=>Math.round(n*(eq[0]===62?1.5:1)*(eq[2]===83?1.3:1))
 const extend=()=>(has(12)?3:0)+(eq[0]===66?2:0)+(eq[2]===87?2:0)
 function button3(){
  const e=currentEffect(),two=e!==38,u=two?120:158,w=two?100:134,full=charge>=100,z=full?.5+.5*Math.sin(clock*8):0
  rect(u,717,w,50,'#091629ef',12);if(full){g.save();g.globalAlpha=.55+.45*z;rect(u-3,714,w+6,56,gold,14);g.restore();rect(u,717,w,50,'#5a3d06',12)}
  rect(u+8,756,w-16,5,'#40516a',2);rect(u+8,756,(w-16)*charge/100,5,full?white:gold,2)
  label('ESPECIAL',u+w/2,731,two?13:15,full?white:'#a9bbd0');fitName(full?'TOQUE!':supers[styles[gun()]],u+w/2,746,w-14,11,gold)
  if(full)buttons.push({x:u-6,y:708,w:w+12,h:66,fn:fire})
  if(two){
   const left=Math.max(0,dropEnd-time);rect(226,717,104,50,'#091629ef',12);fx(e,248,740,36);fitName(storeItems[e][0],296,733,60,13,white)
   label(left?Math.ceil(left)+' s':'AUTO',296,749,12,left?gold:ice);if(left){rect(234,760,88,4,'#40516a',2);rect(234,760,88*Math.min(1,left/(effectDuration+extend())),4,ice,2)}
  }
 }
 function paint(){
  const p=(time-pulseAt)/.48
  if(p>=0&&p<1){
   const k=pulseKind-6,c=['#58cfff','#7effc8','#ff7548','#b1f8ff','#ffcb49','#c99aff'][k]
   g.save();g.translate(pulseX,660);g.globalCompositeOperation='lighter'
   g.strokeStyle=c;g.fillStyle=c;g.globalAlpha=.84*(1-p)
   const r=26+52*(k===5?1-p:1-(1-p)**2)
   g.lineWidth=4-3*p
   for(let j=0;j<6;j++){
    g.rotate(Math.PI/3)
    g.beginPath();g.arc(0,0,r,p*2,p*2+.78);g.stroke()
    g.fillRect(r+5,-2,10*(1-p),4)
   }
   g.restore()
  }
  if(ally>time)tile(perils,3,allyX(),606+Math.sin(time*6)*4,46,46,.1*Math.sin(time*5))
  if(bait>time){g.save();g.globalAlpha=.45+.15*Math.sin(clock*18);tank(baitX,660,92,eq[0]);g.restore();label('ISCA',baitX,606,13,ice,4)}
  if(over>time){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.strokeStyle=red;g.lineWidth=5;g.beginPath();g.arc(x,660,46+3*Math.sin(clock*20),0,7);g.stroke();g.restore()}
  if(barrier>0&&hp>0){g.save();g.globalAlpha=.55;g.strokeStyle='#ffd98f';g.lineWidth=3;g.setLineDash([9,6]);g.beginPath();g.arc(x,660,49,clock,clock+6.28);g.stroke();g.restore()}
  if(mark>time)label('MARCADO',bx,214,12,red,4)
 }
 return {ids,shieldIds,items,recharge,bodies,res,barrels,styles,hullNames,gunNames,body,gunOf,skillOf,skillId,shieldOf,shieldId,newer,open,fx,skillArt,pilotArt,
  bind:(a,b)=>{globalIds=a;allBarrels=b},reset,gain,fire,tick,power,strike,extra,skill,volley,taken,coins,extend,hud:button3,paint,bait:()=>bait>time?baitX:null,used:()=>used,charge:()=>charge}
})()

// Scenes shown at the start and after sectors 9 and 18. Text appears letter by letter.
const story=(()=>{
 const scenes=[
 ['PRÓLOGO',0,['A guerra na fronteira parou no dia em que acabou a munição.','Então alguém descobriu que todo tiro pode voltar. Deram a isso o nome de Rebote.','Nove chefes ainda controlam o Núcleo. Você tem um tanque e bons reflexos.']],
 ['FIM DO ATO 1',1,['Abissal afunda. O Núcleo se apaga, e a fronteira respira pela primeira vez.','O silêncio dura onze segundos.','O Núcleo nunca foi uma arma. Era um farol, e os chefes só impediam que alguém o desligasse.','No céu, nove luzes respondem ao sinal perdido.','ATO 2  •  OS ARAUTOS']],
 ['FIM DO ATO 2',2,['O Arquiteto se parte em luz. Pela primeira vez, ele parece aliviado.','"Construímos o farol para achar quem soubesse devolver um tiro. Levou mil mundos."','"Há algo atrás de nós. Agora ele também sabe onde você está."','Dos estilhaços, cada chefe que você venceu se levanta outra vez. É um treino.','MODO INFINITO LIBERADO']]]
 let on=0,page=0,since=0,then=null
 function show(i,next){on=i;page=0;since=clock;then=next;state='story'}
 // Returns true when a scene takes over the screen.
 function check(next){
  const key=frontier===1&&!record.wins&&!record.intro?'intro':frontier>108&&!record.final2?'final2':frontier>54&&frontier<=108&&!record.final1?'final1':''
  if(!key)return false
  record[key]=1;if(key==='final2')record.final1=1;save();show({intro:0,final1:1,final2:2}[key],next);if(key!=='intro')mix.play('win');return true
 }
 function draw(){
  buttons=[];const [title,art,pages]=scenes[on],text=pages[page],age=clock-since,last=page===pages.length-1,shown=text.slice(0,Math.floor(age*38))
  rect(0,0,450,800,'#060c16')
  if(tales.naturalWidth){const w=tales.naturalWidth/2,h=tales.naturalHeight/2,z=1.04+.03*Math.sin(clock*.4);g.save();g.beginPath();g.rect(0,0,450,430);g.clip();g.drawImage(tales,art%2*w,Math.floor(art/2)*h,w,h,225-225*z,215-215*z,450*z,430*z);g.restore()}
  const f=g.createLinearGradient(0,320,0,432);f.addColorStop(0,'#060c1600');f.addColorStop(1,'#060c16');g.fillStyle=f;g.fillRect(0,320,450,112)
  label(title,225,452,24,gold);rect(175,472,100,3,gold,1)
  const big=last&&on>0;g.font='900 '+(big?25:19)+'px Arial,sans-serif';const lines=[];let line=''
  for(const word of text.split(' ')){if(g.measureText(line+word).width>380){lines.push(line.trim());line=''}line+=word+' '}lines.push(line.trim())
  let left=shown.length;lines.forEach((l,i)=>{const s=l.slice(0,Math.max(0,left));left-=l.length+1;if(s)label(s,225,520+i*30,big?25:19,big?ice:white)})
  for(let i=0;i<pages.length;i++){g.beginPath();g.arc(225+(i-(pages.length-1)/2)*18,672,i===page?5:3,0,7);g.fillStyle=i===page?gold:'#4a5f7c';g.fill()}
  buttons.push({x:0,y:0,w:450,h:690,fn:next});button('PULAR',24,712,120,50,end,white,15);button(last?'CONTINUAR':'PRÓXIMO',156,712,270,50,next,gold,19)
 }
 function next(){const text=scenes[on][2][page];if((clock-since)*38<text.length){since=clock-99;return}if(++page>=scenes[on][2].length)end();else since=clock}
 function end(){page=0;const fn=then;then=null;fn?fn():state='home'}
 return {check,draw,show}
})()
