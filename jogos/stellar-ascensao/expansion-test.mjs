import assert from "node:assert/strict";
import { initial, rarity, rank, gear, stats } from "./data.js";
import { openCase, day, credit } from "./career.js";
import { Battle, cargoRoll } from "./battle.js";
import { command } from "./encounters.js";
const real = Math.random;
for (let grade = 0; grade < 4; grade++) {
  const set = new Set();
  for (let i = 0; i < 14; i++) {
    const p = initial();
    day(p);
    p.cases[grade] = 10;
    Math.random = () => (i + 0.5) / 14;
    const { part } = openCase(p, grade);
    set.add(part.id);
    assert.equal(rarity(part.type, part.i), grade);
    for (let k = 0; k < 9; k++) {
      const old = rank(p, part.type, part.i);
      const r = openCase(p, grade);
      assert.equal(rank(p, part.type, part.i), Math.min(8, old + 1));
      assert.equal(p.owned.filter((x) => x === part.id).length, 1);
      if (old === 8) assert.match(r.label, /convertido/);
    }
  }
  assert.equal(set.size, 14);
}
Math.random = real;
let drop = [0, 0, 0, 0],
  seed = 314159;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 100000; i++) {
  const g = cargoRoll(random);
  if (g !== null) drop[g]++;
}
console.log("100k cargo rolls", drop);
const p = initial();
day(p);
p.cases.fill(0);
for (let n = 1; n <= 60; n++) {
  const b = new Battle(p, n);
  b.end = "win";
  credit(p, b);
  credit(p, b);
}
assert.deepEqual(p.cases, [0, 6, 3, 1]);
for (let i = 0; i < 10; i++) {
  const elite = new Battle(initial(), i * 6 + 3),
    later = new Battle(initial(), i * 6 + 66);
  for (const m of [elite, later]) {
    assert.equal(m.bossId, i + 10);
    m.boss.timer = 0;
    command(m, 0.01);
    assert.equal(m.event.kind, m.bossId);
    assert(m.event.xs.every(Number.isFinite));
    for (let j = 0; j < 95; j++) command(m, 1 / 60);
    assert(m.event.fired);
  }
}
for (const field of Object.keys(gear)) assert.equal(gear[field].length, 8);
for (let i = 0; i < 8; i++) {
  let m = new Battle({ ...initial(), motor: i, shield: i, drone: i }, 6);
  m.inv = 60;
  m.intro = 0;
  for (let j = 0; j < 450; j++) m.tick(1 / 60);
  assert(Number.isFinite(m.hp + m.shield + m.boss.hp + m.drone.x + m.drone.y));
}
console.log("56 items, duplicates, 60 stages, 10 new attacks and loadouts OK");
