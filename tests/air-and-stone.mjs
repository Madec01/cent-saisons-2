import {strict as assert} from 'node:assert'
import {acoustics,acousticSpace} from '../src/campaign/air-and-stone.js'

const view={x:0,z:0,width:4,season:1,rain:1}
const rock={f:0,x:0,z:0}
const river={f:4,x:3.46,z:0,ravine:true}
const crossing=(x,changes={})=>acoustics([rock,river],{...view,x,...changes})
assert.ok(crossing(0).tone<crossing(3.46).tone)
assert.ok(crossing(0).bounce<crossing(3.46).bounce)
assert.ok(crossing(3.46,{season:3}).cutoff<crossing(0).cutoff)
assert.ok(crossing(3.46,{snow:.8}).bounce<crossing(3.46).bounce)
assert.equal(crossing(2,{width:12}).bounce,0)
assert.equal(crossing(2,{rain:0}).presence,0)
assert.ok(Math.abs(crossing(1.731).tone-crossing(1.729).tone)<30)
const param=()=>({setTargetAtTime(v){assert.ok(Number.isFinite(v))}})
const node=()=>({connect(){},Q:param(),frequency:param(),gain:param(),delayTime:param()})
let delays=0
const ctx={createBiquadFilter:node,createDelay(){delays++;return node()},createGain:node}
const bus=acousticSpace(ctx,node())
bus.update(crossing(0,{width:12}))
assert.equal(delays,0)
for(let i=0;i<60;i++)bus.update(crossing(3*i/60))
assert.equal(delays,1)
console.log('Pluie, croisement des surfaces, amortissement hivernal et réflexion du défilé OK')
