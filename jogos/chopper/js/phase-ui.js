import { asset } from './art.js?v=3.2.1';
const briefs=['Proteja a casa no começo do dia.','A família volta com novos perigos.','De olho no que cai no quintal!','Menos tempo, mais bagunça.','Chopper fareja mais longe.','Todos os perigos de uma vez.'];
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9z"/></svg>';
const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0110 0v3M6 10h12a2 2 0 012 2v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7a2 2 0 012-2zm6 4v3"/></svg>';
export function isUnlocked(phase,save) { return phase.reqXP===0 || save.stats.done>=phase.id-1; }
export function paintPhases(grid,phases,save,start){
  grid.replaceChildren();
  const next=phases.find(p=>isUnlocked(p,save) && !(save.stars[p.id]||0));
  for(const p of phases){
    const unlocked=isUnlocked(p,save), stars=save.stars[p.id]||0;
    const b=document.createElement('button');b.type='button';b.className='trail-card'+(unlocked?'':' trail-locked')+(next===p?' trail-next':'');
    b.dataset.phase=String(p.id);
    b.disabled=!unlocked;
    const m=Math.floor(p.dur/60),s=p.dur%60;
    const timing=m+':'+String(s).padStart(2,'0');
    const status=unlocked?(stars?'Jogar de novo':'Jogar'):'Bloqueada';
    const badges=unlocked?'<span class="trail-stars" aria-label="'+stars+' de 3 estrelas">'+[1,2,3].map(n=>'<i class="'+(n<=stars?'earned':'')+'">'+STAR+'</i>').join('')+'</span>':'<span class="trail-lock" aria-hidden="true">'+LOCK+'</span>';
    b.innerHTML='<div class="trail-art"><img alt="" src="'+asset('fase-'+p.id+'.webp')+'"><span class="trail-number">'+p.id+'</span><span class="trail-timer" aria-label="Duração '+m+' minutos e '+s+' segundos">'+timing+'</span></div>'+
      '<div class="trail-info"><strong>'+p.name+'</strong><small>'+briefs[p.id-1]+'</small>'+
      '<span class="trail-meta">'+badges+'<span class="trail-status">'+status+'</span></span></div>';
    b.setAttribute('aria-label','Fase '+p.id+', '+p.name+', '+status+(unlocked?', '+stars+' de 3 estrelas':''));
    if(unlocked)b.onclick=()=>start(p.id);
    grid.append(b);
  }
}
