import {strict as assert} from 'node:assert'
import {regionalEar} from '../src/campaign/regional-ear.js'

function hear(t,initial={},changes={}){
 t.x=t.z=0
 const mix={...initial}
 const rustle=regionalEar(mix,[t],{cx:0,cz:0,width:4,night:0,rain:0,season:1,time:5.7,
  breeze:.8,centre:t,volume:.23,ringing:false,...changes})
 assert.ok(Object.values(mix).filter(v=>v>=.006).length<=2)
 return {...mix,rustle}
}
assert.ok(hear({f:1}).birds>.03)
assert.ok(hear({f:2,port:{},opal:true}).harbour>.04)
assert.equal(hear({f:4,opal:true}).harbour,undefined)
assert.ok(hear({f:0,gorge:14},{stream:.1}).stream>.11)
assert.ok(hear({f:1,wind:10}).carillon>.02)
assert.equal(hear({f:1,wind:10}).rustle,'bamboo')
for(const state of [{volume:0},{season:3},{night:.7},{rain:.8},{ringing:true},{width:12}]){
 assert.equal(hear({f:1,wind:10},{},state).carillon,undefined)
}
assert.equal(hear({f:1,wind:10},{lake:.16,wind:.09}).carillon,undefined)
console.log('Quatre couleurs régionales, deux plans et exclusions OK')
