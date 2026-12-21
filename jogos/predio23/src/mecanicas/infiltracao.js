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
 pulse={id,pos,end:time+.5}
 for(const guard of guards){
  const k=board.indexOf(guard),a=patrol[guard]
  if(Math.abs((i>>2)-(k>>2))+Math.abs(i%4-k%4)>range)continue
  a.target=i%4===k%4?pos:i%4<k%4?28:212
  a.listen=time+1+range*.65
 }
}
function lure(){
 if(!bait||mode!=='play'||slide)return
 bait--;if(op()==="B"&&p===target())completeOp();noise(p,face>0?222:18,2);beep(1220,.24)
}
function missionTick(){
 if(Math.abs(x-120)<26){
  if(p===documentRoom&&!found){found=true;beep(700)}
  if(p===workerRoom&&!rescued){rescued=true;emp=Math.max(emp,1);beep(960)}
 }
 if(j>0)landing=-1
 else if(landing<0){landing=time+.14;if(!log.tools.boots)noise(p,x,1)}
}
function props(id,X,Y){
 if(id===documentRoom&&!found||id===workerRoom&&!rescued){
  const doc=id===documentRoom
  rect(X+77,Y+30,86,24,'#03182eeb',cyan)
  txt(doc?'ARQUIVO':'AJUDA',X+120,Y+42,15,cyan)
  if(!doc)actor31(crew31[(level-1)%5]+'_signal',X+112,Y+125,time*6,-1,1.38)
  icon(doc?1:2,X+(doc?120:150),Y+78,43)
 }
 if(id===laser&&power&&time>=frozen){
  rect(X+66,Y+78,108,3,'#ff405b')
  rect(X+61,Y+73,7,13,'#ff405b')
 }
 if(pulse?.id===id&&pulse.end>time){
  g.strokeStyle=gold;g.beginPath();g.arc(X+pulse.pos,Y+89,8+(pulse.end-time)*52,0,7);g.stroke()
 }
 if(log.tools.pip&&mode==='edit'&&id===targetRoom()){
  sprite31('pip',X+28,Y+30,performance.now()*.01,1,1.23);txt('▼',X+28,Y+39,13,gold)
 }
}
