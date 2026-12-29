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
