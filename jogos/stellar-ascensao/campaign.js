// Progression is absolute. Only the art and encounter themes repeat.
export function sector(n) {
  const zone = Math.floor((n - 1) / 6),
    slot = (n - 1) % 6,
    cycle = Math.floor(zone / 10);
  const lv = 2 * zone + (slot === 5 ? 3 : slot >= 3 ? 2 : 1);
  const ai = Math.min(6, Math.floor(lv / 25) + (slot === 5 ? 1 : 0));
  return {
    zone,
    z: zone % 10,
    cycle,
    lv,
    ai,
    strength:
      1 +
      0.115 * (lv - 1) +
      0.16 * Math.log2(1 + zone) +
      Math.min(0.68, zone * 0.19),
    impact: 14 + 1.58 * (lv - 1) + Math.min(7, zone * 2),
    tempo: 1 + Math.min(0.74, 0.022 * (lv - 1)),
  };
}
export function upgradeSave(p) {
  if (p.stage === 60 && (p.final || p.stars?.[60])) p.stage = 61;
}
export function charge(m, dt) {
  const q = m.rush;
  q.t += dt;
  const path = Math.min(1, q.t / 0.56);
  m.x = q.x;
  m.y = q.y - (q.y - 73) * Math.sin(Math.PI * path);
  m.bank = 0;
  for (const e of m.enemies)
    if (
      e.hp > 0 &&
      e.y > 42 &&
      Math.abs(e.x - m.x) < 41 &&
      Math.abs(e.y - m.y) < 45
    ) {
      e.hp = 0;
      e.lastGun = 5;
      m.emitFx("spark", e.x, e.y, 5);
    }
  const b = m.boss;
  if (
    b &&
    !q.hit &&
    Math.abs(b.y - m.y) < 45 &&
    Math.abs(b.x - m.x) < b.size * 0.47
  ) {
    q.hit = true;
    const power = Math.round(m.dps * 1.2);
    b.hp -= power;
    m.hit(b, power);
    m.lastGun = 5;
    m.emitFx("spark", m.x, m.y, 5);
    m.burst(m.x, m.y, "cyan");
  }
  if (path === 1) {
    m.y = q.y;
    m.rush = null;
  }
}
