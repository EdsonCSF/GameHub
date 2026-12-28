// Artes da versão 5.1.0. Cada folha só é baixada quando aparece pela primeira vez.
// Ordem dos quadros: ver ASSETS.md.
const artVersion='510';
const raceArt={human:'humano',alien:'alien',robot:'robo',synth:'sintetico',lithoid:'litoide'};
const biomeArt={forest:'floresta',swamp:'pantano',desert:'deserto',ice:'gelo',volcano:'vulcao',mountain:'montanha'};
const artGrids={andar:[6,5],frota:[2,4],'frota-pirata':[2,3],veiculos:[4,2],espaco:[4,3],ruas:[4,3],obras:[4,3],luas:[3,3],aneis:[2,2],
 herois:[3,2],icones:[8,9],natureza:[4,4],casas:[4,4],predios:[4,4],civis:[4,4],urbanismo:[4,4],marcas:[4,4],fx:[4,4]};
const artSheets=new Map();
let artLoads=0; // muda a cada folha pronta, para refazer o que ficou guardado
function art(name){
 let s=artSheets.get(name);
 if(s)return s;
 const [c,r]=artGrids[name]||artGrids[name.split('-')[0]]||[1,1],img=new Image();
 s={img,c,r,ready:false,then:[]};
 artSheets.set(name,s);
 let tries=0;
 img.onload=()=>{
  s.cw=img.naturalWidth/c;s.ch=img.naturalHeight/r;
  const done=()=>{s.ready=true;artLoads++;for(const f of s.then.splice(0))f(s)};
  img.decode?img.decode().then(done,done):done();
 };
 img.onerror=()=>{if(tries++<3)setTimeout(()=>{img.src='arte/'+name+'.webp?v='+artVersion+'&r='+tries},1500*tries)};
 img.src='arte/'+name+'.webp?v='+artVersion;
 return s;
}
const whenArt=(name,f)=>{const s=art(name);s.ready?f(s):s.then.push(f)};
// Metade do tamanho para desenhos pequenos: evita serrilhado e tremor no mapa.
function artHalf(s){
 if(!s.half){
  const h=document.createElement('canvas');h.width=s.img.naturalWidth/2;h.height=s.img.naturalHeight/2;
  const g=h.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s.img,0,0,h.width,h.height);s.half=h;
 }
 return s.half;
}
// x: centro. y: base do desenho (base=1) ou centro (base=.5).
function cell(g,name,i,x,y,w,base=1){
 const s=art(name);
 if(!s.ready)return false;
 const m=g.getTransform(),h=w*s.ch/s.cw,small=w*Math.hypot(m.a,m.b)<s.cw*.55;
 const src=small?artHalf(s):s.img,k=small?.5:1;
 g.drawImage(src,i%s.c*s.cw*k,Math.floor(i/s.c)*s.ch*k,s.cw*k,s.ch*k,x-w/2,y-h*base,w,h);
 return true;
}
// Animação de 16 quadros, com passagem suave. age vai de 0 a 1.
function fx(g,name,x,y,w,age,alpha=1,loop=false){
 if(!loop&&(age<0||age>=1))return;
 const s=art('fx-'+name);
 if(!s.ready)return;
 const f=loop?((age%1)+1)%1*16:age*15,i=Math.floor(f),d=f-i,old=g.globalAlpha;
 g.globalAlpha=old*alpha*(1-d);cell(g,'fx-'+name,i%16,x,y,w,.5);
 if(d>.02&&(loop||i<15)){g.globalAlpha=old*alpha*d;cell(g,'fx-'+name,(i+1)%16,x,y,w,.5)}
 g.globalAlpha=old;
}
// Marco central. Depois do 21 os quatro últimos se repetem com outra cor.
const tinted=new Map();
function landmarkArt(k){
 const n=k<21?k+1:18+(k-21)%4;
 return 'marco-'+String(n).padStart(2,'0');
}
function landmark(g,k,x,y,w,base=1){
 const name=landmarkArt(k);
 if(k<21)return cell(g,name,0,x,y,w,base);
 const s=art(name);
 if(!s.ready)return false;
 let c=tinted.get(k);
 if(!c){
  c=document.createElement('canvas');c.width=c.height=s.cw;
  const q=c.getContext('2d');q.filter='hue-rotate('+(k-20)*137.5%360+'deg)';q.drawImage(s.img,0,0);
  if(tinted.size>8)tinted.delete(tinted.keys().next().value);
  tinted.set(k,c);
 }
 g.drawImage(c,x-w/2,y-w*base,w,w);
 return true;
}
// Nomes antigos dos atlas, usados por toda a superfície e pelo guia.
function artFor(name,k){
 if(name==='buildings'){
  const race=raceArt[Object.keys(raceArt)[Math.floor(k/5)]]||'humano',j=k%5;
  return j?['predios-'+race,[0,1,2,0,4][j]]:['casas-'+race,0];
 }
 if(name==='crew'){
  const race=raceArt[Object.keys(raceArt)[Math.floor(k/5)]]||'humano',j=k%5;
  return j<4?['andar-'+race,j*6]:['veiculos-'+race,0];
 }
 if(name==='stages')return ({11:['predios-humano',3],12:['predios-humano',15],14:['predios-humano',11],15:['icones',27]})[k];
 if(name==='roads')return ['urbanismo',8];
 return [name,k];
}
// Casa do lote j: a fileira segue a era e um quarto do bairro ainda é da era anterior.
function houseCell(level,j){
 const row=level<1?0:level<4?1:level<9?2:3;
 return Math.max(0,row-(j%4===3?1:0))*4+(j*7+Math.floor(j/4))%4;
}

