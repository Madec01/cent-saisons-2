import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {awakeningFrame,awakeningTime,takeoffTime,voyage} from '../src/campaign/voyage.js'
import {prepare,sandbox} from '../src/campaign/scenarios.js'
import {shallows} from '../src/campaign/shallows.js'

const c=new Campaign({getItem:()=>null,setItem:()=>{}})
for(let id=1;id<=3;id++){
 const test=prepare({id,scene:'takeoff'})
 assert.equal(test.game.queue.remaining,1)
 assert.ok(test.game.board.free)
 assert.ok(sandbox(test.export(),true).open(id))
 const {q,r}=test.game.board.legalCells()[3]
 assert.ok(test.place(q,r))
 assert.equal(test.pending,id!==1)
 assert.ok(c.open(id))
 while(!c.game.ended){
  const cell=c.game.board.legalCells().find(p=>c.allowed(p.q,p.r))
  assert.ok(c.place(cell.q,cell.r))
 }
 if(c.pending)assert.ok(c.finish())
 const plan=voyage(c.game.board,{bodies:[]},c.story.name,3.9)
 for(const aspect of [.49,1.86]){
  const init={cx:28,cz:-12,cy:.24,span:3,angle:.76,yaw:3.9}
  const tree={x:-.7,y:.73,z:-.6}
  const shot=t=>plan.frame(t,aspect,true)
  const camera=t=>awakeningFrame(t,init,tree,aspect,shot(Math.max(0,t-awakeningTime)))
  for(const key in init)assert(Math.abs(camera(0)[key]-init[key])<1e-8)
  for(const t of [2.4,2.95,3.36]){
   assert(Math.hypot(camera(t).cx-tree.x,camera(t).cz-tree.z)<1e-8)
   assert(camera(t).span/aspect>2.7)
  }
  assert.equal(camera(awakeningTime).yaw,init.yaw)
  // La vitesse reste positive et continue au raccord entre l’arbre et le survol.
  const end=awakeningTime+takeoffTime
  for(let t=3.38;t<end;t+=1/60)assert(camera(t).span>camera(t-1/60).span)
  const h=.0001
  for(const key in init){
   const before=camera(awakeningTime-h)[key],after=camera(awakeningTime+h)[key]
   assert(Math.abs(after+before-2*camera(awakeningTime)[key])<1e-6,key)
  }
  const last=camera(end),wide=shot(takeoffTime)
  for(const [key,value] of Object.entries({cx:wide.x,cz:wide.z,cy:.27,span:wide.width,angle:wide.pitch,yaw:wide.yaw}))
   assert(Math.abs(last[key]-value)<1e-8,key)
  const origin=shot(0)
  assert.equal(shot(takeoffTime).width,origin.width)
  assert.equal(shot(1).opacity,0)
  for(const time of [takeoffTime,4.05,4.3]){
   const left=shot(time-.00001),right=shot(time+.00001)
   for(const k of ['x','z','pitch','width','yaw','solar'])assert.ok(Math.abs(left[k]-right[k])<.001,k)
  }
  for(const t of [4.5,9,13.45,19.85,23])assert.deepEqual(shot(t),plan.frame(t,aspect))
  assert.ok(shot(23).done)
 }
}
const banks=shallows()
banks.uniforms.farewell.value.set(5,2,30,.4)
banks.reset()
assert.equal(banks.uniforms.farewell.value.w,-1)
console.log('Les trois envols rejoignent le survol au même rythme, en portrait et en paysage.')
