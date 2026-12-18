function beep(f=450,d=.1){if(!sound||!window.AudioContext)return;audio??=new AudioContext;audio.resume();let o=audio.createOscillator(),a=audio.createGain();o.frequency.value=f;o.type='triangle';a.gain.setValueAtTime(.13,audio.currentTime);a.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(a).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}
function rect(x,y,w,h,color,stroke){g.fillStyle=color;g.fillRect(x,y,w,h);if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.strokeRect(x,y,w,h)}}
function txt(t,x,y,s=18,col='white',align='center'){g.fillStyle=col;g.font='900 '+s+'px monospace';g.textAlign=align;g.textBaseline='middle';g.fillText(t,x,y)}
const cyan='#43fff9',gold='#ffda55'
function btn(t,X,Y,w,h,fn,lit=false){if(large&&Y==463){Y-=12;h+=12}rect(X,Y,w,h,lit?'#075263':'#07152df5',lit?cyan:'#547699');txt(t,X+w/2,Y+h/2,Math.min(21,w/(t.length+.8)*1.55),lit?cyan:'white');zones.push([X,Y,w,h,fn])}
function sprite(X,Y,w,h){let a=document.createElement('canvas');a.width=w;a.height=h;let b=a.getContext('2d');b.drawImage(imgs[2],X>1300?-512:474-X,X>1300?-8:724-Y);let im;try{im=b.getImageData(0,0,w,h)}catch{sprites.push(a);return}let ignore=0,d=im.data;for(let k=0;k<d.length;k+=4)if(d[k]<42&&d[k+1]<52&&d[k+2]>d[k]+14&&d[k+2]<100)d[k+3]=0;b.putImageData(im,0,0);sprites.push(a)}
function modal(title,body,options){mode='modal';keys={};panel.style.display='flex';let opened=performance.now();panel.innerHTML='<article><h2>'+title+'</h2><p>'+body+'</p></article>';for(let [label,fn] of options){let b=document.createElement('button');b.textContent=label;b.disabled=!fn;b.onclick=e=>{if(e.detail&&performance.now()-opened<240)return;beep();fn()};panel.firstChild.append(b)}}
function show(m){if(parent!==window)parent.postMessage({type:'meleka-menu',game:'predio23'},location.origin);panel.style.display='none';mode=m;keys={};zones=[]}
function menu(){show('menu');draw(performance.now())}
function select(){floors(Math.min(20,Math.floor(Object.keys(best).length/5)*5))}
function resume(){show('play')}
function pause(){drag=null;modal('PAUSA • '+level,'A/D ou setas para andar · Espaço para pular<br>Q ativa o M-23 · Clique numa sala alinhada ao vazio.<br>Z desfaz a última troca · Esc pausa.',[['Retomar',resume],['Reiniciar',()=>start(level)],['Ajustes',()=>options(pause)],['Menu',menu]])}
function start(n){level=n;board=Array.from({length:12},(_,i)=>i);let hole=n==1?0:n==2?4:(n*7+2)%11;if(hole==8)hole=9;board[hole]=-1;p=8;x=63;impact=foot=j=v=time=moves=0;face=1;slide=undo=null;inv=0;notice='';until=0;let ids=board.filter(i=>i>=0&&i!=8&&i!=3).sort((a,b)=>Math.sin(a*32+n*17)-Math.sin(b*32+n*17));chips=n==1?[2]:ids.splice(0,1+Math.floor(n/6));guards=n<3?[]:ids.slice(0,Math.min(4,1+Math.floor((n-3)/6)));resume();if(n==1||n==3)modal(n==1?'01 • A mensagem de Lia':'03 • Vigilância',n==1?'“Nico, ainda estou aqui.”<br><br>Ative o M-23 e toque na sala onde Nico está.<br>Ela sobe até a vaga tracejada da mesma coluna.<br>Ande para a direita, pegue o cartão amarelo e entre no elevador.':'Pule por cima dos guardas ou mova a sala deles.<br>Se for pego, o andar recomeça. O M-23 pausa o tempo.',[['Jogar',resume]])}
function finish(){best[level]=Math.min(best[level]||999,moves);let stars=1+(moves<=level+5)+(moves<=Math.ceil(level/2)+2);medals[level]=Math.max(stars,medals[level]||0);let saved=true;try{localStorage.p23medals=JSON.stringify(medals);localStorage.predio23=JSON.stringify(best)}catch{saved=false}beep(960,.4);modal(level==23?'23 • SINAL RESTABELECIDO':'ANDAR '+level+' CONCLUÍDO',(level==23?'Lia responde pelo rádio. “Estou no terraço!”<br>Fim da primeira campanha.<br>':'')+'★'.repeat(stars)+'<br>'+moves+' movimentos · '+Math.floor(time)+' s · Recorde '+best[level]+(saved?'':'<br>Progresso apenas nesta sessão'),[[level==23?'Menu':'Próximo andar',level==23?menu:()=>start(level+1)],['Repetir',()=>start(level)],['Andares',select]])}
function shift(i){let b=board.indexOf(-1);if(i===b||i%4!=b%4&&i>>2!=b>>2){notice='Escolha uma sala na linha ou coluna da vaga';until=performance.now()+1800;return}
undo={board:[...board],p,x,chips:[...chips],time};slide={i,b,t:0};moves++;beep(100,.32);if(sound)note(190,.34,.22,41);resume()}
function back(){if(!undo||slide)return;({board,p,x,chips,time}=undo);undo=null;moves--;v=j=0;inv=.7;resume()}
function m23(){drag=null;if(slide)return;show(mode=='edit'?'play':'edit');beep(650)}
function action(k){if(mode=='menu'||mode=='modal')return;if(k=='pause')return pause();if(k=='q')return m23();if(k=='z')return back();if(k=='jump'&&!j&&!slide&&mode=='play'){v=320;beep(540)}keys[k]=1}
let impact=0,foot=0;function guard(id){return 120+84*Math.sin(time*(1+level*.03)+id)}
function step(dt){if(mode!='play')return;if(slide){slide.t+=dt*3;if(slide.t>=1){let {i,b}=slide;board[b]=board[i];board[i]=-1;slide=null;beep(240);if(sound)note(115,.16,.28,32);impact=time+.16}return}
time+=dt;if(time>foot&&!j&&(keys.r||keys.l)){foot=time+.21;if(sound)note(p%2?124:82,.08,.075,41)}inv-=dt;let dir=(keys.r||0)-(keys.l||0);if(dir)face=dir;let i=board.indexOf(p);x+=dir*218*dt;v-=780*dt;j=Math.max(0,j+v*dt);if(!j)v=0
if(x<0){if(i%4&&board[i-1]>=0){p=board[--i];x+=240}else x=0}
if(x>240){if(i%4<3&&board[i+1]>=0){p=board[++i];x-=240}else x=240}
if(chips.includes(p)&&Math.abs(x-120)<26){chips=chips.filter(a=>a!=p);beep(840,.23)}
if(guards.includes(p)&&Math.abs(x-guard(p))<20&&j<32&&inv<=0){beep(72,.4);modal('NICO FOI VISTO','Pule um pouco antes do encontro ou tire o guarda do caminho.',[['Tentar de novo',()=>start(level)],['Menu',menu]]);return}
if(i==3&&x>168&&!chips.length)finish()}
function char(id,X,Y,f){g.save();g.translate(X,Y);g.scale(f,1);let h=id==4?59+Math.sin(time*13)*1.6:56+(!j&&!keys.r&&!keys.l?Math.sin(time*3):0),w=h*sprites[id].width/sprites[id].height;if(id===4){let a=sprites[id],k=Math.sin(time*12)*4;g.drawImage(a,0,0,a.width,65,-w/2,-h,w,h*65/96);for(let n=0;n<2;n++)g.drawImage(a,n*28,65,28,31,-w/2+n*w/2+(n?1:-1)*k,-h*31/96,w/2,h*31/96-Math.max(0,(n?1:-1)*k))}else g.drawImage(sprites[id],-w/2,-h,w,h);g.restore()}
function room(i,X,Y){let id=board[i],b=board.indexOf(-1),ok=i%4==b%4||i>>2==b>>2
if(id<0){g.setLineDash([9,7]);rect(X+6,Y+5,228,123,'#061128',cyan);g.setLineDash([]);txt('◇  VAGA',X+120,Y+66,19,cyan);return}
let a=[1,2,3,4,5,7,8][(id+Math.floor(id/4)+level*3)%7]
g.drawImage(imgs[1],[23,572,1128][a%3],[161,415,669][a/3|0],520,162,X,Y,240,126)
rect(X,Y,240,126,mode=='edit'&&!ok?'#010818bf':'#07072955')
ambient(a,X,Y);rect(X,Y+125,240,9,'#263458','#536087')
if(chips.includes(id)){let y=Y+58+4*Math.sin(time*4);g.shadowBlur=19;g.shadowColor=gold;rect(X+105,y,30,21,'#ffbe20','white');g.shadowBlur=0;rect(X+106,y+5,28,5,'#442800');txt('◆',X+127,y+15,10,'#442800')}
if(guards.includes(id)){let xx=guard(id);char(4,X+xx,Y+124,Math.sign(Math.cos(time*(1+level*.03)+id)));txt('!',X+xx,Y+58,22,'#ff585d')}
if(p==id)char(j?2:keys.r||keys.l?[0,1,2,1][Math.floor(time*12)%4]:3,X+x,Y+125-j,face)
if(mode=='edit'&&ok){rect(X+2,Y+2,236,129,'#00ffee14',cyan);txt(i%4==b%4?i>b?'▲':'▼':i>b?'◀':'▶',X+20,Y+21,23,cyan)}}
function rain(t){g.strokeStyle='#8bcbff70';g.lineWidth=.8;g.beginPath();for(let i=0;i<170;i++){let y=(t*(.26+i%5*.04)+i*97)%530,x=(i*67-y*.2+960)%960;g.moveTo(x,y);g.lineTo(x-3,y+13)}g.stroke()}
function draw(t){zones=[];if(mode=='menu'){g.drawImage(imgs[0],0,60,1672,881,0,0,960,530);rain(t);rect(33,220,298,200,'#050923');let n=1;while(best[n]&&n<23)n++;[['CONTINUAR  ›  '+String(n).padStart(2,'0'),()=>start(n)],['NOVA PARTIDA',()=>start(1)],['ANDARES',select],['CONFIGURAÇÕES',()=>options(menu)],['MELEKA GAMES',hub]].forEach(([s,f],i)=>btn(s,39,223+i*39,282,35,f,!i));return}
if(!board)return
rect(0,0,960,530,'#060e21');txt('PRÉDIO 23',74,23,22,cyan);txt('ANDAR '+String(level).padStart(2,'0'),210,23);txt('◆ '+chips.length,306,23,20,gold);txt(mode=='edit'?'Toque numa sala com seta':chips.length?'Recolha os cartões':'Vá ao elevador ↗',498,23,18);txt('M-23 × '+moves,733,23,17,cyan);btn('II',877,4,73,38,'pause')
g.save();g.beginPath();g.rect(0,46,960,408);g.clip()
let z=mode=='edit'||slide?1:zoom,idx=board.indexOf(p)
let pan=(n,w)=>Math.min(0,Math.max(w*(1-z),w/2-n*z))
g.translate(pan(idx%4*240+x,960),46+pan((idx>>2)*136+80,408)+(impact>time?Math.sin(t)*2:0));g.scale(z,z);g.translate(0,-46)
for(let i=0;i<12;i++)if(slide?.i!=i)room(i,i%4*240,48+(i>>2)*136)
if(slide){let {i,b,t}=slide,k=t*t*(3-2*t);let xx=240*((i%4)*(1-k)+b%4*k),yy=48+136*((i>>2)*(1-k)+(b>>2)*k)
rect(i%4*240,48+(i>>2)*136,240,134,'#101932')
for(let h of [12,110])rect(i%4*240,48+(i>>2)*136+h,240,6,'#485067')
room(i,240*((i%4)*(1-k)+b%4*k),48+136*((i>>2)*(1-k)+(b>>2)*k));for(let n=0;n<24;n++)rect(xx+20+(n%2)*190+30*Math.sin(n+t*.02),yy+120-20*Math.cos(n+t*.04),4,3,n%3?gold:'orange')}
let col=chips.length?'#ff7664':cyan;g.drawImage(imgs[0],1088,504,100,160,908,91,49,82);rect(908,91,49,82,'#06132788',col);txt('▲',932,106,18,col);txt('SAÍDA',932,138,14,col)
if(drag&&mode=='edit'&&board[drag.i]>=0){let b=board.indexOf(-1);g.globalAlpha=.58;room(drag.i,b%4*240,48+(b>>2)*136);g.globalAlpha=1;rect(drag.x-15,drag.y-10,30,20,'#37fff755',cyan)}
g.restore();btn('◀',8,463,106,60,'l');btn('▶',124,463,106,60,'r');btn('↶ Z',243,463,80,60,'z')
txt(t<until?notice:mode=='edit'?'Mesma linha ou coluna da vaga':level==1&&!moves?'Q • Mova a sala do Nico para cima':level==2?'Viaje dentro das salas':navigator.maxTouchPoints?'M-23 • mover salas':'A / D  •  Espaço  •  Q',509,493,t<until?13:16,gold)
btn('PULAR',702,463,112,60,'jump');btn(mode=='edit'?'VOLTAR':'M-23',825,463,127,60,'q',true)}
let last=0
function loop(t){step(Math.min(.04,(t-last)/1000));last=t;draw(t);requestAnimationFrame(loop)}
let pointers={},drag=null
c.onpointerup=e=>{if(drag?.id==e.pointerId&&mode=='edit'){let i=drag.i;drag=null;shift(i)}}
c.onpointercancel=()=>drag=null
c.onpointermove=e=>{if(drag?.id==e.pointerId){let r=c.getBoundingClientRect();drag.x=960*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width);drag.y=530*(rotated?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)}}

