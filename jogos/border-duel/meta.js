// Border Shooter Duel 0.15 • stars, sector bonuses, part upgrades, settings, result screen and save repair.
let runPerks=[],upgrades={},stars={},lossRun=0,result=null
const has=i=>runPerks.includes(i)
const tier=id=>upgrades[id]||0
const meta=(()=>{
 const top=5,prices=[90,170,290,460,700]
 const gain={0:'vida',1:'ataque',6:'escudo'},steps={0:5,1:5,6:8},kindOf=id=>ids[0].includes(id)?0:ids[1].includes(id)?1:6,rise=id=>steps[kindOf(id)]/100
 // Act 2 parts are stronger, so each step of theirs costs more.
 const fee=id=>Math.round(prices[tier(id)]*(atos.newer(id)?1.7:1)/10)*10
 const starCount=()=>Object.values(stars).reduce((a,b)=>a+b,0)
 const nextChest=n=>(Math.floor(n/10)+1)*10
 let shown=0,seen=0,quit=false
 const goals=()=>({time:Math.round(boss?50+bmax/24:(elite?26:18)+bmax/17/route.fury()),combo:Math.min(12,5+Math.floor(zone/2)+(boss?3:0))})
 function finish(again=false){
  const q=goals(),won=[hp>=max*.7,time<=q.time,juice.peak()>=q.combo],n=won.filter(Boolean).length,before=starCount()
  stars[stage]=Math.max(stars[stage]||0,n);const after=starCount(),chests=Math.floor(after/10)-Math.floor(before/10)
  const extra=Math.round(earned*.2*n),chest=chests*(120+zone*20)
  cash+=extra+chest;record.stars=(record.stars||0)+n
  result={won,q,n,extra,chest,time:Math.round(time),combo:juice.peak(),perfects:juice.perfects(),life:Math.round(hp/max*100)}
  result.loot=loot.haul();result.again=again;seen=0;if(!again){lossRun=0;if(boss)runPerks=[]}
 }
 // Every defeat on the same stage lends a little more hull, up to 40% (more in Act 2).
 const support=()=>stage===frontier?Math.min(stage>54?9:4,lossRun)*(stage>54?14:10):0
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
  if(!pending){label('Fase repetida  •  35% das recompensas',225,300,16,ice);perkRow(225,360)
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
 const canUpgrade=(tab,id)=>gain[tab]&&id!==51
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
  const own=[...new Set([0,4,8,...(Array.isArray(o.owned)?o.owned:[])])].filter(i=>Number.isInteger(i)&&i>=0&&i<=114)
  const slots=[[0,ids[0]],[4,ids[1]],[8,ids[2]],[30,ids[3]],[38,ids[4]],[45,ids[5]],[46,ids[5]],[51,[51,52,53,54,55,56,57,...atos.shieldIds]]],e=Array.isArray(o.eq)?o.eq:[]
  const eq=slots.map(([d,list],i)=>list.includes(e[i])&&(own.includes(e[i])||e[i]===d)?e[i]:d);if(eq[5]===eq[6])eq[6]=eq[5]===46?45:46
  const r=plain(o.record);for(const k in r)if(k!=='claims'&&!Number.isFinite(r[k]))delete r[k]
  r.claims=Array.isArray(r.claims)?r.claims.filter(Number.isInteger):[]
  const nums=(v,cap)=>Object.fromEntries(Object.entries(plain(v)).filter(([k,n])=>/^\d+$/.test(k)&&Number.isInteger(n)&&n>0).map(([k,n])=>[k,Math.min(cap,n)]))
  const list=Array.isArray(o.runPerks)?o.runPerks:Number.isInteger(o.perk)&&o.perk>=0?[o.perk]:[]
  return {...o,stage:whole(o.stage,1,1),cash:Math.max(0,Math.floor(Number.isFinite(o.cash)?o.cash:0)),owned:own,eq,rank:o.rank||0,mute:!!o.mute,build:[],record:r,
   runPerks:[...new Set(list.filter(i=>Number.isInteger(i)&&i>=0&&i<18))],upgrades:nums(o.upgrades,top),stars:nums(o.stars,3),lossRun:whole(o.lossRun,0,0),result:o.result?.q&&Array.isArray(o.result.won)?o.result:null}
 }
 function leave(){if(quit){quit=false;state='home'}else quit=true}
 return {goals,finish,support,victory,settings,canUpgrade,upgradeText,upgrade,pips,rise,repair,perkRow,star,starCount,leave,asking:()=>quit,calm:()=>quit=false}
})()
