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
  if(!rule || card.origin!==window.location.origin) return;
  try {
    const response=await fetch(card.href,{cache:'no-cache',credentials:'same-origin',signal:AbortSignal.timeout(6500)});
    if(!response.ok) return;
    const revision=publishedVersion(await response.text(),rule);
    if(revision) card.querySelector('[data-version]').textContent=revision;
  }catch{} // O valor publicado no HTML segue disponível quando a consulta falha.
}
async function refreshPublishedVersions(){
  const queue=cards.filter(c=>c.dataset.versionRule);
  await Promise.all(Array.from({length:3},async()=>{while(queue.length) await refreshCardVersion(queue.shift());}));
  if($('query').value.trim()) filterGames();
}
if('requestIdleCallback' in window) window.requestIdleCallback(refreshPublishedVersions,{timeout:1600});
else setTimeout(refreshPublishedVersions,120);
const storageKey='meleka.arcade.v1';
const profile={nick:'Jogador',avatar:0,favs:[],played:[]};
try{ Object.assign(profile,JSON.parse(localStorage.getItem(storageKey))) }catch{}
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
function record(id){
 profile.played=[id,...profile.played.filter(k=>k!==id)];
 persist();
}
for(const card of cards){
 const id=card.dataset.game;
 card.addEventListener('click',()=>record(id));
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
 for(const [label,value,max] of [['Abra seu primeiro jogo',profile.played.length,1],['Marque três favoritos',profile.favs.length,3],['Explore cinco jogos diferentes',profile.played.length,5],['Abra todos os jogos',profile.played.length,cards.length]]){
  const el=document.createElement('div');
  el.innerHTML=label+'<strong>'+(value>=max?'Concluído':value+' / '+max)+'</strong><progress max="'+max+'" value="'+Math.min(value,max)+'"></progress>';
  $('goals').append(el);
 }
}
function show(page){
 $('options').close();
 document.body.dataset.page=page;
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
   link.append(card.firstElementChild.cloneNode(true));link.onclick=()=>record(id);$('recent').append(link);
  }
 }
 if(page==='challenges')renderGoals();
 window.scrollTo(0,0);
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('hero').onclick=()=>show('games');
$('menu').onclick=()=>$('options').showModal();
$('fav').onclick=()=>{show('games');$('query').value='';$('filters').children[1].click()};
show('home');
