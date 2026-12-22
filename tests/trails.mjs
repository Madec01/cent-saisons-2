import {strict as assert} from 'node:assert'
import {linkVillages,trailNodes,crossing,countryBend} from '../src/campaign/trails.js'
import {key} from '../src/game/hex.js'
const random=(i,j)=>.5+.45*Math.sin(i+31*j)
function scene(list){
 return new Map(list.map(([q,r,f,crop36])=>[key(q,r),{q,r,x:Math.sqrt(12)*(q+r/2),z:3*r,f,crop36}]))
}
const map=scene([[-2,0,2],[-1,0,3],[0,0,1],[1,0,5],[2,0,2],[0,1,3],[0,2,2]])
linkVillages(map)
for(const a of map.values()){
 assert.ok(a.trails?.size)
 for(const b of a.trails){
  assert.ok(b.trails.has(a))
  const end=crossing(a,b,random)
  assert.deepEqual(end,crossing(b,a,random))
  const center=countryBend(a,a,random)
  const path=trailNodes(a,b,center,random)
  assert.ok(path.every(n=>Number.isFinite(n.x+n.z)))
  assert.ok(Math.hypot(path.at(-1).x-end.x,path.at(-1).z-end.z)<1e-6)
  assert.ok(path.some(n=>Math.abs((n.x-center.x)*(end.z-center.z)-(n.z-center.z)*(end.x-center.x))>.01))
 }
}
const mid=map.get('-1,0')
const bend=countryBend(mid,mid,random)
assert.ok(Math.abs(bend.z)>.1)
const garden=scene([[-1,0,2],[0,0,5,'maraichage'],[1,0,2]])
linkVillages(garden)
assert.equal(garden.get('0,0').trails.size,2)
for(const f of [4,0,7]){
 const m=scene([[-1,0,2],[0,0,f],[1,0,2]])
 linkVillages(m)
 assert.equal(m.get('-1,0').trails,undefined)
 if(f===4){
  const river=m.get('0,0')
  river.bridge=[m.get('-1,0'),m.get('1,0')]
  linkVillages(m)
  assert.ok(river.bridge.every(t=>t.trails.has(river)))
 }
}
console.log('Sentiers continus, trois villages, obstacles et pont OK')
