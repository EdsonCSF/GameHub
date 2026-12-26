import {rites} from './nova.js?v=29'
import {line,circle} from './effects.js?v=29'
import {pilots,colors} from './data.js?v=29'

export function novaRender(c,m,art){
 const t=m.time,s=m.cast
 c.save()
 c.globalCompositeOperation='lighter'
 function sprite(x,y,size,type,frame,angle=0){
   c.save();c.translate(x,y);c.rotate(angle)
   const i=frame%4, dy=type===1?[.06,-.035,-.12,-.19][i]:0
   c.drawImage(art.nova,192*i+1,type*192+1,190,190,-size/2,size*(dy-.5),size,size)
   c.restore()
 }
 for(const o of m.orbs){
   const warn=o.age<.93
   if(warn) {
     c.setLineDash([7,7]);line(c,o.x,o.y,o.target,Math.max(o.y+100,o.ty),'#ff835ba8',2);c.setLineDash([])
   }
   sprite(o.x,o.y,warn?22+o.age*49:66,o.type,Math.floor(o.age*11),-Math.atan2(o.vx||0,o.vy||1))
   circle(c,o.x,o.y,26,'#ff665b')
 }
 if(m.ignite>t)sprite(m.x,m.y+22,66,1,Math.floor(t*12))
 if(m.guardUntil>t){
   c.lineWidth=3
   for(let i=0;i<6;i++){
     c.beginPath();c.arc(m.x,m.y,46,t*6+i*1.047,t*6+i*1.047+.78);c.strokeStyle='#88ffff';c.stroke()
   }
   c.lineWidth=1
 }
 for(const e of m.events){
   const age=t-e.born
   if((e.type==='nova'||e.type==='wing'||e.type==='kill')&&age<.6)
     sprite(e.x,e.y,(e.type==='kill'?78:112)+age*67,3,Math.floor(age*6.65))
 }
 if(s){
   const k=s.age,g=s.g,col=colors[g],row=rites[g][1]
   const target=m.boss||m.enemies.filter(o=>o.y>60).sort((a,b)=>g===1?b.hp-a.hp:0)[0]
   const x=target?.x??m.x,y=target?.y??130
   if(k<.62){
     for(let i=0;i<16;i++){
       let a=i*2.4+k*4,r=(.62-k)*(105+i*7)
       line(c,m.x+r*Math.cos(a),m.y+r*Math.sin(a),m.x+(r+14)*Math.cos(a),m.y+(r+14)*Math.sin(a),col,2)
     }
     sprite(m.x,m.y-30,52+k*112,row,Math.floor(k*15),Math.PI)
   }
   if(k>.37&&k<1.35){
     const f=Math.min(1,(k-.37)*4),u=m.x+(x-m.x)*f,v=m.y+(y-m.y)*f
     c.globalAlpha=Math.min(1,(1.35-k)*2)
     if([1,2,5,10].includes(g)){
       const a=g===10?x:m.x,b=g===10?88:m.y
       line(c,a,b,u,v,col+'77',24);line(c,a,b,u,v,'#fffada',4)
     }
     const n=[2,1,3,1,4,2,6,6,1,1,1,4][g]
     for(let j=0;j<n;j++){
       const a=k*(g===11?12:5)+j*6.283/n,r=n===1?0:26+22*Math.sin(f*Math.PI)
       sprite(u+r*Math.cos(a),v+r*Math.sin(a),n===1?117:52,row,Math.floor(k*12+j),Math.PI)
     }
   }
 }
 c.restore()
}
export function callout(c,m,art){
 const s=m.cast,t=m.time
 if(!s&&!(m.counter>t||m.intercept>t||m.orbs.some(o=>o.age<.93)))return
 c.save()
 const face=s&&s.age<.6
 const y=face?335:151
 const w=face?320:220
 const x=(420-w)/2
 const color=face?'#92f7ff':s?'#ffc951':m.counter>t||m.intercept>t?'#62ffff':'#ffaf72'
 c.fillStyle='#040e25e6';c.fillRect(x,y,w,face?78:26)
 line(c,x,y,x+w,y,color)
 if(face){
   const i=m.p.pilot
   c.drawImage(art.faces,i%4*105,Math.floor(i/4)*105,105,105,x+3,y+3,72,72)
   c.fillStyle=color;c.font='bold 13px Arial';c.fillText(pilots[i].toUpperCase()+'  /  ESPECIAL',x+88,y+26)
   c.fillStyle='#fff';c.font='italic bold 23px Arial';c.fillText(rites[s.g][0].toUpperCase(),x+88,y+56,223)
 }else{
   c.textAlign='center';c.fillStyle=color;c.font='bold 14px Arial'
   c.fillText(s?'DANO ESPECIAL  '+Math.round(s.total):m.counter>t?'DEFESA PERFEITA':m.intercept>t?'ORBE INTERCEPTADO':'ORBE • ATIRE OU REBATA',210,y+18,216)
 }
 c.restore()
}
