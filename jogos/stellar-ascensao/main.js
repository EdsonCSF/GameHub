import {audio,sound} from './audio.js'
import {cards,goals,reward} from './upgrades.js'
import {regions,attacks} from './encounters.js'
import {bosses} from './data.js'
import {gear,ships,guns,pilots,skills,missions,level,stats,key,initial} from './data.js'
import {Battle} from './battle.js?v=2.1.0'
import {render,preload} from './render.js?v=2.1.0'
const panel=document.querySelector('section'),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let practice=false,options=[]
let p=initial(),game,active=false,chosen=1,category='ship',saved=true,drag=null
try{Object.assign(p,JSON.parse(localStorage.getItem(key)))}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(p))}catch{saved=false}}
function screen(html,style=''){panel.className=style;panel.innerHTML=html;panel.scrollTop=0;drag=null}
const button=(id,title,style='')=>'<button class="'+style+'" data-id="'+id+'">'+title+'</button>'
function icon(type,i){
 if(type==='ship')return ship(i)
 const face=type==='pilot',n=i+({shield:12,drone:16,motor:20}[type]||0)
 return '<div class="part '+(face?'portrait':'')+'" style="background-position:'+n%4*100/3+'% '+Math.floor(n/4)*(face?100:20)+'%"></div>'
}
const pic=id=>'<img class="full" src="art/'+id+'.webp">'
const back=button('home','‹ Menu')
const balance=()=>'<div class="row"><span>✦ LV '+level(p)+' • '+p.xp+' XP</span><span style="color:gold">◉ '+p.cash+'</span>'+(!saved?'Sem salvamento':'')+'</div>'
const ship=i=>'<div class="ship" style="background-image:url(art/s.webp);background-position:'+i%3*50+'% '+Math.floor(i/3)*100/3+'%"></div>'
function home(){
 practice=false;active=false;game=null;ctx.clearRect(0,0,420,750)
 const sector=Math.floor((p.stage-1)/6)
 screen('<header>'+icon('pilot',p.pilot)+balance()+'</header>'+
 '<div class="dock" style="background-position:'+sector%2*100+'% '+Math.floor(sector/2)*25+'%">'+
 '<div class="logo"></div>'+ship(p.ship)+'<div class="name">'+ships[p.ship]+' • '+guns[p.gun]+' • '+pilots[p.pilot]+'</div></div>'+
 button('map','Jogar • Fase '+p.stage,'gold')+
 '<div class="row">'+button('ship',icon('ship',p.ship)+'Hangar')+button('pilot',icon('pilot',p.pilot)+'Pilotos')+button('gun',icon('gun',p.gun)+'Arsenal')+'</div>'+
 '<div class="row">'+button('training','Treino')+button('goals','Medalhas')+button('sound',p.muted?'Som OFF':'Som ON')+'</div>'+button('hub','Meleka Games')+' <small>v2.1.0</small>','home')
}
function training(){
 screen(back+'<h2>Treino de chefes</h2><small>Teste livre • Sem XP, moedas ou avanço</small><div class="duo">'+bosses.map((name,i)=>button('boss'+i,'<div class="boss" style="background-position:'+i%2*100+'% '+Math.floor(i/2)*25+'%"></div>'+name+'<br><small>'+attacks[i]+'</small>')).join('')+'</div>')
}
const details={
 pilot:skills,
 shield:['Absorve dano','Começa com 100','Rebate no chefe','−35% de dano'],
 drone:['Intercepta tiros','Repara o casco','Atrai itens','Dispara mísseis'],
 motor:['Padrão','+35 velocidade','Dash em 3 s','+60 velocidade'],
 gun:['Tiro duplo','Rajada rápida','Atrasa disparos','Atrai inimigos','Busca alvos','Raio em cadeia','Desacelera','Perfura','Explode em área','Leque solar','Tiro pesado','Retorna']
}
function hangar(){
 practice=false
 const list={ship:ships,pilot:pilots,gun:guns,...gear}[category],s=stats(p)
 screen('<div class="row">'+back+button('map','Missões')+'</div>'+balance()+
 '<div class="row">'+['ship','gun','pilot'].map((a,i)=>button(a,['Naves','Canhões','Pilotos'][i],category===a?'selected':'')).join('')+'</div>'+
 '<div class="row">'+Object.keys(gear).map((a,i)=>button(a,['Escudo','Drone','Motor'][i],category===a?'selected':'')).join('')+'</div>'+
 'PV '+s.hp+' • Vel. '+s.speed+' • Dano ×'+s.damage.toFixed(2)+'<br><small>'+pilots[p.pilot]+' • '+skills[p.pilot]+'</small>'+
 '<div id="note">Toque para comprar e equipar</div><div class="grid">'+list.map((name,i)=>{
 const owned=p.owned.includes(category+i)
 return button('item'+i,icon(category,i)+name+'<br>'+(details[category]?'<span class="hint">'+details[category][i]+'</span>':'')+(owned?p[category]===i?'✓ Em uso':'Equipar':'◉ '+i*100),p[category]===i?'selected':'')
 }).join('')+'</div>'+button('power',p.power===15?'Dano máximo':'Dano +12% • ◉ '+(p.power+1)*120)+
 ''+(category==='ship'?'':pic(category==='gun'?'guns':category==='pilot'?'pilots':'gear')))
}
function map(){
 practice=false
 const z=Math.floor((chosen-1)/6)
 screen('<div class="row">'+back+button('ship','Hangar')+'</div>'+'<div class="galaxy">'+pic('map')+regions.map((r,i)=>'<button aria-label="'+r+'" data-id="zone'+i+'" class="zone '+(z===i?'current':'')+'" style="bottom:'+i*9.6+'%;left:'+(i%2?50:0)+'%">'+(p.stage<i*6+1?'🔒':'')+'</button>').join('')+'</div><small id="zone">'+regions[z]+' • '+bosses[z]+'</small>'+button('start','Fase '+chosen+' • '+missions[(chosen-1)%6],'gold')+
 '<small>Setor '+Math.ceil(chosen/6)+' de 10 • Fases liberadas</small><div class="grid">'+Array.from({length:Math.min(6,p.stage-z*6)},(_,i)=>{const n=z*6+i+1;return button('go'+n,n+' '+('★'.repeat(p.stars?.[n]||0)),n===chosen?'selected':'')}).join('')+'</div>')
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
 const won=game.end==='win'
 if(practice)return screen('<h2>Treino • '+(won?'Vitória':'Derrota')+'</h2>'+bosses[game.z]+' • '+Math.floor(game.time)+' s'+button('start','Repetir','gold')+button('training','Outros chefes')+back,'modal')
 const {xp,cash,medals}=reward(p,game)
 save()
 screen('<h2>'+(won?chosen===60?'Galáxia salva':'Missão cumprida':game.base<=0?'Base destruída':'Nave destruída')+'</h2>'+
 (won?'★'.repeat(p.stars[chosen]):'')+'<br>Fase '+chosen+' • '+game.kills+' abates • Sequência '+game.best+'<br>+'+xp+' XP • +'+cash+' moedas<br>'+medals.join(' • ')+balance()+button(won&&chosen<60?'next':'start',won&&chosen<60?'Próxima fase':'Tentar de novo','gold')+button('ship','Hangar')+back,'modal')
}
panel.onclick=e=>{
 const a=e.target.closest('button')?.dataset.id
 if(!a)return
 if(a==='sound'){p.muted=!p.muted;save();audio(!p.muted);return home()}
 if(a==='training')return training()
 if(a==='goals')return screen(back+'<h2>Medalhas</h2><small>150 moedas por conquista • Receba ao encerrar a missão</small>'+goals.map(([n,d],i)=>'<p class="award">'+(p.medals?.includes(i)?'🏅':'◇')+' '+n+'<br><small>'+d+'</small></p>').join(''))
 if(a.startsWith('zone')){
  const z=+a.slice(4)
  if(z*6+1>p.stage){document.querySelector('#zone').textContent='Vença a fase '+z*6+' para liberar este setor';return}
  chosen=Math.min(p.stage,z*6+6);return map()
 }
 if(a.startsWith('boss')){practice=true;chosen=(+a.slice(4)+1)*6;audio(!p.muted);game=new Battle(p,chosen);return resume()}
 if(a==='hub'){if(parent!==window)parent.postMessage({type:'meleka-home',game:'ascensao'},location.origin);else location.href='../../';return}
 if(a==='home')return home()
 if(a==='map'){chosen=p.stage;return map()}
 if(/^go[0-9]/.test(a)){chosen=+a.slice(2);return map()}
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
 if(a==='next'||a==='start'){audio(!p.muted);game=new Battle(p,chosen);return resume()}
 if(a==='pause')return pause()
 if(a==='resume')return resume()
 if(a.startsWith('use'))game.skill(+a.slice(3))
 if(a.startsWith('card')){
  cards[options[+a.slice(4)]][2](game)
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
 const elapsed=Math.min(.1,(now-last)/1000);acc+=elapsed;last=now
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
  btn.style.opacity=game.cool[i]?'.55':'1'
  if(btn.textContent!==txt)btn.textContent=txt
 })
 if(game.end){
  if(game.boss&&game.end==='win'||game.hp<=0){
   if(!game.outro){sound(1,.78);screen('','flight')}
   game.outro=(game.outro||0)+elapsed
   if(game.outro<1.95)return
  }
  return finish()
 }
 if((game.boss||game.duration-game.time>3)&&game.time>10+14*(game.card||0)){
  active=false;game.card=(game.card||0)+1
  options=[0,1,2,3,4,5,6,7]
  for(let i=7;i>0;i--){
   let j=Math.floor(Math.random()*(i+1))
   ;[options[i],options[j]]=[options[j],options[i]]
  }
  screen('<h2>Melhoria da missão</h2>'+options.slice(0,3).map((id,i)=>button('card'+i,cards[id][0]+'<br><small>'+cards[id][1]+'</small>')).join(''),'modal')
 }
}
preload().then(()=>{home();requestAnimationFrame(frame)}).catch(()=>screen('Falha ao abrir o hangar. '+button('reload','Recarregar')))
panel.addEventListener('click',e=>{if(e.target.dataset.id==='reload')location.reload()})
