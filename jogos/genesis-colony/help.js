// Bolinha vermelha: mostra onde o planeta precisa do jogador.
// k: setor do painel (0 Evolução, 1 Pesquisa, 2 Força, 3 Habitat).
let helpCache=new Map();
function helpReasons(c){
 if(!state||!isAliveColony(c))return [];
 let r=helpCache.get(c.id);
 if(r)return r;
 r=[];
 const e=survey(c),food=nexusColonyEconomy(c),next=STAGES[stageIndexOf(c)+1],grown=next&&c.population>=next.minPop;
 if(c.famine?.told||food.net<0&&food.cover<30)r.push({k:3,text:'comida acabando'});
 if(e.short)r.push({k:3,text:'falta '+e.needs.filter(i=>e.stock[i]<demand(c)).map(i=>GOODS[i]).join(' e ')});
 if(climate(c)<45&&grown)r.push({k:3,text:'habitat impede a evolução'});
 if(c.population>=housing(c)*.97&&c.housing<eraCeiling(c)&&c.resources.materials<homePlan(c).mat)r.push({k:0,text:'sem material para moradias'});
 if(grown&&eraGated(c)&&!c.eraWork&&!eraBusy()&&!blocked(c)&&state.credits>=eraPlan(c).cost&&(favoriteColonyIds.has(c.id)||c.id===leaderId))r.push({k:0,text:'pronto para acelerar a era'});
 if(fronts(c).length)r.push({k:2,text:'em guerra'});
 if((state.manualLoans||state.noLoans)&&loanRequest(state,c))r.push({k:0,text:'pedido de crédito',loan:true});
 helpCache.set(c.id,r);
 return r;
}
function topTen(){
 return aliveColonies().sort((a,b)=>stageIndexOf(b)-stageIndexOf(a)||b.techs.length-a.techs.length||b.population-a.population||String(a.id).localeCompare(String(b.id))).slice(0,10);
}
// Só cabe um projeto pago por vez: a sugestão aparece nos favoritos e no líder.
let watched=new Set(),leaderId=null;
function setDot(el,n){
 if(!el)return;
 const v=n?String(n):'';
 if((el.dataset.dot||'')!==v){if(v)el.dataset.dot=v;else delete el.dataset.dot}
}
function refreshHelp(){
 helpCache=new Map();
 if(!state)return;
 const favs=aliveColonies().filter(c=>favoriteColonyIds.has(c.id)),top=topTen();
 leaderId=top[0]?.id;
 watched=new Set([...favs,...top].map(c=>c.id));
 const count=list=>list.filter(c=>helpReasons(c).length).length;
 const f=count(favs),t=count(top),all=count([...new Set([...favs,...top])]);
 setDot(document.querySelector('#tabs [data-tab=favorites]'),f);
 setDot(document.querySelector('#tabs [data-tab=orders]'),all);
 setDot(document.querySelector('[data-orbit=fav]'),f);
 setDot(document.querySelector('[data-orbit=top]'),t);
}
// Painel do planeta aberto: um ponto em cada setor que pede atenção.
function dotPanel(c){
 const r=helpReasons(c);
 for(let i=0;i<4;i++)setDot(document.querySelector('#slice'+i+' small'),r.filter(x=>x.k===i&&!x.loan).length);
 setDot(document.getElementById('ringLoans'),r.some(x=>x.loan)?1:0);
}
function helpList(){
 const live=aliveColonies().filter(c=>watched.has(c.id)&&helpReasons(c).length)
  .sort((a,b)=>Number(favoriteColonyIds.has(b.id))-Number(favoriteColonyIds.has(a.id))||helpReasons(b).length-helpReasons(a).length);
 return '<h4>Precisam de ajuda · favoritos e Top 10</h4>'+(live.map(c=>{
  const r=helpReasons(c);
  return '<button class="helpRow" data-manage="'+c.id+'" data-sector="'+r[0].k+'"'+(r[0].loan?' data-loan="1"':'')+'><b>'+(favoriteColonyIds.has(c.id)?'★ ':'')+nexusEscape(c.name)+'</b><span>'+r.map(x=>nexusEscape(x.text)).join(' · ')+'</span></button>';
 }).join('')||'<p>Tudo em ordem por aqui.</p>');
}
