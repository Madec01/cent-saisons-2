import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {approachView,lens,handover} from '../src/campaign/arrival.js'
import {layout} from '../src/campaign/atlas-sea.js'
import {regions} from '../src/campaign/regions.js'

const point=(x,y,z)=>new T.Vector3(x,y,z)
function pose(cam,eye,aim){
 cam.position.copy(eye)
 cam.lookAt(aim)
 cam.updateMatrixWorld()
 return cam
}
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,[a,b])
const frame={cx:-2,cy:0,cz:2,width:33,pitch:.84}
const tiles=[{x:0,z:0,f:2},{x:3.46,z:0,f:4},{x:1.73,z:3,f:1},{x:0,z:6,f:0},{x:-3.46,z:6,f:2}]
for(const [w,h] of [[320,568],[393,852],[844,390],[1440,900]]){
 for(const region of regions)for(const id of region.islands){
  const area=layout(w,h,region),aspect=w/h
  const camera=new T.PerspectiveCamera()
  const view=t=>approachView(tiles,area,region.islands[0],id,4,t,frame)
  const start=view(handover),{flight}=start
  const bridge=pose(new T.PerspectiveCamera(flight.fov,aspect,.1,260),flight.camera,flight.centre)
  const end=view(1),span=frame.width
  const game=pose(new T.OrthographicCamera(-span/2,span/2,span/(2*aspect),-span/(2*aspect),.1,260),
   point(frame.cx,Math.sin(frame.pitch)*55,frame.cz+Math.cos(frame.pitch)*55),point(frame.cx,0,frame.cz))
  for(const sample of [start,end]){
   pose(camera,sample.eye,sample.focus)
   lens(camera,sample.span,aspect,sample.depth,1-sample.rise,260)
   for(const p of [point(0,0,0),point(.58,1.3,-.74),point(-.3,.12,.32)]){
    const first=sample===start
    const a=p.clone().add(first?flight.position:point(0,0,0)).project(first?bridge:game)
    const b=p.clone().add(first?sample.ship:point(0,0,0)).project(camera)
    close(a.x,b.x);close(a.y,b.y)
   }
  }
  let remaining=Infinity
  for(let i=0;i<=200;i++){
   const {ship,forward,eye,shore}=view(handover+(1-handover)*i/200)
   assert.ok(shore<=remaining+1e-9&&eye.y>0)
   remaining=shore
   for(const tile of tiles)assert.ok(Math.hypot(ship.x-tile.x,ship.z-tile.z)>3.4499)
   close(ship.sub(end.ship).cross(forward).length(),0)
  }
 }
}
console.log('Sept îles, quatre formats, axe du navire, dégagement et raccords de projection validés.')
