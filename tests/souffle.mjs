import assert from 'node:assert/strict'
import {pages} from '../src/campaign/journal.js'
import {courses} from '../src/campaign/lessons.js'
import {memoryTree,grove} from '../src/campaign/memory-tree.js'
import {Board} from '../src/game/board.js'
import {vitality} from '../src/campaign/vitality.js'
assert.match(pages[3].join(' '),/trois arbres.*Souffle de vie/)
const port=courses[3].lessons
assert.equal(port[0][0],0)
assert.deepEqual(port.filter(a=>a[3]==='vitalToggle').map(a=>a[0]),[0,6])
assert.ok(port.some(a=>a[2].includes('le doigt')))
const board=new Board([])
for(let q=0;q<5;q++)for(let r=0;r<4;r++)board.place(q,r,{family:q%2?'field':'hamlet'})
const game={board,placements:19,queue:{remaining:0},ended:true,breathAt:0}
assert.ok(vitality(game).percent>=90)
for(const reduced of [true,false]){
 const tree=memoryTree({campaign:{id:4,game,story:{name:'Portécume'}},tiles:[{opal:true,x:0,z:0,H:()=>.12,grove:grove(4)}],season:0,clock:0,night:{value:0},reduced})
 assert.match(tree.line,/fruit du Souvenir/)
 for(const age of [1,3.8,6]){
  tree.move(age,0,false,age)
  const fruit=tree.root.getObjectByName('Fruits du Souvenir')
  assert.ok(fruit.count>0&&fruit.instanceMatrix.array.every(Number.isFinite))
  if(age>3)assert.ok(Math.hypot(...fruit.instanceMatrix.array.slice(0,3))>.08)
 }
 assert.equal(!!tree.root.getObjectByName('Hirondelle'),!reduced)
 tree.dispose()
}
console.log('Souffle de vie, rameau, floraison et fruits OK')
