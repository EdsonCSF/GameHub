const rank=k=>Number(log.skills?.[k]||0)
const branches=[
 [['hook','Gancho','+1 viagem vertical'],['motor','Motor','Deslocamento mais rápido'],['buffer','Reserva','+1 troca direta']],
 [['fog','Fumaça','+1 cortina'],['sound','Emissor','+1 isca'],['stride','Joelheiras','Agachar mais rápido']],
 [['cell','Bateria','+1 EMP'],['pulse','Capacitor','+2 s de EMP'],['pip2','PIP remoto','+1 acesso ao painel com PIP']]
]
const cost=(i,k)=>[3,7][rank(k)]+(rank(k)===1&&i<7?1:0)
function upgrades(ret,tab=0){
 const names=['Manipulação','Infiltração','Tecnologia']
 modal('BANCADA • '+log.parts+' peças',names[tab]+' · níveis permanentes',[
 ...names.map((s,i)=>[s,i===tab?null:()=>upgrades(ret,i)]),
 ...branches[tab].map(([k,title,d],i)=>{
  const price=cost(tab*3+i,k)
  return [title+' '+rank(k)+'/2 · '+d+' · '+(rank(k)>=2?'Máx.':price+' peças'),rank(k)>=2||log.parts<price?null:()=>{
   log.skills??={};log.skills[k]=rank(k)+1;log.parts-=price;save();upgrades(ret,tab)
  }]
 }),['Voltar',ret]])
 panel.firstChild.classList.add('bench')
}
function staff(ret){
 modal('EQUIPE • '+count(log.people)+'/23','A primeira pessoa de cada profissão ativa um benefício em todos os prédios.<br>'+team.map((s,i)=>(trained(i)?'★ ':'◇ ')+s+' · '+['Destaca painéis','Troca adicional','Bloqueia sensores por 3 s na entrada','Carga remota extra','Marca patrulhas'][i]).join('<br>'),[['Voltar',ret]])
}
function styleNico(){
 modal('ARMÁRIO','Uniforme de serviço', ['Original','Gelo','Cobre','Violeta'].map((s,i)=>[s,()=>{log.color=i;save();menu()}]).concat([['Voltar',extras]]))
}
let districtPage=0
function city(page=districtPage){
 districtPage=typeof page==='number'?page:districtPage
 const firstCity=districtPage*8
 modal('NOVA AURORA • 23 PRÉDIOS','Página '+(districtPage+1)+'/3 · Escolha o prédio',sites.map((s,i)=>[site(i+1),unlocked(i+1)?()=>sectors(i+1):null]).slice(firstCity,firstCity+8).concat([['◀',districtPage?()=>city(districtPage-1):null],['Voltar',menu],['▶',districtPage<2?()=>city(districtPage+1):null]]))
 panel.firstChild.classList.add('city')
 sites.slice(firstCity,firstCity+8).forEach((s,j)=>{let i=firstCity+j
  let b=panel.querySelectorAll('button')[j]
  b.style.background='linear-gradient(0deg,#020921 5%,#02092144),'+artStyle(i)
  b.textContent+=' · '+towers[i][0]
  if(!quiet&&i===Math.floor(nextId()/3))b.classList.add('current32')
  b.style.borderColor=palettes[i];b.textContent+=(log.bosses[i+1]?' ★':log.wins[i*3+2]?' ✓':'')
 })
}
function briefing(){
 const lines={3:['Otávio','Use ESCONDER junto ao armário azul. Espere o guarda passar e toque em SAIR. Pular não evita a captura.'],2:['Otávio','Os dutos do hospital levam à outra ala. Entre agachado.'],4:['Lia','A câmera vê mesmo agachado. Use EMP ou M-23 → Ações → Fumaça. Sob o drone, agache.'],8:['Otávio','Há um caminho entre os sensores. Salte sobre o feixe baixo.'],12:['Lia','A polaridade das salas pode ser invertida. Abra Ações no manipulador.'],13:['Helena','O Anexo 13 nunca existiu. Apaguem os registros e tranquem a equipe.'],16:['PIP','Pressão crítica nas tubulações. A luz verde indica passagem segura.'],20:['Dante','Se você libertar ÍRIS, a diretoria perde tudo. Ainda posso parar os trilhos.'],23:['Lia','Nico, eu estou na cobertura. ÍRIS quer salvar os técnicos. Ouça o que ela tem a dizer.']}
 const [who,line]=lines[level]||['PIP','Leitura dos módulos concluída.']
 const msg=job.code.split('').map((s,i)=>(i+1)+'. '+ops[s].join(' · ')).join('<br>')
 story(here(),['arquivo','seguranca','laboratorio','oficina','servidores'][level%5],who,(sector===0?line+'<br>':'')+msg+'<br>Depois · '+hint(),resume)
}

