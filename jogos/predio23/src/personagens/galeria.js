// A galeria usa a arte e o renderizador da campanha. Não instancia fases nem grava partidas.
const castPages=[
 ['Nico em ação','Nico • repouso|nico_idle','Caminhada|nico_walk','Corrida|nico_run','Passo agachado|nico_low','Salto e pouso|jump','M-23|nico_use'],
 ['Nova Aurora','Lia|lia_walk','Dante|dante_walk','Helena|helena_walk','Otávio|otavio_walk','PIP|pip','ÍRIS|iris'],
 ['Equipe de resgate','Eletricista|eletricista_walk','Engenheira|engenheira_walk','Programador|programador_walk','Mecânica|mecanica_walk','Vigia|vigia_walk','Sinal de ajuda|sos'],
 ['Segurança','Guarda|guarda_walk','Elite|elite_run','Guarda pesado|pesado_idle','Sensor de movimento|sensor','Sentinela MK-2|mk','Cão de segurança|dog'],
 ['Vigilância','Câmera|camera','Drone de patrulha|drone','Drone ÍRIS|irisDrone','Câmera com spray|cameraOff'],
 ['Hospital Mar','Aquário|29'],
 ['Biotec','Tanques de pesquisa|37']
]
let castPage=0,castStart=0,castStop=null
function gallery31(page=0){
 castPage=(page+castPages.length)%castPages.length
 castStart=performance.now();castStop=null;show('cast')
}
function toggle31(){
 if(castStop==null)castStop=performance.now()
 else{castStart+=performance.now()-castStop;castStop=null}
}
function castKey31(code){
 if(code==='Escape')extras()
 if(code==='ArrowLeft')gallery31(castPage-1)
 if(code==='ArrowRight')gallery31(castPage+1)
 if(code==='Space'||code==='Enter')toggle31()
}
function roomPlate31(n,X,Y,w,h){
 const img=scenes30[Math.floor(n/24)],a=n%24
 g.drawImage(img,a%4*img.width/4+3,Math.floor(a/4)*img.height/6+5,img.width/4-6,img.height/6-10,X,Y,w,h)
}
function castDraw31(page,t,video=false){
 const [title,...items]=castPages[page],total=items.length,cols=total===6?3:total===4?2:1
 const color=[gold,cyan,'#70f5c5','#ff9972','#ff778d',cyan,'#74ffaf'][page]
 rect(0,0,960,530,'#070b1b')
 txt('PRÉDIO 23',28,34,22,color,'left')
 rect(165,21,2,26,'#405173')
 txt(title.toUpperCase(),187,34,23,'white','left')
 for(let j=0;j<castPages.length;j++)rect(755+j*25,30,20,6,j===page?color:'#283954')
 const H=total===1?394:192,W=(918-10*cols)/cols
 items.forEach((label,i)=>{
  const [name,key]=label.split('|')
  const left=total===1?106:21+(W+10)*(i%cols),top=66+Math.floor(i/cols)*202,w=total===1?748:W
  g.save();g.translate(left,top);g.beginPath();g.rect(0,0,w,H);g.clip()
  if(total===1){
   roomPlate31(+key,0,0,w,H)
   g.scale(w/240,H/126);water31(+key,0,0,t);g.restore();return
  }
  const bg=[24,23,8,7,2][page]
  roomPlate31(bg,0,0,w,H)
  rect(0,0,w,H,'#061026ca')
  const cx=w/2
  rect(0,H-34,w,34,'#09132a')
  rect(0,H-35,w,1,'#516480')
  rect(0,0,3,22,color);rect(3,0,12,2,color)
  txt(name,cx,H-17,16,'#e2edff')
  if(total===4){
   g.translate(cx-138,4);g.scale(1.15,1.15)
   if(key.startsWith('camera')){
    const active=key==='camera'
    camera31(0,0,120+74*Math.sin(t*1.45),active)
    if(!active){txt('LENTE COBERTA',120,68,14,cyan);rect(82,84,76*(1-(t%10)/10),3,cyan)}
   }
   else drone31(120+85*Math.sin(t*(i===1?1.7:2)),0,t,key==='irisDrone',true)
  }else{
   const y=H-35
   let keyNow=key,a=t*6,s=3.35,x=cx,dy=0,dir=1
   if(key==='jump'){
    let f=t%1.8
    if(f<1){keyNow='nico_jump';dy=48*4*f*(1-f);a=11.95*f}
    else if(f<1.2){keyNow='nico_land';a=24.9*(f-1)}
    else{keyNow='nico_idle';a=f*6}
    s=2.55
   }
   if(key.endsWith('_walk')||key.endsWith('_run')||key==='nico_low'){
    const fast=key.endsWith('_run')
    a=t*(fast?27:14)+i*2
    if(page===1||page===2||page===3){
     let f=t%5
     if(f>2.7){
      const id=key.split('_')[0]
      keyNow=id+(page===2?'_signal':id==='dante'||page===3?'_listen':'_idle')
      a=(f-2.7)*6
     }
    }
   }
   if(key==='sos'){keyNow=crew31[Math.floor(t/1.65)%5]+'_signal';a=(t%1.65)*7}
   if(key==='dog'||key==='mk'||key==='pip'){
    let f=t%5.6,back=f>=2.8,b=f%2.8,dx=Math.min(1,b/1.9)
    x=cx+(back?1:-1)*(65-130*dx);dir=back?-1:1
    if(key==='dog'&&b>=1.9){keyNow='sniff';a=b*7}
    else a=dx*130/(key==='dog'?6.7:5)
   }
   if(key==='iris'||key==='sensor')a=t*8
   if(key==='nico_use')a=t*10
   g.fillStyle='#020719ac';g.beginPath();g.ellipse(x,y-1,54,5,0,0,Math.PI*2);g.fill()
   sprite31(keyNow,x,y-dy,a,dir,s)
  }
  g.restore()
 })
 if(video){
  txt('MELEKA GAMES',28,496,16,'#8fa9c6','left')
  txt('ANIMAÇÕES    /    0'+(page+1)+' DE 07',932,496,16,color,'right')
 }else{
  btn('‹ Extras',22,473,174,43,extras)
  btn('Anterior',270,473,142,43,()=>gallery31(page-1))
  btn(castStop==null?'Pausar':'Retomar',424,473,134,43,toggle31)
  btn('Próximo',570,473,142,43,()=>gallery31(page+1))
  txt((page+1)+' / '+castPages.length,870,495,18,color)
 }
}
