const stage=document.querySelector('section')
// Quanto o palco gira para ficar sempre na mesma posição do aparelho: 0, 90, 180 ou 270.
let giroTela=0,rotated=false,zoom=1.25,music=true,large=false,first=true,medals={}
try{Object.assign(medals,JSON.parse(localStorage.p23medals||'{}'));[zoom,large,music,sound]=JSON.parse(localStorage.p23opt||'[1.25,false,true,true]')}catch{}
function layout(){
 let w=innerWidth,h=innerHeight
 rotated=h>w
 const lado=screen.orientation?.type||'',toque=matchMedia('(pointer:coarse)').matches
 giroTela=rotated?(toque&&lado==='portrait-secondary'?270:90):(toque&&lado==='landscape-secondary'?180:0)
 if(rotated)[w,h]=[h,w]
 const mobile=matchMedia('(pointer:coarse)').matches||h<600
 let W=Math.min(w,h*(mobile?2.42:1.95)),H=Math.min(h,W/(mobile?1.42:1.76))
 Object.assign(stage.style,{position:'absolute',left:'50%',top:'50%',width:W+'px',height:H+'px',transform:'translate(-50%,-50%) rotate('+giroTela+'deg)'})
 stage.style.setProperty('--unit',H/530+'px')
}
layout()
addEventListener('resize',layout)
// Virar de um lado deitado para o outro não dispara resize.
screen.orientation?.addEventListener?.('change',()=>{layout();travaTela()})
document.addEventListener('fullscreenchange',()=>{layout();travaTela()})
// Um lado só. 'landscape' aceitaria os dois e o sensor ficaria trocando.
async function travaTela(){
 if(!navigator.maxTouchPoints||document.hidden)return
 try{await screen.orientation.lock('landscape-primary')}catch{}
}
addEventListener('pagehide',()=>{try{screen.orientation.unlock()}catch{}})
// Posição do toque dentro do palco, de 0 a 1, em qualquer giro.
function noPalco(e,r){
 const a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height
 return giroTela===90?[b,1-a]:giroTela===180?[1-a,1-b]:giroTela===270?[1-b,a]:[a,b]
}
const eixoPalco=e=>giroTela===90?-e.clientX:giroTela===180?-e.clientY:giroTela===270?e.clientX:e.clientY
async function full(){
 try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen({navigationUI:'hide'})}catch{}
 await travaTela()
 layout()
}
addEventListener('pointerdown',()=>{if(!first)travaTela();if(first){first=false;if(navigator.maxTouchPoints)full()}if(window.AudioContext){audio??=new AudioContext();audio.resume()}},{capture:true})
function hub(){if(parent!==window)parent.postMessage({game:'predio23',type:'meleka-home'},location.origin);else location.href='https://edsoncsf.github.io/GameHub/'}
