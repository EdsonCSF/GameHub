import assert from "node:assert/strict";
import { sector, upgradeSave } from "./campaign.js";
import { Battle } from "./battle.js";
import { initial, stats } from "./data.js";
import { reward } from "./upgrades.js";
import { route } from "./panels.js";
const p = { ...initial(), stage: 60, final: true, xp: 3600 };
upgradeSave(p);
assert.equal(p.stage, 61);
assert.equal(p.xp, 3600);
assert.equal(sector(150).lv, 51);
for (const n of [60, 61, 120, 121, 150, 600, 3001]) {
  const m = new Battle(p, n);
  assert(m.z < 10 && m.z >= 0);
  assert(!route(p, n).includes("undefined"));
  m.end = "win";
  reward(p, m);
  assert.equal(p.stage, n + 1);
}
const d = new Battle({ ...initial(), drone: 1 }, 24);
d.intro = 0;
d.boss.timer = 0;
d.event = { kind: 3, xs: [210], age: -0.1 };
d.boss.timer = 1;
d.enemies.push({ x: 210, y: 402, start: 210, id: 10, fire: 1, hp: 100 });
d.red.push({ x: d.x, y: d.y, vx: 0, vy: 50 });
d.skill(0);
let top = 653;
for (let i = 0; i < 34; i++) {
  d.tick(1 / 60);
  top = Math.min(top, d.y);
}
assert(top < 75 && d.y === 653 && d.hp === d.max && d.shield === d.capacity);
assert.equal(d.boss.max - d.boss.hp, Math.round(d.dps * 1.2));
assert.equal(d.kills, 1);
let seed = 2026;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (const style of ["idle", "starter", "active"]) {
  seed = 2026;
  let wins = 0;
  const a = initial();
  for (let n = 1; n <= 180; n++) {
    const rank = Math.min(8, 1 + Math.floor(n / 10));
    if (style === "active")
      Object.assign(a, {
        ship: 7,
        gun: 4,
        shield: 1,
        drone: 3,
        pilot: 6,
        ranks: {
          ship7: rank,
          gun4: rank,
          shield1: rank,
          pilot6: rank,
          drone3: rank,
        },
      });
    const m = new Battle(a, n);
    for (let i = 0; !m.end && i < 10800; i++) {
      if (style !== "idle") {
        m.target.x = m.boss?.x ?? m.enemies.find((e) => e.y > 30)?.x ?? 210;
        if (i % 30 === 0) {
          if (m.shield < m.capacity * 0.35) m.skill(2);
          m.skill(1);
          m.skill(3);
          if (m.red.length > 14) m.skill(0);
        }
        if (i === 780) m.dps *= 1.35;
      }
      m.tick(1 / 60);
    }
    assert(m.end, "timeout " + n);
    if (m.end === "win") wins++;
    if (n % 30 === 0) {
      console.log(style, n, wins, "/30");
      wins = 0;
    }
    // Compare loadouts with the same campaign XP grant even after a loss.
    m.end = "win";
    reward(a, m);
  }
}
