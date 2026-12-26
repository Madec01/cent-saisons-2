import assert from 'node:assert/strict'
import {prepare,sandbox,moves} from '../src/campaign/scenarios.js'
import {key,neighbors} from '../src/game/hex.js'

const free=()=>prepare({id:1,scene:'free'})
const normal=sandbox()
normal.open(1)
assert.ok(normal.run.guide)
assert.deepEqual(normal.game.thresholds,[69,99,129])
assert.equal(normal.game.board.mask.size,30)
assert.equal(normal.game.board.placed,2)

const c=free(),b=c.game.board
assert.ok(!c.run.guide)
assert.deepEqual(c.game.thresholds,[70,105,135])
assert.equal(b.placed,1)
assert.equal(b.get(0,0).family,'hamlet')
assert.equal(b.legalCells().length,6)
assert.ok(b.isSea(1,0))
assert.equal(c.place(2,0),null)
const initial=new Set(b.mask)
assert.ok(c.game.preview(1,0))
c.previewResidents(1,0)
assert.deepEqual(b.mask,initial)
assert.ok(c.place(1,0))
assert.equal(c.place(1,0),null)
assert.ok(!b.isSea(1,0))
assert.equal(b.legalCells().length,8)
for(const [q,r] of moves.slice(1,18)){
 assert.ok(c.place(q,r))
 const rim=new Set()
 for(const {q,r} of b.tiles.values())for(const xy of neighbors(q,r)){
  if(!b.get(...xy))rim.add(key(...xy))
 }
 assert.deepEqual(new Set(b.legalCells().map(({q,r})=>key(q,r))),rim)
}
const copy=sandbox(c.export(),true)
assert.ok(copy.open(1))
assert.deepEqual(copy.game.board.mask,b.mask)
assert.equal(copy.game.score,c.game.score)

const house=free()
house.data.book.items=['key','shutter','seed']
house.data.book.count=5
assert.ok(house.placeHouse(1,0))
assert.equal(house.game.board.legalCells().length,8)
assert.equal(house.place(1,0),null)
assert.ok(house.place(2,0))
const restored=sandbox(house.export(),true)
assert.ok(restored.open(1))
assert.deepEqual(restored.legend,house.legend)
assert.deepEqual(restored.game.board.mask,house.game.board.mask)
assert.ok(restored.allowed(3,0))

for(const [q,r] of neighbors(0,0)){
 const ray=free()
 for(let n=1;n<=27;n++)assert.ok(ray.place(n*q,n*r))
 assert.ok(ray.game.ended)
 assert.equal(ray.game.placements,27)
 assert.ok(!ray.allowed(28*q,28*r))
}
console.log('Île libre · couronne, prévisions, maison, reprise et six caps de 27 poses OK')
