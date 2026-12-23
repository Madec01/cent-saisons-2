import assert from 'node:assert/strict'
import {shallows} from '../src/campaign/shallows.js'
import {prepare} from '../src/campaign/scenarios.js'

const cell=({q,r})=>({q,r,x:Math.sqrt(12)*(q+r/2),z:3*r})
const trial=prepare({scene:'free'}),board=trial.game.board,banks=shallows()
const {banks496,waveCount496,wakes496}=banks.uniforms
const level=(q,r)=>banks496.value.image.data[((r+32)*64+q+32)*4]
function update(time,origin,selected){
 const free=board.legalCells().map(cell)
 banks.refresh(free,selected,time,true,[...board.tiles.values()].map(cell),origin)
 const markers=new Map()
 banks.markers(free,group=>{
  const batch={material:{opacity:1}}
  for(const {q,r} of group)markers.set(q+','+r,batch.material)
  return [batch]
 })
 banks.tick(time,true,false)
 return markers
}
const at=q=>cell({q,r:0})
function place(q,t){
 assert.ok(trial.place(q,0))
 banks.launch(t,at(q),{adjacent:[at(q-1)],reach:3.46})
 return update(t,at(q))
}
update(0)
assert.equal(level(1,0),255)
place(1,1)
assert.equal(level(2,0),1)
banks.tick(4,true,false)
assert.equal(level(2,-1),255)
// Deux voisins créés au premier tour étaient remis à zéro à la deuxième pose.
const dots=place(2,5)
for(const [q,r] of [[2,-1],[1,1],[-1,0],[0,-1]]){
 assert.equal(level(q,r),255)
 assert.equal(dots.get(q+','+r).opacity,1)
}
assert.equal(level(3,0),1)
assert.equal(dots.get('3,0').opacity,0)
banks.tick(6.4,true,false)
const mid=level(3,-1),opacity=dots.get('3,-1').opacity
assert.ok(mid>1&&mid<255&&opacity>0&&opacity<1)
update(6.4,undefined,at(3))
const next=place(3,6.4)
assert.equal(level(3,-1),mid)
assert.equal(next.get('3,-1').opacity,opacity)
assert.equal(level(4,-1),1)
assert.equal(waveCount496.value,2)
assert.ok(wakes496.value[0].z>1.39)
banks.tick(7.5,false,false)
assert.equal(level(3,-1),255)
assert.ok(level(4,-1)>1&&level(4,-1)<255)
assert.equal(waveCount496.value,2)
banks.tick(8.36,true,false)
assert.equal(waveCount496.value,1)
banks.tick(8.37,true,true)
assert.equal(waveCount496.value,0)
assert.equal(level(4,-1),255)
banks.tick(8.38,true,false)
assert.equal(level(4,-1),255)
banks.reset()
update(9)
assert.equal(level(4,-1),255)
console.log('Hauts-fonds stables, poses rapprochées, points, vagues superposées, pause et reprise OK')
