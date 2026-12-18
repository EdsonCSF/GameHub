// Os números identificam artes, nunca posições no tabuleiro.
const temas = [
 [1,  'Administração', [0,1,2,3,4,5,6,7,8,9,12]],
 [4,  'Vigilância',    [0,1,2,3,5,6,7,8,9,10,12,4]],
 [8,  'Controle',      [1,2,3,4,5,6,8,9,10,12,15,7]],
 [11, 'Sentinela',     [16,1,2,3,4,5,6,8,9,10,15,12]],
 [13, 'Área isolada',  [13,10,1,2,3,4,5,6,8,9,15,16]],
 [16, 'Manutenção',    [5,8,6,3,1,2,9,10,13,15,16,4]],
 [19, 'Colapso',       [11,5,6,8,1,2,3,4,9,10,13,15,16]],
 [20, 'Diretoria',     [7,15,0,1,2,3,4,6,9,10,12,13,16]],
 [23, 'Núcleo',        [14,15,16,13,10,9,8,5,4,3,2]]
]
let decor=[]
function distribuir(){
 const [inicio,nome,pool]=temas.filter(([n])=>level>=n).pop()
 let seed=level*937+sector*97
 function shuffle(list){
  for(let i=list.length-1;i>0;i--){
   seed=(seed*16807)%2147483647
   const k=seed%(i+1)
   ;[list[i],list[k]]=[list[k],list[i]]
  }
  return list
 }
 const salas=shuffle([pool[0],...shuffle(pool.slice(1)).slice(0,10)])
 decor=[]
 for(const id of board)if(id>=0)decor[id]=salas.pop()
}
const fixtures=new Image()
fixtures.src='assets/salas/modulos.svg'
imgs.push(fixtures)
function furnishing(id,X,Y){
 const kind=[2,6,12,14,15,17].includes(level)?0:[3,9,11,16,18,19].includes(level)?1:2
 if(id===lift||decor[id]===8||id%3!==sector&&id!==8)return
 g.drawImage(fixtures,80*kind,0,80,112,X+(id%2?167:4),Y+34,65,91)
}
