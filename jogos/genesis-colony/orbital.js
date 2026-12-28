const surfaces={
 mountain:{tile:9,bed:'Terraço de rocha',stream:['#a7aebb','#8094ae','#506777'],mark:'#bee0ff'},
 forest:{tile:10,bed:'Fundação florestal',stream:['#65d9dd','#238fb7','#11578c'],mark:'#aaff88'},
 swamp:{tile:11,bed:'Plataforma elevada',stream:['#abd658','#427872','#254952'],mark:'#dbec61'},
 desert:{tile:5,bed:'Base térmica de arenito',stream:['#edb868','#b87343','#97522c'],mark:'#ffdc73'},
 ice:{tile:3,bed:'Base isolada',stream:['#f4ffff','#b6eaff','#69bad6'],mark:'#e5ffff'},
 volcano:{tile:4,bed:'Plataforma refratária',stream:['#c73919','#ff781d','#ffdc4f'],mark:'#ff963a'}
};
const padSheet=new Image()
padSheet.src='terrain.webp'
function sprite33(g,name,k,x,y,w,h=w){
 if(name==='landmark')return landmark(g,k,x,y,w,.5)
 if(name==='terrain'){
  if(!padSheet.naturalWidth)return
  const a=padSheet.naturalWidth/3,b=padSheet.naturalHeight/3
  g.drawImage(padSheet,(k%3)*a+1,Math.floor(k/3)*b+1,a-2,b-2,x-w/2,y-h/2,w,h);return
 }
 const [sheet,i]=artFor(name,k)
 cell(g,sheet,i,x,y,w,.5)
}
function faction(c){return ['human','alien','robot','synth','lithoid'].indexOf(c.race)*5}
function foundation(c){return ['mountain','forest','swamp','desert','ice','volcano'].indexOf(c.biome)}
function owner33(c){return (c.overlordId&&state?.colonies.find(v=>v.id===c.overlordId&&v.alive))||(c.loan?.bound?{race:'synth',name:'NEXUS',raceName:'Cobrança orbital'}:null)}
function structure(g,c,name,k,x,y,w){
 sprite33(g,'terrain',foundation(c),x,y+w*.21,w*1.22,w*.96)
 if(name==='landmark')landmark(g,k,x,y+w*.36,w*.98)
 else{const [sheet,i]=artFor(name,k);cell(g,sheet,i,x,y+w*.34,w*.94)}
}
// Cada planeta tem um dos dois mapas do bioma, sempre o mesmo.
function terrain(c){
 return biomeArt[c.biome]+'-'+(1+Math.floor(Math.abs(c.x*13+c.y*17))%2)
}
const eras=['Posto pioneiro','Paço da cidade','Cidadela','Centro vertical','Palácio imperial','Agulha real','Senado planetário','Anel orbital','Pirâmide ancestral','Portal de ascensão','Elevador cósmico']
function lots(c){
 const l=Math.max(0,stageIndexOf(c)),r=faction(c),o=owner33(c),num=x=>nexusNumber(Math.floor(x))
 const a=[],mine='predios-'+raceArt[c.race],small='urbanismo'
 function add(id,x,y,w,name,k,label,desc,plain){a.push({id,x,y,w,name,k,label,desc,plain})}
 add('cross',brook(333,c),333,121,'roads',1,'Travessia',channelName(c)+' · '+c.biomeName)
 add('land',352,245,128,'landmark',l,eras[l]||STAGES[l].name,'Marco de evolução · Nv. '+(l+1)+' · '+STAGES[l].name)
 add('core',348,86,103,'buildings',r+3,'Central de pesquisa · Lab '+(c.lab||0),num(c.resources.tech)+' pontos · '+c.techs.length+' tecnologias')
 add('mine',555,137,107,'buildings',r+1,'Mina · '+c.resource,num(c.resources.materials)+' materiais · Extração '+survey(c).skill+'%')
 add('tools',253,276,66,mine,11,'Depósito','Oficina de manutenção · '+num(c.resources.materials)+' materiais em estoque',1)
 add('pad',527,563,116,mine,15,'Porto de carga',travelers.filter(a=>a.progress>0&&a.type!=='missile'&&((a.tx===c.x&&a.ty===c.y)||(a.sx===c.x&&a.sy===c.y))).length+' transportes em trânsito')
 for(let j=0;j<2+Math.min(2,nexusFarmLevel(c));j++)add('farm',160+j%2*80,395+Math.floor(j/2)*61,58,'terrain',6+(foundation(c)+j)%3,'Lavouras',num(c.resources.food)+' de comida · Agricultura +'+nexusFarmLevel(c))
 const houses='casas-'+raceArt[c.race],dwell='Moradias'
 let n=0
 for(let i=0;i<Math.min(9,Math.ceil(c.population/24),2+l*2);i++)add('homes',175+i%3*49+(i>=6?53:0),65+Math.floor(i%6/3)*52+(i>=6?494:0),56,houses,houseCell(l,n++),dwell,num(c.population)+' hab. · Moral '+num(c.morale),1)
 const blocks=[[407,112],[455,112],[407,66],[455,66],[397,557],[443,557],[397,606],[443,606],[399,384],[454,384],[399,446],[454,446]]
 for(const [x,y] of blocks.slice(0,Math.min(Math.max(0,(l-2)*2),Math.floor(c.population/240))))
   add('homes',x,y,54,houses,houseCell(l,n++),dwell,num(c.population)+' hab. · Bairro residencial',1)
 if(l>=1||c.green)add('grow',296,421,88,'buildings',r+2,'Estufa +'+(c.green||0),'Cultivo protegido · '+num(c.resources.food)+' de comida')
 if(l>=2||c.plant)add('plant',462,236,84,mine,3,'Indústria +'+(c.plant||0),'Processamento · '+num(c.resources.materials)+' materiais')
 // Serviços: aparecem com a era e mostram números que o planeta já tem.
 if(l>=1)add('market',156,226,62,mine,7,'Mercado','Comércio de '+c.resource+' · '+c.eco.exports+' exportados',1)
 if(l>=1)add('clinic',566,290,72,mine,5,'Hospital',hasFx(c,'vacina')?'População imune a epidemias':num(c.population)+' hab. atendidos · Moral '+num(c.morale),1)
 if(l>=2)add('school',156,290,62,mine,6,'Escola','Inteligência '+num(c.intelligence),1)
 if(l>=2)add('barn',150,532,66,mine,10,'Celeiro',num(c.resources.food)+' de comida guardada',1)
 if(l>=3)add('power',252,205,64,mine,8,'Usina de energia',c.techs.length+' tecnologias em uso',1)
 if(l>=3&&!o)add('guard',560,417,82,mine,9,'Quartel','Força '+num(c.strength),1)
 if(l>=4)add('temple',150,606,70,mine,13,'Templo','Moral '+num(c.morale),1)
 if(l>=5)add('sky',156,166,60,mine,12,'Observatório','Pesquisa · '+c.techs.length+' tecnologias',1)
 if(l>=6)add('arena',262,634,84,mine,14,'Estádio','Moral '+num(c.morale)+' · '+num(c.population)+' hab.',1)
 if(l>=1)add('decor',428,300,34,small,5>l?11:2,'Praça central','Encontro dos moradores',1)
 if(l>=2)add('decor',288,312,30,small,3,'Jardim','Área verde de '+c.name,1)
 if(l>=4)add('decor',424,178,32,small,4,'Estátua','Homenagem da era '+STAGES[l].name,1)
 if(l>=7)add('decor',330,466,38,small,13,'Monumento','Lembrança das eras de '+c.name,1)
 if(o)add('watch',558,417,107,'buildings',faction(o)+4,'Torre de supervisão',o.name+' · '+o.raceName+' · '+(c.vassalRole==='bridge'?'Ponte':'Vassalagem'))
 // Obras em andamento: a estrutura avança junto com o prazo.
 const sites=[[352,634],[470,640]]
 ;(state.builds||[]).filter(q=>q.id===c.id&&q.type!=='route').slice(0,2).forEach((q,j)=>{
  const f=clamp(1-(q.finish-Date.now())/(q.seconds*1000),0,.999)
  add('works',...sites[j],66,'obras',Math.floor(f*4),'Obra · '+q.name,Math.floor(f*100)+'% concluída',1)
 })
 const era=c.eraWork?1-c.eraWork.left/c.eraWork.total:c.eraAuto?c.eraAuto.p/autoTurns(c.eraAuto.n):-1
 if(era>=0)add('works',462,310,66,'obras',4+Math.min(3,Math.floor(era*4)),'Projeto de Era',eraStatus(c)||'Em andamento',1)
 return a
}
// Estragos recentes: algumas casas ficam danificadas até a cidade se recuperar.
function damage(c){
 const age=state.turn-(c.hurtAt??-999)
 return age<12?3:age<28?2:age<45?1:0
}
function city33(g,c,t){
 const all=lots(c).sort((a,b)=>a.y+a.w*.3-b.y-b.w*.3),hurt=damage(c)
 let home=0
 for(const {x,y,w,name,k,id,plain} of all){
   if(id==='cross')continue
   if(id==='farm')sprite33(g,name,k,x,y,w)
   else if(plain){
    oval(g,x+w*.07,y+w*.27,w*.43,w*.16,'#04101c4d')
    const broken=id==='homes'&&home++%4===1&&home/4<hurt
    if(broken&&c.race==='human')cell(g,'obras',7+hurt,x,y+w*.38,w)
    else cell(g,name,k,x,y+w*.38,w)
    if(broken){
     if(c.race!=='human')cell(g,'marcas',11,x,y+w*.3,w*.7,.5)
     fx(g,hurt>1?'fogo':'fumaca',x,y-w*.16,w*1.05,t*.8+x,.85,true)
    }
    if(id==='works')fx(g,'construcao',x+w*.12*Math.sin(t*.7),y+w*.05,w*.8,t*1.1,.9,true)
   }
   else structure(g,c,name,k,x,y,w)
   if(id==='mine'&&shifts.get(c)?.mine>0)for(let j=0;j<16;j++){
     const f=(t*1.7+j*.618)%1,dx=Math.sin(31*j)*30*f
     g.globalAlpha=1-f
     flare(g,x+2+dx,y+27-70*f*(1-f)+10*f,2+j%3,j%3?'#ffb546':'#fff8b5')
   }
   g.globalAlpha=1
   if(['watch','core','land'].includes(id))flare(g,x,y-w*.38,5+2.5*Math.sin(t*4+x),id==='watch'?'#ffc124':'#5dffff')
   if(id==='plant')fx(g,'fumaca',x+w*.2,y-w*.62,w*.72,t*.5,.6,true)
 }
}

