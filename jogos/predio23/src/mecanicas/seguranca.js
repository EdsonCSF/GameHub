let inLocker=false, lockers=[], crouch=false, cameras=[], terminal=-1, power=true, exposure=0, patrol={}
function security(){
 inLocker=false;lockers=[...guards];crouch=false;power=true;exposure=0;patrol={}
 cameras=level>=4?chips.slice(0,level<10?1:2):[]
 terminal=level>=6?board.find(id=>id>=0&&id!==lift&&id!==8&&!guards.includes(id)&&!chips.includes(id)):-1
 for(const id of guards)patrol[id]={x:120,dir:1,heat:0}
}
function beam(id){return 120+74*Math.sin(time*1.45+id)}
function hidden(){return inLocker}
function atLocker(){return lockers.includes(p)&&!j&&Math.abs(x-120)<=43}
function lockerAction(){
 if(inLocker){inLocker=false;crouch=false;keys={};beep(370);return}
 if(atLocker()){inLocker=true;keys={};x=120;crouch=false;v=0;beep(190)}
}
function cameraHits(id){
 if(!power||time<frozen||time<smoke||hidden())return false
 if(duel===7&&marks.includes(id)&&Math.abs(x-beam(id))<=48)return true
 if(time<kit30.blind[id]||!cameras.includes(id))return false
 const scale=(125-j-19)/106,top=Math.max(0,scale-(crouch?36:58)/106)
 const left=beam(id)-162,right=beam(id)-78
 return x+14>=120+Math.min(left*scale,left*top)&&x-14<=120+Math.max(right*scale,right*top)
}
function scan(dt){
 if(p===terminal&&power&&Math.abs(x-120)<25){power=false;kit30.energy=kit30.max;say("Sem luz • use RECARREGAR para levar uma reserva");beep(310,.4)}
 if(time<frozen)return false
 const watched=cameraHits(p)
 let seen=watched||time>=smoke&&power&&!hidden()&&!crouch&&((drone===p&&Math.abs(x-120-85*Math.sin(time*1.7))<24)||(laser===p&&Math.abs(x-120)<55))
 exposure=Math.min(1,Math.max(0,exposure+dt*(seen?(log.tools.shield?1.125:2.25)*[.6,1,1.4][log.difficulty]:-2)))
 if(watched)silent=false
 if(exposure>.2)silent=false
 for(let id of guards){
  let a=patrol[id],prev=a.x,dist=x-a.x
  let sees=time>=smoke&&id===p&&!hidden()&&a.dir*dist>0&&Math.abs(dist)<(crouch?45:level>=9?158:114)
  a.heat=Math.max(0,Math.min(1,a.heat+dt*(sees?3:-.75)))
  if(a.heat>.5&&p===id&&!hidden())a.dir=Math.sign(dist)||a.dir
  if(a.heat>.5||exposure>.2)silent=false
  if(!sees&&a.heat<.5&&a.listen>time){
   a.dir=Math.sign(a.target-a.x)||a.dir
   a.x+=a.dir*Math.min(Math.abs(a.target-a.x),dt*98)
  }else a.x+=a.dir*dt*(((time<kit30.alarm?77:48)+75*a.heat)*[.72,1,1.25][log.difficulty])
  if(a.x<22||a.x>218){a.dir=a.x<22?1:-1;a.x=Math.max(22,Math.min(218,a.x))}
  a.walk=(a.walk||0)+Math.abs(prev-a.x)
 }
 if(time<kit30.grace)exposure=0
 if(exposure>=1&&time>=kit30.alarm){
  kit30.alarm=time+20;kit30.grace=time+1.8;exposure=0;beep(112,.35);feedback(80);say('Alarme • esconda-se! Nova detecção causa captura.');return false
 }
 if(exposure>=1){beep(74,.45);captured(watched?'A câmera detecta toda a silhueta. Use EMP, fumaça ou corte a energia.':'Agache sob drones e lasers. Evite as zonas de perigo.');return true}
}
function devices(id,X,Y){
 if(id===terminal){rect(X+98,Y+54,44,68,'#081725',power?gold:cyan);txt(power?'ON':'OFF',X+120,Y+88,18,power?gold:cyan)}
 if(lockers.includes(id))lockerArt(id,X,Y)
 if(time<kit30.blind[id]||!cameras.includes(id))return
 let xx=X+beam(id)
 if(power&&time>=frozen&&time>=smoke&&!(time<kit30.blind[id])){g.beginPath();g.moveTo(X+120,Y+19);g.lineTo(xx-42,Y+125);g.lineTo(xx+42,Y+125);g.fillStyle='#ff174a69';g.fill()}
 rect(X+104,Y+4,32,17,'#04102a',power&&time>=frozen&&time>=smoke&&!(time<kit30.blind[id])?'#ff5276':cyan)
 rect(X+116,Y+10,8,7,power&&time>=frozen&&time>=smoke&&!(time<kit30.blind[id])?'#ff5276':cyan)
 if(p===id&&exposure>0)rect(X+25,Y+26,190*exposure,5,'#ff365b')
}
function lockerArt(id,X,Y){
 const occupied=hidden()&&p===id
 g.save();g.translate(X+89,Y+35)
 rect(-3,-2,68,92,'#071225','#598db2')
 rect(0,0,62,88,'#106298')
 for(let d of [2,32]){
  rect(d,3,28,81,'#234a70','#5094b9')
  rect(d+2,5,3,76,'#32759b')
  for(let y of [10,15,20,68,73])rect(d+6,y,17,2,'#071626')
  rect(d===2?22:36,39,4,12,'#bee8eb')
 }
 rect(22,26,18,6,occupied?gold:cyan)
 if(occupied)txt('OCULTO',31,58,13,gold)
 g.restore()
}
