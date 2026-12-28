import assert from 'node:assert/strict'
import {cultivate,growth} from '../src/campaign/living-land.js'

function run(f,level,season=1,region='',pts=1){
 const t={q:1,r:-1,x:0,z:0,f,near37:[],trunks:[],geo:{peak:1.9},edges:[{}],
  H(x,z){return f===0?.12+1.5*Math.max(0,1-Math.hypot(x,z)/1.62):.14},
  water(){return .21},
  vital:{level,from:Math.max(0,level-1),fresh:true,links:[{tile:{q:2,r:-1,family:'forest'},pts}]}}
 if(region)t[region]=1
 const decor=[]
 cultivate(t,{hash:i=>Math.abs(Math.sin(i*12.23))%1,crop:()=>false,onPath:()=>false,season,view(){},
  obj:(id,...v)=>{assert.ok(v.slice(0,5).every(Number.isFinite),id);decor.push([id,...v])}})
 return decor
}
for(const f of [0,1,3]){
 for(let l=1;l<=6;l++){
  const list=run(f,l)
  assert.ok(list.some(row=>row.at(-1)),[f,l])
  assert.deepEqual(list,run(f,l))
  for(const region of ['opal','wind','gorge'])for(let s=0;s<4;s++)run(f,l,s,region)
 }
}
assert.ok(run(3,0,1,'',-1).some(a=>a[0]==='Bloc390'))
assert.ok(run(3,6,1,'wind').some(a=>a[0]==='Bouquet90Vent'))
assert.ok(run(0,6,1,'gorge').some(a=>a[0]==='Bois35Cedre'))
console.log('Paliers des terres et lisières · OK')
for(const f of [2,4,5,6,7,8,9,10,11]){
 for(const region of ['','opal','wind','gorge']){
  for(let l=1;l<=6;l++)for(let s=0;s<4;s++)run(f,l,s,region)
 }
}
assert.ok(run(2,2).some(a=>a[0]==='Lessive91'))
assert.ok(run(2,6,1,'opal').some(a=>a[0]==='TourOpale'))
assert.ok(run(5,5,1,'gorge').some(a=>a[0]==='FermeGorge'))
assert.ok(run(10,4).some(a=>a[0]==='Ruche37'))
assert.ok(run(11,2).some(a=>a[0]==='Abreuvoir37'))
assert.ok(run(4,4).some(a=>a[0]==='Bois35Aulne'))
assert.ok(run(6,3).some(a=>a[0]==='Pas87'))
assert.ok(run(7,5).some(a=>a[0]==='Nid87'))
assert.ok(run(8,3).some(a=>a[0]==='BruyereViolette37'))
assert.ok(run(9,5).some(a=>a[0]==='Vasque92'))
for(let f=0;f<12;f++)assert.ok(run(f,6).length<=30)

// Les tailles progressent depuis le rang réellement affiché, même si
// l'arrivée d'une source fait sauter un palier. Aucun redémarrage en visite.
const curve=[.6,.7,.8,.9,1,1.1,1.2]
const young={vital:{from:2,level:4,fresh:true}}
assert.deepEqual(growth(young,curve),{scale:1,unfold:.8})
assert.deepEqual(growth({vital:{from:6,level:6,fresh:false}},curve),{scale:1.2,unfold:false})
for(const t of [{},...['legend','ruin','landscape','dry','dormant'].map(k=>({...young,[k]:true}))]){
 assert.deepEqual(growth(t,curve),{scale:1,unfold:false})
}
for(const region of ['','opal','wind','gorge']){
 const count=(l,s=0)=>run(3,l,s,region).filter(([id])=>id.startsWith('BouquetMassif'))
 assert.equal(count(1).length,0)
 assert.ok(count(3).length>=3)
 assert.ok(count(6).length>=count(3).length*2)
 assert.ok(count(6,3).every(([id])=>id==='BouquetMassifGivre'))
 for(const f of [0,4,5,6,7,8]){
  const trees=l=>run(f,l,1,region).filter(([id])=>/^(Bois35|Sapin|Saule|Peuplier)/.test(id))
  assert.ok(trees(6).length>trees(1).length,'bosquet '+region+' '+f)
 }
}
console.log('Croissance des couronnes, massifs et bosquets · OK')

import {vigour} from '../src/campaign/living-land.js'
assert.equal(vigour({bad:0,good:2}),1)
assert(vigour({bad:2,good:2})<vigour({bad:2,good:4}))
assert.equal(vigour({bad:1,good:4}),1)
assert(vigour({bad:6,good:0})>=.72)
