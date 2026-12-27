import assert from 'node:assert/strict'
import {titleIsland} from '../src/campaign/title-island.js'
import {Campaign} from '../src/campaign/chapter.js'
import {memoryTree,grove,recollection,vitality} from '../src/campaign/memory-tree.js'
import {OrthographicCamera} from '../vendor/three.module.min.js'

const c=new Campaign({getItem(){},setItem(){}})
const {demo}=titleIsland({memories:{}},()=>.5)
const site={grove:grove(1),x:0,z:0,H:()=>.12}
const welcome=memoryTree({campaign:demo,tiles:[site],clock:0,season:0,night:{value:0}})
welcome.move(1,0)
assert.equal(welcome.ratio,1)
welcome.roots.frame(2)
assert(!welcome.roots.mesh.visible)
const offsets=new Set()
for(let id=1;id<=18;id++){
 const {poses,def}=c.setup(id,true)
 assert(def.start.some(t=>t.q===0&&t.r===0&&t.family==='hamlet'))
 const site={x:0,z:0,H:()=>.12,family:'hamlet',gorge:id>=13,wind:id>=8&&id<=12,opal:id>=4&&id<=7,grove:grove(id)}
 offsets.add(site.grove.x)
 const next={x:3,z:-2,family:'forest'}
 let last=0
 for(let placed of [0,1,Math.floor(poses/2),poses-1,poses]){
  const game={placements:placed,ended:placed===poses,queue:{remaining:poses-placed}}
  const campaign={id,game,story:{name:String(id)}}
  const tree=memoryTree({campaign,tiles:[site,next],ground:()=>site,clock:0,action:placed?{tile:next}:null,season:0,night:{value:.3},reduced:false})
  assert.equal(tree.kind,id<4?0:id<8?1:id<=12?2:3)
  assert.equal(tree.ratio,vitality(game))
  assert.equal(tree.ratio,placed/poses)
  assert(tree.ratio>=last)
  last=tree.ratio
  for(const [clock,season] of [[0,0],[.6,0],[1.8,1],[4,2],[6,3],[8,3]]){
   tree.move(clock,season)
   tree.root.traverse(o=>{
    if(!o.isInstancedMesh)return
    assert(o.count<=o.instanceMatrix.count)
    assert(o.instanceMatrix.array.every(Number.isFinite))
   })
   const [crown,roots]=tree.root.children
   const [,leaves,flowers]=crown.children
   assert.equal(roots.name,'Racines sous-marines')
   assert.equal(tree.roots.pulse.y,placed?clock:5)
   assert(tree.roots.pulse.x<=tree.ratio+1e-8)
   assert.equal(tree.roots.pulse.z,-10)
   if(clock===0&&!placed)assert.equal(leaves.count,0)
   if(clock===8&&game.ended)assert(leaves.count>60&&flowers.count>70)
  }
  if(game.ended){
   // La relecture ne dispose plus du dernier geste.
   const replay=memoryTree({campaign,tiles:[site,next],ground:()=>site,clock:0,season:0,night:{value:0}})
   const [crown]=replay.root.children
   const {pulse}=replay.roots
   const flowers=crown.children[2]
   replay.move(10,0,false,1.4)
   assert.equal(pulse.z,1.4)
   const size=()=>Math.hypot(...flowers.instanceMatrix.array.slice(0,3))
   const bud=size()
   replay.move(11.6,0,false,3)
   assert(pulse.z===3&&size()>bud*5)
   const petals=crown.children.at(-1)
   assert(petals.visible&&petals.instanceMatrix.array.every(Number.isFinite))
   replay.move(12.6,0,false,4)
   assert.equal(pulse.z,4)
   replay.roots.frame(3)
   assert(replay.roots.mesh.visible)
   const sap=replay.roots.sapWave.value
   assert.equal(sap.z,4)
   assert.equal(sap.w,pulse.w)
   assert.equal(sap.x,replay.origin.x)
   assert.equal(sap.y,replay.origin.z)
   replay.move(12.7,0)
   assert(!petals.visible&&pulse.z===-10)
   replay.move(15,0,false,5)
   assert(!petals.visible&&pulse.z===5)
   replay.move(16.2,0,false,6.2)
   assert.equal(pulse.z,6.2)
   replay.roots.frame(40)
   assert(replay.roots.mesh.visible)
   replay.move(16.65,0,false,6.65)
   replay.roots.frame(4)
   assert(replay.roots.mesh.visible)
   replay.move(17,0,false,7)
   replay.roots.frame(22)
   assert(replay.roots.mesh.visible)
   replay.move(17.36,0,false,7.36)
   replay.roots.frame(22)
   assert(!replay.roots.mesh.visible)
   replay.dispose()
  }
  const camera=new OrthographicCamera(-1,1,1,-1,.1,20)
  camera.position.copy(tree.origin)
  camera.position.z+=5
  camera.updateMatrixWorld()
  assert(tree.hit(camera,180,370,360,740,2))
  assert(!tree.hit(camera,0,0,360,740,2))
  tree.dispose()
 }
}
assert.equal(offsets.size,18)
assert.match(recollection([],0),/Arbre du Souvenir.*Chaque île a le sien.*racines.*à flot/u)
assert.match(recollection([{family:'forest'}],1),/mûres/)
assert.match(recollection([{family:'water'}],.7),/ricochets/)
console.log('Dix-huit points de départ, quatre essences, quatre saisons et réveil de l’arbre OK')

