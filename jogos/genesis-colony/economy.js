// Moradias, uso dos 14 recursos e evolução própria das colônias (v5.0).
// c.housing: vagas de moradia. c.eraAuto={n,p}: projeto que a própria colônia toca.
const HOME_GROUPS=[
 ['Estrutura',['Madeira','Pedra','Ferro','Obsidiana']],
 ['Acabamento',['Areia','Cristais','Cristal Azul']],
 ['Energia',['Petróleo','Gás','Enxofre']],
 ['Vida',['Água','Plantas','Fungos','Cogumelos']]
];
function housing(c){
 return c.housing??=Math.ceil(Math.max(15,c.population*1.12));
}
const homeNext=c=>STAGES[stageIndexOf(c)+1]?.minPop||STAGES.at(-1).minPop;
// Um bairro usa materiais e um recurso de cada grupo. Sem o recurso, custa mais materiais.
function homePlan(c,size=.028){
 const i=stageIndexOf(c),e=survey(c),qty=1+Math.floor(i/2),goods=[];
 let missing=0;
 for(const [group,names] of HOME_GROUPS){
  const best=names.map(n=>GOODS.indexOf(n)).filter(k=>k>=0).sort((a,b)=>(e.stock[b]-reserve(c,b))-(e.stock[a]-reserve(c,a)))[0];
  if(best!==undefined&&e.stock[best]-reserve(c,best)>=qty)goods.push(best);
  else missing++;
 }
 const base=150+200*i+2*Math.sqrt(homeNext(c));
 return {gain:Math.max(10,Math.ceil(homeNext(c)*size)),mat:Math.ceil(base*(1+.35*missing)),qty,goods,missing};
}
function payGoods(c,p){for(const k of p.goods)c.eco.stock[k]-=p.qty}
function autoHomes(c){
 if(c.age%90||c.population<housing(c)*.85||c.housing>=eraCeiling(c))return;
 const p=homePlan(c);
 if(c.resources.materials<p.mat+150)return;
 // Quem acumulou muito material ergue dois bairros de uma vez.
 const n=clamp(Math.floor(c.resources.materials/(p.mat*8)),1,2);
 c.resources.materials-=p.mat*n;payGoods(c,p);
 c.housing+=p.gain*n;c.homes=(c.homes||0)+n;
}
const heroIs=(c,...kinds)=>c.hero&&kinds.includes(c.hero.effect);
const heroAll=c=>heroIs(c,'all')?c.hero.boost:1;

// A colônia toca o próprio Projeto de Era, devagar. O projeto pago pelo jogador é muito mais rápido.
const autoTurns=n=>Math.round(2400*Math.pow(1.35,Math.max(-1,n-FREE_ERA-1)));
function autoSpeed(c){
 const n=stageIndexOf(c)+1,need=Math.max(0,...STAGES.slice(0,n+1).map(s=>s.requiresVassals||0));
 return (activeVassals(c)<need?.35:1)*(fronts(c).length?.5:1)*(c.resources.materials<autoFee(c)?.5:1);
}
const autoFee=c=>Math.ceil(2+Math.sqrt(homeNext(c))*.01);
function autoEra(c){
 if(!isAliveColony(c)||c.eraWork||!eraGated(c)||c.population<homeNext(c)||blocked(c))return;
 const n=stageIndexOf(c)+1;
 if(c.eraAuto?.n!==n)c.eraAuto={n,p:0};
 const fee=autoFee(c),speed=autoSpeed(c);
 if(c.resources.materials>=fee)c.resources.materials-=fee;
 c.eraAuto.p+=speed;
 if(c.eraAuto.p>=autoTurns(n)){c.eraPass=n;delete c.eraAuto}
}
function localWork(gs){
 for(const c of gs.colonies)if(isAliveColony(c)){autoHomes(c);autoEra(c)}
}

// Saves até a v4.9 usavam metas menores. A população sobe na mesma proporção:
// nível, progresso, comida e moradia ficam equivalentes.
const OLD_MIN=[0,80,250,700,2500,7000,25000,55000,105000,200000,350000,800000,1800000,4000000,9000000,20000000,45000000];
function migratePopulation(gs){
 if(gs.popVersion>=2)return false;
 const old=i=>{let v=OLD_MIN[Math.min(i,16)];for(let k=16;k<i;k++)v*=2.25;return v};
 for(const c of gs.colonies){
  if(!isAliveColony(c))continue;
  const i=Math.max(0,STAGES.findIndex(s=>s.id===c.stage));
  extendEras(i+2);
  const f=clamp((c.population-old(i))/(old(i+1)-old(i)),0,1.12);
  const before=c.population,after=Math.max(before,Math.round(STAGES[i].minPop+f*(STAGES[i+1].minPop-STAGES[i].minPop)));
  c.population=after;
  c.resources.food=Math.round(c.resources.food*after/Math.max(1,before));
  c.housing=Math.ceil(after*1.12);
  const lack=after*1.03-output(c).cap;
  if(lack>0)c.green=(c.green||0)+Math.ceil(lack*.44/Math.max(.2,economicHabitat(c)*(PERSONALITIES.find(p=>p.id===c.personality)?.prod||1)));
 }
 gs.popVersion=2;
 return true;
}
