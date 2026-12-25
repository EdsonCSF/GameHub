import { initial } from "./data.js";
import { Battle } from "./battle.js";
import assert from "node:assert/strict";
let seed = 42;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let wins = 0;
for (let n = 1; n <= 60; n++) {
  const p = initial();
  Object.assign(p, {
    shield: n % 4,
    drone: n % 4,
    motor: n % 4,
    xp: (n - 1) * 230,
    power: Math.min(15, Math.floor(n / 4)),
    gun: (n - 1) % 12,
    ship: (n - 1) % 12,
    pilot: (n - 1) % 8,
  });
  const m = new Battle(p, n);
  for (let i = 0; i < 7200 && !m.end; i++) {
    m.target.x = m.boss?.x ?? m.enemies[0]?.x ?? 210;
    if (i === 660) m.dps *= 1.35;
    if (i % 60 === 0) {
      m.skill(1);
      m.skill(3);
      if (m.shield < 50) m.skill(2);
    }
    m.tick(1 / 60);
    assert(Number.isFinite(m.hp + m.x + m.y));
  }
  assert(m.end, "timeout " + n);
  if (m.end === "win") wins++;
  else console.log("loss", n);
}
console.log(wins, "/60");
