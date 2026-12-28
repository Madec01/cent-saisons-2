import assert from 'node:assert/strict'
import {FreeBoard} from '../src/campaign/free-island.js'
import {classifyWater} from '../src/game/water.js'
import {watershed} from '../src/campaign/watershed.js'
import {key,neighbors,DIRS} from '../src/game/hex.js'
import {dryCover} from '../src/campaign/landscape.js'

function scene(wet,rock=[],omit=[],reverse=false){
 const board=new FreeBoard(60),cells=new Map()
 for(const point of wet){
  for(const p of neighbors(...point))cells.set(key(...p),'meadow')
  cells.set(key(...point),'water')
 }
 for(const p of wet)cells.set(key(...p),'water')
 for(const p of rock)cells.set(key(...p),'rock')
 for(const p of omit)cells.delete(key(...p))
 for(const [id,family] of reverse?[...cells].reverse():cells){
  board.place(...id.split(',').map(Number),{family,variant:1})
 }
 const before=classifyWater(board),version=board.version,snapshot=JSON.stringify(before.bodies)
 const w=watershed(board)
 assert.equal(board.version,version)
 assert.equal(classifyWater(board),before)
 assert.equal(JSON.stringify(before.bodies),snapshot)
 assert.equal(w.size,wet.length)
 for(const b of w.bodies)if(b.kind==='river'){
  assert.equal(b.chain[0],b.spring)
  assert.ok(b.peak)
  assert.equal(b.mouth,true)
  const {q,r}=b.cells.at(-1)
  assert.ok(neighbors(q,r).some(p=>w.open.has(key(...p))))
 }
 return w
}
assert.equal(scene([[0,0]]).get('0,0').kind,'pond')
assert.equal(scene([[0,0]],[[1,0]]).get('0,0').peak,'1,0')
assert.equal(scene([[0,0],[1,0]]).get('0,0').kind,'lake')
const strip=[[-2,0],[-1,0],[0,0],[1,0],[2,0]]
const channel=scene(strip,[],[[-3,0],[3,0]])
assert.equal(channel.coastal.get('0,0').name,'Chenal')
const side=scene(strip,[[0,-1]],[[-3,0]])
assert.equal(side.get('0,0').kind,'river')
assert.equal(side.get('2,0').kind,'lake')
assert.equal(side.get('2,0').fedBy,side.get('0,0').id)
const fork=scene([[0,0],[-1,0],[1,-1],[0,1]],[[-2,0]],[[2,-2]])
assert.equal(fork.get('0,1').kind,'lake')
assert.equal(fork.get('1,-1').kind,'river')
for(const [q,r] of DIRS){
 const line=strip.map(([n])=>[n*q,n*r]),source=[[-3*q,-3*r]],exit=[[3*q,3*r]]
 const closed=scene(line,source)
 assert.equal(closed.bodies.length,1)
 assert.equal(closed.bodies[0].kind,'mountainLake')
 assert.equal(closed.coastal.size,0)
 const river=scene(line,source,exit,true)
 assert.equal(river.bodies.length,1)
 assert.equal(river.bodies[0].kind,'river')
 assert.deepEqual(river.bodies[0].chain,line.map(p=>key(...p)))
}
const island=new FreeBoard(40)
for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){
 if(Math.abs(q+r)>3||q===1&&!r)continue
 island.place(q,r,{family:!r&&q===-2?'rock':!r&&(q===0||q===-1)?'water':'meadow'})
}
const hole=watershed(island)
assert.ok(!hole.open.has('1,0'))
assert.equal(hole.bodies[0].kind,'mountainLake')
assert.equal(hole.coastal.size,0)
const dry=[{x:0,z:0}],noise=(x,z)=>Math.sin(x+z)*.27
for(const [q,r] of DIRS){
 const x=Math.sqrt(3)*(q+r/2),z=1.5*r
 assert.ok(dryCover(dry,x,z,noise)<dryCover(dry,0,0,noise))
 assert.ok(Math.abs(dryCover(dry,x*.999,z*.999,noise)-dryCover(dry,x*1.001,z*1.001,noise))<.02)
}
assert.equal(dryCover(dry,2.7,0,noise),0)
console.log('Lacs, source, bras mort, fourche, chenal, mer extérieure, six axes, stabilité des règles et sécheresse OK')

// Les parois de part et d’autre ne doivent pas faire remonter la mer jusqu’à la cascade.
for(let i=0;i<6;i++){
 const [q,r]=DIRS[i],[u,v]=DIRS[(i+1)%6]
 const line=[0,1,2,3].map(n=>[n*q,n*r]),exit=[[4*q,4*r]]
 const peaks=[[-q,-r],[u,v],[-u,-v],[q+u,r+v],[q-u,r-v]]
 for(const reverse of [false,true]){
  const valley=scene(line,peaks,exit,reverse)
  assert.equal(valley.coastal.size,0)
  assert.equal(valley.bodies[0].peak,key(-q,-r))
  assert.deepEqual(valley.bodies[0].chain,line.map(p=>key(...p)))
  assert.equal(scene(line,peaks,[],reverse).bodies[0].kind,'mountainLake')
 }
}
console.log('Défilés dans les six directions, cascade dans l’axe et lac si le débouché se ferme OK')
