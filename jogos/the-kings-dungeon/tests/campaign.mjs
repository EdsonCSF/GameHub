import { create, step, near, advance, buy } from '../src/world.js'
import assert from 'node:assert/strict'
let seed = 42
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
for (let id = 0; id < 3; id++) {
  const wins = [0, 0, 0, 0, 0]
  for (let n = 0; n < 500; n++) {
    let p = create(id)
    for (let phase = 0; phase < 5; phase++) {
      p.stage = 'play'
      for (let t = 0; t < 160 && p.stage === 'play'; t++) {
        if (p.hp <= p.maxHp - 24) buy(p, 'hp')
        let options = p.grid
          .map((e, i) => ({ e, i }))
          .filter(({ i }) => near(p.pos, i))
        const score = (e) =>
          e.boss
            ? -100
            : e.id === 15
              ? -40
              : e.id === 14 && p.hp < p.maxHp - 12
                ? -30
                : e.hp || 24
        let { e, i } = options.sort((a, b) => score(a.e) - score(b.e))[0]
        step(p, i, p.charge === 4 && e.hp > p.atk - e.def)
        assert.equal(p.grid[p.pos], null)
        assert.ok(Number.isFinite(p.hp))
      }
      if (p.stage !== 'won') break
      wins[phase]++
      advance(p, phase % 2 ? 'def' : 'atk')
    }
  }
  console.log(id, wins)
}
