import { sound } from "./audio.js?v=24";
import { circle, line } from "./effects.js?v=24";
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function nearest(d, list) {
  let best = null;
  for (const o of list)
    if (!best || distance(d, o) < distance(d, best)) best = o;
  return best;
}
export function support(m, dt) {
  const d = m.drone,
    t = m.time,
    type = m.p.drone;
  const target =
    nearest(
      d,
      m.enemies.filter((e) => e.hp > 0 && e.y > 62 && e.y < 540),
    ) || m.boss;
  d.fire -= dt;
  d.action -= dt;
  d.link = null;
  let x = 210 + 138 * Math.cos(t * 1.22),
    y = 338 + 56 * Math.sin(t * 1.7);
  if (target) {
    x = target.x + Math.sin(t * 2) * 65;
    y = target.y + 128;
  }
  if (type === 0) {
    const danger = nearest(
      m,
      m.red.filter(
        (r) =>
          r.y < m.y &&
          r.vy > 0 &&
          Math.abs(r.x + ((m.y - r.y) * r.vx) / r.vy - m.x) < 65,
      ),
    );
    x = danger?.x ?? m.x + Math.cos(t * 2) * 87;
    y = m.y - 109;
    if (danger && distance(d, danger) < 134 && d.action <= 0) {
      m.red.splice(m.red.indexOf(danger), 1);
      m.chain.push({ x: d.x, y: d.y, a: danger.x, b: danger.y, t: 0.18 });
      m.emitFx("spark", danger.x, danger.y, 0);
      d.action = 1.8 - 0.12 * m.droneLevel;
    }
  }
  if (type === 1 && m.hp < m.max) {
    x = m.x + (m.x > 210 ? -62 : 62);
    y = m.y - 40;
    if (distance(d, m) < 132) {
      m.hp = Math.min(m.max, m.hp + dt * (1.6 + 0.45 * (m.droneLevel - 1)));
      d.link = m;
    }
  }
  if (type === 2 && m.loot.length) {
    const o = nearest(d, m.loot);
    x = o.x;
    y = o.y;
    if (distance(d, o) < m.magnet) {
      d.link = o;
      o.x += (d.x - o.x) * dt * 9;
      o.y += (d.y - o.y) * dt * 9;
    }
  }
  const dx = Math.min(395, Math.max(25, x)) - d.x,
    dy = Math.min(570, Math.max(185, y)) - d.y;
  const k = Math.min(
    1,
    (dt * (250 + m.droneLevel * 12)) / (Math.hypot(dx, dy) || 1),
  );
  d.x += dx * k;
  d.y += dy * k;
  if (target && d.fire <= 0 && m.droneDps > 0) {
    d.fire = type === 3 ? 0.36 : 0.78;
    const a = Math.atan2(target.y - d.y, target.x - d.x);
    m.shots.push({
      x: d.x,
      y: d.y,
      vx: 500 * Math.cos(a),
      vy: 500 * Math.sin(a),
      d: m.droneDps * d.fire,
      hit: new Set(),
      g: 4,
      auto: target,
    });
    if (type === 3) sound(7);
  }
  if (t - m.lastDamage > 3.5 && m.shield < m.capacity) {
    m.shield = Math.min(m.capacity, m.shield + m.recharge * dt);
  }
}
export function shield(c, m) {
  if (!m.shield) return;
  const i = m.p.shield,
    col = ["#40eaff", "#00e4ae", "#ffbd47", "#cf84ff"][i];
  const pulse = m.time - m.lastDamage < 0.28 || m.cool[2] > 11;
  const r = 38 + Math.sin(m.time * 4) * 1.5;
  c.save();
  c.translate(m.x, m.y);
  c.lineWidth = pulse ? 3 : 1.5;
  const g = c.createRadialGradient(0, 0, 16, 0, 0, r);
  g.addColorStop(0, col + "00");
  g.addColorStop(0.78, col + "27");
  g.addColorStop(1, col + (pulse ? "ef" : "8a"));
  circle(c, 0, 0, r, g, true);
  if (i === 0) {
    circle(c, 0, 0, r, col);
    circle(c, 0, 0, r - 4, col + "88");
  }
  if (i === 1) {
    c.save();
    circle(c, 0, 0, r, col);
    c.clip();
    c.globalAlpha = pulse ? 0.76 : 0.34;
    c.lineWidth = 1;
    for (let a = -3; a <= 3; a++)
      for (let b = -3; b <= 3; b++) {
        c.beginPath();
        for (let j = 0; j < 6; j++)
          c.lineTo(
            a * 15 + 10 * Math.cos((j * Math.PI) / 3),
            b * 17.32 + (a % 2) * 8.66 + 10 * Math.sin((j * Math.PI) / 3),
          );
        c.closePath();
        c.stroke();
      }
    c.restore();
  }
  if (i === 2)
    for (let j = 0; j < 4; j++) {
      c.beginPath();
      const a = m.time + (j * Math.PI) / 2;
      c.arc(0, 0, r, a, a + 1.14);
      c.strokeStyle = col;
      c.lineWidth = 4;
      c.stroke();
    }
  if (i === 3) {
    c.rotate(m.time * 0.43);
    for (let j = 0; j < 6; j++) {
      c.rotate(Math.PI / 3);
      line(c, 41, 0, 20.5, 35.51, j % 2 ? col : "#98cbff");
      line(c, 41, 0, -20.5, 35.51, col + "88", 1);
    }
  }
  c.restore();
}
