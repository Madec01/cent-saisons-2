import {strict as assert} from 'node:assert'
import {prepare,moves,sandbox} from '../src/campaign/scenarios.js'

function reject(c,change,reason=/Maison/){
 const before=c.export(),invalid=JSON.parse(before)
 change(invalid)
 assert.throws(()=>c.import(JSON.stringify(invalid)),reason)
 assert.equal(c.export(),before)
}
const c=prepare({id:1,scene:'seed'})
assert.equal(c.placeHouse(2,1),false)
assert(c.collect('seed'))
assert(!c.data.book.ends.length)
assert(c.canBuildHouse)
assert(!c.placeHouse(1,0))
assert(!c.placeHouse(100,100))
assert(!c.placeHouse())
assert.equal(c.houseSite(2,1).garden,'wood')
const before=c.export(),write=c.storage.setItem
c.storage.setItem=()=>{throw Error('Espace insuffisant')}
assert(!c.placeHouse(2,1))
assert.equal(c.export(),before)
c.storage.setItem=write
assert(c.placeHouse(2,1))
assert.equal(c.placeHouse(3,-1),false)
assert.equal(c.place(2,1),null)
const expected=JSON.parse(before)
expected.runs[1].house={q:2,r:1,at:18}
assert.deepEqual(JSON.parse(c.export()),expected)
reject(c,d=>d.runs[1].house=true)
reject(c,d=>d.runs[1].house.q=1)
reject(c,d=>d.runs[1].house.at=19)
reject(c,d=>d.runs[1].house.at=0)
reject(c,d=>d.runs[1].house.r='1')
reject(c,d=>{d.book.items.pop();d.runs[1].picked.pop()})
const loaded=sandbox(c.export())
assert(loaded.open(1))
assert(loaded.legend.placed)
assert(!loaded.allowed(2,1))
for(const m of moves.slice(18))assert(loaded.place(...m))
assert.equal(loaded.game.placements,27)
assert.equal(loaded.game.score,136)
assert(loaded.finish())
assert.equal(loaded.game.board.placed,29)
assert(loaded.legend.placed)
assert(!loaded.canBuildHouse)
assert(!loaded.placeHouse(2,1))
assert(loaded.open(2))
assert(!loaded.canBuildHouse)
assert(!loaded.legend)
const old=JSON.parse(loaded.export())
old.memories[1].house=true
const migrated=sandbox(JSON.stringify(old))
assert(migrated.open(1,{memory:true}))
assert.deepEqual(migrated.run.house,{q:2,r:1,at:27})
assert.equal(migrated.legend.garden,'wood')
reject(migrated,d=>d.runs[2].house=true,/Monument/)
reject(migrated,d=>d.memories[1].house=false)
assert(migrated.open(1,{restart:true}))
assert(migrated.canBuildHouse)
assert(!migrated.legend)
assert(migrated.placeHouse(1,0))
assert(!migrated.allowed(1,0))
assert(sandbox(migrated.export()).open(1))
assert(migrated.open(1,{memory:true}))
assert.equal(migrated.legend.q,2)
const pending=prepare({id:1,scene:'turn',turn:27})
for(const o of pending.waitingItems)pending.collect(o.id)
assert(pending.pending&&pending.placeHouse(2,1))
assert(sandbox(pending.export()).open(1))
assert(pending.finish())
console.log('Maison pendant la partie, reprise, migration et validation des sauvegardes OK')

// Même lorsqu’une maison est posée dès la reprise, aucune case ne doit isoler
// une portion du plateau. Vérifier les 28 adresses possibles en partie libre.
const retry=prepare({id:1,scene:'result'})
retry.open(1,{restart:true})
const raw=retry.export()
let tested=0,changed=false
for(const key of retry.game.board.mask){
 const [q,r]=key.split(',').map(Number)
 if(!retry.game.board.isEmpty(q,r))continue
 const run=sandbox(raw)
 run.open(1)
 let garden
 while(!run.game.ended){
  if(!garden&&run.placeHouse(q,r)){
   garden=run.legend.garden
   tested++
  }
  const next=run.game.board.legalCells(run.game.current).find(p=>
   (p.q!==q||p.r!==r)&&run.allowed(p.q,p.r))
  assert(next,'Partie bloquée à '+key)
  assert(run.place(next.q,next.r))
  if(garden&&run.legend.garden!==garden)changed=true
 }
 if(!garden){assert(run.placeHouse(q,r));tested++}
 assert.equal(run.game.placements,27)
 assert.equal(run.legend.q,q)
 assert.equal(run.legend.r,r)
}
assert.equal(tested,28)
assert(changed)
console.log('28 emplacements, 27 poses par partie et évolution du jardin OK')
