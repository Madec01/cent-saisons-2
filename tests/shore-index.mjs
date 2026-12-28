import assert from 'node:assert/strict'
import {groundCache,indexShore,localShore} from '../src/campaign/ground-cache.js'
const t={x:-3.464,z:3,q:0,r:1,f:1,shore:[]}
for(let i=0;i<108;i++){
 const a=i*Math.PI/54
 t.shore.push({x:t.x+2*Math.cos(a),z:t.z+2*Math.sin(a),dx:.45*Math.cos(23*a),dz:.41*Math.sin(13*a)})
}
t.coastBins=indexShore(t)
let full=0,local=0
for(let i=-48;i<=48;i++)for(let j=-48;j<=48;j++){
 const x=t.x+i/20,z=t.z+j/20
 const close=p=>(x-p.x-p.dx)**2+(z-p.z-p.dz)**2<.64||(x-p.x)**2+(z-p.z)**2<=.73
 const subset=localShore(t,x,z)
 assert.deepEqual(subset.filter(close),t.shore.filter(close))
 full+=t.shore.length;local+=subset.length
}
assert(local<full/3)
assert.equal(localShore(t,10,-10),t.shore)
const cache=groundCache()
const get=()=>cache.get(t,[],[],0,false,false,true)
const a=get()
assert.equal(get(),a)
t.portal37={dx:.1,dz:1}
const b=get()
assert.notEqual(b,a)
cache.retain(new Map([['0,1',t]]))
assert.equal(get(),b)
cache.retain(new Map())
assert.notEqual(get(),b)
console.log('Rivage artificiel de 108 points, 9409 requêtes. Candidats avant et après',full,local)

import {faceNormals} from '../src/campaign/ground-cache.js'
import {BufferGeometry,BufferAttribute} from '../vendor/three.module.min.js'
const p=Float32Array.from({length:90000},(_,i)=>i<18?0:Math.sin(i*.001)*Math.cos(i*.003)*120)
const g=new BufferGeometry()
g.setAttribute('position',new BufferAttribute(p,3))
g.computeVertexNormals()
assert.deepEqual(faceNormals(p),g.attributes.normal.array)
