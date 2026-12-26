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
 ['Transporte','M/MT/ML',7,[8,13,11],'Os carregadores pesam o dobro. Desça um até a base.'],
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
 W:['ENVIO','Fique no centro por 3 s sem ser detectado. Use o pulso para parar os guardas.'],
 Y:['ECO','No centro, toque ECO. Vá a outra sala e toque VOLTAR ECO.'],
 K:['BANCADA','No centro, combine fio e pilha com FABRICAR.'],
 P:['AMOSTRA','Pegue no centro e leve ao tanque sem saltar.']
})
const scenes30=['alas','torres'].map(name=>{let img=new Image();img.src='assets/'+name+'.webp';imgs.push(img);return img})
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
 const max=limit(level,sector)+3
 kit30={stride:0,bend:0,max,energy:max,cells:1,spray:1+Number(stock),alarm:0,grace:0,blind:{},dash:0,ready:0,echo:null,load:false,backup:false,wire:true,done:false,nextScan:8,signal:10,relayAt:18,guide:!log.wins[runId]&&!special,art:{},undos:3}
 const k=kit30
 const ids=board.filter(id=>id>=0)
 const pool=[tower()[2],...wings[level-1].filter(i=>i!==tower()[2]).sort((a,b)=>Math.cos(a*23+runId)-Math.cos(b*23+runId))]
 const give=(id,num)=>{if(id>=0&&k.art[id]==null){k.art[id]=num;let t=pool.indexOf(num);if(t>=0)pool.splice(t,1)}}
 give(8,level+23);give(lift,47);give(terminal,3);give(documentRoom,1);give(workerRoom,8)
 cameras.forEach((id,i)=>give(id,i?13:2))
 const types={A:18,V:4,D:15,C:12,B:20,E:19,S:21,T:9,L:5,W:5,M:7,R:10,Y:23,K:17,F:13,H:11,G:14,P:17}
 for(let i=0;i<job.code.length;i++){
  const id=job.ids[(i*2+level+sector)%job.ids.length],a=types[job.code[i]]
  if(a!=null&&!Object.values(k.art).includes(a))give(id,a)
 }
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
 g.drawImage(img,a%4*w+3,Math.floor(a/4)*h+5,w-6,h-10,X,Y,240,126)
 rect(X,Y,240,126,'#02071a38')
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
 let msg=noticeOn?notice:guide?(mode==='edit'?'Arraste a sala de Nico até o espaço livre abaixo':'Lia • abra o M-23 para descer'):!runId&&!chips.length?'Entre no elevador à direita':!runId?'Ande para a direita até o cartão':op()&&k.guide?ops[op()][1]:''
 if(!noticeOn&&op()==='D'&&time<k.ready)msg='Aguarde para avançar de novo'
 if(!noticeOn&&op()==='S')msg=warm()?'Aproxime-se e pare no centro':'Radar vermelho • pare no centro'
 if(!noticeOn&&op()==='W'&&near30())msg='PIP • envio '+Math.min(100,Math.floor(job.dwell*100/3))+'%'
 if(k.load)msg='Amostra • vá ao tanque sem pular'
 if(k.echo!=null)msg='Saia da sala e toque em Voltar para retornar ao eco'
 if(mode==='edit'&&!noticeOn&&!guide)msg='Toque ou arraste uma sala até o espaço livre'
 if(!noticeOn&&!power&&!k.backup&&!toStreet()&&!op()&&terminal>=0)msg='Volte ao gerador e use RECARREGAR para alimentar o elevador'
 const pos=board.indexOf(aim),at=board.indexOf(p)
 const arrow=pos===at?'•':(pos>>2)> (at>>2)?'↑':(pos>>2)<(at>>2)?'↓':pos>at?'→':'←'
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
 modal(title,base+(sector===0?portrait(speaker)+speaker+' • '+tower()[3]+'<br>':'')+(detail||'Abra o M-23 e desça a sala iluminada até a vaga.')+'<br>'+hint()+(level>=6&&!toStreet()?'<br>Sem luz, use RECARREGAR no gerador para ligar o elevador.':'')+(sector===1?'<br>Deslize só salas vizinhas à vaga. Decifre a prova na mochila.':''),[['Jogar',resume],['Sem dicas',()=>{kit30.guide=false;resume()}],['Menu',menu]])
 preview32(level-1)
}
function progress30(d){
 const b=board.indexOf(-1),dx=(b%4-d.i%4)*240,dy=((d.i>>2)-(b>>2))*136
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
// Conjuntos de interiores compatíveis com cada atividade.
const wings=[
 [0,1,16,20,5,9,12,18,23,27,28,43],[8,10,4,11,6,17,35,29,38,14,37],
 [15,7,9,3,16,19,4,11,31,39,41],[1,12,16,5,0,9,20,27,28,43,44],
 [12,20,0,1,5,16,18,23,27,43,44],[11,8,10,17,4,6,25,35,14,37,38],
 [2,18,5,13,21,23,33,45,12,16,9],[9,16,4,7,12,13,31,34,15,3,39],
 [3,19,7,4,11,15,32,26,39,41,9],[5,18,2,13,21,30,45,12,7,10,1],
 [7,9,13,15,3,12,31,26,39,19,16],[10,8,17,11,4,6,25,29,37,38,14],
 [23,1,12,4,21,42,13,17,38,10,6],[6,10,17,11,8,14,25,35,29,38,4],
 [13,14,8,10,17,4,35,37,25,11,6],[16,15,9,7,4,3,26,31,34,41,19],
 [14,4,10,8,11,17,38,25,35,37,6],[17,11,3,19,4,15,32,26,39,9,7],
 [21,23,15,4,36,19,41,26,9,16,3],[19,0,20,12,5,18,44,28,23,21,1],
 [20,0,12,1,18,5,43,28,23,16,21],[18,21,23,5,2,13,30,33,16,12,7],
 [22,19,18,5,13,20,21,23,10,33,45]]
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
