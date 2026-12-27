// Vida das 48 salas. Todas as posições foram medidas na própria arte (espaço 240 × 126 da sala).
const halo50={}
function halo(ctx,x,y,r,cor,a=.5,ry=r){
 let k=halo50[cor]
 if(!k){k=halo50[cor]=document.createElement('canvas');k.width=k.height=64;const q=k.getContext('2d'),d=q.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,cor);d.addColorStop(1,'transparent');q.fillStyle=d;q.fillRect(0,0,64,64)}
 if(a<=0)return
 const antes=ctx.globalAlpha;ctx.globalAlpha=antes*Math.min(1,a);ctx.drawImage(k,x-r,y-ry,r*2,ry*2);ctx.globalAlpha=antes
}
// Disco recortado uma vez da arte. A média das quatro posições tira a sombra fixa, que girava junto.
const disco50={}
function gira50(ctx,n,x,y,r,asp,q,voltas=4){
 const id=n+'|'+x;let k=disco50[id]
 if(!k){
  const img=scenes30[Math.floor(n/24)];if(!img.naturalWidth)return
  const w=img.width/4,h=img.height/6,e=4,m=Math.ceil(r*2*e);k=disco50[id]=document.createElement('canvas');k.width=k.height=m
  const c2=k.getContext('2d');c2.translate(m/2,m/2);c2.scale(e,e);c2.beginPath();c2.arc(0,0,r,0,7);c2.clip()
  for(let i=0;i<voltas;i++){c2.save();c2.globalAlpha=1/(i+1);c2.rotate(i*2*Math.PI/voltas);c2.drawImage(img,w*(n%4)+3,h*Math.floor(n%24/4)+5,w-6,h-10,-x,-y/asp,240,126/asp);c2.restore()}
 }
 ctx.save();ctx.translate(x,y);ctx.scale(1,asp);ctx.rotate(q);ctx.drawImage(k,-r,-r,r*2,r*2);ctx.restore()
}
// Luminárias: [x, y, meia largura]
const luz50={
 1:[[81,28,16],[151,28,16],[221,28,16]],2:[[69,22,16],[121,22,16],[173,22,16]],3:[[57,13,8],[173,13,8],[222,13,8]],
 4:[[75,40,11],[140,40,11],[204,40,11]],5:[[37,30,14],[95,30,14],[154,30,14],[210,30,14]],6:[[58,34,20],[119,34,20],[180,34,20]],
 7:[[64,33,9],[129,33,9],[189,33,9]],8:[[57,34,17],[133,34,17],[204,34,17]],9:[[61,27,12],[130,27,12],[196,27,12],[153,53,10]],
 10:[[48,40,18],[205,40,18]],11:[[60,27,15],[130,27,15],[202,27,15]],12:[[31,25,8],[214,25,8]],13:[[31,27,9],[122,27,15],[213,27,9]],
 16:[[67,9,11],[123,9,11],[176,9,11]],17:[[121,24,16],[174,24,16]],25:[[35,12,17],[120,12,20],[205,12,17]],27:[[33,12,17],[120,12,17],[208,12,17]],
 29:[[50,12,17],[121,12,17],[193,12,17]],30:[[49,15,10],[191,15,10]],31:[[32,22,15],[112,22,15],[177,22,15]],34:[[52,9,9],[120,9,10],[189,9,9]],
 35:[[52,15,16],[136,15,16],[193,15,16]],38:[[120,18,12]],39:[[80,9,18],[165,9,18]],0:[[127,34,34]],47:[[70,23,3],[173,23,3],[70,88,3],[173,88,3],[121,55,18]]
}
const corLuz50={1:'#7fc4ff',2:'#d79bff',3:'#ffb45a',4:'#7dffa8',5:'#7fe0ff',6:'#eaffd8',7:'#ff6a5a',8:'#e2f6ff',9:'#ffe06a',10:'#c79bff',11:'#8dfff0',12:'#ffe2b0',13:'#ff5a6a',16:'#ffd070',17:'#8dffb0',25:'#aefff0',27:'#ffd890',29:'#9dfff8',30:'#ff7a7a',31:'#ffe66a',34:'#f4ff8a',35:'#ff9af0',38:'#ffe066',39:'#ff6a6a',47:'#ffd05a',0:'#ffc070'}
const farol50={21:[[15.5,45],[106,25],[99,66],[115.5,57]],45:[[67,84],[77.6,65],[206,74],[220,60],[193,88]],41:[[11,6],[98,36],[112,18],[186,4],[204,19],[232,20]]}
// Fagulhas: [x inicial, y inicial, largura, altura que sobe, quantidade]
const brasa50={15:[[136,92,62,40,16],[230,44,10,14,4]],26:[[120,96,140,42,22]],42:[[73,97,14,16,6],[177,92,18,22,8]],41:[[113,82,190,22,8]]}
const acaso50=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)}
life32=function(ctx,n,X,Y,t,on=true){
 if(quiet)return
 ctx.save();ctx.translate(X,Y);ctx.beginPath();ctx.rect(0,0,240,125);ctx.clip()
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const traco=(ps,c,w=1)=>{ctx.beginPath();ps.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}
 // ---- existe mesmo sem energia ----
 if(n===0)for(let i=0;i<5;i++){const f=(t*.13+i*.38)%1;box(171+18*Math.sin(i*43+f*4),76+f*42,2,1.3,'#ff9cc7aa')}
 if(n===23)for(let i=0;i<8;i++){const f=(t*.13+i*.38)%1;box((i%2?24:80)+22*Math.sin(i*43+f*4),56+f*56,2,1.3,'#ff9cc7aa')}
 if(n===36)for(let i=0;i<8;i++){const f=(t*.1+i*.31)%1;box(20+i*28+8*Math.sin(i*9+f*7),22+f*90,2.4,1.4,'#acdd6399')}
 if(n===43)for(let i=0;i<6;i++){const f=(t*.12+i*.29)%1;box((i%2?20:221)+14*Math.sin(i*31+f*4),56+f*50,2,1.3,'#e59cff99')}
 if([21,23,30,45].includes(n))for(let i=0;i<44;i++){const y=(t*99+i*23)%125,x=(i*61+260-y*.14)%240;traco([[x,y],[x-1,y+6]],'#b8cbff55',.7)}
 if(n===21||n===45){const c=(t+n*1.7)%6.4,a=c<.09||c>.17&&c<.3?1:0;if(a){ctx.globalCompositeOperation='screen';halo(ctx,n===21?72:50,n===21?35:42,90,'#a9c6ff',.75,60);ctx.globalCompositeOperation='source-over'}}
 if(!on){ctx.restore();return}
 // ---- com energia ----
 if(n===4&&!kit40.helice)for(const [x,q] of [[74.8,1],[139.1,-.82],[203,1.12]])gira50(ctx,4,x,84.1,22.8,1.24,t*3.1*q,2)
 if(n===12&&!kit40.discos)gira50(ctx,12,129.8,65.3,9.1,1.3,Math.sin(t*.7)*1.1,1)
 if(n===22)gira50(ctx,22,121,33,16.5,.96,Math.sin(t*.5)*.4,1)
 if(n===37)ondula50(ctx,n,t)
 ctx.globalCompositeOperation='screen'
 const cor=corLuz50[n]||'#ffffff'
 ;(luz50[n]||[]).forEach(([x,y,w],i)=>{const falha=acaso50(i*7+n)>.72&&Math.sin(t*31+i)>.2&&(t+i*2.3+n)%7<.5;halo(ctx,x,y,w+13,cor,falha?.08:.42+.07*Math.sin(t*2.4+i*2),13)})
 ;(farol50[n]||[]).forEach(([x,y],i)=>halo(ctx,x,y,n===41?8:9,n===41?'#ffb24a':'#ff3a55',n===41?.6+.35*Math.sin(t*13+i*5):Math.max(0,Math.sin(t*2.6+i*1.4))))
 ;(brasa50[n]||[]).forEach(([x,y,w,h,q],k)=>{for(let i=0;i<q;i++){const f=(t*(.45+.4*acaso50(i+k))+acaso50(i*3+k))%1;ctx.globalAlpha=1-f;box(x+(acaso50(i*5+k)-.5)*w+Math.sin(i*9+f*5)*5,y-h*f,1.5,1.5,i%3?'#ffb23d':'#fff0a0')}ctx.globalAlpha=1})
 // LEDs dos servidores, dentro de cada gabinete
 const leds=(cols,y0,y1,passo,q,c='#7fffff')=>{for(let i=0;i<q;i++){const [a,b]=cols[i%cols.length];if(Math.sin(t*(3+acaso50(i)*4)+i*7)>.25)box(a+1+acaso50(i*3)*(b-a-3),y0+Math.floor(acaso50(i*11)*((y1-y0)/passo))*passo,2,1.2,i%5?c:'#ffe27a')}}
 if(n===5)leds([[24,40],[47,63],[69,85],[101,117],[124,140],[147,160],[176,191],[203,219]],64,116,4.2,44)
 if(n===33){leds([[21,31],[35,54],[186,205],[209,219]],42,100,5,34);for(let i=0;i<5;i++){const f=(t*.7+i/5)%1;ctx.globalAlpha=.55*Math.sin(f*Math.PI);box(111,8+f*54,18,2,'#d8ffff')}ctx.globalAlpha=1;halo(ctx,120,38,30,'#6ffcff',.25+.1*Math.sin(t*3),42)}
 if(n===18){leds([[169,180],[184,195],[205,219]],66,98,4,18,'#e0b8ff');sinal50(ctx,106.7,11,t,'#f2c8ff')}
 if(n===30)sinal50(ctx,120.3,22.6,t,'#ffb0a0')
 if(n===45)sinal50(ctx,152.4,12.5,t,'#b0f0ff')
 if(n===2){for(let i=0;i<8;i++){const x=[44,85,127,169][i%4],y=i<4?33:61,f=(t*.6+i*.23)%1;ctx.globalAlpha=.5;box(x,y+f*23,38,1.2,'#f0d8ff');ctx.globalAlpha=(Math.floor(t*2+i*1.7)%9===0)?.28:.05;box(x,y,38,24,'#c08bff')}ctx.globalAlpha=1}
 if(n===3){turbina50(ctx,137,83,25,37,[145,88,21,19],t*2.6,14);turbina50(ctx,230.5,89,14,19,[234,94,10,12],-t*3,12)}
 if(n===7)for(const [x,y,k] of [[82,97,0],[118,87,2.1],[185,95,4]]){const f=(t+k)%3;if(f<.7){halo(ctx,x,y,9,'#ffd0a0',Math.random()*.9);for(let i=0;i<4;i++){const e=(f*3+i/4)%1;box(x+(i-1.5)*5*e,y+e*9,1.3,1.3,'#ffe9b0')}}}
 if([8,25].includes(n))for(const [x,y,w,h] of n===8?[[73.5,85,9,8],[148,85,9,8]]:[[47,70,15,12]]){const ps=[];for(let i=0;i<=w*2;i++){const f=(i/(w*2)+Math.floor(t*1.1))%1,k=f>.42&&f<.5?-1:f>=.5&&f<.58?.7:0;ps.push([x+i/2,y+h/2+k*h*.42])}ctx.save();ctx.beginPath();ctx.rect(x,y,w*((t*1.1)%1),h);ctx.clip();traco(ps,'#8dffc8',1);ctx.restore()}
 if(n===25)halo(ctx,120.6,50,46,'#b8fff0',.3+.05*Math.sin(t*2),34)
 if(n===10){halo(ctx,128.5,70,26,'#ff7be8',.3+.12*Math.sin(t*2.2),46);const f=(t*.4)%1;ctx.globalAlpha=.6*Math.sin(f*Math.PI);box(109,32+f*76,39,2,'#ffd0ff');ctx.globalAlpha=1;bolhas50(ctx,109,34,39,74,t,9,'#ffd6ff')}
 if(n===13)for(const [ps,k] of [[[[37,68],[88,68]],0],[[[27,28],[92,63]],.3],[[[128,72],[160,62],[200,58]],.6]]){const f=(t*.9+k)%1,s=f*(ps.length-1),i=Math.floor(s),[a,b]=[ps[i],ps[i+1]],u=s-i;halo(ctx,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,6,'#ffc0c0',1);if(!k)halo(ctx,96,67,11,'#ff5a6a',.5+.3*Math.sin(t*6))}
 if(n===15){for(let i=0;i<9;i++){const f=(t*1.5+i/9)%1,x=99+16*Math.sin(Math.min(1,f*1.25)*1.57);box(x-1+(i%3-1)*3,38+f*f*52,2.4,5,'#fff6c0b0')}halo(ctx,118,92,34,'#ffb040',.5+.14*Math.sin(t*9),16)}
 if(n===26){for(let i=0;i<10;i++){const f=(t*1.7+i/10)%1;box(113+(i*5)%13,66+f*34,2,6,'#fff8c8b0')}halo(ctx,120,101,58,'#ffb040',.45+.12*Math.sin(t*8),14)}
 if(n===42){const f=(t*1.1)%2.6;if(f<.8){halo(ctx,153,48.5,18,'#ffb060',.5+Math.random()*.5);for(let i=0;i<9;i++){const e=(f*1.7+i/9)%1;ctx.globalAlpha=1-e;box(153+(acaso50(i)-.5)*34*e,48.5+e*e*44,1.5,2,'#ffe0a0')}ctx.globalAlpha=1}else halo(ctx,153,48.5,8,'#ff9a4a',.5);halo(ctx,73,98,13,'#ff8a3a',.5+.2*Math.sin(t*11));halo(ctx,177,93,16,'#ff8a3a',.5+.2*Math.sin(t*9+2))}
 if(n===32){for(const [a,b] of [[58,112],[132,187]])for(let k=0;k<2;k++){const s=Math.floor(t*13)+k*31+a,ps=[];for(let i=0;i<=9;i++)ps.push([a+(b-a)*i/9,46+k*9*Math.sin(i/9*Math.PI)+(i%9?(acaso50(s+i)-.5)*15:0)]);traco(ps,k?'#7fa8ff88':'#b9ceffcc',k?.6:.9)}for(const x of [48,121,198]){const f=(t*.8+x)%1;halo(ctx,x,86-f*54,13,'#9fc0ff',.7*Math.sin(f*Math.PI),5)}}
 if(n===35){ctx.save();ctx.beginPath();ctx.rect(80,25,70,59);ctx.clip();ctx.lineCap='round';for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(118.3,72.7,29.5,40.6,0,t*2.4+i*Math.PI,t*2.4+i*Math.PI+.8);ctx.lineWidth=2;ctx.strokeStyle='#ffe6ff';ctx.stroke()}ctx.restore();halo(ctx,113,72,32,'#ff79ce',.22+.08*Math.sin(t*3),36)}
 if(n===19){for(let i=0;i<7;i++){const a=.16+.16*Math.sin(t*5+i*1.9);ctx.globalAlpha=Math.max(0,a);box(96+i*7.6,28,3,52,'#ffd0d0')}ctx.globalAlpha=1;halo(ctx,121,56,40,'#ff4a5a',.28+.12*Math.sin(t*2.3),44)}
 if(n===22)halo(ctx,121,33,30,'#ff79ff',.28+.14*Math.sin(t*2))
 if(n===28)globo50(ctx,121,81,19,21.5,t,'#ffe98a');if(n===44)globo50(ctx,120.6,39,17,20,t,'#ffe98a');if(n===27)globo50(ctx,120,74,14.5,16,t,'#ffe0a0')
 if(n===46){for(let i=0;i<14;i++){const a=acaso50(i)*6.28,r=Math.sqrt(acaso50(i*3)),f=Math.sin(t*(2+acaso50(i*7)*3)+i*3);if(f>.3)halo(ctx,119+Math.cos(a)*r*29,33+Math.sin(a)*r*17,3.5,'#e0fff4',f)}for(let i=0;i<3;i++){const f=(t*.35+i/3)%1;ctx.globalAlpha=.4*Math.sin(f*Math.PI);ctx.beginPath();ctx.ellipse(120,92-f*84,50,7,0,0,7);ctx.strokeStyle='#8dffd8';ctx.lineWidth=1.2;ctx.stroke()}ctx.globalAlpha=1}
 if(n===43)for(let i=0;i<7;i++){const f=(t*.22+i/7)%1;halo(ctx,120+11*Math.sin(f*7.4+2.6),84-f*80,4,'#fff0e0',.8*Math.sin(f*Math.PI))}
 if(n===17){bolhas50(ctx,36,42,9,28,t,5,'#d0ffd8');bolhas50(ctx,67,48,17,13,t,6,'#d0ffd8');halo(ctx,40.5,64,14,'#5dff7a',.35+.15*Math.sin(t*3));halo(ctx,75.6,54,16,'#5dff7a',.3+.15*Math.sin(t*2.4))}
 if(n===31){for(let i=0;i<9;i++){ctx.globalAlpha=.18+.16*Math.sin(t*4+i*1.3);box(82+i*3.4,66,1.4,33,'#fff29a')}ctx.globalAlpha=1;const f=(t*.7)%1;box(83+f*28,64,2,36,'#ff5a4a99');halo(ctx,97,58,8,'#ff4a3a',Math.sin(t*5)>0?.8:.2)}
 if([16,20,24].includes(n))for(let i=0;i<9;i++){const [x,y,w,h]=n===20?[62,48,128,12]:n===24?[62,80,110,18]:[14,58,212,14];if(Math.sin(t*(1+acaso50(i))+i*5)>.6)box(x+acaso50(i*3)*w,y+acaso50(i*7)*h,1.6,1.6,'#ffe9a8bb')}
 if(n===40){halo(ctx,194,67,15,'#a8f0ff',.45+.2*Math.sin(t*2));for(let i=0;i<4;i++){const f=(t*.09+i/4)%1;halo(ctx,100+f*70,96-3*Math.sin(f*6),24,'#a8d8ff',.22*Math.sin(f*Math.PI),9)}}
 if(n===6)for(let i=0;i<8;i++){const f=(t*.16+i/8)%1;halo(ctx,45+i*21,112-f*70,2.4,'#e8ffb0',.7*Math.sin(f*Math.PI))}
 ctx.globalCompositeOperation='source-over'
 if(n===24){const a=Math.floor(t)*Math.PI/30;traco([[120.6-Math.sin(a)*4,48.5+Math.cos(a)*4.8],[120.6+Math.sin(a)*15,48.5-Math.cos(a)*18]],'#b3262e',.9);ctx.beginPath();ctx.arc(120.6,48.5,1.4,0,7);ctx.fillStyle='#542521';ctx.fill()}
 ctx.restore()
}
function bolhas50(ctx,x,y,w,h,t,q,c){for(let i=0;i<q;i++){const f=(t*(.25+.3*acaso50(i))+acaso50(i*5))%1;ctx.globalAlpha=.8*Math.sin(f*Math.PI);ctx.beginPath();ctx.arc(x+2+acaso50(i*3)*(w-4)+Math.sin(t*3+i)*.8,y+h*(1-f),.7+acaso50(i*7),0,7);ctx.strokeStyle=c;ctx.lineWidth=.7;ctx.stroke()}ctx.globalAlpha=1}
function sinal50(ctx,x,y,t,c){halo(ctx,x,y,8,c,.6+.4*Math.sin(t*4));for(let k=0;k<3;k++){const f=(t*.55+k/3)%1;ctx.globalAlpha=(1-f)*.75;ctx.beginPath();ctx.arc(x,y,4+f*22,-1.25,.15);ctx.strokeStyle=c;ctx.lineWidth=1.3;ctx.stroke()}ctx.globalAlpha=1}
function globo50(ctx,x,y,rx,ry,t,c){halo(ctx,x,y,rx*1.7,c,.26+.08*Math.sin(t*2),ry*1.6);for(let k=0;k<3;k++){const a=Math.cos(t*.7+k*Math.PI/3);ctx.globalAlpha=.25+.45*Math.abs(a);ctx.beginPath();ctx.ellipse(x,y,Math.abs(a)*rx,ry,0,0,7);ctx.strokeStyle=c;ctx.lineWidth=1;ctx.stroke()}ctx.globalAlpha=1}
function turbina50(ctx,x,y,rx,ry,cubo,q,pas){
 ctx.save();ctx.beginPath();ctx.rect(0,0,240,126);ctx.ellipse(cubo[0],cubo[1],cubo[2],cubo[3],0,0,7);ctx.clip('evenodd');ctx.beginPath();ctx.rect(0,0,240,101);ctx.clip()
 ctx.translate(x,y);ctx.scale(1,ry/rx);ctx.rotate(q);ctx.globalCompositeOperation='color-dodge';ctx.fillStyle='#8a8a8a';ctx.globalAlpha=.6
 for(let i=0;i<pas;i+=2){ctx.beginPath();ctx.arc(0,0,rx,i*2*Math.PI/pas,(i+.9)*2*Math.PI/pas);ctx.arc(0,0,rx*.45,(i+.9)*2*Math.PI/pas,i*2*Math.PI/pas,true);ctx.fill()}
 ctx.restore();halo(ctx,x,y,rx*1.5,'#ff8a3a',.25+.06*Math.sin(q*3),ry*1.3)
}
// Água-viva, polvo e vírus: a própria pintura ondula, em faixas de um pixel.
function ondula50(ctx,n,t){
 const img=scenes30[1],w=img.width/4,h=img.height/6,sx=w*(n%4)+3,sy=h*Math.floor(n%24/4)+5,kx=(w-6)/240,ky=(h-10)/126
 for(const [x,y,l,a,m,v] of [[32,30,38,60,1.6,2],[99,27,48,64,1.5,1.7],[179,34,35,50,.7,1.2]])for(let i=0;i<a;i++){const f=Math.sin(i/a*Math.PI),d=Math.sin(t*v+i*.16)*m*f;ctx.drawImage(img,sx+(x+2)*kx,sy+(y+i)*ky,(l-4)*kx,ky,x+2+d,y+i,l-4,1.06)}
}
