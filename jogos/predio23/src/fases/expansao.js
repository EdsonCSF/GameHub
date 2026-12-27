const encounters={
 7:['O Vigia','observatorio','Lia','As telas estão ligadas em série. Desarme os três relés amarelos na ordem indicada.'],
 11:['Sentinela MK-2','sentinela','Otávio','Mova a sala MK até o topo do prédio, no canto superior direito. Saia da frente do robô.'],
 15:['Contenção','contencao','Lia','Aperte os dois interruptores antes de o primeiro voltar ao vermelho. Use o M-23 para aproximar as salas.'],
 19:['Colapso','colapso','PIP','A estrutura vai ceder. Chegue à saída antes do prazo. Cada cartão recupera quinze segundos.'],
 22:['Dante','cristal','Dante','Eu controlo os trilhos. Encontre meu comando e fique parado no centro por dois segundos para bloquear a minha interferência.'],
 23:['ÍRIS','iris','ÍRIS','Eu mantive todos vivos. Se quer assumir o controle, alcance meus três núcleos e espere a luz verde em cada um.']
}
let special=null, duel=0, marks=[], phase=0, deadline=0, held=0, interference=0, charge=1, swap=-1
log.extra??={}
log.difficulty??=1
const dayKey=()=>new Date(Date.now()-10800000).toISOString().slice(0,10)
// Na parte 2, repetir volta ao elevador: a parte 1 já vencida fica guardada.
const again=()=>parte55===2?parteDois55():start(level,sector,special)
function story(title,art,who,line,fn){
 if(duel)return cut(title,who,line,4+Object.keys(encounters).indexOf(String(duel)),fn)
 if(level===13&&sector===0)return cut(title,who,line,2,fn)
 modal(title,'<div class="scene" style="background-image:url(assets/salas/'+art+'.webp)"></div>'+portrait(who)+'<b>'+who+'</b> · '+line,[['Continuar',fn],['Menu',menu]])
}
function expanded(){
 emp=fighting()&&log.people[level]?2:1;frozen=0;charge=secretsWon()>=10?2:1;swap=-1;phase=held=0;deadline=[210,150,105][log.difficulty];interference=10
 duel=sector===2&&encounters[level]&&fighting()?level:0
 marks=board.filter(a=>a>=0&&a!==lift&&a!==8&&!guards.includes(a)&&a!==terminal).slice(0,({7:3,11:1,15:2,22:1,23:3})[duel]||0)
 if(annex()){
  marks=board.filter(a=>a>=0&&a!==lift&&a!==8&&!guards.includes(a)&&a!==terminal).slice(0,2)
  modal(here(),'Religue os dois canais em ordem e escape. A primeira vitória rende três peças e aproxima o final de evacuação.',[['Jogar',resume],['Menu',menu]])
  return true
 }
 if(duel){
  const [name,art,who,line]=encounters[duel]
  story(here()+' • '+name,art,who,line+({7:' Corte a energia das câmeras antes de usar a escuta.',11:' Salte ou use o Pulso.',15:' No centro da sala TRAVA, toque em Fixar.',19:' Cuidado com o vapor e os escombros.',23:' Conecte o cabo. ÍRIS reativa a energia após o primeiro núcleo.'}[duel]||'')+(emp===2?'<br>O técnico resgatado deixou uma carga extra de Pulso.':''),resume);return true
 }
 if(special&&!andar53()){
  modal(extraTitle(), 'Recolha os cartões, cumpra a missão e escape.'+(special.type==='infinite'?' Uma captura encerra a sequência.':'')+'<br>O M-23 pausa os perigos.',[['Jogar',resume],['Voltar',extras]])
  return true
 }
 return false
}
function goal(){
 if(duel===19)return hint()+' · '+Math.ceil(deadline-time)+'s'
 if(!marks.length)return ''
 if(duel===11)return 'MK no canto superior ↗'
 if(duel===15)return phase?'Segundo · '+Math.ceil(deadline-time)+' s':'Ative os dois relés'
 if(duel===22)return 'Trava '+Math.floor(held*50)+'% · '+Math.ceil(interference-time)+'s'
 return (duel===23?'Núcleo ':'Relé ')+(phase+1)+'/'+marks.length
}
function events(dt){
 if(duel===19&&time>=deadline){modal('COLAPSO','A torre cedeu. Recolha cartões para ganhar tempo.',[['Repetir',again],['Menu',menu]]);return true}
 if(!marks.length)return
 const at=!hidden()&&marks[phase]===p&&Math.abs(x-120)<31&&!j
 if(duel===11){
  if(board[3]===marks[0]&&p!==marks[0]){marks=[];beep(210)}
  return
 }
 if(duel===22){
  held=at&&!keys.l&&!keys.r?held+dt:0
  if(time>=interference){
   let b=board.indexOf(-1),r=board.findIndex((id,k)=>id>=0&&id!==p&&allowed(k,b)&&(k%4===b%4||k>>2===b>>2))
   if(r>=0){board[b]=board[r];board[r]=-1};interference=time+10;undo=null;beep(90)
  }
  if(held>=2){marks=[];beep(800)}
  return
 }
 if(duel===15&&phase&&time>deadline){phase=0;beep(110);return}
 if(at&&(duel!==23||time%3<1.6)){
  phase++;beep(650+phase*100,.11)
  if(duel===15)deadline=time+[22,14,9][log.difficulty]
  if(phase===marks.length)marks=[]
 }
}
function marker(id,X,Y){
 const n=marks.indexOf(id)
 if(n<phase||n<0)return
 let color=n!==phase?'#acbad3':duel===23?(time%3<1.6?'#53ffa2':'#ff6666'):gold
 rect(X+89,Y+6,62,27,'#091526',color)
 txt(duel===11?'MK':duel===22?'TRAVA':'◆ '+(n+1),X+120,Y+20,16,color)
}
function specialMove(i){
 if(mode!=='edit'||!charge)return
 if(i===-1){swap=swap===-1?-2:-1;return}
 if(swap===-1||!Number.isInteger(i)||i<0||i>=board.length||board[i]===lockId||i===lift||board[i]<0||i===swap){swap=-1;return}
 if(swap===-2){swap=i;return}
 if(!spend30(2))return
 engage31(i,swap,board[swap])
 moves++;undo=null;swap=-1;charge--;noise(board[i],120,2);resume()
}
function extraTitle(){if(special.type==='custom')return 'Laboratório'
 return special.type==='daily'?'Diário · '+special.day:special.type==='secret'?'Secreta '+special.n:special.type==='lab'?'Treino':'Infinito · '+special.n
}
function extraFinish(){
 if(special.type==='custom'){log.designs??={};log.designs[level+'-'+special.code]=true;save();return modal('ROTA VALIDADA','Concluída em '+moves+' movimentos.',[['Laboratório',()=>builder(special.code,level)],['Menu',menu]])}
 const rec=log.extra,key=special.type==='daily'?special.day:'S'+special.n
 if(special.type==='infinite')rec.streak=Math.max(rec.streak||0,special.n)
 else if(special.type!=='lab')rec[key]=Math.min(rec[key]??Infinity,moves)
 save()
 const next=special.type==='infinite'?['Subir',()=>endless(special.n+1,special.seed+991)]:['Repetir',again]
 modal(extraTitle(),'Concluído em '+moves+' movimentos · '+Math.floor(time)+' s',[next,['Extras',extras],['Menu',menu]])
}
function endless(n=1,seed=Math.floor(Math.random()*900000)){start(Math.min(23,3+n),n%3,{type:'infinite',n,seed})}
function secrets(){
 modal('ARQUIVOS OCULTOS','Após decifrar, volte à sala inicial marcada 2S. Conclua a investigação para salvar. '+secretsWon()+'/10',Array.from({length:10},(_,i)=>['P'+annexes[i]+' • 2S'+(log.extra['S'+(i+1)]!=null?' ✓':''),hasAnnex(annexes[i])?()=>startHidden(annexes[i]):null]).concat([['Voltar',extras]]))
}
function lab(){
 modal('TREINO • CONFRONTOS','Vença o chefe no último andar de cada prédio para liberar a revanche.',Object.entries(encounters).map(([n,a])=>['P'+n+' '+a[0],log.bosses[n]?()=>start(+n,2,{type:'lab',seed:800+(+n)}):null]).concat([['Voltar',extras]]))
}
function completed32(){
 return sites.filter((_,i)=>[0,1,2].every(k=>log.wins[i*3+k])&&(!encounters[i+1]||log.bosses[i+1])).length
}
function extras(){
 if(admin32.active())return admin32.mapList()
 let d=dayKey(),seed=Number(d.replaceAll('-',''))
 modal('EXTRAS','Prédios '+completed32()+'/23 · Andares principais '+(count(log.wins)+count(log.andares||{}))+'/91<br>Secretos '+secretsWon()+'/10 · Chefes '+count(log.bosses)+'/6<br>Infinito '+(log.extra.streak||0)+' · Diário '+(log.extra[d]??'—')+' mov.<br>Revanche após vitória. Diário após P01 e Infinito após P03. ',[
 ['Recordes',records],['Uniforme',styleNico],['Confrontos',lab],['Conquistas',achievements],['Secretas',secrets],['Infinito',log.wins[8]?()=>endless():null],['Diário',log.wins[2]?()=>start(4+seed%20,seed%3,{type:'daily',day:d,seed}):null],
 ['Dificuldade · '+['Casual','Normal','Especialista'][log.difficulty],()=>{log.difficulty=(log.difficulty+1)%3;save();extras()}],['Voltar',menu]])
}
function captured(message){
 if(admin32.active())return modal('ADM • ALERTA',message,[['Repetir',again],['Mapas',()=>admin32.mapList()],['Sair do ADM',menu]])
 modal('ALERTA',badge31('nico_caught')+message,special?.type==='infinite'?[['Nova sequência',()=>endless()],['Extras',extras]]:[['Tentar de novo',again],...(parte55===2?[['Fase do início',inicio55]]:[]),['Menu',menu]])
}
let emp=true,frozen=0
function pulseEMP(){
 if(!emp||slide||mode!=='edit')return
 undo=null;emp--;frozen=time+6+rank("pulse")*2;swap=-1;exposure=0;beep(155,.5);resume()
}
function achievements(){
 const total=total37()
 const rows=[['Primeiro acesso',count(log.wins),1],['Investigador',count(log.docs),23],['Todos a salvo',count(log.people),23],['Engenheiro',total,273],['Mecânico',count(log.tools),4],['Arquivista',Object.keys(log.extra).filter(k=>k.startsWith('S')).length,10],['Sem fim',log.extra.streak||0,10],['Quatro destinos',count(log.ends),4]]
 modal('CONQUISTAS',rows.map(([s,a,b])=>(a>=b?'★ ':'◇ ')+s+' · '+Math.min(a,b)+'/'+b).join('<br>'),[['Voltar',extras]])
}