const architecture={human:'#85eaff',alien:'#a1fc66',robot:'#609aff',synth:'#ff6ab7',lithoid:'#ffc279'};
// k: 0 cargueiro, 1 ataque, 2 asteroide, 3 cristal, 4 cometa azul, 5 cometa verde.
function passage(g,k,x,y,a,w,t,race='human',model){
 if(k>=2)return spaceRock(g,k+2,x,y,a,w,t)
 ship(g,fleetOf(race),model??(k?2:0),x,y,a,w*1.18,t)
}
function globe(g,id,x,y,r,level,clock,c={biome:'forest',race:'human'}){
  const deco=g===mapCtx&&level>=0&&r>=21?orbitDecor(c,level):null
  if(deco)orbitObjects(g,c,deco,x,y,r,clock,false)
  g.save();
  g.translate(x,y);
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  g.fillStyle=palettes[c.biome]?.[0]||'#164673';
  if(r>23){g.shadowColor='#329ff9';g.shadowBlur=12}
  g.fill();g.shadowBlur=0;
  g.save();g.clip();
  axialSurface(g,id,r,clock,c,level);
  g.restore();
  if(level>=0 && r>=11){
    const o=owner33(c)
    structure(g,c,"buildings",faction(c)+3,-.5*r,-.32*r,.51*r)
    if(level>=1)structure(g,c,'buildings',faction(c)+2,-.54*r,.3*r,.59*r)
    if(level>=2)structure(g,c,'buildings',faction(c)+1,.55*r,.29*r,.55*r)
    if(level>=3&&r>26&&!o)cell(g,'casas-'+raceArt[c.race],houseCell(level,1),.52*r,-.1*r,.4*r)
    structure(g,c,'landmark',level,0,-.04*r,r*1.06)
    if(o)structure(g,c,'buildings',faction(o)+4,r*.58,-.35*r,r*.71)

    if(level>=4&&g===mapCtx){
      for(let j=0;j<1+Math.floor((level-4)/3);j++){
        const a=clock*.36+j*2.1;
        cargo(g,1.13*r*Math.cos(a),1.13*r*Math.sin(a),a+1.57,Math.min(1.5,r/80),c.race);
      }
    }
  }
  g.restore();
  if(deco)orbitObjects(g,c,deco,x,y,r,clock,true)
}
// Luas, anéis e estações. O sorteio vem da posição do planeta e não muda entre partidas.
const decorCache=new WeakMap()
function orbitDecor(c,level){
 let d=decorCache.get(c)
 if(d?.level===level)return d
 const n=Math.floor(Math.abs(c.x*31+c.y*7))
 d={level,moon:n%5<2?({ice:1,volcano:3,desert:4,swamp:2,mountain:6,forest:0})[c.biome]:-1,phase:n%63/10}
 if(n%11===0)d.moon=7
 if(level>=5&&d.moon>=0)d.moon=5
 d.ring=level>=10?3:n%6===3?({ice:0,desert:1})[c.biome]??2:-1
 d.craft=level>=9?9:level>=6?1:level>=3?0:-1
 decorCache.set(c,d)
 return d
}
function orbitObjects(g,c,d,x,y,r,t,front){
 g.save();g.translate(x,y)
 if(d.ring>=0){
  g.save();g.rotate(-.3);g.beginPath()
  g.rect(-r*2,front?0:-r*2,r*4,r*2);g.clip()
  g.scale(1,.34);g.rotate(d.ring===3?t*.05:.4)
  cell(g,'aneis',d.ring,0,0,r*3.05,.5)
  g.restore()
 }
 if(d.moon>=0){
  const a=t*.16+d.phase
  if(front===Math.sin(a)>0)cell(g,'luas',d.moon,Math.cos(a)*r*1.42,Math.sin(a)*r*.52-r*.2,Math.max(7,r*.34),.5)
 }
 if(d.craft>=0){
  const a=-t*.22+d.phase+2
  if(front===Math.sin(a)>0)cell(g,'espaco',d.craft,Math.cos(a)*r*1.34,Math.sin(a)*r*.62,Math.max(8,r*(d.craft?.44:.32)),.5)
 }
 g.restore()
}
function cargo(g,x,y,a,s,race){
  passage(g,0,x,y,a,Math.max(14,s*30),performance.now()/1000,race);
}
function telemetry(g,c,p,r,level,rect,zones,top=54){
  const badges=orbitLabels(c,topColonies().indexOf(c)+1)
  const w=139,h=134+badges.length*18;
  const status=STATE_LABELS[c.economicState]||STATE_LABELS.development;
  const race=RACES.find(a=>a.id===c.race);
  const war=fronts(c);
  for(const [x,y] of [[p.x+r+7,p.y-44],[p.x-r-w-7,p.y-44],[p.x-w/2,p.y+r+10],[p.x-w/2,p.y-r-h-9]]){
    if(x<4||x+w>rect.width-4||y<top||y+h>rect.height-4||
      (x+w>rect.width-60&&y+h>rect.height-160)||
      zones.some(b=>x<b[2]&&x+w>b[0]&&y<b[3]&&y+h>b[1]))continue;
    zones.push([x,y,x+w,y+h]);
    g.save();g.translate(Math.round(x),Math.round(y));
    g.fillStyle='#04142cee';g.strokeStyle='#51dacaac';g.lineWidth=1;
    g.beginPath();g.roundRect(0,0,w,h,[13,4]);g.fill();g.stroke();
    g.textAlign='left';g.textBaseline='alphabetic';
    g.font='bold 13px system-ui';g.fillStyle='#fff';g.fillText(c.name,9,17,86);
    g.fillStyle=STAGES[level].color;g.font='bold 10px system-ui';g.fillText('NV '+(level+1),100,16);
    g.fillStyle=STAGES[level].color;g.fillText(STAGES[level].name+' · '+c.biomeName,9,32,121);
    g.font='11px system-ui';g.fillStyle='#dfefff';
    g.fillText(nexusNumber(c.population)+' hab. · '+(race?.name||c.race),9,49,120);
    g.fillText((FOCUS_LABELS[c.focus]||FOCUS_LABELS.gather).label,9,64,120);
    g.fillStyle=war.length?'#ff6171':c.economicState==='survival'?'#ffbc53':'#60fff0'
    g.beginPath();g.arc(13,75,3,0,7);g.fill()
    g.fillText(war.length?'Contra '+war[0].name+(war.length>1?' +'+(war.length-1):''):status.label,21,79,110);
    g.fillStyle=blocked(c)?'#ffbf79':'#65f3ff'
    g.fillText('Evolução · '+ringHUD.pct(ringHUD.progress(c))+(ringHUD.limited(c)?' · Bloqueio':''),9,96,122)
    g.fillStyle='#ffda86';g.font='600 10px system-ui'
    badges.forEach((label,i)=>{
      const color=({'⚑':['','#62efa0','#ffda69','#ff7278'][topColonies().indexOf(c)+1],'◆':'#cbb1ff','▽':'#7eeaff','♛':'#93efbf'})[label[0]]
      g.fillStyle=color+'1c';g.beginPath();g.roundRect(6,104+i*18,127,16,4);g.fill()
      paintItem(g,{'⚑':35,'◆':54,'▽':69,'♛':7}[label[0]],15,112+i*18,15)
      g.fillStyle=color;g.fillText(label.slice(2),25,116+i*18,102)
    })
    g.fillStyle='#125568';g.beginPath();g.roundRect(5,h-29,w-10,24,5);g.fill()
    g.font='bold 11px system-ui';g.fillStyle='#affff1';g.fillText('Abrir órbita   ›',30,h-13)
    ringHUD.mark(c,x,y,w,h)
    g.restore();return true;
  }
  return false;
}

// Rank legal positions by overlap, then distance. Reserve the hit box before other labels.
function compactFocusCard(g,c,p,r,level,rect,zones,top){
 const w=Math.min(182,rect.width-74),h=58
 const bottom=rect.height-h-6
 const left=6,right=rect.width-w-6
 const cx=p.x-w/2,cy=p.y-h/2
 let best=null
 for(const [ax,ay] of [[cx,p.y+r+18],[cx,p.y-r-h-20],[p.x+r+16,cy],[p.x-r-w-16,cy],
   [left,top],[right,top],[left,bottom],[right,bottom],[cx,top],[cx,bottom]]){
  const y=Math.round(clamp(ay,top,bottom))
  const x=Math.round(clamp(ax,left,right-(y+h>rect.height-160?56:0)))
  const tx=clamp(p.x,x,x+w),ty=clamp(p.y,y,y+h),distance=Math.hypot(tx-p.x,ty-p.y)
  const overlap=zones.reduce((area,[l,t,b,d])=>area+Math.max(0,Math.min(x+w,b)-Math.max(x,l))*Math.max(0,Math.min(y+h,d)-Math.max(y,t)),0)
  const score=overlap+Math.max(0,r+9-distance)*500+distance
  if(!best||score<best.score)best={x,y,tx,ty,score}
 }
 const {x,y,tx,ty}=best
 zones.push([x-3,y-3,x+w+3,y+h+3])
 ringHUD.mark(c,x,y,w,h)
 g.save()
 const a=Math.atan2(ty-p.y,tx-p.x)
 g.strokeStyle='#73ffed';g.lineWidth=1.5
 g.beginPath();g.arc(p.x,p.y,r+11,0,Math.PI*2);g.stroke()
 g.beginPath();g.moveTo(p.x+(r+11)*Math.cos(a),p.y+(r+11)*Math.sin(a));g.lineTo(tx,ty);g.stroke()
 g.translate(x,y);g.fillStyle='#05162cf7';g.beginPath();g.roundRect(0,0,w,h,10);g.fill();g.stroke()
 g.textAlign='left';g.fillStyle='#fff';g.font='bold 13px system-ui';g.fillText(c.name,9,16,w-53)
 g.fillStyle='#87fbed';g.font='bold 11px system-ui';g.fillText('Nv. '+(level+1),w-41,16)
 g.fillStyle='#c9def6';g.font='11px system-ui';g.fillText(STAGES[level].name+' · '+nexusNumber(c.population)+' hab.',9,31,w-18)
 g.fillStyle='#73ffed';g.beginPath();g.roundRect(5,36,w-10,18,6);g.fill()
 g.textAlign='center';g.fillStyle='#052439';g.font='bold 11px system-ui';g.fillText('Abrir órbita  ›',w/2,49)
 g.restore()
}

function orbitalRadius(stage){
  return Math.max(Math.max(15,stage.radius)*mapZoom,Math.min(18,7+STAGES.indexOf(stage)*1.4));
}
function renderSurface(){
  const now=performance.now()/1000;
  const hero=document.getElementById('heroWorld');
  if(hero.offsetWidth){
    const g=hero.getContext('2d');
    g.clearRect(0,0,660,320);
    presentation(g,now);
  }
  const el=document.querySelector('#colonyPopup.show #surface');
  if(!el||!state)return;
  const c=state.colonies.find(a=>a.id===(pinnedColonyId||selectedColonyId));
  if(!c)return;
  const g=el.getContext('2d');
  g.setTransform(el.width/640,0,0,el.height/680,0,0);
  village(g,c,now);
}

