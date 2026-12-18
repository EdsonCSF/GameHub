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
function hub(){if(parent!==window)parent.postMessage({game:'predio23',type:'meleka-home'},location.origin);else location.href='../../index.html'}
function options(ret){
 const change=f=>()=>{f();try{localStorage.p23opt=JSON.stringify([zoom,large,music,sound])}catch{}options(ret)}
 modal('CONFIGURAÇÕES','A visão completa volta ao ativar o M-23.',[['Voltar',ret],['Tela cheia',()=>document.fullscreenElement?document.exitFullscreen():full()],['Zoom '+Math.round(100*zoom)+'%',change(()=>zoom=zoom==1?1.25:zoom==1.25?1.5:1)],['Botões '+(large?'grandes':'normais'),change(()=>large=!large)],['Música '+(music?'ON':'OFF'),change(()=>music=!music)],['Efeitos '+(sound?'ON':'OFF'),change(()=>sound=!sound)],['Créditos',()=>modal('PRÉDIO 23','Meleka Games · Dezembro de 2026 · v0.2.0',[['Voltar',()=>options(ret)]])]])
}
let floorPage=0
let born=0; function floors(page){born=performance.now();
 floorPage=page
 let s='',opts=[['Voltar',menu]]
 for(let n=Math.min(23,page+5);n>page;n--){
 let open=n==1||best[n-1],label=String(n).padStart(2,'0')
 s+='<button class="floor" '+(open?'onclick="if(performance.now()-born>260)start('+n+')"':'disabled')+' style="background-position:0 '+(n%3*50)+'%"><b>'+label+'</b><span>'+(best[n]?'★'.repeat(medals[n]||1)+' · '+best[n]+' mov.':open?'JOGAR ›':'BLOQUEADO')+'</span></button>'
 }
 if(page>0)opts.push(['↓ Descer',()=>floors(page-5)])
 if(page<20)opts.push(['↑ Subir',()=>floors(page+5)])
 modal('ANDARES',s,opts)
}
let beat=0
function note(f,d,amp=.035,end=f){
 if(!audio)return
 let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime
 o.type='triangle';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 a.gain.value=amp;a.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(a).connect(audio.destination);o.start();o.stop(t+d)
}
setInterval(()=>{
 if(document.hidden||!music||!audio||mode==='modal')return
 let alert=mode==='play'&&guards.includes(p),line=alert?[55,110,58,110]:mode==='menu'?[110,165,220,330,98,147,196,294]:[73,146,220,293,65,130,196,261]
 if(alert||beat%2==0)note(line[(alert?beat:beat/2)%line.length],alert?.26:1.15)
 if(beat%8==0)note(line[0]/2,2,.07)
 beat++
},175)
function ambient(a,X,Y){
 let t=time*4
 if(a==8){g.save();g.translate(X+153,Y+66);g.rotate(t);for(let i=0;i<6;i++){g.rotate(Math.PI/3);rect(4,-4,28,8,'#45b5ca90')}g.restore()}
 for(let i=0;i<7;i++){
 let f=(t*.35+i/7)%1
 if(a==5||a==8){g.fillStyle='rgba(225,245,255,'+(.12*(1-f))+')';g.beginPath();g.arc(X+36+8*Math.sin(i+t),Y+110-60*f,3+10*f,0,7);g.fill()}
 if(a==3||a==2||a==1)rect(X+42+i*18,Y+38+(i%3)*15,4,2,Math.sin(i+t)>0?'#30ffff':'#153c4a')
 if(a==4)rect(X+155+i*3,Y+80-34*f,2,3,cyan)
 }
 if(a==7)rect(X+22+(time*32)%146,Y+26,8,2,gold)
}
