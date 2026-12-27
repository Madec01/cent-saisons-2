import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {isGorge,mesas,gorgeGrade,gorgeHabitat,gorgeNames,gorgeSurface} from '../src/campaign/gorge-land.js'
import {registerGorge,gorgeBuilding,saffron} from '../src/campaign/gorge-models.js'
import {makeToken} from '../src/campaign/token.js'
import {groundCache} from '../src/campaign/ground-cache.js'

const lib={},widths={},shutters={},flues={}
function model(id,build){
 const vertices=[],colors=[]
 function put(g,h,x,y,z,rx=0,ry=0,rz=0){
  const c=new T.Color('#'+h)
  if(g.index)g=g.toNonIndexed()
  g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  vertices.push(...g.attributes.position.array)
  for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b)
 }
 build((h,x,y,z,w,l,d,r,a)=>put(new T.BoxGeometry(w,l,d),h,x,y,z,0,a,r),
  (h,y,w,b,l,n,x=0,z=0)=>put(new T.CylinderGeometry(w,b,l,n),h,x,y,z),null,put)
 assert(vertices.length>0&&vertices.every(Number.isFinite)&&colors.every(Number.isFinite),id)
 assert.equal(vertices.length,colors.length)
 const g=lib[id]=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
}
registerGorge({model,T,widths,shutters,flues})
for(const id of Object.keys(widths)){
 assert(lib[id]&&shutters[id]&&flues[id]&&widths[id]>.25)
 assert(lib[id+'#far'].attributes.position.count<lib[id].attributes.position.count)
}
for(const id of ['Tour','Phare','Moulin','Eglise','Port','Lavoir','Etal','Hydro','Ferme','Puits','Bergerie37','Ruines'])
 assert(lib[gorgeBuilding(id)],id)
assert.equal(gorgeBuilding('PhareGorge'),'PhareGorge')
for(const family of ['rock','forest','field','hamlet','meadow','orchard','pasture']){
 const token=makeToken('gorge:'+family,lib)
 assert(token.geometry.attributes.position.array.every(Number.isFinite))
}
for(const far of [false,true]){
 const counts=[]
 for(let s=0;s<4;s++){
  const heads=[]
  saffron(s,far,(...p)=>heads.push(p))
  counts.push(heads.length)
  assert(heads.some(a=>a[6]==='975acb')===(s===2))
 }
 assert.equal(new Set(counts).size,1)
}
const D=Math.sqrt(12),margin=(x,z)=>D/2-Math.max(Math.abs(x),.5*Math.abs(x)+.8660254*Math.abs(z))
const flat=()=>0
const mount=[0,D].map(x=>({x,z:0,geo:{root:{x,z:0},peak:1.9,spurs:[{dx:1,dz:0,l2:1}]}}))
const links=[{p:mount[0].geo.root,dx:1,dz:0,len:D,bend:0,saddle:1.3}]
const H=(x,z)=>mesas(mount,links,x,z,.12,flat)
assert(H(0,0)>1.85&&H(D,0)>1.85)
assert(H(D/2,.61)>H(D/2,0))
for(const f of [2,3]){
 const t={x:0,z:0,f}
 assert.equal(gorgeGrade(t,D/2,0,.12,margin,flat),.12)
 const start=gorgeGrade(t,0,.61,.12,margin,flat)
 assert(gorgeGrade(t,1.05,-.96,.12,margin,flat)>start)
}
assert.equal(gorgeSurface(0,.35,0,.117,.4,3,'ffffff',flat),'dee9e8')
assert.equal(isGorge(12),false)
assert.equal(isGorge(19),false)
for(let id=13;id<=18;id++)for(let season=0;season<4;season++){
 assert(isGorge(id))
 for(let f=0;f<gorgeNames.length;f++){
  const t={...mount[0],gorge:id,f,H}
  gorgeHabitat(t,{hash:()=>.47,sample:i=>[Math.cos(i),Math.sin(i)],margin,onPath:()=>false,place:key=>assert(lib[key]),closeup:()=>{},season,noise:()=>.17,cover:()=>1})
  assert.match(gorgeSurface(0,1.8,0,.12,.43,season,'ffffff',flat),/^[a-f0-9]{6}$/)
 }
}
const cache=groundCache()
const load=gorge=>cache.get({gorge,q:0,r:0,f:0,shore:[]},[],[],1,false,false,true)
const a=load(13)
cache.finish(a)
assert.equal(load(13),a)
assert.notEqual(load(14),a)
console.log('Gorges · 6 îles, 4 saisons, '+Object.keys(lib).length+' géométries, aperçus et cache vérifiés')
