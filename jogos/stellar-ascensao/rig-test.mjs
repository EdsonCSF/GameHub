import { initial } from "./data.js";
import { Battle } from "./battle.js";
import { muzzle } from "./rig.js";
import assert from "node:assert/strict";
for (let ship = 0; ship < 12; ship++)
  for (let gun = 0; gun < 12; gun++) {
    const m = new Battle({ ...initial(), ship, gun }, 6);
    for (const bank of [-0.29, 0, 0.29]) {
      m.bank = bank;
      m.shots = [];
      m.shoot();
      const origins = [muzzle(m, 1), muzzle(m, -1)];
      for (const shot of m.shots.slice(0, -1)) {
        assert(origins.some((o) => shot.x === o.x && shot.y === o.y));
        assert(Math.abs(shot.x - m.x) < 30 && shot.y < m.y);
      }
      assert.equal(m.shots.at(-1).x, m.x + m.droneX);
    }
    m.skill(3);
    assert(m.overdrive > 0);
    for (let i = 0; i < 230; i++) m.tick(1 / 60);
    assert.equal(m.overdrive, 0);
    assert(m.events.length <= 60);
  }
console.log("144 configurations, 3 bank angles, drone and overdrive OK");
