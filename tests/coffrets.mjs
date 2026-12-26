import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {locks,matches,readLock,turn,solved,nextKey,fragmentCount} from '../src/campaign/locks.js'
import {shape} from '../src/campaign/relic-view.js'
import {hasSecret} from '../src/campaign/brindelune.js'

for(const part of ['cofferBody','cofferLid','casket','crest4','crest5','crest6','crest7']){
 const geo=shape(part)
 assert(geo.attributes.position.array.every(Number.isFinite))
}
function resolve(c,slot){
 const cfg=locks[c.id].chests[slot]
 assert(c.takeChest(c.id,slot))
 for(let i=0;i<30&&!solved(c.id,c.book.lock,slot);i++){
  assert(c.movePiece(c.id,nextKey(cfg,c.book.lock.pieces[slot]),1,slot))
 }
 assert(solved(c.id,c.book.lock,slot))
}
const families=new Set()
for(const id of [4,5,6,7]){
 const {chests}=locks[id],cfg=chests[0]
 const first=prepare({id,scene:'play'})
 assert(!first.puzzleReady&&!first.canBuildHouse&&!first.movePiece(id,0,1,0))
 assert(!first.takeChest(id,1))
 assert.deepEqual(first.markers,[])
 const direct=prepare({id,scene:first.volume.objects[0].id})
 assert(direct.puzzleReady&&direct.takeChest(id,0))
 resolve(direct,0)
 assert.equal(fragmentCount(id,direct.book.lock),1)
 assert(!direct.canBuildHouse)
 const c=prepare({id,scene:'chests'})
 assert(c.puzzleReady&&!c.canBuildHouse)
 assert.equal(c.markers.length,3)
 assert(!c.placeHouse(...Object.values(c.game.board.legalCells()[0])))
 const copy=JSON.parse(c.export())
 const legacy=structuredClone(copy)
 delete legacy.books[id].lock
 const old=sandbox(JSON.stringify(legacy),true)
 assert(old.open(id)&&old.canBuildHouse)
 assert.equal(old.book.lock.open,true)
 assert(!old.movePiece(id,1,1,0))
 assert.deepEqual(old.markers,[])
 const midway=turn(cfg,cfg.start,0)
 legacy.books[id].lock={pos:midway,open:false}
 const prev=sandbox(JSON.stringify(legacy),true)
 assert(prev.open(id)&&prev.puzzleReady)
 assert.deepEqual(prev.book.lock.pieces,[midway,null,null])
 assert.equal(prev.markers.length,2)
 legacy.books[id].lock={pos:cfg.goal,open:true}
 const unlocked=sandbox(JSON.stringify(legacy),true)
 assert(unlocked.open(id)&&unlocked.canBuildHouse)
 assert.throws(()=>readLock(id,{open:true,pos:cfg.start},3))
 assert.throws(()=>readLock(id,{open:false,pos:cfg.goal},3))
 assert.throws(()=>readLock(id,{open:true,pos:cfg.goal},1))
 assert.throws(()=>readLock(id,{open:false,pos:[1,9,3]},3))
 assert.throws(()=>readLock(id,{open:false,pos:[0,0]},3))
 assert.throws(()=>readLock(id,{open:false,pieces:[cfg.goal,null,null]},1,[false,true,false]))
 assert.throws(()=>readLock(id,{open:false,pieces:chests.map(v=>v.goal)},3))
 assert.throws(()=>readLock(id,{open:true,pieces:[cfg.goal,null,null]},3))
 assert.throws(()=>readLock(id,{open:false,pieces:[[0,1,17],null,null]},3))
 assert.throws(()=>readLock(id,{open:false,pieces:[]},0))
 const failed=prepare({id,scene:'chests'})
 failed.storage.setItem=()=>{throw Error('Espace insuffisant')}
 assert(!failed.takeChest(id,0)&&failed.failed&&failed.markers.length===3)
 // Les trois ajustements persistent indépendamment, même après redémarrage.
 for(const [slot,mechanism] of chests.entries()){
  families.add(mechanism.kind)
  assert(c.takeChest(id,slot))
  assert.equal(c.markers.length,2-slot)
  assert(c.movePiece(id,nextKey(mechanism,mechanism.start),1,slot))
  const restored=sandbox(c.export(),true)
  assert(restored.open(id)&&restored.puzzleReady)
  assert.deepEqual(restored.book.lock,c.book.lock)
  assert.equal(restored.markers.length,2-slot)
  assert(restored.open(id,{restart:true}))
  assert(restored.puzzleReady)
  assert.deepEqual(restored.book.lock,c.book.lock)
  assert(restored.resetLock(id,slot))
  assert.deepEqual(restored.book.lock.pieces[slot],mechanism.start)
  assert.equal(restored.markers.length,0)
  // L’indice ramène chaque position atteignable à la solution.
  const seen=new Set(),queue=[mechanism.start]
  for(const pos of queue){
   if(seen.has(String(pos)))continue
   seen.add(String(pos))
   if(matches(pos,mechanism.goal))continue
   let path=pos
   for(let i=0;i<30&&!matches(path,mechanism.goal);i++)path=turn(mechanism,path,nextKey(mechanism,path))
   assert.deepEqual(path,mechanism.goal)
   for(let key=0;key<mechanism.keys.length;key++)for(const step of [1,-1]){
    const next=turn(mechanism,pos,key,step)
    const pieces=[null,null,null]
    pieces[slot]=next
    readLock(id,{open:false,pieces},3)
    queue.push(next)
   }
  }
  console.log(mechanism.name,seen.size,'positions accessibles')
 }
 const pending=prepare({id,scene:'final'})
 const site=pending.game.board.legalCells()[0]
 assert(pending.place(site.q,site.r))
 assert(pending.pending&&pending.puzzleReady)
 const atEnd=sandbox(pending.export(),true)
 assert(atEnd.open(id)&&atEnd.pending)
 assert(pending.finish())
 assert(!hasSecret(pending.book))
 for(const attempt of [atEnd,pending,c]){
  const n=attempt.game.placements,points=attempt.game.score
  for(const slot of [1,2,0]){
   assert(!attempt.canBuildHouse)
   resolve(attempt,slot)
   assert(!attempt.resetLock(id,slot))
   assert(!attempt.movePiece(id,1,1,slot))
  }
  assert(attempt.book.lock.open)
  assert.deepEqual(attempt.markers,[])
  if(attempt.memory){
   assert(hasSecret(attempt.book))
   assert(!attempt.canBuildHouse)
   assert(attempt.open(id,{restart:true}))
   assert(attempt.canBuildHouse)
   continue
  }
  assert(attempt.canBuildHouse)
  const cell=attempt.game.board.legalCells()[0]
  assert(attempt.placeHouse(cell.q,cell.r))
  assert.equal(attempt.game.score,points)
  assert.equal(attempt.game.placements,n)
  if(attempt.pending)assert(attempt.finish())
  const reloaded=sandbox(attempt.export(),true)
  assert(reloaded.open(id,{memory:attempt.memory})&&reloaded.legend.placed)
  assert(!reloaded.canBuildHouse)
 }
 const final=prepare({id,scene:'lastShard'})
 assert.equal(fragmentCount(id,final.book.lock),2)
 assert.equal(final.chestIndex(),2)
 assert.equal(final.markers.length,1)
}
assert.equal(families.size,6)
console.log('Douze coffres, reprise, migration, dernière pose et épilogues OK')
