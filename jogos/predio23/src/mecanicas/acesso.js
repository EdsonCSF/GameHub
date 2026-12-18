let lift,required,used,opening,drone,relay,decoded
const sites=['Central','Hospital Sul','Fundição','Arquivo','Bolsa','Hospital Mar','Vigia','Alfândega','Usina','Dados','Arsenal','Clínica','Anexo 13','Biotec','Isolamento','Oficinas','Criogenia','Refinaria','Ruínas','Sede','Conselho','Radar','Vértice']
const site=n=>'P'+String(n).padStart(2,'0')+' · '+sites[n-1]
const palettes=['#45beff','#38ffc6','#ff8734','#ab92ff','#ffe46d','#5df1ff','#fd4271','#7a9cff','#ffb043','#54eeff','#de5f31','#6affc1','#b457ff','#77ddff','#da5a89','#ff9d47','#66baff','#ff6343','#ffa12a','#d68dff','#ffd465','#f06aff','#29ffd5']
const kit=new Image()
kit.src='assets/itens/kits.svg'
imgs.push(kit)
function icon(i,X,Y,w=40){g.drawImage(kit,i*40,0,40,40,X-w/2,Y-w/2,w,w)}
function prepareAccess(seed){
 lift=runId===0?3:[3,4,0,7,1,2][(runId+seed)%6]
 if(board[lift]<0)lift=lift===3?0:3
 used=opening=0;decoded=false
}
function equipment(){
 required=chips.length
 drone=level>=2&&(sector===1||level>=5)?chips.at(-1):-1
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
function canLeave(){return !op()&&!marks.length&&!chips.length&&used===required&&(!sector||(sector===1?decoded:rescued))&&(terminal<0||!power)}
function hint(){
 if(sector===1&&!found)return 'Pegue o arquivo'
 if(sector===1&&!decoded)return 'Abra a mochila'
 if(sector===2&&!rescued)return 'Socorra o técnico'
 if(relay>=0&&remaining())return 'Cartão no leitor'
 if(chips.length)return 'Pegue os cartões'
 if(terminal>=0&&power)return 'Desligue o painel'
 return toStreet()?'Saia para a rua':'Entre no elevador'
}
function elevator(X,Y){
 const ready=canLeave()||(!op()&&!chips.length&&relay<0&&!marks.length&&(terminal<0||!power)&&(!sector||(sector===1?decoded:rescued)))
 const light=ready?cyan:'#ffab59'
 g.save();g.translate(X+120,Y+125)
 rect(-62,-122,124,122,'#080e26','#8499b8')
 rect(-48,-92,96,92,'#0c2b48');if(toStreet())g.drawImage(imgs[0],0,600,100,240,-44,-91,88,91)
 for(let s of [-1,1]){
  g.save();g.scale(s,1)
  rect(45,-98,13,98,'#374872','#9faaca')
  rect(49,-83,4,64,light)
  const gap=opening*44
  if(toStreet()){rect(gap,-91,44-gap,91,'#134450');rect(gap,-83,44-gap,38,'#45babd');rect(gap,-39,44-gap,5,gold)}else if(gap<44)g.drawImage(imgs[10],69,46,30,88,gap,-91,44-gap,91)
  rect(gap,-91,2,91,'#111b37')
  g.restore()
 }
 rect(-53,-118,106,23,'#040f23',light)
 txt(toStreet()?'↓ RUA':'▲ ELEV.',0,-106,17,light)
 rect(-44,-3,88,3,light)
 rect(60,-66,29,38,'#061325',light)
 txt(used+'/'+required,74,-47,13,light)
 g.globalAlpha=.5+.4*Math.sin(5*time);rect(-43,-94,86,3,light);g.restore()
}
function modules(id,X,Y){
 hatchSign(id,X,Y)
 if(id===relay){
  rect(X+83,Y+43,74,81,'#07172e',gold);txt('LEITOR',X+120,Y+57,15,gold);icon(0,X+120,Y+85);rect(X+97,Y+111,46,4,gold)
 }
 if(id===drone){
  let pos=120+85*Math.sin(time*1.7)
  if(power&&time>=frozen)rect(X+pos-10,Y+46,20,45,'#ff465a93')
  icon(7,X+pos,Y+36,46)
 }
}
function bag(){
 let ret=mode==='edit'?'edit':'play'
 drag=null
 const items=[[0,'Cartões',remaining()+' na mão · '+used+'/'+required+' usados',relay>=0?'Passe no leitor e depois no elevador':toStreet()?'Uso na saída de emergência':'Uso automático no elevador'],[1,'Arquivo',found?decoded?'Decifrado':'Lacrado':count(log.docs)+'/23 provas','Decifrar corta os sensores por 8 s'],[2,'Resgate',rescued?'A salvo':count(log.people)+'/23 salvos','Socorrer recarrega o EMP']]
 modal(here(),items.map(([i,s,a,d])=>'<span class="entry"><i style="--i:'+i+'"></i><b>'+s+'</b><strong>'+a+'</strong>'+d+'</span>').join('')+(hatch>=0&&found?discovered?'<br>2S encontrado · termine este andar':'<br>Após decifrar, volte à sala inicial para abrir 2S.':'')+'<br>★ Concluir · '+(silent?'☆ Sem alerta':'× Alerta')+' · '+moves+'/'+limit(level,sector)+' movimentos<br>EMP '+(emp?emp+' carga(s)':'usado')+' · Troca '+charge+' · Iscas '+bait,[
 ['Retomar',()=>show(ret)],...(found&&!decoded?[['Decifrar',()=>{decoded=true;frozen=Math.max(frozen,time+8);exposure=0;undo=null;resume()}]]:[]),['Oficina',()=>workshop(()=>show(ret))],['Coleção',()=>archive(()=>show(ret),level)]])
}
const floorName=k=>['Acesso','Investigação','Resgate'][k]
const place=id=>site(1+Math.floor(id/3))+' · '+(id%3+1)+'º andar'
let tripStart=0
function transit(dest=''){
 if(level===23&&fighting())return ending()
 route=dest||(sector===2&&!fighting()&&encounters[level]?'boss':'next')
 show('trip');tripStart=performance.now()
}
function destination(){return route==='secret'?'2S':route==='boss'?'4º':(sector+2)+'º'}
function journey(t){
 const street=toStreet(),elapsed=t-tripStart,u=Math.max(0,Math.min(1,(elapsed-(street?1200:0))/2200)),f=u*u*(3-2*u)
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
  if(elapsed<1200){
   const step=Math.floor(elapsed/100)
   rect(95,164,90,197,'#081a2a')
   for(let i=0;i<12;i++)rect(105+i*5,188+i*16,15,4,gold)
   char(1,108+step*5,188+step*16,1,null,step*7)
  }else char(u<1?1:3,140+680*f,367,1,null,680*f)
  txt((elapsed<1200?'ESCADA DE EMERGÊNCIA  •  ':'RUA  •  ')+site(level)+'  →  '+site(level+1),480,55,26,cyan)
 }else{
  g.drawImage(imgs[1],0,0,960,404)
  rect(0,0,960,410,'#030d20cf')
  rect(230,23,500,380,'#172842','#839abb')
  rect(252,85,456,310,'#07152b',cyan)
  for(let i=0;i<6;i++)rect(255,88+(i*50+f*300)%300,450,4,'#284766')
  rect(256,91,448,300,'#081328ce')
  rect(268,257,425,8,'#8fa3bf')
  g.save();g.translate(480,390);g.scale(3.3,3.3);char(3,0,0,1);g.restore()
  for(let s of [-1,1]){
   let w=Math.min(1,Math.sin(Math.PI*u)*2.5)*224
   if(w>0){g.save();g.translate(480,0);g.scale(s,1);g.beginPath();g.rect(224-w,90,w,300);g.clip()
   let dx=224-w
   let metal=g.createLinearGradient(dx,0,dx+224,0)
   ;['#283657','#6a88a6','#344469','#536385','#121f3d'].forEach((c,i)=>metal.addColorStop(i/4,c))
   rect(dx,90,224,300,metal,'#0c1228');rect(dx+6,95,4,290,cyan)
   rect(dx+35,125,160,121,'#15283f','#9bbacf')
   for(let a=0;a<5;a++)rect(dx+39,128+a*24,152,3,'#60788b')
   rect(dx+36,265,158,7,gold);rect(dx+35,361,162,5,'#181c37');g.restore()}
  }
  rect(260,33,440,43,'#061327')
  const stop=f<.6?floorCode():destination()
  txt('▲  '+stop+'  •  '+(stop==='2S'?'Secreto':stop==='4º'?'Chefe':floorName(parseInt(stop)-1)),480,55,23,cyan)
  const stops=[...(encounters[level]?['4º']:[]),'3º',...(hasAnnex(level)?['2S']:[]),'2º','1º']
  stops.forEach((s,i)=>{let active=s===stop;rect(768,84+i*62,60,52,active?'#075263':'#09162e',active?cyan:'#596980');txt(s,798,110+i*62,21,active?cyan:'white')})
 }
 txt(street?'Destino • '+place(runId+1):site(level)+'   •   Elevador   '+floorCode()+' → '+destination(),480,429,22,gold)
 btn(u<1?'Pular viagem':street?'Entrar no prédio':'Sair do elevador',325,458,310,56,leaveFloor,true)
}
