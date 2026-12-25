import {colors,bosses,missions} from './data.js'
const art={}
export async function preload(){
 await Promise.all(['s','e','b','earth','menu','map','guns','pilots','gear'].map(async id=>{
  const img=art[id]=new Image()
  img.src='art/'+id+'.webp'
  await img.decode()
 }))
}
export function render(c,m){
 const t=m.time,b=m.boss
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function bar(x,y,w,n,col){rect(x,y,w,6,'#243755');rect(x,y,w*Math.max(0,n),6,col)}
 function label(s,x,y){c.fillStyle='white';c.font='italic bold 13px sans-serif';c.fillText(s,x,y)}
 function ship(type,i,x,y,w){
  const big=type==='b',cols=big?2:3,a=big?360:160,h=big?166:160
  c.drawImage(art[type],i%cols*a,Math.floor(i/cols)*h,a,h,x-w/2,y-w*h/a/2,w,w*h/a)
 }
 rect(0,0,420,750,'#03091c')
 c.save();c.filter='hue-rotate('+m.z*39+'deg)'
 c.drawImage(art.earth,0,565,420,87);c.restore()
 for(let i=0;i<125;i++)rect(i*157%420,(i*73+t*(18+i%4*20))%650,1,1+i%3,'#94dfff99')
 if(b){
  ship('b',m.z,b.x,b.y,b.size)
  b.wings.forEach((v,i)=>{
   const x=b.x+(i-.5)*b.size*.5
   if(v>0)bar(x-20,b.y+28,40,v/(b.max*.13),'orange')
   else{rect(x-15,b.y-8,30,30,'#080e1cdf');rect(x-5,b.y,10,8+Math.sin(t*23)*5,'orange')}
  })
 }
 for(const e of m.enemies)ship('e',e.id,e.x,e.y,e.id===4?62:48)
 if(m.inv<=0||Math.sin(t*28)>0)ship('s',m.p.ship,m.x,m.y,61)
 if(m.shield>0){c.strokeStyle='#42eeff99';c.beginPath();c.arc(m.x,m.y,33,0,7);c.stroke()}
 c.save();c.globalCompositeOperation='lighter'
 for(const r of [...m.shots,...m.red]){
  const color=colors[r.g]||'#ff234f'
  c.shadowColor=color;c.shadowBlur=10
  rect(r.x-3,r.y,6,r.g==null?10:r.g===1?40:16,color)
  rect(r.x-1,r.y,2,8,'#fff')
 }
 c.restore()
 for(const f of m.fx)rect(f.x,f.y,f.t*9,3,f.color)
 rect(0,0,420,56,'#020920de')
 label('FASE '+m.n+'   '+(b?(m.mode===2?'ELITE • ':'')+bosses[m.z]:missions[m.mode]+'  '+Math.ceil(m.duration-t)+'s'+(m.mode===3?'  • Base '+m.base+'%':'')),12,26)
 bar(12,39,330,b?b.hp/b.max:t/m.duration,b?'#ff3649':'cyan')
 rect(0,650,420,100,'#061021')
 label('CASCO '+Math.ceil(m.hp),12,665);label('ESCUDO '+m.shield,218,665)
 bar(12,671,190,m.hp/m.max,'#72ff69');bar(218,671,190,m.shield/100,'cyan')
}
