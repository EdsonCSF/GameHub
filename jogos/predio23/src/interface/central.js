// Tela inicial administra o jogo. A Central reúne tudo o que é da campanha.
let emFase37=false
const total37=()=>[...Object.values(log.wins),...Object.values(log.andares||{})].reduce((s,v)=>s+v.stars,0)
const saldo37=()=>total37()+(log.bonus||0)-(log.gasto||0)
const arte37=(n)=>'url(assets/'+['alas','torres','novas1','novas2'][Math.floor(n/24)]+'.webp) '+(n%4*100/3)+'% '+(Math.floor(n%24/4)*20)+'% / 400% 600%'
const cel37=n=>arte37(24+n)
const svg37=(k,c=cyan)=>'<svg viewBox="0 0 24 24" style="stroke:'+c+'"><path d="'+(glyph33[k]||k)+'"/></svg>'
glyph33.menu37='M3 6H21M3 12H21M3 18H21'
glyph33.star37='M12 2L15 9L22 9.5L16.5 14L18.5 21L12 17L5.500 21L7.500 14L2 9.500L9 9Z'
glyph33.cup37='M7 3H17V9A5 5 0 0 1 7 9ZM7 5H3Q3 10 7.500 10M17 5H21Q21 10 16.500 10M12 14V18M8 21H16M9 18H15V21'
glyph33.shop37='M3 9L5 3H19L21 9M4 9V21H20V9M3 9Q5 12 8 9Q10 12 12 9Q14 12 16 9Q19 12 21 9M10 21V15H14V21'
glyph33.crew37='M8 11A3.500 3.500 0 1 0 8 4A3.500 3.500 0 0 0 8 11M2 20Q2 14 8 14Q14 14 14 20M16 11A3 3 0 1 0 15 5M16 14Q22 14 22 20'
glyph33.map37='M2 21V10H8V21M8 21V4H15V21M15 21V8H22V21M11 7V8M11 11V12M11 15V16M18 11V12M18 15V16M5 13V14M5 17V18'
glyph33.mais37='M12 5V19M5 12H19'
glyph33.info37='M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2M12 10V17M12 6.500V7'
const moeda37=()=>'<span class="saldo37"><b>★ '+saldo37()+'</b> estrelas<b class="pc37">⚙ '+log.parts+'</b> peças</span>'
// Cartões clicáveis dentro do painel comum.
function tela37(titulo,sub,cards,pe,cols=4,cls=''){
 modal(titulo,sub,pe)
 const art=panel.firstChild,grade=document.createElement('div')
 art.classList.add('tela37');if(cls)art.classList.add(...cls.split(' '))
 grade.className='grade37';grade.style.setProperty('--n',cols)
 for(const c of cards){
  const b=document.createElement('button')
  b.className='card37'+(c.on?' on37':'')+(c.dot?' dot37':'')+(c.cls?' '+c.cls:'')
  if(c.arte)b.style.background='linear-gradient(0deg,#050d22f2 24%,#050d2270 62%,#050d2218),'+c.arte
  if(c.cor)b.style.setProperty('--c',c.cor)
  b.innerHTML=(c.img?html46(c.img):c.ic?svg37(c.ic,c.cor):'')+(c.topo||'')+'<b>'+c.t+'</b>'+(c.d?'<small>'+c.d+'</small>':'')+(c.pct!=null?'<i class="barra37"><i style="width:'+Math.min(100,c.pct*100)+'%"></i></i>':'')+(c.tag?'<em>'+c.tag+'</em>':'')
  b.disabled=!c.fn
  b.onclick=e=>{if(e.detail&&performance.now()<ignoreTap)return;beep();c.fn()}
  grade.append(b)
 }
 art.insertBefore(grade,art.querySelector(':scope > button'))
 return art
}
const modalBase37=modal
modal=function(titulo,corpo,op){
 if(titulo==='COLAPSO')emFase37=false
 modalBase37(titulo,corpo,op.map(([l,f])=>l==='Menu'?['Central',f&&(()=>central())]:[l,f]))
}
const startBase37=start
start=function(...a){emFase37=true;return startBase37(...a)}
for(const nome of ['captured','finish']){
 const antes=window[nome]
 window[nome]=function(...a){emFase37=false;const r=antes(...a);if(nome==='finish'&&!admin32.active()){const n=premios37();if(n){save();const p1=panel.querySelector('.corpo');p1?.insertAdjacentHTML('beforeend','<br><span class="aviso37">'+(n>1?n+' conquistas prontas':'Conquista pronta')+' para resgatar na Central</span>')}}return r}
}
const menuBase37=menu
menu=function(){emFase37=false;menuBase37()}
function proxima37(){const n=nextId(),x=falta53(n);if(x)return iniciaAndar53((n+1)/3,x);return pendingBoss(n)?startBoss((n+1)/3):play(n)}
function central(){
 if(admin32.active())return admin32.mapList()
 kit30&&(kit30.tray=false);itemDrag=null;drag=null
 const n=nextId(),pr=1+Math.floor(n/3),volta=emFase37,premio=premios37(),compra=itens37.some(i=>!tem37(i)&&i.custo<=saldo37()),peca=log.parts>=2&&(count(log.tools)<4||branches.flat().some(([k],i)=>rank(k)<2&&cost(i,k)<=log.parts))
 tela37('CENTRAL',moeda37(),[
  {t:'Mapa da cidade',d:completed32()+'/23 prédios'+(perdidos53().length?' · '+perdidos53().length+' segredo'+(perdidos53().length>1?'s':'')+' para trás':''),arte:cel37(3)&&'url(assets/interface/titulo.webp) 100% 30% / 210% auto',ic:'map37',fn:()=>mapa37()},
  {t:'Oficina',d:'Equipamentos e melhorias',arte:'url(assets/interface/oficina.webp) 50% 30% / cover',ic:'tools',cor:gold,dot:peca,fn:()=>workshop(central)},
  {t:'Loja',d:'Uniformes, rastros e PIP',arte:cel37(4),ic:'shop37',cor:'#ff9de0',dot:compra,fn:()=>loja37()},
  {t:'Conquistas',d:premio?premio+(premio>1?' prêmios':' prêmio'):'Ganhe estrelas',arte:cel37(20),ic:'cup37',cor:'#ffe07a',dot:!!premio,fn:()=>achievements()},
  {t:'Desafios',d:'Infinito, diário e chefes',arte:cel37(6),ic:'bolt',cor:'#ff7d8a',fn:()=>extras()},
  {t:'Equipe',d:count(log.people)+'/23 resgatados',arte:cel37(1),ic:'crew37',cor:'#7dffb0',fn:()=>staff(central)},
  {t:'Dossiê',d:count(log.docs)+'/23 provas',arte:cel37(3),ic:'doc',cor:'#ffc987',fn:()=>archive(central,Math.min(23,pr))},
  {t:'Como jogar',d:'Controles, itens e salas',arte:cel37(9),ic:'info37',cor:'#a9d4ff',fn:()=>manual30(central)}
 ],[[volta?'▶ Retomar '+here():'▶ Jogar '+site(pr),volta?resume:proxima37],...(volta?[['Reiniciar'+(partida55?' parte '+parte55:''),again],...(parte55===2?[['Fase do início',inicio55]]:[]),['Dicas '+(kit30.guide?'ON':'OFF'),()=>{kit30.guide=!kit30.guide;central()}]]:[]),['Ajustes',()=>options(central)],['Tela inicial',volta?()=>modal('Voltar à tela inicial?','O andar atual recomeça depois. Vitórias e compras ficam salvas.',[['Continuar aqui',central],['Ir para a tela inicial',menu]]):menu]],4,'central37')
}
pause=function(){if(admin32.active()){itemDrag=drag=null;return modal(here(),'Jogo pausado',[['Retomar',resume],['Mapas ADM',()=>admin32.mapList()],['Reiniciar',again],['Sair do ADM',menu]])}central()}
// ---------- Mapa da cidade ----------
let bairro37=0,mapaT37=0
const bairros37=['CENTRO','ZONA INDUSTRIAL','DISTRITO VÉRTICE']
function mapa37(pag=Math.floor(Math.floor(nextId()/3)/8)){bairro37=Math.max(0,Math.min(2,pag));show('mapa')}
city=function(pag){mapa37(typeof pag==='number'?pag:bairro37)}
select=()=>mapa37()
const andares37=n=>[0,1].map(k=>({k,v:log.wins[(n-1)*3+k],ab:unlocked(n)&&(!k||!!log.wins[(n-1)*3])})).concat(lista53(n),[{k:2,v:log.wins[(n-1)*3+2],ab:livre53(n)}]).concat(encounters[n]?[{k:3,boss:1,v:log.bosses[n]&&{stars:3},ab:!!log.wins[(n-1)*3+2]}]:[])
const salaDe37=(n,k)=>typeof k==='string'?wings[n-1][1+ +k[1]]:k===0?predios52[n].L:k===1?chegada52(n):k===3?{7:2,11:7,15:13,19:15,22:18,23:22}[n]:wings[n-1].find(a=>a!==chegada52(n)&&a!==predios52[n].L)
function corte37(num,X,Y,w,h,n=0){const lim=n&&sala52(num,n);if(lim)return void g.drawImage(lim,0,0,lim.width,lim.height,X,Y,w,h);const im=scenes30[Math.floor(num/24)],a=im.width/4,b=im.height/6,q=num%24;g.drawImage(im,q%4*a+4,Math.floor(q/4)*b+6,a-8,b-12,X,Y,w,h)}
function mapaDraw37(ms){
 const t=quiet?1:ms/1000,atual=1+Math.floor(nextId()/3)
 const ceu=g.createLinearGradient(0,0,0,460);ceu.addColorStop(0,'#070822');ceu.addColorStop(.6,'#2a1a57');ceu.addColorStop(1,'#6a2f7d');g.fillStyle=ceu;g.fillRect(0,0,960,530)
 const lua=g.createRadialGradient(790,95,0,790,95,130);lua.addColorStop(0,'#ffe9ff66');lua.addColorStop(1,'transparent');g.fillStyle=lua;g.fillRect(640,0,320,240)
 g.beginPath();g.arc(790,95,27,0,7);g.fillStyle='#f6e6ff';g.fill();g.beginPath();g.arc(800,88,24,0,7);g.fillStyle='#130f36';g.fill()
 for(const [cam,cor,jan] of [[0,'#17123a','#4a3c86'],[1,'#110e2e','#8f6a3c']])for(let i=0;i<26;i++){
  const w=34+i*17%26,X=i*40-20-bairro37*(cam+1)*14,H=110+cam*-30+(i*(53+cam*20)+bairro37*31)%120,Y=440-H
  rect(X,Y,w,H,cor);for(let u=6;u<w-6;u+=9)for(let v=10;v<H-8;v+=13)if((u*7+v*3+i*11)%5<2)rect(X+u,Y+v,4,6,jan)
 }
 if(!quiet)for(let i=0;i<3;i++){const x=(t*(18+i*9)+i*400)%1200-120;g.globalAlpha=.13;g.beginPath();g.ellipse(x,120+i*46,150,18,0,0,7);g.fillStyle='#c9a5ff';g.fill();g.globalAlpha=1}
 const ini=bairro37*8,lista=sites.slice(ini,ini+8),passo=lista.length===8?117:131
 let nicoX=null,topo37=0
 lista.forEach((nome,j)=>{
  const n=ini+j+1,ab=unlocked(n),fs=andares37(n),cor=palettes[n-1],w=104,h=62,X=16+j*passo+(lista.length<8?8:0),H=fs.length*h+22,Y=440-H,fim=fs.every(f=>f.v)
  g.save();if(!ab)g.globalAlpha=.92
  if(fim){g.shadowBlur=24;g.shadowColor=cor}
  rect(X-5,Y-6,w+10,H+6,ab?'#2b2a55':'#15142f');g.shadowBlur=0
  rect(X-9,Y-13,w+18,9,ab?'#4b4a80':'#201f42');rect(X-9,Y-13,w+18,2,ab?cor:'#34335c')
  // antena, caixa d'água ou painel no topo
  if(n%3===0){rect(X+22,Y-43,3,30,'#5d5c94');if(Math.sin(t*3+n)>0)rect(X+20,Y-47,7,5,'#ff4a62')}else if(n%3===1){rect(X+66,Y-33,26,18,'#3a396c');rect(X+70,Y-15,3,4,'#5d5c94');rect(X+85,Y-15,3,4,'#5d5c94')}else{rect(X+12,Y-26,34,13,'#3a396c');rect(X+52,Y-22,20,9,'#3a396c')}
  fs.forEach((f,q)=>{
   const y=Y+q*h
   if(f.ab||f.v)corte37(salaDe37(n,f.k),X,y,w,h-5);else{rect(X,y,w,h-5,'#0a0a1f');for(let u=0;u<4;u++)rect(X+9+u*24,y+10,15,17,'#17173a')}
   if(f.ab&&!f.v){rect(X,y,w,h-5,'#050a1c88');g.globalAlpha=.55+.45*Math.sin(t*5);rect(X+1,y+1,w-2,h-7,'#0000',f.boss?'#ff5b6f':cyan);g.globalAlpha=1;txt(f.boss?'CHEFE':'JOGAR',X+w/2,y+20,14,f.boss?'#ff9aa6':'white')}
   if(f.v){rect(X,y+h-18,w,13,'#040a1cb8');txt(f.boss?'CHEFE ✓':'★'.repeat(f.v.stars)+'☆'.repeat(3-f.v.stars),X+w/2,y+h-10,11.500,gold)}
  })
  // letreiro na entrada
  rect(X-3,440-21,w+6,20,'#070d22',ab?cor:'#34335c');txt((ab?'':'🔒 ')+'P'+String(n).padStart(2,'0')+' '+nome,X+w/2,440-10,Math.min(12.500,(w-4)/((nome.length+5)*.6)),ab?'white':'#7d7ca8')
  g.restore()
  if(n===atual){nicoX=X+w/2;topo37=Y}
  zones.push([X-6,Y-14,w+12,H+16,()=>ab?sectors(n):beep(110,.2)])
 })
 // rua, carros e chuva
 rect(0,440,960,90,'#0c0f26');rect(0,440,960,5,'#4b4a80');for(let x=-(t*0)%60;x<960;x+=60)rect(x,472,30,3,'#7a6a3a')
 if(!quiet){
  for(let i=0;i<5;i++){const d=i%2?1:-1,x=((d*t*(70+i*22)+i*260)%1160+1160)%1160-100,y=i%2?477:455,c=['#ff5b78','#43fff9','#ffd84f','#a583ff','#7dffb0'][i];rect(x,y,34,9,c);rect(x+7,y-6,19,7,'#1a2348');rect(x+4,y+8,7,4,'#05060f');rect(x+23,y+8,7,4,'#05060f');g.globalAlpha=.2;rect(d>0?x+34:x-46,y+2,46,5,'#fff3b8');g.globalAlpha=1}
  rain(ms)
 }
 if(nicoX!=null){sprite31('nico_idle',nicoX,484,t*6,1,1.05);const y=topo37-24-6*Math.abs(Math.sin(t*3));g.beginPath();g.moveTo(nicoX-9,y-4);g.lineTo(nicoX+9,y-4);g.lineTo(nicoX,y+8);g.closePath();g.fillStyle=gold;g.shadowBlur=12;g.shadowColor=gold;g.fill();g.shadowBlur=0}
 rect(0,0,960,44,'#050a1ed8');txt('NOVA AURORA · '+bairros37[bairro37],480,23,20,cyan);txt('★ '+total37()+'/273',885,23,16,gold)
 placa34(10,487,150,38,'undo','Central',central)
 placa34(330,487,96,38,'l','',()=>mapa37(bairro37-1));placa34(534,487,96,38,'r','',()=>mapa37(bairro37+1))
 txt((bairro37+1)+' / 3',480,507,17,'white')
 placa34(770,487,180,38,'play','Jogar P'+String(atual).padStart(2,'0'),proxima37,gold,true)
}
const drawBase37=draw
draw=function(t){if(mode==='mapa'){document.querySelector('footer').hidden=true;zones=[];return mapaDraw37(t)}return drawBase37(t)}
addEventListener('keydown',e=>{if(mode!=='mapa')return;if(e.code==='Escape')central();if(e.code==='ArrowLeft')mapa37(bairro37-1);if(e.code==='ArrowRight')mapa37(bairro37+1);if(e.code==='Enter')proxima37()})
sectors=function(n){
 const id=(n-1)*3
 const cs=[0,1,2].map(k=>{const v=log.wins[id+k],ab=k===2?livre53(n):unlocked(n)&&(!k||log.wins[id+k-1]);return{t:floorAt(n,k)+' · '+floorName(k),d:ab?'Meta '+limit(n,k)+' movimentos'+(v?'<br>Recorde '+v.moves:''):'Vença o andar anterior',topo:'<strong class="est37">'+('★'.repeat(v?.stars||0)+'☆'.repeat(3-(v?.stars||0)))+'</strong>',arte:arte37(salaDe37(n,k)),on:ab&&!v,fn:ab?()=>play(id+k):null}})
 cs.splice(2,0,...cartoes53(n));if(annexId(n))cs.push(cartaoSecreto53(n))
 if(encounters[n])cs.push({t:encounters[n][0],d:log.bosses[n]?'Vencido · revanche':log.wins[id+2]?'Chefe do último andar':'Vença os andares',ic:'radar',cor:'#ff5b6f',arte:'url(assets/salas/'+encounters[n][1]+'.webp) center/cover',on:log.wins[id+2]&&!log.bosses[n],fn:log.wins[id+2]?()=>startBoss(n):null})
 tela37(site(n)+' · '+towers[n-1][0],'★ Concluir &nbsp; ★ Sem alerta &nbsp; ★ Dentro da meta',cs,[['Voltar ao mapa',()=>mapa37(Math.floor((n-1)/8))]],cs.length,'alto37')
}
// ---------- Oficina ----------
workshop=function(ret=central,aba=0){
 if(typeof ret!=='function'||ret===menu)ret=central
 const ferr=[['pip',2,'PIP','Localiza a próxima sala','radar'],['boots',3,'Botas','Abafam passos e quedas','run'],['decoy',4,'Isca dupla','Duas distrações por andar','bait'],['shield',5,'Blindagem','Sensores demoram o dobro','M12 2L21 6Q21 17 12 22Q3 17 3 6Z']]
 const nomes=['Equipamentos','Salas','Furtividade','Pulso e PIP'],ic=[['M12 2V13M12 13Q18 13 18 18Q18 22 13 22M8 6L12 2L16 6','power','swap'],['fog','bait','duck'],['cell','emp','radar']]
 const cs=aba===0?ferr.map(([k,c,n,d,i])=>({t:n,d,img:k,cor:gold,on:log.tools[k],tag:log.tools[k]?'✓ Equipado':'⚙ '+c,dot:!log.tools[k]&&log.parts>=c,fn:!log.tools[k]&&log.parts>=c?()=>{log.parts-=c;log.tools[k]=true;save();festa37();workshop(ret,0)}:null}))
 :branches[aba-1].map(([k,t,d],i)=>{const pr=cost((aba-1)*3+i,k),max=rank(k)>=2;return{t,d,img:k==='cell'?'cell':k,cor:cyan,on:max,topo:'<span class="niv37">'+[0,1].map(q=>'<i class="'+(q<rank(k)?'x':'')+'"></i>').join('')+'</span>',tag:max?'✓ Máximo':'⚙ '+pr,dot:!max&&log.parts>=pr,fn:max||log.parts<pr?null:()=>{log.skills??={};log.skills[k]=rank(k)+1;log.parts-=pr;save();festa37();workshop(ret,aba)}}})
 const a=tela37('OFICINA',moeda37(),cs,[...nomes.map((s,i)=>[s,i===aba?null:()=>workshop(ret,i)]),['Voltar',ret]],aba?3:4,'oficina37 abas37')
}
upgrades=(ret,tab=0)=>workshop(central,tab+1)
function festa37(){beep(620,.12);setTimeout(()=>beep(930,.25),110);feedback(25)}
// ---------- Loja ----------
const itens37=[
 ...[['gelo','Gelo',6],['cobre','Cobre',6],['violeta','Violeta',10],['selva','Selva',14],['sombra','Sombra',20],['vertice','Vértice',28],['dourado','Dourado',45]].map(([id,n,custo])=>({tipo:'uniforme',id,n,custo})),
 ...[['magma','Magma',8],['acido','Ácido',8],['neon','Neon rosa',14],['ouro','Ouro',30]].map(([id,n,custo])=>({tipo:'m23',id,n,custo})),
 ...[['faisca','Faíscas',8],['dados','Dados',14],['fogo','Fogo',22],['arco','Arco-íris',35]].map(([id,n,custo])=>({tipo:'rastro',id,n,custo})),
 ...[['camuflado','Camuflado',12],['dourado','Dourado',24],['fantasma','Fantasma',36]].map(([id,n,custo])=>({tipo:'pip',id,n,custo}))
]
const tem37=i=>!i.id||!!log.itens?.[i.tipo+'.'+i.id]
function migra37(){
 log.itens??={};log.uso??={};log.premios??={};log.cont??={}
 const antigo=[null,'gelo','cobre','violeta'][log.color]
 if(antigo){log.itens['uniforme.'+antigo]=1;log.uso.uniforme=antigo;log.color=0}
}
migra37()
function loja37(aba=0){
 migra37()
 const tipos=['uniforme','m23','rastro','pip'],tipo=tipos[aba]
 const base={uniforme:'Original',m23:'Ciano',rastro:'Nenhum',pip:'Amarelo'}[tipo]
 const cs=[{tipo,id:'',n:base,custo:0},...itens37.filter(i=>i.tipo===tipo)].map(i=>{
  const meu=tem37(i),uso=(log.uso[tipo]||'')===i.id
  return{t:i.n,on:uso,topo:'<canvas width="150" height="96" data-k="'+i.id+'"></canvas>',tag:uso?'✓ Em uso':meu?'Usar':'★ '+i.custo,cls:meu?'':'falta37',fn:uso?null:meu?()=>{log.uso[tipo]=i.id;save();loja37(aba)}:saldo37()>=i.custo?()=>modal('COMPRAR '+i.n.toUpperCase(),'Custa ★ '+i.custo+'. Você ficará com ★ '+(saldo37()-i.custo)+'. Seus recordes de estrelas não mudam.',[['Comprar e usar',()=>{if(tem37(i)||saldo37()<i.custo)return loja37(aba);log.gasto=(log.gasto||0)+i.custo;log.itens[tipo+'.'+i.id]=1;log.uso[tipo]=i.id;save();festa37();loja37(aba)}],['Voltar',()=>loja37(aba)]]):null}
 })
 const art=tela37('LOJA',moeda37()+(tipo==='pip'&&!log.tools.pip?'<br><small>PIP acompanha Nico depois de comprado na Oficina.</small>':''),cs,[...['Uniformes','Cor do M-23','Rastros','PIP'].map((s,i)=>[s,i===aba?null:()=>loja37(i)]),['Voltar',central]],4,'loja37 abas37')
 let ult=0
 ;(function pinta(ms){
  if(!art.isConnected)return
  if(ms-ult>70){ult=ms;for(const c of art.querySelectorAll('canvas')){const q=c.getContext('2d'),k=c.dataset.k,t=quiet?0:ms/1000;q.clearRect(0,0,150,96)
   if(tipo==='uniforme')sprite31('nico_idle',75,92,t*6,1,1.9,q,k||'original')
   if(tipo==='m23'){const cor=coresM23[k]||cyan,x=18+22*Math.sin(t*2);q.fillStyle='#3a587a';q.fillRect(4,17,142,4);q.fillRect(4,80,142,4);corteEm37(q,24,x,24,92,53);q.shadowBlur=14;q.shadowColor=cor;q.strokeStyle=cor;q.lineWidth=4;q.strokeRect(x,24,92,53)}
   if(tipo==='pip'&&kit40['pip-visuais']){const im=kit40['pip-visuais'],a=im.naturalWidth/4,i=visuaisPip45[k];q.imageSmoothingEnabled=false;q.drawImage(im,i*a,0,a,im.naturalHeight,31,4+3*Math.sin(t*3),88,88)}
   if(tipo==='rastro'){const cs2=rastros35[k]||[];for(let i=0;i<22&&cs2.length;i++){const e=(t*1.6+i*.31)%1;q.globalAlpha=1-e;q.fillStyle=cs2[i%cs2.length];q.fillRect(76-e*70,40+i*17%46-e*8,5,5)}q.globalAlpha=1;sprite31('nico_run',92,92,t*20,1,1.9,q)}
  }}
  requestAnimationFrame(pinta)
 })(performance.now())
}
function corteEm37(q,num,X,Y,w,h){const im=scenes30[Math.floor(num/24)],a=im.width/4,b=im.height/6,k=num%24;q.drawImage(im,k%4*a+4,Math.floor(k/4)*b+6,a-8,b-12,X,Y,w,h)}
styleNico=()=>loja37(0)
// ---------- Conquistas ----------
const metas37=[
 ['andares','Escalador','Andares vencidos','lift',()=>count(log.wins),[5,30,69]],
 ['estrelas','Perfeccionista','Estrelas nas fases','star37',total37,[20,90,273]],
 ['provas','Investigador','Provas encontradas','doc',()=>count(log.docs),[3,12,23]],
 ['gente','Todos a salvo','Pessoas resgatadas','cross',()=>count(log.people),[3,12,23]],
 ['chefes','Caça-chefes','Chefes vencidos','radar',()=>count(log.bosses),[1,3,6]],
 ['secreto','Arquivista','Andares secretos','room',()=>secretsWon(),[1,5,10]],
 ['salas','Engenheiro','Salas movidas','swap',()=>log.cont?.salas||0,[50,300,1000]],
 ['infinito','Sem fim','Sequência no Infinito','M8 8Q2 8 2 12Q2 16 8 16Q11 15 12 12Q13 9 16 8Q22 8 22 12Q22 16 16 16Q13 15 12 12Q11 9 8 8Z',()=>log.extra.streak||0,[3,10,25]],
 ['diario','Pontual','Dias de Diário','M3 5H21V21H3ZM3 10H21M8 2V7M16 2V7M8 15L11 18L16 13',()=>Object.keys(log.extra).filter(k=>/^\d{4}-/.test(k)).length,[1,7,30]],
 ['finais','Quatro destinos','Finais vistos','map37',()=>count(log.ends),[1,2,4]],
 ['oficina','Mecânico','Equipamentos e melhorias','tools',()=>count(log.tools)+Object.values(log.skills||{}).reduce((a,b)=>a+b,0),[2,10,22]],
 ['estilo','Colecionador','Itens da loja','shop37',()=>Object.keys(log.itens||{}).length,[1,6,18]]
]
const valor37=[2,4,8],nivel37=['Bronze','Prata','Ouro'],cores37=['#e0935a','#cfdcec','#ffd84f']
const premios37=()=>metas37.reduce((s,[id,,,,f,m])=>s+m.filter((x,i)=>i>=(log.premios?.[id]||0)&&f()>=x).length,0)
achievements=function(){
 migra37()
 const cs=metas37.map(([id,t,d,ic,f,m])=>{
  const pego=Math.min(3,log.premios[id]||0),v=f(),fim=pego===3,alvo=m[Math.min(2,pego)],ok=!fim&&v>=alvo
  return{t,d:d+' · '+Math.min(v,alvo)+'/'+alvo,ic:pego?'':ic,cor:pego?cores37[pego-1]:'#6f86a8',on:fim,dot:ok,pct:v/alvo,cls:ok?'pega37':'meta37',topo:(pego?'<i class="medalha45" style="--i:'+(pego-1)+'"></i>':'')+'<span class="niv37">'+[0,1,2].map(q=>'<i class="'+(q<pego?'x':'')+'" style="--m:'+cores37[q]+'"></i>').join('')+'</span>',tag:fim?'✓ Completa':ok?'Resgatar ★ '+valor37[pego]:nivel37[pego]+' · ★ '+valor37[pego],fn:ok?()=>{if((log.premios[id]||0)!==pego)return achievements();log.premios[id]=pego+1;log.bonus=(log.bonus||0)+valor37[pego];save();festa37();achievements()}:null}
 })
 tela37('CONQUISTAS',moeda37(),cs,[['Voltar',central]],4,'conq37')
}
// ---------- Desafios ----------
extras=function(){
 if(admin32.active())return admin32.mapList()
 const d=dayKey(),semente=Number(d.replaceAll('-',''))
 tela37('DESAFIOS','Partidas fora da campanha',[
  {t:'Infinito',d:log.wins[8]?'Melhor sequência: '+(log.extra.streak||0):'Vença o P03 para abrir',arte:cel37(17),ic:'room',cor:'#ffb35a',fn:log.wins[8]?()=>endless():null},
  {t:'Diário',d:log.wins[2]?log.extra[d]!=null?'Feito hoje em '+log.extra[d]+' mov.':'Uma rota nova por dia':'Vença o P01 para abrir',arte:cel37(0),ic:'M3 5H21V21H3ZM3 10H21M8 2V7M16 2V7',cor:cyan,on:log.wins[2]&&log.extra[d]==null,fn:log.wins[2]?()=>start(4+semente%20,semente%3,{type:'daily',day:d,seed:semente}):null},
  {t:'Chefes',d:count(log.bosses)+'/6 vencidos',arte:cel37(6),ic:'radar',cor:'#ff5b6f',fn:lab},
  {t:'Secretos',d:secretsWon()+'/10 encontrados',arte:cel37(12),ic:'doc',cor:'#e297ff',fn:secrets}
 ],[['Dificuldade: '+['Casual','Normal','Especialista'][log.difficulty],()=>{log.difficulty=(log.difficulty+1)%3;save();extras()}],['Voltar',central]],4,'alto37')
}
lab=function(){tela37('CHEFES','Vença no térreo do prédio para liberar a revanche.',Object.entries(encounters).map(([n,a])=>({t:a[0],d:site(+n)+(log.bosses[n]?'<br>Revanche':'<br>Bloqueado'),arte:'url(assets/salas/'+a[1]+'.webp) center/cover',on:log.bosses[n],fn:log.bosses[n]?()=>start(+n,2,{type:'lab',seed:800+(+n)}):null})),[['Voltar',extras]],3)}
secrets=function(){tela37('ANDARES SECRETOS',secretsWon()+'/10 · Decifre o arquivo e volte à sala inicial marcada 2S.',annexes.map((n,i)=>({t:hasAnnex(n)?site(n):'???',d:log.extra['S'+(i+1)]!=null?'✓ Vencido':hasAnnex(n)?'Descoberto':'Não descoberto',arte:cel37(n-1),on:log.extra['S'+(i+1)]!=null,fn:hasAnnex(n)?()=>startHidden(n):null})),[['Voltar',extras]],5)}
// ---------- Tela inicial: administração ----------
const chave37=i=>i===1?'predio23.campaign':'predio23.slot'+i
function dados37(i){if(i===slot)return log;try{return JSON.parse(localStorage.getItem(chave37(i))||'null')}catch{return null}}
const usado37=i=>{const q=dados37(i);return !!q&&count(q.wins||{})>0}
const resumo37=i=>{const q=dados37(i);return usado37(i)?(count(q.wins)+count(q.andares||{}))+'/91 andares<br>★ '+[...Object.values(q.wins),...Object.values(q.andares||{})].reduce((s,v)=>s+v.stars,0):'Vazio'}
function abre37(i,nova){
 try{
  if(nova){
   const velho=localStorage.getItem(chave37(i))||(i===slot&&usado37(i)?JSON.stringify(log):null)
   if(velho&&usado37(i))localStorage.setItem(chave37(i)+'.antiga',velho)
   localStorage.setItem(chave37(i),JSON.stringify({wins:{},docs:{},people:{},parts:0,tools:{},ends:{}}))
   if(i===1){localStorage.removeItem('predio23');localStorage.removeItem('p23medals')}
   sessionStorage.p23nova=1
  }else if(!save())return modal('PERFIS','Não foi possível salvar o perfil atual.',[['Voltar',menu]])
  localStorage.p23profile=i;location.reload()
 }catch{modal('PERFIS','O navegador bloqueou o salvamento.',[['Voltar',menu]])}
}
function nova37(){
 if(!usado37(slot))return intro()
 tela37('NOVA CAMPANHA','Escolha um espaço vazio ou substitua uma campanha.',[1,2,3].map(i=>({t:'Perfil '+i+(i===slot?' · atual':''),d:resumo37(i),ic:usado37(i)?'M4 21V3H20V21ZM8 7H16M8 12H16':'M12 5V19M5 12H19',cor:usado37(i)?gold:'#7dffb0',tag:usado37(i)?'Substituir':'Começar',on:!usado37(i),fn:()=>usado37(i)?modal('SUBSTITUIR O PERFIL '+i+'?','A campanha com '+count(dados37(i).wins)+' andares sai deste perfil. Uma cópia fica guardada em Perfis.',[['Cancelar',nova37],['Substituir e começar',()=>abre37(i,true)]]):abre37(i,true)})),[['Voltar',menu]],3,'alto37')
}
const slotsBase37=slots
slots=function(msg=''){
 slotsBase37(msg)
 const op=[...panel.firstChild.querySelectorAll(':scope > button')],pega=n=>op.find(b=>b.textContent===n)?.onclick,liga=f=>f?()=>f({}):null
 tela37('PERFIS E BACKUP',msg||'Cada perfil guarda uma campanha neste aparelho.',[
  ...[1,2,3].map(i=>({t:'Perfil '+i,d:resumo37(i),ic:'crew37',on:i===slot,tag:i===slot?'✓ Em uso':'Usar',fn:i===slot?null:()=>abre37(i)})),
  {t:'Exportar',d:'Baixa o save atual',ic:'M12 3V15M7 10L12 15L17 10M4 20H20',fn:liga(pega('Exportar'))},
  {t:'Importar',d:'Abre um arquivo de save',ic:'M12 15V3M7 8L12 3L17 8M4 20H20',fn:liga(pega('Importar'))},
  {t:'Recuperar',d:localStorage.getItem(saveKey()+'.antiga')?'Campanha substituída':'Cópia anterior',ic:'undo',cor:gold,fn:()=>restore(localStorage.getItem(saveKey()+'.antiga')||localStorage.getItem(saveKey()+'.bak'))}
 ],[['Voltar',menu]],3)
}
records=function(){
 const vs=Object.entries(log.wins),seg=vs.reduce((s,[,v])=>s+(v.seconds||0),0),rap=vs.filter(([,v])=>v.seconds>0).sort((a,b)=>a[1].seconds-b[1].seconds),per=vs.filter(([,v])=>v.stars===3).length
 tela37('RECORDES','Perfil '+slot+' · neste aparelho',[
  {t:total37()+'/273',d:'Estrelas',ic:'star37',cor:gold},{t:vs.length+count(log.andares||{})+'/91',d:'Andares',ic:'lift'},{t:String(per),d:'Andares com 3 estrelas',ic:'cup37',cor:'#ffe07a'},{t:String(log.extra.streak||0),d:'Sequência no Infinito',ic:'room',cor:'#ffb35a'}
 ],[['Voltar',menu]],4,'rec37')
 const l=document.createElement('div');l.className='tab37'
 l.innerHTML='<h3>Andares mais rápidos</h3>'+(rap.length?rap.slice(0,8).map(([id,v],i)=>'<div><b>'+(i+1)+'</b><span>'+place(+id)+'</span><span>'+v.moves+' mov.</span><strong>'+v.seconds+' s</strong><em>'+'★'.repeat(v.stars)+'</em></div>').join(''):'<p>Vença um andar para registrar sua marca.</p>')
 panel.firstChild.insertBefore(l,panel.firstChild.querySelector(':scope > button'))
}
function info37(){tela37('INFORMAÇÕES','PRÉDIO 23 · v0.41.0 · Meleka Games · Edson CSF · dez/2026',[
 {t:'Como jogar',d:'Controles, itens e salas',arte:cel37(9),ic:'info37',fn:()=>manual30(info37)},
 {t:'História',d:'Reveja a abertura',arte:'url(assets/cenas/Nico.webp) 0 45% / 200% auto',ic:'play',cor:gold,fn:()=>cut('NOVA AURORA • 02h13','Lia','Nico, ainda estou aqui. Não confie nos elevadores.',0,info37,'Voltar')},
 {t:'Teclado',d:'Atalhos e controle',arte:cel37(8),ic:'tools',cor:'#a9c6ea',fn:bindings},
 {t:'Mais jogos',d:'Meleka Games',arte:cel37(19),ic:'power',cor:'#ff9de0',fn:hub}],[['Voltar',menu]],4,'alto37')}
