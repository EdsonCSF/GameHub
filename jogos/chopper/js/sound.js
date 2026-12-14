const KEY='chopper.sound.v1';
let enabled=true, ctx, master, noise;
try { enabled=localStorage.getItem(KEY)!=='off'; } catch {}
export const audioEnabled=()=>enabled;
export function unlockAudio() {
  const Audio=window.AudioContext || window.webkitAudioContext;
  if (!enabled || !Audio) return;
  try {
    if (!ctx) {
      ctx=new Audio(); master=ctx.createGain(); master.gain.value=.45; master.connect(ctx.destination);
      noise=ctx.createBuffer(1, Math.ceil(ctx.sampleRate*.25), ctx.sampleRate);
      const samples=noise.getChannelData(0); let s=1129;
      for(let i=0;i<samples.length;i++){s=(16807*s)%2147483647;samples[i]=s/1073741823.5-1;}
    }
    if(ctx.state!=='running') ctx.resume().catch(()=>{});
  } catch {}
}
export function toggleAudio() {
  enabled=!enabled;
  try { localStorage.setItem(KEY,enabled?'on':'off'); } catch {}
  if(master) master.gain.value=enabled?.45:0;
  if(enabled) unlockAudio();
  return enabled;
}
function note(t,f1,f2,len,g=.18,type='sine') {
  const o=ctx.createOscillator(), env=ctx.createGain();
  o.type=type; o.frequency.setValueAtTime(f1,t); o.frequency.exponentialRampToValueAtTime(f2,t+len);
  env.gain.setValueAtTime(.0001,t); env.gain.exponentialRampToValueAtTime(g,t+Math.min(.012,len/3)); env.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(env).connect(master); o.start(t); o.stop(t+len+.005);
}
function texture(t,f,len,g=.15,type='bandpass') {
  const src=ctx.createBufferSource(), filt=ctx.createBiquadFilter(), env=ctx.createGain();
  src.buffer=noise;filt.type=type;filt.frequency.value=f;filt.Q.value=.6;
  env.gain.setValueAtTime(g,t);env.gain.exponentialRampToValueAtTime(.0001,t+len);
  src.connect(filt).connect(env).connect(master);src.start(t,0,len);
}
const cueSpacing={step:.16,sniff:1.45,doze:5,bird:4.5,cat:9,hazard:.55,drop:.22};
const lastCue=Object.create(null);
export function sound(cue) {
  if (!enabled || !ctx || ctx.state!=='running' || (typeof document!=='undefined'&&document.hidden)) return;
  const group=cue.startsWith('step-')?'step':cue,t=ctx.currentTime+.006;
  if(cueSpacing[group] && t-(lastCue[group]??-Infinity)<cueSpacing[group]) return;
  lastCue[group]=t;
  switch(cue){
    case 'block': texture(t,520,.13,.25);note(t,139,57,.13,.23,'triangle');texture(t+.052,2800,.045,.11);break;
    case 'open': texture(t,1850,.078,.13);note(t+.023,290,390,.09,.09);break;
    case 'drop': note(t,225,115,.09,.13,'triangle');texture(t,980,.07,.08);break;
    case 'collect': note(t,520,610,.1);note(t+.055,790,880,.16,.12);break;
    case 'eat': texture(t,1550,.14,.25);texture(t+.075,900,.065,.17);note(t+.08,255,162,.16,.15,'triangle');break;
    case 'distract': note(t,320,180,.085,.18,'triangle');note(t+.10,275,170,.075,.12,'triangle');break;
    case 'call': note(t,770,1200,.18,.13);note(t+.24,980,820,.18,.095);break;
    case 'clean': texture(t,1950,.18,.21,'highpass');texture(t+.065,2850,.1,.12);break;
    case 'medicine': note(t,440,490,.21,.11);note(t+.10,740,820,.21,.1);break;
    case 'menu': note(t,400,580,.07,.09,'triangle');break;
    case 'phase-start': [392,494,659].forEach((f,i)=>note(t+i*.074,f,f*1.03,.14,.09,'triangle'));break;
    case 'step-tile': texture(t,2670,.045,.034);note(t,228,168,.04,.018,'triangle');break;
    case 'step-wood': texture(t,1070,.058,.036);note(t,157,103,.06,.024,'triangle');break;
    case 'step-grass': texture(t,4900,.067,.039,'highpass');break;
    case 'sniff': texture(t,1540,.072,.095);texture(t+.102,1960,.066,.071);break;
    case 'doze': note(t,185,131,.27,.05);texture(t,340,.15,.045);break;
    case 'cat': note(t,510,315,.21,.08,'triangle');note(t+.053,780,476,.13,.04);break;
    case 'bird': note(t,1680,2240,.059,.045);note(t+.11,1960,1560,.091,.039);break;
    case 'hazard': note(t,285,163,.075,.06,'triangle');texture(t,2030,.046,.063);break;
    case 'time-low': note(t,392,392,.16,.11,'triangle');note(t+.205,523,523,.22,.10,'triangle');break;
    case 'win': [523,659,784,1046].forEach((f,i)=>note(t+i*.11,f,f,.3,.13,'triangle'));break;
    case 'lose': [330,261,196].forEach((f,i)=>note(t+i*.14,f,f*.96,.26,.13,'triangle'));break;
  }
}
