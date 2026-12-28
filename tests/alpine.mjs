import assert from 'node:assert/strict'
import {footing,mountainGrove} from '../src/campaign/alpine.js'

const face=[-2,.25,-2, 2,.25,-2, 0,.25,2]
assert.equal(footing(face,[0],0,0).y,.25)
assert.equal(footing(face,[0],2,2),undefined)
const ramp=[0,0,0, 0,1,1, 1,0,0]
assert.deepEqual(footing(ramp,[0],.25,.25),{y:.25,slope:1})
const model=(x,y,z,offset=0)=>({boundingBox:{min:{x:offset-x,y:0,z:-z},max:{x:offset+x,y,z}}})
const lib={Bois35PinMaritimeOpale:model(.36,.68,.23,.25),Bloc39Opale1:model(.11,.56,.11)}
function scene({peak=1.3,block,scale=2.2,slope=false,stay=false,source=false}={}){
 const t={x:0,z:0,H:()=>.25,bank:{faces:[0]},geo:{peak},near37:[],trunks:[[0,0]],buds:[{x:0,z:0}],refuge:{trees:1}}
 if(source)t.near37.push({source:t,springPoint:{x:1,z:0}})
 const result=[]
 const g=mountainGrove(t,lib,(...a)=>result.push(a))
 g.place('Bois35PinMaritimeOpale',0,.19,0,scale,0,.68)
 if(block!=null)g.place('Bloc39Opale1',block,.2,0,1,.2)
 g.finish(slope?ramp:face,()=>stay)
 return {t,tree:result.find(([id])=>id==='Bois35PinMaritimeOpale')}
}
const pine=scene().tree
assert.ok(pine[2]>.22&&pine[2]<.25)
assert.equal(pine[6],.68)
assert.ok(pine[4]*.68<1.3*.4)
assert.ok(scene({peak:2.4}).tree[4]>pine[4])
assert.ok(scene({scale:1}).tree[4]<pine[4])
assert.equal(scene({source:true,stay:true}).tree,undefined)
assert.equal(scene({slope:true,stay:true}).tree,undefined)
assert.notEqual(scene({block:.35}).tree[5],0)
const moved=scene({block:0})
assert.deepEqual(moved.tree,scene({block:0}).tree)
assert.deepEqual(moved.t.trunks,[[moved.tree[1],moved.tree[3]]])
assert.ok(Math.hypot(...moved.t.trunks[0])>.2)
const bare=scene({block:0,stay:true})
assert.equal(bare.tree,undefined)
assert.deepEqual(bare.t.trunks,[])
assert.deepEqual(bare.t.buds,[])
assert.equal(bare.t.refuge.trees,0)
console.log('Ancrage, croissance, granit tardif, orientation, cascade et repli sur le versant OK')
