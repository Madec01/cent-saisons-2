import assert from 'node:assert/strict'
import {activity,watch,harbourPeriod} from '../src/campaign/daily.js'
for(let s=0;s<4;s++){
 for(let hour=0;hour<24;hour+=.25)for(let rank=0;rank<=6;rank++){
  for(const n of Object.values(activity(hour,6,19,0,.3,s,rank)))assert(n>=0&&n<=1)
 }
 assert.equal(activity(12,6,19,1,1,s).port,0)
 assert.equal(activity(23,6,19,0,0,s).market,0)
}
for(const r of ['north','wind','opal','gorges']){
 const period=harbourPeriod(r,false)
 assert(watch(period-.8,period).load>.96)
 assert.equal(watch(period,period).load,0)
}

import {greeting,glance} from '../src/campaign/daily.js'
for(const chat of [false,true]){
 const end=chat?2.36:1.52
 for(const reply of [false,true]){
  assert.equal(greeting(0,reply,chat).arm,0)
  assert(greeting(end,reply,chat).arm<1e-10)
 }
 assert(greeting(.5,false,chat).arm>greeting(.5,true,chat).arm)
 assert(greeting(chat?1.54:1,true,chat).arm>greeting(chat?1.54:1,false,chat).arm)
}
const pass={name:'migration',age:1,opacity:.8}
assert.equal(glance(pass,0),.8)
assert.equal(glance(pass,1),0)
assert.equal(glance({...pass,age:10},1),0)
assert.equal(glance({...pass,name:'calf'},0),0)

import {Group} from '../vendor/three.module.min.js'
import {fieldScene} from '../src/campaign/nature-scene.js'
import {species} from '../src/campaign/nature-data.js'
import {migration} from '../src/campaign/omens.js'
const world=new Group(),mother=new Group()
world.add(mother)
const field=fieldScene(world)
const t={q:1,r:0,x:0,z:0,H:()=>0,water:()=>-1,family:'water'}
const duck=species.find(v=>v.id==='duck')
const pair=[{s:'duck',body:mother}]
field.compose([{sp:duck,tile:t,ready:true,stage:3}],[t],pair,0)
const young=field.find('duck').companions
assert.equal(young.length,2)
for(let i=0;i<60;i++){
 mother.position.set(Math.sin(i*.04),0,Math.cos(i*.04))
 field.update(i/8,true)
}
for(const k of young){
 assert(k.visible)
 assert(Math.abs(Math.hypot(k.position.x,k.position.z)-1)<1e-6,'chaque caneton suit la courbe de sa mère')
}
field.update(8,false)
assert(!young[1].visible)
mother.visible=false;field.update(9,true)
assert(!young.some(k=>k.visible))
field.clear()
const routes=new Set()
for(const region of ['north','opal','wind','gorge']){
 const motion=[],batches=[],coords=[]
 let event={name:'migration',u:.5,opacity:1},lean=false
 migration({tiles:[{x:1,z:2,[region]:true,geo:{peak:3.6}}],motion,lib:{},season:0,lean:()=>lean,
  batch(){const b={instanceMatrix:{}};batches.push(b);return b},
  stamp(b,i,x,y,z){if(b===batches[0])coords.push([x,y,z])},event:()=>event})
 motion[0](8)
 assert.equal(coords.length,9)
 assert(coords.every(([x,y,z])=>Number.isFinite(x+z)&&y>3.6))
 routes.add(coords[1][2])
 lean=true;motion[0](9)
 assert.equal(batches[0].count,5)
 event=null;motion[0](20)
 assert(!batches[0].visible)
}
assert.equal(routes.size,4)
console.log('Saluts, regards, canetons en courbe et migrations sur quatre archipels OK')
