function shift(i){let b=board.indexOf(-1);if(i===b||i%4!=b%4&&i>>2!=b>>2){notice='Escolha uma sala na linha ou coluna da vaga';until=performance.now()+1800;return}
undo={board:[...board],p,x,chips:[...chips],time,found,rescued,landing,pulse,power,exposure,patrol:JSON.parse(JSON.stringify(patrol))};slide={i,b,t:0};moves++;beep(100,.32);if(sound)note(190,.34,.22,41);resume()}
function back(){if(!undo||slide)return;({board,p,x,chips,time,found,rescued,landing,pulse,power,exposure,patrol}=undo);undo=null;frozen=0;moves--;v=j=0;inv=.7;resume()}
function m23(){swap=-1;drag=null;if(slide)return;show(mode=='edit'?'play':'edit');beep(650)}
