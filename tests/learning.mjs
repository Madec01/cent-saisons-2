import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {stage,learned} from '../src/campaign/learning.js'
import {destination} from '../src/campaign/cycle.js'
import {moves} from '../src/campaign/scenarios.js'

let raw
const storage={getItem:()=>raw,setItem:(_,s)=>raw=s}
let c=new Campaign(storage)
function resume(){
 const {id,game}=c
 c=new Campaign(storage)
 assert.ok(c.open(id))
 assert.equal(c.game.score,game.score)
 assert.equal(c.game.placements,game.placements)
 assert.equal(learned(c.game),learned(game))
 assert.deepEqual(c.game.cycle.gift,game.cycle.gift)
}
function advance(end=Infinity){
 while(!c.game.ended&&c.game.placements<end){
  const {q,r}=c.game.board.legalCells()[0]
  assert.ok(c.place(q,r))
 }
 if(c.pending)assert.ok(c.finish())
}

assert.ok(c.open(1))
const untouched=JSON.parse(raw)
delete untouched.learned
delete untouched.runs[1].intro
raw=JSON.stringify(untouched)
resume()
c.skip()
assert.equal(learned(c.game),0)
for(const [i,p] of moves.entries()){
 assert.equal(c.knows('book'),i>=4)
 assert.equal(c.knows('wishes'),i>=7)
 assert.deepEqual(c.game.cycle.recipes,[])
 assert.equal(c.act('keep'),false)
 assert.equal(c.act('forest',...p),false)
 assert.deepEqual(c.discoveries,[])
 if(i===7)assert.ok(c.wishes.some(w=>w.done))
 if(i===10)assert.equal(c.fuse('observatory',0,0),false)
 assert.ok(c.place(...p))
 if([4,7,10].includes(i))resume()
}
if(c.pending)assert.ok(c.finish())
assert.ok(c.open(2))
assert.equal(c.act('keep'),false)
advance(1)
assert.ok(c.act('keep'))
resume()
advance(2)
assert.ok(c.act('release'))
advance(3)
const {q,r}=c.game.board.legalCells()[0]
assert.equal(c.act('forest',q,r),false)
advance(4)
const spot=c.game.board.legalCells()[0]
assert.ok(c.act('forest',spot.q,spot.r))
resume()
advance(9)
assert.equal(c.knows('ripe'),false)
advance(10)
assert.ok(c.knows('ripe'))
assert.ok(!c.knows('promises'))
advance()

assert.ok(c.open(3))
assert.equal(learned(c.game),stage.promises)
assert.ok(c.game.cycle.recipes.some(x=>x.gift==='nature'))
for(const p of [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[2,0],[1,1],[2,-1],[3,0]])assert.ok(c.place(...p))
resume()
assert.equal(c.game.cycle.gift,'nature')
const edge=c.game.board.legalCells().find(t=>destination(c.game,'nature',t.q,t.r))
assert.ok(c.act('nature',edge.q,edge.r))
assert.equal(c.game.cycle.used,false)
resume()
advance(11)
assert.ok(!c.knows('build'))
advance(12)
assert.ok(c.knows('build'))
advance(17)
assert.ok(!c.knows('harmony'))
advance(18)
assert.equal(c.data.learned,stage.harmony)
resume()
assert.ok(c.open(1,{restart:true}))
assert.ok(c.act('keep'))
advance(2)
// Une ancienne sauvegarde avec des poses et une réserve utilisée garde ses droits.
const old=JSON.parse(raw)
delete old.learned
raw=JSON.stringify(old)
resume()
assert.equal(c.data.learned,stage.harmony)
assert.ok(c.act('release'))
console.log('Paliers du Nord, reprise, premier don, rejeu et migration OK')
