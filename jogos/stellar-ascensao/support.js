import { sound } from "./audio.js?v=28";
import { circle, line } from "./effects.js?v=28";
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
      m.enemies.filter((e) => e.hp > 0 && e.y > 62 && e.y < 645),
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
    dy = Math.min(680, Math.max(185, y)) - d.y;
  const k = Math.min(
    1,
    (dt * (250 + m.droneLevel * 12)) / (Math.hypot(dx, dy) || 1),
  );
  d.x += dx * k;
  d.y += dy * k;
  if (type === 7 && m.shield < m.capacity && t - m.lastDamage > 1.5) {
    m.shield = Math.min(m.capacity, m.shield + dt * (3 + m.droneLevel));
    d.link = m;
  }
  if (target && d.fire <= 0 && m.droneDps > 0) {
    d.fire = type === 5 ? 1.35 : type === 3 ? 0.36 : 0.78;
    const a = Math.atan2(target.y - d.y, target.x - d.x);
    m.shots.push({
      x: d.x,
      y: d.y,
      vx: 500 * Math.cos(a),
      vy: 500 * Math.sin(a),
      d: m.droneDps * d.fire,
      hit: new Set(),
      g: { 4: 5, 5: 8, 6: 11 }[type] ?? 4,
      auto: target,
    });
    if (type >= 3) sound(7);
  }
  if (t - m.lastDamage > 3.5 && m.shield < m.capacity) {
    m.shield = Math.min(m.capacity, m.shield + m.recharge * dt);
  }
}
export function shield(c, m, icons) {
  if (!m.shield) return;
  const i = m.p.shield,
    pulse = m.time - m.lastDamage < 0.3 || m.cool[2] > 11;
  const size = 99 + 3 * Math.sin(m.time * 4) + (pulse ? 7 : 0);
  c.save();
  c.translate(m.x, m.y);
  if (i !== 1)
    c.rotate(m.time * [0.17, 0, 1.3, 0.38, 0.47, -0.46, 0.33, -1.14][i]);
  c.globalCompositeOperation = "screen";
  c.globalAlpha = pulse ? 1 : 0.55 + (0.36 * m.shield) / m.capacity;
  c.drawImage(
    icons,
    144 * (i % 4),
    0,
    144,
    144,
    -size / 2,
    -size / 2,
    size,
    size,
  );
  if (pulse) circle(c, 0, 0, size * 0.43, "#ffffffaa");
  c.restore();
}
