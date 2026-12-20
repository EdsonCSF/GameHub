// Cada letra representa uma operação, na ordem de execução.
const hiddenPlans=['VA','CC','EV','BC','LL','RF','VRV','FM','HGL','MFR']
const ops={
 A:['ANTENA','Fique parado no centro por 1 s'],
 V:['DUTO','Agache no centro para viajar à saída do duto'],
 C:['ESCUTA','Atravesse o centro agachado'],
 B:['SOM','Use uma isca nesta sala ou espere 3 s no centro'],
 E:['FUSÍVEL','Corte a energia no painel e alcance o fusível'],
 T:['FEIXE','Pule sobre o emissor no centro'],
 L:['CABO','Junte CABO e TOMADA lado a lado na mesma linha'],
 M:['CARGA','Leve a sala CARGA para a linha de baixo'],
 R:['GIRO','Entre na sala GIRO e inverta a polaridade no M-23 → Ações'],
 F:['TRAVA','Na sala TRAVA, use Fixar no M-23 → Ações'],
 H:['VAPOR','Cruze o centro na luz verde ou use EMP'],
 G:['GELO','Passe pelo centro durante o aquecimento laranja']
}
let job,lockId=-1,reverseId=-1,memory,autoAt,smoke,helper,trail,zoneTime
const team=['Eletricista','Engenheira','Programador','Mecânica','Vigia']
const trained=i=>Object.keys(log.people).some(n=>(+n-1)%5===i)
function setupDistrict(){
 lockId=reverseId=-1;memory=null;smoke=helper=zoneTime=0;autoAt=12;trail=[]
 let code=annex()?hiddenPlans[special.n-1]:duel?({7:'C',11:'',15:'F',19:'H',22:'',23:'L'}[duel]):tower()[1].split('/')[sector]
 if(special?.type==='custom')code=special.code
 const ids=board.filter(i=>i>=0&&i!==lift&&i!==8&&!guards.includes(i)&&i!==terminal)
 job={dog:40,scent:120,collapse:9,code,ids,index:0,dwell:0,stock:1+rank('fog'),rope:1+rank('hook'),battery:1+rank('pip2')}
 if(annex())marks=[]
 if(level>=3)bait+=rank('sound')
 charge+=rank("buffer");emp+=rank('cell')
 if(trained(1))charge++
 if(trained(3))job.battery++
 if(trained(2))frozen=3
 if(duel===23)job.dark=true
}
const op=()=>job.code[job.index]
const target=()=>job.ids[(job.index*2+level+sector)%job.ids.length]
const outlet=()=>job.ids[(job.index*2+level+sector+1)%job.ids.length]
const warm=()=>time%5>2.5
function objective(){
 if(op()&&'DSWYKP'.includes(op()))return ops[op()][0]+' · '+(job.index+1)+'/'+job.code.length
 if(job.program)return 'Automático · '+Math.ceil(job.program.when-time)+' s';if(!op())return ''
 return ops[op()][0]+' · '+(job.index+1)+'/'+job.code.length+' · '+['Chegue e pare','Use o duto','Agache','Isca ou espere','Corte a força','Pule','Una à tomada','Desça a carga','M-23 › Ações','M-23 › Ações',warm()?'Passe agora':'Espere',warm()?'Passe agora':'Espere'][Object.keys(ops).indexOf(op())]
}
function completeOp(){
 if(!op())return
 if(op()==='E')kit30.backup=true
 kit30.energy=Math.min(kit30.max,kit30.energy+1);feedback(24);say('PIP • '+ops[op()][0]+' concluído  +1 ⚡',1350)
 job.index++;job.dwell=0;lockId=-1;undo=null;memory=null;beep(970,.2)
 if(!op())job.dark=false
}
function adjacent(a,b){
 let i=board.indexOf(a),k=board.indexOf(b)
 return i>>2===k>>2&&Math.abs(i-k)===1
}
function districtTick(dt){ threatTick(dt)
 if(job.program&&time>=job.program.when){let i=board.indexOf(job.program.id);job.program=null;if(allowed(i)){shift(i);return}}
 const a=target(),b=outlet(),near=!hidden()&&p===a&&Math.abs(x-120)<34
 job.dwell=near&&!keys.l&&!keys.r?job.dwell+dt:0
 const prevIndex=job.index;tick30(dt);if(job.index!==prevIndex)return;let k=op()
 if(k==='V'&&near&&crouch){p=b;x=120;inv=1;completeOp()}
 else if(({A:job.dwell>=1,C:near&&crouch,B:job.dwell>=3,E:near&&!power,T:near&&j>20,L:adjacent(a,b),M:board.indexOf(a)<4,R:reverseId===a,F:lockId===a,H:near&&(warm()||time<frozen),G:near&&warm()})[k])completeOp()
 if(near&&k==='H'&&!warm()&&time>=frozen&&!j)exposure=Math.min(1,exposure+dt*3)
 if((duel===15||duel===23||level===21)&&time>=autoAt){
  const hole=board.indexOf(-1),i=board.findIndex((id,i)=>id!==p&&id!==lockId&&allowed(i,hole))
  if(i>=0){board[hole]=board[i];board[i]=-1;undo=null;beep(124)}
  autoAt=time+12
 }
 if(duel===19||level===18){
  if(p===job.ids[0]&&time>=frozen&&!j&&Math.abs(x-55)<24)exposure=Math.min(1,exposure+dt*3)
 }
 // Patrolling units can cross an open doorway, keeping their own state.
 if(level>=5&&time>=zoneTime&&time>=frozen){
  zoneTime=time+1
  for(const id of [...guards]){
   let a=patrol[id],i=board.indexOf(id),dir=a.x>197?1:a.x<43?-1:0,dest=board[i+dir]
   if(!dir||dest==null||dest<0||dest===lift||guards.includes(dest)||!adjacent(id,dest)||id===p&&!hidden())continue
   if(dest!==p&&!(a.listen>time)&&level<12)continue
   guards[guards.indexOf(id)]=dest;delete patrol[id];patrol[dest]=a;a.dir=dir;a.x=dir>0?24:216
  }
 }
}
function districtArt(id,X,Y){ threatArt(id,X,Y)
 const a=target(),k=op()
 if(job.dark&&id!==p&&mode==='play')rect(X,Y,240,125,'#09042c88')
 if(id===lockId)rect(X+3,Y+2,234,122,'#0000',gold)
 if(id===reverseId)txt('↻',X+215,Y+30,25,cyan)
 if(k&&(id===a||id===outlet()&&'LV'.includes(k))){
  let color=k==='H'&&!warm()?'#ff5348':k==='G'?(warm()?gold:'#7ebaff'):'#7bffbb'
  rect(X+48,Y+4,144,23,'#03171b',color)
  txt(id!==a?k==='L'?'TOMADA':'SAÍDA DUTO':ops[k][0],X+120,Y+16,16,color)
  rect(X+88,Y+119,64,5,color)
  if(id===a&&'HG'.includes(k))for(let i=0;i<12;i++)rect(X+92+i*5,Y+116-(time*37+i*23)%72,4,7,color+'95')
 }
 if((duel===19||level===18)&&id===job.ids[0])for(let i=0;i<10;i++){let h=16+13*Math.sin(i+time*13);rect(X+34+i*4,Y+125-h,5,h,i%2?gold:'#ff4625')}
 if(id===p&&time<smoke)for(let i=0;i<16;i++){g.fillStyle='#cbe8ff48';g.beginPath();g.arc(X+x+35*Math.sin(i*7+time),Y+92-(time*30+i*5)%63,19,0,7);g.fill()}
 if(duel===11&&id===marks[0]){let d=X+120+65*Math.sin(time*2);rect(d-27,Y+75,54,44,'#243354',cyan);rect(d-17,Y+85,34,6,'red');rect(d-30,Y+119,60,6,'#000')}
 if(duel===22&&id===marks[0])char(4,X+180,Y+125,-1,{walk:0})
 if(duel===23&&marks.includes(id)){g.strokeStyle=cyan;g.beginPath();g.arc(X+175,Y+64,15+4*Math.sin(time*4),0,7);g.stroke();rect(X+169,Y+61,12,7,gold)}
 if(trained(4)&&guards.includes(id))txt('⚠',X+213,Y+23,18,gold)
 if(trained(0)&&terminal===id&&power)txt('⚡',X+60,Y+79,25,gold)
}
function actions(message=''){
 if(slide)return
 const run=fn=>()=>{undo=null;swap=-1;fn();resume()}
 const hereIndex=board.indexOf(p)
 const dest=board[hereIndex+(hereIndex>=4?-4:4)]
 const list=[
 ['Voltar',()=>show('edit')],
 ['Fixar / soltar',p===lift?null:run(()=>lockId=lockId===p?-1:p)],
 ['Inverter polaridade',run(()=>{reverseId=reverseId===p?-1:p;face*=-1;x=240-x})],
 ['Fumaça • 5 s × '+job.stock,job.stock?run(()=>{job.stock--;smoke=time+5;inv=5}):null],
 ['Gancho vertical × '+job.rope,job.rope&&dest>=0?run(()=>{job.rope--;p=dest;inv=1;moves++}):null],
 ['Programar • 3 s',programMove],['Memorizar',()=>{memory=[...board];show('edit')}],
 ['Restaurar',memory?run(()=>{board=memory;memory=null;moves++}):null],
 ['PIP • painel remoto',log.tools.pip&&power&&terminal>=0&&job.battery?run(()=>{power=false;job.battery--}):null],
 ['Ajuda '+Math.min(3,helper+1),()=>assist()]
 ]
 modal('M-23 • '+here(),message||(op()?ops[op()][1]:'Objetivo atual · '+(goal()||hint()))+'<br>Fixar protege a sala de deslocamentos. O gancho desce uma sala ou sobe a partir da base.',list)
}
function assist(){
 helper=Math.min(3,helper+1)
 const id=op()?target():marks[phase]??(relay>=0&&remaining()?relay:targetRoom())
 const pos=board.indexOf(id)
 modal('AJUDA • '+helper,(op()?ops[op()][1]:goal()||hint())+(helper>1?'<br>Linha '+(3-(pos>>2))+' · coluna '+(pos%4+1):'')+(helper>2?'<br>Use o resgate para ir até o alvo. A medalha de movimentos será perdida.':''),[['Voltar',actions],...(helper===3?[['Resgate',()=>{p=id;x=85;inv=4;moves+=limit(level,sector)+1;charge++;undo=null;resume()}]]:[])])
}
function threatTick(dt){
 if(hidden()||time<frozen||time<smoke)return
 let a=job.ids.at(-1)
 if(level>=10&&p===a&&!hidden()&&!j){
  if(level<=12&&Math.abs(x-120)<25&&(keys.l||keys.r)&&!crouch)exposure+=dt*5
  if(level>=13&&level<=15&&Math.abs(x-120)<28&&!crouch)exposure+=dt*5
  if(level>=16&&level<=19&&Math.abs(x-job.dog)<25)exposure+=dt*6
  if(level>=20&&Math.abs(x-(120+80*Math.sin(time*2)))<30&&!crouch)exposure+=dt*5
 }
 if(level>=16&&level<=19){
  if(p===a&&!crouch)job.scent=x
  job.dog+=Math.sign(job.scent-job.dog)*Math.min(dt*72,Math.abs(job.scent-job.dog))
 }
 if(duel===11&&marks.length){
  if(p===marks[0]&&j<28&&Math.abs(x-(120+65*Math.sin(time*2)))<28)exposure+=dt*8
 }
 
 if(duel===23&&phase===1&&!job.reboot&&marks.length){job.reboot=true;power=true;beep(90)}
 if(duel===19&&time>job.collapse){
  let i=board.findIndex(id=>id>=0&&id!==lift&&id!==p&&id!==lockId&&id!==8)
  if(i>=0){job.rubble=board[i];job.collapse=time+9;impact=time+.5;beep(63,.4)}
 }
 if(job.rubble===p&&!j&&Math.abs(x-80)<25)exposure+=dt*5
}
function threatArt(id,X,Y){
 if(time<frozen)return
 if(duel===7&&power&&time>=smoke&&marks.includes(id))rect(X+beam(id)-36,Y+28,72,96,'#ff355955')
 if(id===job.rubble)for(let k=0;k<6;k++)rect(X+60+k*7,Y+110-k%3*7,10,14+k%3*7,'#976053')
 if(level>=9&&guards.includes(id)){
  let a=patrol[id];g.fillStyle='#fff29333';g.beginPath();g.moveTo(X+a.x,Y+84);let d=X+Math.min(239,Math.max(1,a.x+158*a.dir));g.lineTo(d,Y+58);g.lineTo(d,Y+122);g.fill()
 }
 if(id!==job.ids.at(-1)||level<10)return
 if(level<=12){rect(X+95,Y+87,50,38,'#172339',gold);rect(X+101,Y+95,38,5,'red')}
 else if(level<=15){char(4,X+120,Y+124,1,{walk:0});rect(X+109,Y+84,28,37,'#25355a',gold)}
 else if(level<=19){
  let d=X+job.dog
  rect(d-19,Y+103,36,16,'#945537');rect(d+9,Y+96,18,14,'#cb7945');rect(d+11,Y+91,6,6,'#553029');rect(d+21,Y+99,3,3,gold)
  for(let i of [-13,10])rect(d+i+3*Math.sin(time*14),Y+118,6,7,'#593521')
 }else{let d=X+120+80*Math.sin(time*2);rect(d-14,Y+57,28,17,'#361858',cyan);rect(d-3,Y+62,6,6,cyan);rect(d-30,Y+75,60,50,'#c35aff42')}
}
// Structural openings remain negative and never accept a module.
function footprint(){
 if(special||level<3)return
 if(level>11){
  const pattern=[[],[11],[7],[0],[4],[3],[11,3],[0,11],[4,11],[0,7],[3,11],[7,11]][level-12]
  for(const cell of pattern)if(board[cell]>=0&&cell!==lift)board[cell]=-2
  return
 }
 let walls=level===3||level===5?[3,7,11]:level===4||level===7?[0,11]:level===8||level===10?[3]:[11]
 for(let cell of walls)if(board[cell]>=0&&cell!==lift)board[cell]=-2
}
function programMove(){
 const i=board.findIndex((id,i)=>id===p&&allowed(i))
 if(i<0)return actions('Alinhe a sala do Nico à vaga antes de programar.')
 job.program={id:p,when:time+3}
 undo=null;resume()
}
function validateLayout(){
 const ids=board.filter(v=>v>=0)
 if(!ids.includes(lift)||!ids.includes(8)||!board.includes(-1)||!job.ids.length)return false
 if(job.code.includes('E')&&terminal<0||job.code.includes('L')&&job.ids.length<2)return false
 if(sector===2&&!rescued&&!ids.includes(workerRoom)||sector===1&&!found&&!ids.includes(documentRoom))return false
 const reachable=new Set([8])
 // Horizontal corridors and bidirectional vertical grappling routes.
 for(let i=0;i<12;i++)for(const id of ids){
  const a=board.indexOf(id)
  if(ids.some(v=>reachable.has(v)&&(adjacent(id,v)||Math.abs(board.indexOf(v)-a)===4)))reachable.add(id)
 }
 return reachable.size===ids.length
}
