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