function hold(e,k){pointers[e.pointerId]=k;action(k)}
c.onpointerdown=e=>{e.preventDefault();let r=c.getBoundingClientRect(),X=960*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width),Y=530*(rotated?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)
for(let [a,b,w,h,f] of zones)if(X>=a&&X<=a+w&&Y>=b&&Y<=b+h){if(typeof f=='function'){beep();f()}else hold(e,f);return}
if(mode=='edit'&&Y>=48&&Y<456){drag={id:e.pointerId,i:Math.floor(X/240)+4*Math.floor((Y-48)/136),x:X,y:Y};c.setPointerCapture(e.pointerId)}}
window.onpointerup=window.onpointercancel=e=>{delete keys[pointers[e.pointerId]];delete pointers[e.pointerId]}
for(let [k,l] of Object.entries({l:'◀',r:'▶',jump:'Pular',q:'M-23',z:'↶'})){let b=document.createElement('button');b.innerText=l;b.onpointerdown=e=>hold(e,k);pad.append(b)}
let map={ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'jump',KeyQ:'q',KeyZ:'z',Escape:'pause'}
onkeydown=e=>{if(e.repeat)return;if(mode=='modal'){if(e.code=='Enter')panel.querySelector('button').click();return}if(mode=='menu'&&e.code=='Enter')zones[0][4]();else if(map[e.code]){e.preventDefault();action(map[e.code])}}
onkeyup=e=>delete keys[map[e.code]]
onblur=()=>{keys={};if(['edit','play'].includes(mode))pause()}
c.oncontextmenu=e=>e.preventDefault()
Promise.all(imgs.map(i=>i.decode())).then(()=>{sprite(479,734,85,97);sprite(588,734,74,97);sprite(680,729,79,102);sprite(805,737,67,94);sprite(1346,196,57,96);menu();requestAnimationFrame(loop)})
