function action(k){if(mode!=='play'&&mode!=='edit')return;if(kit30.tray){kit30.tray=false;if(k==='bag')return;if(k!=='pause'&&k!=='bag'&&k!=='q')return}if(arrival>0&&k!=='pause')return;if(k==='locker'&&mode==='play'&&!slide)return lockerAction();if(hidden()&&k!=='pause'&&k!=='bag'){if(k==='duck')lockerAction();return}if(k==='bag')return mode==='play'?toggle33():bag();if(k=='bait')return lure();if(k=='duck'&&mode=='play'&&!slide&&!j){crouch=!crouch;return}if(k=='jump')crouch=false;if(k=='pause')return pause();if(k=='q')return m23();if(k=='z')return back();if(k=='jump'&&!j&&!slide&&mode=='play'){v=320;beep(540)}keys[k]=1}
let pointers={},drag=null,itemDrag=null
function point30(e){
 const r=c.getBoundingClientRect(),a=(e.clientX-r.left)/r.width,b=(e.clientY-r.top)/r.height
 return {X:960*(rotated?b:a),Y:530*(rotated?1-a:b)}
}
c.onpointerup=e=>{
 if(itemDrag?.id===e.pointerId){
  const {X,Y}=point30(e),{i}=itemDrag;itemDrag=null
  if(mode!=='play')return
  kit30.tray=false
  if(slot33(X,Y)===i)return i===4?dash33():item30(i)
  if(i===4)return
  if(Y<46||Y>=427)return
  const idx=board.indexOf(p),z=zoom,pan=(n,w)=>Math.min(0,Math.max(w*(1-z),w/2-n*z))
  const col=Math.floor((X-pan(idx%4*240+x,960))/z/240)
  const row=2-Math.floor(((Y-46)*408/381-pan((2-(idx>>2))*136+80,408))/z/136)
  const dest=board[row*4+col]
  if(!i||dest===p)item30(i,dest);else say('Arraste até Nico')
  return
 }
if(drag?.id==e.pointerId&&mode=='edit'){c.onpointermove(e);let i=drag.i,from=swap===-1?progress30(drag)*.82:0,accept=Math.hypot(drag.x-drag.x0,drag.y-drag.y0)<10||progress30(drag)>=.5;drag=null;if(!accept)return;if(swap!==-1)specialMove(i);else shift(i,from)}}
c.onpointercancel=()=>{drag=null;itemDrag=null}
c.onpointermove=e=>{if(itemDrag?.id===e.pointerId)Object.assign(itemDrag,point30(e));if(drag?.id==e.pointerId&&swap===-1){let r=c.getBoundingClientRect();drag.x=960*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width);drag.y=530*(rotated?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height);drag.y=46+(drag.y-46)*408/381}}

function hold(e,k){pointers[e.pointerId]=k;action(k)}
c.onpointerdown=e=>{e.preventDefault();let r=c.getBoundingClientRect(),X=960*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width),Y=530*(rotated?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)
if(mode==='play'&&kit30.tray&&slot33(X,Y)>=0){
 itemDrag={id:e.pointerId,i:slot33(X,Y),X,Y};c.setPointerCapture(e.pointerId);return
}
for(let [a,b,w,h,f] of zones)if(X>=a&&X<=a+w&&Y>=b&&Y<=b+h){if(typeof f=='function'){beep();f()}else hold(e,f);return}
Y=46+(Y-46)*408/381;if(mode=='edit'&&Y>=48&&Y<456){drag={id:e.pointerId,i:Math.floor(X/240)+4*(2-Math.floor((Y-48)/136)),x:X,y:Y,x0:X,y0:Y};c.setPointerCapture(e.pointerId)}}
window.onpointerup=window.onpointercancel=e=>{delete keys[pointers[e.pointerId]];delete pointers[e.pointerId]}
for(let [k,l] of Object.entries({l:'◀',r:'▶',jump:'Pular',q:'M-23',z:'↶'})){let b=document.createElement('button');b.innerText=l;b.onpointerdown=e=>hold(e,k);pad.append(b)}
let map={KeyE:'locker',KeyI:'bag',KeyF:'bait',KeyS:'duck',ArrowDown:'duck',ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'jump',KeyQ:'q',KeyZ:'z',Escape:'pause'}
onkeydown=e=>{if(e.repeat)return;if(mode==='cast'){e.preventDefault();return castKey31(e.code)}if(mode=='modal'){const pin=panel.querySelector('#pin32');if(pin){e.preventDefault();if(/^\d$/.test(e.key))pin.input32(e.key);else if(e.key==='Backspace')pin.input32('Apagar');else if(e.key==='Escape')options(menu);return}if(e.code=='Enter')panel.querySelector('button').click();return}if(mode==='trip'){if(e.code==='Enter')leaveFloor();return}if(mode=='menu'&&e.code=='Enter')zones[0][4]();else if(e.code==='KeyX')special30();else if(map[e.code]){e.preventDefault();action(map[e.code])}}
onkeyup=e=>delete keys[map[e.code]]
onblur=()=>{keys={};if(['edit','play'].includes(mode))pause()}
c.oncontextmenu=e=>e.preventDefault()
