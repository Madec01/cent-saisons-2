import assert from 'node:assert/strict'
import {wonder} from '../src/campaign/afterglow.js'
const clear={cloud:.3,haze:.03,rain:0,snow:0,storm:0}
for(const [kind,season,night,site] of [
 ['sap',0,1,'roots'],['halo',3,1],['plankton',1,1,'boats'],['flies',1,1,'flies'],
 ['cloud',2,0,'valley'],['blossom',0,0,'blossom'],['spray',0,0,'springs']
]){
 const sky=wonder(),land={[site]:1}
 const weather=kind==='cloud'?{...clear,haze:.33}:clear
 const run=(time,block=false,event=null,w=weather)=>sky.tick(time,3,season,night,w,.21,land,block,event)
 assert.equal(run(0)[kind],0)
 assert.equal(run(67)[kind],0)
 assert.equal(run(74)[kind],1)
 assert.equal(run(75,false,{opacity:1})[kind],0)
 assert.equal(run(76,false,null,{...weather,rain:1})[kind],0)
 assert.equal(run(77,true)[kind],0)
 assert.equal(run(78)[kind],0)
 assert.equal(run(132)[kind],0)
}
const sky=wonder()
const trail=[]
for(let t=0;t<400;t++){
 const ray=sky.tick(t,9,1,1,clear,.15,{roots:1,flies:1,boats:1},false)
 const active=Object.values(ray).filter(n=>n>0)
 assert.ok(active.length<=1)
 if(active.length)trail.push(t)
}
assert.ok(trail.length<90&&trail.length>36)
console.log('Sept variations, rythme, fondu, exclusivité, discrétion par gros temps et mouvements réduits OK')
const next=wonder()
for(const time of [0,70,78])next.tick(time,1,1,1,clear,.2,{flies:1},false)
assert.equal(next.out.flies,1)
next.tick(78,2,1,1,clear,.2,{flies:1},false)
assert.equal(next.out.flies,0)
