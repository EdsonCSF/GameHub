let bank = [],
  enabled = true;
export function audio(on) {
  enabled = on;
  if (!bank.length && typeof Audio !== "undefined") {
    bank = Array.from({ length: 9 }, (_, i) => new Audio("art/" + i + ".mp3"));
  }
  if (!enabled) bank.forEach((s) => s.pause());
}
export function sound(id, rate = 1) {
  const clip = bank[id];
  if (!enabled || !clip) return;
  if (!clip.paused && clip.currentTime < (id === 0 ? 0.15 : 0.32)) return;
  clip.volume = [0.14, 0.42, 0.24, 0.28, 0.45, 0.45, 0.34, 0.15, 0.4][id];
  clip.currentTime = 0;
  clip.playbackRate = rate;
  clip.play().catch(() => {});
}
