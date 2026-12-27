import assert from 'node:assert/strict'
import {furrows,clearing,strand,bankside} from '../src/campaign/landscape.js'
import {streamBed} from '../src/campaign/waterfront.js'
const {abs,cos,sin,hypot}=Math
const close=(v,w)=>assert.ok(abs(v-w)<1e-8,v+' ≠ '+w)
const origin={x:5.2,z:-3}
const flat=furrows([origin],[],.642)
close(flat.angle,.642)
for(const angle of [0,.16,.83,2.1,3.8,5.4]){
 const x=cos(angle),z=sin(angle)
 const hill={x:origin.x+x*Math.sqrt(12),z:origin.z+z*Math.sqrt(12),f:6}
 const frame=furrows([origin],[hill],.26)
 // Les sillons longent la pente et chaque déplacement rejoint le vrai plant.
 const a=frame.point(2,-11),b=frame.point(2,11)
 close((b.x-a.x)*x+(b.z-a.z)*z,0)
 for(let j=-11;j<=11;j++){
  const target=frame.point(2,j)
  const p=frame.follow(a,b,(j+11)/22)
  close(target.x,p.x);close(target.z,p.z)
  close(frame.column(p.x,p.z),2);close(frame.along(p.x,p.z),j*.103)
 }
 const rice=furrows([{...origin,wind:true}],[hill],.26)
 close(sin(rice.angle)*x-cos(rice.angle)*z,1)
}
const noise=(x,z)=>sin(x*1.1+z*.77)*.28
for(const f of [3,11]){
 const t={...origin,f}
 assert.ok(clearing(t,t.x,t.z,noise))
 assert.ok(!clearing(t,t.x-1.6,t.z+1.6,noise))
}
const beach=Array.from({length:100},(_,i)=>strand(i*.1,1,noise))
assert.ok(beach.some(v=>v>.08)&&beach.some(v=>v<-.1))
const t={x:0,z:0,H:()=>.091}
t.stream=streamBed(t,[{x:3,z:0},{x:0,z:3}],noise)
t.water=t.stream.distance
function shore(road,winter){
 const objects=[]
 bankside(t,()=>.32,noise,(x,z)=>1.7-hypot(x,z),road,(id,x,z)=>{
  const d=t.water(x,z)
  assert.ok(d>=.02&&d<=.24)
  objects.push([id,x,z])
 },winter)
 return objects
}
const summer=shore(()=>false,false)
assert.ok(summer.some(([id])=>id==='Roseaux'||id==='Massette37'))
assert.deepEqual(shore(()=>false,false),summer)
assert.equal(shore(()=>true,false).length,0)
assert.ok(shore(()=>false,true).every(([id])=>id==='Roc-02'))
console.log('Clairières, laisses de mer, flore des méandres et sillons en pente OK')

// Les paliers d’un col de jade raccordent deux sommets, sans relever le large.
import {karst} from '../src/campaign/wind-land.js'
const peak=x=>({x,z:0,geo:{root:{x,z:0},peak:2,spurs:[{dx:.28,dz:0,end:1},{dx:-.28,dz:0,end:1}]}})
const towers=[peak(0),peak(Math.sqrt(12))]
const bridge=[{p:towers[0].geo.root,dx:1,dz:0,len:towers[1].x,bend:.14,saddle:.88}]
const jade=(x,z,links=bridge)=>karst(towers,x,z,.1,()=>0,links)
const middle=towers[1].x/2
assert.ok(jade(middle,.14)>jade(middle,.14,[])+.5)
assert.ok(jade(middle,.14)<jade(0,0))
close(jade(0,0),jade(0,0,[]))
close(jade(middle,2),.1)

// Les tuiles alignées ne forment plus un canal. Les deux rives se
// raccordent et le même lit revient quelle que soit l’ordre des voisins.
for(const angle of [0,Math.PI/3,2*Math.PI/3]){
 const x=cos(angle),z=sin(angle),cell=i=>({x:x*i*Math.sqrt(12),z:z*i*Math.sqrt(12)})
 const bends=[],crossings=[],widths=[]
 let last
 for(let i=0;i<5;i++){
  const t=cell(i),ends=[cell(i-1),cell(i+1)]
  const bed=streamBed(t,ends,noise),[a,b]=bed.arms
  const p=a.points[0]
  assert.deepEqual(p,b.points[0])
  assert.deepEqual(a.points,streamBed(t,ends.reverse(),noise).arms[1].points)
  bends.push(p.z*x-p.x*z)
  for(const arm of bed.arms)for(const {x,z} of arm.points){
   assert.ok(bed.distance(x,z)<-.20)
   widths.push(bed.width(x,z))
   assert.ok(bed.width(x,z)>=.212&&bed.width(x,z)<=.415)
  }
  if(last){
   const edge=a.points.at(-1),prev=last.arms[1].points.at(-1)
   close(edge.x,prev.x);close(edge.z,prev.z)
   crossings.push(edge.z*x-edge.x*z)
   const prevArm=last.arms[1]
   close(a.seam.dx,-prevArm.seam.dx);close(a.seam.dz,-prevArm.seam.dz)
   const v1=a.points.at(-2),v2=prevArm.points.at(-2)
   const dot=(v1.x-edge.x)*(v2.x-edge.x)+(v1.z-edge.z)*(v2.z-edge.z)
   assert.ok(dot<-.95*hypot(v1.x-edge.x,v1.z-edge.z)*hypot(v2.x-edge.x,v2.z-edge.z))
   for(const side of [-.3,0,.3]){
    const u=edge.x-z*side,v=edge.z+x*side
    assert.ok(abs(bed.distance(u,v)-last.distance(u,v))<.003)
   }
  }
  last=bed
  const bridge=streamBed({...t,bridge:true},ends,noise)
  assert.ok(bridge.distance(t.x,t.z)<-.20)
  assert.notEqual(bridge.signature,bed.signature)
 }
 assert.ok(Math.max(...widths)-Math.min(...widths)>.08)
 assert.ok(Math.max(...crossings)-Math.min(...crossings)>.5)
 assert.ok(Math.max(...bends)>.25&&Math.min(...bends)<-.25)
}
console.log('Méandres des trois axes, raccord des rives et passage sous les ponts OK')

// La source et la sortie restent à la position calculée par la côte.
const estuary={x:0,z:0,outlet:{x:1.75,z:.09}},spring={x:-1.1,z:0,spring:true}
const mouth=streamBed(estuary,[spring],noise)
for(const arm of mouth.arms){
 const end=arm.points.at(-1)
 close(end.x,arm.to.x);close(end.z,arm.to.z)
}
assert.ok(mouth.distance(1.75,.09)<mouth.distance(-1.1,0)-.16)
console.log('Ancrage de la cascade et évasement de l’embouchure OK')
