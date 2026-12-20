// IDs antigos 0–68 permanecem válidos. Anexos e confrontos têm chaves próprias.
log.bosses??={}
log.hidden??={}
const annexes=[2,4,6,7,10,12,13,15,18,22]
const annexId=n=>annexes.indexOf(n)+1
const hasAnnex=n=>!!annexId(n)&&(log.hidden[n]||log.extra['S'+annexId(n)]!=null)
const secretsWon=()=>annexes.filter(n=>log.extra['S'+annexId(n)]!=null).length
const fighting=()=>special?.type==='boss'||special?.type==='lab'
const annex=()=>special?.type==='secret'
const toStreet=()=>fighting()||sector===2&&!encounters[level]
const floorAt=(n,k)=>{const h=2+Number(!!encounters[n])-k;return h?h+'º':'Térreo'}
const floorCode=()=>fighting()?'Térreo':annex()?'2S':floorAt(level,sector)
const here=()=>site(level)+' · '+floorCode()
const startBoss=n=>start(n,2,{type:'boss',seed:800+n})
const startHidden=n=>start(n,1,{type:'secret',n:annexId(n),seed:4701+151*annexId(n)})
const pendingBoss=id=>id%3===2&&log.wins[id]&&encounters[(id+1)/3]&&!log.bosses[(id+1)/3]
let hatch=-1,discovered=false,route=''
function routeSetup(){
 discovered=false;hatch=-1
 if(fighting()){rescued=true;workerRoom=-1}
 if(annex()){found=decoded=true;documentRoom=-1}
 if(!special&&sector===1&&annexId(level))hatch=8
 if(secretsWon()>=3)bait++
}
function detectHatch(){
 if(hatch>=0&&decoded&&p===hatch&&Math.abs(x-120)<30&&!discovered){
  discovered=true;beep(1100)
 }
}
function hatchSign(id,X,Y){
 if(hatch===id&&decoded){
  rect(X+75,Y+26,90,54,'#141037','#e297ff')
  txt(discovered?'✓ 2S':'2S ↓',X+120,Y+53,21,'#f4baff')
 }
}
function leaveFloor(){
 if(mode!=="trip")return
 if(route==='secret')return startHidden(level)
 if(route==='boss')return startBoss(level)
 play(runId+1)
}
function additionalWin(){
 const boss=fighting(),key='S'+special.n
 const first=boss?!log.bosses[level]:log.extra[key]==null
 if(boss)log.bosses[level]=true
 else log.extra[key]=Math.min(moves,log.extra[key]??Infinity)
 if(first)log.parts+=boss?2:3
 save()
 modal(here(),(boss?encounters[level][0]+' superado':'Canal secreto restaurado · '+secretsWon()+'/10')+'<br>'+(first?(boss?'+2 peças':'+3 peças'):'Concluído')+' · '+moves+' movimentos<br>'+(boss?'Revanche liberada.':'Spray extra neste prédio · 3 canais · isca extra / 5 · final de evacuação / 10 · segunda troca'),[[boss?level===23?'Decidir':'Ir para a rua':'Descer ao resgate',()=>transit()],['Repetir',again],['Menu',menu]])
}
