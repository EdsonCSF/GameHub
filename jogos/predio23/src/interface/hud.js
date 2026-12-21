function draw(t){document.querySelector('footer').hidden=mode!=='menu';zones=[];if(mode==='cast')return castDraw31(castPage,Math.max(0,((castStop??t)-castStart)/1000));if(mode==='trip')return journey(t);if(mode=='menu'){g.drawImage(imgs[0],0,60,1672,881,0,0,960,495);rain(t);menuLife32(t/1000);g.save();g.globalCompositeOperation='screen';g.globalAlpha=.15+.13*Math.sin(t/350);rect(673,91,33,54,'#ff8350');rect(676,24,62,28,'#ffa634');g.restore()
let flow=t%2600/2600;g.save();g.globalAlpha=Math.sin(flow*Math.PI)*.7;rect(579+flow*206,187,9,57,cyan);g.restore()
rect(33,205,298,210,'#050923');let n=nextId();[['CONTINUAR  P'+(1+Math.floor(n/3))+' · '+(pendingBoss(n)?'Térreo':floorAt(1+Math.floor(n/3),n%3)),()=>pendingBoss(n)?startBoss((n+1)/3):play(n)],['NOVA PARTIDA',intro],['EXTRAS',extras],['PRÉDIOS',select],['OFICINA E DOSSIÊ',()=>workshop()],['CONFIGURAÇÕES',()=>options(menu)],['MELEKA GAMES',hub]].forEach(([s,f],i)=>btn(s,39,205+i*34,282,31,f,!i));return}
if(!board||mode==='modal')return
rect(0,0,960,530,'#060e21');txt((admin32.active()?'ADM ':'')+site(level),94,16,admin32.active()?13:16,palettes[level-1]);txt(floorCode()+' • '+(fighting()?'Chefe':annex()?'Secreto':floorName(sector)),94,35,14)
if(required){glyph('card',205,23,22,[gold,'#41baff','#ff7163'][sector]);txt((required-chips.length)+'/'+required,245,23,16)}
let task=kit30.tray?'Mochila':hidden()?'Escondido • espere passar':time<smoke?'Fumaça • '+Math.ceil(smoke-time)+' s':mode==='edit'?(swap===-2?'Primeira sala':swap>=0?'Segunda sala':sector===1&&level>=2?'Só vizinhas da vaga':'Siga as setas'):(objective()||goal()||hint())
txt(task,431,23,Math.min(18,460/task.length))
txt(time<frozen?'Pulso '+Math.ceil(frozen-time)+'s':'↔ '+moves+'/'+limit(level,sector),651,23,17,cyan)
if(found&&!decoded)pad33(720,155,'doc','Decifrar',decode33,gold,null,true);else if(kit30.tray)txt('Pausa',794,23,17,gold);else if(mode==='play'){glyph('bolt',754,23,21,gold);txt(kit30.energy+'/'+kit30.max,809,23,16,gold)}
pad33(885,66,'pause','','pause',cyan,null,true)
g.save();g.translate(0,46);g.scale(1,381/408);g.translate(0,-46);g.beginPath();g.rect(0,46,960,408);g.clip()
let z=mode=='edit'||slide?1:1+(zoom-1)*smooth31(1-(kit30.zoomIn||0)/.23),idx=board.indexOf(p)
let pan=(n,w)=>Math.min(0,Math.max(w*(1-z),w/2-n*z))
g.translate(pan(idx%4*240+x,960),46+pan((2-(idx>>2))*136+80,408)+(!quiet&&impact>time?Math.sin(t)*2:0));g.scale(z,z);g.translate(0,-46)
const preview=drag&&mode==='edit'&&swap===-1&&allowed(drag.i)&&progress30(drag)>.015?railState(drag.i,board.indexOf(-1),null,progress30(drag)*.82):null
const moving=slide||preview
for(let i=0;i<12;i++)if(moving?.i!==i&&moving?.b!==i)room(i,i%4*240,48+(2-(i>>2))*136)
if(moving)railDraw31(moving,!!preview)
g.restore();panel30()}