// ---------- Naves ----------
const shipRaces=['human','alien','robot','synth','lithoid'];
function raceAt(tr){
 if(!tr.race){
  const c=state?.colonies.find(v=>v.x===tr.sx&&v.y===tr.sy);
  tr.race=c?.race||'human';tr.level=c?Math.max(0,stageIndexOf(c)):0;
 }
 return tr.race;
}
function ship(g,name,i,x,y,a,w,t){
 g.save();g.translate(x,y);g.rotate(a);
 if(Math.cos(a)<0)g.scale(1,-1);
 cell(g,name,i,0,0,w,.5);
 if(w>20){
  g.globalCompositeOperation='lighter';
  flare(g,-w*.46,0,w*(.09+.014*Math.sin(t*17)),'#34afff');
  const alpha=g.globalAlpha;
  g.fillStyle='#8fe3ff';
  for(let j=0;j<8;j++){
   const f=(t*1.5+j*.618)%1;
   g.globalAlpha=alpha*(1-f)*.8;
   g.fillRect(-w*(.47+f*.34),w*.11*Math.cos(j*7)*(.6+f),1+w*.01,1.1);
  }
 }
 g.restore();
}
const fleetOf=race=>'frota-'+(raceArt[race]||'humano');
function spaceRock(g,i,x,y,a,w,t){
 g.save();g.translate(x,y);g.rotate(a);
 cell(g,'espaco',i,-w*.12,0,w*1.15,.5);
 g.globalCompositeOperation='lighter';
 const alpha=g.globalAlpha,col=['#ff9c3b','#76ffce','#8fd0ff','#6dff90'][i-4];
 g.fillStyle=col;
 for(let j=0;j<22;j++){
  const f=(t*.82+j*.618)%1;
  g.globalAlpha=alpha*(1-f)*.8;
  const d=(.7+w*.012)*(1-.55*f);
  g.fillRect(w*(.1-f*1.1),w*(.06+.2*f)*Math.sin(j*17+f*2),d*(1+f),d);
 }
 g.restore();
}

