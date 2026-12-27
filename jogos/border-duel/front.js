// Border Shooter Duel • v0.12
const front=(()=>{
 let page=0,filter=0,fireUntil=0,acidUntil=0
 const clips=[],last=[-2,-2]
 function prime(){
  if(!audio)return
  ;['ignition','etch'].forEach((name,i)=>{
   if(clips[i])return
   clips[i]=true
   fetch(name+'.mp3'+mix.ver).then(r=>r.arrayBuffer()).then(b=>audio.decodeAudioData(b)).then(b=>clips[i]=b).catch(()=>clips[i]=null)
  })
 }
 function status(i){
  if(i)acidUntil=time+.63;else fireUntil=time+.63
  if(!audio||mute||!clips[i]?.duration||time-last[i]<.72)return
  last[i]=time
  const src=audio.createBufferSource(),vol=audio.createGain()
  src.buffer=clips[i];vol.gain.value=i?.36:.32;src.connect(vol).connect(mix.out());src.start()
 }
 function reset(){fireUntil=acidUntil=0;last.fill(-2)}
 function plume(i,u,v,t){
  let c=i?'#9aff32':'#ff7627'
  g.save();g.translate(u,v)
  for(let j=0;j<13;j++){
   let p=(j*.37+t*(i?1.55:2.2))%1,a=j*2.4,X=Math.cos(a)*(18+16*p),Y=Math.sin(a)*14+(i?30:-42)*p
   g.globalAlpha=1-p;g.fillStyle=c
   if(i){
    g.beginPath();g.arc(X,Y,2+5*p,0,7);g.fill();g.strokeStyle='#397300';g.lineWidth=1;g.stroke()
    rect(X-2,Y-2,2,2,'#efffc8',1)
   }else{
    poly(c,X-6,Y,X+4*Math.sin(t*14+a),Y-24*(1-p),X+6,Y,X,Y+5)
    poly('#fff18a',X-3,Y,X,Y-11*(1-p),X+3,Y)
   }
  }
  g.restore()
 }
 function effects(){
  if(bh<=0)return
  for(let i=0;i<2;i++)if(i?acid>0||time<acidUntil:embers>0||time<fireUntil){
   plume(i,bx,149,time)
   let u=bx+(bx>225?-1:1)*(boss?69:57)
   tile(badges,6+i,u,128+i*30,28)
  }
 }
 function emblem(){
  if(!boss||bh<=0)return
  g.save();g.translate(bx,146)
  let c=chief.phase()>2?'#ff502d':'#ffd256'
  let halo=g.createRadialGradient(0,0,27,0,0,64)
  halo.addColorStop(0,c+'a0');halo.addColorStop(1,c+'00');rect(-65,-65,130,130,halo)
  for(let side of [-1,1]){
   g.save();g.scale(side,1)
   for(let i=0;i<3;i++){
    let x=43+i*5,y=-12+Math.sin(4*time+i)*2
    poly(c,x,y,x+4,y-4,x+4,7-i*3,x,13-i*3)
   }
   g.restore()
  }
  poly('#46220a',-17,-60,-7,-55,0,-64,7,-55,17,-60,13,-45,-13,-45)
  poly(gold,-15,-58,-6,-52,0,-62,6,-52,15,-58,11,-47,-11,-47)
  poly(red,0,-58,4,-53,0,-49,-4,-53)
  g.restore()
 }
 function install(){
  // Append only. Claim indices are persisted in rebote2.
  const tracks=[
   ['wins','Linha de frente','Vença duelos',[10,50,75,100,150,200,300,500]],
   ['bosses','Caça pesada','Derrote chefes',[3,5,15,20,30,50,75,100]],
   ['boxes','Logística','Abra caixas',[50,100,250,500,1000,2500]],
   ['blocks','Contra-ataque','Rebata projéteis',[75,150,300,600,1200,2500]],
   ['perfect','Sem riscos','Vença sem sofrer dano',[3,5,10,20,35,50]],
   ['activations','Estratégia','Use habilidades',[75,150,300,600,1200,2400]],
   ['items','Arsenal','Compre itens',[3,12,20,30,40,48]],
   ['lv','Comando','Alcance o nível',[5,10,15,20,30,40,50,75,100]],
   ['guards','Engenharia','Compre escudos',[1,3,6]],
   ['rare','Carga especial','Abra caixas épicas ou lendárias',[5,25,100,300]],
   ['broken','Demolição','Quebre escudos inimigos',[5,25,100,250]],
   ['flames','Incendiário','Vença com Incêndio equipado',[1,10,30]],
   ['chemical','Alquimista','Vença com Corrosão equipada',[1,10,30]]
  ]
  tracks.push(['perfects','No último instante','Faça rebotes perfeitos',[5,25,100,300,800]],['stars','Constelação','Ganhe estrelas',[6,20,50,100,162]],['ups','Mecânico','Melhore peças',[1,5,15,40,80]],['elites','Caça aos elites','Vença pilotos de elite',[1,5,15,30,60]],['coins','Tesoureiro','Pegue créditos nas caixas',[50,250,1000,3000,8000]],['stars','Galáxia','Ganhe estrelas',[220,324]],['combo','Maestro','Alcance um combo de',[10,20,35,50,80]],['supers','Força total','Use o especial do canhão',[5,25,100,300,1000]],['returns','Devolução','Rebata serras, minas e arpões',[3,15,60,200]],['cuts','Corta-correntes','Corte arpões com o Rebote',[1,10,40]],['drones','Céu limpo','Derrube drones e miragens',[5,25,100,300]],['events','Imprevisível','Vença fases especiais',[1,5,15,30]],['deep','Fronteira','Vença até a fase',[54,72,90,108,150,200,300]],['items2','Arsenal dos Arautos','Compre itens do Ato 2',[1,7,14,28,42,56]],['final2','A história','Conclua os dois atos',[1]])
  for(let [key,title,desc,steps] of tracks){
   if(key!=='items2'&&key!=='deep'&&key!=='lv')record[key]??=0
   steps.forEach((n,i)=>medals.push([title+' '+(i+1),desc,key,n,30+20*i+(key==='bosses'?40:0)]))
  }
 }
 function trophies(){
  rect(0,0,450,800,ink);tela.at(topShift);tile(badges,12,42,45,58);label('CONQUISTAS',167,45,22);creditPlate(282,23,155,45,false)
  let unlocked=available()
  label(record.claims.length+' / '+medals.length+' recebidas   •   '+unlocked+' para resgatar',225,88,15,ice)
  let groups=['Todas','Resgatar','Em curso','Recebidas']
  groups.forEach((s,i)=>button(s,10+i*108,108,105,42,()=>{filter=i;page=0},filter===i?gold:ice,13))
  tela.at()
  let status=i=>record.claims.includes(i)?3:progress(medals[i])>=medals[i][3]?1:2
  let list=medals.map((_,i)=>i).filter(i=>!filter||filter===status(i)).sort((a,b)=>status(a)-status(b)||a-b)
  let pages=Math.max(1,Math.ceil(list.length/7));page=Math.min(page,pages-1)
  if(!list.length)label('Nenhuma conquista nesta aba.',225,385,17)
  list.slice(7*page,7*page+7).forEach((i,j)=>{
   let m=medals[i],[name,desc,key,total,prize]=m,p=Math.min(progress(m),total),y=163+topShift*.75+j*(68+(lowShift-topShift)*.09),done=status(i)===3
   rect(12,y,426,62,'#1e3753',9);rect(12,y+7,4,48,status(i)===1?gold:ice,2)
   fitName(name,147,y+16,248,16,white);fitName(desc+' • '+p+'/'+total,147,y+37,247,13,white)
   rect(26,y+52,240,4,ink,2);rect(26,y+52,240*p/total,4,ice,2)
   button(done?'Recebido':prize+' CR',278,y+8,145,46,()=>claim(i),done?ice:p===total?gold:'#8293a6',15)
  })
  tela.at(lowShift*.7)
  for(let j of [-1,1])button(j<0?'‹':'›',j<0?24:334,648,92,47,()=>page=(page+j+pages)%pages,white,21)
  label((page+1)+' / '+pages,225,672,17)
  tela.at(lowShift);button('MENU',24,713,145,54,()=>state='home',white)
  button('RESGATAR TUDO',179,713,247,54,()=>{medals.forEach((m,i)=>claim(i));page=0},unlocked?gold:'#8293a6',16);tela.at()
 }
 return {reset,prime,status,effects,plume,emblem,install,trophies}
})()
