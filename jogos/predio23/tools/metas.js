// Joga cada fase de forma abstrata (só movimentos de sala) e devolve o menor total encontrado. Rodar na página do jogo.
window.resolve53=function(tentativas=6,teto=250000){
 const W=4,N=board.length,R=N/W,L=lift,passo1=sector===1&&level>=2,T=i=>job.ids[(i*2+level+sector)%job.ids.length],O=i=>job.ids[(i*2+level+sector+1)%job.ids.length]
 const seg=(b,i)=>{let a=i;while(a%W&&b[a-1]>=0)a--;return a}
 const salas=(b,a)=>{const s=[];for(let i=a;;i++){s.push(b[i]);if(i%W===W-1||b[i+1]<0)break}return s}
 const mov=b=>{const h=b.indexOf(-1),o=[];for(let i=0;i<N;i++){if(i===h||i===L||b[i]<0)continue;const v=i%W===h%W,s=v?W:1;if(!v&&(i/W|0)!==(h/W|0))continue;if(passo1&&Math.abs(i-h)>s)continue;let ok=true;for(let k=Math.min(i,h)+s;k<Math.max(i,h);k+=s)if(b[k]===-2||k===L)ok=false;if(ok)o.push(i)}return [h,o]}
 let melhor=Infinity
 for(let t=0;t<tentativas;t++){
  let b=[...board],a=seg(b,b.indexOf(p)),custo=0,op=0,fase=0,falta=new Set([...chips,documentRoom,workerRoom,terminal].filter(i=>i>=0)),marca=[...marks],leitor=relay
  const limpa=()=>{let mudou=true;while(mudou){mudou=false;const s=new Set(salas(b,a))
   for(const g of [...falta])if(s.has(g)){falta.delete(g);mudou=true}
   if(marca.length&&s.has(marca[0])){marca.shift();mudou=true}
   if(leitor>=0&&!chips.some(c=>falta.has(c))&&s.has(leitor)){leitor=-1;mudou=true}
   const c=job.code[op];if(c){const x=T(op),y=O(op),ix=b.indexOf(x),iy=b.indexOf(y)
    if(c==='L'?(ix/W|0)===(iy/W|0)&&Math.abs(ix-iy)===1:c==='M'?ix<W:c==='P'?s.has(fase?y:x):s.has(x)&&!(c==='E'&&falta.has(terminal))){if(c==='P'&&!fase)fase=1;else{if(c==='V')a=seg(b,iy);op++;fase=0}mudou=true}}}}
  const fim=(b,a)=>{const s=new Set(salas(b,a)),c=job.code[op];if(!falta.size&&!c&&!marca.length&&leitor<0)return s.has(b[L]);for(const g of falta)if(s.has(g))return true;if(marca.length&&s.has(marca[0]))return true;if(leitor>=0&&!chips.some(c=>falta.has(c))&&s.has(leitor))return true
   if(c){const x=T(op),y=O(op),ix=b.indexOf(x),iy=b.indexOf(y);if(c==='L')return (ix/W|0)===(iy/W|0)&&Math.abs(ix-iy)===1;if(c==='M')return ix<W;if(c==='P')return s.has(fase?y:x);return s.has(x)&&!(c==='E'&&falta.has(terminal))}return false}
  let ok=true
  for(;;){limpa();if(!falta.size&&!job.code[op]&&!marca.length&&leitor<0&&salas(b,a).includes(b[L]))break
   if(custo>=melhor){ok=false;break}
   const vis=new Set([b.join()+'|'+a]);let fila=[[b,a]],prof=0,achou=[]
   while(fila.length&&!achou.length&&vis.size<teto&&custo+prof<melhor){prof++;const nova=[];for(const [q,z] of fila){const [h,ms]=mov(q),com=salas(q,z);for(const i of ms){const n=[...q];n[h]=n[i];n[i]=-1;const op2=new Set();for(const r of com)op2.add(seg(n,n.indexOf(r)));for(const y of op2){const k=n.join()+'|'+y;if(vis.has(k))continue;vis.add(k);if(fim(n,y))achou.push([n,y]);nova.push([n,y])}}}fila=nova}
   if(!achou.length){ok=false;break}
   custo+=prof;[b,a]=achou[t?Math.floor(Math.random()*achou.length):0]}
  if(ok&&custo<melhor)melhor=custo}
 return melhor}
