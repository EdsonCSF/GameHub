// Projeto de Era: do Nv. 7 em diante cada era pede um projeto. A colônia toca o dela
// sozinha, devagar (economy.js). O jogador pode preparar o planeta e pagar um projeto
// rápido, que avança só com o jogo aberto. Níveis já alcançados continuam valendo.
const FREE_ERA=5; // índice do Nv. 6
const ERA_SPARE=1.15; // a população para um pouco acima da meta até o projeto terminar
const eraPass=c=>Math.max(FREE_ERA,c.peakEra||0,c.eraPass||0);
const earnedEra=c=>Math.max(c.peakEra||0,c.eraPass||0);
// Abaixo do Nv. 7 só há projeto quando a era pede vassalos e a colônia não tem.
function eraGated(c){
 const n=stageIndexOf(c)+1,st=STAGES[n];
 if(!st||n<=earnedEra(c))return false;
 return n>FREE_ERA||!!st.requiresVassals&&activeVassals(c)<st.requiresVassals;
}
const activeVassals=c=>(c.vassalIds||[]).filter(id=>{const v=state.colonies.find(x=>x.id===id);return isAliveColony(v)&&v.vassalRole!=='bridge'}).length;
function eraCeiling(c){
 const next=STAGES[Math.max(stageIndexOf(c),eraPass(c))+1];
 return next?Math.floor(next.minPop*ERA_SPARE):Infinity;
}
// Guerra e itens também respeitam o limite da era. Quem já passou dele não perde ninguém.
function gainPeople(c,n){
 c.population=Math.max(c.population,Math.min(eraCeiling(c),c.population+n));
}
function eraPlan(c){
 const n=stageIndexOf(c)+1,k=Math.max(0,n-FREE_ERA-1),next=STAGES[n];
 const cost=Math.round(40000*Math.pow(1.5,k)/1000)*1000;
 return {n,next,cost,turns:Math.min(300,40+20*k),care:Math.min(10,3+Math.floor(k/2)),
  vassals:Math.max(0,...STAGES.slice(0,n+1).map(s=>s.requiresVassals||0))};
}
// Cada apoio, obra, comboio, item ou tratado neste planeta conta como preparação.
// Também adianta 4% do projeto que a colônia já toca sozinha.
function careFor(c){
 c.care=(c.care||0)+1;
 if(c.eraAuto)c.eraAuto.p+=autoTurns(c.eraAuto.n)*.04;
}
function eraChecks(c){
 const p=eraPlan(c),v=activeVassals(c);
 return [
  [c.population>=p.next.minPop,'População',nexusNumber(c.population)+' / '+nexusNumber(p.next.minPop)],
  [climate(c)>=45,'Afinidade',climate(c)+'% / 45%'],
  [survey(c).short<2,'Abastecimento',survey(c).short<2?'em dia':'em falta'],
  ...(p.vassals?[[v>=p.vassals,'Vassalos ativos',v+' / '+p.vassals]]:[]),
  [(c.care||0)>=p.care,'Suas ações neste planeta',Math.min(c.care||0,p.care)+' / '+p.care],
  [state.credits>=p.cost,'Créditos',nexusNumber(state.credits)+' / '+nexusNumber(p.cost)]
 ];
}
const eraBusy=()=>state.colonies.find(c=>c.eraWork&&isAliveColony(c));
function eraPause(c){
 if(c.famine?.told)return 'fome';
 if(fronts(c).length)return 'guerra';
 if(blocked(c))return 'habitat ou abastecimento';
 if(activeVassals(c)<eraPlan(c).vassals)return 'faltam vassalos';
 if(c.population<STAGES[c.eraWork.n].minPop*.8)return 'população caiu';
 return '';
}
function startEra(c){
 if(!isAliveColony(c)||!eraGated(c)||c.eraWork)return false;
 const other=eraBusy();
 if(other){showToast('Já há um Projeto de Era em '+other.name,'danger');playErrorSound();return false}
 if(eraChecks(c).some(x=>!x[0])){showToast('Ainda faltam requisitos','danger');playErrorSound();return false}
 const p=eraPlan(c);
 state.credits-=p.cost;c.care=0;delete c.eraAuto;
 c.eraWork={n:p.n,left:p.turns,total:p.turns};
 addLog('🏗️ Projeto de Era iniciado em '+c.name+': '+p.next.name+'.','tech',[c],'growth');
 signalAt(c.x,c.y,'Projeto de Era','#ffd46b');
 showToast('Projeto de Era iniciado • '+c.name,'success');playSendSound();
 saveSilent();updateUI();
 return true;
}
// Chamado só pelo turno com o jogo aberto. Offline o projeto espera.
function advanceEras(){
 for(const c of state.colonies){
  const w=c.eraWork;
  if(!w)continue;
  if(!isAliveColony(c)){delete c.eraWork;continue}
  // A colônia pode ter perdido níveis durante a obra; o projeto segue valendo para a era paga.
  if(eraPause(c)||--w.left>0)continue;
  c.eraPass=w.n;delete c.eraWork;
  addMilestone('🏗️','Projeto de Era concluído em '+c.name+': '+STAGES[w.n].name,'stage');
  showToast('Projeto de Era concluído • '+c.name,'success');
 }
}
function eraStatus(c){
 if(c.eraWork){
  const w=c.eraWork,why=eraPause(c);
  return 'Projeto de Era '+Math.floor((1-w.left/w.total)*100)+'%'+(why?' · pausado: '+why:' · '+w.left+' turnos');
 }
 if(!eraGated(c)||c.population<eraPlan(c).next.minPop)return '';
 const a=c.eraAuto;
 return a?'Projeto próprio '+Math.floor(a.p/autoTurns(a.n)*100)+'% · cerca de '+nexusNumber(Math.ceil((autoTurns(a.n)-a.p)/Math.max(.1,autoSpeed(c))))+' turnos':'Meta atingida · projeto próprio parado pelo habitat';
}
function eraCard(c){
 if(!eraGated(c)&&!c.eraWork)return '';
 if(c.eraWork){
  const w=c.eraWork,why=eraPause(c);
  return '<article class="eraCard"><h4>Projeto de Era · '+STAGES[w.n].name+'</h4><progress value="'+(w.total-w.left)+'" max="'+w.total+'"></progress><p>'+(why?'Pausado: '+why+'.':'Faltam '+w.left+' turnos.')+' Avança só com o jogo aberto.</p></article>';
 }
 const p=eraPlan(c),checks=eraChecks(c),other=eraBusy(),miss=checks.filter(x=>!x[0]).length;
 return '<article class="eraCard"><h4>Projeto de Era · Nv. '+(p.n+1)+' '+p.next.name+'</h4>'+
  checks.map(([ok,name,val])=>'<div class="eraRow '+(ok?'ok':'no')+'"><span>'+(ok?'✓ ':'• ')+name+'</span><b>'+val+'</b></div>').join('')+
  (c.eraAuto?'<p><b>'+eraStatus(c)+'.</b> Cada ação sua adianta 4%. Vassalos em falta e guerra atrasam.</p><h4>Acelerar</h4>':'')+
  '<p>Apoios, obras, comboios e tratados neste planeta contam como ações. São '+p.turns+' turnos com o jogo aberto; fome e guerra pausam.</p>'+
  '<button class="go" data-era="'+c.id+'" '+(miss||other?'disabled':'')+'>'+(other?'Projeto em andamento em '+nexusEscape(other.name):miss?'Falta'+(miss>1?'m ':' ')+miss+(miss>1?' requisitos':' requisito'):'Iniciar por '+nexusNumber(p.cost)+' cr.')+'</button></article>';
}
