import assert from 'node:assert/strict'
import {isOpal} from '../src/campaign/regions.js'
import {cliffProfile,cliffColors,headland,graniteRelief,opalSurface,opalSoils,bocage} from '../src/campaign/opal-land.js'

assert.deepEqual([undefined,1,2,3,4].map(isOpal),[false,false,false,false,true])
for(const type of [2,3,4,5,7,9,10])assert.equal(headland(type),0)
for(const type of [0,1,8,11])assert.ok(headland(type)>0)
const noise=(x,z)=>.5*Math.sin(x+z)
for(let i=-40;i<=40;i++){
 const x=.23*i,z=-.36*i,h=.51+noise(x,z)
 const a={land41:[x,h,z],nx:1,nz:0}
 const profile=cliffProfile(a,noise)
 assert.deepEqual(profile[0],a.land41)
 assert.equal(profile.length,cliffColors(x,z,noise).length+1)
 assert.ok(profile.at(-1)[1]<-.09)
 for(let j=1;j<profile.length;j++){
  assert.ok(profile[j][1]<profile[j-1][1])
  assert.ok(profile[j][0]>=x)
 }
 for(let season=0;season<4;season++){
  assert.match(opalSurface(x,h,z,.19,.3,season,'77bb55',noise),/^[0-9a-f]{6}$/)
  for(const palette of opalSoils)assert.match(palette[season],/^[0-9a-f]{6}$/)
 }
}
function peak(x){
 return {x,z:0,geo:{root:{x,z:0},peak:1.26,spurs:[{dx:1,dz:0,l2:1}]}}
}
const a=peak(0),b=peak(Math.sqrt(12))
const pair=[{p:a.geo.root,dx:1,dz:0,len:b.x,bend:.1,saddle:.72}]
const height=(x,list=[a,b],links=pair)=>graniteRelief(list,links,x,0,.13,noise)
assert.ok(height(0)>1)
assert.ok(height(b.x/2)>.48)
assert.equal(height(-4,[a],[]),.13)
for(let i=0;i<60;i++)assert.equal(height(i/15),height(i/15,[b,a]))
function pasture(near37,road=()=>false){
 const stones=[]
 bocage({x:0,z:0,H:()=>.19,near37},i=>Math.abs(Math.sin(i)),road,(model,x,z)=>stones.push([model,x,z]),true)
 return stones
}
const alone=pasture([])
assert.deepEqual(alone,pasture([]))
assert.equal(alone.length,30)
assert.ok(alone.every(([,x,z])=>Math.hypot(x,z)>1.24))
assert.ok(pasture([{f:11,x:b.x,z:0}]).every(([,x])=>x<1.13))
assert.equal(pasture([],()=>true).length,0)
console.log('Opale · caps, granit, cols, saisons et pâturages reliés')