// Static geography is cached independently of the live population and transport layers.
const geography=document.createElement('canvas');
geography.width=960;geography.height=1020;
let geographyKey='';
const palettes={
 forest:['#629948','#296342','#97d254'],swamp:['#52745a','#234c47','#bdcf43'],
 ice:['#9bbfcd','#407194','#ddffff'],volcano:['#675061','#382e46','#ee723e'],
 mountain:['#858697','#343745','#ced5d9'],desert:['#d29754','#8f5137','#efcc72']
};
function oval(g,x,y,w,h,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
}
function brook(y,c){return 58+20*Math.sin(y*.014+c.x)+9*Math.sin(y*.023)}
function river(g,c,extra=0){
 g.beginPath()
 for(const side of [1,-1])for(let i=0;i<=684;i+=4){
  const y=side===1?i:684-i,x=brook(y,c)+side*(25+extra+6*Math.sin(y*.04)+1.4*Math.sin(y*.15))
  if(i===0&&side===1)g.moveTo(x,y);else g.lineTo(x,y)
 }
 g.closePath()
}
// Ruas em ordem: [x1,y1,x2,y2]. Os cruzamentos são descobertos pelo encontro delas.
function streets(level){
 const r=[[202,158,546,158],[202,143,202,level>=1?517:391],[504,143,504,562],[351,112,351,177],[351,299,351,566],[0,333,640,333]]
 if(level>=1)r.push([level>=5?188:202,502,504,502])
 if(level>=3)r.push([490,41,490,158])
 if(level>=5)r.push([188,502,188,576])
 if(level>=7)r.push([351,566,351,628])
 if(level>=8)r.push([351,414,504,414])
 return r
}
function paintStreets(g,level){
 const row=level<2?0:level<8?1:2,roads=streets(level),s=54
 if(!art('ruas').ready)return
 const piece=(k,x,y,turn,len=s)=>{
  const a=art('ruas'),cut=len/s
  g.save();g.translate(x,y);g.rotate(turn*Math.PI/2)
  g.drawImage(a.img,k*a.cw+1,row*a.ch+1,(a.cw-2)*cut,a.ch-2,-len/2,-s/2,len+.6,s);g.restore()
 }
 const knots=[]
 for(const a of roads)for(const b of roads){
  if(a[1]!==a[3]||b[0]!==b[2])continue
  const x=b[0],y=a[1]
  if(x<a[0]-16||x>a[2]+16||y<b[1]-16||y>b[3]+16)continue
  if(knots.some(k=>Math.hypot(k.x-x,k.y-y)<30))continue
  knots.push({x,y,arms:[a[2]-x>22,b[3]-y>22,x-a[0]>22,y-b[1]>22]})
 }
 for(const [x1,y1,x2,y2] of roads){
  const up=x1===x2,from=up?y1:x1,to=up?y2:x2
  for(let p=from;p<to;p+=s){const len=Math.min(s,to-p);piece(0,up?x1:p+len/2,up?p+len/2:y1,up?1:0,len)}
 }
 // Braços da peça: curva = esquerda e baixo; T = direita, baixo e esquerda.
 for(const {x,y,arms} of knots){
  const n=arms.filter(Boolean).length
  if(n===4)piece(3,x,y,0)
  else if(n===3)piece(2,x,y,(arms.indexOf(false)+1)%4)
  else if(n===2&&arms[0]!==arms[2]){const i=arms.findIndex((v,i)=>v&&arms[(i+1)%4]);piece(1,x,y,(i+3)%4)}
 }
}
function landscape(c){
 const g=geography.getContext('2d'),level=Math.max(0,stageIndexOf(c))
 g.setTransform(1.5,0,0,1.5,0,0)
 const [soil,dark]=palettes[c.biome]||palettes.forest,bio=biomeArt[c.biome]
 let seed=(c.x*7281+c.y*113)|0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 g.fillStyle=soil;g.fillRect(0,0,640,680)
 const ground=art('chao-'+bio)
 if(ground.ready){
  const d=430,ox=-rand()*d,oy=-rand()*d
  for(let x=ox;x<640;x+=d)for(let y=oy;y<680;y+=d)g.drawImage(ground.img,x,y,d+.7,d+.7)
  g.globalAlpha=.16;g.fillStyle=soil;g.fillRect(0,0,640,680);g.globalAlpha=1
 }
 // Manchas largas de luz quebram a repetição do chão.
 for(let i=0;i<16;i++){
  const x=rand()*640,y=rand()*680,r=70+rand()*130,p=g.createRadialGradient(x,y,0,x,y,r),col=i%2?'255,250,210':'0,14,38'
  p.addColorStop(0,'rgba('+col+',.13)');p.addColorStop(1,'rgba('+col+',0)')
  g.fillStyle=p;g.fillRect(x-r,y-r,r*2,r*2)
 }
 for(const [extra,alpha] of [[13,.16],[9,.24],[5,.4]]){river(g,c,extra);g.globalAlpha=alpha;g.fillStyle=dark;g.fill()}
 g.globalAlpha=1
 river(g,c,1.6);g.fillStyle=surfaces[c.biome].stream[0];g.fill()
 river(g,c);g.fillStyle=surfaces[c.biome].stream[1];g.fill()
 // Leitos parados acompanham a curva; os outros correm em channel().
 const bed=art('rio-'+bio)
 if(bed.ready){
  g.save();river(g,c);g.clip()
  const w=c.biome==='desert'?150:170,a=bed.img.naturalWidth
  for(let y=0;y<680;y+=2)g.drawImage(bed.img,0,(y%w)/w*a,a,2/w*a,brook(y,c)-w/2,y,w,2.7)
  g.restore()
 }
 paintStreets(g,level)
 // Ponte: a mesma rua, com sombra sobre a água.
 const bx=brook(333,c)
 if(art('ruas').ready){
  g.save();g.shadowColor='#00102499';g.shadowBlur=14;g.shadowOffsetY=10
  const a=art('ruas'),row=level<2?0:level<8?1:2
  for(const x of [bx-27,bx+27])g.drawImage(a.img,1,row*a.ch+1,a.cw-2,a.ch-2,x-27.3,333-28,54.8,56)
  g.restore()
 }
 // Natureza: só onde não há rua, rio nem construção de qualquer era.
 const spots=[],busy=[...reserved.filter(v=>v[3]<=level),...streets(level).flatMap(([a,b,u,v])=>{
  const n=Math.ceil(Math.hypot(u-a,v-b)/26);return Array.from({length:n+1},(_,i)=>[a+(u-a)*i/n,b+(v-b)*i/n,24])
 })]
 for(let i=0;i<3200&&spots.length<(level<2?96:74);i++){
  const big=i<900,w=big?46+rand()*22:22+rand()*14,x=rand()*640,y=rand()*690
  if(Math.abs(x-brook(y,c))<34+w*.42)continue
  if(busy.some(([u,v,r])=>Math.abs(x-u)<r+w*.36&&Math.abs(y-v)<r+w*.3))continue
  if(spots.some(p=>Math.hypot(p.x-x,(p.y-y)*1.25)<(p.w+w)*.4))continue
  spots.push({x,y,w,k:Math.floor(rand()*8)*2+(big?0:1)})
 }
 for(const {x,y,w,k} of spots.sort((a,b)=>a.y-b.y)){
  oval(g,x+w*.05,y+w*.02,w*.42,w*.15,'#04101c40')
  cell(g,'natureza-'+bio,k,x,y+w*.14,w*(k%2?1.45:1))
 }
 // Mobiliário urbano ao longo das ruas.
 const post=[[226,132],[478,132],[226,362],[478,362],[378,478],[532,478]]
 if(level>=1)for(const [x,y] of post.slice(0,2+level))cell(g,'urbanismo',0,x,y+9,22)
 if(level>=2)for(const [x,y] of [[326,360],[532,362]])cell(g,'urbanismo',1,x,y+7,20)
 if(level>=3)cell(g,'urbanismo',6,604,206,46)
 if(level>=4)cell(g,'urbanismo',7,606,366,38)
 if(level>=5)cell(g,'urbanismo',5,604,496,44)
 if(level>=6)cell(g,'urbanismo',14,600,60,54)
 if(level>=8)cell(g,'urbanismo',15,300,300,30)
}
// Áreas de construção: [x, y, raio, era em que passam a ser usadas]. Antes disso, ali cresce mata.
const reserved=[[352,240,66,0],[348,86,54,0],[555,137,56,0],[253,274,34,0],[527,563,60,0],[160,395,32,0],[240,395,32,0],[352,634,36,0],[470,640,34,0],[224,92,74,0],
 [160,456,32,1],[240,456,32,1],[277,559,74,2],[296,421,46,1],[462,236,46,2],[156,226,32,1],[566,290,38,1],[156,290,32,2],[150,532,36,2],[252,205,34,3],[560,417,56,2],[150,606,38,4],
 [156,166,32,5],[262,634,44,6],[431,90,52,3],[420,582,52,5],[427,415,58,6],[462,310,36,1],[604,195,24,3],[606,355,22,4],[604,485,24,5],[600,50,28,6],[424,178,18,4],[330,466,20,7]]
function village(g,c,t){
  const bio=biomeArt[c.biome]
  const key=[c.id,c.x,c.y,c.biome,stageIndexOf(c),...['chao-','rio-','natureza-'].map(n=>art(n+bio).ready),art('ruas').ready,art('urbanismo').ready].join('/')
  if(geographyKey!==key){landscape(c);geographyKey=key}
  g.drawImage(geography,0,0,640,680);
  channel(g,c,t)
  scars(g,c,t)
  city33(g,c,t)
  for(let i=0;i<32;i++){
   const hot=c.biome==='volcano',x=(i*319+t*15)%640,y=((i*79+t*(hot?-34:22))%680+680)%680
   oval(g,x,y,1+i%2,2,surfaces[c.biome].mark+'b0')
  }
  workScene(g,c,t)
  for(let j=0;j<4;j++)oval(g,527+55*Math.cos(j*1.57),566+36*Math.sin(j*1.57),3,3,Math.sin(t*5)>0?'#fff694':'#c07a3a');
  surfaceFX(g,c,t)
}
const scarSpots=[[424,206,62],[300,356,54],[392,470,58]]
function scars(g,c,t){
 for(const [j,s] of (c.scars||[]).entries()){
  const age=state.turn-s.at
  if(!(age>=0&&age<80)||j>2)continue
  const [x,y,w]=scarSpots[j]
  g.save();g.globalAlpha=Math.min(1,(80-age)/14)
  cell(g,'marcas',s.k===0&&age>28?1:s.k===4&&age>40?5:s.k,x,y,w,.5)
  g.restore()
 }
}
// O que acontece no planeta também aparece na superfície.
function surfaceFX(g,c,t){
 for(const f of activeFx(c)){
  const w=weather[f.id]
  if(!w)continue
  if(f.id==='apagao'){g.fillStyle='#020a2055';g.fillRect(0,0,640,680);fx(g,'raio',462,190,150,t*1.3,w[1]*Math.max(0,Math.sin(t*2.3)),true);continue}
  if(f.id==='virus'){fx(g,'raio',348,60,130,t*1.2,w[1]+.3,true);continue}
  for(const [x,y,d] of [[170,180,0],[480,210,.31],[220,500,.57],[500,520,.83]])fx(g,w[0],x,y,430,t*.7+d,w[1],true)
 }
 const now=performance.now()/1000,e=(signals.get(c)||[]).find(v=>now-v.time<3.2&&sceneArt[v.label])
 if(!e)return
 const age=(now-e.time)/3.2,name=sceneArt[e.label][0],wide=['areia','nevasca','solar'].includes(name)
 const places=wide?[[320,300,700]]:e.blast||name==='fogos'?[[352,215,280],[215,120,200],[500,470,210]]:[[352,225,330]]
 places.forEach(([x,y,w],i)=>fx(g,name,x,y,w,age*1.25-i*.12))
 if(e.label==='Piratas')for(let i=0;i<4;i++){
  const f=age*1.5-i*.14
  if(f>0&&f<1)ship(g,'frota-pirata',[5,0,1,3][i],-90+f*820,120+i*105+60*f,.12,i?90:170,t)
 }
}

