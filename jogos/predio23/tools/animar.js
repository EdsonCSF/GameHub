// Fonte dos sprites do Prédio 23. Executar com Node e @napi-rs/canvas a partir da pasta do jogo.
// Desenha em uma grade inteira, com a origem no chão e contorno por silhueta.
function buildAtlas(){
 const W=56,H=48,F=16, canvas=document.createElement('canvas'), clips={}
 const ctx=canvas.getContext('2d'),round=Math.round, sin=Math.sin,cos=Math.cos,tau=Math.PI*2
 const ink='0b0b24', shade='151630',steel='41557d',ice='98c6da',white='fafff5',sun='ffc134',lemon='fff39c',hot='ff4257',mint='37f4fc',violet='ba73ff'
 let row=0,buf,ox=28,oy=46
 canvas.width=W*F*2;canvas.height=H*80
 function box(x,y,w,h,col){x=round(x+ox);y=round(y+oy)
  for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++){
   if(a<1||a>=W-1||b<1||b>=H)throw Error([Object.keys(clips).at(-1),a,b])
   buf[b*W+a]=col
  }
 }
 function dot(x,y,c){box(x,y,1,1,c)}
 function line(x,y,u,v,c,d=1){
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-u),Math.abs(y-v))))
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n-((d-1)>>1),y+(v-y)*i/n-((d-1)>>1),d,d,c)
 }
 function rim(x,y,u,v,c,d){line(x,y,u,v,ink,d+2);line(x,y,u,v,c,d)}
 function oval(x,y,a,b,c){
  for(let k=-b;k<=b;k++){let m=round(a*Math.sqrt(1-k*k/(b*b)));box(x-m,y+k,2*m+1,1,c)}
 }
 function tile(x,y,w,h,c){box(x-1,y-1,w+2,h+2,ink);box(x,y,w,h,c)}
 function clip(key,n,draw){
  let X=row%2*F*W,Y=(row>>1)*H;clips[key]=[X,Y,n];row++
  for(let i=0;i<n;i++){
   buf=Array(W*H).fill(null);draw(i,i/n*tau)
   for(let k=0;k<buf.length;k++){
    let c=buf[k]||((buf[k+1]||buf[k-1]||buf[k+W]||buf[k-W])&&ink)
    if(c&&k<W*(H-1)){ctx.fillStyle='#'+c;ctx.fillRect(X+i*W+k%W,Y+Math.floor(k/W),1,1)}
   }
  }
 }
 // Uniforme, sombra, luz, calça, detalhe e pele
 const skin=[['b76253','f09a6a','ffce8d'],['823c3c','c46748','f79962'],['592c3c','965041','ce7751'],['c57562','ffa984','ffdbab']]
 const styles={
  nico:['425db2','242c70','759bff','3459ac','fe4658',0],
  lia:['c6d2e6','7581a0','ffffff','484b76','29e5ee',0],
  dante:['33395e','1b1f3f','64739c','343754','eeb951',1],
  helena:['733d81','3a224f','c670a9','562951','ffda66',3],
  otavio:['4f6e93','293752','91aec8','40618c','ffb252',1],
  guarda:['346ac4','192e65','6bb7ff','394676','ffce51',0],
  elite:['35567c','192942','739fc2','31415e','43f4fd',1],
  pesado:['494661','292441','85849d','383652','ff8342',2],
  eletricista:['fa9329','b6432b','ffcf48','34496a','ffffa6',2],
  engenheira:['1caaa6','16516f','73ffe1','263c67','fff081',1],
  programador:['8156b6','46357a','c893ff','364266','7bfcff',3],
  mecanica:['bb4147','6c2d4d','fc9262','416492','ffd052',1],
  vigia:['388199','234064','8bd1d9','345575','fff17b',2]
 }
 function head(id,x,y,blink,tilt){
  let [coat,dark,light,jeans,trim,t]=styles[id],[s,m,h]=skin[t]
  ox+=x;oy+=y
  let grey=id==='otavio',hair=grey?'e5d8d4':id==='mecanica'?'662638':'24162d', shine=grey?'ffffff':id==='mecanica'?'b04d38':'47304c'
  let police=['guarda','dante','elite','pesado','vigia'].includes(id),hat=police||id==='nico'||grey
  let helmet=['eletricista','engenheira','pesado','elite'].includes(id)
  if(id==='helena'||id==='lia'||id==='engenheira'||id==='mecanica'){
   oval(-5,-6,4,4,hair);oval(-6,-4+tilt,3,3,hair)
   line(-9,-6,-8,-8,shine);line(-8,-3,-7,-2,shine)
   if(id==='lia'){oval(-5,-11,3,3,hair);line(-7,-12,-5,-13,shine);box(-7,-10,4,1,mint)}
   if(id==='mecanica'||id==='engenheira'){line(-7,-6,-9,-1+tilt,hair,3);box(-8,-7,2,2,trim)}
  }
  box(-4,-10,10,9,s);box(-2,-8,8,7,m);box(0,-7,6,5,h)
  box(0,-2,5,2,m);box(2,-1,2,1,h);box(6,-5,1,2,m)
  oval(-2,-9,5,4,hair);box(-6,-9,5,7,hair);box(-2,-9,2,4,hair)
  box(-5,-5,3,3,m);box(-5,-5,2,1,h);dot(-4,-4,s)
  box(-1,-8,7,2,m);box(1,-8,4,1,hair)
  dot(2,-3,m);dot(5,-3,s);box(3,blink?-5:-6,blink?2:2,blink?1:3,ink)
  if(!blink)dot(3,-6,white)
  if(['lia','otavio','programador'].includes(id)){
   box(-3,-6,5,1,ink);box(1,-7,6,1,shade);box(1,-4,6,1,shade);box(1,-6,1,2,shade);box(6,-6,1,2,shade);dot(2,-6,white);dot(5,-5,mint)
  }
  if(grey||id==='dante'){box(-1,-3,6,2,hair);box(3,-3,3,1,shine);if(grey){box(-3,-3,4,4,hair);box(0,0,4,2,hair)}}
  if(id==='helena'){box(4,-2,2,1,'b52649');box(-5,-3,2,3,sun)}
  if(hat||helmet){
   let red=id==='nico',cap=red?'f12a47':id==='eletricista'?sun:id==='engenheira'?'e7fafb':grey?'6282a0':dark
   let lit=red?'ff8482':helmet&&!police?white:light
   box(-6,-11,11,3,cap);box(-4,-13,7,3,cap);box(-5,-12,9,2,cap)
   box(-7,-10,2,3,cap);box(-6,-11,1,3,lit);box(-4,-13,5,1,lit)
   box(-5,-8,7,1,red?'a91a41':dark)
   box(-1,-10,8,2,cap);box(0,-9,9,1,cap);box(0,-8,9,1,ink)
   box(1,-12,3,2,red?white:trim);dot(2,-10,red?'ffe6ad':trim)
   if(police){box(-5,-6,2,3,shade);dot(-4,-6,ice);line(-4,-3,0,-2,ink)}
   if(helmet&&police){tile(0,-7,6,3,shade);box(2,-6,5,1,trim);dot(5,-6,white)}
  }else{
   box(-4,-12,8,4,hair);box(1,-11,5,3,hair);box(5,-10,2,2,hair)
   box(-6,-11,2,2,shine);box(-4,-12,4,1,shine);box(1,-11,2,1,shine);line(-3,-6,1,-10,hair,2)
   if(id==='mecanica'){tile(-6,-11,5,2,'6c95ae');tile(1,-12,4,2,'6c95ae');box(-5,-11,2,1,white);box(2,-12,2,1,white)}
   if(id==='programador'){box(-6,-10,2,4,trim);tile(-6,-7,3,4,dark);box(-5,-6,2,2,trim)}
  }
  ox-=x;oy-=y
 }
 // Cada entrada fornece tornozelo X, elevação e ponta do pé. A perna oposta avança meio ciclo.
 const steps={
 walk:[[7,0,-1],[5,0,0],[3,0,0],[1,0,0],[-1,0,0],[-3,0,0],[-5,0,0],[-7,1,1],[-6,3,1],[-3,4,1],[1,3,0],[5,2,-1]],
 run:[[9,0,0],[5,0,0],[1,0,0],[-3,0,0],[-7,0,0],[-11,2,1],[-13,5,2],[-13,8,2],[-11,10,2],[-8,11,2],[-4,10,2],[0,9,1],[4,8,1],[8,7,0],[11,5,-1],[11,2,-1]],
 low:[[6,0,0],[4,0,0],[2,0,0],[0,0,0],[-2,0,0],[-4,0,0],[-6,0,1],[-7,1,1],[-5,2,1],[-2,3,1],[1,3,0],[4,2,0]]
 }
 function human(id,state,i,u){
  let [coat,dark,light,jeans,trim,t]=styles[id],[s,m,h]=skin[t]
  const n=id==='nico',police=['guarda','dante','elite','pesado','vigia'].includes(id),woman=id==='helena'
  let run=state==='run',low=state==='low',moving=!!steps[state],air=state==='jump'
  let wave=state==='signal',idle=state==='idle',task=state==='use',caught=state==='caught',win=state==='win'
  let bend=low||state==='duck'?1:state==='down'?i/4:state==='land'?[.28,.52,.35,.14,0][i]:0
  let bob=run?round(1.5*cos(u*2-1.4)):moving?round(sin(u*2+.2)):idle||task||wave?+(i>=4&&i<=8):0
  let hip=-15+round(7*bend)+bob, lean=round(7*bend)+(run?4:air?3:id==='otavio'?2:0)
  if(win)hip-=round(2*Math.max(0,sin(u)))
  let shoulder=hip-9+round(3*bend),neck=shoulder-1+round(4*bend)
  function leg(near){
   let sign=near?1:-1,ax=-sign*(woman?2:4),ay=0,tip=0,cycle=steps[state]
   if(moving)[ax,ay,tip]=cycle[(i+(near?0:cycle.length/2))%cycle.length]
   if(air){ax=near?round(8-4*cos(u/2)):round(-7-4*sin(u/2));ay=near?round(2+6*sin(u/2)):round(1+8*sin(u/2));tip=near?0:2}
   if(!moving&&bend)ax+=round(-sign*3*bend)
   let ankle=-3-ay,dx=ax+sign,dy=ankle-hip
   const L=Math.max(1,Math.hypot(dx,dy)),lift=Math.sqrt(Math.max(0,(7.55**2)-L*L*.25))
   let kx=round((ax-sign)/2+dy/L*lift),ky=Math.min(-4,round((hip+ankle)/2-dx/L*lift))
   if(!moving&&!air&&!bend)kx=near?-2:3,ky=-9
   if(bend&&!moving){kx=round(kx*(1-bend)+(near?-2:8)*bend);ky=round(ky*(1-bend)+(near?-4:-7)*bend)}
   const cloth=near?jeans:n?'293c86':dark, boot=n?'975036':woman?'693047':'354261'
   line(-sign,hip,kx,ky,ink,6);line(kx,ky,ax,ankle,ink,5)
   line(-sign,hip,kx,ky,cloth,4);line(kx,ky,ax,ankle,cloth,3)
   if(near){line(0,hip+1,kx+1,ky,police?'6275a1':'6885ca');box(kx-2,ky-1,4,2,dark);dot(kx+1,ky-1,ice)}
   if(tip>0&&ay){line(ax-1,ankle,ax+3,Math.min(-1,ankle+tip+1),ink,3);line(ax-1,ankle,ax+2,ankle+tip,boot)}
   else{box(ax-2,ankle,7,3,ink);box(ax-1,ankle,5,2,boot);box(ax+1,ankle+(tip<0?-1:0),3,1,n?'f7a456':ice);box(ax-1,ankle+1,5,1,n?'b7653e':'465380');if(tip<0)dot(ax+4,ankle,ink)}
  }
  function arm(near){
   let a=near?-1:1,sw=moving?a*cos(u-.1):0
   // Braço próximo não cobre a mochila ao recuar: sem isso ela pisca a cada passo.
   if(n&&near&&moving&&sw<0)sw*=.12
   const base=lean+a*3
   let ex=base+round(sw*(run?7:5)),ey=shoulder+5-round(Math.abs(sw)*2)
   let hx=ex+round(sw*3)+1,hy=ey+4
   if(run||low){ex-=2;hx=ex+5;hy=ey+round(2-4*sw)}
   if(!moving&&bend){ex=base-2;hx=base+1;hy=Math.min(-3,ey+4)}
   if(air){ex=base+a*5;ey=shoulder+round(3*cos(u/2));hx=ex+2;hy=ey-a*4}
   if(wave&&!near||win||caught){ex=base+a*4;ey=shoulder-2;hx=ex+a*(5+round(sin(u*2)*2));hy=ey-5-(win?2:0)}
   if(task){ex=base+2;ey=shoulder+4;hx=lean+(near?7:10);hy=shoulder+(near?round(1+sin(2*u)):3)}
   if(state==='listen'&&near){ex=base-4;ey=shoulder+4;hx=base-2;hy=shoulder-2}
   if(id==='otavio'&&idle&&!near){ex=7;hx=12;hy=shoulder+2;rim(13,-28,12,-3,'ba7448',1);box(8,-3,9,3,lemon);box(9,-4,7,1,steel)}
   if(id==='pesado'&&!near){ex=5;hx=8;hy=-19}
   let sleeve=near?coat:dark,fore=police||n||id==='mecanica'||id==='eletricista'?(near?m:s):sleeve
   line(base,shoulder,ex,ey,ink,6);line(ex,ey,hx,hy,ink,5)
   line(base,shoulder,ex,ey,sleeve,4);line(ex,ey,hx,hy,fore,3)
   if(near){box(base-1,shoulder-1,3,1,light);box(ex-1,ey-1,3,2,n?'fb4956':police?trim:dark)}
   tile(hx-1,hy-1,3,3,near?m:s);if(near)box(hx,hy-1,2,1,h)
  }
  leg(false);leg(true);arm(false)
  if(n||id==='otavio'){
   const bx=lean-(n?11:12)-round(5*bend),by=shoulder-round(4*bend)-(run?1:0)
   tile(bx,by,6,9,n?'dd8122':dark);box(bx,by,5,7,sun);box(bx,by,5,1,lemon);box(bx,by+3,5,1,ink);box(bx+1,by+4,2,1,white)
  }
  line(0,hip-2,lean,shoulder+1,ink,10);line(0,hip-2,lean,shoulder+1,coat,8)
  line(-3,hip-1,lean-3,shoulder,dark,2);line(3,hip-2,lean+3,shoulder+1,light)
  if(woman||id==='lia'){box(-4,hip-1,9,6,woman?dark:coat);box(-4,hip+3,2,2,light);line(lean+1,shoulder,lean+2,shoulder+4,white,2)}
  box(-4,hip-1,9,2,ink);box(2,hip-1,2,1,sun);box(-4,hip-1,2,2,'8a5243')
  if(n){line(lean-2,shoulder,1,hip-4,sun,2);box(0,hip-5,4,4,jeans);dot(2,hip-5,lemon)}
  if(police){box(lean,shoulder+1,4,5,dark);box(lean+1,shoulder+2,2,2,trim);dot(lean+1,shoulder+2,white)}
  if(id==='eletricista'||id==='engenheira')line(lean,shoulder,2,hip-2,lemon,2)
  if(task){tile(lean+7,shoulder-2,5,6,steel);box(lean+8,shoulder-1,4,4,mint);box(lean+9,shoulder+i%3,3,1,white)}
  head(id,lean+(run||bend?2:1)+(idle&&i>8?1:0),neck,idle&&i===7||caught,+(bob>0))
  arm(true)
  if(id==='pesado'){tile(6,-26,10,25,'344163');box(6,-26,2,24,'7686a2');tile(8,-23,7,4,shade);box(9,-22,6,1,trim);for(let j=0;j<3;j++)line(9,-12+j*3,13,-15+j*3,trim)}
 }
 for(const id of Object.keys(styles)){
  const states={idle:12,walk:12}
  if(id==='nico')Object.assign(states,{run:16,low:12,duck:1,down:5,jump:12,land:5,use:12,caught:12,win:12})
  else if(['guarda','elite','dante'].includes(id))Object.assign(states,{run:16,listen:12})
  else if(id!=='pesado')states.signal=12
  for(let [state,n] of Object.entries(states))clip(id+'_'+state,n,(i,u)=>human(id,state,i,u))
 }
 // Pastor com arnês de patrulha. Os pares diagonais compartilham o apoio.
 for(let name of ['dog','sniff'])clip(name,12,(i,u)=>{
  let trot=name==='dog',dy=trot?round(sin(2*u)):0
  let brown='ae5836',tan='f49b4b',cream='ffd883',back='392740'
  for(let far of [true,false]){
   for(let f of [-1,1]){
    let p=(i+((f===1)===far?6:0))%12
    let ankle=f*8+(trot?[6,4,2,0,-2,-4,-6,-6,-4,-1,2,5][p]:far?2:-1)
    let y=-2-(trot?[0,0,0,0,0,0,0,2,4,4,3,2][p]:0)
    let knee=round((ankle+f*8)/2)-f*2
    let col=far?'78402e':brown
    rim(f*8,-9+dy,knee,-5+dy,col,3);rim(knee,-5+dy,ankle,y,col,2)
    box(ankle-1,y,4,2,far?brown:tan);dot(ankle+2,y,cream)
   }
   if(far){
    let ty=-10+dy
    rim(-9,ty,-15,ty-3,back,3);rim(-15,ty-3,-20,ty-4+round(3*sin(u)),brown,2)
    line(-20,ty-4+round(3*sin(u)),-23,ty-2+round(3*sin(u)),tan,2)
    oval(0,ty,12,4,brown);oval(0,ty-2,11,3,back);box(-7,ty-5,13,2,'65516a')
   }
  }
  let by=(trot?-15+dy:-10+round(sin(2*u)))
  line(8,-10,12,by,brown,6);line(10,-10,13,by,tan,3)
  box(-4,-15+dy,10,8,shade);box(-3,-14+dy,8,5,steel);box(-2,-13+dy,5,2,sun)
  box(-5,-14+dy,2,8,back);box(5,-14+dy,2,9,back)
  line(8,by,12,by+4,hot,2);dot(11,by+4,white)
  oval(14,by-1,5,4,tan);box(16,by,6,3,brown);box(17,by+2,4,1,cream);box(20,by,3,2,ink)
  for(let x of [10,14]){line(x,by-7,x+1,by-4,back,2);line(x+1,by-5,x+3,by-3,back,2);dot(x+1,by-4,brown)}
  line(11,by-4,13,by,back,2);box(16,by-2,2,2,ink);dot(16,by-2,white)
 })
 // Lente com suporte fixo em (0,-2). Quinze ângulos acompanham a varredura.
 for(const off of [false,true])clip(off?'cameraOff':'camera',15,i=>{
  let k=(i-7)/7,dx=round(7*k),dy=round(9-2*k*k)
  tile(-7,-17,15,3,steel);box(-6,-17,13,1,ice);tile(-2,-14,5,4,steel)
  let cx=-dx,cy=-dy-1
  rim(cx,cy,0,-5,steel,9);line(cx-2,cy-2,-2,-4,ice,3)
  box(cx-3,cy-3,4,2,white);box(cx-4,cy,3,1,shade)
  tile(-4,-6,9,6,shade);box(-3,-6,7,1,steel)
  let a=off?mint:hot
  oval(0,-3,2,2,off?'167e9a':'a81b40');box(-1,-4,3,3,a);dot(-1,-4,white);box(-1,-1,3,1,a)
 })
 for(let id of ['drone','irisDrone','off','pip','mk','sensor','iris'])clip(id,12,(i,u)=>{
  let a=id==='irisDrone'?violet:id==='off'?ice:hot,b=round(sin(u)*3)
  if(id==='iris'){
   for(let j=0;j<16;j++){
    let t=u+j*tau/16
    line(round(14*cos(t)),round(13*sin(t))-15,round(15*cos(t)),round(14*sin(t))-15,j%3?mint:white)
   }
   oval(0,-15,12,9,'073864');let h=i===7?1:i===8?3:6
   for(let x=-12;x<=12;x++){let v=round(h*cos(x*Math.PI/24));box(x,-15-v,1,1+v*2,'129db9');dot(x,-15+v,mint);dot(x,-15-v,white)}
   oval(b,-15,4,Math.min(h,5),mint);oval(b,-15,3,Math.min(h,4),ink);dot(b-1,-16,white)
   return
  }
  if(id==='sensor'){
   tile(-14,-4,28,3,steel);box(-12,-5,24,2,ice)
   tile(-6,-11,12,6,'504585')
   for(let x of [-11,8]){tile(x,-16,4,10,'695aa1');box(x,-15,1,9,ice)}
   tile(-11,-22,22,12,'7b71ac');box(-10,-22,20,2,ice);tile(-9,-19,18,7,shade)
   box(-8,-16,16,1,'aa284d');box(b*2-1,-18,3,5,hot);dot(b*2,-17,white);box(-3,-9,6,1,violet)
   return
  }
  if(id==='pip'||id==='mk'){
   let small=id==='pip',chrome=small?sun:id==='mk'?'839ab9':'7969b1'
   let w=small?10:16,y=small?-15:-22
   tile(-w,-9,2*w,6,steel)
   for(let x=-w+3;x<=w-3;x+=6){
    oval(x,-4,3,3,ink);oval(x,-4,2,2,steel);dot(x+round(sin(u)*2),-4+round(cos(u)*2),ice)
   }
   if(small){line(-6,y,-6,y-4,ice,1);box(-7,y-6,3,3,i%4?lemon:sun)}
   else{tile(-11,y-5,18,7,steel);box(-8,y-6,12,2,ice);box(-6+b,y-4,4,2,hot)}
   tile(-w+1,y,2*w-1,-y-7,chrome);box(-w+2,y,2*w-3,1,small?lemon:white)
   tile(-w+6,y+2,2*w-7,small?5:8,shade)
   if(small){for(let x of [0,6]){line(x-1,y+5,x,y+(i===4?5:4),mint);dot(x+1,y+5,mint)}}
   else{box(-8,y+5,19,2,'78213b');box(b,y+5,5,2,hot);dot(b+1,y+5,white)
    for(let j=-10;j<=9;j+=5)line(j,-8,j+2,-11,ink,2)
    for(let x of [-w,w-3])tile(x,y+3,4,9,steel)
   }
   return
  }
  let active=id!=='off', r=id==='irisDrone'
  for(let f of [-1,1]){
   let x=f*13
   line(f*4,-8,x,-11,steel,3);box(x-2,-14,5,6,r?'8763c4':ice);box(x-1,-10,3,2,a)
   box(x-1,-16,3,2,shade)
   let wing=active?[8,5,2,6][i%4]:7
   box(x-wing,-16,wing*2+1,1,white);dot(x-wing,-15,mint);dot(x+wing,-15,mint)
   line(f*4,-6,f*8,-2,steel,2);box(f*8-2,-2,5,1,ice)
  }
  tile(-9,-12,19,7,r?'63408a':steel);box(-8,-12,17,2,r?violet:ice);box(-6,-13,13,1,white)
  tile(-6,-9,13,7,shade);box(-4,-8,9,5,r?'3e2073':'591638')
  box(-2,-8,5,5,a);box(-1,-7,2,2,white);box(-2,-2,5,1,i%3?a:white)
 })
 for(const name of ['fish','tang','ray','jelly','octo'])clip(name,12,(i,u)=>{
  const blue='126589',teal='189ca5',glow='89ffff'
  if(name==='jelly'||name==='octo'){
   let y=-16+round(2*sin(u)),med=name==='jelly'
   for(let k=-3;k<=3;k++){
    let x=k*2
    for(let t=0;t<13;t++){
     let d=med?sin(u+t*.44+k):Math.sign(k)*3*sin(t*.37+u+k)
     dot(round(x+(med?d*2:d)+k*t*.12),y+t+1,k%2?glow:teal)
    }
   }
   oval(0,y-2,med?8+round(sin(u)):6,med?5:8,teal)
   oval(0,y-3,4,3,'53cabe');box(-3,y-6,4,1,white)
   if(med){for(let k=-5;k<=5;k+=3)line(k,y-4,k+1,y+1,glow);line(-6,y,6,y,glow)}
   else{line(-4,y-5,-2,y-8,glow);dot(3,y-6,glow)}
   if(!med)for(let x of [-3,3])box(x,y-2,2,2,ink)
   return
  }
  if(name==='ray'){
   for(let x=-21;x<0;x++)dot(x,-12+round(sin(u+x*.28)*2),blue)
   oval(3,-12,11,4,blue)
   for(let f of [-1,1])for(let k=0;k<=11;k++){
    let w=round(10*(1-k/12)**1.25),y=-12+f*round(k*(.68+.24*sin(u+f*.72)))
    let x=2-round(k*.82)
    box(x-w,y,2*w+1,2,f===1?'1b8fac':'12608b')
    dot(x+w,y,'86e6f3')
   }
   line(2,-13,14,-14,teal,2);line(8,-10,14,-9,teal);dot(10,-13,white)
   return
  }
  let c=name==='fish'?'ff983f':'48eaff',d=name==='fish'?'df443a':'257cca'
  let w=round(2+2*cos(u))
  for(let x=0;x<=w;x++)box(-6-x,-5-x,1,x*2+1,d)
  oval(0,-5,6,3,c);box(-3,-8,2,7,white);box(2,-7,1,5,lemon)
  box(4,-6,2,2,ink);dot(5,-6,white);box(-1,-4,3,1,d)
 })
 const out=document.createElement('canvas')
 out.width=canvas.width;out.height=Math.ceil(row/2)*H
 out.getContext('2d').drawImage(canvas,0,0)
 return [out.toDataURL(),{w:W,h:H,ox:28,oy:47,clips}]
}
const document={createElement:()=>require('@napi-rs/canvas').createCanvas(1,1)}
const [data,info]=buildAtlas(),fs=require('fs')
fs.writeFileSync('assets/personagens/elenco.png',Buffer.from(data.split(',')[1],'base64'))
fs.writeFileSync('src/personagens/atlas.js','// Gerado por tools/animar.js\nconst atlas31='+JSON.stringify(info)+'\n')
console.log(Object.keys(info.clips).length,Object.values(info.clips).reduce((s,v)=>s+v[2],0))
