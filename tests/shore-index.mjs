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

// Déplacer une terre entre deux lots ne doit pas déplacer ses surfaces d’eau.
import {storeSector,reuseSector} from '../src/campaign/ground-cache.js'
const entry={sectors:[]},bank={faces:[0,9,18],waterUV:[0,4,5,12,-1,.7]}
const nodes=Array.from({length:27},(_,i)=>i)
storeSector(entry,nodes,nodes,bank,[0,1,2,3],9,1,3,2,[])
const next={faces:[],waterUV:[]},positions=nodes.slice(0,18),colors=positions.slice(),cuts=[]
reuseSector(entry.sectors[0],positions,colors,next,cuts)
assert.deepEqual(next,{faces:[18,27],waterUV:[18,-1,.7]})
assert.deepEqual(cuts,[2,3])
assert.deepEqual(positions,nodes.slice(0,18).concat(nodes.slice(9)))
assert.deepEqual(colors,positions)

// Une couture empruntée n'est valable que si le même sommet existe encore.
const shared=new Map([['A',[1,.3,2]]])
const plot=()=>cache.get(t,[],[],0,false,false,true,null,shared)
const base=plot()
base.seams.push(['A',1,.3,2,true])
cache.finish(base)
assert.equal(plot(),base)
shared.clear()
assert.notEqual(plot(),base)
const ordinary=plot()
t.oldBed={}
assert.equal(plot(),null)
delete t.oldBed
assert.notEqual(plot(),ordinary)
const field=plot()
t.furrow={signature:[1,2,3,4]}
assert.notEqual(plot(),field)
