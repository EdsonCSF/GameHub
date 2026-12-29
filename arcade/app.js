const $=id=>document.getElementById(id);
const normalize=text=>text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
const cards=[...document.querySelectorAll('.game-card')];
const readTags=card=>[...card.querySelectorAll('.card-tag,.release-tag')].map(t=>t.textContent.trim());
const preferred=['FPS','Tower Defense','Puzzle','Estratégia','RPG','Cartas','Arcade','Corrida','Simulação','Ação','Idle','Em teste','Beta','Alpha'];
const represented=new Set(cards.flatMap(readTags));
const filters=['Todos','Favoritos',...preferred.filter(t=>represented.has(t)),...[...represented].filter(t=>!preferred.includes(t))];
let genre='Todos';
function filterGames(){
 const term=normalize($('query').value.trim());
 let results=0;
 for(const card of cards){
  const tags=readTags(card);
  card.hidden=!(normalize(card.textContent).includes(term)&&(genre==='Todos'||tags.includes(genre)||genre==='Favoritos'&&profile.favs.includes(card.dataset.game)));
  if(!card.hidden)results++;
 }
 $('empty').hidden=results>0;
 $('empty').textContent=genre==='Favoritos'&&!profile.favs.length?'Abra a ficha de um jogo e toque em Favoritar.':'Nenhum jogo encontrado.';
}
for(const label of filters){
 const button=document.createElement('button');
 button.className='control';
 button.textContent=label;
 button.setAttribute('aria-pressed',String(label===genre));
 button.addEventListener('click',()=>{
  genre=label;
  for(const filter of $('filters').children)filter.setAttribute('aria-pressed',String(filter===button));
  filterGames();
 });
 $('filters').append(button);
}
$('query').addEventListener('input',filterGames);
const root=document.documentElement;
for(const key of ['theme','mode']){
 try{root.dataset[key]=localStorage.getItem('gh-'+key)||root.dataset[key]}catch{}
 $(key).value=root.dataset[key];
 $(key).addEventListener('change',()=>{
  root.dataset[key]=$(key).value;
  try{localStorage.setItem('gh-'+key,$(key).value)}catch{}
 });
}
$('appearance').addEventListener('click',()=>$('settings').showModal());

