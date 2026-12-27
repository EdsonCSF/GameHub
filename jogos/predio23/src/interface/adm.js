// Sessão local e temporária. A campanha fica separada de todas as simulações.
const admin32=(()=>{
 let original=null,page=0,attempts=0,waitUntil=0
 const active=()=>original!==null
 function hook(){
  const title=panel.querySelector('h2')
  if(!title)return
  let taps=0,last=0
  title.onclick=()=>{
   const now=performance.now()
   taps=now-last<1100?taps+1:1;last=now
   if(taps>=5)login()
  }
 }
 async function verify(code){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveBits'])
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(atob('k6F511qZ9yawsqsKvmI2Kw=='),c=>c.charCodeAt(0)),iterations:600000,hash:'SHA-256'},k,256)
  return btoa(String.fromCharCode(...new Uint8Array(bits)))==='B7Sc6mw0BIMkwZigQB2p1suxCIz2VjM2gVzqibqhGr0='
 }
 function login(){
  let pin='',busy=false
  function drawPin(msg=''){display.textContent=msg||'● '.repeat(pin.length)+'○ '.repeat(6-pin.length)}
  async function enter(d){
   if(busy)return
   if(Date.now()<waitUntil)return drawPin('Aguarde '+Math.ceil((waitUntil-Date.now())/1000)+' s')
   pin=d==='Apagar'?pin.slice(0,-1):pin+d;drawPin()
   if(pin.length!==6)return
   busy=true;drawPin('Verificando…')
   const value=pin;pin=''
   try{
    const ok=await verify(value)
    if(!display.isConnected||mode!=='modal')return
    if(ok){
     attempts=0;original=log;log=JSON.parse(JSON.stringify(original));mapList(0)
    }else{
     if(++attempts%5===0)waitUntil=Date.now()+30000
     drawPin('Senha incorreta')
    }
   }catch{drawPin('Abra pelo endereço HTTPS do jogo.')}
   finally{busy=false}
  }
  modal('ACESSO ADM','<strong id="pin32"></strong>',[...['1','2','3','4','5','6','7','8','9','Apagar','0'].map(d=>[d,()=>enter(d)]),['Voltar',()=>options(menu)]])
  panel.firstChild.classList.add('key32')
  const display=panel.querySelector('#pin32');drawPin()
  display.input32=enter
 }
 function leave(){
  if(original)log=original
  original=null;slide=null;undo=null;page=0
 }
 function mapList(n=page){
  if(!active())return
  slide=undo=null;stopMotor31();page=n
  modal('ADM • MAPAS','Testes sem gravação · '+(n+1)+'/3',[
   ...sites.slice(n*8,n*8+8).map((s,i)=>[site(n*8+i+1),()=>building(n*8+i+1)]),
   ['◀',n?()=>mapList(n-1):null],['▶',n<2?()=>mapList(n+1):null],
   ['Laboratório',()=>builder()],['Elenco e animações',()=>gallery31()],['Guia',()=>atlas30()],['Sair do ADM',menu]
  ])
 }
 function building(n){
  if(!active())return
  modal('ADM • '+site(n),'Escolha o teste',[
   ...[0,1,2].map(k=>[floorAt(n,k)+' · '+floorName(k),()=>start(n,k)]),
   ...lista53(n).map(a=>[1+a.x+'º · Andar novo',()=>iniciaAndar53(n,a.x)]),
   ...(annexId(n)?[['Secreto 2S',()=>startHidden(n)]]:[]),
   ...(encounters[n]?[['Chefe · '+encounters[n][0],()=>startBoss(n)]]:[]),
   ['Voltar',()=>mapList()],['Sair do ADM',menu]
  ])
 }
 function result(){
  modal('ADM • '+here(),'Teste concluído · '+moves+' movimentos · sem gravação',[['Repetir',again],['Outro andar',()=>building(level)],['Mapas',()=>mapList()],['Sair do ADM',menu]])
 }
 return {hook,active,leave,mapList,result}
})()
