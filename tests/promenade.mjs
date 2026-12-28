import assert from 'node:assert/strict'
import {crop} from '../src/campaign/photography.js'
import {clearBearing} from '../src/campaign/camera.js'
import {bearings} from '../src/campaign/soundscape.js'
for(const [w,h] of [[320,568],[740,360],[1080,1920]]){
 for(const [format,ratio] of Object.entries({square:1,landscape:16/9,portrait:4/5,full:w/h,card:1.35})){
  const rect=crop(w,h,format)
  assert(Math.abs(rect.w/rect.h-ratio)<1e-6)
  assert(Math.abs(2*rect.x+rect.w-w)<1e-6)
  assert(Math.abs(2*rect.y+rect.h-h)<1e-6)
  assert(rect.x>=-1e-6&&rect.y>=-1e-6)
 }
}
const view={cx:0,cy:.3,cz:0,yaw:0,span:4.7,angle:.185,aspect:.57}
assert.equal(clearBearing(view,()=>0),0)
assert(Math.abs(clearBearing(view,(x,z)=>z>1&&z<3&&Math.abs(x)<.79?2:0))>.28)
const pan=(yaw,w=3)=>bearings([{f:2,x:1,z:0}],[],[],0,0,w,yaw)
assert.deepEqual(pan(0,20),{})
assert(pan(0).village>0&&pan(Math.PI).village<0)
console.log('Cadres, obstacle et oreille gauche/droite OK')
// Portécume, cadrage portrait au-dessus du village avec un bloc en avant-plan.
const port={...view,cx:3.464101615,cy:.34,yaw:-2.29148575973,aspect:.5625}
const granite={x:-1.569,z:-3.161,h:1.87,r:.446}
assert.notEqual(clearBearing(port,()=>0,[granite]),port.yaw)
for(const rock of [{...granite,h:.28},{...granite,x:10,z:6},{...granite,x:-15,z:-15}]){
 assert.equal(clearBearing(port,()=>0,[rock]),port.yaw)
}
