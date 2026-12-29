import assert from 'node:assert/strict'
import {climateBand,localCover} from '../src/campaign/weather-front.js'
const f={set(x,y,z,w){Object.assign(this,{x,y,z,w})}}
for(let i=0;i<4;i++){
 climateBand(i,0,false,f)
 const speed=f.z
 const rain=Array.from({length:61},(_,x)=>localCover(f,x-30,0,8))
 assert.ok(Math.max(...rain)>.93&&Math.min(...rain)<.16)
 assert.ok(rain.every((r,i)=>!i||Math.abs(r-rain[i-1])<.52))
 assert.ok(rain.some((r,i)=>Math.abs(r-localCover(f,i-30,0,16))>.6))
 climateBand(i,1,true,f)
 assert.ok(f.z<speed)
 assert.ok(rain.every((_,j)=>localCover(f,j,34,11)>=.52))
}
console.log('Passage des fronts sur quatre archipels, orage et mode réduit OK')

import {windPulse} from '../src/campaign/weather-front.js'
for(let i=0;i<4;i++){
 climateBand(i,0,false,f)
 for(let t=0;t<42;t+=.1){
  const w=windPulse(f,2,4,t,0),g=windPulse(f,2,4,t,1)
  assert.ok(w>=-.1&&g>=w&&g<2.1)
  assert.ok(Math.abs(g-windPulse(f,2.01,4,t,1))<.06)
 }
}
console.log('Continuité des rafales et force du grain OK')
import {dampSoil} from '../src/campaign/weather-front.js'
const clear={cloud:0,rain:0,storm:0},storm={cloud:1,rain:1,storm:1}
assert.equal(dampSoil(0,10,storm,.067,0),1)
assert.ok(dampSoil(1,8,clear,.067,0)<dampSoil(1,8,clear,.067,1))
assert.equal(dampSoil(1,120,clear,.067,1),0)
let wet=0
for(let n=0;n<60;n++)wet=dampSoil(wet,1/60,storm,.028,1)
assert.ok(Math.abs(wet-dampSoil(0,1,storm,.028,1))<.0001)
console.log('Pluie, séchage nocturne et indépendance de la cadence OK')
import {snowDepth} from '../src/campaign/weather-front.js'
const sun={...clear,snow:0},flakes={...sun,snow:1}
assert.equal(snowDepth(0,12,flakes,.037,0),1)
assert.ok(snowDepth(1,6,sun,.037,1)>snowDepth(1,6,sun,.037,0))
assert.ok(snowDepth(1,6,{...sun,rain:1},.037,0)<snowDepth(1,6,sun,.037,0))
assert.equal(snowDepth(1,120,sun,.037,0),0)
console.log('Accumulation, dégel nocturne et redoux pluvieux OK')
import {sunShafts} from '../src/campaign/weather-front.js'
import * as T from '../vendor/three.module.min.js'
const scene=new T.Scene(),shaftSun=new T.DirectionalLight('#fff',1.8)
shaftSun.position.set(-11,24,1)
const shafts=sunShafts(T,scene,f,{value:new T.Vector3(1/32,.5,.5)})
const veil=scene.children[0]
for(const [available,night,span,rain,visible] of [[true,0,9,0,true],[true,1,7,0,false],[true,0,34,0,false],[true,0,12,1,false],[false,0,7,0,false]]){
 shafts(available,{rain,cloud:.97,haze:.04,snow:0},night,shaftSun,.65,span)
 assert.equal(veil.visible,visible)
}
assert.ok(!veil.material.depthWrite&&veil.material.transparent)
console.log('Éclaircies · rendu allégé, pluie, nuit et retrait en vue large OK')
