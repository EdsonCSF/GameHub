// Peças animadas: Nico de frente e de costas, drones, laser, aquário e discos que giram.
const portas51={}
function nicoPortas51(){
 const im=kit40['nico-portas'],id=log.uso?.uniforme||'';if(!im)return null
 if(!roupas36[id])return im
 if(portas51[id])return portas51[id]
 const k=document.createElement('canvas');k.width=im.naturalWidth;k.height=im.naturalHeight
 const q=k.getContext('2d');q.drawImage(im,0,0)
 try{const m=q.getImageData(0,0,k.width,k.height),d=m.data,mapa=new Map(base36.map((c,i)=>[parseInt(c,16),parseInt(roupas36[id][i],16)]));for(let i=0;i<d.length;i+=4)if(d[i+3]){const c=mapa.get(d[i]<<16|d[i+1]<<8|d[i+2]);if(c!=null){d[i]=c>>16;d[i+1]=c>>8&255;d[i+2]=c&255}}q.putImageData(m,0,0)}catch{return im}
 return portas51[id]=k
}
// linha 0 = de frente, 1 = de costas. passo conta apoios: pé direito, passa, pé esquerdo, passa. null = parado
const passos51=[1,2,0,5]
function porta51(linha,passo,X,Y,escala){
 const im=nicoPortas51();if(!im)return false
 const c=passo==null?1:passos51[Math.floor(Math.abs(passo))%4]
 g.save();g.translate(X,Y);g.scale(escala,escala);g.imageSmoothingEnabled=false;g.drawImage(im,c*56,linha*48,56,48,-28,-47,56,48);g.restore();return true
}
const spriteBase51=sprite31
sprite31=function(key,X,Y,frame=0,f=1,scale=1.5,ctx=g,roupa=null){
 const im=kit40.drones,tipo={drone:0,off:0,irisDrone:1,irisOff:1}[key]
 if(!im||tipo==null)return spriteBase51(key==='irisOff'?'off':key,X,Y,frame,f,scale,ctx,roupa)
 const a=im.naturalWidth/4,w=(tipo?84:58)*scale,ligado=!key.toLowerCase().endsWith('off'),i=ligado?Math.floor(Math.abs(frame)/1.3)%4:0
 ctx.save();ctx.translate(X,Y);ctx.scale(f,1);ctx.drawImage(im,i*a,tipo*a,a,a,-w/2,-w*.797,w,w)
 if(!ligado){ctx.globalAlpha=.75;ctx.fillStyle='#0b1427';ctx.beginPath();ctx.arc(0,-w*(tipo?.21:.075),w*(tipo?.1:.05),0,7);ctx.fill()}
 ctx.restore()
}
function laser51(X,Y,ligado){
 const im=kit40.laser;if(!im)return false
 const a=im.naturalWidth/2,w=31
 for(const s of [-1,1]){g.save();g.translate(X+120+s*52,Y+79.500);g.scale(-s,1);g.drawImage(im,ligado?0:a,0,a,a,-w*.96,-w*.485,w,w);g.restore();if(ligado)luz40(X+120+s*53,Y+79.500,11,'#ff405b',.9)}
 return true
}
function peixe51(ctx,linha,frame,X,Y,w,f){
 const im=kit40.aquario;if(!im)return false
 const a=im.naturalWidth/4;ctx.save();ctx.translate(X,Y);ctx.scale(f,1);ctx.drawImage(im,[0,1,2,1][Math.floor(Math.abs(frame))%4]*a,linha*a,a,a,-w/2,-w/2,w,w);ctx.restore();return true
}
function peca51(ctx,i,x,y,rx,ry,q,a=1){
 const im=kit40.discos;if(!im)return false
 const l=im.naturalHeight;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(1,ry/rx);ctx.rotate(q);ctx.drawImage(im,i*l,0,l,l,-rx,-rx,rx*2,rx*2);ctx.restore();return true
}
const vidaBase51=life32
life32=function(ctx,n,X,Y,t,on=true){
 if(!quiet&&on&&kit40.discos){
  ctx.save();ctx.translate(X,Y);ctx.beginPath();ctx.rect(0,0,240,125);ctx.clip()
  if(n===4&&kit40.helice)for(const [x,q] of [[74.8,1],[139.1,-.82],[203,1.12]]){ctx.save();ctx.translate(x,84.1);ctx.scale(1,1.24);ctx.rotate(t*3.4*q);ctx.drawImage(kit40.helice,-23.4,-23.4,46.8,46.8);ctx.restore()}
  if(n===12)peca51(ctx,2,129.8,65.3,14.5,18.5,Math.sin(t*.6)*2.2)
  if(n===47){for(const [x,s] of [[37,1],[207.6,-1]]){ctx.fillStyle='#0c0a10';ctx.beginPath();ctx.ellipse(x,54.6,19.5,24.4,0,0,7);ctx.fill();peca51(ctx,1,x,54.6,20.5,25.6,t*.7*s);ctx.fillStyle='#120a1c55';ctx.beginPath();ctx.ellipse(x,54.6,19.5,24.4,0,0,7);ctx.fill()}}
  ctx.restore()
 }
 vidaBase51(ctx,n,X,Y,t,on)
}
