// Chaves coloridas, escadas entre salas e baús. As ações do M-23 acontecem no próprio cenário.
const cores47=[['azul','#41baff'],['vermelha','#ff5b6f'],['verde','#5dffa4'],['dourada','#ffda55']]
const masc47=['azul','vermelho','verde','dourado']
const qtd47=c=>log.chaves?.[c]||0
const chaves47=()=>[0,1,2,3].reduce((s,c)=>s+qtd47(c),0)
const PX47=204
let fase47=null,uso47=null,abre47=0,giro47=null
glyph33.chave47='M14 10A5 5 0 1 0 9 14L10 13L12 15V17H14V19H16V21H20V17L13.500 10.500'
glyph33.escada47='M2 21H7V16H12V11H17V6H22'
glyph33.dica47='M9 18H15M10 21H14M12 3A6 6 0 0 0 8 13Q9 14 9 16H15Q15 14 16 13A6 6 0 0 0 12 3'
glyph33.bau47='M3 10Q3 5 8 5H16Q21 5 21 10V20H3ZM3 12H21M10 10H14V15H10Z'
for(let i=0;i<4;i++){ico46['chave'+i]=['chaves',i,4,1];ico46['escada'+i]=['escada',i,4,2];ico46['bau'+i]=['bau',i,4,2]}
Object.assign(pasta46,{chaves:'cenario',escada:'cenario',bau:'cenario'})
Object.assign(nome46,{chave47:'chave3',escada47:'escada0',bau47:'bau3',dica47:'ac_ajuda'})
// O sorteio fica guardado até a fase ser vencida: repetir a fase não cria chaves novas.
function prepara47(){
 fase47=null;uso47=alvo47=null;abre47=0;giro47=null
 if(special&&!andar53()||runId<1)return
 const cod=codigo53(),alto=!partida55&&level>3
 log.sorteio??={};log.chaves??={}
 const livres=board.filter(id=>id>=0&&![lift,8,workerRoom,documentRoom,kit30.station,terminal].includes(id)&&!guards.includes(id))
 let s=log.sorteio[cod]
 const vale=q=>!q||livres.includes(q.sala)
 // Sorteios antigos ainda intactos são refeitos com a regra nova.
 const intacto=s&&s.v!==4&&!s.chave?.pega&&!s.porta?.aberta&&!s.bau?.aberto
 if(!s||intacto||!vale(s.chave)||!vale(s.porta)||!vale(s.bau)){
  // Tudo independente: presença, sala, cor e direção. Nenhum item olha para o outro.
  const f=livres.slice();for(let i=f.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[f[i],f[k]]=[f[k],f[i]]}
  const cor=()=>Math.floor(Math.random()*4)
  s={v:4}
  if(f.length&&Math.random()<(alto?.7:.55))s.chave={sala:f.pop(),cor:cor()}
  if(f.length&&Math.random()<(alto?.85:.6))s.porta={sala:f.pop(),cor:cor(),dir:Math.random()<.5?1:-1}
  if(f.length&&Math.random()<(alto?.4:.3))s.bau={sala:f.pop(),cor:cor()}
  log.sorteio[cod]=s;save()
 }
 fase47=s;abre47=s.porta?.aberta?1:0
}
const lancaBase47=launchTower
launchTower=function(){lancaBase47();prepara47()}
const destino47=()=>{const i=board.indexOf(fase47.porta.sala),d=i-4*fase47.porta.dir;return d>=0&&d<board.length&&board[d]>=0?board[d]:-1}
const junto47=q=>q&&p===q.sala&&Math.abs(x-PX47)<34&&!j&&!hidden()
function brilha47(c,s){const [X,Y]=nicoXY34();solta34(X,Y-40,26,[c,'#ffffff'],{v:170,d:.7});if(!quiet)anel34.push({x:X,y:Y-40,c,t:0});aviso34(X,Y-72,s,c)}
function gasta47(c){log.chaves[c]=qtd47(c)-1;undo=null}
function porta47(){
 const q=fase47.porta,[nome,cor]=cores47[q.cor],lado=q.dir>0?'acima':'abaixo',d=destino47()
 if(d<0){som45('elevador-negado',.5);return say('Sem sala '+lado+' • mova os blocos para ligar a escada',3200)}
 if(!q.aberta){
  if(!qtd47(q.cor)){som45('elevador-negado',.5);return say('Você precisa de uma chave '+nome,3000)}
  gasta47(q.cor);q.aberta=true;log.portas=(log.portas||0)+1;save();som45('elevador-livre',.7);brilha47(cor,'PORTA ABERTA');feedback(25);return
 }
 undo=null;keys={};crouch=false;uso47={t:0,de:p,para:d,foi:false};som45('elevador-porta',.6)
}
function bau47(){
 const q=fase47.bau,[nome,cor]=[masc47[q.cor],cores47[q.cor][1]]
 if(!qtd47(q.cor)){som45('elevador-negado',.5);return say('Este baú é '+nome+' • falta a chave da mesma cor',3000)}
 gasta47(q.cor);q.aberto=true;log.bonus=(log.bonus||0)+3;kit30.cells=Math.min(3,kit30.cells+1);save();som45('compra',.8);feedback(25)
 brilha47(cor,'★ +3 E PILHA');const Q=salaXY34(p);if(Q)clipe45('impacto',8,Q[0]+PX47,Q[1]+98,150,.5)
}
// Botão do cenário: aparece só quando há algo para fazer ali.
function acao47(){
 if(mode!=='play'||slide||hidden()||arrival>0||uso47)return null
 if(near30()&&op()==='R')return {nome:'Girar',arte:'ac_inverter',fn(){undo=null;reverseId=p;giro47={id:p,t:0};face*=-1;x=240-x;som45('m23-agarrar',.8);feedback(20)}}
 if(near30()&&op()==='F')return {nome:'Fixar',arte:'ac_fixar',fn(){undo=null;lockId=p;som45('m23-bater',.8);const Q=salaXY34(p);if(Q)clipe45('impacto',8,Q[0]+120,Q[1]+90,150,.5)}}
 if(junto47(fase47?.porta)){const q=fase47.porta,ok=destino47()>=0&&(q.aberta||qtd47(q.cor));return {nome:q.aberta?q.dir>0?'Subir':'Descer':'Abrir',glifo:q.aberta?'escada47':'chave47',folha:q.aberta?['escada',q.cor+4,2,26,38]:['chaves',q.cor,1,40,40],apaga:!ok,cor:ok?cores47[q.cor][1]:'#7f8ca6',fn:porta47}}
 if(junto47(fase47?.bau)&&!fase47.bau.aberto){const q=fase47.bau;return {nome:'Abrir baú',glifo:'chave47',folha:['chaves',q.cor,1,40,40],apaga:!qtd47(q.cor),cor:qtd47(q.cor)?cores47[q.cor][1]:'#7f8ca6',fn:bau47}}
 if((duel===15||duel===22||duel===23||level===21)&&p!==lift&&!op())return {nome:lockId===p?'Soltar':'Fixar',arte:'ac_fixar',fn(){undo=null;lockId=lockId===p?-1:p;som45('m23-agarrar',.8)}}
 return null
}
function botao47(){
 const a=acao47();if(!a)return false
 const y=large?456:460,h=524-y,pul=quiet?.6:.5+.5*Math.sin(performance.now()/190)
 g.save();g.shadowBlur=8+12*pul;g.shadowColor=a.cor||'#7dffb0';plate33(587,y,108,h,'#134a4c',a.cor||'#7dffb0');g.restore()
 const [n,i,l,w,H]=a.folha||[];g.save();if(a.apaga)g.globalAlpha=.4
 if(!(a.arte?desenho46(a.arte,641,y+h/2-9,40):a.folha&&cel40(n,i,4,l,641-w/2,y+h/2-9-H/2,w,H)))glyph(a.glifo||'tools',641,y+h/2-9,32,a.cor||'#7dffb0')
 g.restore()
 txt(a.nome,641,y+h-12,Math.min(16,100/a.nome.length*1.6),'white');zones.push([587,y,108,h,a.fn]);return true
}
const acaoTecla47=action
action=function(k){if(uso47&&k!=='pause')return;if(k==='locker'&&!atLocker()&&!hidden()){const a=acao47();if(a){a.fn();return}}acaoTecla47(k)}
const passo47=step
step=function(dt){
 if(giro47){giro47.t+=dt/.45;if(giro47.t>=1)giro47=null}
 if(uso47&&mode==='play'){
  uso47.t+=dt
  if(uso47.t>.55&&!uso47.foi){uso47.foi=true;p=uso47.para;x=PX47;v=j=0;face=-1;inv=1.4;antes34=null;const Q=salaXY34(p);if(Q)clipe45('poeira',8,Q[0]+PX47,Q[1]+134,110,.6,true)}
  if(uso47.t>1.1)uso47=null
  return
 }
 passo47(dt)
 if(!fase47||mode!=='play'||slide||arrival>0)return
 if(fase47.porta?.aberta&&abre47<1)abre47=Math.min(1,abre47+dt*2.6)
 const q=fase47.chave
 if(q&&!q.pega&&p===q.sala&&Math.abs(x-PX47)<26&&!hidden()){
  q.pega=true;undo=null;log.chaves[q.cor]=qtd47(q.cor)+1;const novo=!log.viuChave;log.viuChave=1;save();som45('item',.8);feedback(18)
  brilha47(cores47[q.cor][1],'CHAVE '+cores47[q.cor][0].toUpperCase());say(novo?'Chaves ficam na mochila e abrem portas e baús da mesma cor':'Chave '+cores47[q.cor][0]+' guardada • você tem '+qtd47(q.cor),4200)
 }
}
const fimBase47=finish
finish=function(){if((!special||andar53())&&log.sorteio){delete log.sorteio[codigoBase53()];delete log.sorteio[codigoBase53()+'b']};fimBase47()}
// ---------- Desenho ----------
function chave47(c,X,Y,s){
 if(cel40('chaves',c,4,1,X-s/2,Y-s/2,s,s))return
 const cor=cores47[c][1];g.save();g.translate(X,Y);g.rotate(-.7);g.scale(s/48,s/48)
 for(const [w,k] of [[13,'#0b0b24'],[7,cor]]){g.strokeStyle=k;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.arc(-11,0,8.500,0,7);g.moveTo(-2,0);g.lineTo(19,0);g.moveTo(12,0);g.lineTo(12,7);g.moveTo(19,0);g.lineTo(19,8);g.stroke()}
 g.strokeStyle='#ffffffb0';g.lineWidth=2;g.beginPath();g.arc(-11,0,9.500,3.500,5.200);g.moveTo(-1,-2);g.lineTo(17,-2);g.stroke();g.restore()
}
function escada47(q,X,Y,ab,liga){
 const cor=cores47[q.cor][1]
 g.save();g.translate(X,Y);luz40(0,-42,58,cor,liga?.34:.14)
 if(!cel40('escada',q.cor+(ab>.5?4:0),4,2,-32,-92,64,92)){
  rect(-27,-86,54,86,'#0b0b24');rect(-25,-84,50,84,'#3a3966');rect(-25,-84,50,3,'#8f8cc9');rect(-22,-80,44,80,'#050816')
  for(let i=0;i<6;i++){const y=q.dir>0?-12-i*11:-66+i*11,u=q.dir>0?i:5-i;rect(-20+i*6.200,y,40-i*6.200,11,['#6b6aa6','#5f5e98','#53528a','#47467a','#3b3a6a','#30305a'][u]);rect(-20+i*6.200,y,40-i*6.200,2,cor)}
  g.save();g.beginPath();g.rect(-22,-80,44,80);g.clip();const d=ab*44
  if(!cel40('elevador-porta',0,2,1,-22-d,-80,44,80))rect(-22-d,-80,44,80,'#6b7390')
  rect(-22-d,-47,44,7,cor);if(ab<.5){disco40(9-d,-32,8,'#0b0b24',cor);rect(7.500-d,-35,3,7,cor)}g.restore()
 }
 const c2=liga?cor:'#6b7390',s=quiet?0:3*Math.sin(performance.now()/260);plate33(-15,-108+s*(liga?1:0),30,23,'#050c20ee',c2);const m=q.dir>0?-1:1,y=-96.500+s*(liga?1:0);linha40([[-7,y-4*m],[0,y+4*m],[7,y-4*m]],c2,4)
 g.restore()
}
function bauArte47(q,X,Y){
 const cor=cores47[q.cor][1];g.save();g.translate(X,Y);luz40(0,-18,40,cor,q.aberto?.1:.4)
 if(!cel40('bau',q.cor+(q.aberto?4:0),4,2,-28,-50,56,50)){
  g.save();if(q.aberto)g.globalAlpha=.55;cel40('aparelhos',7,6,3,-34,-56,68,56);rect(-24,-29,48,6,'#0b0b24');rect(-24,-28,48,4,cor)
  if(!q.aberto){rect(-8,-34,16,17,'#0b0b24');rect(-6,-32,12,13,cor);rect(-1.500,-28,3,6,'#0b0b24')}g.restore()
 }
 g.restore()
}
const propsBase47=props
props=function(id,X,Y){
 propsBase47(id,X,Y)
 const s=fase47;if(!s)return
 if(uso47&&uso47.t>.4&&id===uso47.para&&s.porta){g.save();g.globalAlpha=Math.min(1,(uso47.t-.4)*5,(1.1-uso47.t)*6);escada47({...s.porta,dir:-s.porta.dir},X+PX47,Y+125,1,true);g.restore()}
 if(s.porta?.sala===id)escada47(s.porta,X+PX47,Y+125,abre47,destino47()>=0)
 if(s.bau?.sala===id)bauArte47(s.bau,X+PX47,Y+125)
 if(s.chave?.sala===id&&!s.chave.pega){const y=Y+92+4*Math.sin(performance.now()/380);brilho40(X+PX47,y,cores47[s.chave.cor][1],28);chave47(s.chave.cor,X+PX47,y,44)}
}
const nicoBase47=nico31
nico31=function(X,Y){
 if(!uso47)return nicoBase47(X,Y)
 const t=uso47.t,k=t<.55?clamp31(t/.45):1-clamp31((t-.65)/.45),[QX,QY]=salaXY34(p),dir=fase47?.porta?.dir||1
 g.save();g.globalAlpha=1-k*.95;sprite31('nico_walk',QX+PX47+(t<.55?(X-QX-PX47)*(1-k):-30*(1-k)),QY+125-14*k*(t<.55?dir:-dir),t*24,t<.55?1:-1,1.5-.35*k);g.restore()
}
const salaBase47=room
room=function(i,X,Y){
 if(!giro47||board[i]!==giro47.id||quiet){
  salaBase47(i,X,Y)
  if(alvo47&&board[i]===alvo47.id&&performance.now()<alvo47.ate){const y=Y+48+(quiet?0:7*Math.abs(Math.sin(performance.now()/230)));rect(X+3,Y+3,234,121,'#0000',gold);luz40(X+120,y,46,gold,.7);g.beginPath();g.moveTo(X+98,y-12);g.lineTo(X+142,y-12);g.lineTo(X+120,y+16);g.closePath();g.fillStyle=gold;g.fill();g.strokeStyle='#0b0b24';g.lineWidth=3;g.stroke()}
  return
 }
 const c=Math.cos(giro47.t*Math.PI*2);g.save();g.translate(X+120,Y+67);g.scale(Math.max(.05,Math.abs(c)),1-.06*Math.sin(giro47.t*Math.PI));g.translate(-X-120,-Y-67);const f=frente45;frente45=null;salaBase47(i,X,Y);frente45=f;g.restore()
}
// ---------- Mochila e dica ----------
const itensBase47=items33
items33=function(){return [...itensBase47(),5,...(log.tools.pip&&terminal>=0&&power&&job.battery?[6]:[])]}
const usaBase47=item30
item30=function(i,alvo=null){
 if(i<5)return usaBase47(i,alvo)
 if(slide||arrival>0||hidden())return
 if(i===5){
  const h=board.indexOf(p),sobe=h>=4,d=board[h+(sobe?-4:4)]
  if(!job.rope)return say('Gancho já usado neste andar')
  if(d==null||d<0)return say('Sem sala '+(sobe?'acima':'abaixo')+' • mova os blocos antes')
  job.rope--;undo=null;p=d;inv=1;moves++;antes34=null;som45('m23-agarrar',.8);const [X,Y]=nicoXY34();clipe45('poeira',8,X,Y+8,110,.6,true)
 }else{power=false;job.battery--;undo=null;som45('aparelho',.7);say('PIP cortou a energia')}
}
bandeja46=function(ids,w){
 const curto=w<172
 ids.forEach((i,j)=>{
  const k=kit30,x=8+j*w,L=w-7,n=[k.spray,k.cells,job.stock,emp,0,job.rope,job.battery][i],cheia=i===1&&k.energy>=k.max,ok=(n>0||i===1)&&!cheia
  plate33(x,458,L,66,ok?'#132a4c':'#0d182c',ok?'#5b8fc0':'#2a3f5c')
  const cx=curto?x+L/2-8:x+35,nome=['Spray',n||cheia?'Pilha':'Manivela','Fumaça','Pulso','','Gancho','PIP'][i]
  g.save();if(!ok)g.globalAlpha=.4;desenho46(['spray','pilha','fumaca','pulso','','hook','pip'][i],cx,curto?477:491,curto?36:56);g.restore()
  if(curto){txt(nome,x+L/2,501,13,ok?'white':'#8fa3bd');txt(['Cega câmera',cheia?'Carga cheia':n?'+5 energia':'+3 energia','Esconde 5 s','Para guardas','','Sobe/desce','Corta a luz'][i],x+L/2,515,11,ok?'#aedaee':'#6f8199')}
  else{const m=L-76,d=['Cega câmera',cheia?'Carga cheia':n?'+5 energia':'+3, custa 3 mov.','Esconde 5 s','Para guardas 5 s','','Sobe ou desce','Corta a luz'][i];txt(nome,x+68,480,Math.min(17,m/(nome.length*.61)),'white','left');txt(d,x+68,503,Math.min(13,m/(d.length*.61)),'#aedaee','left')}
  disco40(x+L-13,471,10,n?'#a5521a':'#22334d',n?gold:'#4a6484');txt(String(n),x+L-13,471.500,13,'white')
 })
}
const painelBase47=panel30
panel30=function(){
 painelBase47();if(!kit30.tray||mode!=='play')return
 // chaveiro permanente
 rect(560,427,400,28,'#020923');txt('CHAVES',640,441,14,'#a9c6ea')
 for(let c=0;c<4;c++){g.save();if(!qtd47(c))g.globalAlpha=.28;else luz40(700+c*65,441,19,cores47[c][1],.75);chave47(c,700+c*65,441,29);g.restore();txt(String(qtd47(c)),724+c*65,441,15,qtd47(c)?'white':'#6f7f9c')}
}
let alvo47=null
function dica47(){
 const k=op(),id=k?target():marks[phase]??(relay>=0&&remaining()?relay:targetRoom()),i=board.indexOf(id)
 kit30.guide=true;say((k?ops[k][0]+' • '+ops[k][1]:hint())+(i>=0?'  ▼':''),6500);alvo47={id,ate:performance.now()+6500};som45('m23-abrir',.5)
}
metas37.push(['chaveiro','Chaveiro','Portas abertas com chave','chave47',()=>log.portas||0,[3,15,40]])

