// Tela inicial viva. Tudo é desenhado nas coordenadas da arte (1672 × 941).
const arte34=new Image()
arte34.src='assets/interface/titulo.webp'
imgs.push(arte34)
let titulo34=0
const vagao34=[786,379,250,114] // baia do andar do meio: três vagas de 250
const passo34=3.1
// [sala, de, para]. Nico viaja dentro das salas e corre entre elas quando encostam.
const roteiro34=[['b',1,2],['a',0,1],['a',1,0],['b',2,1]]
function posicoes34(t){
 const total=t/passo34,k=Math.floor(total)%4,u=(total%1)*passo34
 const pos={a:0,b:1}
 for(let i=0;i<k;i++)pos[roteiro34[i][0]]=roteiro34[i][2]
 const [sala,de,para]=roteiro34[k],f=smooth31(u/1.15)
 pos[sala]=de+(para-de)*f
 return {pos,k,u,sala,dir:Math.sign(para-de),f}
}
function modulo34(quem,s,ligado,brilho){
 const [X,Y,W,H]=vagao34,x=X+s*W
 g.save();g.translate(x,Y)
 if(quem==='a')g.drawImage(imgs[0],1089,388,228,102,5,5,W-10,H-10)
 else{g.drawImage(imgs[5],5,5,W-10,H-10)}
 if(!ligado)rect(5,5,W-10,H-10,'#030716c8')
 g.shadowBlur=brilho?22:9;g.shadowColor=cyan;g.strokeStyle=cyan;g.lineWidth=brilho?5:3.4
 g.strokeRect(4,4,W-8,H-8);g.restore()
}
function baia34(t){
 const [X,Y,W,H]=vagao34,L=W*3,{pos,k,u,sala,dir,f}=posicoes34(t)
 g.save();g.beginPath();g.rect(X,Y,L,H);g.clip()
 rect(X,Y,L,H,'#080d20')
 for(let x=X+6;x<X+L;x+=30)rect(x,Y,3,H,'#111d38')
 for(const y of [Y+9,Y+H-15]){rect(X,y,L,7,'#3a587a');rect(X,y,L,2,'#88aac2');for(let x=X+5;x<X+L;x+=26)rect(x,y+9,11,2,'#1f8f9b')}
 const cheia=[pos.a,pos.b]
 for(let s=0;s<3;s++)if(!cheia.some(v=>Math.abs(v-s)<.98)){
  g.save();g.globalAlpha=.55+.35*Math.sin(t*4);g.setLineDash([15,10]);g.lineDashOffset=-t*24
  g.strokeStyle=cyan;g.lineWidth=4;g.strokeRect(X+s*W+12,Y+12,W-24,H-24);g.restore()
 }
 const move=u<1.15
 // rastro do módulo em movimento
 if(move&&!quiet)for(let i=4;i;i--){g.globalAlpha=.13*(5-i)*Math.sin(f*Math.PI);g.strokeStyle=cyan;g.lineWidth=3;g.strokeRect(X+(pos[sala]-dir*i*.07)*W+4,Y+4,W-8,H-8)}
 g.globalAlpha=1
 const pisca=u>1.15&&u<1.5&&Math.sin(u*70)>0
 for(const q of ['a','b'])modulo34(q,pos[q],!(q===sala&&pisca),q===sala&&move)
 // Nico: na sala A até o fim do passo 1, na sala B até o fim do passo 3
 const local=.5,corre=smooth31((u-1.55)/1.05)
 let nx,anda=false,lado=1
 if(k===1&&u>1.55){nx=pos.a+local+corre*(pos.b-pos.a);anda=corre<1}
 else if(k===3&&u>1.55){nx=pos.b+local+corre*(pos.a-pos.b);anda=corre<1;lado=-1}
 else nx=(k===2||k===3?pos.b:pos.a)+local
 if(k===2||k===3&&u<=1.55)lado=-1
 if(quiet){anda=false}
 sprite31(anda?'nico_run':'nico_idle',X+nx*W,Y+H-7,t*(anda?22:6),lado,1.75)
 // faíscas nas rodas e estouro na trava
 if(!quiet){
  if(move&&f>.03&&f<.97)for(let i=0;i<26;i++){
   const e=(t*3.1+i*.37)%1,lado2=i%2?Y+13:Y+H-12,cx=X+(pos[sala]+(dir>0?0:1))*W
   g.globalAlpha=1-e;rect(cx-dir*e*(40+i*37%90),lado2+(i%2?1:-1)*e*(i*13%26)+e*e*18,5,2.4,i%3?'#ffd76b':'#ff8a3c')
  }
  if(u>1.02&&u<1.6){const e=(u-1.02)/.58,cx=X+(pos[sala]+(dir>0?1:0))*W
   for(let i=0;i<30;i++){const a=i*2.4,r=e*(30+i*29%95);g.globalAlpha=1-e;rect(cx+Math.cos(a)*r,Y+H/2+Math.sin(a)*r*.6+e*e*34,4,3,i%4?'#ffe08a':'#8ffcff')}
  }
 }
 g.restore()
 return u<1.15?0:Math.max(0,1-(u-1.02)/.3)
}
function raio34(n){
 let s=n*97+13;const r=()=>(s=s*16807%2147483647)/2147483647
 g.beginPath();let x=590+r()*80,y=40;g.moveTo(x,y)
 while(y<430){y+=18+r()*34;x+=(r()-.5)*62;g.lineTo(x,y);if(r()>.74){g.lineTo(x+(r()-.5)*90,y+38);g.moveTo(x,y)}}
 g.strokeStyle='#f0dcff';g.lineWidth=3.5;g.shadowBlur=26;g.shadowColor='#c58cff';g.stroke();g.shadowBlur=0
}
function chuva34(t){
 for(const [n,vel,len,al] of [[90,.55,13,.25],[70,.95,24,.36],[30,1.7,46,.4]]){
  g.strokeStyle='rgba(160,215,255,'+al+')';g.lineWidth=n===30?2.2:1.4;g.beginPath()
  for(let i=0;i<n;i++){const y=(t*1000*vel+i*173)%960+30,x=(i*211.7-y*.17+3400)%1700;g.moveTo(x,y);g.lineTo(x-len*.2,y+len)}
  g.stroke()
 }
}
const janelas34=[[716,266,14,60],[716,395,14,60],[716,540,14,50],[1588,310,20,36],[1590,430,20,34],[1592,552,22,34]]
function cenario34(ms){
 titulo34||=ms
 const vida=(ms-titulo34)/1000,t=quiet?1.3:ms/1000,abre=quiet?9:vida
 g.save();g.scale(960/1672,495/881);g.translate(0,-60);g.beginPath();g.rect(0,60,1672,881);g.clip()
 const bate=quiet?0:baiaImpacto34
 g.translate(0,bate*2.4*Math.sin(t*90))
 g.drawImage(arte34,0,0)
 if(!quiet){
  // poça: as luzes ondulam em faixas
  for(let y=836;y<941;y+=5){const a=(y-830)/110*7;g.drawImage(arte34,700,y,972,5,700+Math.sin(t*2.1+y*.19)*a,y,972,5)}
  // Nico respira: só o tronco estica, com os pés fixos
  const h=205,ex=2.2+2.2*Math.sin(t*2.2);g.drawImage(arte34,518,478,170,h,518,478-ex,170,h+ex)
 }
 baiaImpacto34=baia34(t)
 // ronda e feixe da câmera
 const ida=Math.sin(t*.55),gx=1400+72*ida,dir=Math.cos(t*.55)<0?-1:1
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=.3;g.beginPath();g.moveTo(1494,262);g.lineTo(gx-48,350);g.lineTo(gx+48,350);g.closePath();g.fillStyle='#ff3b52';g.fill();g.restore()
 sprite31(quiet?'guarda_idle':'guarda_walk',gx,352,Math.abs(ida)*45+t*4,dir,1.5)
 if(!quiet){
  g.save()
  // lâmpadas e janelas
  janelas34.forEach(([x,y,w,hh],i)=>{if(Math.sin(t*.7+i*2.3)>.55)rect(x,y,w,hh,'#0a0a24c0')})
  g.globalCompositeOperation='screen'
  for(const [x,y,f] of [[1211,46,0],[1258,18,0],[1492,92,1.6]]){const a=.5+.5*Math.sin(t*3+f),r=26+22*a,l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'rgba(255,70,90,'+a+')');l.addColorStop(1,'transparent');g.fillStyle=l;g.fillRect(x-r,y-r,2*r,2*r)}
  // elevador sobe e desce: apaga a seta parada
  const sobe=Math.sin(t*.9)>0
  g.globalCompositeOperation='source-over';rect(sobe?1189:1169,207,19,20,'#10142ed0');g.globalCompositeOperation='screen'
  g.globalAlpha=.25+.2*Math.sin(t*2);rect(1156,252,68,94,'#ff6d8a')
  g.globalAlpha=1
  // gráfico da sala de reunião
  for(let i=0;i<7;i++){const v=8+16*Math.abs(Math.sin(t*1.4+i));rect(975+i*8,584-v,5,v,'#8dff5e')}
  // telas
  g.globalAlpha=.25+.12*Math.sin(t*11);rect(897,284,45,27,'#9ffcff');rect(850,293,30,20,'#9ffcff')
  // letreiro do terraço falha de vez em quando
  g.globalAlpha=.16+.12*Math.sin(t*2.6);rect(1186,98,102,64,'#ff9a72')
  g.restore()
  if(t%7<.28&&Math.sin(t*88)>0)rect(1238,100,48,60,'#1c1440d8')
  // drone de busca
  const d=(t*.075)%1.3
  if(d<1){const x=1720-1250*d,y=205+26*Math.sin(t*1.3)
   g.save();g.beginPath();g.rect(500,60,1172,150);g.clip()
   g.globalAlpha=.16;g.beginPath();g.moveTo(x,y-70);g.lineTo(x-60+30*Math.sin(t*2),y+160);g.lineTo(x+60+30*Math.sin(t*2),y+160);g.fillStyle='#9ff3ff';g.fill();g.globalAlpha=1
   sprite31('drone',x,y-60,t*22,0,1.7);g.restore()}
  // relâmpago raro, em um pulso suave
  const n=Math.floor(t/11),e=t%11
  if(e<.5&&n){g.save();g.beginPath();g.rect(505,60,175,370);g.clip();g.globalAlpha=1-e*2;raio34(n);g.restore();g.globalAlpha=.17*(1-e*2);rect(0,60,1672,881,'#c9b6ff');g.globalAlpha=1}
  chuva34(t)
  // gotas batendo no boné, na mochila e no chão
  g.strokeStyle='#c5f2ff';g.lineWidth=2
  for(let i=0;i<34;i++){const e=(t*2.2+i*.413)%1,s=i*61+Math.floor(t*2.2+i*.413)*37
   const alvo=i%4===0?[572+s%80,492]:i%4===1?[545+s%90,572]:[430+s*7%1230,850+s%80]
   g.globalAlpha=.75*(1-e);g.beginPath();g.ellipse(alvo[0],alvo[1],3+e*(i%4<2?7:17),1+e*(i%4<2?3:4),0,0,7);g.stroke()}
  g.globalAlpha=1
  // névoa baixa
  for(let i=0;i<4;i++){const x=(i*560+t*26)%2300-350,l=g.createRadialGradient(x,860,0,x,860,300);l.addColorStop(0,'#8a7bff24');l.addColorStop(1,'transparent');g.fillStyle=l;g.fillRect(x-300,700,600,241)}
  // brilho corre pelo logotipo: color-dodge só acende o que já é claro
  const b=(t%5.2)/1.1
  if(b<1){g.save();g.beginPath();g.rect(66,66,436,348);g.clip();g.globalCompositeOperation='color-dodge'
   const x=20+b*560,l=g.createLinearGradient(x-70,0,x+70,40);l.addColorStop(0,'#0000');l.addColorStop(.5,'#9a86c8');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(66,66,436,348);g.restore()}
 }
 // abertura: a cidade acorda andar por andar
 if(abre<2.6){
  const partes=[[60,60,450,355,.15],[0,415,700,526,.55],[510,60,195,355,.75],[705,640,967,301,.95],[705,505,967,135,1.2],[705,365,967,140,1.5],[705,60,967,305,1.8]]
  for(const [x,y,w,hh,em] of partes){const e=(abre-em)/.45,a=e<0?1:e<.5?(Math.sin(e*42)>0?.75:.25):Math.max(0,1-e)*.5;if(a>0){g.globalAlpha=a;rect(x,y,w,hh,'#02030d')}}
  g.globalAlpha=1
 }
 g.restore()
}
let baiaImpacto34=0
function placa34(x,y,w,h,key,nome,fn,cor=cyan,forte=false){
 plate33(x,y,w,h,forte?'#07505aee':'#0b1834ea',forte?cyan:'#4a78a4')
 if(key)glyph(key,x+24,y+h/2,21,cor)
 txt(nome,x+(key?42:w/2),y+h/2+1,key?15:13.5,'#f0f8ff',key?'left':'center')
 zones.push([x,y,w,h,fn])
}
function inicio34(ms){
 cenario34(ms)
 const n=nextId(),predio=1+Math.floor(n/3),chefe=pendingBoss(n),novo=!log.wins[0]
 const X=36,W=252,pulso=quiet?.5:.5+.5*Math.sin(ms/420)
 g.save();g.shadowBlur=10+16*pulso;g.shadowColor=cyan;plate33(X,208,W,62,'#07606cf5',cyan);g.restore()
 plate33(X,208,W,62,'#07606cf5',cyan)
 glyph('play',X+31,232,27,'white')
 txt(novo?'JOGAR':'CONTINUAR',X+58,226,23,'white','left')
 txt(novo?'Lia está esperando':site(predio)+' · '+(chefe?'Chefe':floorAt(predio,n%3)),X+58,246,13,'#a9fbff','left')
 const feito=completed32(),estrelas=Object.values(log.wins).reduce((s,v)=>s+v.stars,0)
 rect(X+12,258,W-24,5,'#02253a');rect(X+12,258,Math.max(3,(W-24)*count(log.wins)/69),5,gold)
 zones.push([X,208,W,62,novo?intro:()=>chefe?startBoss((n+1)/3):play(n)])
 const m=(W-8)/2
 placa34(X,278,m,46,'lift','Prédios',select)
 placa34(X+m+8,278,m,46,'tools','Oficina',()=>workshop(),gold)
 placa34(X,331,m,46,'radar','Extras',extras,'#d79bff')
 placa34(X+m+8,331,m,46,'power','Ajustes',()=>options(menu),'#a9c6ea')
 placa34(X,384,m,34,'','Do início',intro)
 placa34(X+m+8,384,m,34,'','Sair',hub)
 if(!novo){plate33(752,452,196,32,'#050d22d8','#4a78a4');txt('★ '+estrelas+'/207',803,469,14,gold);txt(feito+'/23 prédios',894,469,12.5,'#d7ecff')}
}
