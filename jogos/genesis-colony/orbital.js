// Local atlases. Source rectangles exclude the transparent padding between districts.
const worlds = new Image(), districts = new Image();
worlds.src='worlds.webp';
districts.src='districts.webp';
const districtFrames=[[25,25,565,510],[640,47,595,470],[12,555,600,585],[628,521,615,650]];
const habitats=new Image(),transit=new Image();
habitats.src='habitats.webp'; transit.src='transit.webp';
const surfaces={
 mountain:{tile:9,bed:'Terraço de rocha',stream:['#a7aebb','#8094ae','#506777'],mark:'#bee0ff'},
 forest:{tile:10,bed:'Fundação florestal',stream:['#65d9dd','#238fb7','#11578c'],mark:'#aaff88'},
 swamp:{tile:11,bed:'Plataforma elevada',stream:['#abd658','#427872','#254952'],mark:'#dbec61'},
 desert:{tile:5,bed:'Base térmica de arenito',stream:['#edb868','#b87343','#97522c'],mark:'#ffdc73'},
 ice:{tile:3,bed:'Base isolada',stream:['#f4ffff','#b6eaff','#69bad6'],mark:'#e5ffff'},
 volcano:{tile:4,bed:'Plataforma refratária',stream:['#c73919','#ff781d','#ffdc4f'],mark:'#ff963a'}
};
const atlas33={}
for(const [name,n] of Object.entries({roads:2,crew:5,buildings:5,terrain:3,stages:4})){
 const img=new Image();img.src=name+'.webp';atlas33[name]={img,n}
}
function sprite33(g,name,k,x,y,w,h=w){
 const {img,n}=atlas33[name];if(!img.naturalWidth)return
 const a=img.naturalWidth/n,b=img.naturalHeight/n
 const edges=name==='buildings'?[0,247,484,719,964,1254]:name==='crew'?[0,252,504,744,987,1254]:null
 const row=Math.floor(k/n),top=edges?edges[row]*img.naturalHeight/1254:b*row
 const bottom=edges?edges[row+1]*img.naturalHeight/1254:top+b
 g.drawImage(img,(k%n)*a+1,top+1,a-2,bottom-top-2,x-w/2,y-h/2,w,h)
}
function faction(c){return ['human','alien','robot','synth','lithoid'].indexOf(c.race)*5}
function foundation(c){return ['mountain','forest','swamp','desert','ice','volcano'].indexOf(c.biome)}
function owner33(c){return (c.overlordId&&state?.colonies.find(v=>v.id===c.overlordId&&v.alive))||(c.loan?.bound?{race:'synth',name:'NEXUS',raceName:'Cobrança orbital'}:null)}
function structure(g,c,name,k,x,y,w){
 sprite33(g,'terrain',foundation(c),x,y+w*.21,w*1.22,w*.96)
 sprite33(g,name,k,x,y-w*.075,w*.84)
}
function terrain(c){
 const variants={forest:[10,0,10,8],swamp:[11,6],mountain:[9,9,7],desert:[5,5,1],ice:[3],volcano:[4]}[c.biome]
 return variants[Math.floor(Math.abs(c.x*13+c.y*17))%variants.length]
}
const eras=['Posto pioneiro','Paço da cidade','Cidadela','Centro vertical','Palácio imperial','Agulha real','Senado planetário','Anel orbital','Pirâmide ancestral','Portal de ascensão','Elevador cósmico']
function lots(c){
 const l=Math.max(0,stageIndexOf(c)),r=faction(c),o=owner33(c),num=x=>nexusNumber(Math.floor(x))
 const a=[]
 function add(id,x,y,w,name,k,label,desc){a.push({id,x,y,w,name,k,label,desc})}
 add('cross',brook(333,c),333,121,'roads',1,'Travessia','Ponte local sobre o canal · '+c.biomeName)
 add('land',352,245,128,'stages',l,eras[l],'Marco de evolução · Nv. '+(l+1)+' · '+STAGES[l].name)
 add('core',348,86,103,'buildings',r+3,'Central de pesquisa · Lab '+(c.lab||0),num(c.resources.tech)+' pontos · '+c.techs.length+' tecnologias')
 add('mine',555,137,107,'buildings',r+1,'Mina · '+c.resource,num(c.resources.materials)+' materiais · Extração '+survey(c).skill+'%')
 add('cart',552,223,54,'stages',15,'Vagonete','Transporte da mina · '+c.resource)
 add('tools',253,278,58,'stages',14,'Ferramentas','Oficina de manutenção · '+num(c.resources.materials)+' materiais em estoque')
 add('pad',527,563,116,'stages',12,'Porto de carga',travelers.filter(a=>a.progress>0&&a.type!=='missile'&&((a.tx===c.x&&a.ty===c.y)||(a.sx===c.x&&a.sy===c.y))).length+' transportes em trânsito')
 for(let j=0;j<2+Math.min(2,nexusFarmLevel(c));j++)add('farm',164+j%2*64,395+Math.floor(j/2)*61,68,'terrain',6+(foundation(c)+j)%3,'Lavouras',num(c.resources.food)+' de comida · Agricultura +'+nexusFarmLevel(c))
 for(let i=0;i<Math.min(9,Math.ceil(c.population/24));i++)add('homes',170+i%3*47+(i>=6?50:0),65+Math.floor(i%6/3)*50+(i>=6?494:0),52,'buildings',r,'Moradias',num(c.population)+' hab. · Moral '+num(c.morale))
 if(l>=1||c.green)add('grow',296,421,88,'buildings',r+2,'Estufa +'+(c.green||0),'Cultivo protegido · '+num(c.resources.food)+' de comida')
 if(l>=2||c.plant)add('plant',462,236,84,'stages',11,'Indústria +'+(c.plant||0),'Processamento · '+num(c.resources.materials)+' materiais')
 if(o)add('watch',558,417,107,'buildings',faction(o)+4,'Torre de supervisão',o.name+' · '+o.raceName+' · '+(c.vassalRole==='bridge'?'Ponte':'Vassalagem'))
 return a
}
function city33(g,c,t){
 const all=lots(c),sel=g.canvas.closest?.('#colonyPopup')?.dataset.sector
 for(const {x,y,w,name,k,id} of all){
   if(id==='cross')continue
   if(['pad','tools','farm','cart'].includes(id))sprite33(g,name,k,x,y,w)
   else structure(g,c,name,k,x,y,w)
   if(id==='mine')for(let j=0;j<22;j++){
     const f=(t*1.7+j*.618)%1,dx=Math.sin(31*j)*36*f
     g.globalAlpha=1-f
     flare(g,x-14+dx,y+23-92*f*(1-f)+12*f,2+j%4,j%3?'#ffb546':'#fff8b5')
     if(j%3===0)oval(g,x-14+dx,y+19-33*f,3+6*f,3+5*f,'#c6ac8066')
   }
   g.globalAlpha=1
   if(['watch','core','mine','land'].includes(id))flare(g,x,y-w*.31,6+3*Math.sin(t*4+x),id==='watch'?'#ffc124':'#5dffff')
   if(id==='plant')for(let j=0;j<9;j++){
      const f=(j/9+t*.32)%1
      oval(g,x+18+18*f,y-25-f*56,4+7*f,4+7*f,'rgba(238,247,255,'+(.5*(1-f))+')')
   }
 }
 const lord=owner33(c)
 if(lord)sprite33(g,'crew',faction(lord)+3,509,440+Math.sin(t)*30,43)
}

