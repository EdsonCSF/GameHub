// Entradas e saídas do Nico. O quadro da corrida depende da distância, como dentro da fase: o pé não desliza.
const corre50=(px,escala)=>Math.abs(px)/(6*escala/1.5)
// anda de a até b em tempo 0–1, com arranque e freada curtos
const vai50=v=>{v=clamp31(v);const a=.18;return v<a?v*v/(2*a*(1-a)):v>1-a?1-(1-v)**2/(2*a*(1-a)):(v-a/2)/(1-a)}
const CHEGA50=100
const startBase50=start
start=function(...a){const r=startBase50(...a);x=CHEGA50;return r}
const entradaBase50=enterRoom
enterRoom=function(X,Y){
 if(!tem45('elevador-cabine')||!tem45('elevador-porta')||!tem45('elevador-moldura'))return entradaBase50(X,Y)
 const s=passou48(),ab=s<.42?smooth31(s/.42):1-smooth31((s-1.12)/.3),some=1-clamp31((s-1.42)/.28),m=clamp31((s-.42)/.68),d=48*vai50(m),fora=clamp31((s-.3)/.16),frente=clamp31((s-.1)/.36),k=1.3+.2*frente
 g.save();g.beginPath();g.rect(X-2,Y,242,125);g.clip();g.globalAlpha=some
 const daRua=!sector&&!special
 vao45(X+52,Y+125,.86,ab,daRua,()=>{if(fora<=0&&!porta51(0,frente*3,0,-5+2*frente,k/.86))sprite31('nico_idle',0,-4,s*5,1,1.42/.86)})
 rect(X+27,Y+30,50,12,'#02060f','#5dffa4');txt(daRua?'ENTRADA':floorCode(),X+52,Y+36.500,daRua?8.500:10,'#5dffa4')
 g.save();g.globalCompositeOperation='screen';const q=g.createLinearGradient(X+50,0,X+200,0);q.addColorStop(0,'#ffcf7a88');q.addColorStop(1,'transparent');g.globalAlpha=.6*ab*some;g.fillStyle=q;g.beginPath();g.moveTo(X+92,Y+60);g.lineTo(X+205,Y+125);g.lineTo(X+40,Y+125);g.fill();g.restore()
 g.globalAlpha=1
 if(fora>0&&!(m<=0&&porta51(0,frente*3,X+52,Y+125-3.500*(1-frente),k)))sprite31(m>0&&m<1?'nico_run':'nico_idle',X+52+d,Y+125-3.500*(1-fora),m>0&&m<1?corre50(d,1.5):s*5,1,k)
 g.restore()
}
const RUA50=4100
// Para a rua, a cabine desce o prédio inteiro. Para o próximo andar, sobe. Para o 2S secreto, desce.
const altura52=()=>2+novos53(level)+Number(fighting())
const viagem52=()=>route==='parte'?1.1:toStreet()?2+.45*altura52():2
const TREM50=()=>2300+viagem52()*1000
const naRua52=()=>mode==='trip'&&toStreet()&&performance.now()-tripStart>TREM50()
trajetoElevador40=(b=>function(ms,s){
 if(!tem45('cabine-grande')||!tem45('poco'))return b(ms,s)
 const R=viagem52(),F=.95+R,rua=toStreet(),desce=rua||route==='secret',voltas=rua?4+2*altura52():4,ida=smooth31((s-.95)/R),vel=s>.95&&s<F?Math.sin((s-.95)/R*Math.PI):0,cx=480,W=216,H=296,topo=122,piso=topo+H
 // 156 + múltiplo de 180: o andar vizinho para sempre na altura do piso da cabine
 const desl=156+(desce?ida:1-ida)*180*voltas,chao=2+(desce?voltas:0),treme=quiet?0:Math.sin(s*70)*1.6*vel+(s>F&&s<F+.25?Math.sin(s*90)*4*(1-(s-F)/.25):0)
 rect(0,0,960,530,'#050917')
 for(let i=-1;i<5;i++){const y=60+i*180-desl%180,k=i+Math.floor(desl/180);for(const [X,o] of [[-10,0],[640,3]]){const l=wings[level-1],fim=o===3&&k===chao&&s>1.5;corte37(fim?route==='parte'?chegaB55():rua?predios52[level].L:salaDe37(level,route==='boss'?3:route.startsWith('andar')?'a'+route.slice(5):route==='secret'||!sector?1:2):l[Math.abs(k*2+o)%l.length],X,y,330,162,level);rect(X,y,330,162,s<.8||s>F+.15?'#04081a58':'#04081a80');rect(X-4,y+162,338,18,'#2c2a55');rect(X-4,y+162,338,3,'#7f80b4')}}
 for(let y=-((desl*1.6)%530);y<530;y+=530)g.drawImage(kit40.poco,312,y,336,530.500)
 const parado=s<.95||s>F;if(parado)for(const u of [312,cx+W/2])rect(u,piso+4,cx-W/2-312,8,'#5a5c96','#23244a')
 const entra=clamp31(s/.62),passo=clamp31((s-F-.15)/.32),sai=clamp31((s-F-.45)/.8),px=s<1?cx-260*(1-vai50(entra)):cx+300*vai50(sai),andando=s<1?entra<1:sai>0&&sai<1,dentro=!andando&&s>.62&&passo<=0
 const nico=()=>{const k=dentro?3:3.1,y=dentro?piso-10:piso+4;if(!dentro){g.beginPath();g.ellipse(px,piso+5,32,5,0,0,7);g.fillStyle='#01040d99';g.fill()}if(!(passo>0&&sai<=0&&porta51(0,passo*4,px,piso-10+14*passo,3+.1*passo)))sprite31(andando?'nico_run':'nico_idle',px,y,andando?corre50(px-(s<1?cx-260:cx),k):s*6,1,k+(quiet?0:.05*vel))}
 g.save();g.translate(0,treme)
 const e=.3803,ix=199*e,iy=1140*e
 rect(cx-3,-20,2,120,'#a9bdd4');rect(cx+3,-20,2,120,'#a9bdd4')
 g.drawImage(kit40['cabine-grande'],cx-W/2-ix,topo+H-iy,976*e,1256*e)
 g.save();g.beginPath();g.rect(cx-W/2,topo,W,H);g.clip();if(dentro)nico()
 const ab=s<1?1-smooth31((s-.62)/.3):smooth31((s-F)/.28)
 for(const d of [-1,1]){const x0=d<0?cx-W/2-ab*(W/2-6):cx+ab*(W/2-6);rect(x0,topo,W/2,H,'#7fd8e82b');rect(d<0?x0+W/2-5:x0,topo,5,H,'#9fa6d0');rect(x0,topo+140,W/2,4,'#9fa6d0');linha40([[x0+18,topo+H],[x0+80,topo]],'#ffffff26',14)}
 if(vel>.1)for(let i=0;i<3;i++){const v=(s*760+i*150)%450,y=desce?topo+H-v:topo-26+v;g.globalAlpha=.2*vel;rect(cx-W/2,y,W,26,'#fff4c9')}
 g.restore();g.globalAlpha=1
 if(vel>.35&&!quiet)for(let i=0;i<22;i++){const q=(s*3.300+i*.21)%1;g.globalAlpha=1-q;rect((i%2?350:608)+(i%2?1:-1)*q*26*(i%3),desce?topo+H-q*110:topo+q*110,3,8,i%3?'#ffd76b':'#ff8a3c')}
 g.globalAlpha=1;g.restore();if(!dentro)nico()
 const de=floorCode(),para=rua?'Térreo':destination(),chegou=s>F-.05,cor=chegou?'#5dffa4':'#ffb84f',h52=altura52(),rot=rua?floorAt(level,Math.round(h52*(1-ida))):ida<.5?de:para;plate33(692,22,150,62,'#0b0d18f2',cor);txt(rot,752,54,Math.min(30,92/(rot.length*.6)),cor)
 for(let i=0;i<2;i++){const w=desce?1:-1,y=48+(i-.5)*13+(vel>0?((s*30)%6-3)*w:0);linha40([[808,y-4*w],[817,y+4*w],[826,y-4*w]],chegou?'#1f4a37':cor,4)}
 plate33(300,466,360,54,'#050c20ee',palettes[level-1]);txt(site(level),480,484,14,'#a9c6ea');txt(chegou?para+' · chegou':de+'  ›  '+para,480,505,17,'white')
})(trajetoElevador40)
trajetoRua40=function(ms,s){
 const base=418,dist=760,v=clamp31((s-.45)/2.75),f=vai50(v),b=Math.min(2,Math.floor(level/8)),anda=v>0&&v<1,n2=Math.min(23,level+1)
 // mundo: Nico vai da porta de um prédio à do outro. A câmera só acompanha.
 const andou=dist*f,tela=215+265*smooth31(andou/330),cam=215+andou-tela,k=2.35,A=150-cam,B=150+dist-cam
 ceu40(b,ms,cam)
 for(const [i,w] of [[0,372],[1,625],[2,1135],[3,1345]]){const X=w-cam,H=150+i*47%90;if(X>-190&&X<990){rect(X,base-H,170,H,'#1b1b3d');rect(X-4,base-H-7,178,7,'#34345f');for(let u=12;u<150;u+=28)for(let q=14;q<H-46;q+=27)rect(X+u,base-H+q,16,15,(u+q*3+i)%5<2?'#ffcf7a':'#11122c');rect(X+12,base-32,146,32,'#111230');rect(X+20,base-26,58,20,['#ff62d0','#43fff9','#ffb84f','#8d6bff'][i]);txt(['BAR','LIVROS','CAFÉ','RÁDIO'][i],X+49,base-15,13,'#0a0a20')}}
 for(const [n,X] of [[level,A],[n2,B]])if(X>-260&&X<1000)fachada40(n,X-30,base,190,kit40.portarias?68:82,ms/1000,false)
 for(let i=0;i<8;i++){const X=60+i*215-cam;if(X>-60&&X<1000)poste40(X,base+14)}
 rua40(ms,base,cam,3)
 if(kit40.mobiliario)for(let i=0;i<9;i++){const X=170+i*138-cam;if(X>-90&&X<1050)movel45([5,1,2,6,3,4,5,7,2][i],X,base+15,[118,120,120,122,120,122,118,128,120][i])}
 // sai pela porta e, no fim, entra na outra
 const saiu=smooth31(s/.42),entra=smooth31((s-3.3)/.5),perto=saiu*(1-entra),e=1.85+(k-1.85)*perto,y=base+3+11*perto
 g.save();g.globalAlpha=Math.min(1,s/.2)*(1-clamp31((s-3.55)/.3));g.beginPath();g.ellipse(tela,y,25*e/k,5,0,0,7);g.fillStyle='#01030a99';g.fill();if(anda||!porta51(v>0?1:0,v>0?entra*4:s/.45*4,tela,y,e))sprite31(anda?'nico_run':'nico_idle',tela,y,anda?corre50(andou,k):s*6,1,e);g.restore()
 if(anda&&!quiet)for(let i=0;i<7;i++){const q=(s*2.4+i/7)%1;g.globalAlpha=(1-q)*.8;rect(tela-14-q*34-i%3*5,base+11-Math.sin(q*3.1)*(7+i%4*3),2.5,2.5,'#bfeaff')}
 g.globalAlpha=1;if(!quiet)rain(ms)
 letreiro40('PRÓXIMO DESTINO',site(n2),palettes[n2-1])
}
journey=function(t){
 const rua=toStreet(),e=t-tripStart,T=TREM50(),fora=rua&&e>=T,q=fora?e-T:e,dur=fora?RUA50:T
 zones=[];g.save();fora?trajetoRua40(t,q/1000):trajetoElevador40(t,q/1000);g.restore()
 g.globalAlpha=1;const some=q<260?1-q/260:q>dur-320?(q-dur+320)/320:0;if(some>0)rect(0,0,960,530,'rgba(2,4,14,'+Math.min(1,some)+')')
 // o primeiro toque pula a descida, o segundo pula a rua
 plate33(806,484,146,38,'#0b1834ea','#4a78a4');txt('Pular ›',879,503,15,'white');zones.push([780,470,180,60,()=>{if(rua&&performance.now()-tripStart<T){tripStart=performance.now()-T;if(viagemSom45){viagemSom45.stop();viagemSom45=null}}else leaveFloor()}])
 if(e>=(rua?T+RUA50:T))return leaveFloor()
}
