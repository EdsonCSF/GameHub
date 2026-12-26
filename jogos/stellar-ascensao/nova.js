import {cue} from './audio.js?v=28'
import {colors,ships,guns} from './data.js?v=28'

export const rites = [
 ['Estrela dupla',0,'Rajada dupla em todos os alvos'],
 ['Lança de luz',0,'Feixe concentrado no alvo mais forte'],
 ['Blecaute',0,'Atrasa o disparo do alvo'],
 ['Horizonte',2,'Atrai a esquadra para o centro'],
 ['Enxame guiado',1,'Quatro salvas contra a frota'],
 ['Tempestade',0,'Eletricidade salta entre os alvos'],
 ['Zero absoluto',0,'Congela os propulsores inimigos'],
 ['Chuva quântica',2,'Seis pulsos de partículas'],
 ['Aniquilação',2,'Impacto único com dano ampliado'],
 ['Supernova',1,'Incendeia os alvos por dois segundos'],
 ['Martelo orbital',1,'Dois disparos de alta potência'],
 ['Órbita cortante',2,'Cortes sucessivos que atingem as asas']
]
export const paths=['Artilharia','Bastião','Impulso']
export const mastery=p=>Math.min(5,Math.floor((p.master?.[p.ship]||0)/6))
export const path=p=>p.paths?.[p.ship]??0
export function tactics(p){
 const k=mastery(p), r=rites[p.gun], i=path(p)
 const effects=['+'+(10+k*3)+'% de dano no especial','Defesa perfeita por '+(0.65+k*.05).toFixed(2)+' s e +15% de escudo ao rebater','−'+(14+3*k)+'% no tempo de recarga do Dash']
 return '<div class="bar"><button data-id="build">‹ Hangar</button><b>DOUTRINAS</b><strong>'+ships[p.ship]+'</strong></div>'+
 '<h2>Patente '+(k+1)+' / 6</h2><small>'+(k===5?'Patente máxima':(p.master?.[p.ship]||0)+' / '+(k+1)*6+' vitórias com esta nave para subir de patente')+'</small>'+
 paths.map((s,j)=>'<button class="doctrine '+(i===j?'selected':'')+'" data-id="path'+j+'"><i style="background-position: 0 '+[33.333,0,66.667][j]+'%"></i><span>'+s+(j===i?' • Ativa':'')+'<small>'+effects[j]+'</small></span></button>').join('')+
 '<article><strong>'+guns[p.gun]+' • '+r[0]+'</strong><p>'+r[2]+'. O especial também acelera seus tiros por 3,5 s.</p></article>'+
 '<p>Ative o escudo até '+(i===1?.65+k*.05:.45).toFixed(2)+' s antes do impacto para devolver projéteis. Destrua os orbes inimigos com tiros ou devolva com o escudo.</p><small>Cada 3 abates seguidos dão +4% de dano aos tiros, até 20%. Um impacto encerra a série.</small>'
}
export function init(m){
 m.path=path(m.p)
 m.patent=mastery(m.p)
 if(m.path===2)m.dash*=.86-.03*m.patent
 m.parries=0;m.stops=0;m.orbs=[];m.guardUntil=-1;m.nextOrb=4
}
export function reflect(m,r){
 if(m.guardUntil<m.time || Math.hypot(m.x-r.x,m.y-r.y)>46)return false
 const target=m.boss||m.enemies.find(e=>e.hp>0&&e.y<m.y)
 const a=target?Math.atan2(target.x-r.x,Math.max(10,r.y-target.y)):0
 m.shots.push({x:r.x,y:r.y,vx:540*Math.sin(a),vy:-540*Math.cos(a),g:7,d:m.dps*(r.orb?1.3:.54),hit:new Set(),reflected:true,auto:target})
 if(m.path===1)m.shield=Math.min(m.capacity,m.shield+.15*m.capacity)
 m.parries++;m.counter=m.time+.72;m.inv=Math.max(m.inv,.15)
 m.burst(r.x,r.y,'#8cffff',14);cue(0)
 return true
}
export function cast(m){
 const g=m.p.gun
 m.cast={g,age:0,next:0,total:0,count:[2,1,1,1,4,3,1,6,1,1,2,4][g]}
 m.inv=Math.max(m.inv,.65)
 cue(1,rites[g][1])
}
function impact(m,o,g,d){
 o.hp-=d;m.hit(o,d);m.cast.total+=d
 if(o===m.boss)m.lastGun=g
 else o.lastGun=g
 if(g===2)o.fire+=1.7
 if(g===6){o.slow=m.time+3;o.fire+=1;if(o===m.boss)o.timer=(o.timer??2.5)+1}
 if(g===3&&o!==m.boss)o.start=210
 if(g===9){o.burn=m.time+2;o.heat=.15*d}
 if(g===11&&o.wings)o.wings.forEach((v,i)=>{if(v>0){o.wings[i]-=d*.28;if(o.wings[i]<=0){m.emitFx('wing',o.x+(i-.5)*o.size*.6,o.y,g);o.hp-=o.max*.08}}})
 m.burst(o.x,o.y,colors[g],10);m.emitFx('nova',o.x,o.y,g)
}
export function combat(m,dt){
 const b=m.boss, t=m.time, s=m.cast
 if(b&&t>=m.nextOrb){
   m.nextOrb=t+(m.mode===5?6.4:8.2)-Math.min(1.6,m.ai*.32)
   const type=m.bossId%3
   m.orbs.push({orb:true,type,x:b.x,y:b.y+22,age:0,hp:Math.ceil(m.dps*.27+Math.min(24,m.lv*.35)),target:m.x,ty:m.y})
   cue(2,type)
 }
 m.orbs=m.orbs.filter(o=>{
   if(o.hp<=0)return false
   o.age+=dt
   if(o.age<.93){o.x=b.x;o.y=b.y+22;return true}
   if(o.vy==null){
     const angle=Math.atan2(o.target-o.x,Math.max(100,o.ty-o.y))
     o.vx=Math.sin(angle)*200;o.vy=Math.cos(angle)*200
     cue(3,o.type)
   }
   o.x+=o.vx*dt;o.y+=o.vy*dt
   if(reflect(m,o))return false
   if(Math.hypot(m.x-o.x,m.y-o.y)<28){
     if(!m.rush&&m.inv<=0){
       m.hurt()
       if(o.type===1)m.ignite=t+2
       if(o.type===0)m.frozen=t+1.25
       if(o.type===2)m.shield=Math.max(0,m.shield-10)
     }
     m.emitFx('nova',o.x,o.y,9);return false
   }
   return o.y<780&&o.x>-30&&o.x<450&&o.hp>0
 })
 if(m.ignite>t&&!m.rush)m.hp-=m.max*.02*dt
 const targets=m.enemies.filter(o=>o.y>=55&&o.hp>0)
 if(b)targets.unshift(b)
 for(const o of targets)if(o.burn>t)o.hp-=o.heat*dt
 if(!s)return
 s.age+=dt
 if(s.next<s.count&&s.age>=.62+s.next*.64/s.count){
   const g=s.g
   const dmg=m.damage*(m.p.pilot===2?165:100)*(m.path===0?1.1+.03*m.patent:1)/s.count
   if(g===1)targets.sort((x,y)=>y.hp-x.hp).splice(1)
   for(const o of targets){
     impact(m,o,g,dmg*(g===1?1.52:g===8?1.24:g===10?1.15:1))
     if(g===5)m.chain.push({x:m.x,y:m.y,a:o.x,b:o.y,t:.2})
   }
   m.red=[];s.next++;cue(4,rites[g][1]);m.kick=.12
 }
 if(s.age>=1.72)m.cast=null
}
