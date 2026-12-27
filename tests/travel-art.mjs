import assert from 'node:assert/strict'
import {Group} from '../vendor/three.module.min.js'
import {travelSeedArt} from '../src/travel-seed-art.js'
import {treeInk} from '../src/campaign/great-tree.js'
const counts=[]
for(const seed of ['gorges','builders'])for(let variant=0;variant<3;variant++){
 for(const id of [1,4,8,13])for(let season=0;season<4;season++){
  const group=new Group()
  const dispose=travelSeedArt(group,{q:-2,r:3},{seed,variant,id,season,angle:Math.PI/3})
  const mesh=group.children[0]
  counts.push(mesh.geometry.attributes.position.count/3)
  for(const a of Object.values(mesh.geometry.attributes))assert(a.array.every(Number.isFinite))
  for(const t of [0,5,50]){
   dispose.move(t);group.updateMatrixWorld()
   group.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
  }
  let released=false
  mesh.geometry.addEventListener('dispose',()=>released=true)
  dispose()
  assert(released)
 }
}
assert.equal(new Set(Array.from({length:19},(_,i)=>treeInk(i))).size,19)
console.log(counts.length,'décors saisonniers de',Math.min(...counts),'à',Math.max(...counts),'triangles et 19 états du Grand Arbre OK')
