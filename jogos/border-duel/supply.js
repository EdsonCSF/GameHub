const atlas=[[0,111,216,211],[217,112,195,211],[416,87,207,245],[3,399,210,115],[214,397,199,117],[413,397,211,117]]
// The guide and conveyor share one probability table, in tenths of a percent.
const supply=(()=>{
 const rows=[
 ['Reparo',13,0,'Recupera PV do casco'],['Turbo',11,0,'Acelera o canhão por 4 s'],['Mísseis',10,0,'Lança 3 mísseis guiados'],['Recarga',9,0,'Libera skills, exceto Reparo'],
 ['Ricochete',6,1,'Disco a cada 4 salvas'],['Incêndio',6,1,'Queima o alvo após o acerto'],['Corrosão',6,1,'Ácido enfraquece a blindagem'],['Descarga',5,1,'Dissipa um tiro a cada 5 acertos'],
 ['Perfuração',5,1,'Atravessa caixas e blindagem'],['Fragmentos',5,1,'Dois tiros extras a cada 5 salvas'],
 ['Véu',5,2,'Escudo extra leve'],['Baluarte',3,3,'Escudo extra forte'],['Fortaleza',1,4,'Escudo extra máximo'],
 ['Onda',3,2,'Dissipa tiros e cancela o laser'],['Estase',2,3,'Congela tiros e freia o rival por 3 s'],['Potência',2,3,'+25% de dano por 8 s'],
 ['Bombardeio',1,4,'Lança 7 mísseis guiados'],['Supremacia',1,4,'Turbo e +25% de dano por 10 s'],
 ['Moedas',5,1,'Solta créditos na esteira'],['Cofre',1,4,'Uma chuva de créditos']]
 const names=['Comum','Incomum','Rara','Épica','Lendária'],colors=['#dfe7f2','#64ec98','#58beff','#d29aff','#ffbf42']
 const palette=['#55f4ff','#c485ff','#ffc049','#5affa1','#ff5369','#afdcff','#f064ff','#ffe14d','#4d7bff','#ff8a5c','#59ffd6','#ffffff']
 let page=0,powerEnd=0,layer=null
 function weights(n=stage){
  const step=Math.max(0,Math.min(10,Math.floor((n-1)/6)))
  return rows.map((r,i)=>r[1]*10+step*([-2,-2,-2,-2,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0][i]))
 }
 const coins=t=>atos.coins(event===0&&t===18?4+Math.min(8,Math.floor(zone*.8)):t===18?8+Math.min(20,zone*2):35+Math.min(90,zone*8))
 function roll(random=Math.random()){
  if(route.coinCrate())return random<.05?19:18
  let bucket=Math.floor(random*1000),w=weights()
  for(let i=0;i<w.length;i++)if((bucket-=w[i])<0)return i
  return 0
 }
 function reset(){layer=null;powerEnd=0}
 function open(t,u){
  if(t>=10&&t<=12){
   let k=t-10,h=Math.round(defense.modules[k+1][1]*vitality())
   if(!layer||layer.left<=h){layer=defense.unit(h,0);layer.type=k}
   else layer.left=Math.min(layer.cap,layer.left+h)
   msg='ESCUDO '+rows[layer.type+10][0].toUpperCase()+' • '+Math.ceil(layer.left)+' PV'
   impact(1,x,610,100)
  }
  if(t===13){
   for(let p of shots)if(p.w>0&&!p.dead){p.dead=true;burst(p.x,p.y,ice,5)}
   laser=0;hazard.wave();impact(3,x,530,330)
  }
  if(t===14)iceTime=Math.max(iceTime,time+3)
  if(t===15||t===17)powerEnd=Math.max(powerEnd,time+(t===17?10:8))
  if(t===16)for(let i=-3;i<=3;i++)shot(Math.max(10,Math.min(440,u+i*14)),380,0,-600,eq[0]===12?12:9,gold,true)
  if(t===17)bonus=Math.max(bonus,time+10)
  if(t>=4&&t<=9)msg=rows[t][0].toUpperCase()+' • '+(effectDuration+atos.extend())+' s'
  if(t>=13)msg=rows[t][0].toUpperCase()
  mt=1.45
 }
 function shellIcon(k,u,v,z){
  if(k<0){
   g.save();g.translate(u,v);g.scale(z/70,z/70)
   g.strokeStyle='#95ffe2';g.lineWidth=7;g.lineJoin=g.lineCap='round'
   g.beginPath();g.moveTo(-19,0);g.lineTo(-5,14);g.lineTo(21,-15);g.stroke();g.restore();return
  }
  spriteAt(k%3,u,v,z,z,k%6>=3,k>=6)
 }
 function spriteAt(i,u,v,w,h,more=false,late=false){
  let [a,b,c,d]=more?[[2,29,207,195],[210,28,204,198],[415,28,211,201],[3,254,202,116],[207,254,207,116],[416,254,210,116]][i]:atlas[i]
  g.drawImage(late?more?guardArt2:shieldArt2:more?guardArt:shieldArt,a,b,c,d,u-w/2,v-h/2,w,h)
 }
 function arc(k,s){
  g.save()
  g.globalAlpha=s.flash>time?1:.84+.05*Math.sin(clock*4)
  if(s.flash>time)g.filter='brightness(155%)'
  spriteAt(k%3+3,0,-53,107+k%3*4,40+k%3*2,k%6>=3,k>=6)
  g.restore()
 }
 function symbol(t,u,v,z){
  if(t<4)tile(kit,t,u,v,z)
  else if(t<10)tile(badges,modsFX[t-3],u,v,z)
  else if(t<13)shellIcon(t-10,u,v,z)
  else if(t<18)tile(badges,[3,5,13,4,12][t-13],u,v,z)
  else if(t===18){loot.coin(u-z*.17,v+z*.1,z*.5);loot.coin(u+z*.17,v+z*.1,z*.5);loot.coin(u,v-z*.13,z*.54)}
  else loot.chest(u,v+z*.06,z*.86)
 }
 function crate(u,t,n){
  const rank=rows[t][2],c=colors[rank]
  g.save();g.translate(u,390)
  rect(-27,-27,54,54,'#0a1625',8)
  rect(-25,-25,50,50,c+'32',6)
  symbol(t,0,0,48)
  for(let j=0;j<4;j++){g.rotate(Math.PI/2);poly(c,-26,-14,-26,-21,-21,-26,-12,-26,-12,-23,-20,-23,-23,-20,-23,-14)}
  for(let i=0;i<=rank;i++)rect((i-rank/2)*6-2,-28,4,4,c,1)
  if(n===1)rect(-13,26,26,3,gold,1)
  if(rank>=3)for(let i=0;i<4;i++){let a=time*2+i*1.57;rect(Math.cos(a)*29,Math.sin(a)*29,3,3,c,1)}
  g.restore()
 }
 function info(){
  const w=weights()
  rect(14,30,422,715,'#0e1c30f7',20)
  label('CAIXAS   /   FASE '+stage,225,75,23,gold)
  label('Chance por aparição  •  '+(page+1)+' / 4',225,109,16)
  for(let i=0;i<6;i++){
   let t=page*6+i;if(t>=rows.length)break
   let [name,,rar,desc]=rows[t],y=134+i*77,c=colors[rar]
   rect(27,y,396,70,'#192f49',10);rect(27,y+8,4,54,c,2)
   symbol(t,68,y+35,55)
   fitName(name,159,y+21,121,16,white);label(names[rar],283,y+21,14,c)
   label(String(w[t]/10).replace('.',',')+'%',379,y+21,16,c)
   fitName(desc,247,y+48,298,14,white)
  }
  label('Caixas raras ou melhores ganham chance',225,614,14,ice)
  label('a cada 6 fases, até a fase 61.',225,633,14,ice)
  for(let j of [-1,1])button(j<0?'‹':'›',j<0?36:332,660,82,54,()=>page=(page+4+j)%4,ice,24)
  button('GUIA',129,660,192,54,()=>state='guide')
 }
 function hud(){
  if(layer?.left){
   rect(12,84,132,23,ink,5)
   label(rows[10+layer.type][0]+' +'+Math.ceil(layer.left)+' PV',78,96,13,palette[layer.type])
  }
  // Both boosts share one line, right below the belt.
  const boosts=[[powerEnd,'+25% DANO'],[bonus,'TURBO']].filter(([t])=>t>time).map(([t,n])=>n+' • '+Math.ceil(t-time)+' s')
  if(boosts.length)label(boosts.join('     '),225,441-topShift,15,gold,4)
 }
 return {coins,symbol,tint:t=>colors[rows[t][2]],weights,roll,reset,open,arc,shellIcon,crate,info,hud,palette,layer:()=>layer,
  guide:()=>{page=0;state='supply'},power:()=>time<powerEnd?1.25:1}
})()
