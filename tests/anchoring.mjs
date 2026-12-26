import assert from 'node:assert/strict'
import {anchoring,footholds,shoreSites} from '../src/campaign/anchoring.js'
import {grove} from '../src/campaign/memory-tree.js'

const night={value:0},detail={value:null}
for(let id=1;id<=12;id++){
 const origin=grove(id),kind=id<4?0:id<8?1:2
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3
  const x=Math.sqrt(12)*Math.cos(a),z=Math.sqrt(12)*Math.sin(a)
  const pose=anchoring({x,z,f:i},{origin,kind},night,detail)
  const {geometry,material}=pose.mesh
  for(const attr of Object.values(geometry.attributes))assert(attr.array.every(Number.isFinite))
  const {position,timing}=geometry.attributes
  const dist=j=>Math.hypot(position.getX(j)-origin.x,position.getZ(j)-origin.z)
  const firstAbove=Array.from({length:position.count},(_,i)=>i).find(i=>position.getY(i)>-.035)
  assert(position.getY(0)<-.4&&dist(firstAbove)<Math.hypot(x-origin.x,z-origin.z))
  assert(dist(0)<dist(firstAbove)&&timing.getX(firstAbove)>0)
  assert.equal(material.uniforms.night,night)
  assert.equal(pose.mesh.children[0].material.uniforms.age,pose.age)
  pose.dispose()
 }
}
const origin=grove(1)
const coast=Array.from({length:9},(_,i)=>{
 const x=i*Math.sqrt(12),p={x,z:1.75,nx:0,nz:1,dx:0,dz:0}
 return {x,z:0,f:1,edges:[{x,z:2,samples:Array(18).fill(p)}]}
})
const sites=r=>shoreSites(coast,origin,r)
assert.deepEqual(shoreSites(coast.slice(0,2),origin,.06),[])
const start=sites(.1),end=sites(1)
assert.equal(start.length,1)
assert.deepEqual(start,end.slice(0,1))
assert(end.length>1&&end.length<=5)
for(const [i,s] of end.entries())for(const other of end.slice(i+1))assert(Math.hypot(s.x-other.x,s.z-other.z)>=4.4)
for(const prop of ['port','beacon','marketDock']){
 coast[0][prop]=coast[0].edges[0].samples[0]
 assert(!sites(1).some(s=>s.key===start[0].key))
 delete coast[0][prop]
}
coast[0].f=4
assert(!sites(1).some(s=>s.key===start[0].key))
const anchors=footholds([...end.slice(1),{...start[0],x:-7,key:55}],end,1,night,detail)
const {geometry,material,children}=anchors.mesh
const {timing}=geometry.attributes
assert.deepEqual(new Set(Array.from({length:timing.count},(_,i)=>timing.getY(i))),new Set([-1,0,1]))
assert(geometry.index.count<32000)
let freed=0
for(const o of [geometry,material,children[0].material])o.addEventListener('dispose',()=>freed++)
anchors.dispose()
assert.equal(freed,3)
console.log('Douze arbres, six directions, accroches espacées, ports, retrait du bois et nettoyage OK')
