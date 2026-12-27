import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {floatingVillage,villageFrame} from '../src/campaign/floating-village.js'
import {buds} from '../src/campaign/ancient-oak.js'

// Le vrai prologue, avec une cible de rendu sans GPU.
const boat=new T.Group()
boat.userData.wave=()=>{}
let tree,wood,u
const render=scene=>{
 if(tree)return
 tree=scene.children.find(o=>o.geometry?.attributes.fibre)
 wood=tree.material
 const shader={uniforms:{},vertexShader:'',fragmentShader:''}
 wood.onBeforeCompile(shader)
 u=shader.uniforms
}
const village=floatingVillage({domElement:{clientHeight:740,clientWidth:360,height:740},render},boat)
village.draw(15,false)
assert(!tree.visible)
village.draw(20,false)
assert(tree.visible&&wood.transparent&&wood.forceSinglePass)
village.draw(24,false)
assert(tree.visible&&!wood.transparent)
const {index,attributes}=tree.geometry
assert(index.count/3<35000&&index.count/3>20000)
assert(buds.length===9&&buds.every(point=>point[1]>2.5))
for(const attr of Object.values(attributes)){
 assert.equal(attr.count,attributes.position.count)
 assert(attr.array.every(Number.isFinite))
}
for(let i=0;i<index.count;i+=3){
 const f=attributes.fibre
 const uv=[0,1,2].map(j=>f.getX(index.array[i+j]))
 assert(Math.max(...uv)-Math.min(...uv)<.75)
}
const beat=(t,reduced=false)=>{
 village.draw(t,reduced)
 return u.pulse.value
}
for(const t of [28.48,29.26,30.06]){
 assert(beat(t)>.9)
 assert(beat(t,true)<.4)
 assert(beat(t-.19)<.1)
}
assert(beat(31.3)>.4&&beat(35)<.1)
village.draw(30.2,false)
assert(u.advance.value>0&&u.advance.value<.5)
village.draw(30.96,false)
assert(u.advance.value>1&&u.ember.value>.4)
assert(villageFrame(30.6,.48,false).roots===0)
assert(villageFrame(31.9,.48,false).roots>0)
assert(villageFrame(35,.48,false).energy===0)
let freed=false
tree.geometry.addEventListener('dispose',()=>{freed=true})
village.dispose()
assert(freed&&!boat.parent)
console.log('Grand Arbre, coutures du bois, approche, trois battements, racines et libération OK')