function frameColonies(){
  const view=mapCanvas.getBoundingClientRect();
  const live=state.colonies.filter(isAliveColony).sort((a,b)=>b.population-a.population);
  if(!live.length)return;
  const portrait=view.height>view.width;
  const radius=c=>Math.max(15,STAGES.find(s=>s.id===c.stage)?.radius||15);
  const width=view.width,height=view.height;
  let best=-Infinity,frame;
  for(const a of live){
    for(const b of live){
      if(a===b)continue;
      const dx=Math.abs(a.x-b.x),dy=Math.abs(a.y-b.y);
      const size=Math.max(radius(a),radius(b));
      const scale=Math.min(MAX_ZOOM,Math.min(width*.21,height*.18)/size,
        (width-32)/(dx+size*2),(height-114)/(dy+size*2),
        portrait?height*.46/(dy||1):width*.49/(dx||1));
      if(scale<MIN_ZOOM)continue;
      const score=size*scale+(terrain(a)!==terrain(b)?14:0)-80*(portrait?dx/width:dy/height)*scale+(a===live[0]?5:0);
      if(score>best){best=score;frame={x:(a.x+b.x)/2,y:(a.y+b.y)/2,scale,dx}}
    }
  }
  if(!frame){centerOnColony(live[0]);return}
  mapZoom=frame.scale;
  const shift=portrait?Math.max(0,Math.min(70,width*.21-frame.dx*mapZoom/2)):0;
  mapOffset.x=width/2-frame.x*mapZoom-shift;
  mapOffset.y=height/2-frame.y*mapZoom+14;
}

// Inspect a district without opening the full management panel.
function inspectVillage(popup,c){
 const el=popup.querySelector('#surface'),summary=popup.querySelector('.surfaceSummary'),overview=summary.textContent
 const all=lots(c)
 function select(id){
   popup.dataset.sector=id||''
   const hit=lots(c).find(p=>p.id===id)
   if(id==='watch'&&hit)hit.desc+=' · '+(rounds.get(c)?.report||'Primeira ronda em andamento')
   summary.textContent=hit?hit.label+' · '+hit.desc:overview
 }
 select(popup.dataset.sector)
 popup.refreshSector=()=>select(popup.dataset.sector)
 el.onclick=e=>{
   const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)*640/rect.width,y=(e.clientY-rect.top)*680/rect.height
   const hit=all.filter(p=>Math.abs(x-p.x)<p.w*.58&&Math.abs(y-p.y)<p.w*.63).sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0]
   select(hit?.id)
   if(!hit&&Math.abs(x-brook(y,c))<30)summary.textContent=channelName(c)
   else if(!hit&&(Math.abs(y-333)<20||Math.abs(x-351)<20&&y>122&&y<576||x>=185&&x<=521&&y>=140&&y<=519&&Math.min(Math.abs(x-202),Math.abs(x-504),Math.abs(y-158),Math.abs(y-502))<18))summary.textContent="Vias internas · Transporte de equipes e insumos"
 }
 const btn=document.createElement('button');btn.className='btn small';btn.textContent='Guia'
 popup.querySelector('.sectorActions').append(btn)
 const list=document.createElement('div');list.className='cityGuide';popup.querySelector('.sectorActions').after(list)
 function open(show){
   popup.dataset.guide=show?'1':''
   el.hidden=show;el.style.display=show?'none':'block';list.hidden=!show;btn.textContent=show?'Voltar':'Guia'
   if(!show)return
   function row(name,k,label,desc,id){
     const b=document.createElement(id?'button':'div'),img=document.createElement('canvas')
     img.width=img.height=150
     const draw=()=>{const q=img.getContext('2d');q.clearRect(0,0,150,150);sprite33(q,name,k,75,75,146)}
     if(name==='terrain')draw();else whenArt(name==='landmark'?landmarkArt(k):artFor(name,k)[0],draw)
     const span=document.createElement('span'),title=document.createElement('strong');title.textContent=label;span.append(title,desc)
     b.append(img,span);list.append(b)
     if(id)b.onclick=()=>{select(id);open(false);popup.scrollTop=0}
   }
   list.replaceChildren()
   row('terrain',foundation(c),surfaces[c.biome].bed,'Base de '+c.biomeName+' · '+c.raceName)
   for(const p of new Map(all.map(p=>[p.id==='decor'?p.label:p.id,p])).values())row(p.name,p.k,p.label,p.desc,p.id)
   if(!owner33(c))row('buildings',faction(c)+4,'Torre de supervisão','Ausente · Nos vassalos, usa a arquitetura de quem supervisiona.')
   ;['Mineração · perfuratriz','Cultivo · colheita','Manutenção · chave','Pesquisa · terminal','Transporte · caminhão de carga'].forEach((s,j)=>row('crew',faction(c)+j,s,c.raceName))
   STAGES.forEach((s,j)=>row('landmark',j,(j+1)+' · '+(eras[j]||s.name),s.name+' · '+nexusNumber(s.minPop)+' hab.'+(s.requiresVassals?' · '+s.requiresVassals+' vassalos ativos':'')+(stageIndexOf(c)===j?' · Atual':'')))
   list.scrollTop=Number(popup.dataset.cityScroll)||0
   list.onscroll=()=>{popup.dataset.cityScroll=list.scrollTop}
 }
 open(!!popup.dataset.guide)
 btn.onclick=()=>{popup.dataset.cityScroll=0;open(!popup.dataset.guide);popup.scrollTop=0}
}

const earth=new Image();
function flare(g,x,y,r,colour){
  const glow=g.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,'white');glow.addColorStop(.2,colour);glow.addColorStop(1,'#137aff00');
  g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2);
}
function eruption(g,x,y,w,age){
  if(age<0||age>=1)return;
  fx(g,'explosao',x,y,w*1.15,age);
}
// k: 0 cruzador, 1 cargueiro, 2 caça, 3 cometa.
function flyby(g,k,x,y,a,w,t,race='human'){
  if(k===3)return spaceRock(g,6,x,y,a,w,t);
  ship(g,fleetOf(race),[7,0,2][k],x,y,a,w,t);
}
let driftX=0,driftY=0;
function orbitalTraffic(g,rect,t,dx,dy){
  driftX=clamp(driftX+dx*.13,-38,38);driftY=clamp(driftY+dy*.13,-60,60);
  g.save();
  // Uninhabitable gas giant in the far parallax layer.
  g.globalAlpha=.34
  const far=Math.min(rect.width*.14,85),fx0=rect.width*.83+driftX*.35,fy0=rect.height*.17+driftY*.35
  cell(g,'luas',skyIndex*2%7,fx0,fy0,far*2.1,.5)
  g.globalAlpha=.6
  cell(g,'espaco',10,rect.width*.12+driftX*.6,rect.height*.8+driftY*.6+4*Math.sin(t*.6),Math.min(58,rect.width*.13),.5)
  cell(g,'espaco',8,rect.width*.9+driftX*.8,rect.height*.62+driftY*.8+5*Math.sin(t*.4),Math.min(64,rect.width*.14),.5)
  // A nearby veil of dust drifts independently of the distant sky.
  g.globalCompositeOperation="screen";
  for(let i=0;i<64;i++){
    const depth=1+i%3,span=rect.width+80;
    const x=((i*137+t*depth*2+driftX*depth+span)%span)-40;
    const y=(i*79+Math.sin(t*.2+i)*9+driftY*depth+rect.height*2)%rect.height;
    g.globalAlpha=.14+.1*Math.sin(i+t);
    flare(g,x,y,depth*1.7,"#a8dfff");
  }
  g.globalCompositeOperation="source-over";
  for(const [k,period,duration,start,row,angle] of [[0,26,12,2,.23,-.22],[2,17,6,10,.78,3.48],[3,15,3.8,13,.34,.56],[1,32,14,21,.64,2.93],[4,21,5,3,.56,-.32],[5,24,4,15,.45,2.7]]){
    const f=((t+start)%period)/duration,race=shipRaces[(Math.floor((t+start)/period)+k*2)%5];
    if(f>1)continue;
    const w=Math.min(160,rect.width*[.31,.23,.16,.35,.3,.32][k]);
    const d=(f-.5)*(rect.width+3*w);
    const x=rect.width/2+d*Math.sign(Math.cos(angle))+driftX*(k+1)*.33;
    const y=rect.height*row+d*Math.sin(angle)+driftY*(k+1)*.33;
    g.globalAlpha=k===3?.88:.77;
    if(k>3)passage(g,k-2,x,y,angle,w,t);else flyby(g,k,x,y,angle,w,t,race);
  }
  g.restore();
}

