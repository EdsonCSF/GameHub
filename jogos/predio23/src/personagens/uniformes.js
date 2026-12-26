// Uniformes por troca exata de cor. Não depende de filtros do navegador.
const base36=['425db2','242c70','759bff','3459ac','293c86','6885ca','f12a47','ff8482','a91a41','dd8122','ffc134','fff39c']
const roupas36={
 gelo:['8fc6df','3d6f93','e4fbff','5a93b5','3f6f90','b9e6f5','eafaff','ffffff','86b4cc','4b86b5','8ed8ff','e9fbff'],
 cobre:['b2683e','5e2c22','f0a56c','7b4a36','5a3429','cf8c5f','5a3a34','a0705c','3a2424','8d5a2b','e0a055','ffe0a8'],
 violeta:['7a45b8','3a1f66','b98cff','4c3691','38276f','9a7be0','d63fae','ff9fe0','8a1f72','4a3fae','8b7bff','ded6ff'],
 sombra:['2b3150','11152c','5c6a96','232842','191d34','424c73','1c2038','5a668c','0f1226','0f7f86','29e5e0','c4fffa'],
 selva:['4c8a4a','20432b','92cf7c','4f5a3a','3a432c','7c8f5c','d8a13a','ffdb87','8d6220','6b4a2c','b98a4e','f0d6a0'],
 vertice:['8d2438','4a1026','e0607a','2d2f45','212338','4a4d6b','14172b','56607f','090b18','8b8fa6','d5dbe8','ffffff'],
 dourado:['e0aa32','8a5a14','ffe486','b27e22','8a5f18','f5cd62','fff1b5','ffffff','c89a30','a83a2a','ff6a4a','ffc2a0']
}
const pronto36={}
function roupa36(id){
 if(!roupas36[id])return cast31
 if(pronto36[id])return pronto36[id]
 const k=document.createElement('canvas');k.width=cast31.naturalWidth;k.height=288
 const q=k.getContext('2d');q.drawImage(cast31,0,0)
 try{
  const m=q.getImageData(0,0,k.width,k.height),d=m.data,mapa=new Map(base36.map((c,i)=>[parseInt(c,16),parseInt(roupas36[id][i],16)]))
  for(let i=0;i<d.length;i+=4)if(d[i+3]){const c=mapa.get(d[i]<<16|d[i+1]<<8|d[i+2]);if(c!=null){d[i]=c>>16;d[i+1]=c>>8&255;d[i+2]=c&255}}
  q.putImageData(m,0,0)
 }catch{return cast31}
 return pronto36[id]=k
}
sprite31=function(key,X,Y,frame=0,f=1,scale=1.5,ctx=g,roupa=null){
 const {w,h,ox,oy,clips}=atlas31,[a,b,n]=clips[key]
 const img=key.startsWith('nico_')&&b+h<=288?roupa36(roupa||log.uso?.uniforme):cast31
 ctx.save();ctx.translate(X,Y);ctx.scale(f*scale,scale);ctx.imageSmoothingEnabled=false
 ctx.drawImage(img,a+w*(Math.floor(Math.abs(frame))%n),b,w,h,-ox,-oy,w,h);ctx.restore()
}
actor31=function(key,X,Y,frame,dir=1,size=1.5){sprite31(key,X,Y,frame,dir,size)}
