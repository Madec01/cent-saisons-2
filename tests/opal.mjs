import {locks,solved,nextKey} from '../src/campaign/locks.js'
import assert from 'node:assert/strict'
import {sandbox,prepare,opalPaths} from '../src/campaign/scenarios.js'
import {chapter,survey} from '../src/campaign/chapter.js'
import {volumes} from '../src/campaign/volumes.js'
import {complete,emptyBook,hasSecret} from '../src/campaign/brindelune.js'
import {islandThresholds} from '../src/data/campaign.js'

const id=4,v=volumes[id]
assert.equal(chapter[id-1].name,'Portécume')
assert.deepEqual(v.pages.map(p=>p.at),[0,10,20,30,40])
assert.deepEqual(v.objects.map(o=>o.id),['nacre','ribbon','bell'])
assert.deepEqual(v.endings.map(o=>o.id),Object.keys(opalPaths))
assert(v.pages.slice(0,3).every(p=>p.text.at(-1).split('**').length===3))
assert.equal(sandbox().open(id),false)
const locked=prepare({id:3,scene:'final'})
assert.equal(locked.limit,3)
assert.equal(locked.open(id),false)
const forged=JSON.parse(locked.export())
forged.books[id].count=1
assert.throws(()=>locked.import(JSON.stringify(forged)),/indisponible/)

// Sauvegarde antérieure à Portécume, avec trois souvenirs et aucune étoile.
const legacy=JSON.parse(prepare({id:3,scene:'result'}).export())
delete legacy.books[id]
legacy.stars={}
legacy.port=3
const c=sandbox(JSON.stringify(legacy))
assert.equal(c.limit,4)
assert.equal(c.data.port,3)
assert.deepEqual(c.bookFor(4),emptyBook())
assert.deepEqual(c.bookFor(3),legacy.books[3])
assert.equal(c.setup(id).poses,44)
assert(c.setup(id).free)
assert.equal(c.open(5),false)

const scores=[]
for(const [path,route] of Object.entries(opalPaths)){
 assert(c.open(id,{restart:true}))
 assert.equal(c.game.seasonLength,10)
 assert(c.game.board.free)
 assert.equal(c.game.queue.remaining,44)
 assert.deepEqual(c.game.thresholds,[145,210,295])
 assert.ok(c.game.goldThreshold>c.game.thresholds[2])
 assert.deepEqual(islandThresholds(c.game.def),[150,216,268,296])
 const first=c.book.ends.length===0
 for(const [i,[q,r]] of route.entries()){
  const pv=c.game.preview(q,r)
  const advances=c.wishPreview(q,r)
  const before=c.game.score
  if(i===3){
   // La quatrième tuile touche le hameau ET la falaise. Comparer à une
   // eau posée ailleurs, puis vérifier l’enregistrement de cette prime.
   const other=c.game.preview(0,1)
   assert(!other.base.some(b=>b.label==='écho'))
   assert.deepEqual(pv.base.filter(b=>b.label==='écho'),[{pts:3,label:'écho'}])
  }
  const t=c.place(q,r)
  assert(t)
  assert.equal(c.game.score,before+pv.total+t.extra)
  assert.deepEqual(t.result.base,pv.base)
  assert.deepEqual(advances,c.wishes.filter(w=>w.turns.at(-1)===i+1).map(w=>w.id))
  assert.equal(c.tale.count,v.pages.filter(p=>p.at<=i+1).length)
  if(first){
   const item=({1:'nacre',4:'ribbon',31:'bell'})[i+1]
   assert.deepEqual(c.waitingItems,[])
   if(item){
    assert(c.book.items.includes(item))
    assert(!c.collect(item))
    assert.equal(c.markers.length,c.book.items.length)
    assert(!c.canBuildHouse)
    if(i===30){
     assert(c.puzzleReady)
     for(const [slot,cfg] of locks[4].chests.entries()){
      assert(c.takeChest(id,slot))
      while(!solved(id,c.book.lock,slot))assert(c.movePiece(id,nextKey(cfg,c.book.lock.pieces[slot]),1,slot))
     }
     assert(c.book.lock.open)
     assert.deepEqual(c.markers,[])
    }
   }
  }else assert(!c.waitingItems.length)
  if(i===30){
   assert(c.canBuildHouse)
   const spot=c.game.board.legalCells().find(p=>!route.some(([q,r])=>q===p.q&&r===p.r))
   const score=c.game.score
   assert(c.placeHouse(spot.q,spot.r))
   assert.equal(c.game.score,score)
   assert.equal(c.game.placements,31)
   assert(!c.allowed(spot.q,spot.r))
   assert(!c.canBuildHouse)
  }
  if([4,10,20,30,31,40].includes(i+1)){
   c.markRead(c.tale.count-1)
   const resumed=sandbox(c.export(),true)
   assert(resumed.open(id))
   assert.deepEqual(resumed.book,c.book)
   assert.deepEqual(resumed.wishes,c.wishes)
   assert.deepEqual(resumed.legend,c.legend)
   assert.deepEqual(resumed.game.serialize(),c.game.serialize())
  }
 }
 if(c.pending)assert(c.finish())
 assert(c.wishes.every(w=>w.done))
 assert.equal(c.tale.ending.id,path)
 assert.equal(c.run.found.length,first?3:0)
 assert(hasSecret(c.book))
 assert.deepEqual(c.data.book,legacy.book)
 assert.deepEqual(c.data.books[2],legacy.books[2])
 assert.deepEqual(c.data.books[3],legacy.books[3])
 assert.equal(c.limit,5)
 const replay=sandbox(c.export(),true)
 assert(replay.open(id,{memory:true}))
 assert.equal(replay.game.score,c.game.score)
 assert.equal(replay.tale.ending.id,path)
 assert.equal(survey(id,replay.run).at(-1).family,'chime')
 assert(!replay.canBuildHouse)
 scores.push(c.game.score)
}
assert(complete(c.book))
assert.equal(c.data.plays[id],3)
assert.equal(c.data.best[id],Math.max(...scores))
const saved=c.export()
for(const change of [
 x=>x.books[4].items.push('key'),
 x=>x.books[4].ends[0]='wood',
 x=>x.books[4].mail=[],
 x=>delete x.memories[4].free,
 x=>x.memories[4].score-=3,
 x=>x.books[chapter.length+1]=emptyBook()
]){
 const invalid=JSON.parse(saved)
 change(invalid)
 assert.throws(()=>c.import(JSON.stringify(invalid)))
 assert.equal(c.export(),saved)
}
for(const {id:scene} of v.objects){
 const t=prepare({id,scene})
 assert(t.book.items.includes(scene))
 assert(t.markers.some(o=>o.id===scene))
}
assert(prepare({id,scene:'monument'}).canBuildHouse)
assert(prepare({id,scene:'built'}).legend.placed)
assert.equal(prepare({id,scene:'turn',turn:11}).game.placements,11)
assert.equal(prepare({id,scene:'final'}).game.queue.remaining,1)
assert.equal(prepare({id,scene:'takeoff'}).game.queue.remaining,1)
c.resetCampaign()
assert.equal(c.limit,1)
assert.deepEqual(c.bookFor(id),emptyBook())
console.log('Portécume · migration, accès, écho, 3 vœux, sceaux, fins, carillon, relecture et scénarios OK',scores)
