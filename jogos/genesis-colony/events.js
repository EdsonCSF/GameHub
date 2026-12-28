// Acontecimentos do Genesis Colony: bons, ruins e de vários planetas ao mesmo tempo.
// Efeito passageiro: c.fx=[{id,end,...multiplicadores}], onde end é a idade (c.age) em que termina.
// Saves antigos não têm c.fx nem state.recentEvents, e continuam valendo.
const FX_NAMES={
 seca:'Seca',lavoura:'Lavoura infestada',incendio:'Rescaldo do incêndio',frio:'Congelamento dos reatores',apagao:'Apagão',
 solar:'Tempestade solar',virus:'Vírus digital',greve:'Greve geral',
 fertil:'Solo fértil',jazida:'Nova jazida',energia:'Energia limpa',bebes:'Onda de nascimentos',alinhamento:'Alinhamento estelar',
 safra:'Safra de ouro',vacina:'Imunidade a epidemias'
};
const activeFx=c=>(c.fx||[]).filter(f=>f.end>c.age);
const hasFx=(c,id)=>activeFx(c).some(f=>f.id===id);
function fxMult(c,key){
 let m=1;
 if(c.fx?.length)for(const f of c.fx)if(f.end>c.age&&f[key])m*=f[key];
 return m;
}
function addFx(c,id,turns,mult={}){
 c.fx=activeFx(c).filter(f=>f.id!==id);
 c.fx.push({id,end:c.age+turns,...mult});
}
function fxList(c){
 return activeFx(c).map(f=>{
  const good=GOOD_FX.has(f.id);
  return '<div class="fxRow '+(good?'good':'bad')+'">'+eventIcon(f.id)+'<b>'+FX_NAMES[f.id]+'</b><span>'+(f.end-c.age)+' turnos</span></div>';
 }).join('');
}
const GOOD_FX=new Set(['fertil','jazida','energia','bebes','alinhamento','safra','vacina']);

const evNum=n=>nexusNumber(Math.max(0,Math.floor(n)));
const folk=n=>'+'+evNum(n)+(n===1?' habitante':' habitantes');
// Mortes: devolve o texto e soma no quadro de causas em Dados.
function kill(c,share,cause){
 const lost=Math.min(c.population,Math.max(1,Math.floor(c.population*share)));
 c.population-=lost;
 state.stats[cause]=(state.stats[cause]||0)+lost;
 c.hurtAt=state.turn;
 return evNum(lost)+(lost===1?' morto':' mortos');
}
function spoil(c,key,share){
 const lost=Math.floor((c.resources[key]||0)*share);
 c.resources[key]-=lost;
 if(!lost)return ({food:'celeiros já vazios',materials:'depósitos já vazios',tech:'nenhuma pesquisa perdida'})[key];
 return '-'+evNum(lost)+' '+({food:'de comida',materials:'materiais',tech:'de pesquisa'})[key];
}
// Ganhos seguem o tamanho da colônia, para continuarem valendo no fim do jogo.
function grant(c,key,turns){
 const o=output(c);
 let gain=Math.ceil(({food:c.population*.4,materials:o.mats,tech:o.science})[key]*turns);
 if(key==='food')gain=Math.max(0,Math.min(Math.max(100,gain),Math.floor(Math.max(500,c.population*72)-c.resources.food)));
 c.resources[key]+=gain;
 return gain?'+'+evNum(gain)+' '+({food:'de comida',materials:'materiais',tech:'de pesquisa'})[key]:'celeiros cheios';
}
// Novos moradores respeitam a capacidade de alimento, para a boa notícia não virar fome.
function settle(c,share){
 const room=Math.max(0,growthLimit(c)-c.population);
 const gain=Math.floor(Math.min(room,Math.max(5,c.population*share)));
 c.population+=gain;
 return gain;
}
function stat(c,key,delta,label){
 const before=c[key];
 c[key]=clamp(before+delta,0,STAT_MAX);
 const d=Math.round(c[key]-before);
 if(!d)return label+(delta>0?' no máximo':' no mínimo');
 return label+' '+(d<0?'-'+-d:'+'+d);
}
const foesOf=c=>aliveColonies().filter(o=>o!==c&&(c.memory[o.id]==='enemy'||o.memory[c.id]==='enemy'));
const strangersOf=c=>partners(c,aliveColonies()).map(p=>p.b).filter(o=>c.memory[o.id]!=='friend');

