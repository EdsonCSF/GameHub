// Entrada na fase em três tempos: Nico de perto, prédio inteiro e nome da fase.
const PORTA48=1.7,ABRE48=.75,NOME48=1.35
let total48=PORTA48,curta48=false,ultima48=''
const passou48=()=>total48-arrival
const startBase48=start
start=function(...a){
 const r=startBase48(...a),chave=runId+'|'+(special?JSON.stringify(special):'')
 // Repetir a mesma fase mostra só a porta, sem a apresentação inteira.
 curta48=chave===ultima48||parte55===2;ultima48=chave
 total48=curta48?PORTA48:PORTA48+ABRE48+NOME48;arrival=total48
 return r
}
// Aproximação da câmera durante a entrada. null = câmera normal.
function zoom48(){
 if(!(arrival>0)||mode!=='play')return null
 if(quiet)return todo53()
 const t=passou48(),perto=2.15
 if(curta48)return perto+(zoom53()-perto)*smooth31((t-1)/.7)
 return perto+(todo53()-perto)*smooth31((t-PORTA48+.15)/ABRE48)
}
faixa40=function(){
 if(!(arrival>0)||mode!=='play'||curta48)return
 const t=passou48()-(quiet?0:PORTA48+ABRE48-.2);if(t<=0)return
 const e=smooth31(t/.25)*smooth31(arrival/.25),cor=palettes[level-1],y=196,l=480*e
 g.save();g.setTransform(2,0,0,2,0,0);g.globalAlpha=.45*e;rect(0,46,960,381,'#02040e');g.globalAlpha=e
 const q=g.createLinearGradient(0,0,960,0);q.addColorStop(0,'#040a1c00');q.addColorStop(.22,'#040a1cf5');q.addColorStop(.78,'#040a1cf5');q.addColorStop(1,'#040a1c00');g.fillStyle=q;g.fillRect(0,y,960,104)
 rect(480-l,y,l*2,3,cor);rect(480-l,y+101,l*2,3,cor)
 txt(site(level),480-50*(1-e),y+38,34,'white')
 txt(fighting()?encounters[level]?.[0]||'Chefe':floorCode()+' · '+(annex()?'Secreto':nome53()+' · '+tower()[0]),480+50*(1-e),y+74,18,cor)
 g.restore()
}
const passoBase48=step
step=function(dt){
 const antes=arrival;passoBase48(dt)
 // sai da vista geral para o zoom de jogo sem salto
 if(antes>0&&arrival<=0&&!curta48&&!quiet)kit30.zoomIn=.23
}
// Tocar em qualquer lugar pula a apresentação.
c.addEventListener('pointerdown',()=>{if(arrival>.05&&mode==='play'&&passou48()>.35){arrival=.01}},true)
