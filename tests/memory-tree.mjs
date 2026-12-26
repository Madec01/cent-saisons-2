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
const offsets=new Set()
for(let id=1;id<=12;id++){
 const {poses,def}=c.setup(id,true)
 assert(def.start.some(t=>t.q===0&&t.r===0&&t.family==='hamlet'))
 const site={x:0,z:0,H:()=>.12,family:'hamlet',wind:id>=8,opal:id>=4&&id<=7,grove:grove(id)}
 offsets.add(site.grove.x)
 const next={x:3,z:-2,family:'forest'}
 let last=0
 for(let placed of [0,1,Math.floor(poses/2),poses-1,poses]){
  const game={placements:placed,ended:placed===poses,queue:{remaining:poses-placed}}
  const campaign={id,game,story:{name:String(id)}}
  const tree=memoryTree({campaign,tiles:[site,next],ground:()=>site,clock:0,action:placed?{tile:next}:null,season:0,night:{value:.3},reduced:false})
  assert.equal(tree.kind,id<4?0:id<8?1:2)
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
   const [crown,pulse]=tree.root.children
   const [,leaves,flowers]=crown.children
   assert.equal(pulse.visible,!!placed&&clock===.6)
   if(clock===0&&!placed)assert.equal(leaves.count,0)
   if(clock===8&&game.ended)assert(leaves.count>60&&flowers.count>70)
  }
  if(game.ended){
   // La relecture ne dispose plus du dernier geste.
   const replay=memoryTree({campaign,tiles:[site,next],ground:()=>site,clock:0,season:0,night:{value:0}})
   const [crown,pulse]=replay.root.children
   const flowers=crown.children[2]
   replay.move(10,0,false,1.4)
   assert(pulse.visible)
   const size=()=>Math.hypot(...flowers.instanceMatrix.array.slice(0,3))
   const bud=size()
   replay.move(11.6,0,false,3)
   assert(!pulse.visible&&size()>bud*5)
   const petals=crown.children.at(-1)
   assert(petals.visible&&petals.instanceMatrix.array.every(Number.isFinite))
   replay.move(12.6,0,false,4)
   assert(pulse.visible)
   replay.move(12.7,0)
   assert(!petals.visible&&!pulse.visible)
   replay.move(15,0,false,5)
   assert(!petals.visible&&!pulse.visible)
  }
  const camera=new OrthographicCamera(-1,1,1,-1,.1,20)
  camera.position.copy(tree.origin)
  camera.position.z+=5
  camera.updateMatrixWorld()
  assert(tree.hit(camera,180,370,360,740,2))
  assert(!tree.hit(camera,0,0,360,740,2))
 }
}
assert.equal(offsets.size,12)
assert.match(recollection([{family:'forest'}],1),/mûres/)
assert.match(recollection([{family:'water'}],.7),/ricochets/)
console.log('Douze points de départ, trois essences, quatre saisons et réveil de l’arbre OK')
