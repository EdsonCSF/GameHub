function room(i,X,Y){let id=board[i],b=board.indexOf(-1),ok=swap===-1?allowed(i,b):id>=0&&i!==lift
if(id===-2){rect(X,Y,240,134,'#040b20');for(let a=0;a<240;a+=24)rect(X+a,Y+117,12,5,'#785337');txt('POÇO',X+120,Y+66,15,'#687693');return}
if(id<0){g.setLineDash([9,7]);rect(X+6,Y+5,228,123,'#061128',cyan);g.setLineDash([]);txt('◇  VAGA',X+120,Y+66,19,cyan);return}
let a=decor[id]
g.drawImage(imgs[a<9?1+a:17+a-9],X,Y,240,126)
g.save();g.globalCompositeOperation='screen';g.globalAlpha=.14;rect(X,Y,240,124,palettes[level-1]);g.restore()
if(id===lift)elevator(X,Y)
furnishing(id,X,Y);modules(id,X,Y)
if(mode==='edit'&&!ok&&swap===-1)rect(X,Y,240,126,'#01081865')
if(id!==lift)ambient(a,X,Y);devices(id,X,Y);props(id,X,Y);marker(id,X,Y);districtArt(id,X,Y);if(mode==="edit"&&padState.length&&i===cursor)rect(X+6,Y+6,227,119,"#0000",gold);rect(X,Y+125,240,9,'#263458','#536087')
if(chips.includes(id)){let tint=[gold,'#41baff','#ff7163'][sector];let y=Y+58+4*Math.sin(time*4);g.shadowBlur=19;g.shadowColor=tint;rect(X+105,y,30,21,tint,'white');g.shadowBlur=0;rect(X+106,y+5,28,5,'#442800');txt('◆',X+127,y+15,10,'#442800')}
if(guards.includes(id)){let xx=guard(id);char(4,X+xx,Y+124,patrol[id].dir,patrol[id]);txt(patrol[id].heat>.5?'!':patrol[id].heat||patrol[id].listen>time?'?':'',X+xx,Y+58,22,'#ff585d')}
if(p===id&&arrival>0)enterRoom(X,Y);else if(p==id&&!hidden())char(crouch||landing>time?5:j?(v>0?2:0):keys.r||keys.l?[0,1,2,1][Math.floor(time*12)%4]:3,X+x,Y+125-j,face)
if(mode==='edit'&&id===lift){rect(X+4,Y+3,57,23,'#05102a',gold);txt('FIXO',X+32,Y+15,15,gold)}if(mode=='edit'&&ok){rect(X+2,Y+2,236,129,'#00ffee14',cyan);txt(i%4==b%4?i>b?'▼':'▲':i>b?'◀':'▶',X+20,Y+21,23,cyan)}}
