import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {windModels} from '../src/campaign/wind-models.js'
import {windBuilding,registerWind,rice,riceHeight,karst} from '../src/campaign/wind-land.js'
import {windLife} from '../src/campaign/wind-life.js'
import {makeToken} from '../src/campaign/token.js'
const lib={}
for(const [name,parts] of Object.entries(windModels)){
 const p=parts.flatMap(([hex,v])=>{
  assert.match(hex,/^[a-f0-9]{6}$/)
  assert.equal(v.length%9,0)
  assert(v.every(Number.isFinite))
  return v
 })
 const g=lib[name]=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
}
const widths={},shutters={}
const model=(key,build)=>{
 const g=lib[key]=new T.BufferGeometry(),p=[]
 const add=(shape,color,x,y,z)=>{
  if(shape.index)shape=shape.toNonIndexed()
  shape.translate(x,y,z)
  p.push(...shape.attributes.position.array)
 }
 build((h,x,y,z,w,l,d)=>add(new T.BoxGeometry(w,l,d),h,x,y,z),
  (h,y,r,b,l,n,x=0,z=0)=>add(new T.CylinderGeometry(r,b,l,n),h,x,y,z),null,add)
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
}
registerWind({model,T,widths,shutters,shape:(add,col,x,y,z,w,h,d)=>add(new T.IcosahedronGeometry().scale(w,h,d),col,x,y,z)})
for(const h of Object.keys(widths))assert(lib[h]&&widths[h]>.24&&shutters[h])
for(const type of ['Phare','Port','Eglise','Lavoir','Tour','Hydro','Moulin','Etal'])assert(lib[windBuilding(type)])
for(const [name,g] of Object.entries(lib)){
 const p=g.attributes.position
 assert(p.array.every(Number.isFinite)&&p.count>0,name)
 g.setAttribute('color',p.clone())
}
lib.Sakura=lib.Bois35Bambou
for(const f of ['rock','forest','hamlet','field','meadow','orchard','sand']){
 const token=makeToken('wind:'+f,lib)
 assert(token.geometry.attributes.position.array.every(Number.isFinite),f)
}
for(const angle of [0,.48,1.08,2.72]){
 const ca=Math.cos(angle),sa=Math.sin(angle)
 const H=(x,z)=>riceHeight(ca*x+sa*z,ca*z-sa*x,.114)
 const levels=new Set()
 let water=false
 rice({x:0,z:0,H},{water:()=>water=true,quad(...points){
  if(water){
   const y=points[0][1]
   levels.add(y)
   for(const [x,h,z] of points.slice(0,4)){
    assert.equal(h,y)
    assert(h>H(x,z),'La terre recouvre le bassin')
   }
   water=false
  }
 },ca,sa,obj:id=>assert(lib[id]),onPath:()=>false,season:0})
 assert.equal(levels.size,4)
}
const peaks=[0,3.464].map(x=>({x,z:0,f:0,geo:{root:{x,z:0},peak:2.33,spurs:[{dx:.88,dz:0,end:1.55},{dx:-.61,dz:.3,end:1.22}]}}))
for(const p of peaks){
 p.near37=peaks.filter(x=>x!==p)
 p.H=(x,z)=>karst(peaks,x,z,.097,()=>0)
 assert(p.H(p.x,0)>2)
}
const motion=[],views=[],scene=new T.Group()
function figure(parent=scene,x=0,y=0,z=0){
 const g=new T.Group()
 g.position.set(x,y,z)
 parent.add(g)
 return g
}
windLife({tiles:[...peaks,{f:2,x:0,z:3,H:()=>.1},{f:4,x:2,z:5,H:()=>.035,water:()=>0}],
 homes:[{x:0,y:.09,z:3,house:'MaisonVent1',angle:1,size:1}],lib,figure,part:figure,
 batch:()=>({instanceMatrix:{}}),stamp:(_,i,...pos)=>assert(pos.every(Number.isFinite)),
 motion,rise:()=>1,gust:()=>.83,feature:t=>views.push(t),closeup:t=>views.push(t),
 night:{value:0},weather:{cloud:.3,haze:.2,storm:0}})
for(const t of [0,5,16,22,29]){
 for(const step of motion)step(t)
 scene.updateMatrixWorld()
 scene.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
}
assert.deepEqual(views,['Le pont suspendu','Cerf-volant','Les grues blanches'])
console.log('Hautes-Voiles ·',Object.keys(windModels).length,'modèles Blender, quatre gradins, miniatures, déplacements et reliefs vérifiés.')