const versionToken=/(?:^|[^\w])v?\s*(\d{1,4}(?:\.\d{1,4}){0,3}(?:-(?:alpha|beta|rc)(?:[.-]?\d+)?)?)(?![\w.])/i;
function publishedVersion(html,rule) {
  const header=html.match(/<meta\s+name=["']game-version["']\s+content=["']([^"']+)["'][^>]*>/i)?.[1];
  const sources={
    totem:/<[^>]+id=["']menu-version["'][^>]*>([^<]+)/i,
    chopper:/<[^>]+class=["']ver-tag["'][^>]*>([^<]+)/i,
    genesis:/<[^>]+class=["']hud-footer-note["'][^>]*>([^<]+)/i,
    elemental:/<[^>]+class=["']menu-version["'][^>]*>([^<]+)/i,
    tcg:/<[^>]+id=["']game-version["'][^>]*>([^<]+)/i,
    title:/<title[^>]*>([^<]*\bv\s*\d[^<]*)<\/title>/i,
    versionTag:/<[^>]+class=["']version-tag["'][^>]*>([^<]+)/i,
    labeled:/Vers[aã]o\s*:\s*(v?\s*\d+(?:\.\d+){1,3})\b/i
  };
  const line=header||html.match(sources[rule])?.[1]||'';
  // Prefira o v explícito: o texto "NEXUS-7" ou "Combat Sector 09" não é versão.
  const explicit=line.match(/\bv\s*(\d{1,4}(?:\.\d{1,4}){0,3}(?:-(?:alpha|beta|rc)(?:[.-]?\d+)?)?)(?![\w.])/i)?.[1];
  const value=explicit||(header||rule==='labeled'?line.match(versionToken)?.[1]:null);
  return value?'v'+value.toLowerCase():null;
}
async function refreshCardVersion(card) {
  const rule=card.dataset.versionRule;
  const refugio=rule==='refugio'&&card.dataset.game==='refugio'&&
    card.origin==='https://ultimo-refugio-td-testes-0352.combatsector09.workers.dev';
  // Jogo com servidor próprio: ele mesmo informa a versão publicada.
  const servidor=rule==='servidor'&&card.origin==='https://parque-dos-esquecidos.combatsector09.workers.dev';
  if(!rule || (!refugio && !servidor && card.origin!==window.location.origin))return;
  try {
    const url=refugio?new URL('/fortaleza-api/version',card.href):servidor?new URL('/api/versao',card.href):card.href;
    const response=await fetch(url,{cache:'no-cache',credentials:refugio||servidor?'omit':'same-origin',signal:AbortSignal.timeout(6500)});
    if(!response.ok)return;
    let revision;
    if(refugio||servidor){
      const {version}=await response.json();
      if(typeof version!=='string'||!/^\d+\.\d+\.\d+$/.test(version))return;
      revision='v'+version;
    }else revision=publishedVersion(await response.text(),rule);
    if(revision){
     card.querySelector('[data-version]').textContent=revision;
     if(current===card) $('revision').textContent='Versão '+revision;
    }
  }catch{} // O valor publicado no HTML segue disponível quando a consulta falha.
}
async function refreshPublishedVersions(){
  const queue=cards.filter(c=>c.dataset.versionRule);
  await Promise.all(Array.from({length:3},async()=>{while(queue.length) await refreshCardVersion(queue.shift());}));
  if($('query').value.trim()) filterGames();
}
if('requestIdleCallback' in window) window.requestIdleCallback(refreshPublishedVersions,{timeout:1600});
else setTimeout(refreshPublishedVersions,120);
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){
    const card=cards.find(c=>c.dataset.game==='refugio');
    if(card)refreshCardVersion(card);
  }
});
const storageKey='meleka.arcade.v1';
const profile={nick:'Jogador',avatar:0,favs:[],played:[],stats:{}};
try{ Object.assign(profile,JSON.parse(localStorage.getItem(storageKey))) }catch{}
// Preserve both sets of launcher activity under the original game id.
if(profile.stats.rebote || profile.favs.includes('rebote') || profile.played.includes('rebote')){
 const previous=profile.stats.rebote
 if(previous){
  const original=profile.stats.border??={starts:0,ms:0}
  for(const key of ['starts','ms'])original[key]+=(previous[key]||0)
  delete profile.stats.rebote
 }
 for(const key of ['favs','played'])profile[key]=[...new Set(profile[key].map(id=>id==='rebote'?'border':id))]
 persist()
}
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(profile));return true}
 catch{ $('hub-offline').textContent='Armazenamento indisponível. Alterações temporárias.';$('hub-offline').hidden=false;return false }
}
const avatarSrc=i=>i===4?'arcade/meleka-192.png':'arcade/avatar'+i+'.webp';
let selected=profile.avatar;
function selectAvatar(i){
 selected=i;
 Array.from($('avatars').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
for(const [i,label] of ['Piloto','Comandante','Cachorro','Robô','Meleka'].entries()){
 const b=document.createElement('button');
 b.type='button';b.innerHTML='<img src="'+avatarSrc(i)+'" alt="'+label+'">';
 b.onclick=()=>selectAvatar(i);
 $('avatars').append(b);
}
$('portrait').src=avatarSrc(profile.avatar);
$('edit').onsubmit=e=>{
 e.preventDefault();
 profile.nick=$('nick').value.trim()||'Jogador';
 $('nick').value=profile.nick;
 profile.avatar=selected;
 $('portrait').src=avatarSrc(selected);
 $('saved').textContent=persist()?'Perfil salvo':'Salvo nesta sessão';
};
// Keep the canonical catalog order for Jogos; the home follows actual launches.
function orderCatalog(page=document.body.dataset.page){
 const recent=new Map(profile.played.map((id,i)=>[id,i]));
 const ordered=page==='home'?[...cards].sort((a,b)=>(recent.get(a.dataset.game)??Infinity)-(recent.get(b.dataset.game)??Infinity)):cards;
 for(const card of ordered)$('catalog').append(card.parentElement);
}
function record(id){
 profile.played=[id,...profile.played.filter(k=>k!==id)];
 persist();
 orderCatalog();
}
for(const card of cards){
 const id=card.dataset.game;
 card.addEventListener('click',e=>details(e,card));
 const wrap=document.createElement('article');
 card.replaceWith(wrap);wrap.append(card);
 const b=document.createElement('button');
 b.className='heart';
 b.setAttribute('aria-label','Favoritar '+card.querySelector('.card-title').textContent);
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z"/></svg>';
 const sync=()=>b.setAttribute('aria-pressed',profile.favs.includes(id));
 b.onclick=()=>{
  profile.favs=profile.favs.includes(id)?profile.favs.filter(k=>k!==id):[id,...profile.favs];
  persist();sync();filterGames();
 };
 sync();wrap.append(b);
}
function renderGoals(){
 $('goals').replaceChildren();
 for(const [label,value,max] of [['Abra seu primeiro jogo',profile.played.length,1],['Marque três favoritos',profile.favs.length,3],['Explore cinco jogos diferentes',profile.played.length,5],['Abra todos os jogos',profile.played.filter(id=>id!=='teste').length,cards.filter(c=>!c.dataset.cofre).length]]){
  const el=document.createElement('div');
  el.innerHTML=label+'<strong>'+(value>=max?'Concluído':value+' / '+max)+'</strong><progress max="'+max+'" value="'+Math.min(value,max)+'"></progress>';
  $('goals').append(el);
 }
}
function show(page){
 $('options').close();
 document.body.dataset.page=page;
 if(page==='home'||page==='games')orderCatalog(page);
 document.querySelectorAll('#dock button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===page?'page':'false'));
 if(page==='home'){
  $('query').value='';$('filters').firstChild.click();
 }
 if(page==='profile'){
  $('saved').textContent='';$('nick').value=profile.nick;selectAvatar(profile.avatar);
  $('recent').textContent=profile.played.length?'':'Seus últimos jogos vão aparecer aqui.';
  for(const id of profile.played.slice(0,3)){
   const card=cards.find(c=>c.dataset.game===id);
   if(!card)continue;
   const link=document.createElement('a');link.href=card.href;
   link.append(card.firstElementChild.cloneNode(true));link.onclick=e=>details(e,card);$('recent').append(link);
  }
 }
 if(page==='challenges')renderGoals();
 window.scrollTo(0,0);
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('heroMascot').onclick=()=>show('games');
$('menu').onclick=()=>$('options').showModal();
$('fav').onclick=()=>{show('games');$('query').value='';$('filters').children[1].click()};
show('home');
// Keep session totals on this device, independent of the games' own saves.
let current, frame, tick, timer;
const statsFor=id=>profile.stats[id]??={starts:0,ms:0};
const external=card=>card.origin!==location.origin;
const pendingKey='meleka.external.v1';
function formatTime(ms){
 const n=Math.floor(ms/1000);
 if(n<60)return n+' s';
 if(n<3600)return Math.floor(n/60)+' min '+n%60+' s';
 return Math.floor(n/3600)+' h '+Math.floor(n/60)%60+' min';
}
function updateDetails(){
 const id=current.dataset.game, stats=statsFor(id);
 const liked=profile.favs.includes(id);
 $('favorite').setAttribute('aria-pressed',String(liked));
 $('favorite').querySelector('span').textContent=liked?'Favoritado':'Favoritar';
 $('favorite').setAttribute('aria-label',liked?'Remover dos favoritos':'Favoritar');
 $('starts').textContent=stats.starts;
 $('duration').textContent=(external(current)?'≈ ':'')+formatTime(stats.ms);
 $('tracking').textContent=external(current)?
 'Tempo estimado até você voltar a esta aba. Inclui pausas. Sessões acima de 6 h são descartadas.':
 'Tempo com o jogo visível, incluindo menus. Dados deste navegador.';
}
function details(e,card){
 e.preventDefault();
 current=card;
 if(card.dataset.game==='refugio')refreshCardVersion(card);
 const label=sel=>card.querySelector(sel).textContent.trim();
 $('gameName').textContent=label('.card-title');
 $('art').src=card.querySelector('img').src;
 $('revision').textContent='Versão '+label('[data-version]');
 $('release').textContent=label('.release-tag');
 $('about').textContent=label('.card-desc');
 $('styles').replaceChildren(...Array.from(card.querySelectorAll('.card-tag'),tag=>tag.cloneNode(true)));
 updateDetails();
 $('details').showModal();
 $('details').scrollTop=0;
}
$('dismiss').onclick=()=>$('details').close();
$('favorite').onclick=()=>{
 current.parentElement.querySelector('.heart').click();
 updateDetails();
};
function checkpoint(){
 if(tick!=null){
  const delta=performance.now()-tick;
  statsFor(current.dataset.game).ms+=Math.max(0,Math.min(delta,15000));
  persist();
 }
 tick=frame&&!document.hidden?performance.now():null;
}
function stopGame(reopen=true){
 if(!frame)return;
 checkpoint();clearInterval(timer);tick=null;
 frame.remove();frame=null;
 $('session').hidden=true;
 if(reopen){updateDetails();$('details').showModal()}
}
function returned(){
 try{
  const data=JSON.parse(sessionStorage.getItem(pendingKey));
  if(!data)return;
  sessionStorage.removeItem(pendingKey);
  const elapsed=Date.now()-data.start;
  if(elapsed>0&&elapsed<=21600000&&cards.some(c=>external(c)&&c.dataset.game===data.id)){
   statsFor(data.id).ms+=elapsed;persist();
   if(current)updateDetails();
  }
 }catch{}
}
window.addEventListener('pageshow',returned);
document.addEventListener('visibilitychange',()=>{if(frame)checkpoint()});
window.addEventListener('pagehide',()=>{if(frame){checkpoint();tick=null}});
window.addEventListener('popstate',()=>{if(frame)stopGame()});
const hubReturn=$('hubReturn');
hubReturn.oncancel=e=>e.preventDefault();
function returnFromBorder(){
 if(!frame||hubReturn.open)return;
 hubReturn.showModal();
 stopGame(false);
 $('details').close();
 show('home');
 if(history.state?.melekaGame)history.back();
 setTimeout(()=>hubReturn.close(),520);
}
$('exitGame').onclick=()=>{
 if(current?.dataset.game==='border')return returnFromBorder();
 if(history.state?.melekaGame)history.back();
 else stopGame();
};
$('play').onclick=()=>{
 if(!navigator.onLine){
  $('tracking').textContent='Conecte-se à internet para iniciar o jogo.';
  return;
 }
 if(current.dataset.cofre)return pedeSenha();
 const id=current.dataset.game;
 // Abre fora do Meleka Games, para o jogo poder ser instalado como aplicativo próprio.
 if(current.dataset.abre==='navegador'&&window.open(current.href,'_blank')){
  statsFor(id).starts++;record(id);updateDetails();
  return;
 }
 if(external(current)){
  statsFor(id).starts++;record(id);updateDetails();
  try{sessionStorage.setItem(pendingKey,JSON.stringify({id,start:Date.now()}))}catch{}
  location.assign(current.href);
  return;
 }
 $('details').close();
 history.pushState({melekaGame:id},'','#jogando-'+id);
 $('session').hidden=false;
 document.getElementById('exitGame').hidden=false;
 frame=document.createElement('iframe');
 frame.title=$('gameName').textContent;
 frame.allow='fullscreen; autoplay; gamepad';
 frame.allowFullscreen=true;
 frame.addEventListener('load',()=>{
  if(!frame)return;
  try{
   if(!frame.contentDocument?.body||frame.contentDocument.title.includes('404')){
    stopGame();history.back();
    $('tracking').textContent='Não foi possível abrir o jogo. Tente novamente.';
    return;
   }
  }catch{}
  statsFor(id).starts++;record(id);
  checkpoint();timer=setInterval(checkpoint,5000);
  frame.focus();
 },{once:true});
 frame.src=current.href;
 $('session').append(frame);
};

// Laboratório: o endereço fica cifrado no cartão e só abre com a senha.
// data-cofre = base64(sal de 16 bytes + iv de 12 bytes + AES-GCM do endereço), chave PBKDF2-SHA-256 com 600 mil voltas.
async function abreCofre(cofre,senha){
 const dados=Uint8Array.from(atob(cofre),c=>c.charCodeAt(0)),texto=new TextEncoder();
 const base=await crypto.subtle.importKey('raw',texto.encode(senha),'PBKDF2',false,['deriveKey']);
 const chave=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:dados.slice(0,16),iterations:600000},base,{name:'AES-GCM',length:256},false,['decrypt']);
 return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:dados.slice(16,28)},chave,dados.slice(28)));
}
function pedeSenha(){
 $('cofre-senha').value='';$('cofre-aviso').textContent='';
 $('cofre').showModal();$('cofre-senha').focus();
}
$('cofre-fecha').onclick=()=>$('cofre').close();
$('cofre-form').onsubmit=async e=>{
 e.preventDefault();
 const botao=e.submitter||$('cofre-form').querySelector('.action');
 botao.disabled=true;$('cofre-aviso').textContent='Conferindo...';
 try{
  const endereco=await abreCofre(current.dataset.cofre,$('cofre-senha').value.trim());
  const id=current.dataset.game;
  statsFor(id).starts++;record(id);updateDetails();
  $('cofre').close();
  if(!window.open(endereco,'_blank'))location.assign(endereco);
 }catch{
  $('cofre-aviso').textContent='Senha errada. Tente de novo.';
  $('cofre-senha').value='';$('cofre-senha').focus();
 }finally{botao.disabled=false}
};

// Only accept menu events sent by the active, same-origin game.
window.addEventListener('message',event=>{
 if(!frame||event.origin!==location.origin||event.source!==frame.contentWindow||
    !event.data||event.data.game!==current.dataset.game)return;
 if(event.data.type==='meleka-menu') $('exitGame').hidden=true;
 if(event.data.type==='meleka-playing') $('exitGame').hidden=false;
 if(event.data.type==='meleka-home'){
  if(current.dataset.game==='border')return returnFromBorder();
  stopGame();
  $('details').close();
  show('home');
  if(history.state?.melekaGame)history.back();
 }
});

const hubInfo=document.querySelector('.hubInfo');
hubInfo.querySelector('[data-hub-version]').textContent='v'+document.querySelector('meta[name="application-version"]').content;
$('aboutHub').append(hubInfo.cloneNode(true));

// News uses a small published manifest, separate from games and player data.
const newsCache='meleka.news.v1';
let news=[], newsPosition=0, newsPaused=matchMedia('(prefers-reduced-motion: reduce)').matches, newsTimer;
let newsCard=null;
const newsPause=$('newsPause');
function syncNewsPause(){
 newsPause.setAttribute('aria-pressed',String(newsPaused));
 newsPause.setAttribute('aria-label',newsPaused?'Retomar rotação':'Pausar rotação');
 newsPause.firstElementChild.textContent=newsPaused?'▸':'Ⅱ';
}
function restartNews(){
 clearTimeout(newsTimer);
 if(news.length&&!newsPaused&&!document.hidden&&document.body.dataset.page==='home'&&!$('details').open&&$('session').hidden)
  newsTimer=setTimeout(()=>displayNews(newsPosition+1),6500);
}
function displayNews(position,manual=false){
 const length=news.length+1;
 newsPosition=((position%length)+length)%length;
 const entry=news[newsPosition], card=entry&&cards.find(c=>c.dataset.game===entry.game);
 newsCard=card||null;
 $('heroMascot').hidden=Boolean(card);
 $('heroNews').hidden=!card;
 if(card){
  $('newsArt').src=card.querySelector('.banner img').src;
  $('newsKind').textContent=(entry.kind==='new'?'Novo jogo':'Atualização')+' • '+entry.version;
  $('newsTitle').textContent=entry.title;
  $('newsSummary').textContent=entry.summary;
  $('heroNews').setAttribute('aria-label',entry.title+'. '+entry.summary+'. Ver jogo');
 }
 for(const [i,b] of [...$('newsDots').children].entries())b.setAttribute('aria-current',i===newsPosition?'true':'false');
 restartNews();
}
function loadNews(data){
 if(!Array.isArray(data?.entries))return;
 const valid=data.entries.filter(e=>e&&cards.some(c=>c.dataset.game===e.game)&&typeof e.version==='string'&&typeof e.title==='string'&&typeof e.summary==='string').slice(0,5);
 if(!valid.length)return;
 const key=news.map(e=>e.game+':'+e.version).join('|');
 const nextKey=valid.map(e=>e.game+':'+e.version).join('|');
 if(key===nextKey)return;
 news=valid;
 $('newsDots').replaceChildren();
 for(let i=0;i<=news.length;i++){
  const dot=document.createElement('button');dot.type='button';
  dot.setAttribute('aria-label',i===news.length?'Mascote Meleka':'Novidade '+(i+1));
  dot.onclick=()=>displayNews(i,true);
  $('newsDots').append(dot);
 }
 $('heroControls').hidden=false;
 displayNews(news.length); // keep the welcoming mascot, then rotate through the five latest.
}
async function refreshNews(){
 try{
  const response=await fetch('arcade/news.json',{cache:'no-cache',signal:AbortSignal.timeout(6500)});
  if(!response.ok)return;
  const data=await response.json();loadNews(data);
  try{localStorage.setItem(newsCache,JSON.stringify(data))}catch{}
 }catch{}
}
$('newsPrev').onclick=()=>displayNews(newsPosition-1,true);
$('newsNext').onclick=()=>displayNews(newsPosition+1,true);
newsPause.onclick=()=>{newsPaused=!newsPaused;syncNewsPause();restartNews()};
$('heroNews').onclick=e=>{if(newsCard)details(e,newsCard);restartNews()};
$('hero').addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();displayNews(newsPosition+(e.key==='ArrowLeft'?-1:1),true)}});
document.addEventListener('visibilitychange',()=>{restartNews();if(!document.hidden)refreshNews()});
$('details').addEventListener('close',restartNews);
new MutationObserver(restartNews).observe(document.body,{attributes:true,attributeFilter:['data-page']});
new MutationObserver(restartNews).observe($('session'),{attributes:true,attributeFilter:['hidden']});
syncNewsPause();
try{loadNews(JSON.parse(localStorage.getItem(newsCache)))}catch{}
refreshNews();
