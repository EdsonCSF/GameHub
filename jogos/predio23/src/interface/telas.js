// Telas de início, vitória e alerta.
const face41=who=>{const [a,b,w]=portraits[who==='Nico'?'PIP':who]||portraits.PIP;const q=who==='Nico'?[720,100,165]:[a,b,w];return '<i class="rosto41" style="background-size:'+1672/q[2]*100+'% auto;background-position:'+q[0]/(1672-q[2])*100+'% '+q[1]/(941-q[2])*100+'%"></i>'}
portrait=who=>face41(who)
const fala41=(who,s)=>'<div class="fala41">'+face41(who)+'<div><b>'+who+'</b>'+s+'</div></div>'
const passo41=(ic,t,d,c=cyan)=>'<div class="passo41">'+(pega46(ic)?html46(ic):svg37(ic,c))+'<div><b>'+t+'</b><small>'+d+'</small></div></div>'
const icone41={A:'radar',V:'room',C:'duck',B:'bait',E:'bolt',T:'jump',L:'swap',M:'bag',R:'swap',F:'hide',H:'fog',G:'cell',D:'run',S:'radar',W:'emp',Y:'undo',K:'tools',P:'spray'}
lesson30=function(){
 const conta={};for(const s of job.code)conta[s]=(conta[s]||0)+1
 const passos=Object.entries(conta).map(([s,n])=>passo41('op'+s,ops[s][0]+(n>1?' ×'+n:''),ops[s][1]))
 if(!passos.length)passos.push(passo41('room','M-23','Suba a sala do Nico até a vaga.'))
 if(sector===1&&!meia55())passos.push(passo41('arquivo','Arquivo','Pegue e decifre a prova.','#7cc8ff'))
 if(sector===2&&!meia55())passos.push(passo41('kit','Resgate','Encontre o técnico.','#ff8a94'))
 if(chips.length)passos.push(passo41('cartao'+sector,'Cartão'+(chips.length>1?' ×'+chips.length:''),relay>=0?'Pegue e passe no leitor.':'Pegue antes de sair.',gold))
 if(terminal>=0&&!toStreet())passos.push(passo41('energia','Energia','Desligue o painel e recarregue no gerador.',gold))
 if(fase47?.porta)passos.push(passo41('escada'+fase47.porta.cor,'Escada '+cores47[fase47.porta.cor][0],(fase47.porta.dir>0?'Sobe':'Desce')+' uma sala. Abre com a chave da cor.',cores47[fase47.porta.cor][1]))
 passos.push(passo41('elevador','Saída',meia55()?'Leva à parte 2: '+['o leitor de cartão','o arquivo','o resgate'][sector]+'.':toStreet()?'Elevador até a rua.':'Elevador com luz verde.','#5dffa4'))
 const quem=level===13?'Helena':level===22?'Dante':level%2?'Lia':'PIP'
 modal('','<div class="inicio41" style="--p:'+palettes[level-1]+'"><div class="capa41"><div class="vista" style="background:'+artStyle(level-1)+'"></div><div class="nome41"><em>'+floorCode()+' · '+nome53()+'</em><strong>'+site(level)+'</strong><span>'+tower()[0]+'</span></div></div><div class="dados41">'+(andar53()?fala41('PIP',special.x>1?'Andar alto. Use escadas, dutos e o gancho para subir mais rápido.':'Tem mais um andar antes do resgate. O elevador está lá em cima.'):sector===0?fala41(quem,tower()[4]):sector===1?fala41('Lia','Aqui o M-23 só move salas vizinhas à vaga.'):fala41('Otávio','Tem gente presa neste andar. Tire todos daí.'))+'<div class="passos41">'+(passos.length>6?[...passos.slice(0,5),passos.at(-1)]:passos).join('')+'</div><div class="metas41"><span>★ Concluir</span><span>★ Sem alerta</span><span>★ Até '+meta53()+' movimentos</span></div></div></div>',[['▶ Jogar',resume],['Central',central]])
 panel.firstChild.classList.add('cheia41');preview32(level-1)
}
const modalBase41=modal
modal=function(t,b,o){if(/class="(speech|scene)"/.test(b))b=b.replace('</b> · ','</b>');modalBase41(t,b,o);const a=panel.firstChild,h=a.querySelector('h2');if(!t)h.remove();if(a.querySelector('.film,.scene'))a.classList.add('cena41')}
const finishBase41=finish
finish=function(){
 const normal=(!special||andar53())&&!admin32.active(),velho=normal?marca53()&&{...marca53()}:null
 finishBase41()
 const corpo=panel.querySelector('.corpo');if(!corpo)return
 panel.firstChild.classList.add('cheia41','vitoria41')
 if(!normal)return
 const v=marca53(),meta=meta53(),est=1+Number(silent)+Number(moves<=meta),novas=Math.max(0,est-(velho?.stars||0)),pr=premios37()
 const premio=[velho?'':'<span style="--c:#7df6ce">⚙ +1 peça</span>',novas?'<span style="--c:#ffd84f">★ +'+novas+' para a loja</span>':'',sector===1&&!special?'<span style="--c:#7cc8ff">Prova '+count(log.docs)+'/23</span>':sector===2?'<span style="--c:#ff9aa6">Resgate '+count(log.people)+'/23</span>':'',pr?'<span style="--c:#ffb84f">'+pr+(pr>1?' conquistas':' conquista')+' para resgatar</span>':''].join('')
 const ok=(a,t,n,d)=>'<div class="'+(a?'ok':'nao')+'"><b>'+n+'</b><small>'+t+'</small><em>'+d+'</em></div>'
 const estrelas=corpo.querySelector('.stars34')?.outerHTML||''
 corpo.innerHTML='<div class="venceu41"><div class="palco41"><i class="raios41"></i>'+badge31('nico_win')+'</div><div class="placar41"><h3>FASE CONCLUÍDA</h3>'+estrelas+'<div class="nums41">'+ok(moves<=meta,'movimentos',moves,moves<=meta?'Meta '+meta+' ✓':'Meta '+meta)+ok(silent,'furtividade',silent?'Limpa':'Alerta',silent?'Sem alerta ✓':'Você foi visto')+ok(true,'segundos',Math.floor(time),velho&&v.seconds<Math.floor(time)?'Recorde '+v.seconds+' s':'Novo recorde ✓')+'</div><div class="premios41">'+premio+'</div>'+(sector===1&&!special?'<p class="prova41">“'+reports[level-1]+'”</p>':'')+'</div></div>'
 const b=panel.querySelector('button');segredo53();if(b)b.textContent=(special?'Próximo andar':toStreet()?'Descer para a rua':sector===2?'Subir ao chefe':'Próximo andar')+' ›'
}
captured=(antes=>function(msg){antes(msg);const c=panel.querySelector('.corpo');if(admin32.active()||!c)return;panel.firstChild.classList.add('cheia41','perdeu41');c.innerHTML='<div class="venceu41"><div class="palco41">'+badge31('nico_caught')+'</div><div class="placar41"><h3>NICO FOI PEGO</h3><p>'+msg+'</p></div></div>'})(captured)
