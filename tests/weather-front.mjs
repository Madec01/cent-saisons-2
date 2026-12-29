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