inicio34=function(ms){
 cenario34(ms)
 const n=nextId(),pr=1+Math.floor(n/3),chefe=pendingBoss(n),novo=!log.wins[0],X=36,W=252,pulso=quiet?.5:.5+.5*Math.sin(ms/420),m=(W-8)/2
 g.save();g.shadowBlur=10+16*pulso;g.shadowColor=cyan;plate33(X,210,W,68,'#07606cf5',cyan);g.restore()
 glyph('play',X+31,238,28,'white');txt(novo?'JOGAR':'CONTINUAR',X+58,230,24,'white','left')
 txt(novo?'Lia está esperando':site(pr)+' · '+(chefe?'Chefe':falta53(n)?1+falta53(n)+'º':floorAt(pr,n%3)),X+58,251,13,'#a9fbff','left')
 rect(X+12,266,W-24,5,'#02253a');rect(X+12,266,Math.max(3,(W-24)*(count(log.wins)+count(log.andares||{}))/91),5,gold)
 zones.push([X,210,W,68,novo?intro:proxima37])
 placa34(X,287,W,44,'mais37','Nova campanha',nova37,'#7dffb0')
 placa34(X,338,m,44,'cup37','Recordes',records,gold);placa34(X+m+8,338,m,44,'info37','Info',info37,'#a9d4ff')
 placa34(X,389,m,38,'power','Ajustes',()=>options(menu),'#a9c6ea');placa34(X+m+8,389,m,38,'undo','Sair',hub,'#ff9aa6')
}
if(sessionStorage.p23nova){sessionStorage.removeItem('p23nova');const espera=setInterval(()=>{if(mode==='menu'){clearInterval(espera);intro()}},60)}
