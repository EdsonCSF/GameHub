function ambient(a,X,Y){
 let t=time*4
 if(a===9||a===13)rect(X+8,Y+(time*48)%121,222,2,"#80ffff55")
 if(a===11)for(let i=1;i<16;i++)rect(X+20+(i*73)%195,Y+116-(time*53+i*47)%110,2,3,"#ffd768")
 if(a===14||a===15){g.save();g.globalAlpha=.14+.11*Math.sin(t);g.fillStyle=a===14?cyan:"#ff124a";g.beginPath();g.arc(X+120,Y+64,31+Math.sin(t)*6,0,7);g.fill();g.restore()}
 if(a===8){
  g.save();g.translate(X+165,Y+88);g.scale(1,1.05);g.beginPath();g.arc(0,0,23,0,7);g.clip();g.rotate(t)
  g.drawImage(imgs[9],306,62,102,102,-23.5,-23.5,47,47);g.restore()
 }
 for(let i=0;i<7;i++){
 let f=(t*.35+i/7)%1
 if(a==5||a==8){g.fillStyle='rgba(225,245,255,'+(.12*(1-f))+')';g.beginPath();g.arc(X+36+8*Math.sin(i+t),Y+110-60*f,3+10*f,0,7);g.fill()}
 if(a==3||a==2||a==1)rect(X+42+i*18,Y+38+(i%3)*15,4,2,Math.sin(i+t)>0?'#30ffff':'#153c4a')
 if(a==4)rect(X+155+i*3,Y+80-34*f,2,3,cyan)
 }
 if(a==7)rect(X+22+(time*32)%146,Y+26,8,2,gold)
}
function rain(t){g.strokeStyle='#8bcbff70';g.lineWidth=.8;g.beginPath();for(let i=0;i<170;i++){let y=(t*(.26+i%5*.04)+i*97)%530,x=(i*67-y*.2+960)%960;g.moveTo(x,y);g.lineTo(x-3,y+13)}g.stroke()}

// Máscaras em coordenadas locais da arte já recortada para 240 × 126.
// Cada vidro termina antes do caixilho, das grades e dos monitores.
const panes31={
 29:[[17,21,34,50],[58,21,33,50],[98,21,56,55],[161,21,32,50],[199,21,26,49]],
  11:[[44,61,56,32],[120,61,58,32]],
 14:[[36,37,24,54],[88,37,24,54],[140,37,24,54],[191,37,24,54]],
 40:[[180,53,37,27]],
 38:[[19,36,21,49],[200,36,21,49]]
}
function water31(n,X,Y,t,ctx=g){ 
 return paintWater31(n,X,Y,t,ctx)
}
function paintWater31(n,X,Y,t,g){
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const panes=panes31[n]
 if(!panes)return
 if(quiet)t=1
 panes.forEach(([x,y,w,h],index)=>{
  g.save();g.translate(X+x,Y+y);g.beginPath();g.rect(0,0,w,h);g.clip()
  // Redesenha o miolo transparente atrás dos animais que faziam parte do fundo.
  const ray=n===29&&index===2,lab=n===37&&index<2
  if(ray||lab){
   const center=ray?25:h/2
   const water=g.createLinearGradient(0,0,0,h)
   water.addColorStop(0,ray?'#20c9dd00':'#00877d00')
   water.addColorStop(.09,ray?'#0eb6ce':'#005956')
   water.addColorStop(.81,ray?'#046682':'#005652')
   water.addColorStop(1,ray?'#145b7400':'#009d8d00')
   rect(0,0,w,h,water)
   const light=g.createRadialGradient(w*.5,2,0,w*.5,2,h*.92)
   light.addColorStop(0,'#69ffff72');light.addColorStop(1,'#10e5ee00')
   rect(0,0,w,h,light)
   for(let i=0;i<8;i++){
    g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8+3,0);g.lineTo(i*w/8-11+3*Math.sin(i+t),h*.79)
    g.fillStyle='#abffff0e';g.fill()
   }
   if(ray){
    const a=t*.62
    if(!peixe51(g,0,t*4.5,w/2+3.5*Math.sin(a),center+3*Math.cos(a*2),50,Math.cos(a)<0?-1:1))sprite31('ray',w/2+7*Math.sin(a),center+12+3*Math.cos(a*2),t*6,Math.cos(a)<0?-1:1,1.03,g)
   }else{
    g.globalCompositeOperation='screen'
    sprite31(index?'octo':'jelly',w/2,h/2+15+3*Math.sin(t*1.7+index),t*6,1,1.58,g)
   }
  }
  if(n===29)g.globalAlpha*=.72
  if(n===29)for(let k=0;k<(ray?1:2);k++){
   const a=t*(.8+k*.21)+index*1.82+k*2.8
   const cy=ray?46:14+k*15+4*Math.sin(a*1.6)
   if(!peixe51(g,1,t*8+index+k,w*.5+(w*.5-6)*Math.sin(a),cy,30+(index+k)%3*5,Math.cos(a)<0?-1:1))sprite31((index+k)%3?'tang':'fish',w*.5+(w*.5-6)*Math.sin(a),cy+4,t*9+index+k,Math.cos(a)<0?-1:1,.6,g)
  }
  for(let k=0;k<(n===29?7:10);k++){
   const f=(k*.618+index*.29+t*(.18+.023*(k%4)))%1
   const bx=w*(k%2?.79:.21)+1.6*Math.sin(index+f*7+k)+.7*(k%5-2),by=h-(h-1)*f
   g.save();g.globalAlpha*=Math.min(1,f*8,(1-f)*9)*.78
   const r=.55+(k%3)*.32
   g.strokeStyle=n===38?'#ffea9b':'#a7faff';g.lineWidth=.46
   g.beginPath();g.arc(bx,by,r,0,Math.PI*2);g.stroke()
   rect(bx-r*.6,by-r*.6,.64,.64,'#efffff');g.restore()
  }
  g.restore()
 })
}