// Orthographic projection. Cache longitude, latitude and sunlight for each visible pixel.
const sphere=document.createElement('canvas');
sphere.width=sphere.height=280;
const globeCtx=sphere.getContext('2d'),face=globeCtx.createImageData(280,280);
let texture,lookup,previous=-1,spinAt=-100,turns=0;
earth.onload=()=>{
  const paper=document.createElement('canvas');paper.width=1024;paper.height=512;
  const g=paper.getContext('2d');g.drawImage(earth,0,0);
  try { texture=g.getImageData(0,0,1024,512).data; } catch { return; }
  lookup=new Float32Array(280*280*4);
  for(let i=0;i<lookup.length;i+=4){
    const x=(i/4%280-139.5)/140,y=(Math.floor(i/1120)-139.5)/140;
    if(x*x+y*y>=1)continue;
    const z=Math.sqrt(1-x*x-y*y);
    lookup[i]=512+Math.atan2(x,z)*1024/(2*Math.PI);
    lookup[i+1]=Math.floor(256+Math.asin(y)*512/Math.PI)*1024;
    lookup[i+2]=.18+Math.max(0,.81*z-.54*x-.5*y);
    lookup[i+3]=Math.pow(1-z,3);
    face.data[i+3]=255;
  }
};
earth.src='terra.webp';
document.addEventListener('DOMContentLoaded',()=>{
  const hero=document.getElementById('heroWorld');
  hero.onclick=()=>{
    const time=performance.now()/1000;
    if(time-spinAt>1.65){spinAt=time;turns++}
  };
  hero.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hero.click()}};
});
function presentation(g,t){
  if(!lookup){oval(g,330,160,133,133,'#164673');return}
  heroMap(t)
  const elapsed=t-spinAt,u=Math.min(1,elapsed/1.45);
  const phase=t*.026+(turns-1+u*u*(3-2*u))*.5;
  const shift=Math.floor(phase*1024);
  if(previous!==shift){
    previous=shift;
    const out=face.data;
    for(let i=0;i<out.length;i+=4){
      if(!out[i+3])continue;
      const src=(lookup[i+1]+((lookup[i]-shift)&1023))*4;
      const light=lookup[i+2],rim=lookup[i+3];
      out[i]=texture[src]*light+rim*58;
      out[i+1]=texture[src+1]*light+rim*170;
      out[i+2]=texture[src+2]*light+rim*255;
    }
    globeCtx.putImageData(face,0,0);
  }
  g.save();g.translate(330,160);g.scale(1+.06*Math.sin(u*Math.PI),1+.06*Math.sin(u*Math.PI));
  g.shadowColor='#35bcff';g.shadowBlur=22;g.drawImage(sphere,-140,-140);g.shadowBlur=0;
  const count=4+((turns+Math.floor(t/9))%4),race=shipRaces[turns%5];
  for(let j=0;j<16;j++){
    const angle=phase*2*Math.PI+j*Math.PI/8,z=Math.cos(angle);
    if(z<.15||(j+2)%8>=count)continue;
    const y=[-24,42,-59,10,75,-30,12,45][j%8];
    const x=Math.sin(angle)*Math.sqrt(18000-y*y);
    const w=(j%4===0?84:46)*z;
    if(j%4===0)landmark(g,(1+turns*2+j/4)%21,x,y+w*.28,w)
    else cell(g,j%4===2?'casas-'+raceArt[race]:'predios-'+raceArt[race],j%4===2?8+j%4:[0,2,8,12][Math.floor(j/4)],x,y+w*.3,w)
    flare(g,x,y,4+2*Math.sin(t*4+j),'#ffb951');
  }
  eruption(g,-52,22,96,elapsed);eruption(g,44,-31,86,elapsed-.44);
  eruption(g,4,44,96,elapsed-1.12);
  g.restore();
  const a=t*.54;
  flyby(g,2,330+237*Math.sin(a),160+103*Math.cos(a),Math.atan2(-103*Math.sin(a),237*Math.cos(a)),94,t,race);
}
// Cada toque leva a um planeta de outro bioma. A troca acontece no meio do giro.
const heroMaps=['','floresta-2','deserto-1','gelo-2','vulcao-1','montanha-2','pantano-2'];
let heroShown=0;
function heroMap(t){
 const want=turns%heroMaps.length;
 if(want===heroShown||t-spinAt<.5)return;
 const paint=img=>{
  const p=document.createElement('canvas');p.width=1024;p.height=512;
  const q=p.getContext('2d');q.drawImage(img,0,0,1024,512);
  texture=q.getImageData(0,0,1024,512).data;heroShown=want;previous=-1;
 };
 if(!want)return paint(earth);
 const s=art('mapa-'+heroMaps[want]);
 if(s.ready)paint(s.img);
}

// World units per second. Zoom changes the projection only.
function freightWidth(z){return clamp(z*21.6,14,37.5)}
function flightRate(x,y,u,v,type){
 return (type==='missile'?47:25)/Math.max(1,Math.hypot(u-x,v-y))
}
function flightProgress(tr,t){
 // Timed orders only show the last leg so arrival matches the scheduled delivery.
 return Math.max(0,tr.nexusFinish?1-(tr.nexusFinish-Date.now())*.001*tr.rate:(t-tr.launched)*tr.rate)
}
let nextMenuComet=2,menuComet;
function menuTraffic(g,rect,t){
 g.save();
 const w=rect.width,h=rect.height;
 for(const [k,period,offset,row,angle,size] of [[0,22,5,.23,-.17,115],[1,26,12,.41,3.32,95],[2,16,1,.12,.19,67]]){
   const f=((t+offset)%period)/(period*.79);
   if(f>1)continue;
   const d=(f-.5)*(w+size*2);
   g.globalAlpha=.72;
   flyby(g,k,w/2+d*Math.sign(Math.cos(angle)),h*row+d*Math.sin(angle),angle,size,t,shipRaces[(Math.floor((t+offset)/period)+k*2)%5]);
 }
 if(t>=nextMenuComet){
   const rand=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
   menuComet={start:t,k:3+Math.floor(rand()*4),angle:rand()<.5?.28:2.86,row:.12+rand()*.23};
   nextMenuComet=t+7+rand()*7;
 }
 if(menuComet && t-menuComet.start<4.8){
   const {start,k,angle,row}=menuComet,d=((t-start)/4.8-.5)*(w+320);
   const x=w/2+d*Math.cos(angle),y=h*row+d*Math.sin(angle);
   g.globalAlpha=.87;
   if(k===3)flyby(g,k,x,y,angle,108,t);else passage(g,k-2,x,y,angle,108,t);
 }
 g.restore()
}

// Status comes from diplomacy, not from temporary trade or raid animations.
function fronts(c){
 return state.colonies.filter(v=>v!==c&&isAliveColony(v)&&
  (c.memory?.[v.id]==='enemy'||state.turn-(c.lastWarTurn?.[v.id]??-Infinity)<=RECENT_TURNS))
}
function planetBrief(c){
 const war=fronts(c),lord=owner33(c)
 const tags=[...orbitLabels(c,topColonies().indexOf(c)+1),
   stageIndexOf(c)>0&&!aliveColonies().some(a=>stageIndexOf(a)>stageIndexOf(c))&&'Era mais avançada']
 return '<div class="brief">'+(war.length?'<strong>EM GUERRA · '+war.map(v=>nexusEscape(v.name)).join(', ')+'</strong>':'')+tags.filter(Boolean).map(v=>'<span style="display:inline-block;background:#15314b;border-radius:6px;padding:3px 6px;margin:2px;color:'+(({'⚑':['','#62efa0','#ffda69','#ff7278'][topColonies().indexOf(c)+1],'◆':'#cbb1ff','▽':'#7eeaff','♛':'#93efbf'})[v[0]]||'#bccee9')+'">'+nexusEscape(v)+'</span>').join('')+'</div>'
}
function mapAlert(g,c,p,r,zones){
 const war=fronts(c).length,critical=c.economicState==='survival'
 if(!war&&!critical)return 0
 g.save()
 g.strokeStyle=war?'#ff515f':'#ffb460';g.lineWidth=war?3:2
 g.beginPath();g.arc(p.x,p.y,r+3,0,Math.PI*2);g.stroke()
 if(r>=16){
  const text=war?'EM GUERRA'+(war>1?' ×'+war:''):'CRISE',y=p.y-r-17
  g.font='800 10px system-ui';g.textAlign='center';g.textBaseline='middle'
  const w=g.measureText(text).width+16,x=p.x-w/2
  g.fillStyle=war?'#991832':'#71380a'
  g.beginPath();g.roundRect(x,y-9,w,18,7);g.fill();g.lineWidth=1;g.stroke()
  g.fillStyle='white';g.fillText(text,p.x,y)
  zones.push([x,y-10,x+w,y+10])
  g.restore();return w
 }
 g.restore();return 0
}
function drawDossier(id){
 const d=document.getElementById('dossier'),c=state.colonies.find(v=>v.id===id)
 d.hidden=!c
 if(!c)return
 const g=d.querySelector('canvas').getContext('2d')
 g.clearRect(0,0,112,112)
 if(c.ghost)ruinedWorld(g,56,56,46,0,c.vassalRole==='bridge')
 else globe(g,terrain(c),56,56,46,Math.max(0,stageIndexOf(c)),0,c)
 d.querySelector('b').textContent=c.name+' · '+(c.ghost?(c.vassalRole==='bridge'?'Ponte estratégica':'Ruína'):c.biomeName)
}

function channelName(c){
 return ({ice:'Rio congelado',desert:'Leito seco',volcano:'Rio de lava',swamp:'Canal do pântano'})[c.biome]||'Rio de água doce'
}
function channel(g,c,t){
 const s=art('rio-'+biomeArt[c.biome]),still=['desert','ice'].includes(c.biome)
 g.save()
 // A ponte já está desenhada: a água passa acima e abaixo dela.
 g.beginPath()
 for(const [start,end] of [[0,317],[349,680]]){
  for(const side of [1,-1])for(let i=0;i<=end-start;i+=3){
   const y=side===1?start+i:end-i
   const x=brook(y,c)+side*(25+6*Math.sin(y*.04)+1.4*Math.sin(y*.15))
   if(i===0&&side===1)g.moveTo(x,y);else g.lineTo(x,y)
  }
  g.closePath()
 }
 g.clip()
 if(s.ready&&!still){
  const d=c.biome==='volcano'?150:170,speed={volcano:6,swamp:9,mountain:34}[c.biome]||22
  for(let y=t*speed%d-d;y<680;y+=d)g.drawImage(s.img,-14,y,d,d+.6)
 }
 if(c.biome==='volcano'){g.fillStyle='rgba(255,138,32,'+(.09+.08*Math.sin(t*3))+')';g.fillRect(0,0,180,680)}
 if(c.biome==='ice'){
  const y=(t*48)%880-90,shine=g.createLinearGradient(0,y-70,0,y+70)
  shine.addColorStop(0,'#ffffff00');shine.addColorStop(.5,'#ccffff70');shine.addColorStop(1,'#ffffff00')
  g.fillStyle=shine;g.fillRect(0,y-70,180,140)
 }
 g.restore()
}

