import assert from 'node:assert/strict'
import {planRavines,incision,carveValleys,dryPasses,dryCut} from '../src/campaign/ravines.js'
import {streamBed} from '../src/campaign/waterfront.js'
import {DIRS} from '../src/game/hex.js'
const noise=(x,z)=>.16*Math.sin(x*.72-z)
const neighbors=DIRS.map(([q,r])=>({x:Math.sqrt(12)*(q+r/2),z:3*r,f:0,geo:{peak:2.1},near37:[]}))
const margin=(x,z)=>Math.sqrt(3)-Math.max(Math.abs(x),Math.abs(.5*x+.8660254*z),Math.abs(.5*x-.8660254*z))
for(let j=0;j<6;j++){
 const first=neighbors[j],opposite=neighbors[(j+3)%6]
 const t={x:0,z:0,f:4,waterKind:'river',near37:[first,opposite],gorge:13}
 const delta=neighbors[(j+1)%6]
 const offset=k=>({x:delta.x*k,z:delta.z*k})
 const b={...t,...offset(1),near37:[],outlet:offset(1.5)}
 const cells=[t,b],tiles=[...neighbors,...cells]
 const ends=[{...offset(-.32),spring:true},b]
 const plain=streamBed({...t},ends,noise)
 planRavines(tiles)
 assert.equal(t.ravine.peaks.length,2)
 t.stream=streamBed(t,ends,noise)
 b.stream=streamBed(b,[t],noise)
 carveValleys(cells,tiles)
 const torrent=t.stream
 assert.ok(torrent.width(t.pool.x,t.pool.z)>plain.width(t.pool.x,t.pool.z))
 for(const m of t.near37){
  const x=m.x/2,z=m.z/2
  const h=incision(m,x,z,.1,margin,noise)
  assert.ok(h>.1)
  assert.equal(h,incision(t,x,z,.1,margin,noise))
 }
 for(const arm of torrent.arms){
  for(const p of arm.points)assert.ok(torrent.distance(p.x,p.z)<-.14)
 }
 const seam=t.stream.arms[1].seam
 for(let k=-15;k<=15;k++){
  const x=seam.x+k*.06*seam.dz,z=seam.z-k*.06*seam.dx
  assert.equal(torrent.width(x,z),b.stream.width(x,z))
  assert.equal(incision(b,x,z,.1,margin,noise),incision(t,x,z,.1,margin,noise))
 }
 for(const exclude of [{bridge:true},{landscape:{}},{inlet:{}},{waterKind:'mountainLake'},{near37:[first,delta]}]){
  const test={...t,...exclude}
  planRavines([test,...neighbors])
  assert.ok(!test.ravine&&!first.canyon)
 }
}
console.log('Gorges · massif continu, vasque, six axes, corniches et exclusions OK')
const [a,b,c]=neighbors
a.near37=[b,c];b.near37=[a]
const link={a,b,p:{x:0,z:0},dx:1,dz:0,len:3.46,bend:0}
dryPasses([link])
assert.equal(a.dryPass,b.dryPass)
assert.ok(dryCut(a.dryPass,1.73,0,.91,noise)<.49)
assert.equal(dryCut(b.dryPass,3,0,.91,noise),.91)