const architecture={human:'#85eaff',alien:'#a1fc66',robot:'#609aff',synth:'#ff6ab7',lithoid:'#ffc279'};
function passage(g,k,x,y,a,w,t){
 if(!transit.naturalWidth)return
 const [u,v,b,h]=[[0,160,620,352],[628,202,605,262],[0,793,617,294],[617,803,637,268]][k]
 g.save();g.translate(x,y);g.rotate(a)
 g.drawImage(transit,u*768/1254,v*768/1254,b*768/1254,h*768/1254,-w/2,-w*h/b/2,w,w*h/b)
 g.globalCompositeOperation='lighter'
 if(k>=2){
   const alpha=g.globalAlpha;
   for(let j=0;j<36;j++){
     const f=(t*.82+j*.618)%1;
     g.globalAlpha=alpha*(1-f)*.93;
     g.fillStyle=j%5===0?'#fff':k===2?(j%2?'#ffb333':'#ff5122'):(j%2?'#76ffce':'#35ebaf');
     const size=(.7+w*.014)*(1-.55*f);
     g.fillRect(w*(.26-f*1.38),w*(.07+.21*f)*Math.sin(j*17+f*2),size*(1+f),size);
   }
   g.globalAlpha=alpha;
 }
 if(!k)for(let side of [-1,1])flare(g,-w*.444,w*.138*side,w*(.097+.022*Math.sin(t*18)),'#46ebff')
 else flare(g,(k===1?-.33:.26)*w,0,w*(.104+.013*Math.cos(t*15)),k===3?'#77ffcb':'#ff9820')
 g.restore()
}
function globe(g,id,x,y,r,level,clock,c={biome:'forest',race:'human'}){
  g.save();
  g.translate(x,y);
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  g.fillStyle='#164673';
  if(r>23){g.shadowColor='#329ff9';g.shadowBlur=12}
  g.fill();g.shadowBlur=0;
  g.save();g.clip();
  if(id>=9&&habitats.naturalWidth)g.drawImage(habitats,(id-9)*384+9,9,366,366,-r,-r,r*2,r*2);
  else if(id<9&&worlds.naturalWidth) g.drawImage(worlds,id%3*418+10,Math.floor(id/3)*418+10,398,398,-r,-r,r*2,r*2);
  g.restore();
  if(level>=0 && r>=11 && atlas33.stages.img.naturalWidth){
    const o=owner33(c)
    structure(g,c,"buildings",faction(c)+3,-.5*r,-.32*r,.51*r)
    if(level>=1)structure(g,c,'buildings',faction(c)+2,-.54*r,.3*r,.59*r)
    if(level>=2)structure(g,c,'buildings',faction(c)+1,.55*r,.29*r,.55*r)
    structure(g,c,'stages',level,0,-.04*r,r*1.06)
    if(o)structure(g,c,'buildings',faction(o)+4,r*.58,-.35*r,r*.71)

    if(level>=4){
      for(let j=0;j<1+Math.floor((level-4)/3);j++){
        const a=clock*.36+j*2.1;
        cargo(g,1.13*r*Math.cos(a),1.13*r*Math.sin(a),a+1.57,Math.min(1.5,r/80));
      }
    }
  }
  g.restore();
}
function cargo(g,x,y,a,s){
  passage(g,0,x,y,a,Math.max(14,s*30),performance.now()/1000);
}
function telemetry(g,c,p,r,level,rect,zones){
  const w=139,h=88;
  const status=STATE_LABELS[c.economicState]||STATE_LABELS.development;
  const race=RACES.find(a=>a.id===c.race);
  const war=Object.values(c.lastWarTurn||{}).some(turn=>state.turn-turn<=15);
  for(const [x,y] of [[p.x+r+7,p.y-44],[p.x-r-w-7,p.y-44],[p.x-w/2,p.y+r+10],[p.x-w/2,p.y-r-h-9]]){
    if(x<4||x+w>rect.width-4||y<54||y+h>rect.height-4||
      (x+w>rect.width-55&&y+h>rect.height-154)||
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
    g.fillStyle=war?'#ff7973':status.color;g.fillText(war?'Em guerra':status.label,9,79,120);
    g.restore();return true;
  }
  return false;
}

function orbitalRadius(stage){
  return Math.max(Math.max(15,stage.radius)*mapZoom,Math.min(18,7+STAGES.indexOf(stage)*1.4));
}
function atmosphericFX(g,c,p,r,t){
  if(r<18)return;
  const danger=c.economicState==='survival'||Object.values(c.lastWarTurn||{}).some(v=>state.turn-v<=15);
  g.save();g.translate(p.x,p.y);
  g.strokeStyle=danger?'#ff635d':'#6ffaea';
  g.lineWidth=1.6;g.beginPath();g.arc(0,0,r+4,t*.28,t*.28+1.25);g.stroke();
  g.fillStyle=danger?'#ff8254':c.focus==='farm'?'#a6ff94':'#ffd390';
  for(let i=0;i<12;i++){
    const f=(t*.54+i*.37)%1;
    g.globalAlpha=1-f;g.fillRect(Math.sin(i*7)*r*.42+f*7,r*(.32-f*.78),2,2);
  }
  g.restore();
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
  village(el.getContext('2d'),c,now);
}

// Static geography is cached independently of the live population and transport layers.
const geography=document.createElement('canvas');
geography.width=640;geography.height=680;
let geographyKey='';
const palettes={
 forest:['#629948','#296342','#97d254'],swamp:['#52745a','#234c47','#bdcf43'],
 ice:['#9bbfcd','#407194','#ddffff'],volcano:['#675061','#382e46','#ee723e'],
 mountain:['#858697','#343745','#ced5d9'],desert:['#d29754','#8f5137','#efcc72']
};
function oval(g,x,y,w,h,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
}
function brook(y,c){return 85+32*Math.sin(y*.014+c.x)+14*Math.sin(y*.023)}
function landscape(c){
  const g=geography.getContext('2d');
  const [soil,dark,light]=palettes[c.biome]||palettes.forest;
  let seed=(c.x*7281+c.y*113)|0;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  g.fillStyle=soil;g.fillRect(0,0,640,680);
  for(let i=0;i<14500;i++){
    const x=rand()*640,y=rand()*680;
    g.fillStyle=rand()>.5?'#ffff991c':'#00143717';
    const d=i<1300?24:5;g.fillRect(x|0,y|0,d,d*.7);
  }
  for(let y=0;y<680;y+=3){
    const x=brook(y,c),w=26+6*Math.sin(y*.04);
    const [rim,water,core]=surfaces[c.biome].stream;for(const [m,col] of [[12,dark],[8,soil],[3,rim],[0,water],[-9,core]]){
      g.fillStyle=col;g.fillRect(x-w-m,y,(w+m)*2,4);
    }
  }
  for(let i=0;i<470;i++){
    const x=rand()*640,y=rand()*680;
    if(Math.abs(x-brook(y,c))<38||Math.abs(y-333)<34)continue;
    if(x>146&&x<588&&y>90&&y<588)continue;
    const d=6+rand()*14;
    sprite33(g,'roads',['forest','swamp'].includes(c.biome)?3:2,x,y,d*3.7)
  }
  const road=atlas33.roads.img
  if(!road.naturalWidth)return
  const k=road.width/1254
  function street(x,y,len,vertical=false){
    if(len<=0)return
    g.save();g.translate(x,y);if(vertical)g.rotate(Math.PI/2)
    for(let j=0;j<len;j+=88){
      const w=Math.min(88,len-j)
      g.drawImage(road,36*k,232*k,546*k*w/88,199*k,j,-15,w,30)
    }
    g.restore()
  }
  street(202,158,344);street(202,502,302)
  street(202,143,374,true);street(504,143,376,true)
  street(351,112,65,true);street(351,299,267,true)
  const cx=brook(333,c)
  street(0,333,cx-55);street(cx+55,333,640-cx-55)
  g.drawImage(road,638*k,170*k,593*k,324*k,cx-58,305,116,56)
}
function village(g,c,t){
  const level=Math.max(0,STAGES.findIndex(s=>s.id===c.stage));
  const key=[c.id,c.x,c.y,c.biome].join('/');
  if(geographyKey!==key){landscape(c);geographyKey=atlas33.roads.img.naturalWidth?key:""}
  g.drawImage(geography,0,0);
  for(let i=0;i<57;i++){
    const y=(i*61+t*31)%680;
    if(Math.abs(y-333)>27){
      g.fillStyle=surfaces[c.biome].mark+'aa';g.fillRect(brook(y,c)+16*Math.sin(i*11),y,7,2);
    }
  }
  city33(g,c,t)
  for(let i=0;i<32;i++){
   const hot=c.biome==='volcano',x=(i*319+t*15)%640,y=((i*79+t*(hot?-34:22))%680+680)%680
   oval(g,x,y,1+i%2,2,surfaces[c.biome].mark+'b0')
  }
  const paths={
    farm:[[351,333],[202,333],[202,381]],mine:[[351,333],[504,333],[504,158],[545,158]],
    gather:[[351,333],[202,333],[202,157],[202,121]],explore:[[351,333],[5,333]],
    war:[[351,333],[504,333],[631,333]],port:[[351,333],[351,502],[504,502],[526,539]]
  };
  const routes=Object.values(paths);
  const count=Math.min(c.population,24,Math.ceil(Math.sqrt(c.population)*1.8));
  for(let i=0;i<count;i++){
    const path=i%3===0?(paths[c.focus]||paths.gather):routes[i%routes.length];
    const lens=path.slice(1).map(([x,y],j)=>Math.hypot(x-path[j][0],y-path[j][1]))
    const total=lens.reduce((a,b)=>a+b),u=(t*(29+i%5*3)/total+i*.618)%2
    let rem=(1-Math.abs(1-u))*total,j=0
    while(j<lens.length-1&&rem>lens[j])rem-=lens[j++]
    const a=path[j],b=path[j+1],x=a[0]+(b[0]-a[0])*rem/lens[j]+Math.sin(i)*7,y=a[1]+(b[1]-a[1])*rem/lens[j]+Math.cos(i)*7

    oval(g,x+2,y+4,9,5,'#06132266');
    const job=path===paths.mine?0:path===paths.farm?1:path===paths.gather||path===paths.explore?3:2
    g.save();g.translate(x,y-11);if((b[0]-a[0])*(u<1?1:-1)<0)g.scale(-1,1)
    const gait=Math.sin(t*8+i)*1.8
    for(const side of [-1,1]){
      g.save();g.beginPath();g.rect(side<0?-17:0,6,17,11);g.clip()
      sprite33(g,'crew',faction(c)+job,side*gait,0,34);g.restore()
    }
    g.beginPath();g.rect(-17,-17,34,23);g.clip();sprite33(g,'crew',faction(c)+job,0,0,34);g.restore()
  }
  const phase=t%18
  g.save();g.translate(18+604*(1-Math.abs(phase/9-1)),333);if(phase>9)g.scale(-1,1)
  sprite33(g,'crew',faction(c)+4,0,0,51);g.restore()


  for(const tr of travelers){if(!tr.progress)continue;
    const arrives=tr.tx===c.x&&tr.ty===c.y;
    if(!arrives&&!(tr.sx===c.x&&tr.sy===c.y))continue;
    const f=arrives?tr.progress:1-tr.progress;
    if(tr.type!=='missile')cargo(g,51+476*f,40+520*f,arrives?.83:3.97,3.3-f*1.1);
    else if(arrives&&f>.67) {
      passage(g,1,120+260*f,45+220*f,.7,93,t);
      g.fillStyle='rgba(255,73,29,'+(.2*Math.abs(Math.sin(t*8)))+')';g.fillRect(0,0,640,680);
    }
  }
  if(level>1)cargo(g,(t*60)%800-80,67+Math.sin(t)*16,0,1.9);
  for(let j=0;j<4;j++)oval(g,527+49*Math.cos(j*1.57),560+40*Math.sin(j*1.57),4,4,Math.sin(t*5)>0?'#fff694':'#c07a3a');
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
   const hit=all.find(p=>p.id===id)
   summary.textContent=hit?hit.label+' · '+hit.desc:overview
 }
 select(popup.dataset.sector)
 el.onclick=e=>{
   const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)*640/rect.width,y=(e.clientY-rect.top)*680/rect.height
   const hit=all.filter(p=>Math.abs(x-p.x)<p.w*.58&&Math.abs(y-p.y)<p.w*.63).sort((a,b)=>Math.hypot(x-a.x,y-a.y)-Math.hypot(x-b.x,y-b.y))[0]
   select(hit?.id)
   if(!hit&&(Math.abs(y-333)<20||Math.abs(x-351)<20&&y>122&&y<576||x>=185&&x<=521&&y>=140&&y<=519&&Math.min(Math.abs(x-202),Math.abs(x-504),Math.abs(y-158),Math.abs(y-502))<18))summary.textContent="Vias internas · Transporte de equipes e insumos"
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
     img.width=img.height=90;sprite33(img.getContext('2d'),name,k,45,45,88)
     const span=document.createElement('span'),title=document.createElement('strong');title.textContent=label;span.append(title,desc)
     b.append(img,span);list.append(b)
     if(id)b.onclick=()=>{select(id);open(false);popup.scrollTop=0}
   }
   list.replaceChildren()
   row('terrain',foundation(c),surfaces[c.biome].bed,'Base de '+c.biomeName+' · '+c.raceName)
   for(const p of new Map(all.map(p=>[p.id,p])).values())row(p.name,p.k,p.label,p.desc,p.id)
   if(!owner33(c))row('buildings',faction(c)+4,'Torre de supervisão','Ausente · Nos vassalos, usa a arquitetura de quem supervisiona.')
   ;['Mineração · perfuratriz','Cultivo · colheita','Manutenção · chave','Pesquisa · terminal','Transporte · veículo local'].forEach((s,j)=>row('crew',faction(c)+j,s,c.raceName))
   STAGES.forEach((s,j)=>row('stages',j,(j+1)+' · '+eras[j],s.name+(stageIndexOf(c)===j?' · Atual':'')))
   list.scrollTop=Number(popup.dataset.cityScroll)||0
   list.onscroll=()=>{popup.dataset.cityScroll=list.scrollTop}
 }
 open(!!popup.dataset.guide)
 btn.onclick=()=>{popup.dataset.cityScroll=0;open(!popup.dataset.guide);popup.scrollTop=0}
}

