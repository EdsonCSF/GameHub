// Border Shooter Duel 0.32.0 • mixer, recorded and synthesized effects, looping music and vibration.
const mix=(()=>{
 const prefs={music:.4,sfx:.9,vibe:true,shake:true,scene:true}
 let duckBus,bus,sfxBus,musicBus,noise,playing=null,want='',rendering='',beat=0,failed=-1
 const cache=new Map()
 function ready(){
  if(!audio)return false
  if(!bus){
   // Effects have their own limiter, so music never pushes shots down.
   bus=audio.createDynamicsCompressor();bus.threshold.value=-8;bus.ratio.value=8;bus.attack.value=.002;bus.release.value=.09;bus.connect(audio.destination)
   sfxBus=audio.createGain();sfxBus.connect(bus)
   musicBus=audio.createGain();musicBus.gain.value=0;duckBus=audio.createGain();musicBus.connect(duckBus).connect(audio.destination)
   noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
   const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
   level();prime()
  }
  return true
 }
 // Recorded effects. A missing file falls back to the voice made by code.
 // Raise ver when a file changes. gain evens the recordings out, so none sticks out.
 const ver='?v=0.32.0',clips={},heard={},gain={'tiro-corrosivo':.7,elite:.6,ameaca:.6,caixa:.26,canhao:.33,chefe:.6,clique:.17,derrota:.85,escudo:.26,especial:.42,furia:.7,hangar:.44,metralhadora:.26,moeda:.26,nivel:.31,perfeito:.38,'quebra-escudo':.32,reparo:.27,vitoria:.85,trilho:.6,
  'tiro-rebite':0.28,'tiro-tesoura':0.17,'tiro-cobra':0.15,'tiro-falcao':0.30,'tiro-coral':0.16,'tiro-cometa':0.17,'tiro-trovao':0.25,'tiro-vibora':0.26,'tiro-titanio':0.29,'tiro-boreal':0.22,'tiro-eclipse':0.22,'tiro-infinito':0.23,'super-rebite':0.55,'super-tesoura':0.41,'super-cobra':0.29,'super-falcao':0.40,'super-coral':0.49,'super-cometa':0.51,'super-trovao':0.44,'super-vibora':0.30,'super-titanio':0.42,'super-boreal':0.44,'super-eclipse':0.52,'super-infinito':0.40}
 // One recording per cannon, in the order of the catalogue. The third value is the shortest gap: those two are bursts.
 const guns=[['canhao'],['tiro-gemeos'],['metralhadora',1,.26],['tiro-ferrovia'],['tiro-vespa'],['tiro-pulso'],['tiro-serra'],['tiro-geada'],['tiro-corrosivo'],['tiro-dispersor'],['tiro-longo-alcance'],['tiro-tridente'],
  ['tiro-arpao'],['tiro-lamina'],['tiro-enxame'],['tiro-prisma'],['tiro-morteiro'],['tiro-ion'],['tiro-dragao',1,.3],['tiro-criogenio'],['tiro-peste'],['tiro-gauss'],['tiro-singularidade'],['tiro-convergente']]
 for(const [n] of guns)gain[n]??=.5
 function prime(){
  for(const n of [...'elite ameaca trilho caixa chefe clique derrota escudo especial furia hangar moeda nivel perfeito quebra-escudo reparo vitoria fx blast'.split(' '),...guns.map(g=>g[0]),...more])
   fetch((n==='fx'||n==='blast'?'':'sons/')+n+'.mp3'+ver).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>audio.decodeAudioData(b)).then(b=>clips[n]=b).catch(()=>{})
 }
 // True when the recording answers for the event, even if muted or held back by its own gap.
 function take(n,vol=1,rate=1,gap=.03,key=n){
  if(!ready()||!clips[n])return false
  const t=audio.currentTime;if(mute||!prefs.sfx||t-(heard[key]??-9)<gap)return true
  heard[key]=t;level()
  const s=audio.createBufferSource(),e=audio.createGain();s.buffer=clips[n];s.playbackRate.value=rate;e.gain.value=vol*(gain[key]??gain[n]??1)
  s.connect(e).connect(sfxBus);s.start();return true
 }
 const swap={
  click:()=>take('clique'),coin:()=>take('moeda'),tick:()=>take('moeda',.6,1.25,.05),
  crate:()=>take('caixa'),pickup:t=>t===0?take('reparo'):take('nivel',.8,1.25),upgrade:()=>take('reparo',1,1.1),
  shield:()=>take('escudo'),perfect:n=>take('perfeito',1,2**(Math.min(7,n)/12)),
  // fx.mp3 already carries the return and the impact.
  reflect:()=>!!clips.fx,hurt:()=>!!clips.fx,
  gather:()=>{if(!clips.especial)return false;duck(.3,3);return take('especial',1,.85)},
  menace:big=>{if(!clips.ameaca)return false;duck(.25,big?1.6:1);return take('ameaca',1,big?.9:1)},
  alarm:big=>big?take('chefe'):take('elite'),phase:()=>take('furia'),
  win:()=>take('vitoria'),lose:()=>take('derrota'),level:()=>take('nivel'),unlock:()=>take('nivel'),
  star:i=>take('perfeito',.8,[.84,1,1.19][i]),door:()=>take('hangar'),rail:()=>take('trilho',1,1,.05)
 }
 function level(){if(sfxBus)sfxBus.gain.value=mute?0:prefs.sfx}
 const out=()=>ready()?sfxBus:audio.destination
 // Narrow pulse waves, the voice of arcade boards.
 const waves={}
 function wave(duty){
  if(!waves[duty]){const n=24,re=new Float32Array(n),im=new Float32Array(n);for(let i=1;i<n;i++){re[i]=2*Math.sin(2*Math.PI*i*duty)/(i*Math.PI);im[i]=2*(1-Math.cos(2*Math.PI*i*duty))/(i*Math.PI)}waves[duty]=audio.createPeriodicWave(re,im)}
  return waves[duty]
 }
 // One enveloped oscillator, sliding from a to b.
 function tone(a,b,d,type='sine',v=.3,delay=0){
  const t=audio.currentTime+delay,o=audio.createOscillator(),e=audio.createGain()
  if(type==='chip'||type==='thin')o.setPeriodicWave(wave(type==='chip'?.25:.125));else o.type=type
  o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),t+d)
  e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(v,t+.006);e.gain.exponentialRampToValueAtTime(.0001,t+d)
  o.connect(e).connect(sfxBus);o.start(t);o.stop(t+d+.02)
 }
 function hiss(d,cut,v=.3,delay=0,type='lowpass',to=cut){
  const t=audio.currentTime+delay,s=audio.createBufferSource(),f=audio.createBiquadFilter(),e=audio.createGain()
  s.buffer=noise;s.loop=true;f.type=type;f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(to,t+d)
  e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0001,t+d)
  s.connect(f).connect(e).connect(sfxBus);s.start(t,Math.random()*.8);s.stop(t+d+.02)
 }
 // Stepped arpeggios and pitch jumps instead of smooth sweeps.
 const run=(notes,gap,type,v,tail=0)=>notes.forEach((n,i)=>tone(n,n,gap*1.1+(i===notes.length-1?tail:0),type,v,i*gap))
 // Short non-musical cues. Stacked hazards of one type share a voice.
 const recent=new Map()
 const bank={
  gather:()=>{duck(.3,3);tone(90,720,.85,'sawtooth',.13);tone(60,240,.85,'triangle',.5);hiss(.85,260,.34,0,'bandpass',6200);run([392,523,659,784,1047],.075,'chip',.13,.1)},
  menace:big=>{duck(.25,big?1.6:1);tone(big?98:131,big?46:62,.95,'sawtooth',.2);tone(big?104:139,big?49:66,.95,'sawtooth',.16);tone(55,37,1,'triangle',.7);hiss(.9,190,.4,0,'bandpass',big?1900:2600);run([220,208,196,185],.13,'square',.12,.2)},
  unleash:big=>{hiss(big?.8:.5,3600,.7,0,'lowpass',120);tone(big?190:240,30,big?.85:.55,'triangle',.9);run([622,440,622,440],.07,'square',.12)},
  release:()=>{hiss(.4,5200,.55,0,'lowpass',240);tone(420,38,.5,'triangle',.8);tone(1200,200,.2,'thin',.16)},
  ultimate:id=>{
   duck(.42,.7)
   if([2,6,12].includes(id)){
    hiss(.9,340,.23,0,'bandpass',3600)
    for(let i=0;i<4;i++)tone(280+i*70,1100+i*65,.35,'sine',.2,i*.115)
   }else if(id===3||id===16){
    tone(100,440,.65,'triangle',.6);hiss(.66,6000,.3,0,'bandpass',440)
    tone(680,660,.48,'sine',.14,.19)
   }else if(id===4){
    for(let i=0;i<2;i++){hiss(1.65,300,.55,i*.23,'bandpass',2100);tone(150,56,1.4,'sawtooth',.09,i*.23)}
   }else if(id===11||id===8){
    hiss(.88,4700,.4,0,'bandpass',130);tone(650,35,.87,'triangle',.55);tone(672,40,.93,'triangle',.38)
   }else if([7,13,15].includes(id)){
    tone(47,280,.18,'triangle',.45);tone(160,33,.95,'triangle',.8,.15)
    hiss(.91,4800,.65,.15,'lowpass',150)
   }else bank.super([0,3,4,5,11,0,7,0,10,7,9,6,4,2,5,10,1][id])
  },
  danger:type=>{
   const now=audio.currentTime
   if(now-(recent.get(type)??-1)<.22)return
   recent.set(type,now)
   switch(type){
    case 'saw': hiss(.52,700,.25,0,'bandpass',3800);tone(95,380,.43,'sawtooth',.09);break
    case 'harpoon': hiss(.27,5300,.32,0,'lowpass',600);tone(620,90,.2,'triangle',.36);break
    case 'mine': tone(120,45,.22,'triangle',.55);tone(940,790,.09,'sine',.17,.1);break
    case 'pool': for(let i=0;i<4;i++)tone(160+i*28,440,.1,'sine',.17,i*.052);break
    case 'drone': for(let i=0;i<5;i++)hiss(.1,520+i*180,.17,i*.045,'bandpass',300);break
    case 'magnet': tone(85,360,.55,'triangle',.33);tone(91,390,.55,'triangle',.26);break
    case 'portal': hiss(.7,330,.35,0,'bandpass',4200);tone(730,62,.56,'sine',.25)
   }
  },
  ability:k=>{
   switch(k){
    case 6: tone(135,660,.39,'triangle',.5);hiss(.35,2850,.25,0,'bandpass',210);break
    case 7: for(let i=0;i<3;i++)tone(760,260,.17,'sine',.32/(i+1),i*.095);break
    case 8: tone(70,330,.49,'sawtooth',.16);hiss(.46,220,.4,0,'lowpass',2800);break
    case 9: tone(1800,250,.15,'triangle',.32);tone(250,1800,.24,'triangle',.32,.09);break
    case 10: for(let i=0;i<6;i++)tone(130+i*31,95,.12,'triangle',.32,i*.045);break
    case 11: hiss(.5,4900,.3,0,'bandpass',180);tone(680,60,.5,'sine',.28)
   }
  },
  click:()=>run([660,990],.035,'chip',.13),
  coin:()=>run([988,1319],.07,'chip',.17,.22),
  tick:()=>run([1319,1760],.03,'chip',.12,.06),
  spill:()=>run([784,988,1175,1568,1175,1568],.045,'thin',.13,.05),
  deny:()=>run([196,147],.09,'square',.13,.05),
  crate:()=>{hiss(.13,5200,.34,0,'lowpass',500);run([330,220,165],.035,'square',.13)},
  pickup:()=>run([523,659,784,1047,1319],.036,'chip',.17,.12),
  shield:()=>run([392,523,784],.03,'thin',.15,.08),
  reflect:()=>{tone(1568,392,.13,'chip',.2);hiss(.05,6000,.2,0,'highpass')},
  perfect:n=>{const k=2**(Math.min(12,n)/12);run([784*k,1047*k,1319*k,1568*k,2093*k],.032,'chip',.2,.22);tone(180,45,.24,'triangle',.6);hiss(.1,7000,.2,0,'highpass')},
  hurt:()=>{tone(330,55,.2,'square',.2);hiss(.17,1800,.42,0,'lowpass',200)},
  heart:()=>{tone(98,60,.1,'triangle',.6);tone(82,50,.1,'triangle',.45,.16)},
  alarm:()=>run([440,622,440,622,440,622],.13,'square',.12),
  phase:()=>{run([110,139,165,208,247,311,370,466,554,698],.05,'square',.15);hiss(.5,3200,.5,.5,'lowpass',180);tone(120,34,.6,'triangle',.7,.5)},
  warn:()=>run([880,880],.1,'chip',.12),
  star:i=>run([[659,784,1047],[784,988,1319],[988,1319,1976]][i],.05,'chip',.19,.25),
  win:()=>{run([523,523,523,698,880,784,698,880,1047],.095,'chip',.18,.6);run([262,262,262,349,440,392,349,440,523],.095,'triangle',.3,.6)},
  lose:()=>{run([523,494,466,440,392,330,262],.12,'chip',.17,.35);run([131,123,117,110,98,82,65],.12,'triangle',.32,.35)},
  level:()=>run([523,659,784,1047,784,1047,1319,1568],.055,'chip',.18,.35),
  upgrade:()=>{hiss(.05,3800,.35,0,'bandpass');hiss(.05,3800,.35,.13,'bandpass');[659,784,988,1319].forEach((n,i)=>tone(n,n,i===3?.25:.06,'chip',.17,.24+i*.055))},
  travel:()=>run([262,330,392,330,392,494,392,494,587,494,587,698,784],.075,'thin',.12,.1),
  unlock:()=>run([784,1047,1319,1047,1319,1568],.055,'chip',.18,.3),
  door:()=>{hiss(.42,300,.4,0,'bandpass',1500);tone(70,120,.4,'square',.12)},
  ready:()=>run([784,988,1175,1568],.05,'chip',.18,.3),
  rail:()=>{tone(2400,90,.3,'thin',.3);hiss(.25,7000,.3,0,'highpass')},
  foe:()=>run([311,233,311],.07,'square',.13,.06),
  dark:()=>{tone(440,55,.6,'triangle',.4);tone(330,41,.6,'thin',.1)},
  super:s=>{duck(.4,.5);run([392,523,784],.03,'chip',.2);[()=>tone(210,38,.5,'square',.32,.08),()=>tone(500,1400,.35,'chip',.25,.08),()=>hiss(.9,900,.6,.06,'bandpass',2600),()=>tone(200,1800,.16,'thin',.22,.03),()=>run([400,500,620,760,900,1080],.06,'triangle',.35),()=>{for(let i=0;i<7;i++)tone(1800-Math.random()*1200,300,.05,'square',.2,.06+i*.045)},()=>{tone(700,1100,.5,'sawtooth',.2,.06);hiss(.5,5200,.3,.06,'bandpass')},()=>run([2093,1760,2349,1568,2637],.06,'thin',.2,.3),()=>{for(let i=0;i<6;i++)tone(170+i*40,90,.12,'triangle',.4,.06+i*.07)},()=>{for(let i=0;i<5;i++)hiss(.06,3000,.5,.05+i*.035,'highpass')},()=>tone(2600,70,.4,'thin',.32,.05),()=>run([220,330,440],.09,'square',.24,.15),()=>{tone(300,70,.3,'square',.3,.05);run([1500,1100,1500,1100,1500],.05,'thin',.16,.2)},()=>{tone(500,1500,.8,'sawtooth',.16,.04);hiss(.8,6200,.3,.04,'bandpass',2400)},()=>run([300,360,430,520,620,740,880,1050,1250],.05,'triangle',.3),()=>run([523,659,784,988,1175,1397,1568],.09,'chip',.2,.25),()=>{tone(120,900,.4,'triangle',.5);tone(900,60,.45,'triangle',.5,.7)},()=>{tone(180,1300,.6,'thin',.24);run([1300,1700,1300,1900],.08,'square',.1,.6)},()=>{hiss(1.4,500,.6,.05,'bandpass',2600);tone(70,190,.7,'sawtooth',.5,.05);tone(190,60,.7,'sawtooth',.45,.75)},()=>{run([2637,2093,1760,1319,1047],.12,'thin',.2,.1);hiss(1,7000,.3,.1,'highpass')},()=>{tone(160,230,1.2,'sawtooth',.16,.05);tone(167,220,1.2,'sawtooth',.16,.05);hiss(1,2200,.2,.1,'bandpass')},()=>{tone(60,1500,1.15,'sawtooth',.2);run([392,523,698,932,1245],.14,'square',.14,.3)},()=>{run([523,784,1175,1568,2349],.17,'chip',.2,.5);tone(900,50,.7,'triangle',.4,1.5)}][s]?.()},
  clang:()=>{hiss(.16,2600,.6,0,'lowpass',250);tone(150,45,.25,'triangle',.8);tone(620,410,.12,'thin',.1)}
 }
 // One voice per cannon: wave, start and end pitch, length, level, air cutoff, air level.
 const muzzles=[['square',420,110,.085,.2,2600,.24],['chip',880,440,.07,.15,5200,.08],['square',210,120,.045,.15,1500,.24],['thin',1900,240,.2,.26,6800,.18],['triangle',300,620,.16,.4,1200,.26],['chip',1240,520,.1,.15,7600,.08],['sawtooth',520,760,.11,.12,4200,.16],['thin',1560,2100,.09,.19,8200,.14],
  ['triangle',260,120,.13,.5,900,.2],['square',360,130,.075,.17,3400,.26],['thin',1420,300,.12,.24,6000,.26],['square',300,90,.1,.22,2200,.28],
  ['sawtooth',340,150,.14,.2,3000,.3],['sawtooth',700,980,.12,.13,5000,.2],['triangle',420,820,.12,.38,2000,.2],['thin',1046,1568,.1,.2,8000,.08],['square',150,48,.24,.3,900,.42],['chip',990,1480,.09,.15,7000,.08],['square',160,95,.055,.14,1100,.3],['thin',1760,2350,.07,.17,9000,.12],['triangle',210,95,.12,.5,700,.24],['thin',2300,160,.26,.3,7400,.22],['chip',180,540,.16,.2,1800,.18],['square',260,70,.12,.24,2000,.3]]
 const fire=(w,vol,k,who)=>{const [n,r=1,gap=.045]=guns[w]||guns[0];return clips[n]?take(n,vol,r*k*(.97+Math.random()*.06),gap,n+who):false}
 let lastShot=-1
 function shot(w){
  if(fire(w,1,1,'-eu'))return true
  if(!ready()||audio.currentTime-lastShot<.045)return
  lastShot=audio.currentTime;level();const [type,a,b,d,v,cut,air]=muzzles[w]||muzzles[0],k=.96+Math.random()*.08
  tone(a*k,b*k,d,type,v);hiss(d*.55,cut,air,0,cut>2500?'highpass':'lowpass')
 }
 function foeShot(w){if(fire(w,.45,.72,'-rival'))return true;if(!ready())return;const [type,a,b,d,v]=muzzles[w]||muzzles[0];tone(a*.6,b*.6,d*1.1,type,v*.5)}
 // Low thump, crackle and a short dip in the music.
 function boom(n){
  if(!ready())return
  if(clips.blast){dip(n);take('blast',[.6,.85,1][n],[1.65,.95,.69][n],.05,'blast'+n);return}
  level();const d=[.24,.75,1.25][n],v=[.34,.75,.95][n]
  tone([150,120,95][n],28,d*.7,'triangle',v);hiss(d,[2400,1900,1500][n],v*.75,0,'lowpass',90);if(n)for(let i=0;i<3+n*2;i++)hiss(.09,3200-i*280,.3,.1+i*.085,'bandpass')
  dip(n)
 }
 const dip=n=>duck(n?.35:.72,n?.5:.12)
 function duck(to,t){if(!duckBus)return;const q=duckBus.gain,n=audio.currentTime;q.cancelScheduledValues(n);q.setTargetAtTime(to,n,.012);q.setTargetAtTime(1,n+t,.18)}
 function play(name,arg){if(mute||!prefs.sfx||!ready())return;if(swap[name]?.(arg))return true;level();bank[name]?.(arg)}
 function buzz(p){if(prefs.vibe)try{navigator.vibrate?.(p)}catch{}}

 // Two synchronized loops per theme: a calm bed and a battle layer that fades with intensity.
 // Length of one pass in seconds. Files repeat a little past it, so the loop has no gap.
 const tempo={menu:138,a0:150,a1:156,a2:142,a3:148,a4:162,boss:168,a5:146,a6:152,a7:158,boss2:174,historia:96},pass=n=>256*15/tempo[n]
 const file=n=>fetch('musica/'+n+'.mp3'+ver).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>audio.decodeAudioData(b)).then(b=>({b,len:pass(n.split('-')[0])}))
 // Evens the themes out. Bed and battle layer share the value, so their balance stays as composed.
 const tune={menu:1.16,historia:.75,a0:.97,a1:1.17,a2:.98,a3:1.11,a4:1.15,a5:1.02,a6:1.02,a7:1.06,boss:1.05,boss2:1.1}
 async function load(name){
  if(cache.has(name)||rendering||clock<failed)return
  rendering=name
  try{const [bed,fight]=await Promise.all([file(name),name==='menu'||name==='historia'?null:file(name+'-luta')]);cache.set(name,{bed,fight});if(cache.size>3)for(const k of cache.keys())if(k!==name&&k!==playing?.name&&k!=='menu'){cache.delete(k);break}}
  catch{failed=clock+8}finally{rendering=''}
 }
 function begin(name){
  const c=cache.get(name),t=audio.currentTime+.05
  if(playing){const old=playing;old.g.gain.setTargetAtTime(0,t,.25);old.s.forEach(s=>s.stop(t+1.4))}
  playing=null;if(!c)return
  const g=audio.createGain(),f=audio.createGain();g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(tune[name]??1,t,.3);f.gain.value=0;f.connect(g);g.connect(musicBus)
  // The signal is periodic, so any window of one pass loops cleanly past encoder padding.
  const s=[[c.bed,g],[c.fight,f]].filter(([c])=>c).map(([{b,len},to])=>{const a=audio.createBufferSource();a.buffer=b;a.loop=true;a.loopStart=.12;a.loopEnd=.12+len;a.connect(to);a.start(t);return a})
  playing={name,g,f,s}
 }
 function update(){
  if(!audio||audio.state!=='running')return
  const on=!mute&&prefs.music>0
  if(!ready())return
  const battle=['play','paused','cinema','lost'].includes(state)
  const far=arenaIndex()
  want=state==='story'?'historia':battle?(boss?bossId>8?'boss2':'boss':'a'+[0,1,2,3,4,5,6,7,7,5,6,6,5,7,3,5,1,2][far]):state==='won'?(playing?.name||'menu'):'menu'
  const duck=state==='paused'?.35:state==='cinema'||state==='lost'?.3:state==='won'?.55:1
  musicBus.gain.setTargetAtTime(on?prefs.music*duck*.85:0,audio.currentTime,.15)
  if(!on)return
  if(playing?.name!==want){if(cache.has(want))begin(want);else load(want)}
  if(playing){
   const hot=state==='play'?(warning>0?.15:hp<max*.3||boss&&chief.phase()>1?1:.72):state==='won'?.25:0
   playing.f.gain.setTargetAtTime(hot,audio.currentTime,.35)
  }
  if(state==='play'&&warning<=0&&hp>0&&hp<max*.25&&clock-beat>.95){beat=clock;play('heart')}
 }
 document.addEventListener('visibilitychange',()=>{if(audio)document.hidden?audio.suspend():audio.resume()})
 // Each name brings the shot and the special of one cannon.
 const more=[];function add(list){guns.push(...list.map(n=>['tiro-'+n]));more.push(...list.map(n=>'super-'+n))}
 return {add,shot,foeShot,boom,dip,take,clip:n=>clips[n],ver,prefs,out,play,buzz,update,level}
})()
