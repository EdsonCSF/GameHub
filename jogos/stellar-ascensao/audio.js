let enabled = true,
  ctx,
  clips = [],
  bed,
  alarm,
  silentUntil = 0;
const track = (file, gain, loop = false) => {
  const a = new Audio("art/" + file + ".mp3");
  a.volume = gain;
  a.loop = loop;
  return a;
};
export function audio(on) {
  enabled = on;
  if (typeof Audio === "undefined") return;
  if (!bed) {
    bed = track("combat", 0.28, true);
    alarm = track("alert", 0.85);
    clips = [
      null,
      track(1, 0.38),
      null,
      track(3, 0.27),
      alarm,
      track(5, 0.36),
      track(6, 0.18),
      null,
      track(8, 0.64),
      track("detonation", 0.8),
    ];
  }
  if (on && window.AudioContext) {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
  }
  if (!enabled) {
    quiet();
    clips.forEach((a) => a?.pause());
  }
}
export function quiet() {
  bed?.pause();
  alarm?.pause();
}
export function score(m) {
  if (!enabled || !bed) return;
  const a = m.intro > 0 ? alarm : bed;
  if (m.intro > 0) {
    bed.pause();
    alarm.currentTime = Math.max(0, 3 - m.intro);
  } else alarm.pause();
  a.play().catch(() => {});
}
function pulse(id, rate) {
  if (!ctx || ctx.state !== "running") return;
  const t = ctx.currentTime;
  if (id !== 2 && silentUntil > t) return;
  silentUntil = t + 0.115;
  const wave = ctx.createOscillator(),
    amp = ctx.createGain();
  wave.type = "sine";
  wave.frequency.setValueAtTime(
    (id === 2 ? 142 : id === 7 ? 276 : 440) * rate,
    t,
  );
  wave.frequency.exponentialRampToValueAtTime(63, t + 0.105);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(id === 2 ? 0.21 : 0.074, t + 0.005);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.125);
  wave.connect(amp);
  amp.connect(ctx.destination);
  wave.start(t);
  wave.stop(t + 0.13);
}
export function sound(id, rate = 1) {
  if (!enabled) return;
  if (id === 0 || id === 2 || id === 7) return pulse(id, rate);
  const a = clips[id];
  if (!a || (!a.paused && a.currentTime < 0.48)) return;
  a.currentTime = 0;
  a.playbackRate = rate;
  a.play().catch(() => {});
}
// Each gun has its own transient, pitch envelope, timbre and tail.
// A separate bus keeps drone sounds from muting high-cadence weapons.
const voices = [
  ["sine", 580, 120, 0.16, 0.19, 1.51],
  ["triangle", 790, 260, 0.062, 0.105, 0],
  ["sine", 290, 890, 0.21, 0.17, 1.48],
  ["triangle", 199, 47, 0.36, 0.2, 0.53],
  ["sawtooth", 109, 320, 0.26, 0.13, 0.48],
  ["square", 414, 165, 0.135, 0.085, 1.33],
  ["sine", 980, 417, 0.18, 0.128, 1.52],
  ["triangle", 720, 82, 0.19, 0.168, 2.1],
  ["sawtooth", 230, 50, 0.42, 0.16, 0.5],
  ["triangle", 560, 145, 0.23, 0.132, 1.26],
  ["sine", 152, 39, 0.48, 0.29, 2.7],
  ["triangle", 345, 650, 0.15, 0.138, 1.1],
];
let bus;
export function cannon(g) {
  if (!enabled || !ctx) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  if (!bus) {
    bus = ctx.createBiquadFilter();
    bus.type = "lowpass";
    bus.frequency.value = 1550;
    bus.connect(ctx.destination);
  }
  const [shape, start, end, duration, volume, layer] = voices[g];
  const t = ctx.currentTime;
  function strike(delay, type, from, to, seconds, peak) {
    const osc = ctx.createOscillator(),
      amp = ctx.createGain(),
      on = t + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(from, on);
    osc.frequency.exponentialRampToValueAtTime(to, on + seconds);
    amp.gain.setValueAtTime(0, on);
    amp.gain.linearRampToValueAtTime(peak, on + 0.004);
    amp.gain.exponentialRampToValueAtTime(peak * 0.38, on + seconds * 0.44);
    amp.gain.exponentialRampToValueAtTime(0.0001, on + seconds);
    osc.connect(amp);
    amp.connect(bus);
    osc.start(on);
    osc.stop(on + seconds + 0.002);
  }
  strike(0, shape, start, end, duration, volume);
  if (layer)
    strike(
      g === 5 ? 0.066 : 0.012,
      "sine",
      start * layer,
      end * layer,
      duration * 0.82,
      volume * 0.52,
    );
  if (g === 4 || g === 8 || g === 10)
    strike(0, "triangle", 168, 44, 0.16, 0.23);
}

// Short, low register transients, independent of cannon cooldowns.
let lastCue = -1
export function cue(id,type=0){
  if(!enabled||!ctx||ctx.state!=='running')return
  const now=ctx.currentTime
  if(now-lastCue<.048)return
  lastCue=now
  const [from,to,duration]=[[220,870,.19],[67,380,.56],[62,126,.74],[252,59,.32],[162,31,.33],[460,92,.15]][id]
  for(const layer of [1,1.5]){
    const wave=ctx.createOscillator(),amp=ctx.createGain()
    wave.type=layer===1?'sine':'triangle'
    wave.frequency.setValueAtTime(from*layer*(1+type*.17),now)
    wave.frequency.exponentialRampToValueAtTime(to*layer,now+duration)
    amp.gain.setValueAtTime(0,now)
    amp.gain.linearRampToValueAtTime(layer===1?.145:.047,now+.013)
    amp.gain.exponentialRampToValueAtTime(.0001,now+duration)
    wave.connect(amp).connect(ctx.destination);wave.start(now);wave.stop(now+duration+.01)
  }
}
