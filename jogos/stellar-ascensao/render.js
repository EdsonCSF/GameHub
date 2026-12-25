import {circle,line,hazards,projectiles,finale} from './effects.js'
import {colors,bosses,missions} from './data.js'
const art={}
export async function preload(){
 await Promise.all(['s','e','b','sectors','parts','menu','map','guns','pilots','gear'].map(async id=>{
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
 c.drawImage(art.sectors,396*(m.z%2)+5,396*Math.floor(m.z/2)+5,386,386,0,0,420,654)
 rect(0,0,420,654,'#00081b63')
 c.save()
 if(m.outro){
  const o=m.end==='loss'?m:b
  if(o){
   c.translate(o.x,o.y);const k=1+.22*Math.min(1,m.outro*2)
   c.scale(k,k);c.translate(-o.x,-o.y)
  }
 }
 for(let i=0;i<125;i++)rect(i*157%420,(i*73+t*(18+i%4*20))%650,1,1+i%3,'#94dfff99')
 if(b){
  if(!(m.end==='win'&&m.outro>.92))ship('b',m.z,b.x,b.y,b.size)
  b.wings.forEach((v,i)=>{
   const x=b.x+(i-.5)*b.size*.5
   if(v>0)bar(x-20,b.y+28,40,v/(b.max*.13),'orange')
   else{rect(x-15,b.y-8,30,30,'#080e1cdf');rect(x-5,b.y,10,8+Math.sin(t*23)*5,'orange')}
  })
 }
 hazards(c,m)
 for(const e of m.enemies){
  if(e.link)line(c,e.x,e.y,e.link.x,e.link.y,e.id===5?'#77ff82':'cyan')
  c.globalAlpha=e.cloaked?.28:1
  ship('e',e.id,e.x,e.y,e.id===4?62:48)
  c.globalAlpha=1
  if(e.guard>t||e.slow>t)circle(c,e.x,e.y,26,'cyan')
 }
 if(!(m.end==='loss'&&m.outro>.6)){
  const col=['cyan','#ff9839','#a684ff','gold'][m.p.motor]
  for(let i of [-1,1])line(c,m.x+i*7,m.y+15,m.x+i*7,m.y+32+Math.sin(t*34)*5,col,3)
  if(m.inv<=0||Math.sin(t*28)>0)ship('s',m.p.ship,m.x,m.y,61)
  if(m.shield>0)circle(c,m.x,m.y,33,['#42eeff99','#00ccff','#ffb648','#db8eff'][m.p.shield])
  c.drawImage(art.parts,144*m.p.drone,368,144,92,m.x+(m.x>350?-62:33),m.y+Math.sin(t*4)*8,31,20)
 }
 projectiles(c,m)
 for(const f of m.fx)rect(f.x,f.y,f.t*9,3,f.color)
 finale(c,m);c.restore()
 rect(0,0,420,56,'#020920de')
 label('FASE '+m.n+'   '+(b?(m.mode===2?'ELITE • ':'')+bosses[m.z]:missions[m.mode]+'  '+Math.ceil(m.duration-t)+'s'+(m.mode===3?'  • Base '+m.base+'%':'')),12,26)
 bar(12,39,330,b?b.hp/b.max:t/m.duration,b?'#ff3649':'cyan')
 rect(0,650,420,100,'#061021')
 label('CASCO '+Math.max(0,Math.ceil(m.hp)),12,665);label('ESCUDO '+Math.round(m.shield),218,665)
 bar(12,671,190,m.hp/m.max,'#72ff69');bar(218,671,190,m.shield/100,'cyan')
}