const fleet=new Image(), fire=new Image(), earth=new Image(), impacts=[];
fleet.src='fleet.webp';fire.src='bursts.webp';
function flare(g,x,y,r,colour){
  const glow=g.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,'white');glow.addColorStop(.2,colour);glow.addColorStop(1,'#137aff00');
  g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2);
}
function eruption(g,x,y,w,age){
  if(!fire.naturalWidth||age<0||age>=1)return;
  g.save();g.globalCompositeOperation='lighter';
  const f=age*8;
  for(let i=Math.floor(f);i<=Math.ceil(f);i++){
    g.globalAlpha*=1-Math.abs(i-f);
    g.drawImage(fire,i%3*192,Math.floor(i/3)*192,192,192,x-w/2,y-w/2,w,w);
    g.globalAlpha=1;
  }
  g.restore();
}
function renderImpacts(t){
  for(let i=impacts.length-1;i>=0;i--){
    const e=impacts[i],p=worldToScreen(e.x,e.y);
    if(t-e.time>1)impacts.splice(i,1);
    else eruption(mapCtx,p.x,p.y,Math.min(85,24+mapZoom*18),t-e.time);
  }
}
const frames=[[0,8,627,166],[0,178,627,137],[66,320,477,144],[0,470,627,155]];
function flyby(g,k,x,y,a,w,t){
  if(!fleet.naturalWidth)return;
  const box=frames[k],h=w*box[3]/box[2];
  g.save();g.translate(x,y);g.rotate(a);
  g.drawImage(fleet,...box,-w/2,-h/2,w,h);
  g.globalCompositeOperation='lighter';
  const comet=k===3,tail=comet?.32:-.40;
  flare(g,w*tail,0,w*(.18+.025*Math.sin(t*17)),'#34afff');
  if(!comet&&w>36)flare(g,w*.21,-h*.14,1+w*.034*Math.pow(Math.max(0,Math.sin(t*5)),10),'#ff9c36');
  const alpha=g.globalAlpha;
  for(let j=0;j<(comet?32:10);j++){
    const f=(t*(comet?.76:1.6)+j*.618)%1;
    g.globalAlpha=alpha*(1-f);
    g.fillStyle=j%3?'#80dfff':'white';
    g.fillRect(w*(tail-f*(comet?1.2:.48)),h*Math.cos(j*7)*(.1+f*.42),1+w*.012,1.1);
  }
  g.restore();
}
let driftX=0,driftY=0;
function orbitalTraffic(g,rect,t,dx,dy){
  driftX=clamp(driftX+dx*.13,-38,38);driftY=clamp(driftY+dy*.13,-60,60);
  g.save();
  // Uninhabitable gas giant in the far parallax layer.
  g.globalAlpha=.34
  globe(g,2,rect.width*.83+driftX*.35,rect.height*.17+driftY*.35,Math.min(rect.width*.14,85),-1,t)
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
    const f=((t+start)%period)/duration;
    if(f>1)continue;
    const w=Math.min(160,rect.width*[.31,.23,.16,.35,.3,.32][k]);
    const d=(f-.5)*(rect.width+3*w);
    const x=rect.width/2+d*Math.sign(Math.cos(angle))+driftX*(k+1)*.33;
    const y=rect.height*row+d*Math.sin(angle)+driftY*(k+1)*.33;
    g.globalAlpha=k===3?.88:.77;
    if(k>3)passage(g,k-2,x,y,angle,w,t);else flyby(g,k,x,y,angle,w,t);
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
  if(!lookup){globe(g,0,330,164,133,4+turns%4,t);eruption(g,330,150,100,t-spinAt);return}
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
  const count=4+((turns+Math.floor(t/9))%4);
  for(let j=0;j<16;j++){
    const angle=phase*2*Math.PI+j*Math.PI/8,z=Math.cos(angle);
    if(z<.15||!districts.naturalWidth||(j+2)%8>=count)continue;
    const y=[-24,42,-59,10,75,-30,12,45][j%8];
    const x=Math.sin(angle)*Math.sqrt(18000-y*y);
    const w=(j%4===0?105:63)*z;
    g.drawImage(districts,...districtFrames[[3,1,2,0][j%4]],x-w/2,y-w*.68,w,w);
    flare(g,x,y,5+3*Math.sin(t*4+j),'#ffb951');
    eruption(g,x,y,70,(t+j*.76)%6);
  }
  eruption(g,-52,22,96,elapsed);eruption(g,44,-31,86,elapsed-.44);
  eruption(g,4,44,96,elapsed-1.12);
  g.restore();
  const a=t*.54;
  flyby(g,2,330+237*Math.sin(a),160+103*Math.cos(a),Math.atan2(-103*Math.sin(a),237*Math.cos(a)),94,t);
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
   flyby(g,k,w/2+d*Math.sign(Math.cos(angle)),h*row+d*Math.sin(angle),angle,size,t);
 }
 if(t>=nextMenuComet){
   const rand=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
   menuComet={start:t,k:3+Math.floor(rand()*3),angle:rand()<.5?.28:2.86,row:.12+rand()*.23};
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
