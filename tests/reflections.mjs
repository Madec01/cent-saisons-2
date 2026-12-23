import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {waterPreview} from '../src/campaign/token.js'

const scene=new T.Scene()
const previews=waterPreview(scene,{},null,null)
const root=scene.children[0]
const {visions496,visionCount496}=previews.uniforms
const step=(time,visible=true,still=false)=>{
 previews.tick(time,visible,still)
 return visionCount496.value
}
const select=(x,t)=>previews.select({x,z:1},'hill',[{angle:0,pts:1},{angle:Math.PI,pts:-1}],t)
const leave=(t,placing=false)=>previews.release(t,placing)
const level=()=>visions496.value[0].z
select(2,0)
assert.equal(step(.25),1)
assert.ok(level()>.3&&level()<.9)
const [first]=root.children
assert.equal(first.children.length,1)
assert.equal(first.material.transparent,true)
assert.ok(!first.geometry.attributes.carved)
assert.equal(first.children[0].geometry.attributes.position.count,240)
select(2,.31)
assert.equal(step(.65),1)
assert.equal(level(),1)
assert.equal(root.children[0],first)
assert.equal(step(.7,false),0)
assert.equal(step(.8),1)
select(5,1)
assert.equal(step(1.2),2)
assert.equal(visions496.value[0].x,5)
assert.ok(visions496.value[1].z<1)
assert.equal(step(1.48),1)
assert.equal(first.parent,null)
leave(1.6,true)
assert.equal(step(2.07),1)
assert.equal(step(2.38),0)
assert.equal(root.children.length,0)
for(let i=0;i<15;i++)select(i,3+i*.012)
assert.equal(step(3.2),3)
assert.equal(step(3.21,true,true),1)
assert.equal(level(),1)
leave(3.29)
assert.equal(step(3.29,true,true),0)
select(7,4)
step(4.09)
const early=level()
leave(4.09)
step(4.17)
assert.ok(level()<early)
previews.reset()
assert.equal(root.children.length,0)
assert.equal(step(4.18),0)
console.log('Reflets, changement de case, annulation, confirmation, pause et nettoyage OK')

// Les berges se fondent dans les hauts-fonds. Les accessoires restent opaques.
const reed=new T.BoxGeometry(.2,.3,.2)
reed.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(reed.attributes.position.count*3).fill(1),3))
const lib=Object.fromEntries(['Massette37','Roseaux','Roc-01','Roc-02'].map(name=>[name,reed]))
const lakeScene=new T.Scene()
const lakes=waterPreview(lakeScene,lib,null,null)
for(const family of ['water','marsh']){
 lakes.select({x:0,z:0},family,[],0)
 lakes.tick(.8,true,false)
 const {position,shoreFade,normal}=lakeScene.children[0].children[0].geometry.attributes
 assert.equal(shoreFade.count,position.count)
 const rim=new Set()
 for(let i=0;i<position.count;i++){
  if(shoreFade.getX(i)===0)continue
  assert.equal(shoreFade.getX(i),1)
  assert.ok(normal.getY(i)>.99)
  rim.add([position.getX(i),position.getZ(i)].join())
 }
 assert.ok(rim.size>=32,'Le contour du plan d’eau doit rester arrondi')
 assert.equal(shoreFade.getX(position.count-1),0)
 lakes.reset()
}
console.log('Rives courbes, dégradé et accessoires des aperçus Eau et Marais OK')
