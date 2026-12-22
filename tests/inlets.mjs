import {strict as assert} from 'node:assert'
import {Board} from '../src/game/board.js'
import {classifyWater} from '../src/game/water.js'
import {inlets} from '../src/campaign/inlets.js'
import {DIRS,key} from '../src/game/hex.js'

const mask=[]
for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++)if(Math.abs(q+r)<=3)mask.push(key(q,r))
const make=(cells,rocks=[])=>{
 const b=new Board(mask)
 for(const [q,r] of cells)b.place(q,r,{family:'water',variant:1})
 for(const [q,r] of rocks)b.place(q,r,{family:'rock',variant:1})
 return b
}
const read=b=>inlets(b,classifyWater(b))
for(const [u,v] of DIRS){
 const end=key(u*3,v*3)
 const cove=read(make([[3*u,3*v]]))
 assert.equal(cove.get(end).name,'Crique')
 assert.ok(cove.get(end).sides.some(i=>DIRS[i][0]===u&&DIRS[i][1]===v))
}
const lake=make([[0,0],[1,0],[2,0]])
assert.equal(read(lake).size,0)
lake.place(3,0,{family:'water'})
const before=JSON.stringify(classifyWater(lake).bodies)
const arm=read(lake)
assert.equal(arm.get('0,0').name,'Bras de mer')
assert.equal(arm.get('0,0').steps,3)
assert.equal(arm.get('1,0').sides.length,0)
assert.equal(JSON.stringify(classifyWater(lake).bodies),before)
assert.equal(read(make([[3,0],[2,0],[2,1]])).get('3,0').name,'Baie')
assert.equal(read(make([[-3,0],[-2,0],[-1,0],[0,0],[1,0],[2,0],[3,0]])).get('0,0').name,'Chenal')
assert.equal(read(make([[1,0],[2,0],[3,0]],[[1,1],[1,-1]])).get('1,0').name,'Fjord')
assert.equal(read(make([[1,0],[2,0],[3,0]],[[0,0]])).size,0)
console.log('Six orientations, lac ouvert, bras, baie, chenal, fjord et rivière OK')
