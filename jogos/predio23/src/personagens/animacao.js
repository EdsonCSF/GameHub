let walkDistance=0
const sheets=[]
// Pontos de joelho e calcanhar para contato, apoio, passagem e impulso.
const gait=[[8,10,13,19],[6,10,7,19],[2,10,0,19],[-2,10,-7,19],[-5,9,-13,18],[-2,9,-12,13],[5,8,-5,13],[9,8,6,16]]
function walkSheet(guard){
 const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
 sheet.width=8*80;sheet.height=100
 ctx.imageSmoothingEnabled=false
 function leg(index,near){
  let [kx,ky,hx,hy]=gait[index],hip=near?1:-2
  ctx.lineJoin='round'
  for(const [color,w] of [['#070b21',10],[near?guard?'#454c76':'#345699':guard?'#222743':'#213568',7],[near?'#647ab1':'#303d69',2]]){
   ctx.strokeStyle=color;ctx.lineWidth=w
   ctx.beginPath();ctx.moveTo(hip,-20);ctx.lineTo(kx,ky-22);ctx.lineTo(hx,hy-23);ctx.stroke()
  }
  ctx.fillStyle='#090b1c';ctx.fillRect(hx-5,hy-25,14,6)
  ctx.fillStyle=guard?'#323a58':'#8c5333';ctx.fillRect(hx-4,hy-24,10,3)
 }
 const a=sprites[guard?4:3],crop=guard?64:62
 for(let i=0;i<8;i++){
  ctx.save();ctx.translate(40+80*i,100);ctx.scale(1.5,1.5)
  leg((i+4)%8,false);leg(i,true)
  ctx.restore()
  ctx.drawImage(a,0,0,a.width,crop,80*i+40-a.width/2,3+[2,1,0,1][i%4],a.width,crop)
 }
 return sheet
}
function char(id,X,Y,f,agent,distance){
 g.save();g.translate(X,Y);g.scale(f,1);g.imageSmoothingEnabled=false
 if(id!==4&&log.color)g.filter="hue-rotate("+[0,160,35,270][log.color]+"deg)";let guard=id===4,moving=guard?time>=frozen&&!(agent.listen>time&&Math.abs(agent.target-agent.x)<1):id<3&&(!j||distance!=null)
 if(moving){
  let sheet=sheets[+guard]??=walkSheet(guard)
  let frame=Math.floor((distance??(guard?agent.walk||0:walkDistance))/7)%8
  g.drawImage(sheet,80*frame,0,80,100,-25,-62,50,62)
 }else{
  let a=sprites[id],h=id===5?39:guard?60:58
  g.drawImage(a,-h*a.width/a.height/2,-h,h*a.width/a.height,h)
 }
 g.restore()
}
