import assert from 'node:assert/strict'
import {beachCover} from '../src/campaign/beach.js'

const noise=(x,z)=>.5*Math.sin(x+z)
const a=Math.sqrt(3),left={x:0,z:0},right={x:2*a,z:0},third={x:a,z:3}
const cover=(tiles,x,z)=>beachCover(tiles,x,z,noise)
assert.equal(cover([],0,0),0)
assert.equal(cover([left],0,0),1)
assert.equal(cover([left],2.7,0),0)
const edge=[]
for(let i=-100;i<=100;i++){
 const z=i/100
 // Les deux cases ont des voisinages différents, même au point triple.
 const l=cover([left,third,{x:-2*a,z:0}],a,z)
 const r=cover([third,left,{x:4*a,z:0}],a,z)
 assert.equal(l,r)
 assert.ok(Math.abs(l-cover([third,left],a+.00001,z))<.001)
 edge.push(cover([left],a,z))
}
assert.ok(Math.max(...edge)-Math.min(...edge)>.1)
assert.ok(beachCover([left],a+.1,0,()=>0)>0)
for(let i=0;i<=100;i++){
 const x=2*a*i/100
 assert.ok(cover([left,right],x,0)>.9)
}
assert.ok(cover([left,right,third],a,1)>.8)
// Le bruit le plus défavorable ne perce pas la jonction.
assert.ok(beachCover([left,right,third],a,1,()=>-.5)>.9)
assert.ok(beachCover([left,right],a,0,()=>-.5)>.99)
