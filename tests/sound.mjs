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
assert.ok(scene(1).birds>.08&&scene(1).birds<.11)
assert.ok(scene(1).music>=.56&&scene(1).music<.62)
assert.ok(scene(1,{width:6}).birds<scene(1).birds)
assert.equal(scene(1,{cx:4}).birds,0)
assert.equal(scene(1).music,scene(4).music)
assert.equal(scene(1,{night:1}).birds,0)
assert.ok(scene(1,{night:1}).crickets>.11)
assert.equal(scene(1,{night:1,winter:true}).crickets,0)
assert.ok(scene(1,{rain:1}).rain>.10)
assert.equal(scene(1,{rain:1}).birds,0)
assert.ok(scene(0).wind>.06)
assert.ok(scene(2).village>.09&&scene(2).village<.13)
assert.equal(scene(2,{night:1}).village,0)
assert.ok(scene(4).lake>.09&&scene(4).stream===0)
assert.equal(scene(4,{thaw:0,winter:true}).stream,0)
assert.ok(scene(0,{springs:[{x:0,z:0}]}).stream>.08)
assert.ok(scene(9).sea>.11)
assert.ok(scene(5,{animals:[{s:'sheep',body:{position:{x:.5,z:0}}}]}).herd>.02)
assert.equal(scene(5,{animals:[{s:'cow',body:{visible:false,position:{x:.5,z:0}}}]}).herd,0)
// Le niveau d’un lieu décroît dès le premier recul et s’éteint avant
// la vue d’ensemble. Le zoom extrême ne fait pas remonter le volume.
for(const [f,id] of [[2,'village'],[4,'lake'],[1,'birds'],[9,'sea']]){
 const peak=scene(f)[id]
 assert.equal(scene(f,{width:1.15})[id],peak)
 let previous=peak
 for(let width=3;width<9;width+=.125){
  const level=scene(f,{width})[id]||0
  assert.ok(level<=previous)
  if(width>=6)assert.ok(level<peak*.5)
  if(width>=8.5)assert.equal(level,0)
  previous=level
 }
 assert.equal(scene(f,{},.115)[id],peak/2)
}
const tiles=[{f:2,x:0,z:0,edges:[],port:{x:1.75,z:0}},{f:4,x:3.46,z:0,edges:[],inlet:true}]
const dock=scene(null,{tiles,cx:1.75}),village=scene(null,{tiles}),bay=scene(null,{tiles,cx:3.46})
assert.ok(dock.harbour>dock.village&&dock.harbour>.08)
assert.ok(village.village>village.harbour)
assert.ok(bay.sea>bay.harbour&&bay.stream===0)
for(let f=0;f<=11;f++){
 for(const width of [1.15,3,6,9,12,16,20]){
  const {music,...levels}=scene(f,{width},1)
  assert.ok(music>=.56&&music<=1)
  assert.ok(Math.hypot(...Object.values(levels))<=.57)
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
  if(width<=6)assert.ok(levels.lake>(width===3?.055:.02))
 }
 const downstream=scene(4,{tiles:[calm,river],center:river,cx:3.46})
 assert.ok(downstream.stream>.09&&downstream.lake===0)
 assert.equal(scene(4,{tiles:[calm],thaw:0}).lake,0)
}
assert.equal(scene(7).stream,0)
for(let i=0;i<100;i++){
 const a=scene(null,{tiles,cx:3.46*i/100,night:.45,rain:.45,winter:true})
 const {music,...levels}=a
 assert.ok(Object.values(levels).filter(v=>v>0).length<=2)
}
console.log('Douze terrains, distance, musique, troupeau, port, eau douce et mer, nuit, gel, pluie et volumes OK')

// Une seule volée lors de la pose, puis le carillon du monument en vue rapprochée.
const chime={tiles:[{f:3,x:0,z:0,edges:[],legend:true,chime:true}]}
const bronze=scene(null,chime).carillon
assert.ok(bronze>.08&&bronze<.11)
assert.equal(scene(null,{...chime,ringing:true}).carillon,0)
assert.equal(scene(3).carillon,0)
assert.equal(scene(null,{...chime,cx:3}).carillon,0)
assert.equal(scene(null,{...chime,width:9}).carillon||0,0)
assert.equal(scene(null,chime,0).carillon||0,0)
assert.ok(scene(null,{...chime,width:6}).carillon<bronze)
assert.ok(scene(null,{...chime,mist:1}).carillon>bronze)
assert.ok(scene(null,{...chime,night:1}).carillon<bronze)

import {loopJoin} from '../src/campaign/soundscape.js'
const samples=Float32Array.from({length:4000},(_,i)=>Math.cos(i*.05))
const start=loopJoin({sampleRate:1000,numberOfChannels:1,length:4000,getChannelData:()=>samples},4)
assert.equal(start,.48)
assert.ok(Math.abs(samples[3999]-samples[480])<.055)
console.log('Boucle fondue, sans trou au raccord OK')

import {reliefMix} from '../src/campaign/soundscape.js'
const sources=[{f:2,x:1.55,z:0}]
const field=yaw=>reliefMix(sources,[],[],0,0,3,yaw,()=>({f:0,H:()=>2}))
assert.ok(field(0).village.x>0&&field(Math.PI).village.x<0)
assert.equal(field(0).village.shade,1)
assert.equal(reliefMix(sources,[],[],0,0,3,0,()=>null).village.shade,0)