// Visual dispatch is derived from production already credited by produce().
// No second credit, and no dependency of the economy on the rendering frame rate.
const crews=new WeakMap(),dispatches=new WeakMap(),shifts=new WeakMap(),docks=new WeakMap(),rounds=new WeakMap()
function recordProduction(c,o,m){
 const orders=dispatch(c).pending
 if(o.food*m.food>0)orders.add('farm')
 if(o.mats*m.materials>0)orders.add('mine')
 if(c.plant&&o.mats*m.materials>0)orders.add('plant')
 shifts.set(c,{mine:o.mats*m.materials,farm:o.food*m.food,core:o.science*m.tech,turn:state.turn})
}
function recordDock(tr,t){
 const c=state.colonies.find(v=>v.x===tr.tx&&v.y===tr.ty)
 if(c){
  signalAt(c.x,c.y,tr.nextPort?"Transbordo":"Entrega","#7bfac0")
  docks.set(c,{tr,t,relay:!!tr.nextPort})
  if(!tr.nextPort)dispatch(c).pending.add('pad')
 }
}
const hub=[351,333],east=[504,333],west=[202,333],topEast=[504,158],topWest=[202,158],watchPoint=[504,437],port=[527,562]
const lanes={
 mine:[hub,east,topEast,[524,158]],farm:[hub,west,[202,375]],core:[hub,west,topWest,[351,158],[351,130]],
 grow:[hub,[351,421],[333,421]],plant:[hub,east,[504,254]],homes:[hub,west,topWest,[202,126]],
 pad:[hub,east,[504,502],port],tools:[hub,west,[202,278],[233,278]]
}
function route(points,speed,dwell,elapsed){
 const legs=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1])/speed)
 const duration=legs.reduce((a,b)=>a+b,0)
 const clock=elapsed%(duration*2+dwell+1.4),back=clock>=duration+dwell
 let left=Math.max(0,Math.min(duration,back?duration*2+dwell-clock:clock))
 let k=0
 while(k<legs.length-1&&left>legs[k])left-=legs[k++]
 const [x,y]=points[k],[u,v]=points[k+1],f=left/legs[k]
 return {x:x+(u-x)*f,y:y+(v-y)*f,flip:(u-x||v-y)*(back?-1:1)<0,
  moving:left<legs[k]&&left>0,working:!back&&clock>=duration,back,duration}
}
const stride=[1,2,3,2]
function operator(g,c,job,p,t,chief=false,citizen=false){
 const size=chief?56:citizen?40:46
 oval(g,p.x,p.y+2,size*.24,4,'#06132266')
 g.save();g.translate(p.x,p.y+4);if(p.flip)g.scale(-1,1)
 const pose=p.working?4+Math.floor(t*(job===0?5:2))%2:p.moving?stride[Math.floor(t*7)%4]:0
 cell(g,'andar-'+raceArt[c.race],(citizen?4:job)*6+pose,0,0,size)
 g.translate(0,-16)
 if(p.working){
  if(job===0)flare(g,14,8,5+Math.sin(t*8)*2,'#ffad39')
  if(chief){
   g.strokeStyle='#74ffff';g.lineWidth=2;g.beginPath()
   g.arc(0,-36,7,-Math.PI/2,-Math.PI/2+Math.PI*2*p.progress);g.stroke()
   g.fillStyle='#66ffff80';g.fillRect(-17,-24+36*p.progress,34,2)
  }
 }
 g.restore()
}
// Moradores com um só desenho: andam com balanço leve.
function resident(g,c,k,p,t){
 const step=p.moving?Math.abs(Math.sin(t*7)):0,size=k===3?32:k>=14?44:38
 oval(g,p.x,p.y+2,size*.24,3.5,'#06132266')
 g.save();g.translate(p.x,p.y+4-step*1.8);g.rotate(p.moving?.05*Math.sin(t*7):0);if(p.flip)g.scale(-1,1)
 cell(g,'civis-'+raceArt[c.race],k,0,0,size)
 g.restore()
}
function vehicle(g,c,k,p,t,w=58){
 oval(g,p.x,p.y+13,w*.4,6,'#0613224d')
 g.save();g.translate(p.x,p.y+16+(p.moving?.6*Math.sin(t*19):0));if(p.flip)g.scale(-1,1)
 cell(g,'veiculos-'+raceArt[c.race],k,0,0,w)
 g.restore()
}
function supervise(g,c,lord,t){
 let q=rounds.get(c)
 if(!q||q.owner!==lord.name){
  q={owner:lord.name,start:t,index:0,notes:[],report:''};rounds.set(c,q)
 }
 if(!q.path){
  const stops=[['mine',[watchPoint,east,topEast,[524,158]]],['core',[[524,158],[351,158],[351,130]]],
   ['homes',[[351,130],[351,158],topWest,[202,126]]],['tools',[[202,126],[202,278],[233,278]]],
   ['farm',[[233,278],[202,278],west,[202,375]]],
   ['grow',[[202,375],west,hub,[351,416],[333,416]]],
   ['land',[[333,416],[351,416],hub,[351,309]]],
   ['plant',[[351,309],hub,east,[504,254]]],
   ['pad',[[504,254],east,[504,502],port]],['watch',[port,watchPoint]]]
  const available=lots(c)
  // Skip absent buildings while preserving road connections.
  let path=[]
  do{
   const [id,way]=stops[q.index];q.index=(q.index+1)%stops.length
   path.push(...way.slice(path.length?1:0))
   q.stop=available.find(v=>v.id===id)
  }while(!q.stop)
  q.path=path;q.start=t;q.read=false
 }
 const p=route(q.path,66,2,t-q.start)
 if(p.back){q.path=null;return supervise(g,c,lord,t)}
 p.progress=Math.max(0,(t-q.start-p.duration)/2)
 operator(g,lord,3,p,t,true)
 if(p.working&&!q.read){
  q.read=true
  if(q.stop.id==='watch'){
   q.report='T'+state.turn+' · '+q.notes.length+' setores · '+q.notes.join(' • ')
   q.notes=[]
   const popup=document.getElementById('colonyPopup')
   if(popup.dataset.sector==='watch')popup.querySelector('.surfaceSummary').textContent=q.report
  }else{
   const live=lots(c).find(a=>a.id===q.stop.id)
   if(live)q.notes.push(live.label+' · '+live.desc)
  }
 }
 return 'Supervisor · '+(p.working?(q.stop.id==='watch'?'Transmitindo':'Inspecionando'):'A caminho de')+' · '+q.stop.label
}
function workScene(g,c,t){
 const s=shifts.get(c),lord=owner33(c),dock=docks.get(c)
 let note=''
 const local=travelers.filter(tr=>tr.progress>0&&((tr.tx===c.x&&tr.ty===c.y)||(tr.sx===c.x&&tr.sy===c.y)))
 residents(g,c,t)
 for(const tr of local)if(tr.type==='missile'&&tr.tx===c.x&&tr.ty===c.y&&tr.progress>.67){
  passage(g,1,120+260*tr.progress,45+220*tr.progress,.7,93,t,raceAt(tr),tr.level>=6?3:2)
 }
 if(s&&c.population){
  const jobs=[['farm',1,s.farm],['mine',0,s.mine],['core',3,s.core]]
  if(c.green||stageIndexOf(c)>=1)jobs.push(['grow',1,s.farm])
  if(c.plant||stageIndexOf(c)>=2)jobs.push(['plant',2,s.mine])
  if(survey(c).short||c.itemBoosts.industry)jobs.push(['tools',2,1])
  jobs.sort((a,b)=>Number(b[0]===c.focus)-Number(a[0]===c.focus))
  // A worker finishes the current batch before accepting another one.
  // Changes of focus, population and output therefore never move a worker mid-route.
  if(!crews.has(c))crews.set(c,new Map())
  const roster=crews.get(c)
  let seats=Math.min(c.population,jobs.length)
  for(const [id,worker] of roster){
   if(t>=worker.until){roster.delete(id);continue}
   seats--
  }
  for(const [id,job,amount] of jobs){
   if(seats<=0)break
   if(amount<=0||roster.has(id)||s.claimed?.has(id))continue
   ;(s.claimed??=new Set()).add(id)
   const dwell=3+Math.min(6,amount/5),speed=c.focus===id?48:40
   const duration=route(lanes[id],speed,dwell,0).duration
   const start=t+roster.size*.65
   roster.set(id,{job,dwell,speed,start,until:start+duration*2+dwell+1.4})
   seats--
  }
  for(const [id,{job,dwell,speed,start}] of roster){
   if(t<start)continue
   const p=route(lanes[id],speed,dwell,t-start)
   operator(g,c,job,p,t)
  }
  const van=dispatch(c)
  if(!van.trip||t>=van.trip.end){
   const orders=van.pending
   const priority=['pad',nexusColonyEconomy(c).net<0?'farm':c.focus].find(k=>orders.has(k)&&k!==van.trip?.key)
   const key=priority||[...orders][0]
   van.trip=null
   if(key){
    orders.delete(key)
    const duration=route(lanes[key],79,1.6,0).duration
    van.trip={key,start:t,end:t+duration*2+3}
   }
  }
  if(van.trip){
   const key=van.trip.key,p=route(lanes[key],79,1.6,t-van.trip.start)
   vehicle(g,c,{farm:1,mine:2,plant:2,homes:3}[key]??0,p,t)
  }
  // Trânsito do dia a dia, conforme a era e o momento do planeta.
  const level=stageIndexOf(c),war=fronts(c).length,ways=[[west,topWest,topEast,east],[[202,502],[504,502],east],[west,hub,[351,500]]]
  const cars=[]
  if(level>=2)cars.push(3)
  if(state.turn-(c.hurtAt??-999)<40)cars.push(4)
  if(war)cars.push(5)
  if(state.builds.some(q=>q.id===c.id)||c.eraWork)cars.push(6)
  cars.slice(0,3).forEach((k,i)=>vehicle(g,c,k,route(ways[i],k===4?70:44,2,t+i*9),t,54))
  if(level>=5){
   const f=t*.045%1,x=120+f*560,y=230+90*Math.sin(f*9)
   oval(g,x,y+62,12,4,'#06132240')
   cell(g,'veiculos-'+raceArt[c.race],7,x,y+3*Math.sin(t*3),44,.5)
  }
 }
 if(lord)note=supervise(g,c,lord,t)+(note?' · '+note:'')
 else rounds.delete(c)
 note=[note,localFreight(g,c,t,local,dock)].filter(Boolean).join(' · ')
 const report=document.getElementById('fieldReport')
 if(report){
  const msg=note||(s?'Produção por turno · '+s.farm.toFixed(1)+' comida · '+s.mine.toFixed(1)+' materiais · '+s.core.toFixed(1)+' ciência':'')
  if(report.textContent!==msg)report.textContent=msg
 }
}

function dispatch(c){
 if(!dispatches.has(c))dispatches.set(c,{pending:new Set(),trip:null})
 return dispatches.get(c)
}

const flags=new Image()
flags.src='podium.webp'
function topColonies(){
 return aliveColonies().sort((a,b)=>stageIndexOf(b)-stageIndexOf(a)||b.techs.length-a.techs.length||
   b.population-a.population||String(a.id).localeCompare(String(b.id))).slice(0,3)
}
function orbitLabels(c,leader){
 const lord=owner33(c)
 return [leader&&'⚑ '+leader+'º da galáxia',c.hero&&'◆ Herói · '+c.hero.name,
   lord&&'▽ Sob domínio de '+lord.name,c.vassalIds?.length&&'♛ Vassalos · '+c.vassalIds.length].filter(Boolean)
}
function orbitalMarks(g,c,p,r,t,leader){
 const danger=fronts(c).length
 g.save();g.translate(p.x,p.y)
 ringHUD.compact(g,c,r,t,!!danger)
 if(leader)podiumFlag(g,-r*.73,-r*.47,Math.min(1.2,Math.max(.39,r/54)),t,leader)
 g.restore()
}
function podiumFlag(g,x,y,size,t,leader){
 if(flags.naturalWidth){
  g.save();g.translate(x,y)
  g.scale(size,size)
  g.fillStyle='#101626';g.fillRect(-2,-29,4,34)
  g.fillStyle='#e9efff';g.fillRect(-1,-29,2,34)
  const phase=(t*3.4+leader)%4,frames=[0,1,2,1,0],i=Math.floor(phase)
  const frame=k=>g.drawImage(flags,[7,165,322][k],[28,178,329][leader-1],151,125,-2,-32,36,30)
  frame(frames[i])
  g.globalAlpha=phase-i
  frame(frames[i+1])
  g.restore()
 }
}

