// Um perfil por prédio. A primeira rota ensina, a segunda revisita e a terceira combina.
const towers=[
 ['Trilhos','/A/AA',0,[2,6,4],'A cabine está isolada. Leve sua sala até a linha do cartão.'],
 ['Passagens','V/VA/AV',8,[5,9,7],'O hospital usa dutos para transportar material esterilizado.'],
 ['Arrancada','D/DA/VD',15,[6,8,7],'Toque em Avançar para atravessar a faixa de uma vez.'],
 ['Infiltração','C/CV/DC',1,[6,10,8],'Os arquivos estão sob vigilância. Use spray antes da faixa vermelha.'],
 ['Acústica','B/BC/BD',12,[6,10,8],'Os microfones do pregão ainda escutam. Engane o receptor.'],
 ['Apagão','E/EV/EC',11,[7,11,9],'Corte a força. A reserva do elevador fica no fusível.'],
 ['Varredura','S/SC/SB',2,[7,11,8],'O sensor procura movimento. Congele no pulso vermelho.'],
 ['Barreiras','T/TD/TC',9,[6,11,9],'Há emissores no piso. Salte sobre a faixa de inspeção.'],
 ['Circuitos','L/LE/LV',3,[8,13,10],'A usina parou. Alinhe cabo e tomada para fechar o circuito.'],
 ['Transmissão','W/WA/WL',5,[8,14,11],'PIP precisa de uma janela limpa para enviar as provas.'],
 ['Transporte','M/MT/ML',7,[8,13,11],'Os carregadores pesam o dobro. Leve um até a linha de cima.'],
 ['Polaridade','R/RV/RS',10,[7,12,10],'O inversor espelha a posição de Nico dentro do módulo.'],
 ['Ecos','Y/YR/YV',23,[9,14,11],'Este anexo foi apagado. Memorize uma sala e volte pelo eco.'],
 ['Síntese','K/KE/KW',6,[8,13,11],'Recupere o condutor. Combine com uma pilha na bancada.'],
 ['Contenção','F/FC/FL',13,[8,14,11],'Prenda a câmara de quarentena antes que ela escape.'],
 ['Pressão','H/HT/HF',16,[8,13,12],'As válvulas abrem em ciclos. Cruze no verde.'],
 ['Degelo','G/GD/GH',14,[8,14,12],'Aqueça os contatos. Atravesse na luz laranja.'],
 ['Destilação','P/PH/PK',17,[9,14,12],'Leve a amostra ao tanque. Saltar derrama o conteúdo.'],
 ['Escombros','DT/DM/DTH',21,[9,14,13],'Atravesse a estrutura partida antes de enfrentar o colapso.'],
 ['Contramedidas','SW/SR/SWF',19,[9,14,13],'Pare durante a varredura e proteja o envio de PIP.'],
 ['Conselho','FL/FM/FLR',20,[10,15,13],'Os trilhos mudam sozinhos. Fixe o primeiro módulo.'],
 ['Interferência','YR/YG/YRW',18,[10,15,13],'O radar de Dante recicla sinais. Use o eco contra ele.'],
 ['Convergência','EL/LRF/RWE',22,[10,16,14],'ÍRIS ligou os núcleos. Derrube a alimentação e reúna os circuitos.']
]
Object.assign(ops,{
 D:['AVANÇAR','Toque em Avançar para cruzar o centro em uma arrancada.'],
 S:['RADAR','Pare no centro por uma varredura vermelha. Mover-se ali gera suspeita.'],
 W:['ENVIO','Fique 3 s no centro sem ser visto.'],
 Y:['ECO','No centro, toque ECO. Vá a outra sala e toque VOLTAR ECO.'],
 K:['BANCADA','No centro, combine fio e pilha com FABRICAR.'],
 P:['AMOSTRA','Pegue no centro e leve ao tanque sem saltar.']
})
const scenes30=['alas','torres','novas1','novas2'].map(name=>{let img=new Image();img.src='assets/'+name+'.webp';imgs.push(img);return img})
// Cada prédio usa salas do seu tipo. O número é a posição da arte (0–23 em alas, 24–47 em torres).
// L saguão · T energia · D arquivo · W resgate. A lista começa pelo que mais identifica o prédio.
const predios52=[null,
 {tipo:'estacao',L:84,T:3,D:83,W:85,s:[16,86,85,89,59,23,9,56,83,1,81]},
 {tipo:'medico',L:48,T:11,D:58,W:50,s:[50,53,51,52,35,17,6,10,56,69,20]},
 {tipo:'industria',L:62,T:61,D:60,W:63,s:[15,61,60,65,11,7,9,19,4,62,87]},
 {tipo:'publico',L:83,T:4,D:79,W:78,s:[78,79,1,12,81,82,58,9,20,0,56]},
 {tipo:'publico',L:59,T:57,D:12,W:55,s:[54,12,55,83,20,43,56,82,0,2,58]},
 {tipo:'medico',L:48,T:11,D:51,W:8,s:[8,49,52,23,6,51,53,17,56,14,58]},
 {tipo:'militar',L:72,T:3,D:76,W:75,s:[76,2,18,75,74,21,73,88,45,60,12]},
 {tipo:'estacao',L:31,T:4,D:88,W:87,s:[87,88,89,59,9,16,86,2,75,58,12]},
 {tipo:'industria',L:60,T:19,D:57,W:62,s:[3,61,19,11,62,63,4,41,26,65,56]},
 {tipo:'corporativo',L:54,T:4,D:5,W:56,s:[57,5,2,56,58,55,18,13,20,59,71]},
 {tipo:'militar',L:73,T:3,D:72,W:74,s:[77,72,87,74,9,12,63,75,7,13,88]},
 {tipo:'medico',L:48,T:57,D:52,W:50,s:[53,68,52,10,71,51,17,49,66,6,43]},
 {tipo:'abandonado',L:90,T:3,D:94,W:93,s:[95,93,94,91,42,92,1,14,16,10,20]},
 {tipo:'lab',L:66,T:11,D:68,W:71,s:[70,68,10,17,71,6,69,11,67,14,13]},
 {tipo:'lab',L:38,T:19,D:68,W:67,s:[66,67,14,71,50,75,69,70,13,25,17]},
 {tipo:'industria',L:9,T:61,D:60,W:62,s:[64,63,65,7,62,60,15,4,87,31,56]},
 {tipo:'lab',L:40,T:19,D:5,W:71,s:[69,67,14,11,66,68,10,71,4,70,33]},
 {tipo:'industria',L:41,T:3,D:60,W:62,s:[61,11,17,60,62,19,26,9,63,65,87]},
 {tipo:'abandonado',L:42,T:3,D:94,W:93,s:[92,91,90,36,95,94,93,21,9,16,78]},
 {tipo:'corporativo',L:43,T:4,D:58,W:55,s:[55,54,20,0,56,23,28,59,82,58,57]},
 {tipo:'publico',L:0,T:4,D:83,W:82,s:[80,82,81,83,20,78,12,43,55,59,79]},
 {tipo:'militar',L:73,T:32,D:76,W:74,s:[76,18,21,30,72,77,2,57,74,75,33]},
 {tipo:'corporativo',L:71,T:19,D:33,W:14,s:[22,33,57,14,66,13,5,45,54,70,2]}]
