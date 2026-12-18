const stage=document.querySelector('section')
let rotated=false,zoom=1.25,music=true,large=false,first=true,medals={}
try{Object.assign(medals,JSON.parse(localStorage.p23medals||'{}'));[zoom,large,music,sound]=JSON.parse(localStorage.p23opt||'[1.25,false,true,true]')}catch{}
function layout(){
 let w=innerWidth,h=innerHeight
 rotated=h>w
 if(rotated)[w,h]=[h,w]
 const mobile=matchMedia('(pointer:coarse)').matches||h<600
 let W=Math.min(w,h*(mobile?2.42:1.95)),H=Math.min(h,W/(mobile?1.42:1.76))
 Object.assign(stage.style,{position:'absolute',left:'50%',top:'50%',width:W+'px',height:H+'px',transform:'translate(-50%,-50%) rotate('+(rotated?90:0)+'deg)'})
 stage.style.setProperty('--unit',H/530+'px')
}
layout()
addEventListener('resize',layout)
async function full(){
 try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen({navigationUI:'hide'})}catch{}
 try{if(document.fullscreenElement)await screen.orientation.lock('landscape')}catch{}
 layout()
}
addEventListener('pointerdown',()=>{if(first){first=false;if(navigator.maxTouchPoints)full()}if(window.AudioContext){audio??=new AudioContext();audio.resume()}},{capture:true})
function hub(){if(parent!==window)parent.postMessage({game:'predio23',type:'meleka-home'},location.origin);else location.href='https://edsoncsf.github.io/GameHub/'}
