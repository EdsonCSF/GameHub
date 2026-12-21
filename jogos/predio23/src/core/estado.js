
let c=document.querySelector('canvas'),g=c.getContext('2d'),imgs=['assets/interface/menu.webp', 'assets/salas/recepcao.webp', 'assets/salas/arquivo.webp', 'assets/salas/seguranca.webp', 'assets/salas/servidores.webp', 'assets/salas/laboratorio.webp', 'assets/salas/geradores.webp', 'assets/salas/oficina.webp', 'assets/salas/diretoria.webp', 'assets/salas/ventilacao.webp', 'assets/interface/elevador.png', ...['observatorio','contencao','colapso','saguao','abandonado','iris','cristal','sentinela'].map(n=>'assets/salas/'+n+'.webp')].map(src=>{let i=new Image;i.src=src;return i}),zones=[],keys={},audio,sound=true,mode='load',level=1,best={},board,p,x,v,j,face,chips,guards,moves,time,slide,undo,notice='',until=0,inv,done=0
g.scale(2,2)
try{best=JSON.parse(localStorage.predio23||'{}')}catch{}
