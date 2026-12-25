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
