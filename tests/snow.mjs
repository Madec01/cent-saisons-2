import assert from 'node:assert/strict'
import {Group,Matrix4} from '../vendor/three.module.min.js'
import {snowTracks} from '../src/campaign/snow-tracks.js'

const parent=new Group(),island={},walker={}
const terrain={f:3,H:x=>.15+x*.01,water:()=>1}
const tracks=snowTracks(()=>terrain)
const step=(x,kind='boot',actor=walker)=>tracks.follow(actor,kind,x,terrain.H(x),0)
tracks.bind(parent,island,false)
step(0);step(.1)
assert.equal(parent.children.length,0)
tracks.bind(parent,island,true)
const [batch]=parent.children
step(0);step(.001);step(.01);step(.8)
assert.equal(batch.count,0)
step(.9);step(1)
assert.equal(batch.count,2)
const a=new Matrix4(),b=new Matrix4()
batch.getMatrixAt(0,a);batch.getMatrixAt(1,b)
assert(a.elements[14]*b.elements[14]<0)
assert(a.determinant()>0)
for(const [i,s] of ['rabbit','fox','chicken','sheep'].entries()){
 const actor={}
 step(0,s,actor);step(.18,s,actor)
 assert.equal(batch.geometry.attributes.stamp.getY(i+2),i+1)
}
terrain.f=4
step(1.11)
terrain.f=3;terrain.water=()=>-.2
step(1.22)
terrain.water=()=>1
tracks.follow(walker,'boot',1.33,.5,0)
assert.equal(batch.count,6)
tracks.view(42,1);assert(!batch.visible)
tracks.view(340,1);assert(batch.visible)
tracks.tick(5,0);assert.equal(batch.count,6)
tracks.tick(4,1);assert.equal(batch.count,0)
for(let i=0;i<500;i++)step(1.44+i*.1)
assert.equal(batch.count,384)
tracks.bind(parent,island,true)
assert.equal(batch.count,384)
tracks.bind(parent,{},true)
assert.equal(batch.count,0)
tracks.bind(parent,{},false)
assert.equal(parent.children.length,0)
console.log('Neige · pas, pattes, sabots, rive, portée, durée et changement d’île vérifiés')
