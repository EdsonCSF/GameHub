import {reward,cards} from './upgrades.js'
import {initial} from './data.js'
import {Battle} from './battle.js'
import assert from 'node:assert/strict'
const p=initial()
const m=new Battle(p,6)
m.end='win';m.best=12;m.kills=12
const first=reward(p,m),second=reward(p,m)
assert.equal(first.medals.length,4)
assert.equal(second.medals.length,0)
assert.equal(first.cash-second.cash,600)
assert.equal(p.stars[6],3)
assert.equal(p.stage,7)
for(const [,,use] of cards)use(new Battle(p,1))
console.log('4 medals paid once and 8 cards applied')
