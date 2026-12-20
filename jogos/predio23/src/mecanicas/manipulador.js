function shift(i){let b=board.indexOf(-1);if(!allowed(i,b)){notice='Use as setas';until=performance.now()+1800;return}
const energy=kit30.energy
if(!spend30(cost30(board[i])))return
undo={energy,guards:[...guards],board:[...board],p,x,chips:[...chips],time,used,relay,decoded,emp,frozen,marks:[...marks],discovered,phase,held,deadline,interference,found,rescued,landing,pulse,power,exposure,patrol:JSON.parse(JSON.stringify(patrol))};slide={i,b,t:0};moves++;beep(100,.32);if(sound)note(190,.34,.22,41);resume()}
function back(){if(!undo||slide||!kit30.undos)return;kit30.undos--;kit30.energy=undo.energy;({guards,board,p,x,chips,time,used,relay,decoded,emp,frozen,marks,discovered,phase,held,deadline,interference,found,rescued,landing,pulse,power,exposure,patrol}=undo);undo=null;moves--;v=j=0;inv=.7;resume()}
function m23(){swap=-1;drag=null;if(slide)return;show(mode=='edit'?'play':'edit');beep(650)}
