function modal(title,body,options){if(slide)stopMotor31();mode='modal';keys={};panel.style.display='flex';let opened=performance.now();panel.innerHTML='<article><h2>'+title+'</h2><p>'+body+'</p></article>';for(let [label,fn] of options){let b=document.createElement('button');b.textContent=label;b.disabled=!fn;b.onclick=e=>{if(e.detail&&performance.now()-opened<150)return;beep();fn()};panel.firstChild.append(b)}
 const box=panel.firstChild
 requestAnimationFrame(()=>{
  if(!box.isConnected||box.scrollHeight<=box.clientHeight)return
  const nav=document.createElement('div');nav.className='navScroll'
  for(const dir of [-1,1]){const b=document.createElement('button');b.textContent=dir<0?'▲':'▼';b.onclick=()=>box.scrollBy(0,dir*box.clientHeight*.72);nav.append(b)}
  panel.append(nav)
 })
 const back=options.find(([s])=>s==='Voltar ao menu')||options.find(([label,fn])=>fn&&['Voltar','Menu','Extras','Voltar ao menu','Retomar'].includes(label))
 if(back){
  const bar=document.createElement('button')
  bar.className='quickBack';bar.textContent='‹ '+back[0];bar.onclick=back[1];panel.append(bar)
 }
}
function show(m){if(parent!==window)parent.postMessage({type:'meleka-menu',game:'predio23'},location.origin);panel.style.display='none';mode=m;keys={};zones=[]}
function menu(){admin32.leave();show('menu');draw(performance.now())}
function select(){city(Math.floor(nextId()/24))}
function resume(){if(slide&&mode==='modal')motor31(slide);show('play')}
function pause(){itemDrag=null;drag=null;modal(here(),'A/D ou setas para andar · Espaço para pular<br>Q ativa o M-23 · Clique numa sala alinhada ao vazio.<br>Z desfaz a última troca · Esc pausa.',[['Retomar',resume],...(admin32.active()?[['Mapas ADM',()=>admin32.mapList()]]:[]),['Mochila',bag],['Guia',()=>manual30(pause)],['Dicas',()=>{kit30.guide=!kit30.guide;resume()}],['Reiniciar',again],['Ajustes',()=>options(pause)],['Voltar ao menu',()=>modal('Sair do andar?','O andar atual recomeçará. Suas vitórias ficam salvas.',[['Retomar',resume],['Voltar ao menu',menu]])]])}
function options(ret){
 const change=f=>()=>{f();try{localStorage.p23opt=JSON.stringify([zoom,large,music,sound])}catch{}options(ret)}
 modal('CONFIGURAÇÕES','A visão completa volta ao ativar o M-23.',[['Voltar',ret],['Tela cheia',()=>document.fullscreenElement?document.exitFullscreen():full()],['Zoom '+Math.round(100*zoom)+'%',change(()=>zoom=zoom==1?1.25:zoom==1.25?1.5:1)],['Botões '+(large?'grandes':'normais'),change(()=>large=!large)],['Música '+(music?'ON':'OFF'),change(()=>music=!music)],['Efeitos '+(sound?'ON':'OFF'),change(()=>sound=!sound)],...(ret===menu?[['Perfis e backup',()=>slots()],['Teclas',bindings]]:[]),['Vibração '+(haptic?'ON':'OFF'),change(()=>{haptic=!haptic;saveFX()})],['Reduzir flashes '+(quiet?'ON':'OFF'),change(()=>{quiet=!quiet;saveFX()})],['Créditos',()=>modal('PRÉDIO 23','Meleka Games · Dezembro de 2026 · v0.32.0',[['Voltar',()=>options(ret)]])]])
 if(ret===menu)admin32.hook()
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

// Portrait rotates the stage clockwise. Local Y points left.
let swipe=null,ignoreTap=0
panel.addEventListener('pointerdown',e=>{
 const box=panel.firstChild
 if(e.pointerType==='mouse'||!box||box.scrollHeight<=box.clientHeight||!box.contains(e.target))return
 swipe={box,id:e.pointerId,start:rotated?-e.clientX:e.clientY,top:box.scrollTop}
},true)
panel.addEventListener('pointermove',e=>{
 if(!swipe||swipe.id!==e.pointerId)return
 const dy=(rotated?-e.clientX:e.clientY)-swipe.start
 if(!swipe.drag&&Math.abs(dy)<6)return
 if(!swipe.drag){swipe.drag=true;panel.setPointerCapture(e.pointerId)}
 swipe.box.scrollTop=swipe.top-dy
},true)
for(const type of ['pointerup','pointercancel'])panel.addEventListener(type,e=>{
 if(swipe?.id===e.pointerId){if(swipe.drag)ignoreTap=performance.now()+220;swipe=null}
},true)
panel.addEventListener('click',e=>{
 if(e.detail&&performance.now()<ignoreTap){e.preventDefault();e.stopImmediatePropagation()}
},true)
