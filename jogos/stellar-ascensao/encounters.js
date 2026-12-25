export const regions = [
  "Órbita Terrestre",
  "Cinturão de Asteroides",
  "Nebulosa Rubra",
  "Cemitério Espacial",
  "Sistema Glacial",
  "Coroa Solar",
  "Colmeia Alienígena",
  "Colônia Mecânica",
  "Abismo Gravitacional",
  "Núcleo do Vazio",
];
export const attacks = [
  "Salva orbital",
  "Chuva de meteoros",
  "Ecos rubros",
  "Drenagem",
  "Frente glacial",
  "Raios solares",
  "Enxame",
  "Reconstrução",
  "Poço gravitacional",
  "Colapso do vazio",
];
const bound = (x) => Math.max(34, Math.min(386, x));
export function command(m, dt) {
  const b = m.boss;
  if (!b || m.mode !== 5) return;
  b.timer = (b.timer ?? 2.5) - dt;
  if (b.timer <= 0) {
    b.round = (b.round || 0) + 1;
    const kind =
      m.cycle && b.round % 2 === 0
        ? (m.z + 1 + ((m.cycle - 1) % 8)) % 9
        : m.z === 9
          ? [5, 8, 2, 0][b.round % 4]
          : m.z;
    const targets = [
      [m.x],
      [55, 160, 265, 370],
      [70, 350],
      [210],
      [m.x],
      [m.x, bound(m.x + 145), bound(m.x - 145)],
      [90, 210, 330],
      [b.x],
      [m.x],
    ][kind];
    m.event = { kind, xs: targets, age: -1.35 };
    b.timer = (b.hp > b.max * 0.5 ? 7 : 5.4) / Math.min(1.45, m.tempo);
  }
  const a = m.event;
  if (!a) return;
  a.age += dt;
  if (a.age < 0) return;
  if (!a.fired) {
    a.fired = true;
    switch (a.kind) {
      case 1:
        for (const x of a.xs)
          m.red.push({ x, y: 64, vx: 0, vy: 184, rock: true });
        break;
      case 2:
        for (const x of a.xs)
          m.volley(x, 110, 6, Math.atan2(m.x - x, m.y - 110), 205);
        break;
      case 3: {
        if (m.rush) break;
        const amount = Math.min(18, m.shield);
        m.shield -= amount;
        b.hp = Math.min(b.max, b.hp + amount * 3);
        break;
      }
      case 6:
        for (const x of a.xs)
          m.enemies.push({
            x,
            y: 100,
            start: x,
            id: 3,
            hp: 13 * m.strength,
            fire: 4,
          });
        break;
      case 7: {
        const i = b.wings[0] < b.wings[1] ? 0 : 1;
        b.wings[i] = Math.min(
          b.max * 0.13,
          Math.max(0, b.wings[i]) + b.max * 0.055,
        );
        break;
      }
    }
  }
  if (
    [0, 5].includes(a.kind) &&
    a.age < 0.62 &&
    a.xs.some((x) => Math.abs(m.x - x) < 21)
  )
    m.hurt();
  if (!m.rush && a.kind === 4 && Math.abs(m.x - a.xs[0]) < 55)
    m.frozen = m.time + 1;
  if (!m.rush && a.kind === 8) {
    m.x += Math.sign(a.xs[0] - m.x) * dt * 130;
    if (Math.abs(m.x - a.xs[0]) < 22 && Math.abs(m.y - 465) < 40) m.hurt();
  }
  if (a.age > ([4, 8].includes(a.kind) ? 2 : 0.7)) m.event = null;
}
export function squad(m, e, dt) {
  if (e.hp <= 0) return;
  if (e.id === 3) e.start += Math.sign(m.x - e.start) * dt * 64;
  if (e.id === 5 || e.id === 6) {
    const ally = m.enemies.find(
      (o) => o !== e && o.hp > 0 && Math.hypot(o.x - e.x, o.y - e.y) < 155,
    );
    if (ally) {
      if (e.id === 5)
        ally.hp = Math.min(ally.limit ?? ally.hp, ally.hp + dt * 9);
      else ally.guard = m.time + 0.12;
      e.link = ally;
    } else e.link = null;
  }
  if (e.id === 8 && e.fire <= 0 && m.enemies.length < 12)
    m.enemies.push({
      x: e.x,
      start: e.x,
      y: e.y,
      id: 0,
      hp: 8 * m.strength,
      fire: 0.7,
    });
  if (!m.rush && e.id === 10 && Math.hypot(m.x - e.x, m.y - e.y) < 145)
    m.shield = Math.max(0, m.shield - dt * 11);
  if (e.id === 11) e.cloaked = Math.sin(m.time * 4) > 0;
}
