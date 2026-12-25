import assert from 'node:assert/strict'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {locks,moveLock,matches,readLock} from '../src/campaign/locks.js'
import {threadHint} from '../src/campaign/looms.js'
import {shape,placeRelics} from '../src/campaign/relic-view.js'
import {monument} from '../src/campaign/monuments.js'
import {Group} from '../vendor/three.module.min.js'

assert(shape('loomFrame').attributes.position.count>1000)
for(const id of [8,9,10,11,12]){
 const cfg=locks[id]
 assert(cfg.loom)
 assert(!readLock(id,undefined,3).open)
 assert.throws(()=>readLock(id,{pos:cfg.goal,open:true},2))
 assert.throws(()=>readLock(id,{pos:cfg.goal,open:false},3))
 // Un joueur peut toujours résoudre le motif par simples touches.
 const seen=new Set(),queue=[cfg.start]
 for(const pos of queue){
  if(seen.has(String(pos)))continue
  seen.add(String(pos))
  if(!matches(pos,cfg.goal))assert.match(threadHint(cfg,pos),/gauche|droite/)
  for(let i=0;i<3;i++){
   const next=moveLock(id,pos,i)
   assert.deepEqual(moveLock(id,next,i,-1),pos)
   queue.push(next)
  }
 }
 assert.equal(seen.size,64)
 const c=prepare({id,scene:'casket'})
 assert(c.puzzleReady&&!c.canBuildHouse)
 assert.equal(c.markers.length,3)
 const motion=[],theatre=new Group()
 const ribbons=placeRelics(c.markers,{theatre,cell:(x,z)=>({x,z}),motion,riseAt:()=>1,view:()=>({span:10,yaw:0}),born:new Map(),groundAt:()=>({H:()=>1}),wind:()=>.44})
 assert.equal(ribbons.length,3)
 for(const o of c.markers)assert(shape(o.id).attributes.position.array.every(Number.isFinite))
 motion.forEach(f=>f(.5))
 const old=ribbons[0].geometry.attributes.position.array.slice()
 motion.forEach(f=>f(.73))
 assert.notDeepEqual(old,ribbons[0].geometry.attributes.position.array)
 assert(ribbons.every(r=>Number.isFinite(r.position.y)))
 assert(c.movePiece(id,0))
 const restored=sandbox(c.export(),true)
 assert(restored.open(id)&&restored.puzzleReady)
 assert.deepEqual(restored.book.lock,c.book.lock)
 assert(restored.resetLock(id))
 for(const key of cfg.solution)assert(restored.movePiece(id,key))
 assert(restored.canBuildHouse&&!restored.puzzleReady)
 assert.deepEqual(restored.markers,[])
 const plot=restored.game.board.legalCells()[0]
 assert(restored.placeHouse(plot.q,plot.r))
 const m=monument({kind:c.volume.cover,tile:{x:0,z:0,H:()=>.16},preview:false,night:{value:.75},lamps:{value:1},rain:()=>.1})
 for(const time of [0,.5,7,23]){
  m.move(time);m.root.updateMatrixWorld()
  m.root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }
 m.dispose()
 console.log(id,c.volume.cover,'OK')
}
