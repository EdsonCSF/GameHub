// Border Shooter Duel 0.10.0 • defense, rewards and combat readouts
const defense=(()=>{
 const res=[10,0,20,5,8,12,18,3,9,4,15,19,...atos.res]
 const cap=i=>Math.round(modules[i][1]*(1+meta.rise(atos.shieldId(i))*tier(atos.shieldId(i)))*vitality())
 const modules=[['Sem escudo',0,0,0],['Véu',15,12,240],['Baluarte',26,18,560],['Fortaleza',40,25,940],['Voltagem',18,9,720],['Fenrir',32,16,1250],['Glacial',52,30,1580],['Aurora',22,8,900],['Colmeia',40,14,1050],['Bastilha',60,26,1200],['Magma',48,15,1350],['Tufão',70,24,1550],['Eterno',90,34,1900]]
 const extraPerks=[
 ['Chassi reforçado','+12% de PV em cada duelo'],
 ['Motor de corrida','+15% de velocidade de movimento'],
 ['Placas extras','+5 pontos de resistência • Máx. 50%'],
 ['Carga inicial','Comece o duelo com um escudo extra'],
 ['Mira precisa','+8% de dano nos ataques'],
 ['Reação rápida','Rebote dura mais 0,25 s'],
 ['Reserva térmica','Efeitos das caixas duram mais 3 s'],
 ['Ritmo de fogo','Intervalo entre tiros 8% menor'],
 ['Contrafogo','Projéteis rebatidos causam +30%'],
 ['Blindagem ativa','Ignore os 2 primeiros pontos por golpe'],
 ['Sobrecarga','Comece com uma salva de 3 mísseis'],
 ['Rede de defesa','Destrua tiros próximos a cada 12 s']]
 const icons=[2,14,11,10,4,9,1,2,14,14,13,0,7,11,8,14,12,3]
 let mine,foeShield,role,uses,next,period,until,net
 const tier=i=>res[i]<8?0:res[i]<15?1:2
 const cls=i=>['Leve','Equilibrada','Pesada'][tier(i)]
 const resistance=()=>equip.of().res
 function install(){
  categories.push('Escudos');ids.push([51,52,53,54,55,56,57,...atos.shieldIds])
  modules.forEach(([name,h,d,c],i)=>storeItems[atos.shieldId(i)]=([name,h?'Absorve '+h+' PV • Recarga após quebrar em '+d+' s':'Sem proteção frontal adicional',c]))
  if(!owned.includes(51))owned.push(51)
  if(!ids[6].includes(eq[7])||!owned.includes(eq[7]))eq[7]=51
  perks.push(...extraPerks)
 }
 function offers(){
  // One card per family. Six wins reveal the full deck.
  const n=Math.max(0,stage-2),round=n%6,deck=Math.floor(n/6)
  const cards=[[6,1,8,9,15,17],[0,10,4,13,14,16],[2,3,5,7,11,12]]
  return cards.map((group,i)=>{let k=round+deck*i;for(let n=0;n<6&&has(group[k%6]);n++)k++;return group[k%6]})
 }
 function card(id,j){
  const c=[ice,gold,'#c7aeff'][j],y=300+j*102
  g.save();g.translate(30,y)
  let grad=g.createLinearGradient(0,0,388,90)
  grad.addColorStop(0,c+'52');grad.addColorStop(.63,'#18304a');grad.addColorStop(1,'#102039')
  poly(c,0,12,12,0,389,0,389,78,377,90,0,90)
  poly('#0d192d',2,13,13,2,387,2,387,77,376,88,2,88)
  poly(grad,2,13,13,2,387,2,387,77,376,88,2,88)
  for(let i=0;i<5;i++)poly(c+'33',315+i*13,3,323+i*13,3,315+i*13,14,307+i*13,14)
  rect(5,23,3,44,c,1);tile(badges,icons[id],51,45,76)
  label(perks[id][0],226,31,19,c)
  fitName(perks[id][1],227,60,273,14,white)
  poly(c,369,36,378,45,369,54,372,45)
  g.restore()
  buttons.push({x:30,y,w:389,h:90,fn:()=>{if(pending){if(!has(id))runPerks.push(id);pending=false;mix.play('upgrade');save();route.open(true)}}})
 }
 function unit(cap,delay){return {cap,left:cap,delay,wait:0,broken:-1,flash:-1}}
 function reset(){
  let d=modules[atos.shieldOf(eq[7])][2]
  mine=unit(cap(atos.shieldOf(eq[7])),d);if(has(9))mine.left+=heal(22)
  role=tier(enemyBody);uses=boss?3:2;period=[11,15,20][role];next=[4,6,8][role];until=0;net=12
  foeShield=unit(Math.round(bmax*[.035,.05,.075][role]),0);foeShield.left=0;foeShield.type=role+((boss||zone%2)?3:0)
  if(has(16))for(let i=-1;i<=1;i++)shot(x+i*20,610,0,-750,8,gold,true)
 }
 function absorb(s,d){
  if(!s.left||d<=0)return d
  let n=Math.min(s.left,d);s.left-=n;s.flash=time+.14
  if(!s.left){if(!mix.take('quebra-escudo'))sound(520);if(s===foeShield){record.broken++;juice.pop('ESCUDO QUEBRADO',bx,206,ice,15)}s.broken=time;s.wait=s.delay}
  return d-n
 }
 function tick(dt){
  if(mine.wait>0){mine.wait=Math.max(0,mine.wait-dt);if(!mine.wait)mine.left=mine.cap}
  if(uses&&time>=next&&tactics.defend(next)){
   uses--;next=time+period;until=time+[2,3,4][role];foeShield.left=foeShield.cap
   if(role===0){embers=acid=0;frozen=time}
   if(role===2)for(let p of shots)if(p.w<0&&!p.reflected&&Math.hypot(p.x-bx,p.y-146)<122){p.dead=true;burst(p.x,p.y,gold,6)}
   impact(1,bx,146,role===2?220:94)
  }
  if(time>=until){foeShield.left=0;foeShield.type=role+((boss||zone%2)?3:0)}
  if(has(17)&&time>=net){
   net+=12;impact(3,x,640,265)
   for(let p of shots)if(p.w>0&&Math.hypot(p.x-x,p.y-660)<180){p.dead=true;burst(p.x,p.y,ice,5)}
  }
 }
 function guard(s,u,v,other=false,size=1,k=s?.type??Math.max(0,atos.shieldOf(eq[7])-1)){
  if(!s)return
  const c=supply.palette[k],age=time-s.broken
  g.save();g.translate(u,v);g.scale(size,other?-size:size)
  if(s.left)supply.arc(k,s)
  if(age>=0&&age<.55){
   g.globalAlpha=1-age/.55
   for(let i=0;i<12;i++){let a=-2.6+i*.18,l=55+age*(55+i%4*24),X=l*Math.cos(a),Y=l*Math.sin(a)+age*age*140
    poly(c,X,Y,X+8,Y-5,X+4,Y+7)}
  }
  g.restore()
 }
 function hud(){
  if(!mine)return
  for(let [s,u,c] of [[mine,12,supply.palette[atos.shieldOf(eq[7])-1]||ice],[foeShield,216,supply.palette[foeShield.type]]]){
   if(s.left||s.wait){
    let p=s.wait?1-s.wait/s.delay:Math.min(1,s.left/(s.cap||22))
    rect(u,72,100,5,'#44536a',2);rect(u,72,100*p,5,c,2)
    label(s.wait?s.wait.toFixed(1)+' s':'◆ '+Math.ceil(s.left),u+135,75,11,c)
   }
  }
 }
 function paint(){
  guard(mine,x,660);guard(supply.layer(),x,660,false,mine.left?1.38:1);guard(foeShield,bx,146,true,boss?1.14:1)
  if(uses&&next-time<1.15)avisos.put('defesa','DEFESA',bx,213,14,gold)
 }
 function mode(n){return skill<0||enemy>=16&&n===1?-1:n%2?skill:zone>=8||n%4===0?extra:-1}
 function pause(){
  let a=rivalStats(),m=enemyBody,delay=a.delay*tactics.delay()*((boss?chief.phase()>1:bh<bmax*.45)?.81:1)
  rect(0,0,450,800,'#050c19ef');rect(16,36,418,728,ink,20)
  face(67,94,70)
  label('PAUSA   /   '+(boss?'CHEFE':elite?'ELITE':'RIVAL')+'   LV '+enemyLevel(),261,71,16,gold)
  label(rivalName()+' • '+atos.hullNames(m),261,100,21)
  label(cls(m)+'  /  '+atos.gunNames(enemyGun),261,125,15,ice)
  const cells=[['PV',Math.ceil(bh)+' / '+bmax],['Dano por tiro',a.dmg],['Intervalo',delay.toFixed(2)+' s'],['Velocidade',a.mob+'%'],['Resistência',res[m]+'%'],[modules[1+foeShield.type][0],Math.ceil(foeShield.left)+' / '+foeShield.cap]]
  cells.forEach(([n,v],i)=>{let u=28+i%3*133,y=151+Math.floor(i/3)*61;rect(u,y,127,56,'#1c324b',8);label(n,u+63,y+15,12,ice);label(v,u+63,y+37,16)})
  let y=286
  function row(name,desc,status){
   rect(28,y,394,65,'#192e46',8);label(name,126,y+18,15,gold);label(status,315,y+18,13,ice)
   fitName(desc,225,y+44,372,14,white);y+=71
  }
  let active=foeShield.left>0
  row(['Cortina rápida','Campo tático','Fortificação'][role], foeShield.cap+' PV / '+[2,3,4][role]+' s • '+['Limpa gelo, ácido e fogo','Proteção frontal','Dissipa tiros próximos'][role]+' • Restam '+uses,active?'Ativo '+(until-time).toFixed(1)+' s':uses?next<=time?'Pronta':(next-time).toFixed(1)+' s / '+period+' s':'Esgotado')
  let pats=[...new Set([1,2,3,4,5].map(mode))].filter(i=>i>=0)
  const desc=['Feixe de '+a.laserDamage+' de dano após a mira vermelha','Projéteis rebatem nas paredes','Mísseis seguem o tanque até a curva','Rajada em linha com uma brecha','Reduz a velocidade por 1,5 s','Reduz dano por 1,1 s • Rebata para romper','Tiros cruzados das laterais','Disparos em curva oscilante']
  for(let k of pats){
   let n=1;while(n<=6&&mode(bank+n)!==k)n++
   row(tricks[k],desc[k],laser>0&&k===0?'Mira '+laser.toFixed(1)+' s':'≈ '+(Math.max(0,attack)+(n-1)*delay).toFixed(1)+' s • '+(k===skill?2:zone>=8?2:4)+' salvas')
  }
  if(boss||elite)row(chief.name()[0],chief.name()[1],(boss?'Fase '+chief.phase()+' de 3 • ':'')+(chief.busy()?'Agora':'≈ '+chief.next().toFixed(1)+' s'))
  else if(enemyStyle===3&&!pats.includes(0))row('Ferrovia',desc[0],'Salva comum')
  label('Seu tanque • '+resistance()+'% resistência • '+Math.ceil(mine.left+(supply.layer()?.left||0))+' de escudo',225,590,15,ice)
  fitName(tactics.info()+' • Salva em '+Math.max(0,attack,tactics.state().hold-time).toFixed(1)+' s',225,615,390,13,ice)
  button('CONTINUAR',43,640,364,50,()=>{meta.calm();state='play'})
  button(meta.asking()?'SAIR E PERDER ESTE DUELO?':'MENU',43,700,364,46,meta.leave,white,16)
 }
 function reinforce(k){
  foeShield.type=k
  foeShield.left=Math.max(foeShield.left,Math.min(foeShield.cap,modules[k+1][1]))
  until=Math.max(until,time+4)
 }
 return {icons,cap,reinforce,install,offers,card,reset,tick,hud,paint,pause,mode,res,cls,resistance,guard,unit,modules,
 hurt:d=>{let a=supply.layer(),v=d*(1-resistance()/100);return absorb(mine,a?absorb(a,v):v)},hit:d=>absorb(foeShield,d*(1-res[enemyBody]/100)),status:()=>({mine,foeShield,uses,next})}
})()
