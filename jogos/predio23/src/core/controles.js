function action(k){if(mode!=='play'&&mode!=='edit')return;if(arrival>0&&k!=='pause')return;if(k==='locker'&&mode==='play'&&!slide)return lockerAction();if(hidden()&&k!=='pause'&&k!=='bag'){if(k==='duck')lockerAction();return}if(k==='bag')return bag();if(k=='bait'&&level>=3)return lure();if(k=='duck'&&mode=='play'&&!slide&&!j){crouch=!crouch;return}if(k=='jump')crouch=false;if(k=='pause')return pause();if(k=='q')return m23();if(k=='z')return back();if(k=='jump'&&!j&&!slide&&mode=='play'){v=320;beep(540)}keys[k]=1}
let pointers={},drag=null
c.onpointerup=e=>{if(drag?.id==e.pointerId&&mode=='edit'){let i=drag.i;drag=null;if(swap!==-1)specialMove(i);else shift(i)}}
c.onpointercancel=()=>drag=null
c.onpointermove=e=>{if(drag?.id==e.pointerId&&swap===-1){let r=c.getBoundingClientRect();drag.x=960*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width);drag.y=530*(rotated?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)}}

function hold(e,k){pointers[e.pointerId]=k;action(k)}
c.onpointerdown=e=>{e.preventDefault();let r=c.getBoundingClientRect(),X=960*(rotated?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width),Y=530*(rotated?1-(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)
for(let [a,b,w,h,f] of zones)if(X>=a&&X<=a+w&&Y>=b&&Y<=b+h){if(typeof f=='function'){beep();f()}else hold(e,f);return}
if(mode=='edit'&&Y>=48&&Y<456){drag={id:e.pointerId,i:Math.floor(X/240)+4*(2-Math.floor((Y-48)/136)),x:X,y:Y};c.setPointerCapture(e.pointerId)}}
window.onpointerup=window.onpointercancel=e=>{delete keys[pointers[e.pointerId]];delete pointers[e.pointerId]}
for(let [k,l] of Object.entries({l:'◀',r:'▶',jump:'Pular',q:'M-23',z:'↶'})){let b=document.createElement('button');b.innerText=l;b.onpointerdown=e=>hold(e,k);pad.append(b)}
let map={KeyE:'locker',KeyI:'bag',KeyF:'bait',KeyS:'duck',ArrowDown:'duck',ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'jump',KeyQ:'q',KeyZ:'z',Escape:'pause'}
onkeydown=e=>{if(e.repeat)return;if(mode=='modal'){if(e.code=='Enter')panel.querySelector('button').click();return}if(mode==='trip'){if(e.code==='Enter')leaveFloor();return}if(mode=='menu'&&e.code=='Enter')zones[0][4]();else if(map[e.code]){e.preventDefault();action(map[e.code])}}
onkeyup=e=>delete keys[map[e.code]]
onblur=()=>{keys={};if(['edit','play'].includes(mode))pause()}
c.oncontextmenu=e=>e.preventDefault()
