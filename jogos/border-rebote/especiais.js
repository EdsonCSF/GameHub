// IDs permanentes. Zero acompanha o canhão. Cada compra libera o item para os dois lados.
const especiais=(()=>{
 const items=[
 ['Canhão',0,100,'Muda com a arma equipada.'],
 ['Raio orbital',1200,114,'Um satélite dispara 3 raios de 30 de dano.'],
 ['Regeneração',1350,120,'Recupera 5% dos PV máximos por segundo durante 7 s.'],
 ['Muralha',1500,130,'Bloqueia tiros e lasers em toda a largura por 5 s.'],
 ['Ataque aéreo',1600,120,'Três caças lançam 8 bombas de 13 de dano.'],
 ['Artilharia',1300,108,'Três obuses caem do céu: 32 de dano cada.'],
 ['Resgate',1650,125,'Drone cura 24% em 6 s e dispara 6 vezes por 9.'],
 ['Pulso nuclear',1850,138,'Limpa tiros e minas e causa 110 de dano.'],
 ['Estase',1550,118,'Congela tiros por 5 s e reduz o movimento rival.'],
 ['Granizo',1700,124,'Seis impactos de 16 e lentidão durante 5 s.'],
 ['Sentinelas',1950,132,'Duas torres disparam 14 vezes por 9 de dano.'],
 ['Singularidade',2350,143,'Buraco negro engole os tiros e causa 100 a 180.'],
 ['Fênix',2550,152,'Restaura 40% dos PV em 5 s e protege por 2 s.'],
 ['Cataclismo',2750,150,'Chuva de 9 meteoros de 20 de dano.'],
 ['Alta tensão',2450,136,'Quatro descargas de 35 dissipam tiros inimigos.'],
 ['Supernova',3200,162,'Rompe a blindagem e causa 210 de dano em 3 ondas.'],
 ['Égide',2900,155,'Anula 3 impactos em até 10 s e revida 38 por golpe.']
 ]
 const price=1100
 const ownedId=id=>id===0||Number.isInteger(id)&&id>=1&&id<items.length&&!!(record.specialMask&(1<<id))
 const pair=()=>[ownedId(record.leftPower)?record.leftPower:0,record.rightSlot===1&&ownedId(record.rightPower)?record.rightPower:-1]
 const titleOf=id=>id<0?'Vazio':id?items[id][0]:atos.supers[atos.showOf(gun())]
 function icon(id,u,v,z){id?tile(id>0?specialsArt:cannonArt,id<0?12:id-1,u,v,z):atos.badge(atos.showOf(gun()),u,v,z)}
 let side=0,pick=0,first=0,note='',until=0
 function select(i){side=i;pick=Math.max(0,pair()[i]);first=Math.floor(pick/6)*6;note=''}
 function say(t){note=t;until=clock+2;mix.play('deny')}
 function buy(){
  if(side&&!record.rightSlot){
   if(cash<price)return say('Faltam '+(price-cash)+' CR para abrir o espaço')
   cash-=price;record.rightSlot=1;record.rightPower=-1;save();mix.play('unlock');select(1);return
  }
  if(pick>10&&!atos.open())return say('Vença o chefe da fase 54')
  const slots=pair(),cost=ownedId(pick)?0:items[pick][1]
  if(cash<cost)return say('Faltam '+(cost-cash)+' CR')
  if(slots[side]===pick)return
  if(slots[1-side]===pick){
   if(slots[side]<0)return say('Escolha outro especial para o segundo espaço')
   slots[1-side]=slots[side]
  }
  if(cost){cash-=cost;record.specialMask=(record.specialMask||0)|(1<<pick);record.items=(record.items||0)+1}
  slots[side]=pick
  record.leftPower=slots[0];record.rightPower=slots[1];save();note='';mix.play(cost?'unlock':'pickup')
 }
 function shop(){
  const slots=pair(),locked=side===1&&!record.rightSlot,blocked=pick>10&&!atos.open()
  for(let j=0;j<2;j++){
   const u=14+214*j,off=j&&!record.rightSlot
   rect(u,183,208,68,j===side?gold:'#405674',12);rect(u+2,185,204,64,'#162c45',11)
   if(!off&&slots[j]<0)tile(cannonArt,14,u+34,217,50)
   else icon(slots[j],u+34,217,52)
   label(j?'DIREITA  •  R':'ESQUERDA  •  Q',u+130,205,12,j===side?gold:ice)
   fitName(off?'Abrir • '+price+' CR':titleOf(slots[j]),u+130,229,138,16,white)
   buttons.push({x:u,y:183,w:208,h:68,fn:()=>select(j)})
  }
  rect(14,260,422,104,'#203650',12);icon(pick,62,299,70)
  fitName(titleOf(pick),264,283,298,21,gold)
  fitName((pick>10?'ATO 2':pick?'ATO 1':'DO CANHÃO')+'   •   '+items[pick][2]+' DE CARGA',265,308,295,13,ice)
  fitName(pick?items[pick][3]:cena.text('c'+atos.showOf(gun())),225,346,399,15,white)
  for(let j=0;j<6&&first+j<items.length;j++){
   const id=first+j,u=14+142*(j%3),v=374+106*Math.floor(j/3),on=slots.indexOf(id)
   rect(u,v,137,100,id===pick?gold:'#314861',10);rect(u+2,v+2,133,96,'#16283e',9)
   icon(id,u+68,v+30,54);fitName(titleOf(id),u+68,v+66,128,14,white)
   label(on>=0?on?'Direita':'Esquerda':ownedId(id)?'Seu':id>10&&!atos.open()?'ATO 2':items[id][1]+' CR',u+68,v+85,13,on>=0?ice:gold)
   buttons.push({x:u,y:v,w:137,h:100,fn:()=>{pick=id;note=''}})
  }
  for(let j of [-1,1])button(j<0?'‹':'›',j<0?18:346,588,86,42,()=>{first=(first+j*6+18)%18;pick=first;note=''},white,22)
  button('VER ANIMAÇÃO',112,588,170,42,()=>cena.preview(pick?'p'+pick:'c'+atos.showOf(gun()),titleOf(pick).toUpperCase(),pick?pick-1:(atos.showOf(gun())>=11?200:100)+atos.showOf(gun()),pick?blow[pick]||0:62*(gun()>11?1.25:1)),ice,13);label(1+first/6+' / 3',314,608,16)
  fitName(note&&clock<until?note:locked?'O espaço extra é permanente. Especiais vendidos à parte.':'Acertos e rebotes aceleram a carga dos dois lados.',225,646,420,14,ice)
  const action=locked?'ABRIR DIREITA • '+price+' CR':blocked?'LIBERA NO ATO 2':slots[side]===pick?'EQUIPADO':slots[1-side]===pick?slots[side]<0?'EM USO NO OUTRO LADO':'TROCAR LADOS':ownedId(pick)?'EQUIPAR':'COMPRAR E EQUIPAR • '+items[pick][1]+' CR'
  button(action,26,663,398,54,buy,gold,17)
  button(backTo==='won'?'VOLTAR AOS BÔNUS':'MENU',65,730,320,48,()=>state=backTo,white,16)
 }
 let slots=[],energy=[],lock=0,budget=0,active=[],marks=[],lastHit=-1
 function reset(){
  slots=pair();energy=slots.map(id=>id>=0&&eq[2]===86?items[id][2]/2:0)
  lock=0;budget=5;active=[];marks=[];lastHit=-1
 }
 function gain(n){
  const delta=Math.min(budget,n*(eq[0]===61?1.2:1)*(currentEffect()===101?1.3:1))
  budget-=delta
  let ding=false
  slots.forEach((id,j)=>{
   if(id<0)return
   const cap=items[id][2]
   if(energy[j]<cap){energy[j]=Math.min(cap,energy[j]+delta);if(energy[j]===cap)ding=true}
  })
  if(ding)mix.play('ready')
 }
 function contact(){
  if(chief.immune()||bh<=0)return
  const gap=barrels[gun()][1]
  // Multi-shot volleys share one main credit. Slow artillery gets more per hit.
  gain(time-lastHit<.045?.12:Math.min(2.2,.34+gap*3.6));lastHit=time
 }
 const pct=j=>slots[j]>=0?energy[j]/items[slots[j]][2]:0
 const live=id=>active.find(a=>a.id===id&&a.end>time)
 function intercept(){
  if(live(12)&&time-live(12).start<2)return true
  const a=live(16)
  if(!a||a.cool>time)return false
  a.cool=time+.35;hit=.35;strike(38,5);if(!--a.count)a.end=time
  return true
 }
 function clear(){
  let n=0
  for(const p of shots)if(p.w>0&&!p.dead){p.dead=true;n++;burst(p.x,p.y,ice,4)}
  laser=0;return n
 }
 function strike(d,k){
  if(bh<=0)return
  damage(d,k,k,true);impact(k%4,bx,146,125);shake=Math.max(shake,4)
  marks.push({k,u:bx,t:time});mix.play(k===5?'rail':'clang')
 }
 const blow={1:90,4:104,5:96,7:110,9:96,11:100,13:180,14:140,15:210}
 const duration=[0,1.5,7,5,2.6,1.6,6,1,5,5,7,4,5,3.5,2,2.2,10]
 function use(j){
  const id=slots[j]
  if(state!=='play'||warning>0||hp<=0||bh<=0||id==null||id<0||lock>time||pct(j)<1||cena.on())return
  if([2,12].includes(id)&&hp>=max){juice.pop('PV CHEIOS',225,604,ice,14);return}
  lock=time+4;energy[j]=0
  if(!id){atos.fire();return}
  atos.countUse();record.supers=(record.supers||0)+1
  if(id===3||id===7||id===15){clear();hazard.wave()}
  // Direct damage happens inside the show. Lasting powers start when it ends.
  cena.play('p'+id,titleOf(id).toUpperCase(),id-1,blow[id]||0,blow[id]?null:()=>{
   active.push({id,start:time,end:time+duration[id],next:time+.15,n:0,count:3,cool:0,absorbed:0})
   if(id===8)iceTime=Math.max(iceTime,time+5)
  })
 }
 function tick(dt){
  budget=Math.min(5,budget+6*dt);gain(dt*1.45)
  marks=marks.filter(m=>time-m.t<.55)
  for(const a of active){
   const id=a.id
   if((id===2||id===6||id===12)&&hp>0)hp=Math.min(max,hp+max*Math.max(0,Math.min(dt,a.end-time+dt))*(id===2?.05:id===6?.04:.08))
   if(id===3){laser=0;for(const p of shots)if(!p.dead&&p.w>0&&p.y>=510){p.dead=true;burst(p.x,p.y,ice,5)}}
   if(id===9)frozen=Math.max(frozen,time+.08)
   if(id===11){
    for(const p of shots)if(p.w>0&&!p.dead&&Math.hypot(p.x-225,p.y-365)<235){
     p.x+=(225-p.x)*dt*10;p.y+=(365-p.y)*dt*10
     if(Math.hypot(p.x-225,p.y-365)<70){p.dead=true;a.absorbed++}
    }
    if(time>=a.end)strike(100+Math.min(80,a.absorbed*10),6)
   }
   if(time<a.next)continue
   const n=a.n++
   switch(id){
    case 1:if(n<3)strike(30,3);a.next+=.43;break
    case 4:if(n<8)strike(13,2);a.next+=.28;break
    case 5:case 6:case 10:{
     if(n<(id===5?3:id===6?6:14)){
      shot(id===10?n%2?346:104:id===6?wing():x,id===10?536:598,0,-820,id===5?32:9,gold,true)
      Object.assign(shots.at(-1),{shell:id===5,art:id===5?12:5,size:id===5?52:29,giant:true,kind:4});mix.play('foe')
     }
     a.next+=id===6?1:id===10?.48:.39;break
    }
    case 7:armor=0;strike(110,2);a.next=Infinity;break
    case 9:if(n<6)strike(16,7);a.next+=.7;break
    case 13:if(n<9)strike(20,2);a.next+=.36;break
    case 14:if(n<4){clear();strike(35,5)}a.next+=.45;break
    case 15:if(n<3){armor=0;strike(70,3)}a.next+=.64;break
    default:a.next=Infinity
   }
  }
  active=active.filter(a=>a.end>time)
 }
 const wing=()=>x+(x>225?-61:61)
 function hud(){
  slots.forEach((id,j)=>{
   const u=j?413:37,v=577,p=pct(j),full=p>=1&&time>=lock
   if(id<0){buttons.push({x:u-33,y:v-33,w:66,h:66,fn:()=>juice.pop(record.rightSlot?'EQUIPE NA OFICINA':'ABRA NA OFICINA',315,525,gold,13)});g.save();g.globalAlpha=.56;tile(cannonArt,record.rightSlot?14:12,u,v,45);g.restore();return}
   g.save()
   if(full){g.shadowBlur=14;g.shadowColor=gold}
   icon(id,u,v,full?64+3*Math.sin(clock*8):60)
   g.restore()
   g.beginPath();g.arc(u,v,30,-Math.PI/2,Math.PI*1.5);g.strokeStyle=ink;g.lineWidth=5;g.stroke()
   g.beginPath();g.arc(u,v,30,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.strokeStyle=full?gold:ice;g.lineWidth=3;g.stroke()
   rect(u-26,v+21,52,18,full?gold:'#071324',7)
   label(full?'USAR':p>=1?Math.ceil(lock-time)+' s':Math.floor(p*100)+'%',u,v+30,12,full?ink:white)
   buttons.push({x:u-36,y:v-36,w:72,h:77,fn:()=>use(j)})
  })
  const e=currentEffect(),left=Math.max(0,dropEnd-time)
  if(e!==38){
   rect(151,709,148,48,'#091629ec',12);atos.fx(e,177,733,40)
   fitName(storeItems[e][0],244,724,90,14,white)
   label(left?Math.ceil(left)+' s':'AUTO',244,743,12,left?gold:ice)
  }
  if(bonus>time)label('TURBO '+Math.ceil(bonus-time)+' s',225,694,13,gold,4)
 }
 function ring(u,v,r,c,width=3){
  g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.arc(u,v,r,0,Math.PI*2);g.stroke()
 }
 function paint(){
  g.save()
  for(const a of active){
   const id=a.id,t=time-a.start,p=t/duration[id]
   g.save()
   if([2,6,12].includes(id)){
    const c=id===12?gold:'#63ff98'
    ring(x,660,42+4*Math.sin(t*7),c)
    for(let i=0;i<8;i++){
     const q=(t+i*.137)%1,u=x+40*Math.sin(i*4+t)
     g.globalAlpha=Math.sin(q*Math.PI);tile(pulseArt,8+Math.floor(q*4),u,680-q*90,27)
    }
    g.globalAlpha=1
    if(id===6)tile(specialVfx,1,wing(),600+4*Math.sin(t*8),53)
    if(id===12){if(t<2)ring(x,660,50,white);tile(specialVfx,7,x,562+7*Math.sin(t*7),98,71)}
   }
   if(id===3){
    for(let i=-1;i<10;i++){
     const u=i*52+t*40%52
     g.beginPath()
     for(let j=0;j<6;j++)g.lineTo(u+29*Math.sin(j*Math.PI/3),510+23*Math.cos(j*Math.PI/3))
     g.closePath();g.fillStyle='#22baff58';g.fill();g.strokeStyle=ice;g.lineWidth=2;g.stroke()
    }
    rect(0,508,450,3,white);for(let u=45;u<450;u+=90)tile(pulseArt,1+Math.floor(t*4)%2,u,509,74,61)
   }
   if(id===4){
    for(let s of [-1,1]){
     const u=225+s*(108-45*Math.sin(p*Math.PI)),v=680-p*680
     sprite(2,0,u,v+37,34,70);tile(specialVfx,0,u,v,80,80,-s*.16)
     tile(perils,2,u+(bx-u)*(t*3%1),v+(146-v)*(t*3%1),28)
    }
   }
   if(id===7||id===15){
    const q=id===7?p:(t/.64)%1
    g.globalAlpha=1-q;ring(bx,146,18+q*510,gold,11);ring(bx,146,10+q*470,white,4)
    tile(specialVfx,12+Math.min(3,Math.floor(q*4)),bx,146,165+q*160)
   }
   if(id===8)tile(strikeArt,12,225,450,62)
   if(id===8||id===9||id===13){
    for(let i=0;i<(id===13?5:15);i++){
     const q=(t*(id===13?1.65:.55)+i*.217)%1,u=20+(i*137)%410
     if(id===13)tile(specialVfx,5,u+(bx-u)*q,5+q*160,57,57)
     else if(id===9)tile(specialVfx,4,u+(bx-u)*q,35+q*138,27,42)
     else ring(u,270+q*300,4+q*6,'#b1ecff93',1.5)
    }
   }
   if(id===10)for(let u of [104,346]){ring(u,536,28,ice);tile(specialVfx,2,u,536,61,61,Math.atan2(bx-u,390))}
   if(id===11){
    tile(specialVfx,8+Math.floor(t*9)%4,225,365,135+18*Math.sin(t*7),135,t*4)
    g.translate(225,365);g.rotate(t*2)
    for(let i=0;i<7;i++){g.rotate(.898);g.strokeStyle='#cc8aff88';g.lineWidth=3;g.beginPath();g.moveTo(0,65);g.quadraticCurveTo(110,63,130,-80);g.stroke()}
   }
   if(id===16)for(let i=0;i<a.count;i++)tile(specialVfx,6,x+49*Math.cos(t*3+i*2.094),660+46*Math.sin(t*3+i*2.094),29)
   g.restore()
  }
  for(const m of marks){
   const p=(time-m.t)/.55
   g.save();g.globalAlpha=1-p
   if(m.k===3){rect(m.u-18,0,36,151,'#ff442baa');rect(m.u-5,0,10,151,white)}
   if(m.k===5)for(let w of [8,2]){
    g.beginPath();g.moveTo(x,606)
    for(let i=1;i<=18;i++)g.lineTo(x+(m.u-x)*i/18+17*Math.sin(i*9+time*58),606-25*i)
    g.lineWidth=w;g.strokeStyle=w===8?'#248bff':white;g.stroke()
   }
   tile(pulseArt,(m.k===5?0:12)+Math.min(3,Math.floor(p*4)),m.u,146,72+94*p);ring(m.u,146,20+84*p,m.k===2?gold:ice,5)
   g.restore()
  }
  g.restore()
 }
 return {wall:()=>!!live(3),select,shop,reset,gain,contact,tick,use,hud,paint,intercept,pct}
})()
