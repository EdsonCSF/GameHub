let impact=0,foot=0;function guard(id){return patrol[id].x}
function step(dt){if(mode!='play')return;if(slide){slide.t+=dt/cost30(board[slide.i])*(2.3+rank("motor")*.6);if(slide.t>=1){let {i,b}=slide;board[b]=board[i];board[i]=slide.other??-1;noise(p===board[b]?p:board[b],120,2);slide=null;feedback(20);beep(240);if(sound)note(115,.16,.28,32);impact=time+.16}return}
if(arrival>0){arrival=Math.max(0,arrival-dt);return}
if(hidden()){time+=dt;districtTick(dt);if(!events(dt))scan(dt);return}
if(opening>0){x+=(120-x)*.22;accessTick(dt);return}
time+=dt;if(time>foot&&!j&&(keys.r||keys.l)){foot=time+.21;if(!crouch&&!log.tools.boots)noise(p,x,1);if(sound&&!crouch)note(p%2?124:82,.08,.075,41)}inv-=dt;let dir=(keys.r||0)-(keys.l||0);if(dir)face=dir;let i=board.indexOf(p);walkDistance+=Math.abs(dir)*dt*145;x+=(time<kit30.dash?face*445:dir*(crouch?104+rank("stride")*24:218))*dt;v-=780*dt;j=Math.max(0,j+v*dt);if(!j)v=0
if(x<0){if(i%4&&board[i-1]>=0){p=board[--i];x+=240}else x=0}
if(x>240){if(i%4<3&&board[i+1]>=0){p=board[++i];x-=240}else x=240}
if(chips.includes(p)&&Math.abs(x-120)<26){chips=chips.filter(a=>a!=p);if(duel===19)deadline+=15;beep(840,.23)}
missionTick();districtTick(dt);if(events(dt))return;if(scan(dt))return; if(!hidden()&&guards.includes(p)&&Math.abs(x-guard(p))<20&&inv<=0){beep(72,.4);captured('Entre no armário e espere o guarda passar. Pular não evita a captura.');return}
accessTick(dt)}
