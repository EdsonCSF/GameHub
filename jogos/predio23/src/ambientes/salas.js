function room(i,X,Y){let id=board[i],b=board.indexOf(-1),ok=swap===-1?allowed(i,b):id>=0&&i!==lift
if(id===-2){rect(X,Y,240,134,'#040b20');for(let a=0;a<240;a+=24)rect(X+a,Y+117,12,5,'#785337');txt('POÇO',X+120,Y+66,15,'#687693');return}
if(id<0){g.setLineDash([9,7]);rect(X+6,Y+5,228,123,'#061128',cyan);g.setLineDash([]);txt('Espaço livre',X+120,Y+66,19,cyan);return}
let a=decor[id]
background30(id,X,Y)
g.save();g.globalCompositeOperation='screen';g.globalAlpha=.14;rect(X,Y,240,124,palettes[level-1]);g.restore()
if(id===lift)elevator(X,Y)
modules(id,X,Y)
if(mode==='edit'&&!ok&&swap===-1)rect(X,Y,240,126,'#01081865')
devices(id,X,Y);props(id,X,Y);marker(id,X,Y);districtArt(id,X,Y);labels30(id,X,Y);if(mode==="edit"&&padState.length&&i===cursor)rect(X+6,Y+6,227,119,"#0000",gold);rect(X,Y+125,240,9,'#263458','#536087')
if(chips.includes(id))item40('cartao'+sector,X+120,Y+62,cores40[sector])
if(guards.includes(id)){const xx=guard(id),q=patrol[id],pinta=()=>{guard31(q,X+xx,Y+125);txt(q.heat>.5?'!':q.heat||q.listen>time?'?':'',X+xx,Y+58,22,'#ff585d')};frente45?frente45.push(pinta):pinta()}
if(p===id&&arrival>0)enterRoom(X,Y);else if(p==id&&!hidden()){const u=X+x,w=Y+125-j,pinta=()=>nico31(u,w);frente45?frente45.push(pinta):pinta()}
if(mode==='edit'&&id===lift){rect(X+4,Y+3,57,23,'#05102a',gold);txt('FIXO',X+32,Y+15,15,gold)}if(mode=='edit'&&ok){rect(X+2,Y+2,236,129,'#00ffee14',cyan);txt(i%4==b%4?i>b?'▲':'▼':i>b?'◀':'▶',X+20,Y+21,23,cyan)}}
