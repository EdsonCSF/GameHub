function draw(t){document.querySelector('footer').hidden=mode!=='menu';zones=[];if(mode==='trip')return journey(t);if(mode=='menu'){g.drawImage(imgs[0],0,60,1672,881,0,0,960,495);rain(t);g.save();g.globalCompositeOperation='screen';g.globalAlpha=.15+.13*Math.sin(t/350);rect(673,91,33,54,'#ff8350');rect(676,24,62,28,'#ffa634');g.restore()
let flow=t%2600/2600;g.save();g.globalAlpha=Math.sin(flow*Math.PI)*.7;rect(579+flow*206,187,9,57,cyan);g.restore()
rect(33,205,298,210,'#050923');let n=nextId();[['CONTINUAR  P'+(1+Math.floor(n/3))+' · '+(pendingBoss(n)?'Térreo':floorAt(1+Math.floor(n/3),n%3)),()=>pendingBoss(n)?startBoss((n+1)/3):play(n)],['NOVA PARTIDA',intro],['EXTRAS',extras],['PRÉDIOS',select],['OFICINA E COLEÇÃO',()=>workshop()],['CONFIGURAÇÕES',()=>options(menu)],['MELEKA GAMES',hub]].forEach(([s,f],i)=>btn(s,39,205+i*34,282,31,f,!i));return}
if(!board||mode==='modal')return
rect(0,0,960,530,'#060e21');txt(site(level),94,16,16,palettes[level-1]);txt(floorCode()+' • '+(fighting()?'Chefe':annex()?'Secreto':floorName(sector)),94,35,14)
txt('◆ '+remaining()+'/'+required,233,23,17,[gold,'#41baff','#ff7163'][sector])
let task=hidden()?'Escondido • espere passar':time<smoke?'Fumaça • '+Math.ceil(smoke-time)+' s':mode==='edit'?(swap===-2?'Primeira sala':swap>=0?'Segunda sala':sector===1&&level>=2?'Só vizinhas da vaga':'Siga as setas'):(objective()||goal()||hint())
txt(task,431,23,Math.min(18,460/task.length))
txt(time<frozen?'EMP '+Math.ceil(frozen-time)+'s':'↔ '+moves+'/'+limit(level,sector),651,23,17,cyan)
btn('MOCHILA',722,4,143,38,'bag',found&&!decoded);btn('II',877,4,73,38,'pause')
g.save();g.beginPath();g.rect(0,46,960,408);g.clip()
let z=mode=='edit'||slide?1:zoom,idx=board.indexOf(p)
let pan=(n,w)=>Math.min(0,Math.max(w*(1-z),w/2-n*z))
g.translate(pan(idx%4*240+x,960),46+pan((2-(idx>>2))*136+80,408)+(impact>time?Math.sin(t)*2:0));g.scale(z,z);g.translate(0,-46)
for(let i=0;i<12;i++)if(slide?.i!=i&&!(slide?.other!=null&&slide.b===i))room(i,i%4*240,48+(2-(i>>2))*136)
if(slide){let {i,b,t}=slide,k=t*t*t*(10+t*(-15+6*t));let xx=240*((i%4)*(1-k)+b%4*k),yy=48+136*((2-(i>>2))*(1-k)+(2-(b>>2))*k)
rect(i%4*240,48+(2-(i>>2))*136,240,134,'#101932')
for(let h of [12,110])rect(i%4*240,48+(2-(i>>2))*136+h,240,6,'#485067')
if(slide.other!=null)room(b,240*(i%4+b%4)-xx,96+136*((2-(i>>2))+(2-(b>>2)))-yy)
g.save();g.shadowColor=cyan;g.shadowBlur=14;room(i,xx,yy);g.shadowBlur=0;g.strokeStyle=cyan;g.lineWidth=2;g.strokeRect(xx+1,yy+1,238,131);g.restore()}
if(drag&&mode=='edit'&&allowed(drag.i)&&swap===-1){let b=board.indexOf(-1);g.globalAlpha=.58;room(drag.i,b%4*240,48+(2-(b>>2))*136);g.globalAlpha=1;rect(drag.x-15,drag.y-10,30,20,'#37fff755',cyan)}
g.restore();btn('◀',8,463,106,60,'l');btn('▶',124,463,106,60,'r');btn('↶ Z',243,463,80,60,'z')
if(mode==='edit'){btn(emp?'EMP × '+emp:'EMP ×',340,463,135,60,pulseEMP,emp);btn('AÇÕES',487,463,185,60,actions,true)}else if(level>=3&&mode==='play'){btn('ISCA '+bait,342,463,127,60,'bait');btn(crouch?'LEVANTAR':'ABAIXAR',488,463,175,60,'duck',crouch)}else if(level===2&&drone>=0)btn(crouch?'LEVANTAR':'ABAIXAR',427,463,175,60,'duck',crouch);else txt(t<until?notice:mode=='edit'?'Mesma linha ou coluna da vaga':runId===0&&!moves?'Q • Mova a sala do Nico para baixo':level==2?'Viaje dentro das salas':navigator.maxTouchPoints?'M-23 • mover salas':'A / D  •  Espaço  •  Q',509,493,t<until?13:16,gold)
if(mode==='play'&&(hidden()||atLocker()))btn(hidden()?'SAIR':'ESCONDER',702,463,112,60,'locker',true);else if(mode==='edit'&&charge)btn(swap===-1?'TROCAR':'CANCELAR',702,463,112,60,()=>specialMove(-1),true);else btn('PULAR',702,463,112,60,'jump');btn(mode=='edit'?'VOLTAR':'M-23',825,463,127,60,'q',true)}
