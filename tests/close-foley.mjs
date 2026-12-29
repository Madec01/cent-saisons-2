import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {hearing,closeFoley} from '../src/campaign/close-foley.js'

const view={width:3,cx:0,cz:0,yaw:0,volume:.23}
assert.equal(hearing(0,0,view).gain,1)
assert.ok(hearing(1,0,view).pan>0)
assert.ok(hearing(1,0,{...view,yaw:Math.PI}).pan<0)
assert.equal(hearing(0,0,{...view,width:8}).gain,0)
const clips=JSON.parse(readFileSync(new URL('../assets/audio/sfx/credits.json',import.meta.url)))
const played=[]
const node=()=>({connect(){},disconnect(){},gain:{},pan:{},start(...a){played.push(a)},stop(){this.onended()}})
const ctx={currentTime:0,createGain:node,createBufferSource:node,createStereoPanner:node}
const foley=closeFoley(ctx,node(),clips,clips)
assert.equal(foley.play('walk',0,0,{...view,volume:0}),false)
for(const gesture of ['walk','porch','line','moor','basket','axle','load']){
 ctx.currentTime+=16
 assert.equal(foley.play(gesture,4,0,view),false)
 assert.ok(foley.play(gesture,0,0,view),gesture)
 assert.equal(foley.play('walk',0,0,view),false)
 foley.stop()
}
assert.equal(played.length,7)
console.log('Sept gestes proches, orientation, distance et silence OK')
