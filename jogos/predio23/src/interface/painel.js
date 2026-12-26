// Pictogramas de 24 unidades. A área de toque inclui a legenda.
const glyph33={
 l:'M20 12H4M12 4L4 12L12 20',r:'M4 12H20M12 4L20 12L12 20',
 run:'M3 5L10 12L3 19M13 5L20 12L13 19',
 jump:'M12 17V3M5 10L12 3L19 10M4 21H20',
 duck:'M12 3V16M5 9L12 16L19 9M3 21H21',
 bait:'M4 8H8V20H4ZM6 8V4M12 9Q17 13 12 17M16 5Q25 13 16 21',
 bag:'M5 21V9Q5 6 8 6H16Q19 6 19 9V21ZM9 6V3H15V6M8 20V14H16V20M10 10H14',
 tools:'M2 8H22V21H2ZM8 8V4H16V8M2 13H22M10 13V16H14V13',
 pause:'M8 5V19M16 5V19',play:'M6 3L21 12L6 21Z',
 room:'M2 2H9V9H2ZM2 15H9V22H2ZM15 15H22V22H15ZM13 6H22M18 2L22 6L18 10',
 hide:'M4 21V3H19V21ZM8 7H15M8 10H15M15 15V17',
 spray:'M6 21V10H16V21ZM9 9V5H14V9M17 4L20 3M18 7H22M19 10L21 11',
 cell:'M7 5H17V22H7ZM10 2H14M12 9V17M9 13H15',
 fog:'M7 18C0 18 0 10 5 10C4 1 16 1 16 9C24 7 24 18 18 18ZM7 21H16',
 emp:'M2 12H7L10 3L14 21L17 12H22',
 undo:'M3 10L10 4M3 10L10 16M4 10H14Q21 10 21 17V20',
 swap:'M2 7H21L16 2M22 17H3L8 22',
 power:'M12 2V11M6 6A9 9 0 1 0 18 6',
 cam:'M2 6H15V18H2ZM15 10L22 6V18L15 14',
 lift:'M4 21V3H20V21ZM12 4V21M6 11L8 9L10 11M14 13L16 15L18 13',
 card:'M2 5H22V19H2ZM2 10H22M6 15H10',
 radar:'M12 12L20 4M20 11A8 8 0 1 1 12 4M16 12A4 4 0 1 1 12 8',
 cross:'M9 3H15V9H21V15H15V21H9V15H3V9H9Z',
 doc:'M5 2H14L19 7V22H5ZM14 2V8H19M9 12H15M9 16H15',
 bolt:'M14 2L4 14H11L9 22L20 9H13Z'
}
const shapes33={}
function glyph(key,x,y,size,color){
 g.save();g.translate(x-size/2,y-size/2);g.scale(size/24,size/24)
 g.lineJoin='round';g.lineCap='round';g.lineWidth=key==='pause'?4:key==='l'||key==='r'?3.4:2
 g.strokeStyle=color;g.stroke(shapes33[key]??=new Path2D(glyph33[key]));g.restore()
}
function plate33(x,y,w,h,bg,edge){
 g.beginPath();g.moveTo(x+8,y);g.lineTo(x+w,y);g.lineTo(x+w,y+h-8);g.lineTo(x+w-8,y+h);g.lineTo(x,y+h);g.lineTo(x,y+8);g.closePath()
 g.fillStyle=bg;g.fill();g.strokeStyle=edge;g.lineWidth=1.4;g.stroke()
}
function pad33(x,w,key,name,action,tone='#bcd9fe',count=null,top=false){
 const pressed=typeof action==='string'&&keys[action],y=top?3:large?456:460,h=top?40:524-y
 const mid=x+w/2,hero=key==='room'||key==='play'
 plate33(x,y,w,h,pressed?'#285478':hero?'#07505a':'#11223e',hero?cyan:pressed?tone:'#385577')
 const inline=top||w>144
 const size=top?24:!name?34:large?31:28
 const width=Math.min(16,(w-(inline?44:8))/Math.max(1,name.length)*1.55)
 const off=inline&&name?name.length*width*.31+5:0
 glyph(key,mid-off,y+h/2-(inline||!name?0:10),size,tone)
 if(name)txt(name,mid+(inline?17:0),y+(inline?h/2:h-13),width,hero?cyan:'#f0f6ff')
 if(count!=null)txt(String(count),x+w-14,y+13,15,gold)
 zones.push([x,y,w,h,action])
}
function danger33(){
 return guards.length||power&&(cameras.length||drone>=0||laser>=0)||level>=10||duel||op()==='H'
}
function items33(){
 const danger=danger33()
 return [power&&cameras.length&&kit30.spray?0:null,1,danger&&job.stock?2:null,danger&&emp?3:null].filter(i=>i!==null)
}
function slot33(X,Y){
 const ids=items33(),w=765/ids.length
 if(Y<456||Y>525||X<8||X>=773)return -1
 return ids[Math.floor((X-8)/w)]??-1
}
function toggle33(){
 if(slide||hidden()||arrival)return
 keys={};kit30.tray=!kit30.tray
}
function controls33(k,label){
 rect(0,455,960,75,'#060e20')
 if(mode==='edit'){
  pad33(8,129,'undo','Desfazer','z',cyan,k.undos)
  if(k.energy<k.max)pad33(146,116,'cell','Pilha',()=>item30(1),gold,k.cells)
  if(danger33()&&emp)pad33(270,117,'emp','Pulso '+(6+2*rank('pulse'))+'s',pulseEMP,cyan,emp)
  pad33(396,153,'tools','Ações',actions)
  pad33(558,197,'swap',swap!==-1?'Cancelar':charge?'Trocar':'Socorro +4',extraSwap,gold,charge)
  pad33(766,186,'play','Retomar','q',cyan)
 }else if(k.tray){
  const ids=items33(),w=765/ids.length
  ids.forEach((i,j)=>{
   const x=8+j*w
   const name=['Spray',k.cells?'Pilha':'Gerar +3','Fumaça','Pulso','Avançar'][i]
   plate33(x,458,w-7,66,'#11223e','#385577')
   glyph(['spray','cell','fog','emp','run'][i],x+20,491,24,cyan)
   txt(name,x+39,479,15,'white','left')
   if(i!==4)txt([k.spray,k.cells,job.stock,emp][i],x+w-22,479,15,gold)
   txt(['Cega 10 s',k.cells?'+5 energia':'Custa 3 mov.','Oculta 5 s','Paralisa 5 s',time<k.ready?'Aguarde '+Math.ceil(k.ready-time)+' s':'Arrancada'][i],x+39,504,13,'#aedaee','left')
  })
  pad33(780,172,'undo','Voltar',()=>k.tray=false)
 }else{
  // Ações ficam sempre na tela. A mochila guarda só itens.
  const lock=hidden()||atLocker(),dash=label==='Avançar'||label.endsWith(' s'),espera=time<k.ready
  pad33(7,84,'l','','l');pad33(97,84,'r','','r')
  if(level>1||op()==='V'||op()==='C'||crouch)pad33(187,98,crouch?'jump':'duck',crouch?'Levantar':'Agachar','duck',crouch?gold:cyan)
  if(!hidden())pad33(291,98,'run',espera?Math.ceil(k.ready-time)+' s':'Avançar',()=>{if(mode==='play'&&!slide&&!hidden()&&arrival<=0)dash33()},espera?'#5f7594':gold)
  if((guards.length||op()==='B')&&bait)pad33(395,82,'bait','Isca','bait',gold,bait)
  if(!hidden())pad33(483,98,'bag','Mochila',toggle33,gold)
  if(!dash)pad33(587,108,label==='Desligar'?'power':'tools',label,special30,'#7dffb0')
  pad33(701,108,lock?'hide':'jump',lock?hidden()?'Sair':'Esconder':'Pular',lock?'locker':'jump',cyan)
  pad33(817,135,'room','M-23','q',cyan)
 }
}
function tag33(x,y,key,label,tone=cyan){
 const w=label.length*8.6+36
 plate33(x-w/2,y-12,w,24,'#04152bf5',tone)
 glyph(key,x-w/2+14,y,17,tone);txt(label,x+10,y,14,tone)
}
function list33(rows){
 return '<span class="rows33">'+rows.map(([key,name,desc])=>'<span><svg viewBox="0 0 24 24"><path d="'+glyph33[key]+'"/></svg><b>'+name+'</b><span>'+desc+'</span></span>').join('')+'</span>'
}