// ---------- Acontecimentos ----------
// Texto do sinal -> [animação, marca no chão]. A marca some depois de 80 turnos.
const sceneArt={
 'Praga':['praga',8],'Erupção':['erupcao',0],'Terremoto':['fumaca',2],'Incêndio':['fogo',4],'Seca':['areia',6],'Congelamento':['nevasca',9],
 'Nuvem tóxica':['toxica',7],'Meteoro':['impacto',0],'Infestação':['praga'],'Apagão':['raio'],'Explosão':['explosao',11],'Acidente':['toxica',7],
 'Greve':['fumaca'],'Piratas':['explosao',11],'Vírus':['raio'],'Festival':['fogos',12],'Colheita':['cura',13],'Descoberta':['evolucao'],
 'Solo fértil':['cura',13],'Jazida':['construcao',14],'Cristais':['evolucao',14],'Artefato':['evolucao',15],'Nascimentos':['cura'],'Vacina':['cura'],
 'Energia limpa':['raio'],'Paz':['fogos',13],'Aliança':['fogos'],'Monumento':['evolucao'],'Campeões':['fogos',12],'Reconstrução':['construcao'],
 'Tempestade solar':['solar'],'Epidemia interplanetária':['praga',8],'Chuva de meteoros':['impacto',0],'Alinhamento estelar':['evolucao'],
 'Festival da Galáxia':['fogos',12],'Safra de ouro':['cura',13],'Feira interplanetária':['fogos',12],
 'Evolução':['evolucao'],'Ascensão':['evolucao'],'Impacto':['explosao',11],'Ataque':['explosao',11],'Repelido':['escudo'],'Extinção':['fumaca',5],
 'Herói':['fogos'],'Projeto de Era':['construcao'],'Concluído':['construcao'],'Ajuda enviada':['cura']
};
function scar(c,label){
 const k=sceneArt[label]?.[1];
 if(k===undefined||!state)return;
 const old=(c.scars||[]).filter(s=>s.k!==k&&state.turn-s.at<80).slice(0,2);
 c.scars=[{k,at:state.turn},...old];
}
// Clima que dura enquanto o efeito estiver ativo.
const weather={seca:['areia',.4],frio:['nevasca',.62],solar:['solar',.5],apagao:['raio',.55],virus:['raio',.3]};

// ---------- Ícones ----------
const gx=(i,cls='')=>'<b aria-hidden="true" class="gx '+cls+'" style="--x:'+i%8+';--y:'+Math.floor(i/8)+'"></b>';
const goodArt={'Ferro':0,'Pedra':1,'Cristais':2,'Madeira':3,'Cogumelos':4,'Plantas':5,'Fungos':6,'Água':7,'Areia':8,'Petróleo':9,'Gás':10,'Cristal Azul':11,'Enxofre':12,'Obsidiana':13};
const goodIcon=name=>goodArt[name]===undefined?'':gx(goodArt[name]);
const workArt={homes:16,city:17,green:18,plant:19,lab:20,science:21,route:22};
const itemArt={seeds:24,tools:25,axes:26,carts:27,furnaces:28,potions:29,machines:30,books:31};
const itemIcon=i=>itemArt[i.id]===undefined?i.icon:gx(itemArt[i.id]);
const eventArt={praga:0,erupcao:1,terremoto:2,incendio:3,seca:4,frio:5,toxica:6,meteoro:7,lavoura:8,apagao:9,explosao:10,laboratorio:11,greve:12,corrupcao:13,
 piratas:14,virus:15,cerebros:16,fome:17,festival:18,colheita:19,descoberta:20,fertil:21,jazida:22,cristais:23,artefato:24,bebes:25,imigrantes:26,vacina:27,
 energia:28,paz:29,alianca:30,monumento:31,jogos:32,exportacao:33,reconstrucao:34,alinhamento:35,solar:4,safra:19,
 'g-solar':4,'g-epidemia':0,'g-meteoros':7,'g-alinhamento':35,'g-festival':18,'g-safra':19,'g-feira':33};
const eventIcon=id=>eventArt[id]===undefined?'':gx(32+eventArt[id]);
// Funciona também com os registros de saves antigos, pelo nome do acontecimento.
let eventNames;
function iconFromText(text){
 eventNames??=[...EVENTS.bad,...EVENTS.good,...COSMIC,{id:'fome',name:'Fome em'}].map(e=>[e.name,eventIcon(e.id)]).concat([['Projeto de Era',gx(23)]]).sort((a,b)=>b[0].length-a[0].length);
 return eventNames.find(([n])=>text.startsWith(n))?.[1]||'';
}
const heroPortrait=h=>{
 const i=HEROES.findIndex(x=>x.id===h.id||x.name===h.name);
 return i<0?'':'<i aria-hidden="true" class="heroArt" style="--x:'+i%3+';--y:'+Math.floor(i/3)+'"></i>';
};
