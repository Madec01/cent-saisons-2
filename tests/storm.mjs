import assert from 'node:assert/strict'
import {tideLight,tempest,discharge,flash,impact,lightning} from '../src/campaign/storm.js'
import {Scene,HemisphereLight} from '../vendor/three.module.min.js'
import {prepare} from '../src/campaign/scenarios.js'
const view={span:31,cx:0,cz:0,yaw:.57,pitch:.7,aspect:.47,ground:()=>undefined}
const fixed=()=>.44
let prev=0
for(const k of ['near','multiple','far']){
 const e=discharge(k,fixed)
 assert(e.delay>prev);prev=e.delay
 for(let f=0;f<80;f++)assert(flash(e,f*.03,true)<.13)
 assert(flash(e,.51,false)>.4===(k==='multiple'))
 for(const aspect of [.47,1.8]){
  const frame={...view,aspect}
  const hit=impact(frame,k,fixed)
  assert(hit.wet)
  const g=lightning(hit,frame,fixed)
  assert(g.attributes.position.count>210&&g.attributes.position.array.every(Number.isFinite))
  g.dispose()
 }
}
const s=tempest(new Scene(),new HemisphereLight(),fixed),notes=[],events=[]
s.reset(true)
for(let i=0;i<600;i++){
 s.tick(.04,1,false,view,n=>notes.push(n))
 if(s.event&&s.age===0)events.push(s.event.kind)
 if(s.event?.kind==='cloud')assert(!s.bolt.visible)
}
assert.deepEqual(events.slice(0,4),['near','cloud','far','multiple'])
assert.deepEqual(notes.slice(0,4),['near1','mid1','far1','mid2'])
s.tick(.03,0,false,view,()=>assert.fail())
assert(!s.bolt.visible&&!s.event&&s.field.value.z===0)
for(let id=1;id<=12;id++){
 const c=prepare({id,scene:'turn',turn:17})
 assert(!c.game.ended)
 const d=prepare({id,scene:'play'})
 for(let i=0;i<17;i++){
  const t=d.game.board.legalCells().filter(v=>d.allowed(v.q,v.r)).sort((a,b)=>a.q**2+a.r**2+a.q*a.r-b.q**2-b.r**2-b.q*b.r)[0]
  assert(t&&d.place(t.q,t.r))
 }
}
console.log('Quatre éclairs, portée, son, atténuation, interruption et scénarios sur douze îles OK')
const offshore=tempest(new Scene(),new HemisphereLight(),()=>.06)
const enabled={...view,coast:()=>true}
offshore.tick(1.7,1,false,enabled,()=>{})
assert(offshore.event.reveal)
assert.equal(tideLight(offshore.event,0,false),0)
assert(tideLight(offshore.event,.3,false)>.97)
assert(tideLight(offshore.event,.3,true)<.25)
assert.equal(tideLight(offshore.event,1.7,false),0)
offshore.reset()
offshore.tick(1.7,1,false,{...view,coast:()=>false},()=>{})
assert(!offshore.event.reveal)
console.log('Racines invisibles au large, résurgence fugace en bord de mer et atténuation OK')
