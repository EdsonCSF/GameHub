// Áudio gravado do Genesis Colony: 4 músicas e 12 efeitos em MP3.
// Os nomes das funções antigas (playClickSound, startMusic...) continuam valendo.
const AUDIO_V='?v=471';

// ---------- Efeitos ----------
// v: volume. gap: intervalo mínimo em ms. world: disparado pela simulação, segue o botão ♫.
const SFX={
 click:{v:.38,gap:60},
 open:{v:.42,gap:150},
 send:{v:.5,gap:200},
 error:{v:.55,gap:250},
 planet:{v:.42,gap:200},
 save:{v:.5,gap:400},
 loan:{v:.6,gap:400},
 end:{v:.9,gap:2000},
 era:{v:.42,gap:8000,world:true},
 vassal:{v:.6,gap:6000,world:true},
 war:{v:.6,gap:8000,world:true},
 ghost:{v:.95,gap:5000,world:true}
};
let audioCtx=null,sfxGain=null;
const sfxFiles={},sfxBuffers={},sfxLast={};
for(const name of Object.keys(SFX)){
 sfxFiles[name]=fetch('sfx/'+name+'.mp3'+AUDIO_V)
  .then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
  .catch(e=>{console.warn('Efeito indisponível: '+name,e);return null});
}
function initAudio(){
 if(audioCtx)return;
 try{
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  sfxGain=audioCtx.createGain();
  sfxGain.gain.value=.5;
  sfxGain.connect(audioCtx.destination);
  for(const name of Object.keys(SFX))sfxFiles[name].then(data=>{
   if(data)audioCtx.decodeAudioData(data,b=>{sfxBuffers[name]=b},()=>console.warn('Efeito inválido: '+name));
  });
 }catch(e){console.warn('Audio not supported:',e)}
}
function resumeAudio(){
 if(audioCtx&&audioCtx.state!=='running')audioCtx.resume().catch(()=>{});
}
function playSfx(name){
 const s=SFX[name];
 if(!s||(s.world&&(!musicPlaying||document.hidden)))return;
 if(!audioCtx){
  // Fora de um toque o navegador bloquearia o som de qualquer forma.
  if(s.world)return;
  initAudio();
 }
 if(!audioCtx)return;
 resumeAudio();
 const now=performance.now();
 if(now-(sfxLast[name]??-1e9)<s.gap)return;
 sfxLast[name]=now;
 const fire=()=>{
  const src=audioCtx.createBufferSource(),g=audioCtx.createGain();
  src.buffer=sfxBuffers[name];g.gain.value=s.v;
  src.connect(g);g.connect(sfxGain);src.start();
 };
 if(sfxBuffers[name])fire();
 // O primeiro toque pode chegar antes da decodificação.
 else setTimeout(()=>{if(sfxBuffers[name])fire()},150);
}
function playClickSound(){playSfx('click')}
function playSendSound(){playSfx('send')}
function playErrorSound(){playSfx('error')}
function playOpenModalSound(){playSfx('open')}

