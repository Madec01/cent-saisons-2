import assert from 'node:assert/strict'
import {springBed,meltBed,edgeHeight} from '../src/campaign/springs.js'
import {weatherRock} from '../src/campaign/ravines.js'

const peak={x:0,z:0,f:0,wind:true,geo:{root:{x:0,z:0},peak:2},H:x=>Math.max(-.15,2.1-x)}
const water={x:Math.sqrt(12),z:0,H:peak.H},pool={x:2.35,z:0}
function supported(path){
 assert.ok(path.length>7)
 for(const [i,p] of path.entries()){
  assert.ok(p.y-Math.max(-.006,p.ground)<.087)
  if(i)assert.ok(p.y>=path[i-1].y)
 }
}
const {path}=springBed(peak,water,pool)
supported(path)
const head=path.at(-1)
assert.ok(head.y>.9&&head.y<1.26&&head.x>.66)
const melt=meltBed(peak,Math.PI/2,false).path
supported(melt)
assert.ok(melt.at(-1).y<1.4)
assert.ok(edgeHeight(peak.H,head.x,head.z,head.y)<head.y)
// Deux hauteurs séparées par une dépression. La source reste du côté du bassin.
const ridge={...peak,H:x=>x>1.3?Math.max(-.15,(2.15-x)*.78):x>1.05?.05:1.04}
const pass=springBed(ridge,water,pool).path
supported(pass)
assert.ok(pass.at(-1).x>1.29)

const p=[0,1,0,1,1,0,0,1,1,1,1,0,0,1,1,1,1,1]
const n=Array(3).fill([0,1,0]).concat(Array(3).fill([.6,.8,0])).flat()
const c=[...Array(9).fill(1),...Array(9).fill(0)]
const mesh={attributes:{position:{array:p.slice()},normal:{array:n},color:{array:c}}}
weatherRock(mesh,[{cliff:true,faces:[0]},{cliff:true,bed:[9]}])
assert.deepEqual(mesh.attributes.position.array,p)
assert.ok(Math.abs(c[3]-c[9])<.05&&c[0]===1&&c[15]===0)
for(let i=0;i<n.length;i+=3)assert.ok(Math.abs(Math.hypot(...n.slice(i,i+3))-1)<1e-6)
console.log('Sources de flanc, dégel, col et raccords de falaise OK')
