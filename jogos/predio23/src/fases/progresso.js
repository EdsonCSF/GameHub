const names=['Recepção','Recursos Humanos','Administração','Arquivos confidenciais','Contabilidade','Escritórios executivos','Central de vigilância','Segurança interna','Central elétrica','Servidores','Controle de acesso','Pesquisa','Andar inexistente','Laboratório experimental','Contenção','Manutenção','Refrigeração','Geradores','Estrutura comprometida','Presidência','Conselho','Núcleo neural','Projeto 23']
const reports=[
 'Lia deixou o M-23 na recepção. A etiqueta diz “Não use o elevador sozinho”.',
 'A ficha de Lia registra três entradas na mesma madrugada.',
 'Dante assinou uma ordem para manter todos dentro do prédio.',
 'Um mapa antigo mostra um anexo entre os prédios 12 e 14.',
 'A Vértice pagou pela transferência de um servidor sem destino.',
 'Otávio escondeu painéis de emergência perto dos elevadores.',
 'As câmeras seguem as salas, mesmo depois de desligadas.',
 'Os sensores foram instalados para impedir fugas.',
 'Lia criou uma segunda fonte de energia para o núcleo.',
 'O servidor guarda vozes de funcionários desaparecidos.',
 'O robô MK-2 recebeu ordens de proteger uma sala vazia.',
 'PIP encontrou uma assinatura digital de Lia.',
 'O prédio 13 foi apagado dos registros, mas continua habitado.',
 'Um teste mostra ÍRIS recusando a primeira ordem de Helena.',
 'A quarentena terminou há meses. As portas continuam lacradas.',
 'Otávio abriu uma rota de serviço até o terraço.',
 'O sistema de resfriamento está desviando energia para ÍRIS.',
 'Dante tentou desligar o núcleo. A estrutura reagiu.',
 'O colapso é uma manobra para isolar a diretoria.',
 'Helena autorizou o bloqueio antes de ÍRIS assumir o controle.',
 'O segundo manipulador de Dante pode abrir as saídas externas.',
 'Lia enviou uma chave para divulgar os arquivos da Vértice.',
 'A última gravação prova que ÍRIS mantinha os sobreviventes vivos.'
]
let sector=0, runId, documentRoom, rescued, workerRoom, found, silent, laser, bait, pulse, landing
const saveKey=()=>slot===1?'predio23.campaign':'predio23.slot'+slot
let slot=1
try{slot=[1,2,3].includes(+localStorage.p23profile)?+localStorage.p23profile:1}catch{}
if(slot!==1){best={};medals={}}
let log={wins:{},docs:{},people:{},parts:0,tools:{},ends:{}}
try{
 const data=localStorage.getItem(saveKey())
 if(data)log=JSON.parse(data)
 else for(let n=1;n<=23;n++)if(best[n]){log.wins[(n-1)*3]={stars:medals[n]||1,moves:best[n]};log.parts++}
}catch{}
const count=o=>Object.keys(o).length
const label=id=>place(id)
const limit=(n,k)=>towers[n-1][3][k]
const play=id=>start(1+Math.floor(id/3),id%3)
function nextId(){for(let i=0;i<69;i++)if(!log.wins[i]||pendingBoss(i))return i;return 68}
function unlocked(n){return n===1||!!best[n]||!!log.wins[(n-1)*3]||!!log.wins[n*3-4]&&!pendingBoss(n*3-4)}
function save(){
 if(admin32.active())return false
 try{const k=saveKey(),s=JSON.stringify(log),old=localStorage.getItem(k);if(old&&old!==s)localStorage.setItem(k+'.bak',old);localStorage.setItem(k,s);return true}catch{return false}
}
function sectors(n){
 const id=(n-1)*3
 modal(site(n)+" • "+towers[n-1][0],floorAt(n,0)+' → '+floorAt(n,1)+' '+(annexId(n)?hasAnnex(n)?'→ 2S opcional ':'→ ? ':'')+'→ '+floorAt(n,2)+' '+(encounters[n]?'→ Térreo ':'')+'→ rua<br>★ Concluir · ★ Sem alerta · ★ Dentro da meta de movimentos',
 [0,1,2].map(k=>[floorAt(n,k)+' '+floorName(k)+' · '+limit(n,k)+' mov. '+('★'.repeat(log.wins[id+k]?.stars||0)),!k||log.wins[id+k-1]?()=>play(id+k):null]).concat(hasAnnex(n)?[['2S • Secreto',()=>startHidden(n)]]:[],encounters[n]?[['Térreo · '+encounters[n][0],log.wins[id+2]?()=>startBoss(n):null]]:[],[['Voltar',city]]))
}
function workshop(ret=menu){
 const tools=[['pip',2,'PIP','Localiza a próxima sala no M-23'],['boots',3,'Botas','Abafam passos e quedas'],['decoy',4,'Isca dupla','Duas distrações por andar'],['shield',5,'Blindagem','Dobra a tolerância aos sensores']]
 modal('OFICINA • '+log.parts+(log.parts===1?' peça':' peças'),'Ganhe 1 peça por novo andar concluído.',
 tools.map(([k,c,n,d])=>[n,!log.tools[k]&&log.parts>=c?()=>{log.parts-=c;log.tools[k]=true;save();workshop(ret)}:null]).concat([['Melhorar',()=>upgrades(()=>workshop(ret))],['Equipe',()=>staff(()=>workshop(ret))],['Dossiê',()=>archive(()=>workshop(ret))],['Voltar',ret]]))
 tools.forEach(([k,c,n,d],i)=>{
  let b=panel.querySelectorAll('button')[i]
  b.className='gear'
  b.innerHTML='<i style="--i:'+(3+i)+'"></i> '+n+'<small>'+d+'</small><strong>'+(log.tools[k]?'✓ Equipado':c+' peças')+'</strong>'
 })
 panel.firstChild.classList.add('workshop');renderBase(ret)
}
 
