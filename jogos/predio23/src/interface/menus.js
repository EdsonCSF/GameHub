function modal(title,body,options){mode='modal';keys={};panel.style.display='flex';let opened=performance.now();panel.innerHTML='<article><h2>'+title+'</h2><p>'+body+'</p></article>';for(let [label,fn] of options){let b=document.createElement('button');b.textContent=label;b.disabled=!fn;b.onclick=e=>{if(e.detail&&performance.now()-opened<240)return;beep();fn()};panel.firstChild.append(b)}}
function show(m){if(parent!==window)parent.postMessage({type:'meleka-menu',game:'predio23'},location.origin);panel.style.display='none';mode=m;keys={};zones=[]}
function menu(){show('menu');draw(performance.now())}
function select(){city()}
function resume(){show('play')}
function pause(){drag=null;modal(here(),'A/D ou setas para andar · Espaço para pular<br>Q ativa o M-23 · Clique numa sala alinhada ao vazio.<br>Z desfaz a última troca · Esc pausa.',[['Retomar',resume],['Mochila',bag],['Reiniciar',again],['Ajustes',()=>options(pause)],['Sair do andar',()=>modal('Sair do andar?','O andar atual recomeçará. Suas vitórias ficam salvas.',[['Retomar',resume],['Sair',menu]])]])}
function options(ret){
 const change=f=>()=>{f();try{localStorage.p23opt=JSON.stringify([zoom,large,music,sound])}catch{}options(ret)}
 modal('CONFIGURAÇÕES','A visão completa volta ao ativar o M-23.',[['Voltar',ret],['Tela cheia',()=>document.fullscreenElement?document.exitFullscreen():full()],['Zoom '+Math.round(100*zoom)+'%',change(()=>zoom=zoom==1?1.25:zoom==1.25?1.5:1)],['Botões '+(large?'grandes':'normais'),change(()=>large=!large)],['Música '+(music?'ON':'OFF'),change(()=>music=!music)],['Efeitos '+(sound?'ON':'OFF'),change(()=>sound=!sound)],...(ret===menu?[['Perfis e backup',()=>slots()],['Teclas',bindings]]:[]),['Créditos',()=>modal('PRÉDIO 23','Meleka Games · Dezembro de 2026 · v0.20.0',[['Voltar',()=>options(ret)]])]])
}
let floorPage=0
let born=0; function floors(page){born=performance.now();
 floorPage=page
 let s='',opts=[['Voltar',menu]]
 for(let n=Math.min(23,page+5);n>page;n--){
 let open=unlocked(n),label=String(n).padStart(2,'0')
 s+='<button class="floor" '+(open?'onclick="if(performance.now()-born>260)sectors('+n+')"':'disabled')+' style="background-position:0 '+(n%3*50)+'%"><b>'+site(n)+'</b><span>'+(log.wins[(n-1)*3]?[0,1,2].filter(k=>log.wins[(n-1)*3+k]).length+(log.bosses[n]?1:0)+(log.extra['S'+annexId(n)]!=null?1:0)+'/'+(3+Number(!!encounters[n])+Number(!!hasAnnex(n))):open?'JOGAR ›':'BLOQUEADO')+'</span></button>'
 }
 if(page>0)opts.push(['Anteriores',()=>floors(page-5)])
 if(page<20)opts.push(['Próximos',()=>floors(page+5)])
 modal('PRÉDIOS • Nova Aurora',s,opts)
}
