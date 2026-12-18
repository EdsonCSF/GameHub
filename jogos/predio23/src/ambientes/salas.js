function room(i,X,Y){let id=board[i],b=board.indexOf(-1),ok=i%4==b%4||i>>2==b>>2
if(id<0){g.setLineDash([9,7]);rect(X+6,Y+5,228,123,'#061128',cyan);g.setLineDash([]);txt('◇  VAGA',X+120,Y+66,19,cyan);return}
let a=decor[id]
g.drawImage(imgs[a<9?1+a:17+a-9],X,Y,240,126)
if(mode==='edit'&&!ok)rect(X,Y,240,126,'#01081865')
ambient(a,X,Y);devices(id,X,Y);rect(X,Y+125,240,9,'#263458','#536087')
if(chips.includes(id)){let y=Y+58+4*Math.sin(time*4);g.shadowBlur=19;g.shadowColor=gold;rect(X+105,y,30,21,'#ffbe20','white');g.shadowBlur=0;rect(X+106,y+5,28,5,'#442800');txt('◆',X+127,y+15,10,'#442800')}
if(guards.includes(id)){let xx=guard(id);char(4,X+xx,Y+124,patrol[id].dir);txt(patrol[id].heat>.5?'!':patrol[id].heat?'?':'',X+xx,Y+58,22,'#ff585d')}
if(p==id&&!hidden())char(crouch?5:j?2:keys.r||keys.l?[0,1,2,1][Math.floor(time*12)%4]:3,X+x,Y+125-j,face)
if(mode=='edit'&&ok){rect(X+2,Y+2,236,129,'#00ffee14',cyan);txt(i%4==b%4?i>b?'▲':'▼':i>b?'◀':'▶',X+20,Y+21,23,cyan)}}