// The local approach always follows the port corridor. Its clock never changes trade timing.
const portFlights=new WeakMap()
function localFreight(g,c,t,local,dock){
 let bay=portFlights.get(c)
 if(!bay){bay={seen:new WeakSet(),legs:[]};portFlights.set(c,bay)}
 const duration=5
 // Keep a recent arrival even when the orbital leg has already been removed.
 const recent=dock&&t-dock.t<2.6
 for(const tr of recent?[...local,dock.tr]:local){
  if(tr.type==='missile'||bay.seen.has(tr))continue
  const arrival=tr===dock?.tr||(tr.tx===c.x&&tr.ty===c.y)
  if(arrival&&(1-tr.progress)/tr.rate>duration)continue
  bay.seen.add(tr)
  if(!arrival&&tr.progress/tr.rate>duration)continue
  const start=tr===dock?.tr?dock.t-duration:arrival?t-Math.max(0,duration-(1-tr.progress)/tr.rate):t-tr.progress/tr.rate
  bay.legs.push({start,arrival,race:raceAt(tr)})
 }
 bay.legs=bay.legs.filter(l=>t-l.start<duration+(l.arrival?2.6:0))
 const landing=bay.legs.some(l=>l.arrival&&t-l.start>=duration)
 const flying=bay.legs.filter(l=>t-l.start<duration)
 if(!flying.length||landing){
  cell(g,fleetOf(c.race),0,520,583+Math.sin(t*2),50,.5)
 }
 // One representative per closely spaced group, with full counts below.
 const last=[-Infinity,-Infinity]
 for(const leg of flying.sort((a,b)=>a.start-b.start)){
  const lane=Number(leg.arrival)
  if(leg.start-last[lane]<.94)continue
  last[lane]=leg.start
  const u=Math.min(1,Math.max(0,(t-leg.start)/duration)),f=leg.arrival?u:1-u
  const dx=leg.arrival?476:-63,dy=619
  const x=527-dx*(1-f),y=559-dy*(1-f)
  g.save();g.globalAlpha=Math.min(1,Math.abs(y-559)/55)
  cargo(g,x,y,Math.atan2(dy,dx)+(leg.arrival?0:Math.PI),2.75-.85*f,leg.race)
  g.restore()
 }
 const status=[]
 if(flying.some(l=>l.arrival))status.push(flying.filter(l=>l.arrival).length+' chegando')
 if(flying.some(l=>!l.arrival))status.push(flying.filter(l=>!l.arrival).length+' saindo')
 if(landing)status.push(dock?.relay?'Transbordo':'Descarga')
 return 'Porto · '+(status.join(' / ')||'Nave estacionada')
}

const ruinImage=new Image()
ruinImage.src='ruins.webp'
function ruinedWorld(g,x,y,r,t,bridge){
 g.save();g.translate(x,y)
 const pulse=.5+.5*Math.sin(2*t),aura=g.createRadialGradient(0,0,r*.92,0,0,r*1.38)
 aura.addColorStop(0,'#deabff');aura.addColorStop(.32,'#9e44ff88');aura.addColorStop(1,'#7200ff00')
 g.globalAlpha=.64+.36*pulse;g.fillStyle=aura;g.fillRect(-1.4*r,-1.4*r,r*2.8,r*2.8)
 g.globalAlpha=1
 if(ruinImage.naturalWidth)g.drawImage(ruinImage,-r,-r,r*2,r*2)
 g.lineWidth=Math.max(1.6,r*.024);g.strokeStyle='#ce8dff'
 g.beginPath();g.arc(0,0,r*1.025,0,Math.PI*2);g.stroke()
 if(bridge){
  g.strokeStyle='#61f7ff';g.setLineDash([r*.25,r*.09]);g.lineDashOffset=-t*r*.18
  g.beginPath();g.arc(0,0,r*1.1,0,Math.PI*2);g.stroke()
 }
 g.restore()
}
function residents(g,c,t){
 const level=Math.max(0,stageIndexOf(c))
 const paths=[[west,east],[west,topWest,topEast],[topWest,west,[202,380]],[topEast,east,[504,502]], [hub,[351,500]]]
 if(level>=1)paths.push([[202,502],[504,502]])
 if(level>=3)paths.push([[490,48],[490,158],topEast,east])
 if(level>=5)paths.push([[188,565],[188,502],[351,502],hub])
 if(level>=7)paths.push([[351,614],hub])
 if(level>=8)paths.push([[351,414],[504,414],east])
 const hungry=c.famine?.told,party=(c.scars||[]).some(s=>s.k===12&&state.turn-s.at<20)
 const mood=hungry?[14,2,14,1,6]:hasFx(c,'greve')?[13,13,0,13,1]:party?[12,10,3,12,9]:fronts(c).length?[4,5,0,4,6,1]:[0,1,3,2,8,7,1,9,0,10,3,11,6]
 const n=Math.max(0,Math.min(36,c.population-(crews.get(c)?.size||0),Math.floor(Math.log2(1+c.population)*1.25+level*1.3)))
 for(let i=0;i<n;i++){
  const p=route(paths[i%paths.length],24+i%9,1,t+i*7.73)
  p.working=false
  p.y+=i%2?10:-8;p.x+=(i%3-1)*8
  if(i===0&&level>=4&&!hungry)resident(g,c,15,p,t)
  else if(i%5<2)operator(g,c,4,p,t+i,false,true)
  else resident(g,c,mood[i%mood.length],p,t+i)
 }
}
const signals=new WeakMap()
function signalAt(x,y,label,color,blast=false){
 const c=state?.colonies.find(v=>v.x===x&&v.y===y)
 if(!c)return
 const time=performance.now()/1000
 scar(c,label)
 const priority=blast?4:['Ataque','Evolução','Ascensão','Repelido'].includes(label)?3:['Partida','Entrega','Transbordo'].includes(label)?1:2
 const active=(signals.get(c)||[]).filter(e=>time-e.time<3.2&&label!==e.label)
 active.unshift({time,label,color,blast,priority})
 signals.set(c,active.sort((a,b)=>b.priority-a.priority).slice(0,5))
}
function atmosphericFX(g,c,p,r,t){
 if(r<12)return
 const now=performance.now()/1000
 const events=signals.get(c)||[]
 const e=events.find(v=>now-v.time<3.2)
 const scene=e&&sceneArt[e.label]
 g.save();g.translate(p.x,p.y)
 if(scene){
  const age=(now-e.time)/3.2
  if(e.blast&&scene[0]!=='explosao'&&scene[0]!=='impacto')fx(g,'explosao',-r*.2,-r*.1,1.5*r,age*2)
  fx(g,scene[0],0,-r*.12,r*(['areia','nevasca','solar','escudo'].includes(scene[0])?2.3:1.9),age*1.15)
  if(e.label==='Piratas')for(let i=0;i<3;i++)ship(g,'frota-pirata',i,r*(-2+age*4.4-i*.5),r*(-.5+i*.4),.1,r*.62,t)
 }
 g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.clip()
 const tint=architecture[c.race]||'#75ffff'
 if(r>24){
  for(const [x,y] of [[-.49,-.47],[0,-.26],[.53,.19]].slice(0,Math.min(3,stageIndexOf(c)+1))){
   g.globalAlpha=.55+.4*Math.sin(t*3+x*8)
   flare(g,x*r,y*r,r*.1,tint)
  }
  g.globalAlpha=1
  const phase=(t*.36)%1
  const stripe=g.createLinearGradient(0,-r,0,r)
  stripe.addColorStop(0,tint+'00');stripe.addColorStop(.55,tint+'36');stripe.addColorStop(1,tint+'00')
  g.fillStyle=stripe;g.fillRect(-r,r*(phase*2-1),2*r,.04*r)
 }
 if(e){
  const age=now-e.time,f=(age%1.05)/1.05
  if(e.blast){
   if(!scene)eruption(g,-r*.25,-r*.07,1.3*r,age*.78)
  }else{
   g.globalAlpha=1-f;g.strokeStyle=e.color;g.lineWidth=Math.max(1,r*.033)
   g.beginPath();g.ellipse(0,r*(.38-.5*f),r*(.1+.9*f),r*.25,0,0,Math.PI*2);g.stroke()
   for(let i=0;i<9;i++){
    const a=i*2.4,f2=(f+i*.29)%1
    g.globalAlpha=Math.sin(f2*Math.PI)
    flare(g,r*.53*Math.cos(a),r*(.34-f2*.94),r*.075,e.color)
   }
  }
  if(r>=42){
   g.globalAlpha=Math.min(1,(3.2-age)*3)
   g.font='bold '+Math.min(17,r*.16)+'px sans-serif';g.textAlign='center';g.textBaseline='middle'
   const w=Math.min(1.3*r,g.measureText(e.label).width+14)
   g.fillStyle='#031027ee';g.beginPath();g.roundRect(-w/2,.53*r,w,.25*r,5);g.fill()
   g.fillStyle=e.color;g.fillText(e.label,0,.66*r,w-5)
  }
 }
 g.restore()
}

