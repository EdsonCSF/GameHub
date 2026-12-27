// Border Shooter Duel 0.29 • what every purchase gives the player, always in percent over the base of the current level.
// One rule holds the shop together: each part beats every cheaper one of its kind in at least one number.
// Rivals keep their own tables (bodies and barrels).
const equip=(()=>{
 const LIFE=.04,HIT=.03,BASE=150
 // Price, life %, speed %, resistance %, attack bonus %.
 const hull={
  0:[0,100,100,10,0],1:[140,108,135,6,0],2:[300,145,86,20,0],12:[480,128,110,14,8],3:[550,122,148,10,4],24:[560,162,104,14,3],13:[590,146,100,24,5],14:[680,156,94,29,5],25:[720,138,162,15,9],15:[750,148,122,16,17],26:[820,182,102,25,9],
  58:[1000,212,94,26,12],59:[1100,178,176,20,15],60:[1200,192,104,34,16],61:[1300,186,126,24,28],62:[1450,232,112,27,20],63:[1600,200,190,23,24],64:[1750,212,120,29,37],65:[1900,256,108,33,26],66:[2100,232,130,38,32],67:[2300,240,126,33,48],68:[2800,284,152,40,46],...lote.tables.hull}
 // Price, attack %, critical %. 100 is the free cannon.
 const gun={
  4:[0,100],5:[120,118],6:[280,155],20:[360,168],21:[490,181],27:[510,194],7:[520,208],22:[620,222],28:[640,237],29:[750,252],23:[760,268],114:[900,286],
  69:[1050,312],70:[1150,336],71:[1250,362],72:[1400,390],73:[1550,420],74:[1700,452],75:[1850,487],76:[2050,525],77:[2250,566],78:[2500,610],79:[3000,670],...lote.tables.gun}
 // Price, life %, attack %, reflected damage %, special charge %.
 const pilot={
  8:[0,10,0,0,0],9:[100,14,0,0,0],10:[250,6,8,0,0],16:[390,10,6,0,12],11:[440,8,5,50,0],17:[520,20,7,0,8],18:[580,10,14,10,8],19:[640,14,9,60,10],
  80:[900,18,14,30,30],81:[1000,34,12,25,15],82:[1100,20,24,30,18],83:[1250,24,18,80,20],84:[1400,26,22,100,22],85:[1600,46,20,40,24],86:[1800,30,26,50,45],87:[2100,38,38,60,34],...lote.tables.pilot}
 // Price, attack bonus %. The trick of each effect comes on top.
 const trick={38:[0,0],39:[210,5],40:[320,7],41:[410,9],42:[460,12],43:[580,14],44:[670,17],96:[850,21],97:[1000,24],98:[1150,27],99:[1300,30],100:[1450,34],101:[1700,39]}
 // Price, points, seconds to return.
 const guard={51:[0,0,0],52:[240,16,12],53:[480,28,18],55:[640,24,9],54:[800,46,24],56:[950,52,14],57:[1150,66,26],108:[1300,44,7],109:[1450,74,16],110:[1600,96,24],111:[1800,106,13],112:[2100,130,20],113:[2600,168,25]}
 // Damage of each cannon with attack 100, so that all of them do the same on a moving rival. Measured by playing.
 const even=[1,.85,.784,.526,.673,1.157,1.273,1.335,1.172,.761,.989,.526,1.086,.821,.408,.609,1.449,.934,.644,.974,1.806,.426,.7,1,1.158,.889,.584,.779,1.103,.667,1.112,1.012,1.282,.47,.861,.403]
 let arms=[]
 function install(){
  for(const t of [hull,gun,pilot,trick,guard])for(const id in t)if(storeItems[id])storeItems[id][2]=t[id][0]
  setEven(even.slice())
  for(const id in guard){const i=atos.shieldOf(+id);defense.modules[i][1]=guard[id][1];defense.modules[i][2]=guard[id][2];defense.modules[i][3]=guard[id][0];if(i)storeItems[id][1]='Absorve e recarrega depois de quebrar'}
  storeItems[8][1]='Pronta para qualquer duelo';storeItems[11][1]='Mestre em devolver tiros';storeItems[24][1]='Imune ao gelo';storeItems[81][1]='O mais resistente da equipe'
 }
 // The prism fires three lights, whatever its old table says.
 function setEven(a){even.splice(0,even.length,...a);arms=barrels.map(([d,t,n,v],i)=>[d*even[i],t,i===15?3:n,v])}
 const byPrice=list=>[...list].sort((a,b)=>storeItems[a][2]-storeItems[b][2]||a-b)
 const grow=(l=level())=>[1+LIFE*(l-1),1+HIT*(l-1)]
 const tune=id=>1+meta.rise(id)*tier(id)
 // Every number of a set of parts. gear follows the order of eq.
 function of(gear=eq,l=level(),perk=true){
  const h=hull[gear[0]],p=pilot[gear[2]],[lv,hv]=grow(l),e=trick[gear[4]]||[0,0],w=gun[gear[1]]
  const m={mov:0,charge:0,life:0,res:0,atk:0,crit:0,cred:0,xp:0}
  for(let i=8;i<12;i++){const id=gear[i],k=id>0&&lote.kindOf(id);if(k)k.keys.forEach((n,j)=>m[n]+=lote.module(id)[2+j]*tune(id))}
  const q=tune(gear[2]),life=h[1]*tune(gear[0])*(perk&&has(6)?1.12:1)+p[1]*q+m.life,bonus=h[4]+p[2]*q+e[1]+m.atk,crit=Math.min(80,(w[2]||0)+m.crit)
  const shot=arms[atos.gunOf(gear[1])],attack=w[1]*tune(gear[1])*(1+bonus/100)
  const res=Math.min(50,Math.round(h[3]+m.res+(perk&&has(8)?5:0))),hp=Math.round(BASE*lv*life/100)
  const g=guard[gear[7]]||guard[51],shield=Math.round(g[1]*tune(gear[7])*lv)
  const mov=Math.round(h[2]+m.mov),cred=Math.round(m.cred+(lote.tables.paint[gear[3]]?.[1]||0))
  const o={hp,life,mov,res,crit,cred,xp:Math.round(m.xp),mods:m,pilot:[p[1]*q,p[2]*q],bonus,might:w[1]*tune(gear[1]),attack:attack*hv,rate:1/shot[1],volley:shot[0]*shot[2]*attack*hv/100,reflect:p[3]*q,charge:p[4]*q+m.charge,shield,wait:g[2]}
  o.power=Math.round(Math.sqrt((hp/(1-res/100)+shield*1.5)*o.attack*(1+crit/100))*(1+(mov-100)/900))
  return o
 }
 const power=()=>of().attack/100
 // What a well equipped player brings to each stage, measured the same way.
 const marks=[125,176,225,253,295,320,392,440,500,558,671,781,860,1008,1119,1259,1431,1611,1891,2375]
 function wanted(s){
  const z=(s-1)/6,i=Math.floor(z),n=marks.length-1;if(i>=n)return Math.round(marks[n]*(1+.045*(z-n)))
  return Math.round(marks[i]+(marks[i+1]-marks[i])*(z-i))
 }
 const pct=v=>(v>0?'+':'')+Math.round(v)+'%',sec=v=>String(Number(v.toFixed(1))).replace('.',',')
 // Shop: name, bar 0..1, text and difference to what is in use.
 function rows(tab,id){
  const at=tab===6?7:tab,k=lote.kinds.find(k=>k.tab===tab),now=of(),g=eq.slice();g[at]=id;const o=of(g),row=(name,a,b,top,text,unit='',low=false)=>({name,k:Math.min(1,a/top),text,d:Math.round((a-b)*10)/10*(low?-1:1),unit})
  if(tab===0)return [row('Vida',o.hp,now.hp,Math.max(o.hp,now.hp)*1.15,o.hp),row('Velocidade',o.mov,now.mov,200,o.mov+'%','%'),row('Resistência',hull[id][3],hull[eq[0]][3],50,hull[id][3]+'%','%'),row('Ataque',hull[id][4],hull[eq[0]][4],80,pct(hull[id][4]),'%')]
  if(tab===1)return [row('Ataque',o.might,now.might,1000,Math.round(o.might)+'%','%'),row('Crítico',gun[id][2]||0,gun[eq[1]][2]||0,55,(gun[id][2]||0)+'%','%'),row('Por salva',o.volley,now.volley,Math.max(o.volley,now.volley)*1.15,sec(o.volley)),row('Salvas/s',o.rate,now.rate,15,sec(o.rate))]
  if(tab===2){const a=pilot[id].map(v=>v*tune(id)),b=pilot[eq[2]].map(v=>v*tune(eq[2]));return ['Vida','Ataque','Rebote','Carga'].map((n,i)=>row(n,a[i+1],b[i+1],[70,65,130,80][i],pct(a[i+1]),'%'))}
  if(tab===4)return [row('Ataque',trick[id][1],trick[eq[4]][1],40,pct(trick[id][1]),'%')]
  if(tab===6)return [row('Proteção',o.shield,now.shield,Math.max(o.shield,now.shield,1)*1.15,o.shield+' PV'),row('Volta em',o.wait?1/o.wait:0,now.wait?1/now.wait:0,1/7,o.wait?o.wait+' s':'—')].map((r,i)=>i?{...r,d:now.wait&&o.wait?now.wait-o.wait:0,unit:' s'}:r)
  if(tab===3){const a=lote.tables.paint[id][1],b=lote.tables.paint[eq[3]]?.[1]||0;return [row('Créditos',a,b,30,pct(a),'%')]}
  if(k){const a=lote.module(id),b=eq[at]>0?lote.module(eq[at]):null;return k.stats.map((n,i)=>{const v=a[2+i]*tune(id),w=b?b[2+i]*tune(eq[at]):0;return row(n==='Carga do especial'?'Carga':n==='Experiência'?'XP':n,v,w,k.top[i]*1.5,pct(v),'%')})}
  return null
 }
 function panel(tab,id){
  const list=rows(tab,id);if(!list)return false
  const step=list.length>3?25:list.length>2?31:38,top=list.length>3?246:list.length>2?252:258
  list.forEach((r,i)=>{
   const y=top+i*step;g.textBaseline='middle';text(r.name,176,y,13,'#c4d4e8','left')
   rect(260,y-4,72,8,'#0f2135',4);if(r.k>0)rect(260,y-4,Math.max(5,72*r.k),8,r.d>0?'#6dff9a':r.d<0?'#ff8a7a':ice,4)
   text(r.text,340,y,14,white,'left')
   if(r.d)text((r.d>0?'▲':'▼')+sec(Math.abs(r.d))+(r.unit||''),430,y,11,r.d>0?'#6dff9a':'#ff8a7a','right')
  })
  return true
 }
 function text(s,x,y,z,c,side='left'){g.font='900 '+z+'px Arial,sans-serif';g.textAlign=side;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)}
 // --- Offer of the stage: one part you do not own yet, a quarter off, until the campaign moves on.
 let offerAt=0,offerId=-1
 function offer(){
  if(offerAt===frontier&&!owned.includes(offerId))return offerId
  if(offerAt===frontier)return -1
  offerAt=frontier;const z=(frontier-1)/6,aim=z<9?160+z*85:900+(z-9)*230
  const list=[0,1,2,4,6,8,9,10,11].flatMap(t=>ids[t]).filter(id=>!owned.includes(id)&&storeItems[id][2]>0&&(!atos.newer(id)||atos.open())&&storeItems[id][2]>aim*.55&&storeItems[id][2]<aim*1.7)
  return offerId=list.length?list[(Math.imul(frontier,2654435761)>>>0)%list.length]:-1
 }
 const cost=id=>id===offer()?Math.round(storeItems[id][2]*.075)*10:storeItems[id][2]
 const tabOf=id=>[0,1,2,3,4,5,6,8,9,10,11].find(t=>ids[t].includes(id))
 // --- Status -------------------------------------------------------------------
 let back='home'
 function open(from='home'){back=from;state='status'}
 function draw(){
  const o=of(eq,level(),false),[lv,hv]=grow(),need=wanted(frontier),ok=o.power/need,h=hull[eq[0]],p=pilot[eq[2]],e=trick[eq[4]]||[0,0]
  rect(0,0,450,800,ink);tela.at(topShift*.95)
  label('STATUS',225,44,27,gold)
  tela.at(topShift*.6);rect(14,74,422,150,'#1a3049',16)
  g.save();g.beginPath();g.roundRect(26,86,104,126,12);g.fillStyle='#0f2135';g.fill();g.clip();atos.pilotArt(eq[2],78,152,122);g.restore()
  tank(372,150,122,eq[0],-.28,0,eq)
  fitName(playerName||storeItems[eq[2]][0],226,100,170,20,ice);label('LV '+level(),226,126,19,gold);xpBar(148,142,156,8);label(xpText(),226,160,12,white)
  label('PODER '+o.power,226,184,19,white);label('Fase '+frontier+' pede '+need,226,205,13,ok>=1?'#6dff9a':ok>.85?gold:'#ff8a7a')
  tela.at(topShift*.15)
  const up=t=>tier(eq[t])?'  •  Peça +'+Math.round((tune(eq[t])-1)*100)+'%':'',L=k=>'LV +'+Math.round((k-1)*100)+'%'
  const r=Math.round,md=v=>v?'  •  '+v:''
  const list=[
   ['Vida',o.hp+' PV',L(lv)+'  •  Casco '+r(h[1]*tune(eq[0]))+'%  •  Piloto +'+r(o.pilot[0])+'%'+md(o.mods.life&&'Blindagem +'+r(o.mods.life)+'%')],
   ['Ataque',r(o.attack)+'%',L(hv)+'  •  Canhão '+r(o.might)+'%  •  Bônus +'+r(o.bonus)+'%'],
   ['Crítico',r(o.crit)+'%','Dobra o golpe  •  Canhão e Núcleo  •  Por salva: '+sec(o.volley)],
   ['Resistência',o.res+'%','Casco '+h[3]+'%'+md(o.mods.res&&'Blindagem +'+r(o.mods.res)+'%')+'  •  Máx. 50%'],
   ['Velocidade',o.mov+'%','Casco '+h[2]+'%'+md(o.mods.mov&&'Motor +'+r(o.mods.mov)+'%')],
   ['Escudo',o.shield?o.shield+' PV':'Nenhum',o.shield?L(lv)+'  •  Volta em '+o.wait+' s'+up(7):'Compre um na Oficina'],
   ['Rebote',pct(o.reflect)||'0%','Dano extra ao devolver tiros  •  Piloto'],
   ['Carga do especial',pct(o.charge)||'0%','Piloto e Motor'],
   ['Ganhos',(pct(o.cred)||'0%')+' CR  /  '+(pct(o.xp)||'0%')+' XP','Radar e pintura']]
  const gap=45+(lowShift-topShift)*.052
  list.forEach(([n,v,d],i)=>{const y=234+i*gap;rect(14,y,422,42,i%2?'#152840':'#1a3049',10);text(n,28,y+13,15,gold);text(v,424,y+14,17,white,'right');g.font='900 12px Arial,sans-serif';const w=g.measureText(d).width;text(d,28,y+31,Math.min(12,12*392/w),'#b4c8e0')})
  tela.at(lowShift*.75);label('Cada LV soma +4% de vida e escudo e +3% de ataque',225,668,14,ice)
  tela.at(lowShift*.92);button('OFICINA',22,700,196,58,()=>arsenal('status'),ice,18);button('VOLTAR',232,700,196,58,()=>state=back,gold,18);tela.at()
 }
 return {install,offer,cost,tabOf,byPrice,of,power,panel,rows,open,draw,wanted,text,grow,tables:{hull,gun,pilot,trick,guard},arms:()=>arms,setEven,setMarks(a){marks.splice(0,marks.length,...a)}}
})()