function archive(ret,n=1){
 const person=team[(n-1)%5]
 const file=log.docs[n]?reports[n-1]:'Encontre o arquivo no andar de investigação.'
 modal('Dossiê · '+site(n),'<span class="file33"><span>'+badge31(crew31[(n-1)%5]+'_idle')+'<b>'+person+'</b><small>'+(log.people[n]?'A salvo':'Resgate pendente')+'</small></span><span><b>'+(log.docs[n]?'Prova encontrada':'Prova pendente')+'</b>'+file+'</span></span><br>Provas '+count(log.docs)+'/23 · Resgates '+count(log.people)+'/23 · Finais '+count(log.ends)+'/4',[['Anterior',n>1?()=>archive(ret,n-1):null],['Voltar',ret],['Próximo',n<23?()=>archive(ret,n+1):null]])
}
function ending(){
 const close=(title,text)=>{log.ends[title]=1;save();cut(title,'Lia',text,3,()=>archive(menu,23),'Dossiê')}
 modal('ÍRIS • A última escolha','Lia espera no terraço. O núcleo ainda controla as portas.<br>Para revelar a verdade, reúna as 23 evidências. Cinco fases secretas liberam a evacuação.',[
 ['Evacuar',Object.keys(log.extra).filter(k=>/^S[0-9]+$/.test(k)).length>=5?()=>close('Rede livre','Lia une os cinco canais secretos. Os técnicos abrem todas as rotas de emergência e evacuam os prédios antes do bloqueio.'):null],['Fugir',()=>close('A fuga','Nico e Lia escapam pela cobertura. No prédio vazio, uma câmera volta a se mover.')],
 ['Desligar',()=>close('Desligamento','Lia abre as saídas de emergência. Nico corta a energia e a torre fica em silêncio.')],
 ['Divulgar',count(log.docs)==23?()=>close('A verdade','PIP transmite as provas. ÍRIS libera os bloqueios. A cidade ouve as vozes que a Vértice apagou.'):null]])
}
function finish(){if(admin32.active())return admin32.result();if(annex()||special?.type==='boss')return additionalWin();if(special)return extraFinish();
 const old=log.wins[runId],stars=1+Number(silent)+Number(moves<=limit(level,sector))
 if(!old)log.parts++
 log.wins[runId]={seconds:Math.min(Math.floor(time),old?.seconds??Infinity),stars:Math.max(stars,old?.stars||0),moves:Math.min(moves,old?.moves??Infinity)}
 if(discovered)log.hidden[level]=true
 if(sector===1)log.docs[level]=1
 if(sector===2)log.people[level]=1
 if(sector===0){best[level]=log.wins[runId].moves;medals[level]=log.wins[runId].stars;if(slot===1)try{localStorage.predio23=JSON.stringify(best);localStorage.p23medals=JSON.stringify(medals)}catch{}}
 const ok=save()
 beep(960,.4)
 modal(place(runId),badge31('nico_win')+'<strong class="stars">'+ '★'.repeat(stars)+'☆'.repeat(3-stars)+'</strong><br>'+moves+'/'+limit(level,sector)+' mov. · '+(silent?'Sem alerta':'Alerta')+' · '+Math.floor(time)+' s · '+(old?'Recorde '+log.wins[runId].moves+' mov.':'+1 peça')+'<br>'+(sector===1?reports[level-1]:sector===2?encounters[level]?'Técnico salvo • +1 Pulso no confronto do térreo.':'Sobrevivente a salvo.':'Acesso liberado.')+(ok?'':'<br>Dados apenas nesta sessão.'),[[toStreet()?'Ir para a rua':sector===2?'Descer ao chefe':'Elevador',()=>transit()],...(sector===1&&hasAnnex(level)?[['Explorar 2S',()=>transit('secret')]]:[]),['Repetir',()=>play(runId)],['Menu',menu]])
}
