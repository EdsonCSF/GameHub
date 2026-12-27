// Border Shooter Duel 0.30 • third batch of parts. Ids 115–190 are permanent:
// hulls 115–126, cannons 127–138, pilots 139–146, paint 147–158, engines 159–166, armor 167–174, cores 175–182, radars 183–190.
// The painted art arrives later. When a sheet lands, put its file in this folder and turn its flag to true: nothing else changes.
const lote=(()=>{
 const sheets={cascos3:false,canhoes3:false,equipe3:false,modulos3:false,modulos4:false}
 const span=(a,n)=>Array.from({length:n},(_,i)=>a+i),hullIds=span(115,12),gunIds=span(127,12),pilotIds=span(139,8),paintIds=span(147,12),motorIds=span(159,8),armorIds=span(167,8),coreIds=span(175,8),radarIds=span(183,8)
 // name, text, price, life %, speed %, resistance %, attack %, look until the art lands: [cell, paint]
 const H=[['Tatu','Casco arredondado e confiável',220,122,104,12,0,[2,154]],['Javali','Avança sem medo',400,134,102,14,6,[4,150]],['Gavião','Leve e agressivo',630,138,118,14,11,[1,157]],['Rinoceronte','Placa frontal reforçada',860,194,96,25,10,[14,149]],
  ['Escorpião','Pequeno no alvo, grande no dano',1380,205,132,25,31,[20,147]],['Pantera','O casco dos fugitivos',1680,208,203,24,30,[13,95]],['Cruzado','Blindagem de cerimônia',2000,240,118,36,30,[19,152]],['Dragonete','Escamas forjadas em combate',2550,262,138,35,54,[21,153]],
  ['Behemoth','Uma fortaleza sobre esteiras',3200,330,110,41,48,[12,148]],['Relâmpago','Some antes do disparo chegar',3800,300,235,36,58,[9,156]],['Cidadela','Quase impossível de derrubar',4500,385,120,44,60,[16,158]],['Supremo','O auge da fronteira',5500,405,215,46,80,[22,151]]]
 // name, text, price, attack %, critical %, style, [damage, gap, shots, speed], [cell, paint], [sound, pitch]
 const G=[['Rebite','Pregos rápidos • Chance de crítico',200,122,10,0,[4,.16,1,980],[0,149],['tiro-arpao',1.35]],['Tesoura','Dois cortes de plasma • Chance de crítico',420,160,14,1,[2.6,.2,2,1000],[1,157],['tiro-lamina',1.2]],['Cobra','Míssil sinuoso • Chance de crítico',570,196,18,4,[9,.42,1,700],[4,150],['tiro-vespa',1.2]],['Falcão','Precisão mortal • Chance de crítico',840,232,22,10,[12,.4,1,1500],[10,153],['tiro-longo-alcance',1.15]],
  ['Coral','Lanças geladas • Chance de crítico',1200,275,29,7,[5.6,.2,1,960],[19,155],['tiro-geada',.85]],['Cometa','Leque de estilhaços • Chance de crítico',1600,325,35,9,[3.6,.28,3,880],[9,152],['tiro-dispersor',1.2]],['Trovão','Carga que salta entre tiros • Chance de crítico',1950,355,41,5,[8,.25,1,860],[17,156],['tiro-ion',.8]],['Víbora','Veneno concentrado • Chance de crítico',2400,395,47,8,[6.4,.25,1,880],[20,151],['tiro-peste',1.25]],
  ['Titânio','Projétil maciço',3500,740,10,0,[14,.42,1,900],[16,148],['tiro-morteiro',.9]],['Boreal','Feixe que rasga o céu',4200,810,20,3,[8.5,.46,1,0],[21,155],['tiro-gauss',1.15]],['Eclipse','Discos de sombra pelas paredes',5000,880,30,6,[5,.46,2,780],[13,158],['tiro-serra',.75]],['Infinito','Três disparos perfeitos',6200,960,52,11,[5.5,.22,3,920],[11,151],['tiro-convergente',1.15]]]
 // name, text, price, life, attack, reflected, charge
 const P=[['Cadu','Aprendiz de mecânico',320,9,6,0,8],['Mel','Ataca primeiro, pergunta depois',700,16,16,20,12],['Akira','Estrategista do especial',1170,24,20,30,33],['Bruna','Ninguém passa por ela',1500,40,20,35,24],['Igor','Artilheiro veterano',1950,34,30,55,36],['Valentina','Devolve tudo em dobro',2600,42,40,130,42],['Nilo','Gênio dos especiais',3400,52,46,80,62],['Estela','Lenda viva da fronteira',4500,64,60,110,75]]
 const skins=[['Tigre',1000,16],['Digital',1150,17],['Ouro',1300,18],['Circuito',1500,19],['Escamas',1700,20],['Galáxia',1900,21],['Xadrez',2150,22],['Arco-íris',2400,23],['Aurora',2700,24],['Relâmpago',3000,26],['Diamante',3500,28],['Lava',4000,30]]
 // Four new slots. Each part gives two numbers, and each level adds a tenth of them.
 const kinds=[
  {tab:8,name:'Motor',stats:['Velocidade','Carga do especial'],keys:['mov','charge'],ids:motorIds,top:[40,48],items:[['Pistão',180,5,0],['Turbina',380,6,8],['V8',620,13,8],['Elétrico',860,12,16],['Foguete',1300,22,16],['Fusão',1900,20,28],['Iônico',2800,32,30],['Antimatéria',4200,38,45]]},
  {tab:9,name:'Blindagem',stats:['Vida','Resistência'],keys:['life','res'],ids:armorIds,top:[64,11],items:[['Chapa',200,8,0],['Rebitada',420,9,2],['Composta',680,18,2],['Reativa',900,16,4],['Cerâmica',1400,30,4],['Titânica',2000,28,7],['Cristalina',2900,46,7],['Nanofibra',4400,60,10]]},
  {tab:10,name:'Núcleo',stats:['Ataque','Crítico'],keys:['atk','crit'],ids:coreIds,top:[44,18],items:[['Bateria',220,5,0],['Bobina',460,6,3],['Reator',700,12,3],['Plasma',940,11,6],['Fóton',1450,19,6],['Estelar',2100,18,10],['Quântico',3000,30,11],['Supernova',4600,40,16]]},
  {tab:11,name:'Radar',stats:['Créditos','Experiência'],keys:['cred','xp'],ids:radarIds,top:[48,48],items:[['Antena',150,6,0],['Rádio',340,7,8],['Sonar',560,14,8],['Satélite',800,13,16],['Farol',1250,24,16],['Oráculo',1800,22,28],['Constelação',2600,36,30],['Onisciente',3800,45,45]]}]
 const help=['Deixa o tanque ágil e carrega o especial','Aguenta mais golpes','Aumenta todo o dano','Aumenta o que você ganha por duelo']
 const kindOf=id=>kinds.find(k=>k.ids.includes(id)),module=id=>{const k=kindOf(id);return k&&k.items[id-k.ids[0]]}
 const tables={hull:{},gun:{},pilot:{},paint:{}},items=[]
 H.forEach(([n,t,c,...v],i)=>{items[hullIds[i]]=[n,t,c];tables.hull[hullIds[i]]=[c,...v.slice(0,4)]})
 G.forEach(([n,t,c,a,k],i)=>{items[gunIds[i]]=[n,t,c];tables.gun[gunIds[i]]=[c,a,k]})
 P.forEach(([n,t,c,...v],i)=>{items[pilotIds[i]]=[n,t,c];tables.pilot[pilotIds[i]]=[c,...v]})
 // Paint also brings sponsors: a few more credits per duel.
 ;[0,1,2,3,4,5,6,7].forEach(i=>tables.paint[30+i]=[[0,75,90,105,120,150,180,220][i],i]);[0,1,2,3,4,5,6,7].forEach(i=>tables.paint[88+i]=[[500,550,600,660,720,780,840,900][i],8+i])
 skins.forEach(([n,c,v],i)=>{items[paintIds[i]]=[n,'Camuflagem especial',c];tables.paint[paintIds[i]]=[c,v]})
 kinds.forEach((k,j)=>k.items.forEach(([n,c],i)=>items[k.ids[i]]=[n,help[j],c]))
 // The duel tables grow at the end, so rivals keep their own indexes.
 H.forEach(([,,,life,mov,res])=>{atos.bodies.push([life,mov]);atos.res.push(Math.min(20,Math.round(res/2)))})
 G.forEach(([,,,,,style,b])=>{atos.barrels.push(b);atos.styles.push(style)})
 const hull=i=>H[i-24]?.[7],gun=i=>G[i-24]?.[7],sounds=G.map(v=>v[8])
 const late=id=>id>=115&&(items[id]?.[2]||0)>=1000
 function register(){
  mix.add(sounds)
  if(sheets.modulos3)art3=art('modulos3');if(sheets.modulos4)art4=art('modulos4');if(sheets.equipe3)crew3=art('equipe3')
  items.forEach((v,id)=>storeItems[id]=v);ids[0].push(...hullIds);ids[1].push(...gunIds);if(sheets.equipe3)ids[2].push(...pilotIds);ids[3].push(...paintIds)
  for(const id in tables.paint){storeItems[id][2]=tables.paint[id][0];storeItems[id][1]=+id===30?'A cor de fábrica do casco':'Camuflagem do casco • Patrocínio em créditos'}
 }
 // Runs after shields join the catalogue. Tab 7 belongs to the specials screen.
 function slots(){ids[7]=[];kinds.forEach(k=>ids[k.tab]=k.ids);for(let i=8;i<12;i++)if(!ids[i].includes(eq[i])||!owned.includes(eq[i]))eq[i]=-1}

 // --- Paint ---------------------------------------------------------------------
 // Textures made by code. Each one is a 210 px square that wraps the armor.
 const book=new Map(),noise=i=>(Math.sin(i*127.1+3.7)*43758.5453%1+1)%1
 function texture(id){
  if(book.has(id))return book.get(id)
  const t=document.createElement('canvas');t.width=t.height=210;const a=t.getContext('2d'),TAU=Math.PI*2
  const fill=(...c)=>{const f=a.createLinearGradient(0,0,150,210);c.forEach((v,i)=>f.addColorStop(c.length>1?i/(c.length-1):0,v));a.fillStyle=f;a.fillRect(0,0,210,210)}
  const poly=(c,...p)=>{a.fillStyle=c;a.beginPath();for(let i=0;i<p.length;i+=2)a.lineTo(p[i],p[i+1]);a.closePath();a.fill()}
  const blobs=(c,n,z,s)=>{for(const [k,color] of c.entries()){a.fillStyle=color;for(let i=0;i<n;i++){const u=noise(i*3+k*41+s)*210,v=noise(i*7+k*13+s)*210,r=z*(.6+noise(i+k*9+s));a.beginPath();for(let j=0;j<9;j++){const q=j*TAU/9,l=r*(.65+.6*noise(j*5+i*11+k+s));a.lineTo(u+Math.cos(q)*l*1.35,v+Math.sin(q)*l)}a.fill()}}}
  const zig=(u,v,l,c,w,s)=>{a.strokeStyle=c;a.lineWidth=w;a.lineJoin='round';a.beginPath();a.moveTo(u,v);for(let i=1;i<=l;i++)a.lineTo(u+(noise(i+s)-.5)*60+i*6,v+i*24);a.stroke()}
  const hex=(z,fn)=>{for(let r=0;r*z*1.5<240;r++)for(let q=0;q*z*1.74<240;q++){const u=q*z*1.74+(r%2?z*.87:0),v=r*z*1.5;a.beginPath();for(let j=0;j<6;j++)a.lineTo(u+Math.cos(j*TAU/6+.524)*z*.94,v+Math.sin(j*TAU/6+.524)*z*.94);a.closePath();fn(u,v,r*9+q)}}
  const flame=(c,h,n,s)=>{a.fillStyle=c;a.beginPath();a.moveTo(0,210);for(let i=0;i<=n;i++){const u=i*210/n;a.quadraticCurveTo(u-105/n,210-h*(.35+noise(i+s)*.2),u,210-(i%2?h*(.75+.35*noise(i*3+s)):h*.3))}a.lineTo(210,210);a.fill()}
  const look={
   31(){fill('#ff3b30','#a80f1b');poly('#fff4ee',84,0,98,0,98,210,84,210);poly('#fff4ee',112,0,126,0,126,210,112,210)},
   32(){fill('#0b5fd0','#1cc8ff');a.lineWidth=9;for(let i=0;i<9;i++){a.strokeStyle=i%2?'#c9f6ff':'#0a3f9e';a.beginPath();for(let u=0;u<=210;u+=6)a.lineTo(u,i*26+9*Math.sin(u*.06+i));a.stroke()}},
   33(){fill('#7b2ff0','#4a1599');for(let i=0;i<26;i++){const u=noise(i)*210,v=noise(i*5)*210,z=22+noise(i*3)*34;poly(['#b98bff','#9150f5','#5a1fbd','#dcc3ff'][i%4],u,v-z,u+z*.6,v,u,v+z*.7,u-z*.5,v+z*.1)}},
   34(){fill('#2fae55','#1f7d3f');blobs(['#165c2e','#63d873','#0e3d20'],9,20,1)},
   35(){fill('#ffb300','#ff7a00');for(let i=0;i<16;i+=2)poly('#fff0a0',105,105,105+Math.cos(i*TAU/16)*220,105+Math.sin(i*TAU/16)*220,105+Math.cos((i+1)*TAU/16)*220,105+Math.sin((i+1)*TAU/16)*220)},
   36(){fill('#f4fbff','#cfe3f2');blobs(['#9fb8cc','#ffffff','#7d95ab'],8,19,5)},
   37(){fill('#3a4452','#1d242e');for(let i=0;i<14;i++)for(let j=0;j<14;j++){a.fillStyle=(i+j)%2?'#59677a':'#12171e';a.fillRect(i*15,j*15,14,7);a.fillStyle=(i+j)%2?'#222b36':'#46536a';a.fillRect(i*15,j*15+7.5,14,7)}},
   88(){fill('#ff2fa8','#b3127a');for(let i=0;i<9;i++)poly('#2a0b33',0,i*28-10,70,i*28+14,140,i*28-8,210,i*28+12,210,i*28+20,140,i*28+4,70,i*28+26,0,i*28)},
   89(){fill('#10b9a6','#0b6e78');hex(19,(u,v,i)=>{a.fillStyle=['#36e6cf','#0f8f8c','#aafff2','#14a99a'][i%4];a.fill()})},
   90(){fill('#a7f030','#5da714');for(let i=0;i<12;i++){const s=i%2?1:-1,v=i*19;poly('#16240a',s>0?0:210,v,s>0?76+noise(i)*34:134-noise(i)*34,v+13,s>0?0:210,v+15)}},
   91(){fill('#c8733a','#7b3d1b');blobs(['#8a4722','#e79a5e','#5c2b12'],14,9,9);a.strokeStyle='#4d2410';a.lineWidth=3;for(let i=1;i<4;i++){a.beginPath();a.moveTo(0,i*53);a.lineTo(210,i*53);a.moveTo(i*53,0);a.lineTo(i*53,210);a.stroke()}},
   92(){fill('#2a1fb0','#4b46d8','#16105e');for(let i=0;i<90;i++){a.fillStyle=i%5?'#ffffff':'#8fd0ff';a.beginPath();a.arc(noise(i)*210,noise(i*7)*210,.8+noise(i*3)*2,0,TAU);a.fill()}},
   93(){fill('#2b1015','#5a1a20');flame('#ff4b2d',190,9,1);flame('#ff9a3c',140,8,5);flame('#ffe07a',84,7,9)},
   94(){fill('#e2c48c','#c9a469');blobs(['#a98250','#f3e0b8','#8a6438'],8,20,13)},
   95(){fill('#1a1d28','#0c0e14');for(let i=0;i<22;i++){const u=noise(i)*210,v=noise(i*5)*210,z=18+noise(i*3)*26;poly(['#3a3f55','#242838','#5a6180','#10121a'][i%4],u,v-z,u+z*.7,v,u,v+z*.6,u-z*.6,v+z*.1)}},
   147(){fill('#ff9a1f','#e8690a');for(let i=0;i<13;i++){const s=i%2?1:-1,v=i*17-4;poly('#1a0f08',s>0?0:210,v,s>0?60+noise(i)*50:150-noise(i)*50,v+11,s>0?0:210,v+14)}},
   148(){const c=['#5b6b7c','#8396a8','#2f3b49','#b7c5d2'];for(let i=0;i<21;i++)for(let j=0;j<21;j++){a.fillStyle=c[Math.floor(noise(Math.floor(i/1.6)*13+Math.floor(j/1.6)*7+(i*j%3))*4)];a.fillRect(i*10,j*10,10,10)}},
   149(){fill('#fff3a8','#f5b921','#a86a08','#ffe27a','#c98512');a.globalAlpha=.5;for(let i=0;i<8;i++)poly('#fffbe0',i*34-20,0,i*34-8,0,i*34-68,210,i*34-80,210);a.globalAlpha=1},
   150(){fill('#0d5f46','#06352c');a.strokeStyle='#4dffb0';a.lineWidth=3;for(let i=0;i<17;i++){const u=Math.round(noise(i)*14)*15,v=Math.round(noise(i*5)*14)*15,l=30+noise(i*3)*50,s=i%2?1:-1;a.beginPath();a.moveTo(u,v);a.lineTo(u+l*s,v);a.lineTo(u+(l+16)*s,v+16);a.lineTo(u+(l+16)*s,v+40);a.stroke();a.fillStyle='#d5ffec';a.beginPath();a.arc(u,v,4.5,0,TAU);a.fill()}},
   151(){fill('#1a8a4a','#0b4a2a');for(let r=14;r>=0;r--)for(let q=0;q<12;q++){const u=q*20+(r%2?10:0),v=r*15;a.fillStyle=(r+q)%3?'#2fbf62':'#8dff7a';a.strokeStyle='#063018';a.lineWidth=2.5;a.beginPath();a.arc(u,v,12,0,Math.PI);a.fill();a.stroke()}},
   152(){fill('#12062e','#4a1a86','#0a1c4e');for(const [u,v,z,c] of [[60,70,90,'#ff4fc3'],[150,140,95,'#35b8ff'],[110,40,70,'#a35bff']]){const f=a.createRadialGradient(u,v,0,u,v,z);f.addColorStop(0,c);f.addColorStop(1,c+'00');a.fillStyle=f;a.fillRect(0,0,210,210)}for(let i=0;i<70;i++){a.fillStyle='#ffffff';a.beginPath();a.arc(noise(i)*210,noise(i*7)*210,.7+noise(i*3)*1.8,0,TAU);a.fill()}},
   153(){for(let i=0;i<10;i++)for(let j=0;j<10;j++){a.fillStyle=(i+j)%2?'#f6f1e4':'#c4161f';a.fillRect(i*21,j*21,21,21)}},
   154(){['#ff3b4e','#ff9a2e','#ffe23d','#4fe06a','#36b8ff','#8a5bff','#ff5fd0'].forEach((c,i)=>poly(c,0,i*42-60,210,i*42-110,210,i*42-68,0,i*42-18))},
   155(){fill('#062a4a','#0b5a6e','#1d2f7a');a.lineCap='round';for(let k=0;k<5;k++){a.strokeStyle=['#5dffc6','#38e0ff','#a47bff','#7dffa8','#ff8be0'][k];a.lineWidth=12;a.globalAlpha=.85;a.beginPath();for(let u=-10;u<=220;u+=8)a.lineTo(u,24+k*42+18*Math.sin(u*.035+k*1.7));a.stroke()}a.globalAlpha=1},
   156(){fill('#16245c','#0a1130');for(let i=0;i<5;i++){zig(i*46-14,-10,10,'#6fb8ff',9,i*17);zig(i*46-14,-10,10,'#fdf7c0',4,i*17)}},
   157(){fill('#9fe8ff','#4fb4e8');for(let i=0;i<9;i++)for(let j=0;j<9;j++){const u=i*26,v=j*26;poly('#e8fbff',u,v+13,u+13,v,u+13,v+13);poly('#7fd4f7',u+13,v,u+26,v+13,u+13,v+13);poly('#3a93cf',u+26,v+13,u+13,v+26,u+13,v+13);poly('#bdf0ff',u+13,v+26,u,v+13,u+13,v+13)}},
   158(){fill('#2a1512','#140a0a');a.shadowColor='#ff5a00';a.shadowBlur=9;hex(24,(u,v,i)=>{a.lineWidth=4;a.strokeStyle=i%3?'#ff7a1a':'#ffd23d';a.stroke()})}}
  ;(look[id]||look[37])();book.set(id,t);return t
 }

 // Wraps the armor with a texture. Light and shade come from the painted part, measured against its own middle tone,
 // so a black hull takes the color as well as a white one. Treads and the turret socket stay as they are.
 function wrap(a,w,h,id,body){
  const s=document.createElement('canvas');s.width=w;s.height=h;const b=s.getContext('2d',{willReadFrequently:true});b.drawImage(texture(id),0,0,w,h)
  const skin=b.getImageData(0,0,w,h).data;b.clearRect(0,0,w,h);b.drawImage(a.canvas,0,0);const px=b.getImageData(0,0,w,h),d=px.data,lums=[]
  const edge=body?57:200,lum=i=>d[i]*.3+d[i+1]*.55+d[i+2]*.15
  for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4;if(d[i+3]>200&&Math.abs(x-105)<edge&&lum(i)>34)lums.push(lum(i))}
  lums.sort((p,q)=>p-q);const mid=Math.max(30,lums[Math.floor(lums.length*.62)]||90)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4;if(!d[i+3])continue
   const side=Math.max(0,Math.min(1,(edge+3-Math.abs(x-105))/5));if(!side)continue
   const k=lum(i)/mid,shade=Math.min(1,.08+k*.92),shine=Math.max(0,Math.min(.5,(k-1)*.42)),mix=side*Math.min(1,Math.max(0,(lum(i)-16)/26))
   for(let c=0;c<3;c++){const v=skin[i+c]*shade;d[i+c]+=(v+(255-v)*shine-d[i+c])*mix}
  }
  b.putImageData(px,0,0);a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='copy';a.globalAlpha=1;a.drawImage(s,0,0)
 }

 // --- Badges until the painted ones land -------------------------------------------
 const tones=['#9fb4c8','#5fd0ff','#5ff08a','#ffca44','#ff8a3c','#c58bff','#ff5fae','#ffe9a0']
 let art3=null,art4=null,crew3=null
 function badge(id,u,v,z){
  const k=kindOf(id),i=id-k.ids[0],j=kinds.indexOf(k),im=j<2?art3:art4
  if(im){tile(im,(j%2)*8+i,u,v,z);return}
  const c=tones[i],T=Math.PI*2,line=(...p)=>{g.beginPath();for(let q=0;q<p.length;q+=2)g.lineTo(p[q],p[q+1]);g.stroke()}
  g.save();g.translate(u,v);g.scale(z/100,z/100);g.lineJoin=g.lineCap='round'
  let f=g.createLinearGradient(0,-46,0,46);f.addColorStop(0,'#c3cbd6');f.addColorStop(.5,'#6d7886');f.addColorStop(1,'#39424e');g.beginPath();g.arc(0,0,46,0,T);g.fillStyle='#0a0f18';g.fill();g.beginPath();g.arc(0,0,43,0,T);g.fillStyle=f;g.fill()
  f=g.createRadialGradient(0,-6,4,0,0,34);f.addColorStop(0,c+'70');f.addColorStop(1,'#0a1220');g.beginPath();g.arc(0,0,33,0,T);g.fillStyle='#0a1220';g.fill();g.fillStyle=f;g.fill();g.lineWidth=3;g.strokeStyle='#0a0f18';g.stroke()
  for(let q=0;q<4;q++){g.save();g.rotate(q*T/4);g.fillStyle='#0a0f18';g.fillRect(-10,-47,20,11);g.fillStyle=c;g.fillRect(-7,-45,14,7);g.restore()}
  g.strokeStyle=c;g.fillStyle=c;g.lineWidth=5;g.shadowColor=c;g.shadowBlur=7
  if(j===0){g.strokeRect(-17,-13,34,21);line(-11,-13,-11,-20,11,-20,11,-13);line(-17,-3,-24,-3);line(17,-3,24,-3);line(-10,8,-10,18);line(0,8,0,18);line(10,8,10,18)}
  else if(j===1){line(0,-23,20,-15,17,8,0,23,-17,8,-20,-15,0,-23);line(-9,-6,0,2,9,-6);line(-7,5,0,11,7,5)}
  else if(j===2){for(let q=0;q<3;q++){g.save();g.rotate(q*T/6);g.beginPath();g.ellipse(0,0,24,9,0,0,T);g.lineWidth=3.5;g.stroke();g.restore()}g.beginPath();g.arc(0,0,6.5,0,T);g.fill()}
  else{g.beginPath();g.arc(-4,6,21,-Math.PI*.98,-.02);g.stroke();g.beginPath();g.arc(-4,6,11,-Math.PI*.95,-.05);g.stroke();line(-4,6,14,-14);g.beginPath();g.arc(-4,6,5,0,T);g.fill();line(-4,10,-4,20);line(-13,20,5,20)}
  g.restore()
 }
 const pilotArt=(id,u,v,z)=>tile(crew3,id-139,u,v,z)
 return {sheets,tables,kinds,kindOf,module,register,slots,late,hull,gun,sounds,texture,wrap,badge,pilotArt,hullIds,gunIds,pilotIds,paintIds}
})()
