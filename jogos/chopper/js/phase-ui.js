import { asset } from './art.js';
const briefs=['Proteja a casa enquanto a família começa o dia.','A casa fica mais movimentada e surgem novos perigos.','O quintal entra na rotina do Chopper.','Mais itens ao mesmo tempo, menos tempo para reagir.','O Chopper fica mais rápido e fareja mais longe.','O último desafio junta todos os tipos de perigos.'];
export function isUnlocked(phase,save) { return phase.reqXP===0 || save.stats.done>=phase.id-1; }
export function paintPhases(grid,phases,save,start){
 grid.replaceChildren();
 for(const p of phases){
   const unlocked=isUnlocked(p,save), stars=save.stars[p.id]||0;
   const b=document.createElement('button');b.type='button';b.className='trail-card'+(unlocked?'':' trail-locked');
   b.disabled=!unlocked;
   const m=Math.floor(p.dur/60),s=p.dur%60;
   b.innerHTML='<div class="trail-art"><img alt="" src="'+asset('fase-'+p.id+'.webp')+'"><span class="trail-number">'+String(p.id).padStart(2,'0')+'</span></div>'+
     '<div class="trail-info"><strong>'+p.name+'</strong><small>'+briefs[p.id-1]+'</small>'+
     '<span class="trail-meta"><span>'+m+':'+String(s).padStart(2,'0')+'</span><span class="trail-status">'+(unlocked?(stars?stars+'/3 estrelas':'Disponível'):'Bloqueada')+'</span></span></div>';
   b.setAttribute('aria-label',p.name+', '+(unlocked?'fase disponível':'conclua as fases anteriores'));
   if(unlocked)b.onclick=()=>start(p.id);
   grid.append(b);
 }
}
