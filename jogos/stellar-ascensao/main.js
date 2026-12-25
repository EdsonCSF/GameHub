import {gear,ships,guns,pilots,skills,missions,level,stats,key,initial} from './data.js'
import {Battle} from './battle.js'
import {render,preload} from './render.js'
const panel=document.querySelector('section'),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let p=initial(),game,active=false,chosen=1,category='ship',saved=true,drag=null
try{Object.assign(p,JSON.parse(localStorage.getItem(key)))}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(p))}catch{saved=false}}
function screen(html,style=''){panel.className=style;panel.innerHTML=html;panel.scrollTop=0;drag=null}
const button=(id,title,style='')=>'<button class="'+style+'" data-id="'+id+'">'+title+'</button>'
const pic=id=>'<img class="full" src="art/'+id+'.webp">'
const back=button('home','‹ Menu')
const balance=()=>'<div class="row"><span>✦ LV '+level(p)+' • '+p.xp+' XP</span><span style="color:gold">◉ '+p.cash+'</span>'+(!saved?'Sem salvamento':'')+'</div>'
const ship=i=>'<div class="ship" style="background-image:url(art/s.webp);background-position:'+i%3*50+'% '+Math.floor(i/3)*100/3+'%"></div>'
function home(){
 active=false;game=null;ctx.clearRect(0,0,420,750)
 screen(balance()+'<img class="hero" src="art/menu.webp"><small>'+ships[p.ship]+' • '+guns[p.gun]+' • '+pilots[p.pilot]+'</small>'+button('map','Jogar • Fase '+p.stage,'gold')+
 '<div class="row">'+button('ship','Hangar')+button('pilot','Pilotos')+button('gun','Arsenal')+'</div>'+button('hub','Meleka Games')+' <small>v2.0.0</small>')
}
function hangar(){
 const list={ship:ships,pilot:pilots,gun:guns,...gear}[category],s=stats(p)
 screen('<div class="row">'+back+button('map','Missões')+'</div>'+balance()+
 '<div class="row">'+['ship','gun','pilot'].map((a,i)=>button(a,['Naves','Canhões','Pilotos'][i],category===a?'selected':'')).join('')+'</div>'+
 '<div class="row">'+Object.keys(gear).map((a,i)=>button(a,['Escudo','Drone','Motor'][i],category===a?'selected':'')).join('')+'</div>'+
 'PV '+s.hp+' • Vel. '+s.speed+' • Dano ×'+s.damage.toFixed(2)+'<br><small>'+pilots[p.pilot]+' • '+skills[p.pilot]+'</small>'+
 '<div class="grid">'+list.map((name,i)=>{
 const owned=p.owned.includes(category+i)
 return button('item'+i,(category==='ship'?ship(i):'')+name+'<br>'+(owned?p[category]===i?'✓ Em uso':'Equipar':'◉ '+i*100),p[category]===i?'selected':'')
 }).join('')+'</div>'+button('power',p.power===15?'Dano máximo':'Dano +12% • ◉ '+(p.power+1)*120)+
 '<p id="note">Toque para comprar e equipar</p>'+(category==='ship'?'':pic(category==='gun'?'guns':category==='pilot'?'pilots':'gear')))
}
function map(){
 screen('<div class="row">'+back+button('ship','Hangar')+'</div>'+pic('map')+button('start','Fase '+chosen+' • '+missions[(chosen-1)%6],'gold')+
 '<small>Setor '+Math.ceil(chosen/6)+' de 10 • Fases liberadas</small><div class="grid">'+Array.from({length:p.stage},(_,i)=>button('go'+(i+1),i+1,i+1===chosen?'selected':'')).join('')+'</div>')
}
const actions=['Dash','Bomba','Escudo','Especial']
function resume(){
 screen(button('pause','Ⅱ','pause')+'<div class="controls">'+actions.map((a,i)=>button('use'+i,a)).join('')+'</div>','flight')
 active=true
}
function pause(){
 if(!active)return
 active=false
 screen('<h2>Pausa</h2>Arraste para pilotar. Disparo automático.<br>Teclado WASD ou setas e teclas 1–4.'+button('resume','Continuar','gold')+back,'modal')
}
function finish(){
 active=false
 const won=game.end==='win',gain=won?105+chosen*6+game.kills*3:Math.min(45,game.kills*3)
 p.xp+=gain;p.cash+=gain*(p.ship===11||p.drone===2?1.25:1)|0
 if(won)p.stage=Math.min(60,Math.max(p.stage,chosen+1))
 save()
 screen('<h2>'+(won?chosen===60?'Galáxia salva':'Missão cumprida':'Nave destruída')+'</h2>Fase '+chosen+' • '+game.kills+' abates<br>+'+gain+' XP'+balance()+button(won&&chosen<60?'next':'start',won&&chosen<60?'Próxima fase':'Tentar de novo','gold')+button('ship','Hangar')+back,'modal')
}
panel.onclick=e=>{
 const a=e.target.closest('button')?.dataset.id
 if(!a)return
 if(a==='hub'){if(parent!==window)parent.postMessage({type:'meleka-home',game:'ascensao'},location.origin);else location.href='../../';return}
 if(a==='home')return home()
 if(a==='map'){chosen=p.stage;return map()}
 if(a.startsWith('go')){chosen=+a.slice(2);return map()}
 if(['ship','gun','pilot',...Object.keys(gear)].includes(a)){category=a;return hangar()}
 if(a==='power'||a.startsWith('item')){
  let i=+a.slice(4),id=category+i,cost=a==='power'?(p.power+1)*120:p.owned.includes(id)?0:i*100
  if(a==='power'&&p.power>=15)return
  if(p.cash<cost){document.querySelector('#note').textContent='Faltam '+(cost-p.cash)+' moedas';return}
  p.cash-=cost
  if(a==='power')p.power++
  else{if(cost)p.owned.push(id);p[category]=i}
  save();return hangar()
 }
 if(a==='next')chosen++
 if(a==='next'||a==='start'){game=new Battle(p,chosen);return resume()}
 if(a==='pause')return pause()
 if(a==='resume')return resume()
 if(a.startsWith('use'))game.skill(+a.slice(3))
 if(a.startsWith('card')){
  if(a==='card0')game.extra++
  if(a==='card1')game.shield=100
  if(a==='card2')game.damage*=1.4
  resume()
 }
}
canvas.onpointerdown=e=>{
 if(!active)return
 canvas.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY}
}
canvas.onpointermove=e=>{
 if(!active||drag?.id!==e.pointerId)return
 const k=510/canvas.clientWidth,d=game.target
 d.x=Math.min(396,Math.max(24,d.x+k*(e.clientX-drag.x)))
 d.y=Math.min(608,Math.max(95,d.y+k*(e.clientY-drag.y)))
 drag.x=e.clientX;drag.y=e.clientY
}
canvas.onlostpointercapture=()=>drag=null
const keys=new Set()
window.onkeydown=e=>{
 if(!active)return
 keys.add(e.key.toLowerCase())
 if(e.key==='Escape')pause()
 if(/^[1-4]$/.test(e.key))game.skill(+e.key-1)
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
window.onblur=()=>{keys.clear();pause()}
document.onvisibilitychange=()=>{if(document.hidden)pause()}
let last=0,acc=0
function frame(now){
 requestAnimationFrame(frame)
 acc+=Math.min(.1,(now-last)/1000);last=now
 if(!active){acc=0;return}
 const held=(a,b)=>Number(keys.has(a)||keys.has(b))
 while(acc>=1/60){
  let d=game.target
  d.x=Math.max(24,Math.min(396,d.x+7*(held('d','arrowright')-held('a','arrowleft'))))
  d.y=Math.max(95,Math.min(608,d.y+7*(held('s','arrowdown')-held('w','arrowup'))))
  game.tick(1/60);acc-=1/60
 }
 render(ctx,game)
 panel.querySelectorAll('.controls button').forEach((btn,i)=>{
  const txt=actions[i]+(game.cool[i]?' '+Math.ceil(game.cool[i])+'s':'')
  if(btn.textContent!==txt)btn.textContent=txt
 })
 if(game.end)return finish()
 if(game.time>11&&!game.card){
  active=false;game.card=true
  screen('<h2>Melhoria da missão</h2>'+button('card0','Disparo extra')+button('card1','Escudo completo')+button('card2','Dano +40%'),'modal')
 }
}
preload().then(()=>{home();requestAnimationFrame(frame)}).catch(()=>screen('Falha ao abrir o hangar. '+button('reload','Recarregar')))
panel.addEventListener('click',e=>{if(e.target.dataset.id==='reload')location.reload()})