// Unwrap visible latitudes into a panorama. Cache projection geometry per size.
// A second pass across the same biome supplies the unseen hemisphere.
const axialMaps=new Map(), axialFrames=new WeakMap(), axialTextures=new Map()
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)')
let cloudMap,lightMap
function mapPixels(name){
 const s=art(name)
 if(!s.ready)return null
 const p=document.createElement('canvas');p.width=1024;p.height=512
 const q=p.getContext('2d',{willReadFrequently:true});q.drawImage(s.img,0,0,1024,512)
 try{return new Uint32Array(q.getImageData(0,0,1024,512).data.buffer)}catch{return null}
}
function axialSurface(g,id,r,t,c,level=0){
 if(!Number.isFinite(c.x))return false
 if(lowMotion.matches)t=0
 let tex=axialTextures.get(id)
 if(!tex){
  tex=mapPixels('mapa-'+id)
  if(!tex)return false
  axialTextures.set(id,tex)
 }
 cloudMap||=mapPixels('nuvens');lightMap||=mapPixels('luzes-noturnas')
 const n=r<17?56:r<40?96:r<77?176:r<150?320:448
 let uv=axialMaps.get(n)
 if(!uv){
  uv=new Int32Array(n*n*3)
  for(let y=0;y<n;y++){
   const v=(y+.5)*2/n-1,half=Math.sqrt(1-v*v),row=Math.min(511,Math.floor((Math.asin(v)/Math.PI+.5)*512))*1024
   for(let x=0;x<n;x++){
    const k=3*(y*n+x),u=(x+.5)*2/n-1,z=Math.sqrt(Math.max(0,1-u*u-v*v))
    uv[k]=Math.round(Math.asin(clamp(u/half,-1,1))*512/Math.PI)
    uv[k+1]=row
    // Sol no alto à esquerda, com borda azulada da atmosfera.
    uv[k+2]=Math.round(256*Math.min(1.08,.24+Math.max(0,.84*z-.5*u-.46*v)))
   }
  }
  axialMaps.set(n,uv)
 }
 let f=axialFrames.get(c)
 if(!f||f.paper.width!==n||f.id!==id){
  const paper=document.createElement('canvas');paper.width=paper.height=n
  const ctx=paper.getContext('2d'),frame=ctx.createImageData(n,n)
  f={paper,ctx,frame,id,out:new Uint32Array(frame.data.buffer)}
  axialFrames.set(c,f)
 }
 const speed=1/(54+Math.abs(c.x*13+c.y)%29),start=Math.floor(Math.abs(c.x*71+c.y*37))%1024
 const shift=Math.floor(t*speed*1024),sky=Math.floor(t*speed*1.45*1024)+start
 const glow=lightMap&&level>=2?Math.min(420,90+level*34):0,clouds=cloudMap&&c.biome!=='volcano'?cloudMap:null
 const stamp=shift+(clouds?'c':'n')+glow
 if(f.stamp!==stamp&&(f.at==null||t<f.at||Math.abs(t-f.at)>(r<40?.18:.05)||f.stamp.length!==stamp.length)){
  const out=f.out
  for(let i=0,k=0;i<out.length;i++,k+=3){
   const row=uv[k+1],col=uv[k]-shift+start,s=uv[k+2],p=tex[row+(col&1023)]
   let R=p&255,G=p>>8&255,B=p>>16&255
   if(clouds){
    const a=clouds[row+(uv[k]-sky&1023)]&255
    if(a>8){const m=a*.82;R+=(255-R)*m>>8;G+=(255-G)*m>>8;B+=(255-B)*m>>8}
   }
   R=R*s>>8;G=G*s>>8;B=B*s>>8
   if(glow&&s<150){
    const q=lightMap[row+(col&1023)],e=glow*(150-s)
    R+=(q&255)*e>>14;G+=(q>>8&255)*e>>14;B+=(q>>16&255)*e>>14
   }
   out[i]=0xff000000|(B>255?255:B)<<16|(G>255?255:G)<<8|(R>255?255:R)
  }
  f.ctx.putImageData(f.frame,0,0);f.stamp=stamp;f.at=t
 }
 g.drawImage(f.paper,-r,-r,2*r,2*r)
 const light=g.createRadialGradient(0,0,.8*r,0,0,r)
 light.addColorStop(0,'#68dfff00');light.addColorStop(.7,'#3a9fff2e');light.addColorStop(1,'#68dfff91')
 g.fillStyle=light;g.fillRect(-r,-r,2*r,2*r)
 return true
}
function archiveWorld(c,gs,legacy=false){
 if(c.memorial)return
 const last=stageIndexOf(c)
 const peak=Math.max(last,c.peakEra??-1)
 const death=legacy?gs.log?.find(l=>l.ids?.includes(c.id)&&l.msg.includes('tornou-se uma colônia em ruínas'))?.turn??gs.worldHistory?.find(l=>l.text===c.name+' tornou-se uma colônia em ruínas')?.turn:gs.turn
 const traces=(gs.log||[]).filter(l=>l.ids?.includes(c.id)&&(!death||l.turn<=death)&&/evoluiu de |descobriu |nasceu!|Praga em |Desastre natural/.test(l.msg)).slice(0,3).reverse().map(l=>[l.turn,l.msg])
 c.memorial={name:c.name,race:c.raceName,people:c.personalityName,last,peak,eras:c.eraRecords||[],death,age:c.age,techs:c.techs?.length,hero:c.hero?.name,legacy,traces}
}
function memorialPanel(c){
 archiveWorld(c,state,true)
 const m=c.memorial,s=nexusEscape
 const era=i=>STAGES[i]?'Nv. '+(i+1)+' · '+s(STAGES[i].name):'Sem registro'
 const lines=m.traces.map(([turn,msg])=>'<li><b>T'+s(turn)+'</b> '+s(msg)+'</li>')
 if(m.eras?.length)lines.unshift("<li><b>Avanços por idade</b><br>"+m.eras.map(([level,age])=>s(age)+" ciclos · "+era(level)).join("<br>")+"</li>")
 if(m.death!=null)lines.push('<li><b>T'+s(m.death)+'</b> Extinção da civilização</li>')
 if(m.bridge)lines.push('<li><b>T'+s(m.bridge.turn)+'</b> Ponte estratégica de '+s(m.bridge.name)+'</li>')
 return `<section class="legacyWorld"><div class="legacyRow"><img class="ruinPortrait" src="${ruinImage.src}" alt=""><div><small>MEMORIAL · NOME ORIGINAL</small><strong>${s(m.name)}</strong>${[m.race,m.people].filter(Boolean).map(s).join(' · ')}</div></div>
 <small>${m.legacy?'MAIOR NÍVEL REGISTRADO':'AUGE DA CIVILIZAÇÃO'}</small>
 <strong>${era(m.peak)}</strong>
 ${m.last!==m.peak?'Último estágio · '+era(m.last)+'<br>':''}
 ${[m.age!=null?s(m.age)+' ciclos de vida':'',m.techs!=null?s(m.techs)+' tecnologias':'',m.hero?'Herói · '+s(m.hero):''].filter(Boolean).join(' · ')}
 ${lines.length?'<ul>'+lines.join('')+'</ul>':''}
 ${m.death==null?'<div>Turno da extinção desconhecido</div>':''}</section>`
}
const relicAtlas=new Image()
relicAtlas.src='relics.webp'
function paintItem(g,i,x,y,w){
 if(relicAtlas.naturalWidth)g.drawImage(relicAtlas,i%6*128,Math.floor(i/6)*128,128,128,x-w/2,y-w/2,w,w)
}
function gameItem(i){
 return '<b aria-hidden="true" class="gcIcon art'+i+'"></b>'
}
function applyArt(){
 const items={}
 const groups=['🗺','🌍🌐🪐','🚨⚠🆘❌','★☆⭐✨','📚','💰🪙','👥','👑♛🔱','⚙','🌱','🏭','🏘🏠🌆','⚔🗡','🛡💪','🔬','🧪','🧬','⚡','🌾🍽','⛏🪓','📦','🛸','🚀','💎','🔩','💊❤','💀☠🪦👻','🏆🎉','🔭','💥','📡','📊📈','👽','🤖👾','🔧','🏴🏁⚑','⏱','👤🧑','🩻','🗿','🔮🪬','🎯','🌉🛣','🏗','🔩','🔎🔍','🔥','🌳','♫♩','🔇','🗑','🧭','🌋','🌌🌀','🎖◆','🏛','🏰','🦠','💡','⏳😴','🕊','🚚🛒','🤝','🎭','🧠','🪨','🍞','🧰','🖱','🔗▽','♻🔄','📅']
 groups.forEach((s,i)=>{for(const key of s)items[key]=i})
 Object.assign(items,{'👤':6,'🤖':24,'🧑🏻‍🚀':37,'♩̸':49,'🦷':26,'😊':6,'📌':35,'🎨':23,'⏸':36,'🔴':2,'🟡':5,'🟢':9,'🟣':23,'⚖':55,'▶':22})
 const pattern=/🧑🏻‍🚀|♩̸|[♫♩★☆⚑♛◆▽]|\p{Extended_Pictographic}(?:\p{Emoji_Modifier}|\uFE0F|\u200D\p{Extended_Pictographic})*/gu
 function visit(node){
  if(node.nodeType===1){
   if(node.matches('svg,script,style,textarea,input,canvas,.gcIcon'))return
   for(const child of [...node.childNodes])visit(child)
  }else if(node.nodeType===3&&node.isConnected){
   const value=node.data
   pattern.lastIndex=0
   if(!pattern.test(value))return
   const out=document.createDocumentFragment()
   let end=0
   pattern.lastIndex=0
   for(const match of value.matchAll(pattern)){
    const key=match[0].replaceAll('\uFE0F','')
    out.append(value.slice(end,match.index))
    if(node.parentElement?.closest('option,title')){end=match.index+match[0].length;continue}
    const icon=document.createElement('b')
    icon.className='gcIcon art'+(items[key]??items[Array.from(key)[0]]??4)+(key==='☆'?' inactiveStar':'')
    icon.setAttribute('aria-hidden','true')
    out.append(icon)
    end=match.index+match[0].length
   }
   out.append(value.slice(end));node.replaceWith(out)
  }
 }
 applyArt.refresh=visit
 visit(document.body)
 new MutationObserver(records=>{
  for(const rec of records){
   if(rec.type==='characterData')visit(rec.target)
   else for(const node of rec.addedNodes)if(node.isConnected)visit(node)
  }
 }).observe(document.body,{childList:true,characterData:true,subtree:true})
}

const portraits={human:37,alien:32,robot:33,synth:38,lithoid:39}
const speciesHue={...architecture,human:'#ebf4ff',alien:'#98ff61',lithoid:'#ffad53'}
function speciesPortrait(c){
 return '<span class="racePortrait" style="--species:'+speciesHue[c.race]+'" aria-hidden="true">'+gameItem(portraits[c.race])+'</span>'
}
function mapSpecies(g,c,p,r,zones,rect,alertWidth){
 const sz=clamp(r*.63,15,34),half=sz/2
 const fav=favoriteColonyIds.has(c.id),gap=alertWidth?alertWidth/2+half+4:fav?half+1:0
 const y=p.y-r-(alertWidth?17:half+6)
 const x=p.x+(p.x-gap-half<2?gap:-gap)
 if(y+half<0||x+half<0||x-half>rect.width)return
 g.save()
 g.fillStyle='#021428';g.strokeStyle=speciesHue[c.race];g.lineWidth=1.25
 g.beginPath();g.arc(x,y,half,0,Math.PI*2);g.fill();g.stroke()
 paintItem(g,portraits[c.race],x,y,sz)
 zones.push([x-half-1,y-half-1,x+half+1,y+half+1])
 if(fav){
  const sx=x>p.x?p.x-gap:p.x+gap
  paintItem(g,3,sx,y,sz)
  zones.push([sx-half,y-half,sx+half,y+half])
 }
 if(watched.has(c.id)&&helpReasons(c).length){
  g.fillStyle='#ff3b4e';g.strokeStyle='#fff';g.lineWidth=1.2
  g.beginPath();g.arc(x+half*.8,y-half*.8,Math.max(4,half*.38),0,Math.PI*2);g.fill();g.stroke()
 }
 g.restore()
}
