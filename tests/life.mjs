import assert from 'node:assert/strict'
import {passages} from '../src/campaign/omens.js'
import {prosperity,tradePath} from '../src/village/neighbours.js'
import {bankWalk} from '../src/village/banks.js'
import {memoryTree,grove} from '../src/campaign/memory-tree.js'
import {FreeBoard} from '../src/campaign/free-island.js'

const sky=passages(()=>.3)
const clear={cloud:0,rain:0,snow:0,haze:0,storm:0}
const precip={...clear,cloud:.8,rain:1}
const tick=(time,s=1,n=0,w=clear,blocked=false,reduced=false)=>sky.tick(time,s,n,w,blocked,reduced)
assert.equal(tick(2,0,0,precip),undefined)
assert.equal(tick(6,0).name,'rainbow')
assert.equal(tick(8,0).opacity,1)
assert.equal(tick(8,0,1).opacity,0)
assert.equal(tick(23,0),undefined)
for(const [season,night,type] of [[0,0,'migration'],[2,0,'migration'],[1,0,'calf'],[3,1,'aurora'],[0,1,'meteor']]){
 sky.reset(0)
 assert.equal(tick(1,season,night),undefined)
 assert.equal(tick(21,season,night,clear,false,true),undefined)
 assert.equal(tick(22,season,night).name,type)
 assert.equal(tick(23,season,night,precip).opacity,0)
 assert.equal(tick(23,season,night,clear,true),undefined)
 assert.equal(tick(24,season,night),undefined)
}
const g={x:0,z:0,H:x=>Math.min(.11,x-1),trunks:[]}
const m={...g,x:3.46}
const shore=bankWalk(g,m,x=>x<1.73?g:m)
assert.ok(shore.edge.y<.003&&shore.points.every(v=>v.y>.03))
assert.equal(bankWalk(g,m,()=>undefined),undefined)
assert.equal(bankWalk(g,m,()=>({...g,H:()=>.1})),undefined)
const a={x:1,z:0,links:[]},b={x:1.6,z:0,links:[]},c={x:2,z:0,links:[]}
const town=(x,point)=>({near37:[],center38:{x,z:0},sites311:{plaza:.3},lanes38:new Map([[{},[point]]])})
const towns=[town(0,a),town(3,c)]
assert.equal(prosperity(towns[0],.1,0),0)
assert.equal(prosperity(towns[0],.93,3),3)
assert.equal(tradePath(towns),undefined)
a.links=[b];b.links=[a,c];c.links=[b]
assert.deepEqual(tradePath(towns).points.map(v=>v.x).sort(),[1,1.6,2])
b.porch=true
assert.equal(tradePath(towns),undefined)

const board=new FreeBoard(12)
const game={def:{id:4},board,placements:7,queue:{remaining:5},cycle:{events:[{type:'irrigation'}]}}
for(const q of [-1,0,2,3])board.place(q,0,{family:'hamlet'})
const build=()=>memoryTree({campaign:{id:4,game,story:{name:'Port'}},tiles:[{x:0,z:0,grove:grove(4),H:()=>.1,opal:true}],clock:0,night:{value:.4},season:2})
const restored=build()
restored.move(4,2)
assert.ok(restored.root.getObjectByName('Perles de sève').count>0)
assert.match(restored.line,/harmonie/)
board.place(1,0,{family:'hamlet'})
const merged=build()
merged.move(5,2)
assert.equal(merged.ratio,restored.ratio)
assert.equal(merged.root.getObjectByName('Perles de sève'),undefined)
console.log('Scènes météo, mouvements réduits, berges, livraisons, façades et perles de sève OK')
