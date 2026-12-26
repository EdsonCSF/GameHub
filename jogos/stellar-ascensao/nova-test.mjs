import assert from 'node:assert/strict'
import {initial,stats} from './data.js'
import {Battle} from './battle.js'
import {combat,reflect,mastery} from './nova.js'
import {reward} from './upgrades.js'
for(let gun=0;gun<12;gun++){
  const m=new Battle({...initial(),gun},6)
  m.intro=0
  m.skill(3)
  assert.equal(m.boss.max,m.boss.hp)
  for(let j=0;j<90;j++)combat(m,1/60)
  assert(m.cast.total>0)
  assert.equal(m.cast.next,m.cast.count)
  assert(m.boss.hp<m.boss.max)
  assert(m.hp===m.max)
}
for(let id=0;id<20;id++){
  const m=new Battle(initial(),6)
  m.bossId=id
  m.time=4
  m.intro=0
  for(let i=0;i<67;i++)combat(m,1/60)
  const o=m.orbs[0]
  assert(o.vy>0 && o.y>m.boss.y && o.type===id%3)
  m.x=o.x;m.y=o.y+32
  m.skill(2)
  combat(m,1/60)
  assert.equal(m.orbs.length,0)
  assert.equal(m.parries,1)
  assert(m.shots[0].vy<0)
}
const p={...initial(),master:{0:30},paths:{0:1}}
assert.equal(mastery(p),5)
const b=new Battle(p,1)
b.skill(2)
b.time=.88
assert(reflect(b,{x:b.x,y:b.y}))
b.time=.91
assert(!reflect(b,{x:b.x,y:b.y}))
p.paths[0]=2
assert(new Battle(p,1).dash<stats(p).dash)
const m=new Battle(p,6)
m.intro=0
m.orbs=[{orb:true,x:210,y:410,vx:0,vy:190,hp:1,age:1}]
m.shots=[{x:210,y:410,vx:0,vy:-200,g:0,d:3,hit:new Set()}]
m.tick(1/60)
assert.equal(m.stops,1)
m.parries=m.stops=m.aces=100
m.end='win'
reward(p,m)
for(let i=22;i<28;i++)assert(p.medals.includes(i))
console.log('12 specials, 20 boss orbs, guard window, mastery, interception and 6 medals OK')
