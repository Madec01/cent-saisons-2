import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {Campaign} from '../src/campaign/chapter.js'

for(const id of [1,2,3,4,5,6,7,8,9,10,11,12]){
 const c=prepare({id,scene:'final'})
 assert.equal(c.game.queue.remaining,1)
 assert.equal(c.memory,false)
 const ready=prepare({id,scene:'result'})
 assert(ready.memory)
 assert(ready.wishes.every(w=>w.done))
 assert.equal(ready.game.placements,[27,31,42,44,46,48,50,52,52,56,56,60,32,52,24,56,52,60][id-1])
 assert.equal(ready.data.plays[id],1)
 assert(sandbox(ready.export()).open(id,{memory:true}))
}
for(const scene of ['key','shutter','seed']){
 const c=prepare({id:1,scene})
 assert.deepEqual(c.waitingItems.map(o=>o.id),[scene])
 assert(c.collect(scene))
}
for(const path of ['water','wood','village']){
 const c=prepare({id:1,path,scene:'result'})
 assert.equal(c.tale.ending.id,path)
 assert.equal(c.data.book.items.length,3)
}
const live=prepare({id:1,scene:'house'})
assert.equal(live.game.queue.remaining,9)
assert(live.canBuildHouse)
assert.equal(live.legend,null)
for(const garden of ['wood','water','village','rock','meadow']){
 const c=prepare({id:1,garden,scene:'garden'})
 assert.equal(c.legend.garden,garden)
 assert(c.legend.placed)
}
const ref=prepare({id:1,scene:'turn',turn:10})
let raw=ref.export()
const original=new Campaign({getItem:()=>raw,setItem:(_,s)=>raw=s})
original.open(1)
const copy=sandbox(raw)
copy.open(1)
assert(copy.fuse('observatory',0,0))
assert(copy.open(1,{restart:true}))
assert.equal(original.game.placements,10)
assert.equal(raw,ref.export())
console.log('Scénarios, repères, douze îles, trois fins et cinq jardins OK')

import {regions} from '../src/campaign/regions.js'
import {chapter} from '../src/campaign/chapter.js'
import {atlasScenes} from '../src/campaign/scenarios.js'
assert.deepEqual(regions.flatMap(s=>s.islands),chapter.map(item=>item.def.id))
for(const sea of regions)for(const id of sea.islands){
 const game=prepare({id,scene:'play'})
 assert(game.developer&&game.game.board.free&&!game.memory)
 assert.equal(game.data.port,id)
 assert.equal(game.game.placements,0)
 assert.equal(game.game.queue.remaining,[27,31,42,44,46,48,50,52,52,56,56,60,32,52,24,56,52,60][id-1])
 assert.equal(game.game.score,0)
 assert.equal(game.target,null)
 assert.equal(game.data.memories[id],undefined)
 assert.deepEqual(game.book.items,[])
 assert.equal(game.book.count,1)
 assert.equal(game.book.ends.length,0)
 const cells=game.game.board.legalCells(game.game.current)
 assert(cells.length>=6&&cells.every(({q,r})=>game.allowed(q,r)))
 assert(game.place(cells[0].q,cells[0].r))
 assert(sandbox(game.export(),true).open(id))
 for(const scene of Object.keys(atlasScenes)){
  const c=prepare({id,scene})
  assert(c.developer&&c.atlasTrial&&c.free)
  assert(c.limit>=id)
  assert.equal(c.data.plays[id],['chart','ports'].includes(scene)?1:undefined)
  assert.equal(c.data.port,(scene==='ports'||scene==='chart'?id:id-1)||undefined)
  if(scene==='ports')assert(sea.islands.every(n=>c.data.memories[n]))
  if(scene==='chart')assert(!c.data.ink[id])
  assert(sandbox(c.export(),true).open(id))
 }
}
console.log('Scènes de l’Atlas et traversées sur toutes les îles OK')
