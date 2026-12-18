function draw(t){document.querySelector('footer').hidden=mode!=='menu';zones=[];if(mode=='menu'){g.drawImage(imgs[0],0,60,1672,881,0,0,960,495);rain(t);rect(33,205,298,210,'#050923');let n=nextId();[['CONTINUAR  ›  '+label(n),()=>play(n)],['NOVA PARTIDA',()=>story('NOVA AURORA • 02h13','saguao','Lia','Nico, ainda estou aqui. Não confie nos elevadores. Procure meu manipulador na recepção.',()=>start(1))],['EXTRAS',extras],['ANDARES',select],['OFICINA',()=>workshop()],['CONFIGURAÇÕES',()=>options(menu)],['MELEKA GAMES',hub]].forEach(([s,f],i)=>btn(s,39,205+i*34,282,31,f,!i));return}
if(!board)return
rect(0,0,960,530,'#060e21');txt('PRÉDIO 23',74,23,22,cyan);txt('ANDAR '+label(runId),210,23);txt('◆ '+chips.length,306,23,20,[gold,'#41baff','#ff7163'][sector]);txt(mode=='edit'?(swap===-2?'Primeira sala':swap>=0?'Segunda sala':'Toque numa sala com seta'):goal()?goal():sector===1&&!found?'Busque DOC':sector===2&&!rescued?'Busque SOS':chips.length?'Recolha os cartões':terminal>=0&&power?'Desligue o painel ON':'Vá ao elevador ↗',498,23,18);txt(time<frozen?'EMP '+Math.ceil(frozen-time)+' s':'M-23 × '+moves,733,23,17,cyan);btn('II',877,4,73,38,'pause')
g.save();g.beginPath();g.rect(0,46,960,408);g.clip()
let z=mode=='edit'||slide?1:zoom,idx=board.indexOf(p)
let pan=(n,w)=>Math.min(0,Math.max(w*(1-z),w/2-n*z))
g.translate(pan(idx%4*240+x,960),46+pan((idx>>2)*136+80,408)+(impact>time?Math.sin(t)*2:0));g.scale(z,z);g.translate(0,-46)
for(let i=0;i<12;i++)if(slide?.i!=i)room(i,i%4*240,48+(i>>2)*136)
if(slide){let {i,b,t}=slide,k=t*t*(3-2*t);let xx=240*((i%4)*(1-k)+b%4*k),yy=48+136*((i>>2)*(1-k)+(b>>2)*k)
rect(i%4*240,48+(i>>2)*136,240,134,'#101932')
for(let h of [12,110])rect(i%4*240,48+(i>>2)*136+h,240,6,'#485067')
room(i,240*((i%4)*(1-k)+b%4*k),48+136*((i>>2)*(1-k)+(b>>2)*k));for(let n=0;n<24;n++)rect(xx+20+(n%2)*190+30*Math.sin(n+t*.02),yy+120-20*Math.cos(n+t*.04),4,3,n%3?gold:'orange')}
let col=sector===1&&!found||sector===2&&!rescued||chips.length||terminal>=0&&power?'#ff7664':cyan;g.drawImage(imgs[10],908,91,49,82);rect(908,91,49,82,'#06132788',col);txt('▲',932,106,18,col);txt('SAÍDA',932,138,14,col)
if(drag&&mode=='edit'&&board[drag.i]>=0){let b=board.indexOf(-1);g.globalAlpha=.58;room(drag.i,b%4*240,48+(b>>2)*136);g.globalAlpha=1;rect(drag.x-15,drag.y-10,30,20,'#37fff755',cyan)}
g.restore();btn('◀',8,463,106,60,'l');btn('▶',124,463,106,60,'r');btn('↶ Z',243,463,80,60,'z')
if(mode==='edit'){btn(emp?'EMP • 6s':'EMP ×',340,463,135,60,pulseEMP,emp);txt(swap===-1?'Sala → vaga':swap===-2?'Escolha 1':'Escolha 2',590,492,16,cyan)}else if(level>=3&&mode==='play'){btn('ISCA '+bait,342,463,127,60,'bait');btn(crouch?'LEVANTAR':'ABAIXAR',488,463,175,60,'duck',crouch)}else txt(t<until?notice:mode=='edit'?'Mesma linha ou coluna da vaga':level==1&&!moves?'Q • Mova a sala do Nico para cima':level==2?'Viaje dentro das salas':navigator.maxTouchPoints?'M-23 • mover salas':'A / D  •  Espaço  •  Q',509,493,t<until?13:16,gold)
if(mode==='edit'&&charge)btn(swap===-1?'TROCAR':'CANCELAR',702,463,112,60,()=>specialMove(-1),true);else btn('PULAR',702,463,112,60,'jump');btn(mode=='edit'?'VOLTAR':'M-23',825,463,127,60,'q',true)}
