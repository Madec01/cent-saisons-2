import assert from 'node:assert/strict'
import {Campaign} from '../src/campaign/chapter.js'
import {seaLane} from '../src/campaign/marine.js'
import {marineModels} from '../src/campaign/marine-models.js'

for(const [coords,parts] of Object.values(marineModels)){
 assert.ok(coords.length%3===0&&coords.every(Number.isFinite))
 for(const indices of Object.values(parts)){
  assert.equal(indices.length%3,0)
  assert.ok(indices.every(i=>i>=0&&i<coords.length/3))
 }
}
const c=new Campaign({getItem(){},setItem(){}})
const world=({q,r})=>({x:2*Math.sqrt(3)*(q+r/2),z:3*r})
let poses=0
for(let id=1;id<=3;id++){
 assert.ok(c.open(id))
 for(;;){
  const b=c.game.board
  const legal=b.legalCells().filter(p=>c.allowed(p.q,p.r))
  const cells=[...b.tiles.values(),...legal].map(world)
  const reefs=[{x:cells[0].x+3.5,z:cells[0].z,r:.21},{x:cells.at(-1).x,z:cells.at(-1).z-4,r:.68}]
  const lane=seaLane(cells,reefs)
  for(let i=0;i<180;i++){
   const p=lane.at(0,i/180,-.45)
   for(const g of cells)assert.ok(Math.hypot(p.x-g.x,p.z-g.z)>=2.77)
   for(const g of reefs)assert.ok(Math.hypot(p.x-g.x,p.z-g.z)>=g.r+.77)
  }
  if(c.game.ended)break
  assert.ok(c.place(legal[0].q,legal[0].r))
  poses++
 }
 if(c.pending)assert.ok(c.finish())
}
assert.equal(poses,100)
console.log('Trajectoires autour des trois îles avant et après les 100 poses, récifs simulés et géométries OK')
