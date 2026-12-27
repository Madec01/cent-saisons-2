import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {animalArt,traceArt} from '../src/campaign/nature-art.js'
import {species} from '../src/campaign/nature-data.js'

const activities=['idle','fly','swim','walk','graze','dive','jump']
let detail=0,far=0
function valid(mesh){
 const {position,color}=mesh.geometry.attributes
 assert.equal(position.count,color.count)
 assert(position.count>0&&position.array.every(Number.isFinite)&&color.array.every(Number.isFinite),mesh.name)
}
for(const sp of species){
 const a=animalArt(sp),b=animalArt(sp),child=animalArt(sp,true),trace=traceArt(sp)
 const m=a.root.children[0]
 assert.equal(a.root.children.length,1)
 assert(m.isSkinnedMesh)
 valid(m)
 const low=m.geometry
 assert.equal(low,b.root.children[0].geometry)
 assert.notEqual(m.skeleton,b.root.children[0].skeleton)
 assert(child.root.children[0].scale.x<m.scale.x)
 const length=low.boundingBox.getSize(new T.Vector3()).x*m.scale.x
 assert(length>=.16&&length<=1.61,sp.id)
 const count=m.skeleton.bones.length
 assert(m.geometry.attributes.skinIndex.array.every(i=>i<count))
 const highCount=[]
 for(const near of [true,false]){
  for(const [i,mode] of activities.entries()){
   a.move(i*1.35+.15,mode,.37,near)
   child.move(i,mode,.86,near)
   for(const root of [a.root,child.root]){
    root.updateMatrixWorld(true)
    const mesh=root.children[0]
    mesh.skeleton.update()
    assert(mesh.skeleton.boneMatrices.every(Number.isFinite),sp.id+' '+mode)
    const box=new T.Box3().setFromObject(root,true)
    assert(box.getSize(new T.Vector3()).length()<length*4,sp.id+' '+mode)
   }
  }
  valid(m)
  highCount.push(m.geometry.attributes.position.count/3)
  assert.equal(near,m.geometry!==low)
 }
 assert(highCount[0]>highCount[1])
 detail+=highCount[0]
 far+=highCount[1]
 assert.equal(trace.root.children.length,1)
 trace.move(7,'idle',.37,true)
 const token=trace.root.children[0]
 valid(token)
 assert(token.geometry.boundingBox.getSize(new T.Vector3()).length()>.15)
 for(const object of [a,b,child,trace])object.dispose()
}
console.log('Faune · '+species.length+' espèces animées et leurs petits, '+activities.length+' activités, '+Math.round(detail/species.length)+' triangles de près, '+Math.round(far/species.length)+' de loin en moyenne')