// if: quando pode acontecer. run: aplica e devolve o detalhe. w: peso no sorteio (padrão 1).
const EVENTS={
 bad:[
  {id:'praga',icon:'🦠',name:'Praga',sign:'Praga',if:c=>!hasFx(c,'vacina'),run:c=>kill(c,.25,'deathsByPlague')},
  {id:'erupcao',icon:'🌋',name:'Erupção vulcânica',sign:'Erupção',w:2,blast:true,if:c=>['volcano','mountain'].includes(c.biome),run:c=>kill(c,.18,'deathsByDisaster')+', '+spoil(c,'materials',.2)},
  {id:'terremoto',icon:'🏘',name:'Terremoto',sign:'Terremoto',blast:true,if:c=>c.biome!=='ice',run:c=>kill(c,.14,'deathsByDisaster')+', '+spoil(c,'materials',.25)},
  {id:'incendio',icon:'🔥',name:'Incêndio florestal',sign:'Incêndio',w:2,blast:true,if:c=>c.biome==='forest',run:c=>{addFx(c,'incendio',30,{food:.8});return kill(c,.07,'deathsByDisaster')+', '+spoil(c,'food',.35)}},
  {id:'seca',icon:'⏳',name:'Seca',sign:'Seca',w:1.5,if:c=>!['swamp','ice'].includes(c.biome)&&!hasFx(c,'seca'),run:c=>{addFx(c,'seca',35,{food:.7});return 'comida -30% por 35 turnos'}},
  {id:'frio',icon:'⚙',name:'Reatores congelados',sign:'Congelamento',w:2,if:c=>c.biome==='ice',run:c=>{addFx(c,'frio',30,{food:.8,mats:.6});return kill(c,.05,'deathsByDisaster')+', produção reduzida por 30 turnos'}},
  {id:'toxica',icon:'🧪',name:'Nuvem tóxica',sign:'Nuvem tóxica',w:2,if:c=>['swamp','volcano'].includes(c.biome),run:c=>kill(c,.1,'deathsByDisaster')+', '+stat(c,'morale',-20,'moral')},
  {id:'meteoro',icon:'🪨',name:'Queda de meteoro',sign:'Meteoro',blast:true,run:c=>{const dead=kill(c,.12,'deathsByDisaster');return dead+', mas a cratera rendeu '+grant(c,'materials',15)}},
  {id:'lavoura',icon:'🌾',name:'Infestação na lavoura',sign:'Infestação',if:c=>!hasFx(c,'lavoura'),run:c=>{addFx(c,'lavoura',25,{food:.75});return spoil(c,'food',.3)+' e colheita -25% por 25 turnos'}},
  {id:'apagao',icon:'⚡',name:'Apagão',sign:'Apagão',if:c=>stageIndexOf(c)>=1,run:c=>{addFx(c,'apagao',25,{mats:.6,tech:.7});return 'indústria e pesquisa reduzidas por 25 turnos'}},
  {id:'explosao',icon:'💥',name:'Explosão industrial',sign:'Explosão',blast:true,if:c=>stageIndexOf(c)>=2||c.plant>0,run:c=>kill(c,.04,'deathsByDisaster')+', '+spoil(c,'materials',.35)},
  {id:'laboratorio',icon:'🔬',name:'Acidente no laboratório',sign:'Acidente',if:c=>stageIndexOf(c)>=2||c.lab>0,run:c=>kill(c,.03,'deathsByDisaster')+', '+spoil(c,'tech',.3)},
  {id:'greve',icon:'🎭',name:'Greve geral',sign:'Greve',if:c=>stageIndexOf(c)>=1&&!hasFx(c,'greve'),run:c=>{addFx(c,'greve',20,{mats:.5});return stat(c,'morale',-25,'moral')+', materiais -50% por 20 turnos'}},
  {id:'corrupcao',icon:'🪙',name:'Escândalo de corrupção',sign:'Escândalo',if:c=>stageIndexOf(c)>=2,run:c=>spoil(c,'materials',.3)+', '+stat(c,'morale',-20,'moral')},
  {id:'piratas',icon:'🏴',name:'Ataque de piratas espaciais',sign:'Piratas',run:c=>{const share=c.strength>=150?.1:.25;return spoil(c,'food',share)+', '+spoil(c,'materials',share)+(share<.2?' (a defesa segurou o pior)':'')}},
  {id:'virus',icon:'👾',name:'Vírus digital',sign:'Vírus',w:2,if:c=>['robot','synth'].includes(c.race),run:c=>{addFx(c,'virus',25,{mats:.75,tech:.6});return 'produção e pesquisa reduzidas por 25 turnos'}},
  {id:'cerebros',icon:'🧠',name:'Fuga de cérebros',sign:'Fuga',if:c=>c.intelligence>=40,run:c=>stat(c,'intelligence',-Math.max(5,c.intelligence*.08),'inteligência')}
 ],
 good:[
  {id:'festival',icon:'🎉',name:'Festival',sign:'Festival',run:c=>{const n=settle(c,.01);return stat(c,'morale',25,'moral')+(n?' e '+folk(n):'')}},
  {id:'colheita',icon:'🌾',name:'Colheita abundante',sign:'Colheita',run:c=>grant(c,'food',40)},
  {id:'descoberta',icon:'💡',name:'Descoberta científica',sign:'Descoberta',run:c=>stat(c,'intelligence',10,'inteligência')+', '+grant(c,'tech',25)},
  {id:'fertil',icon:'🌱',name:'Solo fértil',sign:'Solo fértil',if:c=>!hasFx(c,'fertil'),run:c=>{addFx(c,'fertil',40,{food:1.35});return 'comida +35% por 40 turnos'}},
  {id:'jazida',icon:'⛏',name:'Nova jazida',sign:'Jazida',w:1.5,if:c=>['mountain','volcano','desert'].includes(c.biome),run:c=>{addFx(c,'jazida',40,{mats:1.5});return 'materiais +50% por 40 turnos'}},
  {id:'cristais',icon:'💎',name:'Caverna de cristais',sign:'Cristais',run:c=>grant(c,'materials',50)},
  {id:'artefato',icon:'🔮',name:'Artefato antigo',sign:'Artefato',run:c=>grant(c,'tech',60)+' ao decifrar uma civilização perdida'},
  {id:'bebes',icon:'👥',name:'Onda de nascimentos',sign:'Nascimentos',if:c=>c.population<growthLimit(c)*.95,run:c=>{addFx(c,'bebes',30,{growth:2});return 'crescimento dobrado por 30 turnos'}},
  {id:'imigrantes',icon:'🚀',name:'Chegada de imigrantes',sign:'Imigrantes',if:c=>growthLimit(c)-c.population>=10,run:c=>folk(settle(c,.08))},
  {id:'vacina',icon:'💊',name:'Vacina descoberta',sign:'Vacina',if:c=>!hasFx(c,'vacina'),run:c=>{addFx(c,'vacina',150);return 'imune a epidemias por 150 turnos'}},
  {id:'energia',icon:'♻',name:'Energia limpa',sign:'Energia limpa',if:c=>stageIndexOf(c)>=1&&!hasFx(c,'energia'),run:c=>{addFx(c,'energia',40,{mats:1.25,tech:1.2});return 'indústria +25% e pesquisa +20% por 40 turnos'}},
  {id:'paz',icon:'🕊',name:'Tratado de paz',sign:'Paz',w:3,if:c=>foesOf(c).length>0,run:c=>{const o=pick(foesOf(c));for(const [a,b] of [[c,o],[o,c]]){delete a.memory[b.id];if(a.lastWarTurn)delete a.lastWarTurn[b.id]}stat(o,'morale',15,'');return 'fim da guerra com '+o.name+', '+stat(c,'morale',15,'moral')}},
  {id:'alianca',icon:'🤝',name:'Aliança cultural',sign:'Aliança',if:c=>strangersOf(c).length>0,run:c=>{const o=strangersOf(c)[0];c.memory[o.id]=o.memory[c.id]='friend';return 'amizade com '+o.name+', '+stat(c,'morale',10,'moral')}},
  {id:'monumento',icon:'🏛',name:'Grande monumento',sign:'Monumento',if:c=>stageIndexOf(c)>=2,run:c=>stat(c,'intelligence',8,'inteligência')+', '+stat(c,'morale',35,'moral')},
  {id:'jogos',icon:'🏆',name:'Vitória nos Jogos Estelares',sign:'Campeões',run:c=>stat(c,'strength',12,'força')+', '+stat(c,'morale',15,'moral')},
  {id:'exportacao',icon:'🚚',name:'Exportação recorde',sign:'Exportação',if:c=>stageIndexOf(c)>=1,run:c=>{const cr=200*(stageIndexOf(c)+1);state.credits+=cr;return '+'+evNum(cr)+' créditos para o NEXUS'}},
  {id:'reconstrucao',icon:'🔧',name:'Reconstrução exemplar',sign:'Reconstrução',w:4,if:c=>c.hurtAt!==undefined&&state.turn-c.hurtAt<=120&&state.turn-c.hurtAt>5,run:c=>{const n=settle(c,.1);delete c.hurtAt;return (n?folk(n)+', ':'')+stat(c,'morale',20,'moral')}}
 ]
};
// Acontecimentos de vários planetas. pick: quem é atingido.
const nearby=(live,n)=>{const c=pick(live);return live.slice().sort((a,b)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(b.x-c.x,b.y-c.y)).slice(0,n)};
const COSMIC=[
 {id:'g-solar',icon:'📡',name:'Tempestade solar',bad:true,pick:l=>l,run:c=>addFx(c,'solar',20,{tech:.6}),text:n=>'pesquisa -40% em '+n+' planetas por 20 turnos'},
 {id:'g-epidemia',icon:'🦠',name:'Epidemia interplanetária',bad:true,crisis:true,pick:l=>nearby(l,3+Math.floor(Math.random()*4)).filter(c=>!hasFx(c,'vacina')),run:c=>kill(c,.09,'deathsByPlague'),deaths:'deathsByPlague'},
 {id:'g-meteoros',icon:'🪨',name:'Chuva de meteoros',bad:true,crisis:true,blast:true,pick:l=>nearby(l,3+Math.floor(Math.random()*3)),run:c=>kill(c,.07,'deathsByDisaster'),deaths:'deathsByDisaster'},
 {id:'g-alinhamento',icon:'🌌',name:'Alinhamento estelar',pick:l=>l,run:c=>addFx(c,'alinhamento',30,{tech:1.4}),text:n=>'pesquisa +40% em '+n+' planetas por 30 turnos'},
 {id:'g-festival',icon:'🎉',name:'Festival da Galáxia',pick:l=>l,run:c=>{stat(c,'morale',20,'');grant(c,'food',10)},text:n=>'moral e comida em alta em '+n+' planetas'},
 {id:'g-safra',icon:'🌾',name:'Safra de ouro',pick:l=>{const b=pick(l).biome;return l.filter(c=>c.biome===b)},run:c=>addFx(c,'safra',40,{food:1.3}),text:(n,hit)=>'comida +30% por 40 turnos nos '+n+' planetas de '+hit[0].biomeName.toLowerCase()},
 {id:'g-feira',icon:'🤝',name:'Feira interplanetária',pick:l=>nearby(l,6),run:c=>{grant(c,'materials',30);grant(c,'food',15)},text:n=>'estoques reforçados em '+n+' planetas'}
];

