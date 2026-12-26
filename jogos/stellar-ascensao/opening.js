// Title screen: the equipped ship arrives, the wordmark locks together, then the player takes off.
import { mounted } from "./rig.js?v=29";
import { portrait } from "./panels.js?v=29";
import { ships } from "./data.js?v=29";
import { sector } from "./campaign.js?v=29";
import { regions } from "./encounters.js?v=29";

const calm = () =>
  Boolean(globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
// Seconds. Must match the delays in opening.css.
const impact = 1.15,
  exit = 0.72;
let run = 0,
  leaving = 0;

export function loading(done, total) {
  const bar = document.querySelector("#load");
  if (!bar?.style) return;
  const n = Math.round((100 * done) / total);
  bar.style.width = n + "%";
  bar.parentElement?.setAttribute("aria-valuenow", n);
  const text = document.querySelector("#loaded");
  if (text) text.textContent = n + "%";
}
export function soundLabel(p) {
  return p.muted ? "Som OFF" : "Som ON";
}
export function opening(p) {
  const s = sector(p.stage),
    fresh = p.stage === 1 && !p.xp;
  return (
    '<div class="deep"></div><canvas class="sky"></canvas>' +
    '<div class="crest" role="img" aria-label="Stellar Runner • Ascensão Galáctica">' +
    '<i class="half top"></i><i class="half low"></i><i class="shine"></i><i class="nova"></i></div>' +
    '<div class="arrival"><div class="hover">' +
    mounted(p, portrait("ship", p.ship)) +
    "</div></div>" +
    '<div class="deck"><p>' +
    (fresh
      ? "Arraste para pilotar • O tiro é automático"
      : ships[p.ship] + " pronta para decolar") +
    '</p><button class="gold" data-id="enter">' +
    (fresh ? "Jogar" : "Continuar") +
    "<small>Fase " +
    p.stage +
    " • " +
    regions[s.z] +
    '</small></button><div class="row"><button data-id="lobby">Menu</button>' +
    '<button data-id="mute">' +
    soundLabel(p) +
    '</button><button data-id="hub" class="hub" aria-label="Voltar ao Meleka Games">' +
    '<img src="../../arcade/slime.webp" alt=""></button></div><small>Edson CSF • v2.9.0</small></div>'
  );
}
// Star field, impact sparks and take-off streaks. Stops by itself when the screen changes.
export function animate(panel) {
  const sky = panel.querySelector?.(".sky"),
    c = sky?.getContext?.("2d");
  if (!c) return;
  const id = ++run,
    still = calm(),
    scale = Math.min(devicePixelRatio || 1, 2);
  leaving = 0;
  const stars = Array.from({ length: 110 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    z: 0.25 + 0.75 * Math.random(),
    tint: i % 7 ? "#d9f1ff" : i % 2 ? "#ffcf73" : "#72e4ff",
  }));
  const sparks = Array.from({ length: 44 }, (_, i) => {
    const a = i * 2.4,
      v = 0.2 + ((i * 37) % 60) / 46;
    return { x: Math.cos(a) * v, y: Math.sin(a) * v * 0.62, hot: i % 3 };
  });
  let w = 0,
    h = 0,
    first = 0,
    last = 0;
  function draw(now) {
    if (id !== run || !sky.isConnected) return;
    if (!still) requestAnimationFrame(draw);
    first ||= now;
    const t = (now - first) / 1000,
      dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (w !== sky.clientWidth || h !== sky.clientHeight) {
      w = sky.clientWidth;
      h = sky.clientHeight;
      sky.width = w * scale;
      sky.height = h * scale;
    }
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, w, h);
    c.lineCap = "round";
    const boost = leaving
        ? 0.5 + 9 * Math.min(1, (now - leaving) / 450)
        : 0.05 + 2.6 * Math.max(0, 1 - t / impact) ** 2,
      tail = Math.max(0, boost - 0.05) * 0.052;
    for (const s of stars) {
      s.y += s.z * boost * dt;
      if (s.y > 1.05) {
        s.y = -0.05;
        s.x = Math.random();
      }
      c.globalAlpha = 0.25 + 0.6 * s.z * (0.8 + 0.2 * Math.sin(t * 3 + s.x * 40));
      c.strokeStyle = s.tint;
      c.lineWidth = 0.7 + 1.5 * s.z;
      c.beginPath();
      c.moveTo(s.x * w, s.y * h);
      c.lineTo(s.x * w, (s.y - tail * s.z) * h - 0.1);
      c.stroke();
    }
    const age = t - impact;
    const burst = !still && age > 0 && age < 0.8;
    sky.style.zIndex = burst ? 1 : "";
    if (burst) {
      const k = age / 0.8,
        reach = 1 - (1 - k) ** 2;
      c.globalCompositeOperation = "lighter";
      for (const s of sparks) {
        const x = w * (0.5 + s.x * reach * 0.72),
          y = h * 0.2 + s.y * reach * w * 0.72 + k * k * 34;
        c.globalAlpha = 1 - k;
        c.strokeStyle = s.hot ? "#ffb52f" : "#dff8ff";
        c.lineWidth = 3.4 * (1 - k) + 0.6;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - s.x * 26 * (1 - k), y - s.y * 26 * (1 - k));
        c.stroke();
      }
      c.globalCompositeOperation = "source-over";
    }
    c.globalAlpha = 1;
  }
  requestAnimationFrame(draw);
}
// Runs the take-off once, then opens the next screen.
export function depart(panel, next) {
  if (leaving) return;
  if (!panel.querySelector?.(".sky") || calm()) return next();
  leaving = performance.now();
  panel.classList.add("takeoff");
  setTimeout(() => {
    leaving = 0;
    run++;
    next();
  }, exit * 1000);
}
