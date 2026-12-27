function setupMission(){
 const free=board.filter(id=>id>=0&&id!==lift&&id!==8&&id!==terminal&&!guards.includes(id)&&!chips.includes(id))
 documentRoom=sector===1?free[0]:-1
 workerRoom=sector===2?free.at(-1):-1
 found=rescued=false;silent=true;bait=log.tools.decoy?2:1;pulse=null;landing=0
 laser=level>=8&&sector?chips.at(-1):-1
}
function targetRoom(){
 return !found&&documentRoom>=0?documentRoom:!rescued&&workerRoom>=0?workerRoom:chips[0]??((power||!kit30.backup&&!toStreet())&&terminal>=0?terminal:lift)
}
function noise(id,pos,range){
 const i=board.indexOf(id)
 pulse={id,pos,end:time+.5,range,ouviu:false}
 for(const guard of guards){
  const k=board.indexOf(guard),a=patrol[guard]
  if(Math.abs((i>>2)-(k>>2))+Math.abs(i%4-k%4)>range)continue
  pulse.ouviu=true
  a.target=i%4===k%4?pos:i%4<k%4?28:212
  a.listen=time+1+range*.65
 }
}
function lure(){
 if(!bait||mode!=='play'||slide)return
 bait--;if(op()==="B"&&p===target())completeOp();noise(p,face>0?222:18,2);pulse.isca=true;beep(1220,.24)
}
function missionTick(){
 if(Math.abs(x-120)<26){
  if(p===documentRoom&&!found){found=true;beep(850)}
  if(p===workerRoom&&!rescued){rescued=true;emp=Math.max(emp,1);beep(960)}
 }
 if(j>0)landing=-1
 else if(landing<0){landing=time+.14;if(!log.tools.boots)noise(p,x,1)}
}
function props(id,X,Y){
 if(id===documentRoom&&!found||id===workerRoom&&!rescued){
  const doc=id===documentRoom
  tag33(X+120,Y+16,doc?'doc':'cross',doc?'Arquivo':'Resgate')
  if(!doc)actor31(crew31[(level-1)%5]+'_signal',X+(lado46(id)?188:112),Y+125,time*6,-1,1.38)
  if(doc)item40('arquivo',X+(lado46(id)?194:120),Y+80,'#7cc8ff');else item40('kit',X+(lado46(id)?216:154),Y+84,'#ff8a94')
 }
 if(id===laser&&!(power&&time>=frozen))laser51(X,Y,false)
 if(id===laser&&power&&time>=frozen){
  const a=quiet?.8:.7+.3*Math.sin(time*17)
  if(!laser51(X,Y,true))for(const s of [-1,1]){const u=X+120+s*61;rect(u-6,Y+70,12,20,'#0a1427');rect(u-5,Y+71,10,18,'#48648a');rect(u-5,Y+71,10,2,'#8fabc8');rect(u-s*3-2,Y+77,4,5,'#ffd0d6');luz40(u-s*4,Y+79.500,11,'#ff405b',.9)}
  rect(X+66,Y+76.500,108,6,'rgba(255,64,91,'+a*.35+')');rect(X+66,Y+78.500,108,2,'#ffc2ca')
 }

 if(log.tools.pip&&mode==='edit'&&id===targetRoom()){
  sprite31('pip',X+28,Y+30,performance.now()*.01,1,1.23);txt('▼',X+28,Y+39,13,gold)
 }
}
