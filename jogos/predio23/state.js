
let c=document.querySelector('canvas'),g=c.getContext('2d'),imgs=['menu.webp','rooms.webp','cast.webp'].map(src=>{let i=new Image;i.src=src;return i}),sprites=[],zones=[],keys={},audio,sound=true,mode='load',level=1,best={},board,p,x,v,j,face,chips,guards,moves,time,slide,undo,notice='',until=0,inv,done=0
g.scale(2,2)
try{best=JSON.parse(localStorage.predio23||'{}')}catch{}
