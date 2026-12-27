// Border Shooter Duel 0.15 • stars, sector bonuses, part upgrades, settings, result screen and save repair.
let runPerks=[],upgrades={},stars={},lossRun=0,result=null
const has=i=>runPerks.includes(i)
const tier=id=>upgrades[id]||0
const meta=(()=>{
 const top=5,prices=[90,170,290,460,700]
 const gain={0:'vida',1:'ataque',2:'nos status',6:'escudo',8:'nos status',9:'nos status',10:'nos status',11:'nos status'},steps={0:5,1:5,2:8,6:8,8:10,9:10,10:10,11:10},kindOf=id=>equip.tabOf(id)??6,rise=id=>steps[kindOf(id)]/100
 // Act 2 parts are stronger, so each step of theirs costs more.
 const fee=id=>Math.round(prices[tier(id)]*(atos.newer(id)?1.7:1)/10)*10
 const starCount=()=>Object.values(stars).reduce((a,b)=>a+b,0)
 const nextChest=n=>(Math.floor(n/10)+1)*10
 let shown=0,seen=0,quit=false
 const goals=()=>({time:Math.round(boss?50+bmax/24:(elite?26:18)+bmax/17/route.fury()),combo:Math.min(12,5+Math.floor(zone/2)+(boss?3:0))})
 function finish(again=false){
  const q=goals(),won=[hp>=max*.7,time<=q.time,juice.peak()>=q.combo],n=won.filter(Boolean).length,before=starCount()
  stars[stage]=Math.max(stars[stage]||0,n);const after=starCount(),chests=Math.floor(after/10)-Math.floor(before/10)
  // On a cleared stage only stars never won before still pay.
  const full=reward(zone,boss,(stage-1)%6)*(elite?1.6:1),extra=again?Math.round(full*.25*(after-before)):Math.round(earned*.2*n),chest=chests*(120+zone*20)
  cash+=extra+chest;record.stars=(record.stars||0)+n
  result={won,q,n,extra,chest,time:Math.round(time),combo:juice.peak(),perfects:juice.perfects(),life:Math.round(hp/max*100)}
  result.loot=loot.haul();result.again=again;seen=0;if(!again){lossRun=0;if(boss)runPerks=[]}
 }
 // Every defeat on the same stage lends a little more hull, up to 40% (more in Act 2).
 const support=()=>stage===frontier?Math.min(stage>54?9:4,lossRun)*(stage>54?14:10):0
 // --- Defeat --------------------------------------------------------------------
 // Share of the victory prize that a lost duel pays. Common rivals pay from half of their life on, at every tenth.
 // Chiefs and elites pay for each life bar that falls, and once more past the middle of the last one.
 let low=1,paid=null
 const steps_=()=>boss?[[1/3,.2,'2ª fase'],[2/3,.35,'3ª fase'],[5/6,.48,'metade da 3ª fase']]:elite?[[1/2,.25,'2ª fase'],[3/4,.42,'metade da 2ª fase']]:[[.5,.15],[.6,.22],[.7,.3],[.8,.38],[.9,.46]].map(([a,b])=>[a,b,Math.round(a*100)+'%'])
 const mark=()=>{low=bmax>0?Math.min(low,Math.max(0,bh/bmax)):1},clear=()=>{low=1;paid=null}
 // Three defeats in a row on a stage pay in full. After that they shrink, so losing on purpose is never the best job.
 const tired=()=>Math.max(.4,1-Math.max(0,lossRun-3)*.2)
 function console_(){
  const again=stage<frontier,done=1-low,list=steps_(),i=list.findLastIndex(([at])=>done>=at-1e-6),k=again||i<0?0:list[i][1]*tired(),o=equip.of()
  const cr=Math.round(reward(zone,boss,(stage-1)%6)*(elite?1.6:1)*k*(1+o.cred/100)),xp=Math.round(xpReward(zone,boss,(stage-1)%6)*(elite?1.4:1)*k*(1+o.xp/100))
  cash+=cr;grantXP(xp);paid={again,done,i,cr,xp,tired:tired()<1,list,next:list[i+1]};return paid
 }
 function defeat(){
  buttons=[];rect(0,0,450,800,'#091425cb');rect(16,112,418,590,ink,22)
  const r=paid||{done:1-low,i:-1,cr:0,xp:0,list:steps_(),again:stage<frontier}
  label('DERROTA',225,150,31,red);label(title(),225,184,15,white)
  label('Dano causado em '+rivalName()+'  •  '+Math.floor(r.done*100)+'%',225,218,15,ice)
  rect(44,236,362,18,'#2b3d55',8);if(r.done>.01)rect(44,236,Math.max(12,362*r.done),18,gold,8)
  for(const [at,,name] of r.list){const u=44+362*at,on=r.done>=at-1e-6;rect(u-1.5,232,3,26,on?white:'#7d92ad');if(!boss&&!elite)label(name,u,270,12,on?white:'#8fa3bd')}
  if(boss||elite)r.list.forEach(([at,,name],i)=>label((i<=r.i?'✓ ':'')+name,boss?[86,205,340][i]:[130,310][i],272,13,i<=r.i?gold:'#8fa3bd'))
  rect(44,290,174,62,'#1a3049',12);rect(232,290,174,62,'#1a3049',12)
  label('CRÉDITOS',131,307,12,'#b4c8e0');label('+'+(r.cr+loot.haul())+' CR',131,332,22,r.cr?gold:'#8fa3bd');label('EXPERIÊNCIA',319,307,12,'#b4c8e0');label('+'+r.xp+' XP',319,332,22,r.xp?ice:'#8fa3bd')
  fitName(r.again?'Fase repetida não paga em derrota':r.tired&&r.i>=0?'Muitas derrotas seguidas: prêmio reduzido até vencer':r.next?'Próximo prêmio: '+(boss||elite?r.next[2]:'chegue a '+r.next[2]+' de dano'):'Faltou pouco! A vitória paga o prêmio inteiro',225,373,350,14,white)
  label((lastLevelUps?'SUBIU PARA LV ':'LV ')+level()+'  •  '+xpText(),225,397,14,lastLevelUps?ice:gold);xpBar(107,409,236,5)
  button('TENTAR DE NOVO',58,432,334,58,()=>route.launch(stage))
  button('OFICINA   •   '+cash+' CR',58,506,334,54,()=>arsenal('home'),ice);button('MAPA',58,576,334,52,()=>route.open(),white)
  if(meta.support())label('Apoio de emergência: +'+meta.support()+'% de vida na próxima',225,656,15,ice)
 }
 function star(u,v,r,on,k=1){
  g.save();g.translate(u,v);g.scale(k,k);g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,l=i%2?r*.46:r;g.lineTo(Math.cos(a)*l,Math.sin(a)*l)}g.closePath()
  g.fillStyle=on?gold:'#2b3d55';g.fill();g.lineWidth=2.5;g.strokeStyle=on?'#fff2b8':'#4b617d';g.lineJoin='round';g.stroke();g.restore()
 }
 function victory(){
  buttons=[];seen+=Math.min(.05,clock-shown);shown=clock
  rect(0,0,450,800,'#091425df');rect(15,66,420,662,ink,22)
  if(seen<2.2){g.save();g.globalAlpha=.9;for(let i=0;i<46;i++){const k=seen/2.2,a=i*2.4;rect(225+Math.cos(a)*(60+i*5)*Math.sqrt(k)*1.3,120+Math.sin(a)*70*k+k*k*(320+i*9),5,9,[gold,ice,red,'#b78bff'][i%4],1)}g.restore()}
  const chiefDown=wonStage%sectorSize===0
  label(chiefDown?'CHEFE ABATIDO':wonStage%sectorSize===3?'ELITE ABATIDO':'VITÓRIA',225,97,29,gold)
  const r=result
  if(r){
   const names=['Vida '+r.life+'% / 70%',r.time+' s / '+r.q.time+' s','Combo '+r.combo+' / '+r.q.combo]
   for(let i=0;i<3;i++){const t=seen-.25-i*.3,on=r.won[i]
    if(on&&t>0&&r.rang!==true&&(r.bell||0)<=i){r.bell=i+1;mix.play('star',i)}
    star(105+i*120,144,23,on&&t>0,on&&t>0&&t<.3?1.5-t/.3*.5:1);label(names[i],105+i*120,178,13,on?white:'#8fa3bd')}
  }
  label('+'+(earned+(r?r.extra+r.chest+(r.loot||0):0))+' CR   •   Saldo '+cash+' CR',225,204,16,gold)
  if(r?.chest)label('COFRE DE ESTRELAS ABERTO  •  +'+r.chest+' CR',225,224,13,ice);else label('★ '+starCount()+'  •  Cofre em '+(nextChest(starCount())-starCount())+(nextChest(starCount())-starCount()===1?' estrela':' estrelas'),225,224,13,ice)
  label((lastLevelUps?'SUBIU PARA LV ':'LV ')+level()+'  •  +'+lastXP+' XP  •  '+xpText(),225,245,14,lastLevelUps?ice:white);xpBar(107,256,236,5)
  if(!pending){label('Fase repetida  •  10% dos créditos e sem XP',225,300,16,ice);label('Estrelas inéditas pagam bônus',225,324,14,white);perkRow(225,360)
   button('JOGAR DE NOVO',62,430,326,58,()=>route.launch(wonStage),ice);button('MAPA',62,508,326,62,()=>route.open(),gold,22);button('OFICINA',62,590,326,52,()=>arsenal('won'),white);return}
  label(chiefDown?'Novo setor: '+scenes[sceneOf(wonStage/sectorSize)]+'. Comece outra montagem':'Escolha um bônus. Ele fica até o chefe cair',225,281,15,ice)
  offers().forEach(defense.card)
  button('OFICINA',42,617,176,52,()=>arsenal('won'),white);button('MENU',232,617,176,52,()=>{state='home';save()},white)
  perkRow(225,697,available()?'Conquistas para resgatar • '+available():'')
 }
 function perkRow(u,v,note=''){
  if(!runPerks.length){if(note)label(note,u,v,14);return}
  runPerks.forEach((id,i)=>tile(badges,defense.icons[id],u+(i-(runPerks.length-1)/2)*29,v-(note?8:0),28))
  if(note)label(note,u,v+18,12)
 }
 function settings(){
  rect(0,0,450,800,ink);tela.at(topShift*.9);label('AJUSTES',225,60,28,gold);tela.at(topShift*.4)
  const p=mix.prefs,slider=(name,key,y)=>{
   rect(20,y,410,104,'#1a3049',14);label(name,225,y+24,18)
   button('−',34,y+42,68,50,()=>{p[key]=Math.max(0,Math.round(p[key]*10-1)/10);mix.level();save()},white,24)
   button('+',348,y+42,68,50,()=>{p[key]=Math.min(1,Math.round(p[key]*10+1)/10);mix.level();save()},white,24)
   for(let i=0;i<10;i++)rect(116+i*22,y+56,17,24,i<Math.round(p[key]*10)?ice:'#31465f',4)}
  slider('Música','music',110);slider('Efeitos','sfx',228)
  tela.at(lowShift*.1)
  // Phones get a fifth row, for full screen.
  const five=tela.can(),row=i=>five?340+i*68:346+i*84,tall=five?62:72
  const flip=(name,on,i,fn)=>{const y=row(i);rect(20,y,410,tall,'#1a3049',14);label(name,130,y+tall/2+1,17);button(on?'LIGADO':'DESLIGADO',250,y+(tall-50)/2,166,50,()=>{fn();save()},on?gold:white,15)}
  flip('Som geral',!mute,0,()=>{mute=!mute;mix.level()});flip('Vibração',p.vibe,1,()=>{p.vibe=!p.vibe;mix.buzz(40)});flip('Tremor de tela',p.shake,2,()=>p.shake=!p.shake);flip('Cena do especial',p.scene,3,()=>p.scene=!p.scene)
  if(five)flip('Tela cheia',tela.on(),4,()=>tela.set(!tela.on()))
  tela.at(lowShift*.5);label('Vibração funciona no Android, não no iPhone.',225,690,14,ice)
  tela.at(lowShift*.9);button('MENU',66,714,318,58,()=>state='home',gold);tela.at()
 }
 // Upgrades apply to hulls, guns and shields.
 const canUpgrade=(tab,id)=>gain[tab]&&id!==51&&id>=0
 function upgradeText(tab,id){return tier(id)>=top?'NÍVEL MÁXIMO':'MELHORAR +'+steps[tab]+'% '+gain[tab]+' • '+fee(id)+' CR'}
 function upgrade(tab,id){
  if(tier(id)>=top)return 'Esta peça já está no máximo'
  const c=fee(id);if(cash<c){mix.play('deny');return 'Faltam '+(c-cash)+' CR'}
  cash-=c;upgrades[id]=tier(id)+1;record.ups=(record.ups||0)+1;save();mix.play('upgrade');mix.buzz(25);return 'Peça no nível '+upgrades[id]
 }
 function pips(id,u,v){for(let i=0;i<top;i++)rect(u+(i-2)*17-6,v-3,12,6,i<tier(id)?gold:'#3f566f',3)}
 // Accept only values this build understands. A damaged save keeps what is valid.
 function repair(o){
  if(!o||typeof o!=='object')return null
  const whole=(v,low,d)=>Number.isSafeInteger(v)&&v>=low?v:d,plain=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}
  const own=[...new Set([0,4,8,...(Array.isArray(o.owned)?o.owned:[])])].filter(i=>Number.isInteger(i)&&i>=0&&i<=190)
  const slots=[[0,ids[0]],[4,ids[1]],[8,ids[2]],[30,ids[3]],[38,ids[4]],[45,ids[5]],[46,ids[5]],[51,[51,52,53,54,55,56,57,...atos.shieldIds]]],e=Array.isArray(o.eq)?o.eq:[]
  const eq=[...slots.map(([d,list],i)=>list.includes(e[i])&&(own.includes(e[i])||e[i]===d)?e[i]:d),...[8,9,10,11].map(t=>lote.kinds[t-8].ids.includes(e[t])&&own.includes(e[t])?e[t]:-1)];if(eq[5]===eq[6])eq[6]=eq[5]===46?45:46
  const r=plain(o.record);for(const k in r)if(k!=='claims'&&!Number.isFinite(r[k]))delete r[k]
  r.claims=Array.isArray(r.claims)?r.claims.filter(Number.isInteger):[]
  const nums=(v,cap)=>Object.fromEntries(Object.entries(plain(v)).filter(([k,n])=>/^\d+$/.test(k)&&Number.isInteger(n)&&n>0).map(([k,n])=>[k,Math.min(cap,n)]))
  const list=Array.isArray(o.runPerks)?o.runPerks:Number.isInteger(o.perk)&&o.perk>=0?[o.perk]:[]
  return {...o,stage:whole(o.stage,1,1),cash:Math.max(0,Math.floor(Number.isFinite(o.cash)?o.cash:0)),owned:own,eq,rank:o.rank||0,mute:!!o.mute,build:[],record:r,
   runPerks:[...new Set(list.filter(i=>Number.isInteger(i)&&i>=0&&i<18))],upgrades:nums(o.upgrades,top),stars:nums(o.stars,3),lossRun:whole(o.lossRun,0,0),result:o.result?.q&&Array.isArray(o.result.won)?o.result:null}
 }
 function leave(){if(quit){quit=false;state='home'}else quit=true}
 return {mark,clear,consolation:console_,defeat,goals,finish,support,victory,settings,canUpgrade,upgradeText,upgrade,pips,rise,repair,perkRow,star,starCount,leave,asking:()=>quit,calm:()=>quit=false}
})()