// Les poses suivantes ne déplacent pas les veines déjà ancrées. Le même
// maillage recouvre l'île en une passe, y compris les petites bifurcations.
const grow=(tiles,last,reduced=false)=>memoryTree({
 campaign:{id:4,game:{placements:tiles.length-1,queue:{remaining:62-tiles.length}},story:{name:'Portécume'}},
 tiles,clock:0,action:last?{tile:last}:null,season:0,night:{value:0},reduced
})
const coast=[{...site,opal:true},...Array.from({length:59},(_,i)=>({x:3.46*(i+1),z:0,f:i%4}))]
const half=grow(coast.slice(0,30)),full=grow(coast,coast.at(-1)),still=grow(coast,coast.at(-1),true)
for(const tree of [half,full,still]){
 const {roots}=tree
 roots.frame(8)
 assert.equal(roots.mesh.visible,false)
 assert(!roots.mesh.geometry.attributes.position)
 roots.frame(3.2)
 assert.equal(roots.mesh.visible,true)
 const wood=roots.mesh.geometry
 const fade=roots.mesh.material.uniforms.nearShore
 assert.equal(fade.value,1)
 roots.frame(5.5)
 assert(Math.abs(fade.value-.5)<1e-6)
 roots.frame(7.1)
 assert.equal(roots.mesh.visible,false)
 assert.equal(fade.value,0)
 roots.frame(4)
 assert.equal(roots.mesh.geometry,wood)
}
const old=half.roots.mesh.geometry,wood=full.roots.mesh.geometry
for(const key of ['position','rim','trace']){
 const first=old.attributes[key].array,all=wood.attributes[key].array
 assert.deepEqual(first,all.subarray(0,first.length))
 assert(all.every(Number.isFinite))
}
assert(wood.index.count<95000)
assert(wood.attributes.trace.array.some((v,i)=>i%4===2&&v>0))
assert(wood.attributes.position.array.some((v,i)=>i%3===1&&v<-1.5))
assert.equal(wood.attributes.rim.itemSize,3)
still.move(.2,0,false,1)
assert.equal(still.roots.pulse.y,5)
assert.equal(still.roots.pulse.z,-10)
let freed=0
wood.addEventListener('dispose',()=>freed++)
full.roots.mesh.material.addEventListener('dispose',()=>freed++)
for(const tree of [welcome,half,full,still])tree.dispose()
assert.equal(freed,2)
console.log('Racines stables, profondeurs, fondu au dézoom et libération des ressources OK')

const shore=grow(coast.slice(0,20))
shore.move(20,0)
shore.roots.frame(31)
assert.equal(shore.roots.mesh.children.length,0)
shore.roots.frame(31,.91)
const deep=shore.roots.mesh.children[0]
assert(deep.visible&&deep.geometry.attributes.position.array.every(Number.isFinite))
shore.roots.frame(31)
assert(!shore.roots.mesh.visible&&!deep.visible)
shore.roots.frame(3)
assert(shore.roots.mesh.visible&&!deep.visible)
shore.roots.frame(24,1)
assert.equal(shore.roots.mesh.children[0],deep)
let released=false
deep.geometry.addEventListener('dispose',()=>released=true)
shore.dispose()
assert(released)
