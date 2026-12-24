import assert from 'node:assert/strict'
import {sandbox,prepare,northPaths} from '../src/campaign/scenarios.js'
import {volumes} from '../src/campaign/volumes.js'
import {complete,hasSecret} from '../src/campaign/brindelune.js'
import {survey} from '../src/campaign/chapter.js'
import {shape} from '../src/campaign/relic-view.js'
import {layout} from '../src/campaign/atlas-sea.js'
import {northFrame} from '../src/campaign/chart.js'

for(const [w,h] of [[360,740],[393,852],[768,1024],[860,393],[1280,720]]){
 const pw=Math.min(w,.64*h),ph=Math.min(h*.95,w*1.67)
 const f=northFrame(pw,ph,w/h),region=layout(w,h)
 const zoom=w/f.width
 for(const p of region.points){
  const x=f.x+p.left/zoom,y=f.y+p.top/zoom
  assert(y<ph*.38)
  assert(Math.abs((x-f.x)*zoom-p.left)<1e-8)
  assert(Math.abs((y-f.y)*zoom-p.top)<1e-8)
 }
}
for(const id of [2,3]){
 const v=volumes[id]
 const c=prepare({id:id-1,scene:'result'})
 c.free=true
 const original=JSON.stringify(c.data.book)
 for(const obj of v.objects){
  assert(shape(obj.id).attributes.position.count>100)
  const trial=prepare({id,scene:obj.id})
  assert.deepEqual(trial.waitingItems.map(o=>o.id),[obj.id])
  assert(trial.collect(obj.id))
  assert(!trial.collect(obj.id))
  const copy=sandbox(trial.export(),true)
  copy.open(id)
  assert(!copy.waitingItems.length&&copy.book.items.includes(obj.id))
 }
 for(const [path,route] of Object.entries(northPaths[id])){
  c.open(id,{restart:true})
  const first=c.book.ends.length===0
  for(const [q,r] of route){
   assert(c.place(q,r))
   assert.equal(c.tale.count,v.pages.filter(p=>p.at<=c.game.placements).length)
   if(!first)assert(!c.waitingItems.length)
   for(const o of c.waitingItems)assert(c.collect(o.id))
   if(c.canBuildHouse&&c.game.placements>=18){
    const plot=c.game.board.legalCells().find(p=>!route.some(([q,r])=>p.q===q&&p.r===r))
    if(!plot)continue
    const {score,placements}=c.game
    assert(c.placeHouse(plot.q,plot.r))
    assert(!c.allowed(plot.q,plot.r))
    assert(!c.placeHouse(plot.q,plot.r))
    assert.equal(c.game.score,score)
    assert.equal(c.game.placements,placements)
    const saved=sandbox(c.export(),true)
    assert(saved.open(id))
    assert.deepEqual(saved.legend,c.legend)
   }
  }
  if(c.pending)c.finish()
  assert.equal(c.tale.ending.id,path)
  assert(c.wishes.every(w=>w.done))
  assert.equal(c.run.found.length,first?3:0)
  assert(hasSecret(c.book))
  assert.equal(JSON.stringify(c.data.book),original)
  const replay=sandbox(c.export(),true)
  assert(replay.open(id,{memory:true}))
  assert.deepEqual(replay.book,c.book)
  assert.equal(survey(id,replay.run).at(-1).family,v.cover)
  assert(!replay.canBuildHouse)
 }
 assert(complete(c.book))
 const before=c.export(),invalid=JSON.parse(before)
 invalid.books[id].items[0]='key'
 assert.throws(()=>c.import(JSON.stringify(invalid)))
 assert.equal(c.export(),before)
 const legacy=JSON.parse(prepare({id,scene:'result'}).export())
 delete legacy.books;delete legacy.memories[id].found
 const restored=sandbox(JSON.stringify(legacy))
 assert(restored.open(id,{memory:true}))
 assert.equal(restored.book.count,5)
 assert(restored.book.ends.includes(restored.tale.ending.id))
 console.log(c.story.name,'· 3 objets, 3 fins, 3 vœux, épilogue, monument, reprise et ancien souvenir OK')
}
