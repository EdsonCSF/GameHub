// Border Shooter Duel 0.31 • every short notice of the duel goes through here, so none covers a tank, a button or another notice.
// Heights come in duel coordinates. Notices near the rival look for room below it, and those near the player look above.
const avisos=(()=>{
 let last=[],next=[],placed=[],kept=new Map(),frame=0,own=false
 const live=()=>state==='play'||state==='lost'
 // The labels that stay put are remembered from one frame to the next, so notices can go around them.
 function begin(){last=next;next=[];placed=[];frame++;for(const [k,m] of kept)if(frame-m.f>12)kept.delete(k)}
 function note(s,u,v,z){
  if(own||!live()||g.globalAlpha<.25)return
  const m=g.getTransform(),k=Math.hypot(m.a,m.b)/2,w=g.measureText(s).width*k/2,x=(m.a*u+m.c*v+m.e)/2,y=tela.bend((m.b*u+m.d*v+m.f)/2-up)
  next.push([x-w,y-z*k*.45,x+w,y+z*k*.45])
 }
 function taken(){
  const a=tela.place(146),b=tela.place(660),r=boss?46:42
  const list=[[bx-r,a-r,bx+r,a+r+8],[x-52,b-76,x+52,b+40],[1,536,76,622],[374,536,449,622]]
  if(atos.bait()!=null)list.push([atos.bait()-40,b-42,atos.bait()+40,b+40])
  return list
 }
 // key keeps a notice on the spot it found while it lasts.
 function put(key,s,u,v,z,c,line=4){
  g.font='900 '+z+'px Arial,sans-serif'
  const low=v>390,w=g.measureText(s).width/2+3,h=z*.5+1,want=tela.bend(v),dir=low?-1:1,m=kept.get(key)||{d:0}
  u=low?Math.max(80+w,Math.min(370-w,u)):Math.max(8+w,Math.min(442-w,u))
  let y=want+m.d
  const walls=[...taken(),...last,...placed]
  for(let i=0;i<14;i++){
   const r=walls.find(r=>u-w<r[2]&&u+w>r[0]&&y-h<r[3]&&y+h>r[1]);if(!r)break
   y=dir<0?r[1]-h-1:r[3]+h+1
  }
  // A crowded field: better on top of something than out of its half.
  y=low?Math.max(440,y):Math.min(346,y)
  m.d=y-want;m.f=frame;kept.set(key,m);placed.push([u-w,y-h,u+w,y+h])
  own=true;tela.flat(()=>label(s,u,y,z,c,line));own=false
 }
 return {begin,note,put}
})()
