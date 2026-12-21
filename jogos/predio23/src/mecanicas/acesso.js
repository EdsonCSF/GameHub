let lift,required,used,opening,drone,relay,decoded
const sites=['Central','Hospital Sul','Fundição','Arquivo','Bolsa','Hospital Mar','Vigia','Alfândega','Usina','Dados','Arsenal','Clínica','Anexo 13','Biotec','Isolamento','Oficinas','Criogenia','Refinaria','Ruínas','Sede','Conselho','Radar','Vértice']
const site=n=>'P'+String(n).padStart(2,'0')+' · '+sites[n-1]
const palettes=['#45beff','#38ffc6','#ff8734','#ab92ff','#ffe46d','#5df1ff','#fd4271','#7a9cff','#ffb043','#54eeff','#de5f31','#6affc1','#b457ff','#77ddff','#da5a89','#ff9d47','#66baff','#ff6343','#ffa12a','#d68dff','#ffd465','#f06aff','#29ffd5']
const kit=new Image()
kit.src='assets/itens/kits.svg'
imgs.push(kit)
function icon(i,X,Y,w=40){g.drawImage(kit,i*40,0,40,40,X-w/2,Y-w/2,w,w)}
function duelSafeLift(){
 const preferred=level===3||level===5?[2,1,0]:level===11&&fighting()?[0,1,2]:[3,2,1,0]
 return preferred.find(i=>board[i]>=0)
}
let arrival=0
function prepareAccess(seed){
 arrival=.85
 lift=duelSafeLift()
 if(board[lift]<0)lift=lift===3?0:3
 used=opening=0;decoded=false
}
function equipment(){
 required=chips.length
 drone=level>=2&&(sector===1||level>=5)?chips.at(-1)??-1:-1
 if(cameras.includes(drone))drone=board.find(id=>id>=0&&id!==lift&&id!==8&&id!==terminal&&!cameras.includes(id)&&!guards.includes(id))??-1
 relay=level>=2&&sector===0?board.find(a=>a>=0&&a!==8&&a!==lift&&a!==terminal&&!chips.includes(a)&&!guards.includes(a)):-1
}
function allowed(i,b=board.indexOf(-1)){
 if(board[i]===lockId||i===lift||i===b||board[i]<0||i%4!==b%4&&i>>2!==b>>2)return false
 for(let k=Math.min(i,b)+ (i%4===b%4?4:1);k<Math.max(i,b);k+=i%4===b%4?4:1)if(board[k]===-2)return false
 const step=i%4===b%4?4:1
 if(sector===1&&level>=2&&Math.abs(i-b)>step)return false
 return !(lift>Math.min(i,b)&&lift<Math.max(i,b)&&(step===1||lift%4===i%4))
}
function remaining(){return required-chips.length-used}
function accessTick(dt){
 detectHatch();if(p===relay&&Math.abs(x-120)<30&&remaining()>0){used++;relay=-1;beep(480)}
 if(p===lift&&Math.abs(x-120)<52&&relay<0&&remaining()>0){used+=remaining();beep(700)}
 if(canLeave()&&p===lift&&Math.abs(x-120)<50&&!j){
  opening=Math.min(1,opening+dt*2)
  if(opening>=1)finish()
 }else opening=0
}
function canLeave(){return !op()&&!marks.length&&!chips.length&&used===required&&(!sector||(sector===1?decoded:rescued))&&(terminal<0||!power&&(toStreet()||kit30.backup))}
function hint(){
 if(sector===1&&!found)return 'Pegue o arquivo'
 if(sector===1&&!decoded)return 'Abra a mochila'
 if(sector===2&&!rescued)return 'Socorra o técnico'
 if(relay>=0&&remaining())return 'Cartão no leitor'
 if(chips.length)return 'Pegue os cartões'
 if(terminal>=0&&power)return 'Desligue o painel'
 if(terminal>=0&&!power&&!toStreet()&&!kit30.backup)return 'Reserva no gerador'
 return toStreet()?'Saia para a rua':'Entre no elevador'
}
function elevator(X,Y){
 const ready=canLeave()||(!op()&&!chips.length&&relay<0&&!marks.length&&(terminal<0||!power&&(toStreet()||kit30.backup))&&(!sector||(sector===1?decoded:rescued)))
 const light=ready?cyan:'#ffab59'
 g.save();g.translate(X+120,Y+125)
 rect(-62,-122,124,122,'#080e26','#8499b8')
 rect(-48,-92,96,92,'#0c2b48');if(toStreet())g.drawImage(imgs[0],0,600,100,240,-44,-91,88,91)
 for(let s of [-1,1]){
  g.save();g.scale(s,1)
  rect(45,-98,13,98,'#374872','#9faaca')
  rect(49,-83,4,64,light)
  if(ready&&!quiet)rect(49,-83+(time*48)%54,4,10,'#f3ffff')
  const gap=opening*44
  if(toStreet()){rect(gap,-91,44-gap,91,'#134450');rect(gap,-83,44-gap,38,'#45babd');rect(gap,-39,44-gap,5,gold)}else if(gap<44)g.drawImage(imgs[10],69,46,30,88,gap,-91,44-gap,91)
  rect(gap,-91,2,91,'#111b37')
  g.restore()
 }
 rect(-53,-118,106,23,'#040f23',light)
 txt(toStreet()?'↓ RUA':'▼ ELEV.',0,-106,17,light)
 rect(-44,-3,88,3,light)
 rect(60,-66,29,38,'#061325',light)
 txt(used+'/'+required,74,-47,13,light)
 g.globalAlpha=.5+.4*Math.sin(5*time);rect(-43,-94,86,3,light);g.restore()
}
function modules(id,X,Y){
 hatchSign(id,X,Y)
 if(id===relay){
  rect(X+83,Y+43,74,81,'#07172e',gold);txt('LEITOR',X+120,Y+57,15,gold);icon(0,X+120,Y+85);rect(X+97,Y+111,46,4,gold)
  if(!quiet)rect(X+99,Y+86+12*Math.sin(time*4),42,2,cyan)
 }
 if(id===drone){
  let pos=120+85*Math.sin(time*1.7)
  drone31(X+pos,Y,time,false,power&&time>=frozen&&time>=smoke)
 }
}
function bag(){
 let ret=mode==='edit'?'edit':'play'
 drag=null
 const items=[[0,'Cartões',remaining()+' na mão · '+used+'/'+required+' usados',relay>=0?'Passe no leitor e depois no elevador':toStreet()?'Uso na saída de emergência':'Uso automático no elevador'],[1,'Arquivo',found?decoded?'Decifrado':'Lacrado':count(log.docs)+'/23 provas','Decifrar corta os sensores por 8 s'],[2,'Resgate',rescued?'A salvo':count(log.people)+'/23 salvos','Socorrer recarrega o EMP']]
 modal(here(),items.map(([i,s,a,d])=>'<span class="entry"><i style="--i:'+i+'"></i><b>'+s+'</b><strong>'+a+'</strong>'+d+'</span>').join('')+(hatch>=0&&found?discovered?'<br>2S encontrado · termine este andar':'<br>Após decifrar, volte à sala inicial para abrir 2S.':'')+'<br>★ Concluir · '+(silent?'☆ Sem alerta':'× Alerta')+' · '+moves+'/'+limit(level,sector)+' movimentos<br>EMP '+(emp?emp+' carga(s)':'usado')+' · Troca '+charge+' · Iscas '+bait,[
 ['Retomar',()=>show(ret)],['Equipamentos',()=>manual30(()=>show(ret))],...(found&&!decoded?[['Decifrar',()=>{decoded=true;frozen=Math.max(frozen,time+8);exposure=0;undo=null;resume()}]]:[]),['Oficina',()=>workshop(()=>show(ret))],['Coleção',()=>archive(()=>show(ret),level)]])
}
const floorName=k=>['Acesso','Investigação','Resgate'][k]
const place=id=>site(1+Math.floor(id/3))+' · '+floorAt(1+Math.floor(id/3),id%3)
let tripStart=0
function transit(dest=''){
 if(level===23&&fighting())return ending()
 route=dest||(sector===2&&!fighting()&&encounters[level]?'boss':'next')
 show('trip');tripStart=performance.now()
}
function destination(){return route==='secret'?'2S':route==='boss'?'Térreo':floorAt(level,sector+1)}
function journey(t){
 const street=toStreet(),elapsed=t-tripStart,u=Math.max(0,Math.min(1,elapsed/2400)),f=u*u*(3-2*u)
 rect(0,0,960,530,'#040f24')
 if(street){
  g.drawImage(imgs[0],620,75,1000,400,0,0,960,340)
  rect(0,0,960,365,'#060d29ae')
  for(let i=0;i<13;i++){
   let h=80+(i*53)%170
   rect(i*76,366-h,73,h,'#101935','#334875')
   for(let k=0;k<3;k++)for(let y=350;y>370-h;y-=24)rect(i*76+10+20*k,y,11,8,(y+i*k)%7<3?'#e6bc72':'#264773')
  }
  for(let i=0;i<2;i++){
   let a=12+i*680
   g.drawImage(imgs[i?1+(level%8):8],a,126,256,240)
   rect(a,126,256,240,'#02143788',palettes[level-1+i])
   rect(a,130,256,42,'#071626');txt(site(level+i),a+128,150,21,palettes[level-1+i])
   rect(a+78,224,100,142,'#061327',cyan);txt(i?'ENTRADA':'SAÍDA',a+128,243,18,cyan)
  }
  rain(t);rect(0,366,960,38,'#162442')
  for(let a=220;a<750;a+=50)rect(a,381,28,4,gold)
  transit31(140+680*f,367,u<1?680*f:null,u<1)
  txt('RUA  •  '+site(level)+'  →  '+site(level+1),480,55,26,cyan)
  if(u===1){
   const h=Math.min(1,(elapsed-2400)/850)
   rect(795,310-114*h,50,56,'#132647',cyan)
   txt('▲',820,337-114*h,22,cyan)
   rect(0,0,960,410,'rgba(2,9,27,'+h+')')
  }
 }else{
  const phase=(start,len)=>Math.min(1,Math.max(0,(elapsed-start)/len))
  const walk=phase(0,760),close=phase(760,410),ride=phase(1170,1140),open=phase(2310,390),out=phase(2700,650)
  const travel=ride*ride*(3-2*ride)
  g.drawImage(imgs[3],0,0,960,410)
  rect(0,0,960,410,'#050e22cc')
  for(let i=0;i<9;i++){
   const y=(i*58+522-travel*464)%522-58
   rect(0,y,960,6,'#385373')
   rect(0,y+7,960,2,'#111f3b')
   for(let xx of [164,760])rect(xx,y+16,9,26,cyan)
  }
  rect(296,28,368,369,'#172c44','#718ba0')
  rect(310,40,340,54,'#040e1e',cyan)
  txt('▼  '+(ride<.52?floorCode():destination()),480,67,27,cyan)
  g.drawImage(imgs[10],326,104,308,277)
  rect(326,104,308,277,'#061124a8')
  rect(0,381,960,29,'#0b1a2e')
  rect(317,381,326,5,open>0?cyan:gold)
  if(close<1||open>0){
   g.save();g.translate(180+300*walk+317*out,381);g.scale(2.25,2.25)
   transit31(0,0,walk<1||out>0?(300*walk+317*out)/2.25:null,walk<1||out>0);g.restore()
  }
  const width=154*(close-open)
  if(width>0)for(let s of [-1,1]){
   g.save();g.translate(480,104);g.scale(s,1)
   const grad=g.createLinearGradient(0,0,154,0)
   ;['#293449','#65778d','#263c5c','#344662'].forEach((color,i)=>grad.addColorStop(i/3,color))
   rect(154-width,0,width,277,grad,'#081324')
   rect(154-width,2,3,273,cyan)
   g.restore()
  }
  if(ride>0&&ride<1)for(let i=0;i<3;i++)txt('▼',480,161+43*i,25,Math.floor(ride*9)%3===i?cyan:'#1d3049')
 }
 txt(street?'Elevador de acesso  •  '+place(runId+1):site(level)+'  •  '+floorCode()+'  ↓  '+destination(),480,435,22,gold)
 if(elapsed>=(street?3250:3350))return leaveFloor()
 btn('Pular animação',340,463,280,53,leaveFloor)
}
function enterRoom(X,Y){
 const u=1-arrival/.85, gap=Math.min(1,u*4,4*(1-u))*32
 g.save();g.beginPath();g.rect(X,Y,240,125);g.clip()
 rect(X,Y+32,68,93,'#08142a',cyan)
 for(let i=0;i<2;i++)rect(X+2+i*(32+gap),Y+34,32-gap,90,'#354e72')
 transit31(X-20+83*Math.min(1,u*1.22),Y+125,u*1.22<1?83*u*1.22:null,false)
 g.restore()
}
