const COLORS={collect:'#64e7ad',eat:'#ff6460',block:'#f5ac64',open:'#c1e6cf',distract:'#e6c770',call:'#8bf1f1',clean:'#e7edda',medicine:'#8cebb7'};
export function addEffect(g,type,x,y) {
  if(!g?.vfx || !COLORS[type]) return;
  if(g.vfx.length>=18)g.vfx.shift();
  g.vfx.push({type,x,y,t:0,dur:type==='block'?.27:.51});
}
export function updateEffects(g,dt) {
  for(const p of g.vfx) p.t+=dt;
  g.vfx=g.vfx.filter(p=>p.t<p.dur);
}
export function drawEffects(ctx,g) {
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(const p of g.vfx) {
    const a=p.t/p.dur, size=9+a*(reduce?9:27);
    ctx.save();ctx.translate(p.x,p.y);ctx.strokeStyle=ctx.fillStyle=COLORS[p.type];
    ctx.globalAlpha=(1-a)*.74;ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(0,0,size,size*.67,0,0,Math.PI*2);ctx.stroke();
    if(!reduce) for(let i=0;i<7;i++){
      const ang=i*2.39996;a>i*.018&&ctx.fillRect(Math.cos(ang)*size,-Math.sin(ang)*size*.67-a*9,3-a*2,3-a*2);
    }
    ctx.restore();
  }
}
