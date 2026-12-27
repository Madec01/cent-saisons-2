import assert from 'node:assert/strict'
import {Campaign,chapter} from '../src/campaign/chapter.js'
import {witness} from '../src/campaign/alternate.js'
import {remaining} from '../src/campaign/residents.js'
const store={getItem(){},setItem(){}}
const c=new Campaign(store)
const restore=raw=>new Campaign({...store,getItem:()=>raw})
function finish(c,path){
 for(const [q,r] of path)assert(c.place(q,r))
 if(c.pending)assert(c.finish())
}
assert(!c.open(1,{branch:{season:0,family:null}}))
for(const {def:{id,seasonLength}} of chapter){
 assert(c.open(id))
 c.skip()
 if(c.knows('pocket'))assert(c.act('keep'))
 while(!c.game.ended){
  const {q,r}=c.game.board.legalCells()[0]
  assert(c.place(q,r))
 }
 if(c.pending)assert(c.finish())
 const original=structuredClone(c.data.memories[id])
 const snapshot=c.export()
 const rows=c.branches(id)
 assert.equal(c.export(),snapshot)
 assert.deepEqual(rows.map(e=>e.season),[0,1,2,3])
 assert.equal(rows[0].families.length,3)
 const {season,families}=rows.filter(r=>r.families.length).at(-1)
 const family=families[0],at=season*seasonLength
 const branch={season,family}
 assert(!c.open(id,{branch:{season:4,family}}))
 assert(!c.open(id,{branch:{season,family:'bad'}}))
 assert(c.open(id,{branch:{season,family:null}}))
 assert.equal(c.game.placements,at)
 assert.deepEqual(c.run.moves,original.moves.slice(0,at))
 assert.deepEqual(c.run.cycle,original.cycle.filter(e=>e[0]<at))
 const proof=witness(c.game,family),old=remaining(c.game)
 assert(proof)
 assert(!c.open(id,{branch}))
 c.data=JSON.parse(snapshot)
 assert(c.open(id,{branch}))
 assert.equal(remaining(c.game).length,old.length)
 if(id===1){
  const again=restore(c.export())
  assert(!again.blocked&&again.open(id))
  assert.equal(again.game.score,c.game.score)
  assert.deepEqual(remaining(c.game),remaining(again.game))
 }
 const before=[c.data.best[id],c.data.plays[id],c.data.seeds,c.data.stars[id]]
 finish(c,proof)
 assert.deepEqual([c.data.best[id],c.data.plays[id],c.data.seeds,c.data.stars[id]],before)
 assert.equal(c.tale.ending.family,family)
 assert(c.book.ends.includes(c.tale.ending.id))
 assert.deepEqual(c.data.memories[id],original)
 assert(c.open(id,{alternate:true}))
 assert.equal(c.tale.ending.family,family)
 console.log('Île',id,season,family,'OK')
}
const raw=c.export(),other=restore(raw)
assert(!other.blocked)
assert(other.open(12,{alternate:true})&&other.memory)
assert.deepEqual(other.data.alternates,c.data.alternates)
const corrupt=JSON.parse(raw)
corrupt.alternates[1].branch.season=10
assert(restore(JSON.stringify(corrupt)).blocked)