function valid(data){
 if(!data||!Number.isInteger(data.parts)||data.parts<0)return false
 if(!['wins','people','docs','tools','ends'].every(k=>data[k]&&typeof data[k]==='object'&&!Array.isArray(data[k])))return false
 if(!Object.keys(data.wins).every(k=>/^([0-9]|[1-6][0-9])$/.test(k)&&+k<69))return false
 if(['skills','extra','hidden','bosses','designs'].some(k=>data[k]!=null&&(typeof data[k]!=='object'||Array.isArray(data[k]))))return false
 if(!Object.values(data.wins).every(v=>Number.isInteger(v?.stars)&&v.stars>=0&&v.stars<=3&&Number.isFinite(v.moves)))return false
 return (!data.skills||Object.values(data.skills).every(v=>[0,1,2].includes(v)))&&[0,1,2].includes(data.difficulty??1)&&!/[<>&]/.test(JSON.stringify(data))
}
function slots(msg=''){
 modal('PROGRESSO • Perfil '+slot,msg||'O perfil 1 conserva a campanha original. Cada perfil tem uma cópia anterior neste navegador.',[
 ...[1,2,3].map(i=>['Perfil '+i,i===slot?null:()=>{if(!save())return slots('Falha ao salvar.');localStorage.p23profile=i;location.reload()}]),
 ['Exportar',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(log)],{type:'application/json'}));a.download='Predio23-'+slot+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}],
 ['Importar',()=>{let file=document.createElement('input');file.type='file';file.accept='.json';file.onchange=async()=>{if(file.files[0])restore(await file.files[0].text())};file.click()}],
 ['Recuperar anterior',()=>restore(localStorage.getItem(saveKey()+'.bak'))],['Voltar',menu]])
}
function restore(s){
 try{
 const data=JSON.parse(s)
 if(!valid(data))throw Error()
 modal('CONFIRMAR','Substituir o perfil '+slot+' por '+count(data.wins)+' andares? A campanha atual ficará no backup.',[['Cancelar',()=>slots()],['Restaurar',()=>{try{localStorage.setItem(saveKey()+'.bak',JSON.stringify(log));localStorage.setItem(saveKey(),s);location.reload()}catch{slots('Não foi possível gravar.')}}]])
 }catch{slots('Cópia ausente ou inválida.')}
}
function records(){
 const rows=Object.entries(log.wins).sort((a,b)=>a[1].moves-b[1].moves||(a[1].seconds??Infinity)-(b[1].seconds??Infinity))
 modal('RECORDES LOCAIS',rows.map(([id,v])=>place(+id)+' · '+v.moves+' mov. · '+(v.seconds??'—')+' s').join('<br>')||'Complete um andar para registrar sua marca.',[['Voltar',extras]])
}
function builder(code='A',n=4){
 if(!admin32.active())return
 modal('LABORATÓRIO • P'+n,code.split('').map(s=>ops[s][0]).join(' → ')+'<br>Combine até quatro operações e teste a rota para gravá-la.',[
 ['Prédio −',n>3?()=>builder(code,n-1):null],['Prédio +',n<23?()=>builder(code,n+1):null],
 ...Object.keys(ops).map(k=>[ops[k][0],code.length<4&&(k!=='E'||n>=6)?()=>builder(code+k,n):null]),
 ['Limpar',()=>builder('',n)],['Testar',code?()=>start(n,0,{type:'custom',code,seed:42}):null],
 ...Object.keys(log.designs||{}).filter(k=>/^([3-9]|1[0-9]|2[0-3])-[AVCBETLMRFHGDSWYKP]{1,4}$/.test(k)).map(k=>[k,()=>builder(k.split('-')[1],+k.split('-')[0])]),['Voltar',extras]])
}
function bindings(){
 modal('TECLADO','Escolha uma ação e pressione a nova tecla. Controle conectado · direcional, A, B, X, Y e Start.',Object.entries({l:'Esquerda',r:'Direita',q:'M-23',duck:'Agachar',jump:'Pular',bait:'Isca',bag:'Mochila'}).map(([k,v])=>[v+' · '+Object.keys(map).filter(s=>map[s]===k).join('/'),()=>{
 panel.querySelector('p').textContent='Pressione a tecla ou Esc para cancelar'
 window.addEventListener('keydown',e=>{e.stopImmediatePropagation();e.preventDefault();if(e.code!=='Escape'){map[e.code]=k;localStorage.p23keys=JSON.stringify(map)}bindings()},{once:true,capture:true})
 }]).concat([['Padrão',()=>{localStorage.removeItem('p23keys');location.reload()}],['Voltar',()=>options(menu)]]))
}
try{Object.assign(map,JSON.parse(localStorage.p23keys||'{}'))}catch{}
let padState=[],cursor=8
function gamepad(){
 let pad
 try{pad=navigator.getGamepads?.()[0]}catch{return}
 if(!pad)return
 let now=pad.buttons.map(b=>b.pressed)
 now[14]||=pad.axes[0]<-.5;now[15]||=pad.axes[0]>.5
 const tap=i=>now[i]&&!padState[i]
 if(mode==='play'){
 for(const [i,k] of [[14,'l'],[15,'r']]){if(now[i])keys[k]=1;else if(padState[i])delete keys[k]}
 for(const [i,k] of [[0,'jump'],[1,'duck'],[2,'bait'],[3,'q'],[9,'pause'],[8,'bag']])if(tap(i))action(k==='duck'&&(hidden()||atLocker())?'locker':k)
 }else if(mode==='cast'){
 if(tap(14))gallery31(castPage-1);if(tap(15))gallery31(castPage+1);if(tap(0))toggle31();if(tap(1))extras()
 }else if(mode==='edit'){
 cursor=(cursor+12+(tap(14)?-1:tap(15)?1:tap(12)?4:tap(13)?-4:0))%12
 if(tap(0))shift(cursor);if(tap(3))m23();if(tap(2))actions()
 }else if(mode==='modal'){
 const buttons=[...panel.querySelectorAll('button:enabled')]
 if(tap(12)||tap(13))buttons[(buttons.indexOf(document.activeElement)+(tap(12)?-1:1)+buttons.length)%buttons.length]?.focus()
 if(tap(0))(buttons.find(b=>b===document.activeElement)||buttons[0])?.click()
 }else if(tap(0)){if(mode==='menu')zones[0]?.[4]();if(mode==='trip')leaveFloor()}
 padState=now
}
function renderBase(ret){
 const article=panel.firstChild
 const tier=Math.min(4,Math.floor((count(log.tools)+Object.values(log.skills||{}).reduce((a,b)=>a+b,0))/5))
 article.style.setProperty('--light',.48+tier*.13)
 const deck=document.createElement('aside')
 deck.className='crew'
 deck.innerHTML='<strong>BASE • '+(tier+1)+'/5</strong>'
 const lines=['O raio marca o painel de corte. A energia também alimenta os lasers.','Deixei uma troca extra no M-23. Use-a para alinhar dois módulos distantes.','Posso manter os sensores desligados nos primeiros três segundos.','A bateria do PIP ganhou uma carga. Acesse o painel pelo M-23.','Marquei as rondas. Um guarda pode entrar na sala ao lado ao chegar à porta.']
 team.forEach((name,i)=>{
  if(!trained(i))return
  const b=document.createElement('button');b.textContent=name
  b.onclick=()=>modal(name,badge31(crew31[i]+'_signal')+lines[i],[['Oficina',()=>workshop(ret)]])
  deck.append(b)
 })
 article.append(deck)
 if(!quiet)article.insertAdjacentHTML('beforeend','<span class="pip32">'+badge31('pip')+'</span>')
}
