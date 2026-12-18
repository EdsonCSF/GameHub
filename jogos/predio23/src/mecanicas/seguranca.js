let crouch=false, cameras=[], terminal=-1, power=true, exposure=0, patrol={}
function security(){
 crouch=false;power=true;exposure=0;patrol={}
 cameras=level>=4?chips.slice(0,level<10?1:2):[]
 terminal=level>=6?board.find(id=>id>=0&&id!==lift&&id!==8&&!guards.includes(id)&&!chips.includes(id)):-1
 for(const id of guards)patrol[id]={x:120,dir:1,heat:0}
}
function beam(id){return 120+74*Math.sin(time*1.45+id)}
function hidden(){return crouch&&!j&&Math.abs(x-49)<26&&guards.includes(p)}
function scan(dt){
 if(p===terminal&&power&&Math.abs(x-120)<25){power=false;beep(310,.4)}
 if(time<frozen||time<smoke)return false
 let seen=power&&!crouch&&((drone===p&&Math.abs(x-120-85*Math.sin(time*1.7))<24)||(cameras.includes(p)&&Math.abs(x-beam(p))<42)||(laser===p&&Math.abs(x-120)<55))
 exposure=Math.min(1,Math.max(0,exposure+dt*(seen?(log.tools.shield?1.125:2.25)*[.6,1,1.4][log.difficulty]:-2)))
 if(exposure>.2)silent=false
 for(let id of guards){
  let a=patrol[id],prev=a.x,dist=x-a.x
  let sees=id===p&&!hidden()&&a.dir*dist>0&&Math.abs(dist)<(crouch?45:level>=9?158:114)
  a.heat=Math.max(0,Math.min(1,a.heat+dt*(sees?3:-.75)))
  if(a.heat>.5&&p===id&&!hidden())a.dir=Math.sign(dist)||a.dir
  if(a.heat>.5||exposure>.2)silent=false
  if(!sees&&a.heat<.5&&a.listen>time){
   a.dir=Math.sign(a.target-a.x)||a.dir
   a.x+=a.dir*Math.min(Math.abs(a.target-a.x),dt*98)
  }else a.x+=a.dir*dt*((48+75*a.heat)*[.72,1,1.25][log.difficulty])
  if(a.x<22||a.x>218){a.dir=a.x<22?1:-1;a.x=Math.max(22,Math.min(218,a.x))}
  a.walk=(a.walk||0)+Math.abs(prev-a.x)
 }
 if(exposure>=1){beep(74,.45);captured('Agache para atravessar os sensores.');return true}
}
function devices(id,X,Y){
 if(id===terminal){rect(X+98,Y+54,44,68,'#081725',power?gold:cyan);txt(power?'ON':'OFF',X+120,Y+88,18,power?gold:cyan)}
 if(guards.includes(id)){rect(X+23,Y+48,52,77,'#0d2335eb','#6697ac');txt(hidden()&&p==id?'●':'S',X+49,Y+63,15,cyan)}
 if(!cameras.includes(id))return
 let xx=X+beam(id)
 if(power&&time>=frozen){g.beginPath();g.moveTo(X+120,Y+19);g.lineTo(xx-42,Y+125);g.lineTo(xx+42,Y+125);g.fillStyle='#ff174a69';g.fill()}
 rect(X+104,Y+4,32,17,'#04102a',power?'#ff5276':cyan)
 rect(X+116,Y+10,8,7,power?'#ff5276':cyan)
 if(p===id&&exposure>0)rect(X+25,Y+26,190*exposure,5,'#ff365b')
}
