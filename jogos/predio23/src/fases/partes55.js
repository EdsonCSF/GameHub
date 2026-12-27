// Fases em duas partes. Cada parte tem 3 linhas de salas e ocupa a tela inteira; o elevador liga uma à outra.
let parte55=1,pede55=1,partida55=false,carga55=null
// METAS-INICIO · movimentos de cada parte
const metas55={"4-1":[6,7],"4-2":[4,6],"5-1":[8,9],"5-2":[4,6],"6-1":[6,6],"6-2":[6,6],"7-1":[6,7],"7-2":[4,6],"8-1":[6,7],"8-2":[6,6],"9-0":[4,6],"9-1":[8,7],"9-2":[4,6],"A9-1":[4,10],"10-0":[6,5],"10-1":[6,7],"10-2":[4,9],"A10-1":[4,5],"11-0":[6,7],"11-1":[8,7],"11-2":[5,7],"A11-1":[6,7],"12-0":[5,6],"12-1":[6,6],"12-2":[5,6],"A12-1":[5,5],"13-0":[5,5],"13-1":[6,7],"13-2":[5,7],"A13-1":[5,7],"14-0":[4,6],"14-1":[5,7],"14-2":[5,5],"A14-1":[5,5],"15-0":[5,6],"15-1":[6,6],"15-2":[5,7],"A15-1":[5,5],"16-0":[4,6],"16-1":[6,6],"16-2":[4,5],"A16-1":[5,6],"17-0":[5,5],"17-1":[6,6],"17-2":[5,5],"A17-1":[4,6],"A17-2":[6,7],"18-0":[5,7],"18-1":[6,6],"18-2":[6,5],"A18-1":[5,6],"A18-2":[6,7],"19-0":[4,6],"19-1":[6,10],"19-2":[5,6],"A19-1":[5,7],"A19-2":[6,5],"20-0":[5,7],"20-1":[6,6],"20-2":[4,7],"A20-1":[4,5],"A20-2":[6,9],"21-0":[5,7],"21-1":[5,11],"21-2":[4,5],"A21-1":[5,5],"A21-2":[10,11],"22-0":[5,6],"22-1":[6,7],"22-2":[4,5],"A22-1":[5,5],"A22-2":[8,5],"23-0":[5,9],"23-1":[8,7],"23-2":[8,7],"A23-1":[6,5],"A23-2":[6,7]}
// METAS-FIM
const dividida55=(n,k,opt)=>opt?opt.type==='andar':n>8||n>3&&k>0
const meia55=()=>partida55&&parte55===1
const meio55=()=>partida55?' '+parte55+'/2':''
// A primeira parte fica com a tarefa já conhecida; a segunda, com a mais nova.
function codigos55(code){const m=Math.ceil(code.length/2),a=code.slice(0,m),b=code.slice(m);return [a,b||(sector===2?'':a.includes('V')?'A':'V')]}
const cartoes55=(n,k)=>parte55===1?1:k===0?1:k===1?Number(n%3===0):0
// menos salas por parte: no máximo dois guardas, para nunca cercarem o elevador
const guardas55=n=>Math.max(1,Math.min(2,1+Math.floor((n-3)/6)-Number(parte55===1)))
function divide55(){
 if(!partida55)return
 const code=codigos55(special?.code||tower()[1].split('/')[sector])[parte55-1]
 // painel de energia: na parte 2, ou onde houver um fusível
 if(terminal>=0&&parte55===1&&!code.includes('E'))terminal=-1
 if(parte55===1){documentRoom=workerRoom=relay=-1}
}
const idMeta55=()=>andar53()?'A'+level+'-'+special.x:level+'-'+sector
const metaParte55=()=>partida55?metas55[idMeta55()]?.[parte55-1]??8:meta53()
const chegaB55=()=>{const s=wings[level-1].filter(a=>a!==chegada52(level)&&a!==predios52[level].L);return s[1+(andar53()?special.x+2:sector)]}
function sobeParte55(){
 carga55={n:level,k:sector,opt:special,moves,time,silent,bait,emp,charge,cells:kit30.cells,spray:kit30.spray,arte:Object.values(kit30.art).filter(a=>a!==47)}
 beep(960,.3);feedback(40);transit('parte')
}
function parteDois55(){
 const q=carga55;pede55=2;start(q.n,q.k,q.opt)
 moves=q.moves;silent=q.silent
 // o elevador recarrega: ninguém começa a segunda parte sem saída
 bait=Math.max(1,q.bait);emp=Math.max(1,q.emp);charge=Math.max(charge,q.charge)
 kit30.cells=Math.max(1,q.cells);kit30.spray=Math.max(kit30.spray,q.spray);kit30.guide=false
 say('Parte 2 de 2 • progresso guardado no elevador',3600)
}
const inicio55=()=>start(level,sector,special)
const fimBase55=finish
finish=function(){
 if(meia55())return sobeParte55()
 if(parte55===2)time+=carga55.time
 // terminou a fase inteira: repetir e sair voltam a valer para ela toda
 const r=fimBase55();parte55=1;partida55=false;return r
}