// parede, tijolo, laje, brilho da laje, portaria
const muro52={
 estacao:['#33263c','#5c4356','#8a6a4c','#d9b06a',4],medico:['#7f97b8','#a9c0da','#c6d8ea','#f2fbff',3],industria:['#33242a','#5a3a32','#74493a','#c07a4a',1],
 publico:['#37343f','#625866','#8f8069','#dcc89a',5],militar:['#232c26','#3f4d3a','#5b6a48','#9fb377',6],corporativo:['#142a44','#1f4a70','#2f7ba6','#8fe3ff',2],
 lab:['#1a3036','#2c5557','#3f8783','#8ff0e0',7],abandonado:['#1f2024','#34382f','#454c3b','#6f7a5c',8]}
// Sala onde o elevador chega. Se a arte principal já é o saguão, usa a segunda do prédio.
const chegada52=n=>predios52[n].L===23+n?predios52[n].s[0]:23+n
const wings=predios52.slice(1).map((d,i)=>[24+i,...d.s.filter(a=>a!==24+i)])
// Luz e cor do ambiente: hospital claro, prédio abandonado apagado.
const clima52={medico:'saturate(.5) brightness(1.5) contrast(.92)',abandonado:'saturate(.55) brightness(.72)'}
const salas52={}
function sala52(num,n){
 const f=clima52[predios52[n]?.tipo];if(!f||num>47||num===47||num===29||num===36||num===42)return null
 const id=f+num;if(salas52[id]!==undefined)return salas52[id]
 const im=scenes30[Math.floor(num/24)];if(!im.naturalWidth)return null
 const k=document.createElement('canvas');k.width=480;k.height=252;const q=k.getContext('2d')
 if(q.filter===undefined)return salas52[id]=null
 const w=im.width/4,h=im.height/6,a=num%24;q.filter=f;q.drawImage(im,a%4*w+3,Math.floor(a/4)*h+5,w-6,h-10,0,0,480,252);return salas52[id]=k
}
const artStyle=i=>'url(assets/torres.webp) '+(i%4*100/3)+'% '+(Math.floor(i/4)*20)+'% / 400% 600%'
const tower=()=>towers[level-1]
const say=(s,d=2500)=>{notice=s;until=performance.now()+d}
let kit30,quiet=matchMedia('(prefers-reduced-motion:reduce)').matches,haptic=false
try{[quiet,haptic]=JSON.parse(localStorage.p23fx||JSON.stringify([quiet,false]))}catch{}
function feedback(ms){if(haptic)navigator.vibrate?.(ms)}
function launchTower(){
 // O desafio de alinhar ou baixar módulos precisa começar fora da solução.
 if(op()==='L'||op()==='M'){
  const needsMove=()=>op()==='L'?adjacent(target(),outlet()):board.indexOf(target())<4
  for(let i=0;i<job.ids.length&&needsMove();i++)job.ids.push(job.ids.shift())
 }
 const stock=annexId(level)&&log.extra['S'+annexId(level)]!=null
 const max=metaParte55()+3
 kit30={stride:0,bend:0,max,energy:max,cells:1,spray:1+Number(stock),alarm:0,grace:0,blind:{},dash:0,ready:0,echo:null,load:false,backup:false,wire:true,done:false,nextScan:8,signal:10,relayAt:18,guide:!log.wins[runId]&&!special,art:{},undos:3}
 const k=kit30
 const ids=board.filter(id=>id>=0)
 const d52=predios52[level],pool=wings[level-1].slice(0,4).concat(wings[level-1].slice(4).sort((a,b)=>Math.cos(a*23+runId)-Math.cos(b*23+runId)))
 // fases altas têm até 19 salas: completa com prédios do mesmo tipo e depois com o resto
 for(const l of [...predios52.slice(1).filter(d=>d.tipo===d52.tipo).map(d=>d.s),[...Array(23).keys(),23]])for(const a of l)if(!pool.includes(a)&&a!==22)pool.push(a)
 if(parte55===2)for(const a of carga55.arte){const i=pool.indexOf(a);if(i>=0)pool.splice(i,1)}
 const give=(id,num)=>{if(id>=0&&k.art[id]==null){k.art[id]=num;let t=pool.indexOf(num);if(t>=0)pool.splice(t,1)}}
 const livre=(...l)=>l.find(a=>!Object.values(k.art).includes(a)&&!(parte55===2&&carga55.arte.includes(a)))??pool[0]
 give(8,parte55===2?chegaB55():sector||special?chegada52(level):d52.L);give(lift,47)
 if(terminal>=0)give(terminal,livre(d52.T,3,4));if(documentRoom>=0)give(documentRoom,livre(d52.D,1,5));if(workerRoom>=0)give(workerRoom,livre(d52.W,...pool))
 if(cameras.length)give(cameras[0],livre(2,...pool))
 for(const id of ids)if(k.art[id]==null)give(id,pool[0])
 if(duel)k.art[marks[0]??8]=({7:2,11:7,15:13,19:15,22:18,23:22})[duel]
 k.heavy=level>=11?job.ids.at(-1):-1
 if(job.code.includes('M'))k.heavy=job.ids[(job.code.indexOf('M')*2+level+sector)%job.ids.length]
 k.station=level>=4?job.ids.find(id=>!cameras.includes(id)&&!chips.includes(id)&&id!==documentRoom&&id!==workerRoom)??8:-1
 k.supply=ids.find(id=>id!==8&&id!==lift&&id!==terminal&&id!==k.station&&!guards.includes(id)&&!chips.includes(id))
}
function background30(id,X,Y){
 const n=kit30.art[id],a=n%24,img=scenes30[Math.floor(n/24)]
 const w=img.width/4,h=img.height/6
 const claro=sala52(n,level);if(claro)g.drawImage(claro,X,Y,240,126);else g.drawImage(img,a%4*w+3,Math.floor(a/4)*h+5,w-6,h-10,X,Y,240,126)
 rect(X,Y,240,126,claro&&predios52[level].tipo==='medico'?'#02071a14':'#02071a38')
 if(!power&&mode==='play'){
  if(id===p){
   const shade=g.createRadialGradient(X+x,Y+95,15,X+x,Y+95,180)
   shade.addColorStop(0,'#ffdc7322');shade.addColorStop(1,'#010619da');rect(X,Y,240,126,shade)
  }else rect(X,Y,240,126,'#010619a0')
 }
 life32(g,n,X,Y,time,power)
 water31(n,X,Y,time)
}
function cost30(id){return id===kit30.heavy?2:1}
function spend30(amount){
 if(time<kit30.jam){say('Sinal bloqueado por Dante');return false}
 if(kit30.energy<amount){say('Sem carga • use PILHA ou recorra à manivela');return false}
 kit30.energy-=amount;return true
}
function item30(i,aimed=null){
 if(slide||arrival>0||hidden())return
 const k=kit30
 if(i===0){
  const id=aimed??cameras.filter(a=>a===p||adjacent(a,p)).sort((a,b)=>Number(b===p)-Number(a===p))[0]
  if(!cameras.includes(id)||id!==p&&!adjacent(id,p)||!k.spray||id==null||!power||time<k.blind[id])return say('Spray • aproxime-se de uma câmera ativa')
  k.blind[id]=time+10;k.spray--;say('Lente coberta • 10 s')
 }else if(i===1){
  if(k.energy===k.max)return say('Carga completa')
  if(k.cells){k.cells--;k.energy=Math.min(k.max,k.energy+5)}
  else{moves+=3;k.energy=Math.min(k.max,k.energy+3);say('Manivela • +3 cargas por 3 movimentos')}
 }else if(i===2){
  if(!job.stock)return say('Sem fumaça')
  job.stock--;smoke=time+5;inv=5
 }else{
  if(!emp)return say('Sem carga de pulso')
  emp--;frozen=Math.max(frozen,time+5);exposure=0
 }
 undo=null;beep(710,.15);feedback(18)
}
const near30=()=>p===target()&&Math.abs(x-120)<34&&!hidden()
function special30(){
 if(mode!=='play'||slide||hidden()||arrival>0||kit30.tray)return
 const k=kit30
 if(op()==='Y'){
  if(near30()&&k.echo==null){k.echo=p;say('Eco salvo • saia desta sala');return}
  if(k.echo!=null&&p!==k.echo){p=k.echo;x=120;inv=1;k.echo=null;completeOp();return}
 }
 if(op()==='K'&&near30()){
  if(!k.cells){k.cells=1;say("Pilha auxiliar retirada • toque novamente");return}
  k.cells--;k.backup=true;k.spray=Math.min(3,k.spray+1);k.wire=false;completeOp();say('Fio + pilha • reserva e spray criados');return
 }
 if(p===kit30.station&&power&&cameras.length){k.useUntil=time+.65;cameras=[];undo=null;beep(440);say('Rede de câmeras desligada');return}
 if(p===terminal&&!power){k.useUntil=time+.65;k.energy=k.max;k.backup=true;undo=null;say('Gerador • recarga e reserva');return}
 dash33()
}
function dash33(){
 const k=kit30
 if(time>=k.ready){k.dash=time+.32;k.ready=time+1.4;crouch=false;noise(p,x,2);beep(290)}
}
function tick30(dt){
 const k=kit30,near=near30()
 if(!special&&level===19&&k.last!==p){
  if(k.last!=null&&k.last!==lift)k.crack={id:k.last,end:time+3}
  k.last=p
 }
 if(k.crack?.id===p&&time<k.crack.end&&!j)exposure+=dt*4
 if(!special&&level===20&&time>=k.nextScan){
  k.nextScan=time+9;k.sweep=time+2;say('Dante • abaixe durante a varredura',2000)
 }
 if(time<k.sweep&&!hidden()&&!crouch&&time>=frozen)exposure+=dt*3
 if(!special&&level===22&&time>=k.signal){
  k.signal=time+12;k.jam=time+3;say('Interferência • use o eco ou espere 3 s')
 }
 if(!special&&level===23&&time>=k.relayAt){
  k.relayAt=time+18;if(!power&&!toStreet()&&!k.backup){power=true;say('ÍRIS • energia restaurada')}
 }

 if(p===k.supply&&Math.abs(x-52)<28&&!hidden()){
  k.supply=-1;k.cells=Math.min(3,k.cells+1);k.spray=Math.min(3,k.spray+1);undo=null;say(cameras.length?'Pilha e spray coletados':'Pilha coletada');beep(850)
 }
 if(op()==='S'&&near&&!warm()&&(keys.l||keys.r))exposure+=dt*4
 if(op()==='W'&&exposure>.05)job.dwell=0
 if(op()==='P'){
  if(j&&k.load){k.load=false;say('Amostra derramada • volte à origem')}
  if(near&&!j)k.load=true
  if(k.load&&p===outlet()&&Math.abs(x-120)<35){k.load=false;completeOp()}
 }else if(op()==='D'&&near&&time<k.dash||op()==='S'&&!warm()&&job.dwell>.45||op()==='W'&&job.dwell>=3)completeOp()
}
function panel30(){
 const k=kit30
 const aim=op()==='P'&&k.load?outlet():op()?target():marks[phase]??(relay>=0&&remaining()?relay:targetRoom())
 const guide=k.guide&&!moves&&!runId&&!special
 const actionLabel=op()==='Y'&&(near30()&&k.echo==null||k.echo!=null&&p!==k.echo)?(k.echo!=null?'Voltar':'Salvar eco'):op()==='K'&&near30()?'FABRICAR':p===k.station&&power&&cameras.length?'Desligar':p===terminal&&!power?'Recarregar':time<k.ready?Math.ceil(k.ready-time)+' s':'Avançar'
 const focus=mode==='edit'?'Energia '+k.energy+'/'+k.max:k.alarm>time?'Alerta '+Math.ceil(k.alarm-time)+' s':''
 controls33(k,actionLabel)
 const noticeOn=performance.now()<until
 let msg=noticeOn?notice:guide?(mode==='edit'?'Arraste a sala de Nico até o espaço livre acima':'Lia • abra o M-23 para subir'):!runId&&!chips.length?'Entre no elevador à direita':!runId?'Ande para a direita até o cartão':op()&&k.guide?ops[op()][1]:''
 if(!noticeOn&&op()==='D'&&time<k.ready)msg='Aguarde para avançar de novo'
 if(!noticeOn&&op()==='S')msg=warm()?'Aproxime-se e pare no centro':'Radar vermelho • pare no centro'
 if(!noticeOn&&op()==='W'&&near30())msg='PIP • envio '+Math.min(100,Math.floor(job.dwell*100/3))+'%'
 if(k.load)msg='Amostra • vá ao tanque sem pular'
 if(k.echo!=null)msg='Saia da sala e toque em Voltar para retornar ao eco'
 if(mode==='edit'&&!noticeOn&&!guide)msg='Toque ou arraste uma sala até o espaço livre'
 if(!noticeOn&&!power&&!k.backup&&!toStreet()&&!op()&&terminal>=0)msg='Volte ao gerador e use RECARREGAR para alimentar o elevador'
 const pos=board.indexOf(aim),at=board.indexOf(p)
 const arrow=pos===at?'•':(pos>>2)<(at>>2)?'↑':(pos>>2)>(at>>2)?'↓':pos>at?'→':'←'
 if(!noticeOn&&mode==='edit'&&swap===-1&&!guide&&danger33()&&emp)msg='Mova salas para o espaço livre. Pulso paralisa guardas e sensores.'
 if(!noticeOn&&mode==='play'&&p===k.station&&power&&cameras.length)msg='Toque em Desligar para cortar as câmeras'
 if(!noticeOn&&mode==='play'&&p===terminal&&power)msg='Vá ao painel central para cortar a energia'
 if(!noticeOn&&mode==='play'&&op()==='D'&&time>=k.ready)msg='Avançar faz Nico disparar para a frente. Cruze o centro assim.'
 const text=k.tray?(items33().includes(0)?'Toque para usar. Arraste o spray até a câmera.':'Toque em um item para usar.'):slide?'M-23   /   '+(slide.t<.15?'Destravando':slide.t<.78?'Deslocando módulo':'Travando módulo'):(guide?'':arrow+' ')+(msg||tower()[0]+'  ·  '+(goal()||hint()))
 rect(0,427,960,28,'#020923ee')
 txt(text,10,441,Math.min(16,1080/text.length),noticeOn?gold:cyan,'left')
 txt(k.tray?'':focus,949,441,15,k.alarm>time?'#ff7c70':gold,'right')
 if(itemDrag){
  const {X,Y,i}=itemDrag
  rect(X-39,Y-18,78,36,'#072240dd',cyan);txt(['Spray','Pilha','Fumaça','Pulso','','Gancho','PIP'][i],X,Y,15,cyan)
 }
 
}
function labels30(id,X,Y){
 const k=kit30
 if(op()==='K'&&id===target()&&k.wire)txt('FIO + PILHA',X+120,Y+42,14,gold)
 if(id===k.supply)item40('pilha',X+52,Y+88,gold)
 if(id===k.station&&power&&cameras.length){central40(X,Y);tag33(X+52,Y+58,'cam','Câmeras')}
 if(k.crack?.id===id&&time<k.crack.end)rect(X,Y+119,240,6,'#f88536')
 if(time<k.sweep)rect(X,Y+60,240,4,'#ff3969')
 if(id===k.heavy&&mode==='edit')txt('×2',X+209,Y+49,19,gold)
 if(time<k.blind[id])txt(Math.ceil(k.blind[id]-time)+'s',X+145,Y+42,16,cyan)
 if(op()==='P'&&id===outlet())tag33(X+120,Y+16,'spray','Tanque',gold)
 if(op()==='S'&&id===target())rect(X+90,Y+117,60,6,warm()?cyan:'#ff384b')
 if(id===target()&&op()==='W')rect(X+42,Y+33,156*Math.min(1,job.dwell/3),6,cyan)
 if(k.guide&&(op()?id===target():!runId&&!moves?id===8:id===targetRoom())){
  g.save();g.globalAlpha=quiet?1:.68+.3*Math.cos(performance.now()/230);rect(X+3,Y+3,234,121,'#0000',gold);g.restore()
 }
 if(guards.includes(id)){
  const a=patrol[id],end=Math.max(0,Math.min(240,a.x+a.dir*(crouch?45:level>=9?158:114)))
  g.fillStyle='#ff97303d';g.beginPath();g.moveTo(X+a.x,Y+70);g.lineTo(X+end,Y+52);g.lineTo(X+end,Y+122);g.fill()
  rect(X+a.x-18,Y+40,36*a.heat,4,'#ff673a')
 }
}
function lesson30(){
 const title=here()+' • '+tower()[0]
 const speaker=level===13?'Helena':level===22?'Dante':level%2?'Lia':'PIP'
 const base='<div class="vista" style="background:'+artStyle(level-1)+'"></div>'
 const detail=job.code.split('').map(s=>'<b>'+ops[s][0]+'</b> · '+ops[s][1]).join('<br>')
 modal(title,base+(sector===0?portrait(speaker)+speaker+' • '+tower()[3]+'<br>':'')+(detail||'Abra o M-23 e leve a sala iluminada até a vaga.')+'<br>'+hint()+(level>=6&&!toStreet()?'<br>Sem luz, use RECARREGAR no gerador para ligar o elevador.':'')+(sector===1?'<br>Deslize só salas vizinhas à vaga. Decifre a prova na mochila.':''),[['Jogar',resume],['Sem dicas',()=>{kit30.guide=false;resume()}],['Menu',menu]])
 preview32(level-1)
}
function progress30(d){
 const b=board.indexOf(-1),dx=(b%4-d.i%4)*240,dy=((b>>2)-(d.i>>2))*136
 return Math.max(0,Math.min(1,((d.x-d.x0)*dx+(d.y-d.y0)*dy)/(dx*dx+dy*dy||1)))
}
function saveFX(){try{localStorage.p23fx=JSON.stringify([quiet,haptic])}catch{}}
function manual30(ret,page=0){
 const tabs=['Controles','Itens','Salas','Chaves']
 const rows=[
 [['room','M-23','Pausa o jogo. Mova uma sala para o espaço livre.'],['run','Avançar','Arrancada curta na direção de Nico.'],['duck','Agachar','Passe por baixo de drones e lasers. Câmeras ainda veem Nico.'],['bait','Isca','Atrai o guarda para o lado em que Nico está olhando.']],
 [['emp','Pulso','Congela todos os guardas, câmeras, drones e lasers do andar por 5 s. Use para passar por eles. Pelo M-23, dura '+(6+2*rank('pulse'))+' s.'],['spray','Spray','Arraste até uma câmera próxima para cegá-la por 10 s.'],['fog','Fumaça','Esconde Nico por 5 s. Evite encostar nos guardas.'],['cell','Pilha','Recupera 5 de energia. Sem pilha, troque 3 movimentos por 3 de energia.']],
 [['cam','Câmeras','Entre na sala e toque em Desligar.'],['bolt','Energia','Passe no painel. Volte e toque em Recarregar para o elevador.'],['radar','Radar','Fique parado no centro durante o pulso vermelho.'],['lift','Elevador','Os números mostram cartões usados e exigidos.']],
 [['chave47','Chaves','Aparecem ao acaso em quatro cores. Ficam na mochila até você usar.'],['escada47','Escadas','A seta mostra se a porta sobe ou desce. Precisa haver uma sala na direção dela.'],['bau47','Baús','Rendem estrelas para a loja e uma pilha.'],['dica47','Dica','Se a escada estiver apagada, mova os blocos até ligar as duas salas.']]
 ]
 modal('Como jogar',list33(rows[page]),tabs.map((s,i)=>[s,i===page?null:()=>manual30(ret,i)]).concat([['Voltar',ret]]))
}
const holes30=['059','459','164','561','904','165','256','941','610','592','459','174','562','951','460','265','627','154','652','256','156','465','169']
function extraSwap(){
 if(charge)return specialMove(-1)
 charge=1;moves+=4;undo=null;swap=-2;say('Troca de emergência • +4 movimentos')
}
function atlas30(i=0){
 const t=towers[i]
 modal(site(i+1)+' • '+t[0],'<div class="vista" style="background:'+artStyle(i)+'"></div>'+t[4]+'<br>'+Array.from(new Set(t[1].replaceAll('/',''))).map(s=>ops[s].join(' • ')).join('<br>'),[['Anterior',i?()=>atlas30(i-1):null],['Voltar',extras],['Próximo',i<22?()=>atlas30(i+1):null]])
 preview32(i)
}