// ---------- Música ----------
// Dois players se revezam, para a troca de faixa ser suave e baixar só a música em uso.
const TRACKS={menu:{v:.62},gameplay:{v:1},orbital:{v:.66},crise:{v:.72}};
const FADE_MS=1100,CRISIS_MS=45000;
let musicPlaying=false,musicScene='menu',crisisUntil=0,orbitSince=0,orbitLeft=-1e9;
const trackPos={};
const decks=[0,1].map(()=>{
 const el=new Audio();
 el.loop=true;el.preload='auto';
 return {el,track:null,level:0,goal:0};
});
let deck=decks[0];
function deckPlay(d){d.el.play().catch(()=>{})}
function setTrack(name,restart=false){
 if(deck.track===name&&!restart){deck.goal=musicPlaying&&name?1:0;return}
 const old=deck;
 if(old.track){old.goal=0}
 deck=decks[0]===old?decks[1]:decks[0];
 if(!name){deck.el.pause();deck.track=null;deck.goal=deck.level=0;return}
 const same=deck.track===name;
 if(!same){
  if(deck.track)trackPos[deck.track]=deck.el.currentTime;
  deck.el.pause();deck.level=0;deck.track=name;
  deck.el.src='music/'+name+'.mp3'+AUDIO_V;
  const at=restart?0:trackPos[name]||0;
  if(at){
   const el=deck.el;
   el.addEventListener('loadedmetadata',()=>{if(deck.track===name&&at<el.duration)el.currentTime=at},{once:true});
  }
 }else if(restart){deck.level=0;deck.el.currentTime=0}
 deck.el.volume=deck.level*TRACKS[name].v;
 deck.goal=musicPlaying?1:0;
 if(musicPlaying)deckPlay(deck);
}
// A crise tem prioridade; a música orbital espera o painel ficar aberto por um instante.
function pickTrack(){
 if(musicScene!=='game')return musicScene==='menu'?'menu':null;
 const now=performance.now();
 if(now<crisisUntil)return 'crise';
 const orbit=typeof ringHUD!=='undefined'&&ringHUD.visible;
 if(orbit){
  orbitSince||=now;
  if(now-orbitSince>1500){orbitLeft=now;return 'orbital'}
 }else orbitSince=0;
 return now-orbitLeft<2500?'orbital':'gameplay';
}
let lastFade=performance.now();
setInterval(()=>{
 const now=performance.now(),step=Math.min(1,(now-lastFade)/FADE_MS);
 lastFade=now;
 if(musicPlaying&&!document.hidden){
  const name=pickTrack();
  if(name!==deck.track)setTrack(name);
 }
 for(const d of decks){
  if(!d.track||d.level===d.goal)continue;
  d.level=d.goal>d.level?Math.min(1,d.level+step):Math.max(0,d.level-step);
  d.el.volume=d.level*TRACKS[d.track].v;
  if(!d.level){trackPos[d.track]=d.el.currentTime;d.el.pause()}
 }
},50);
function markCrisis(){crisisUntil=performance.now()+CRISIS_MS}
function playMenuMusic(){
 const back=musicScene!=='menu';
 musicScene='menu';crisisUntil=0;
 if(back||deck.track!=='menu'){delete trackPos.menu;setTrack('menu',true)}
}
function playGameplayMusic(){
 musicScene='game';crisisUntil=0;orbitSince=0;orbitLeft=-1e9;
 delete trackPos.gameplay;setTrack('gameplay',true);
}
// Fim da simulação: a música sai e fica só o tema de encerramento, até voltar ao menu.
function playEnding(){musicScene='end';crisisUntil=0;setTrack(null);playSfx('end')}
function startMusic(){
 musicPlaying=true;
 const name=pickTrack();
 if(name!==deck.track)setTrack(name);
 if(deck.track){deck.goal=1;deckPlay(deck)}
}
function stopMusic(){
 musicPlaying=false;
 for(const d of decks)d.goal=0;
}
function toggleMusic(){
 if(musicPlaying){
  stopMusic();
  showToast('♩̸ Música desligada','info');
 }else{
  startMusic();
  showToast('♫ Música ligada','success');
 }
}
// Os navegadores só liberam áudio após uma interação. O segundo player é liberado
// no mesmo toque; se algum play() for recusado, o toque seguinte tenta de novo.
let audioStarted=false;
function startAudioOnInteraction(){
 if(audioStarted)return;
 audioStarted=true;
 initAudio();
 const spare=decks[0]===deck?decks[1]:decks[0];
 if(!spare.track){
  spare.el.src='sfx/click.mp3'+AUDIO_V;spare.el.muted=true;
  const free=()=>{if(!spare.track)spare.el.pause();spare.el.muted=false};
  spare.el.play().then(free,free);
 }
 startMusic();
}
function wakeAudio(){
 if(!audioStarted)startAudioOnInteraction();
 resumeAudio();
 if(musicPlaying&&deck.track&&deck.goal&&deck.el.paused)deckPlay(deck);
}
for(const type of ['click','touchend','keydown'])document.addEventListener(type,wakeAudio,{passive:true});