// ---------- Pulso: a onda mostra o que ficou parado ----------
let onda49=null
const usaBase49=item30
item30=function(i,alvo=null){
 const antes=emp;usaBase49(i,alvo)
 if(i===3&&emp<antes)pulso49(frozen-time)
}
const empBase49=pulseEMP
pulseEMP=function(){const antes=emp;empBase49();if(emp<antes)pulso49(frozen-time)}
function pulso49(s){
 const [X,Y]=nicoXY34();onda49={x:X,y:Y-34,t:0};som45('emp',1.9)||beepBase45(155,.5);feedback(35)
 say('PULSO • guardas, câmeras, drones e lasers parados por '+Math.round(s)+' s',3200)
}
const desenhaBase49=desenha34
desenha34=function(){
 if(onda49){
  onda49.t+=Math.min(.05,agora34()-rel34);const f=onda49.t/.9
  if(f>=1||quiet)onda49=null
  else{g.save();g.globalCompositeOperation='screen';for(const a of [0,.14,.28]){const e=f-a;if(e<=0)continue;g.globalAlpha=(1-e)*.9;g.beginPath();g.arc(onda49.x,onda49.y,20+e*900,0,7);g.strokeStyle=cyan;g.lineWidth=12*(1-e)+2;g.stroke()}g.restore()}
 }
 desenhaBase49()
}
const guardaBase49=guard31
guard31=function(a,X,Y){
 guardaBase49(a,X,Y)
 if(time>=frozen)return
 const t=quiet?0:performance.now()/1000;luz40(X,Y-34,44,cyan,.5);cel40('energia',2+Math.floor(t*9)%3,8,1,X-46,Y-80,92,92)
 plate33(X-27,Y-99,54,18,'#04222cf0',cyan);txt('PARADO',X,Y-89.500,11,cyan)
}
