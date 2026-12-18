const names=['Recepção','Recursos Humanos','Administração','Arquivos confidenciais','Contabilidade','Escritórios executivos','Central de vigilância','Segurança interna','Central elétrica','Servidores','Controle de acesso','Pesquisa','Andar inexistente','Laboratório experimental','Contenção','Manutenção','Refrigeração','Geradores','Estrutura comprometida','Presidência','Conselho','Núcleo neural','Projeto 23']
const reports=[
 'Lia deixou o M-23 na recepção. A etiqueta diz “Não use o elevador sozinho”.',
 'A ficha de Lia registra três entradas na mesma madrugada.',
 'Dante assinou uma ordem para manter todos dentro do prédio.',
 'Um mapa antigo mostra um andar entre o 12 e o 14.',
 'A Vértice pagou pela transferência de um servidor sem destino.',
 'Otávio escondeu painéis de emergência perto dos elevadores.',
 'As câmeras seguem as salas, mesmo depois de desligadas.',
 'Os sensores foram instalados para impedir fugas.',
 'Lia criou uma segunda fonte de energia para o núcleo.',
 'O servidor guarda vozes de funcionários desaparecidos.',
 'O robô MK-2 recebeu ordens de proteger uma sala vazia.',
 'PIP encontrou uma assinatura digital de Lia.',
 'O andar 13 foi apagado dos registros, mas continua habitado.',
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
let log={wins:{},docs:{},people:{},parts:0,tools:{},ends:{}}
try{
 const data=localStorage.getItem('predio23.campaign')
 if(data)log=JSON.parse(data)
 else for(let n=1;n<=23;n++)if(best[n]){log.wins[(n-1)*3]={stars:medals[n]||1,moves:best[n]};log.parts++}
}catch{}
const count=o=>Object.keys(o).length
const label=id=>String(1+Math.floor(id/3)).padStart(2,'0')+'ABC'[id%3]
const play=id=>start(1+Math.floor(id/3),id%3)
function nextId(){for(let i=0;i<69;i++)if(!log.wins[i])return i;return 68}
function unlocked(n){return n===1||!!best[n]||!!best[n-1]||!!log.wins[n*3-4]}
function save(){
 try{localStorage.setItem('predio23.campaign',JSON.stringify(log));return true}catch{return false}
}
function sectors(n){
 const id=(n-1)*3
 modal(n+' • '+names[n-1],'A • Acesso &nbsp; B • Evidência &nbsp; C • Resgate<br>★ Concluir · ★ Sem alerta · ★ Até '+(n+6)+' movimentos',
 ['A','B','C'].map((s,k)=>[s+' '+('★'.repeat(log.wins[id+k]?.stars||0)),!k||log.wins[id+k-1]?()=>play(id+k):null]).concat([['Voltar',()=>floors(floorPage)]]))
}
function workshop(ret=menu){
 const tools=[['pip',2,'PIP','Localiza a próxima sala no M-23'],['boots',3,'Botas','Abafam passos e quedas'],['decoy',4,'Isca dupla','Duas distrações por setor'],['shield',5,'Blindagem','Dobra a tolerância aos sensores']]
 modal('OFICINA • '+log.parts+(log.parts===1?' peça':' peças'),'Cada setor inédito rende uma peça.<br>'+tools.map(([k,c,n,d])=>n+' · '+d).join('<br>'),
 tools.map(([k,c,n])=>[n+(log.tools[k]?' ✓':' · '+c),!log.tools[k]&&log.parts>=c?()=>{log.parts-=c;log.tools[k]=true;save();workshop(ret)}:null]).concat([['Dossiê',()=>archive(ret)],['Voltar',ret]]))
 panel.firstChild.classList.add('workshop')
}
 
function archive(ret,n=1){
 modal('DOSSIÊ • '+count(log.docs)+'/23 · Resgates '+count(log.people)+'/23',names[n-1]+'<br>'+(log.docs[n]?reports[n-1]:'Recupere a evidência do setor '+n+'B.')+'<br>Finais '+count(log.ends)+'/3',[['◀',n>1?()=>archive(ret,n-1):null],['Oficina',()=>workshop(ret)],['▶',n<23?()=>archive(ret,n+1):null]])
}
function ending(){
 const close=(title,text)=>{log.ends[title]=1;save();modal(title,text,[['Menu',menu],['Dossiê',()=>archive(menu,23)]])}
 modal('ÍRIS • A última escolha','Lia espera no terraço. O núcleo ainda controla as portas.<br>Para revelar a verdade, reúna as 23 evidências.',[
 ['Fugir',()=>close('A fuga','Nico e Lia escapam pela cobertura. No prédio vazio, uma câmera volta a se mover.')],
 ['Desligar',()=>close('Desligamento','Lia abre as saídas de emergência. Nico corta a energia e a torre fica em silêncio.')],
 ['Divulgar',count(log.docs)==23?()=>close('A verdade','PIP transmite as provas. ÍRIS libera os bloqueios. A cidade ouve as vozes que a Vértice apagou.'):null]])
}
function finish(){if(special)return extraFinish();
 const old=log.wins[runId],stars=1+Number(silent)+Number(moves<=level+6)
 if(!old)log.parts++
 log.wins[runId]={stars:Math.max(stars,old?.stars||0),moves:Math.min(moves,old?.moves??Infinity)}
 if(sector===1)log.docs[level]=1
 if(sector===2)log.people[level]=1
 if(sector===0){best[level]=log.wins[runId].moves;medals[level]=log.wins[runId].stars;try{localStorage.predio23=JSON.stringify(best);localStorage.p23medals=JSON.stringify(medals)}catch{}}
 const ok=save()
 beep(960,.4)
 modal(label(runId)+' • '+names[level-1],'<strong class="stars">'+ '★'.repeat(stars)+'☆'.repeat(3-stars)+'</strong><br>'+moves+' movimentos · '+Math.floor(time)+' s · '+(old?'Recorde '+log.wins[runId].moves+' mov.':'+1 peça')+'<br>'+(sector===1?reports[level-1]:sector===2?'Sobrevivente a salvo.':'Acesso liberado.')+(ok?'':'<br>Dados apenas nesta sessão.'),[[runId===68?'Decidir':'Avançar',()=>runId===68?ending():play(runId+1)],['Repetir',()=>play(runId)],['Oficina',()=>workshop(menu)],['Menu',menu]])
}
