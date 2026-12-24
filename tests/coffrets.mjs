import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {locks,moveLock,matches,readLock} from '../src/campaign/locks.js'
import {shape} from '../src/campaign/relic-view.js'
import {hasSecret} from '../src/campaign/brindelune.js'

for(const part of ['cofferBody','cofferLid','casket','crest4','crest5','crest6','crest7']){
 const geo=shape(part)
 assert(geo.attributes.position.array.every(Number.isFinite))
}
for(const id of [4,5,6,7]){
 const cfg=locks[id]
 const first=prepare({id,scene:'play'})
 assert(!first.puzzleReady&&!first.canBuildHouse&&!first.movePiece(id,0))
 assert.deepEqual(first.markers,[])
 const c=prepare({id,scene:'casket'})
 assert(c.puzzleReady&&!c.canBuildHouse)
 assert.equal(c.markers.length,1)
 assert.equal(c.markers[0].stage,3)
 assert(!c.placeHouse(...Object.values(c.game.board.legalCells()[0])))
 const copy=JSON.parse(c.export())
 const legacy=structuredClone(copy)
 delete legacy.books[id].lock
 const old=sandbox(JSON.stringify(legacy),true)
 assert(old.open(id)&&old.canBuildHouse)
 assert.equal(old.book.lock.open,true)
 assert(!old.movePiece(id,1))
 assert.deepEqual(old.markers,[])
 assert.throws(()=>readLock(id,{open:true,pos:cfg.start},3))
 assert.throws(()=>readLock(id,{open:false,pos:cfg.goal},3))
 assert.throws(()=>readLock(id,{open:true,pos:cfg.goal},1))
 assert.throws(()=>readLock(id,{open:false,pos:[1,9,3]},3))
 assert.throws(()=>readLock(id,{open:false,pos:[0,0]},3))
 // La fermeture, l’import et le redémarrage ne perdent aucun réglage.
 assert(c.movePiece(id,0))
 const restored=sandbox(c.export(),true)
 assert(restored.open(id)&&restored.puzzleReady)
 assert.deepEqual(restored.book.lock,c.book.lock)
 assert(restored.open(id,{restart:true}))
 assert(restored.puzzleReady)
 assert.deepEqual(restored.book.lock,c.book.lock)
 assert(restored.resetLock(id))
 assert.deepEqual(restored.book.lock.pos,cfg.start)
 assert.equal(restored.markers.length,1)
 // Les coups accessibles sans glissement suffisent, quelle que soit la position atteinte.
 const seen=new Set(),queue=[[cfg.start,[]]],parents=new Map()
 let solution
 for(const [pos,steps] of queue){
  const k=pos.join()
  if(seen.has(k))continue
  seen.add(k)
  if(matches(pos,cfg.goal)){solution=steps;continue}
  for(let key=0;key<3;key++){
   const next=moveLock(id,pos,key)
   readLock(id,{open:matches(next,cfg.goal),pos:next},3)
   const to=next.join()
   if(!parents.has(to))parents.set(to,[])
   parents.get(to).push(k)
   queue.push([next,[...steps,key]])
  }
 }
 const reachable=new Set([cfg.goal.join()])
 for(const k of reachable)for(const p of parents.get(k)||[])reachable.add(p)
 assert.equal(seen.size,reachable.size)
 assert(solution.length>=3)
 const pending=prepare({id,scene:'final'})
 const site=pending.game.board.legalCells()[0]
 assert(pending.place(site.q,site.r))
 assert(pending.pending&&pending.puzzleReady)
 const atEnd=sandbox(pending.export(),true)
 assert(atEnd.open(id)&&atEnd.pending)
 assert(pending.finish())
 assert(!hasSecret(pending.book))
 for(const attempt of [atEnd,pending,restored]){
  const n=attempt.game.placements,points=attempt.game.score
  for(const key of solution)assert(attempt.movePiece(id,key))
  assert(attempt.book.lock.open)
  assert(!attempt.resetLock(id))
  assert(!attempt.movePiece(id,1))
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
 console.log(cfg.name,seen.size,'positions, reprise, migration, dernière pose et épilogue OK')
}
