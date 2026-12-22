import {strict as assert} from 'node:assert'
import {closeMix} from '../src/campaign/soundscape.js'

function scene(f,changes={},volume=.23){
 const tiles=changes.tiles||[{f,x:0,z:0,edges:[]}]
 const levels={}
 const music=closeMix({tiles,animals:[],springs:[],cx:0,cz:0,width:3,night:0,
  rain:0,wind:.65,winter:false,thaw:1,center:tiles[0],...changes},volume,levels)
 return {...levels,music}
}
const wide=scene(1,{width:23})
assert.deepEqual(wide,{music:1})
assert.deepEqual(scene(1,{},0),wide)
assert.ok(scene(1).birds>.35)
assert.ok(scene(1).music<.5)
assert.ok(scene(1,{width:9}).birds<scene(1).birds)
assert.equal(scene(1,{cx:4}).birds,0)
assert.equal(scene(1,{night:1}).birds,0)
assert.ok(scene(1,{night:1}).crickets>.30)
assert.equal(scene(1,{night:1,winter:true}).crickets,0)
assert.ok(scene(1,{rain:1}).rain>.21)
assert.equal(scene(1,{rain:1}).birds,0)
assert.ok(scene(0).wind>.13)
assert.ok(scene(2).village>.2&&scene(2).village<.30)
assert.equal(scene(2,{night:1}).village,0)
assert.ok(scene(4).lake>.18&&scene(4).stream===0)
assert.equal(scene(4,{thaw:0,winter:true}).stream,0)
assert.ok(scene(0,{springs:[{x:0,z:0}]}).stream>.17)
assert.ok(scene(9).sea>.21)
assert.ok(scene(5,{animals:[{s:'sheep',body:{position:{x:.5,z:0}}}]}).herd>.08)
const tiles=[{f:2,x:0,z:0,edges:[],port:{x:1.75,z:0}},{f:4,x:3.46,z:0,edges:[],inlet:true}]
const dock=scene(null,{tiles,cx:1.75}),village=scene(null,{tiles}),bay=scene(null,{tiles,cx:3.46})
assert.ok(dock.harbour>dock.village&&dock.harbour>.25)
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
// Lac relié à une rivière, au centre et juste avant la limite de la case.
// Même une source, un port et une fenêtre de bruit de fond ne doivent pas
// faire entendre les rapides ou le ressac par-dessus le clapotis.
for(const waterKind of ['pond','lake','mountainLake']){
 const calm={f:4,x:0,z:0,edges:[],waterKind}
 const river={...calm,x:3.46,waterKind:'river'}
 for(const width of [3,6,12,24])for(const cx of [0,1.3,1.72]){
  const levels={stream:.07,sea:.02,harbour:.03,birds:.015}
  closeMix({tiles:[calm,river],center:calm,springs:[{x:1.75,z:0}],animals:[],cx,cz:0,
   night:0,rain:0,wind:1,winter:false,thaw:1,width},.23,levels)
  assert.equal(levels.stream+levels.sea+levels.harbour,0)
  assert.ok(Object.values(levels).filter(v=>v>0).length<=2)
  if(width<=6)assert.ok(levels.lake>.10)
 }
 const downstream=scene(4,{tiles:[calm,river],center:river,cx:3.46})
 assert.ok(downstream.stream>.2&&downstream.lake===0)
 assert.equal(scene(4,{tiles:[calm],thaw:0}).lake,0)
}
assert.equal(scene(7).stream,0)
for(let i=0;i<100;i++){
 const a=scene(null,{tiles,cx:3.46*i/100,night:.45,rain:.45,winter:true})
 const {music,...levels}=a
 assert.ok(Object.values(levels).filter(v=>v>0).length<=2)
}
console.log('Douze terrains, distance, musique, troupeau, port, eau douce et mer, nuit, gel, pluie et volumes OK')
