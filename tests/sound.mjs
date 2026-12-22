import {strict as assert} from 'node:assert'
import {closeMix} from '../src/campaign/soundscape.js'

function scene(f,changes={},volume=.23){
 const tiles=[{f,x:0,z:0,edges:[]}]
 const levels={}
 const music=closeMix({tiles,animals:[],springs:[],cx:0,cz:0,width:3,night:0,
  rain:0,wind:.65,winter:false,thaw:1,offshore:false,...changes},volume,levels)
 return {...levels,music}
}
const wide=scene(1,{width:23})
assert.deepEqual(wide,{music:1})
assert.deepEqual(scene(1,{},0),wide)
assert.ok(scene(1).birds>.45)
assert.ok(scene(1).music<.5)
assert.ok(scene(1,{width:9}).birds<scene(1).birds)
assert.equal(scene(1,{cx:4}).birds,0)
assert.equal(scene(1,{night:1}).birds,0)
assert.ok(scene(1,{night:1}).crickets>.36)
assert.equal(scene(1,{night:1,winter:true}).crickets,0)
assert.ok(scene(1,{rain:1}).rain>.24)
assert.equal(scene(1,{rain:1}).birds,0)
assert.ok(scene(0).wind>.13)
assert.ok(scene(2).village>.36)
assert.equal(scene(2,{night:1}).village,0)
assert.ok(scene(4).stream>.3)
assert.equal(scene(4,{thaw:0,winter:true}).stream,0)
assert.ok(scene(0,{springs:[{x:0,z:0}]}).stream>.3)
assert.ok(scene(9).sea>.28)
assert.ok(scene(5,{animals:[{s:'sheep',body:{position:{x:.5,z:0}}}]}).herd>.24)
const tiles=[{f:2,x:0,z:0,edges:[],port:{x:1.75,z:0}},{f:4,x:3.46,z:0,edges:[],inlet:true}]
const dock=scene(null,{tiles,cx:1.75}),village=scene(null,{tiles}),bay=scene(null,{tiles,cx:3.46})
assert.ok(dock.harbour>dock.village&&dock.harbour>.35)
assert.ok(village.village>village.harbour)
assert.ok(bay.sea>bay.harbour&&bay.stream===0)
for(let f=0;f<=11;f++){
 for(const width of [1.15,3,6,9,12,16,20]){
  const {music,...levels}=scene(f,{width},1)
  assert.ok(music>=.43&&music<=1)
  assert.ok(Math.hypot(...Object.values(levels))<=1.161)
  if(width===3)assert.ok(Math.max(...Object.values(levels))>.1)
 }
}
console.log('Douze terrains, distance, musique, troupeau, port, eau douce et mer, nuit, gel, pluie et volumes OK')
