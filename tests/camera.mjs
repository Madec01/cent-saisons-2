import assert from 'node:assert/strict'
import {frameIsland,buildPitch,viewpoints,drift} from '../src/campaign/camera.js'
import {Campaign} from '../src/campaign/chapter.js'
import {prepare} from '../src/campaign/scenarios.js'
const tile=({q,r,family})=>({x:Math.sqrt(3)*(q*2+r),z:r*3,f:family==='rock'?0:2,family})
for(const [id,scene,turn] of [[1,'free',0],[4,'turn',27],[12,'turn',42],[12,'result',60]]){
 const c=prepare({id,scene,turn}),g=c.game
 const land=[...g.board.tiles.values()].map(tile)
 const legal=g.ended?[]:g.board.legalCells().map(tile)
 for(const [w,h] of [[360,740],[320,568],[740,360],[1024,768]]){
  const angle=buildPitch(w,h)
  for(const yaw of [0,.45,Math.PI/3,Math.PI/2]){
   const framed=frameIsland(land,legal,w,h,yaw,angle,{playing:!g.ended})
   const {cx,cz,span}=framed
   const x=t=>w/2+w*((t.x-cx)*Math.cos(yaw)-(t.z-cz)*Math.sin(yaw))/span
   const y=t=>h/2+w*((t.x-cx)*Math.sin(yaw)+(t.z-cz)*Math.cos(yaw))*Math.sin(angle)/span
   for(const site of land.concat(legal)){
    assert(x(site)>0&&x(site)<w)
    assert(y(site)>0&&y(site)<h)
    if(legal.includes(site))assert(x(site)>15&&x(site)<w-15&&y(site)>46&&y(site)<h-72)
   }
   if(!yaw){
    const height=Math.round(Math.max(...land.map(y))-Math.min(...land.map(y))+3.7*Math.sin(angle)*w/span)
    console.log(id,turn,w,h,height)
    if(g.ended&&id===12&&w===360)assert(height>=242)
    if(id===1&&w===740)assert(height>110)
   }
   const sites=viewpoints(land,{x:0,z:0,y:.3},[],[{x:-4,z:3}])
   const shot=drift({...framed,angle,yaw},sites,w/h)
   let prev=shot(0)
   for(let j=0;j<1200;j++){
    const v=shot(.05)
    assert(Object.values(v).every(Number.isFinite))
    assert(Math.abs(Math.log(v.span/prev.span))<.08)
    assert(Math.hypot(v.cx-prev.cx,v.cz-prev.cz)/v.span<.08)
    prev=v
   }
  }
 }
}

// La septième cible ne doit plus déclencher « Passer » par proximité
// tactile, même si le canevas est sous son centre exact.
const guide=new Campaign({getItem(){},setItem(){}})
guide.open(1)
while(guide.target){
 const [q,r]=guide.target,site=tile({q,r})
 const land=[...guide.game.board.tiles.values()].map(tile)
 for(const [w,h] of [[568,320],[740,360],[932,430]]){
  const pitch=buildPitch(w,h)
  const {cz,span}=frameIsland(land,[site],w,h,0,pitch,{guided:true})
  const y=h/2+(site.z-cz)*Math.sin(pitch)*w/span
  assert(y>75&&y<h-Math.min(180,h*.53))
 }
 assert.ok(guide.place(q,r))
}
assert.equal(guide.game.placements,7)

import {inclined,tiltGesture} from '../src/campaign/camera.js'
const frame={cx:9,cy:.35,cz:3,yaw:.71,span:21,angle:1,aspect:.55}
for(const i of [0,1,2]){
 const v=inclined(frame,i)
 assert.equal(v.cx,frame.cx)
 assert.equal(v.cz,frame.cz)
 assert.equal(v.yaw,frame.yaw)
 assert.ok(v.span<=frame.span)
}
const pts=(y,z)=>[{clientY:y},{clientY:z}]
const move=tiltGesture(pts(100,140),.57,650)
assert.equal(move(pts(70,140)),undefined)
assert.ok(move(pts(70,109))<.57)
assert.equal(move(pts(-800,-760)),.105)
assert.equal(move(pts(800,840)),1.38)
const turn=tiltGesture(pts(100,140),.57,650)
assert.equal(turn(pts(80,160)),undefined)
assert.equal(turn(pts(180,220)),undefined)
