function draw(t){document.querySelector('footer').hidden=mode!=='menu';zones=[];if(mode==='cast')return castDraw31(castPage,Math.max(0,((castStop??t)-castStart)/1000));if(mode==='trip')return journey(t);if(mode=='menu')return inicio34(t)
if(!board||mode==='modal')return
rect(0,0,960,530,'#060e21');txt((admin32.active()?'ADM ':'')+site(level),94,16,admin32.active()?13:16,palettes[level-1]);txt(floorCode()+' • '+(fighting()?'Chefe':annex()?'Secreto':floorName(sector)),94,35,14)
if(required){glyph('card',205,23,22,[gold,'#41baff','#ff7163'][sector]);txt((required-chips.length)+'/'+required,245,23,16)}
let task=kit30.tray?'Mochila':hidden()?'Escondido • espere passar':time<smoke?'Fumaça • '+Math.ceil(smoke-time)+' s':mode==='edit'?(swap===-2?'Primeira sala':swap>=0?'Segunda sala':sector===1&&level>=2?'Só vizinhas da vaga':'Siga as setas'):(objective()||goal()||hint())
txt(task,431,23,Math.min(18,460/task.length))
txt(time<frozen?'Pulso '+Math.ceil(frozen-time)+'s':'↔ '+moves+'/'+limit(level,sector),651,23,17,cyan)
if(found&&!decoded)pad33(720,155,'doc','Decifrar',decode33,gold,null,true);else if(kit30.tray)txt('Pausa',794,23,17,gold);else if(mode==='play'){glyph('bolt',754,23,21,gold);txt(kit30.energy+'/'+kit30.max,809,23,16,gold)}
pad33(857,96,'menu37','Menu','pause',cyan,null,true)
g.save();g.translate(0,46);g.scale(1,381/408);g.translate(0,-46);g.beginPath();g.rect(0,46,960,408);g.clip()
let z=mode=='edit'||slide?1:1+(zoom-1)*smooth31(1-(kit30.zoomIn||0)/.23),idx=board.indexOf(p)
const perto48=zoom48();if(perto48!=null&&!slide)z=perto48
let pan=(n,w)=>Math.min(0,Math.max(w*(1-z),w/2-n*z))
g.translate(pan(idx%4*240+x,960),46+pan((2-(idx>>2))*136+80,408)+(!quiet&&impact>time?Math.sin(t)*2:0));g.scale(z,z);g.translate(0,-46);{const [u,w,k]=camera35();g.translate(480+u,250+w);g.scale(k,k);g.translate(-480,-250);estrutura46()}
const preview=drag&&mode==='edit'&&swap===-1&&allowed(drag.i)&&progress30(drag)>.015?railState(drag.i,board.indexOf(-1),null,progress30(drag)*.82):null
const moving=slide||preview
frente45=[]
for(let i=0;i<12;i++)if(moving?.i!==i&&moving?.b!==i){const [u,w]=desloca34(i),X=i%4*240+u,Y=48+(2-(i>>2))*136+w;room(i,X,Y);luz34(i,X,Y)}
{const fila=frente45;frente45=null;pipVoa45();for(const pinta of fila)pinta()}
if(moving)railDraw31(moving,!!preview)
desenha34()
g.restore();faixa40();panel30()}
