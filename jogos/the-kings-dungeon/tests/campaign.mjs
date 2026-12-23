import { create, step, near, advance, buy } from '../src/world.js'
import assert from 'node:assert/strict'
let seed = 42
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const phases = process.argv.includes('--cycles') ? 10 : 5
const basic = process.argv.includes('--basic')
for (let id = 0; id < 3; id++) {
  const wins = Array(phases).fill(0)
  for (let n = 0; n < 500; n++) {
    let p = create(id)
    for (let phase = 0; phase < phases; phase++) {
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
        const use = e.hp > p.atk - e.def
        const action =
          use &&
          (p.charge === 4 ||
            (!basic &&
              [13, 9, 11, 7, 12, 8].find(
                (k) =>
                  p.hand.includes(k) &&
                  p.mana >= (k === 7 ? 1 : [13, 11].includes(k) ? 3 : 2),
              )))
        step(p, i, action || false)
        assert.equal(new Set([...p.hand, ...p.pile, ...p.discard]).size, 6)
        assert.ok(p.mana >= 0 && p.mana <= 5)
        assert.equal(p.grid[p.pos], null)
        assert.ok(Number.isFinite(p.hp))
      }
      if (p.stage !== 'won') break
      wins[phase]++
      advance(p, phase % 2 ? 'def' : 'atk', 7)
    }
  }
  console.log(id, wins)
}
