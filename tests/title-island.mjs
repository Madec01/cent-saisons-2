import assert from 'node:assert/strict'
import {titleProgress,islandSeconds,transition} from '../src/campaign/opening.js'
import {prepare} from '../src/campaign/scenarios.js'
import {titleIsland} from '../src/campaign/title-island.js'
import {surfUniforms} from '../src/campaign/arrival.js'

assert.equal(surfUniforms.bow419.value.w,0,'L’horizon du voyage doit rester inactif au lancement')
const seasons=new Set()
for(let i=0;i<20;i++){
 const {demo,season}=titleIsland({memories:{}},()=>i/20)
 assert.equal(season,0)
 assert.equal(demo.id,1)
 assert.equal(demo.game.board.tiles.size,demo.game.board.cells)
 assert.equal(demo.game.board.get(0,0).family,'hamlet')
}
const finished=prepare({id:3,scene:'result'})
for(let i=0;i<4;i++)seasons.add(titleIsland(finished.data,()=>i/4).season)
assert.equal(seasons.size,4)
const memories={...finished.data.memories,1:prepare({id:1,scene:'result'}).data.memories[1]}
assert.equal(titleIsland({...finished.data,memories,lastRestored:1,port:3}).demo.id,1)
assert.equal(titleIsland({...finished.data,memories,lastRestored:undefined,port:3}).demo.id,3)
for(let id=1;id<=7;id++){
 const c=prepare({id,scene:'result'})
 const original=c.export()
 const data={...c.data,memories:{[id]:c.data.memories[id]}}
 const {demo}=titleIsland(data,()=>0)
 assert.equal(demo.id,id)
 assert(demo.memory)
 assert.deepEqual([...demo.game.board.tiles],[...c.game.board.tiles])
 demo.run.moves.length=0
 assert.equal(c.export(),original)
}
console.log('Accueil sur une île nouvelle ou restaurée, sept îles et quatre saisons OK')

assert.deepEqual(titleProgress(0),{growth:0,life:0,approach:0,stage:0})
assert.deepEqual([1,3,6,8].map(t=>titleProgress(t).stage),[0,1,2,3])
assert(titleProgress(5.6).growth<.6)
assert.equal(titleProgress(7).life,0)
assert(titleProgress(8).life>0 && titleProgress(8).life<1)
assert.equal(islandSeconds,10)
assert.deepEqual(titleProgress(islandSeconds),{growth:1,life:1,approach:0,stage:3})
assert.equal(titleProgress(islandSeconds+transition).approach,1)
console.log('Émergence, arrivée des habitants et rapprochement vers le menu OK')