function remember(id){
 state.recentEvents=[id,...(state.recentEvents||[])].slice(0,8);
}
function draw(list,test=()=>true){
 const seen=state.recentEvents||[];
 let pool=list.filter(e=>!seen.includes(e.id)&&test(e));
 if(!pool.length)pool=list.filter(test);
 let r=Math.random()*pool.reduce((s,e)=>s+(e.w||1),0);
 return pool.find(e=>(r-=e.w||1)<0)||pool[0];
}
function planetEvent(c,good){
 const e=draw(EVENTS[good?'good':'bad'],x=>!x.if||x.if(c));
 if(!e)return null;
 const detail=e.run(c);
 remember(e.id);
 state.stats[good?'goodEvents':'badEvents']=(state.stats[good?'goodEvents':'badEvents']||0)+1;
 addLog(e.icon+' '+e.name+' em '+c.name+': '+detail+'.',good?'trade':'death',[c],'habitat');
 addMilestone(e.icon,e.name+' em '+c.name+': '+detail,good?'good':'bad');
 signalAt(c.x,c.y,e.sign,good?'#5eff9d':'#ff7755',!!e.blast);
 if(!good)screenShake();
 c.pulseFlash=good?.7:1;
 return e.id;
}
function cosmicEvent(live){
 const e=draw(COSMIC),hit=e.pick(live);
 if(!hit.length)return null;
 const before=state.stats[e.deaths]||0;
 for(const c of hit){
  e.run(c);
  signalAt(c.x,c.y,e.name,e.bad?'#ff7755':'#ffd46b',!!e.blast);
  c.pulseFlash=.8;
 }
 remember(e.id);
 const key=e.bad?'badEvents':'goodEvents';
 state.stats[key]=(state.stats[key]||0)+1;
 const dead=(state.stats[e.deaths]||0)-before;
 const detail=e.text?e.text(hit.length,hit):evNum(dead)+' mortos em '+hit.map(c=>c.name).join(', ');
 addLog(e.icon+' '+e.name+': '+detail+'.',e.bad?'death':'trade',hit,'habitat');
 addMilestone(e.icon,e.name+': '+detail,e.bad?'bad':'good');
 showToast(e.icon+' '+e.name+(e.deaths?' • '+hit.length+' planetas atingidos':''),e.bad?'info':'success');
 if(e.bad)screenShake();
 if(e.crisis)markCrisis();
 return e.id;
}
// Chamado uma vez por turno: em média um acontecimento a cada 17 turnos,
// metade bons. Cerca de um em cada doze atinge vários planetas.
function rollEvents(live){
 if(!live.length||Math.random()>=.06)return;
 if(live.length>=5&&state.turn>30&&Math.random()<.08)return cosmicEvent(live);
 return planetEvent(pick(live),Math.random()<.52);
}
// A fome vem da simulação, não do sorteio: avisa quando começa e soma as mortes no fim.
function trackFamine(c,lost){
 const f=c.famine;
 if(lost>0){
  if(f){f.lost+=lost;f.calm=0}
  else c.famine={lost,calm:0,start:c.population+lost,told:false};
  const now=c.famine;
  // Falta passageira não vira notícia: só depois de perder 3% da população.
  if(!now.told&&now.lost>=now.start*.03){
   now.told=true;c.hurtAt=state.turn;
   state.stats.badEvents=(state.stats.badEvents||0)+1;
   addLog('🍞 Fome em '+c.name+': a comida acabou.','death',[c],'habitat');
   addMilestone('🍞','Fome em '+c.name+': a comida acabou','bad');
   signalAt(c.x,c.y,'Fome','#ff7755');
  }
 }else if(f&&++f.calm>=15){
  if(f.told){
   addLog('🍞 '+c.name+' superou a fome: '+evNum(f.lost)+' mortos.','trade',[c],'habitat');
   addMilestone('🍞',c.name+' superou a fome: '+evNum(f.lost)+' mortos','good');
  }
  delete c.famine;
 }
}
