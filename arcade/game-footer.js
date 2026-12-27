// Shared by the standalone HTML games. No network, account or save access.
(() => {
 const script=document.currentScript;
 const game=script.dataset.game;
 const hub=new URL('../',script.src);
 // Original creation dates only. Never derive from commits or build dates.
 const entries={
  chopper:['#menuScreen','.ver-tag','04/2026'],
  totem:['#screen-menu','#menu-version','06/2026','.game-version.standalone'],
  genesis:['#startScreen','.hud-footer-note','07/2026'],
  elemental:['#scr-menu','.menu-version','09/2026'],
  mundo:['#menu','.footer-tagline','06/2026'],
  spider:['#startScreen','title','06/2026'],
  aranhas:['#screen-menu','title','06/2026','.menu-version'],
  runner:['#menuScreen','.footer','09/2025'],
  tcg:['#menu-screen-new','#game-version','01/2026'],
  miner:['#ui-menu','.version-tag','01/2026','.footer-info'],
  dungeon:['#main-menu','.footer-credits','01/2026'],
  border:['#menu-principal','title','12/2025'],
  enduro:['#startScreen','.footer-info','09/2025'],
  parque:['#inicio','title','12/2026']
 };
 const [selector,source,created,extra]=entries[game];
 const extraMenu={runner:'#nameScreen,#playerSelectionScreen',tcg:'#login-screen'}[game];
 const menus=[...document.querySelectorAll(extraMenu?selector+','+extraMenu:selector)];
 const menu=document.querySelector(selector);
 if(!menu)return;
 const old=menu.querySelector(source)||document.querySelector(source);
 const original=old?.textContent.trim()||'';
 const match=original.match(/(?:versão:\s*|\bv\s*)v?(\d+(?:\.\d+)*(?:-(?:alpha|beta|rc)[.\d]*)?)/i);
 const version=match?'v'+match[1].toLowerCase():'v0.1.0';
 const host=document.createElement('div');
 host.id='meleka-footer';
 const shadow=host.attachShadow({mode:'open'});
 shadow.innerHTML=`
 <style>
 :host{all:initial;display:block;position:fixed;bottom:0;left:0;right:0;z-index:2147483000;color-scheme:dark}
 :host([hidden]){display:none!important}
 *{box-sizing:border-box}
 footer{display:flex;align-items:center;justify-content:center;gap:10px;padding:5px max(6px,env(safe-area-inset-right)) calc(5px + env(safe-area-inset-bottom)) max(6px,env(safe-area-inset-left));background:linear-gradient(110deg,#100922,#25103b,#130a26);box-shadow:0 -1px #934ac1;color:#f7efff;font:12px/1.45 system-ui,sans-serif;text-align:left}
 a,button{font:inherit;text-decoration:none;color:inherit;cursor:pointer}
 a:focus-visible,button:focus-visible{outline:2px solid #caff17;outline-offset:2px}
 #home{display:flex;align-items:center;gap:3px;min-height:44px;border-radius:13px;padding:0 5px;background:#431666;color:#cdff15;font-size:19px}
 img{width:50px;height:35px;object-fit:contain}
 .line{display:flex;flex-wrap:wrap;column-gap:6px;justify-content:center}
 b{color:#ceff21}
 .email{text-decoration:underline;text-underline-offset:2px;color:#e1c0ff}
 button{background:#42225a;border:1px solid #a276d3;border-radius:12px;padding:9px}
 dialog{color:white;background:#1b0b31;border:1px solid #ad68e5;border-radius:18px;max-width:min(90vw,400px);font:15px/1.55 system-ui;white-space:pre-line}
 dialog::backdrop{background:#090017c9}
 @media(max-width:410px){footer{font-size:11px;gap:5px}img{width:41px}#home{padding:0 3px}button{padding:9px 5px}}
 </style>
 <footer><a id="home" title="Voltar ao Meleka Games" aria-label="Voltar ao Meleka Games" target="_top">‹<img alt=""></a>
 <div><div class="line"><b id="version"></b><span id="creation"></span></div>
 <div class="line"><span>Edson CSF</span><a class="email" href="mailto:edsony1@gmail.com">edsony1@gmail.com</a></div></div>
 </footer>`;
 const $=s=>shadow.querySelector(s);
 $('#home').href=hub.href;
 $('img').src=new URL('slime.webp',script.src).href;
 $('#version').textContent='Versão '+version;
 $('#creation').textContent='Criação '+(created||'a confirmar');
 const credits={
  aranhas:'Áudio do jogo • Pixabay',
  genesis:'NEXUS-7 • Protocolo de não-interferência ativo',
  dungeon:'The Kings Dungeon RPG • A Coroa do Eclipse',
  miner:'Stellar Miners • Cooldown Fix',
  totem:'Totem Ascension • Eras da Ascensão'
 };
 const copyright=(game==='tcg'?old?.parentElement?.parentElement?.innerText||original:original).match(/©[^\n]*/)?.[0];
 const notes=[credits[game],copyright].filter(Boolean);
 if(notes.length){
  const button=document.createElement('button');
  button.textContent='Créditos';
  const dialog=document.createElement('dialog');
  dialog.setAttribute('aria-label','Créditos');
  dialog.innerHTML='<strong>Créditos</strong><p></p><button>Fechar</button>';
  dialog.querySelector('p').textContent='Criação • Edson CSF\n'+notes.join('\n');
  button.onclick=()=>dialog.showModal();
  dialog.querySelector('button').onclick=()=>dialog.close();
  $('footer').append(button);shadow.append(dialog);
 }
 const hide=el=>el?.style.setProperty('display','none','important');
 if(game==='tcg')hide(old?.parentElement?.parentElement);
 else if(source!=='title'&&game!=='mundo')hide(old);
 if(game==='mundo'&&old)old.innerHTML='<span>15 regiões.</span> &nbsp;Segredos sem fim.';
 if(extra)hide(document.querySelector(extra));
 host.hidden=true;
 document.body.append(host);
 let embedded=false;
 try{embedded=window.parent!==window&&window.parent.location.origin===hub.origin}catch{}
 const tell=type=>{if(embedded)window.parent.postMessage({type,game},hub.origin)};
 $('#home').onclick=e=>{
  if(embedded&&window.parent.location.origin===hub.origin&&window.parent.document.getElementById('session')?.contains(window.frameElement)){
   e.preventDefault();tell('meleka-home');
  }
 };
 function sync(){
  const visible=menus.some(menu=>menu.getClientRects().length>0&&getComputedStyle(menu).visibility!=='hidden');
  if(visible===!host.hidden)return;
  host.hidden=!visible;
  if(!visible)$('dialog')?.close();
  tell(visible?'meleka-menu':'meleka-playing');
 }
 const observer=new MutationObserver(sync);
 const size=new ResizeObserver(sync);
 for(const screen of menus){
  observer.observe(screen,{attributes:true,attributeFilter:['style','class','hidden']});
  size.observe(screen);
 }
 new ResizeObserver(()=>{
  if(host.hidden)return;
  for(const screen of menus)screen.style.setProperty('--meleka-space',host.offsetHeight+'px');
 }).observe(host);
 const reserve=document.createElement('style');
 reserve.textContent=(extraMenu?selector+','+extraMenu:selector)+'{box-sizing:border-box!important;padding-bottom:var(--meleka-space,58px)!important;overflow-y:auto!important;justify-content:safe center}';
 document.head.append(reserve);
 sync();
})();
