import assert from "node:assert/strict";
import { initial, stats } from "./data.js";
import { Battle } from "./battle.js";
import { support } from "./support.js";
import { credit, day, record, market, claim, openCase } from "./career.js";
const dt = 1 / 60;
for (let n = 3; n <= 60; n += 3) {
  const m = new Battle(initial(), n);
  for (let i = 0; i < 180; i++) {
    m.skill(1);
    m.tick(dt);
  }
  assert.equal(m.intro, 0);
  assert.equal(m.time, 0);
  assert.equal(m.boss.hp, m.boss.max);
  assert.equal(m.shots.length, 0);
  m.shots.push({
    x: 210 - m.boss.size * 0.3,
    y: 175,
    d: m.boss.max * 0.14,
    g: 1,
    hit: new Set(),
    vx: 0,
    vy: 0,
  });
  m.tick(dt);
  assert.equal(m.boss.broken[0], dt);
  assert(m.boss.wings[1] > 0);
}
for (let drone = 0; drone < 4; drone++) {
  const m = new Battle({ ...initial(), drone, shield: drone }, 6);
  m.intro = 0;
  m.hp -= 10;
  m.loot.push({ x: 280, y: 410 });
  m.red.push({ x: 230, y: 410, vx: 0, vy: 100 });
  support(m, dt);
  assert.equal(m.shots[0].auto, m.boss);
  assert.notEqual(m.drone.x, 260);
  if (drone === 0) assert.equal(m.red.length, 0);
  if (drone === 1) {
    for (let frame = 0; frame < 40; frame++) support(m, dt);
    assert(m.hp > m.max - 10);
  }
  if (drone === 2) assert(m.loot[0].x < 280);
  if (drone === 3) assert.equal(m.drone.fire, 0.36);
  m.shield = 1;
  m.hurt();
  assert.equal(m.shield, 0);
  m.time = 3;
  support(m, dt);
  assert.equal(m.shield, 0);
  m.time = 4;
  support(m, dt);
  assert(m.shield > 0);
}
const r = new Battle({ ...initial(), shield: 2, drone: 3 }, 1);
r.red.push({ x: r.x, y: r.y, vx: 5, vy: 120 });
r.tick(dt);
assert(r.shots.some((s) => s.reflected && s.vy === -120));
const p = initial();
day(p);
const start = stats(p).dps;
for (let i = 0; i < 3; i++)
  credit(p, { p, end: "win", boss: {}, kills: 7, n: 6, mode: 5 });
assert.equal(p.cases[1], 1);
assert(Math.abs(stats(p).dps / start - 1.03) < 0.00001);
for (let i = 0; i < 3; i++) {
  assert(claim(p, i));
  assert(!claim(p, i));
}
assert.equal(p.cases[1], 2);
assert.equal(p.cases[3], 0);
for (let i = 0; i < 4; i++)
  while (p.cases[i]) {
    assert(openCase(p, i));
    assert.equal(p.owned.length, new Set(p.owned).size);
  }
p.cash = 10000;
market(p, "shop0");
const id = p.offers.find((x) => !p.owned.includes(x));
market(p, "deal" + id);
const paid = p.cash;
assert(paid < 10000 && p.owned.includes(id));
market(p, "deal" + id);
assert.equal(paid, p.cash);
for (let i = 0; i < 7; i++) record(p, { kills: i, time: 5 });
assert.equal(p.records.length, 5);
assert.equal(p.records[0].score, 325);
console.log("Countdown, wing damage, support, shields, career and records OK");
