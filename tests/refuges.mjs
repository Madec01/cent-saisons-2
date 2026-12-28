import assert from 'node:assert/strict'
import * as T from '../vendor/three.module.min.js'
import {prepareRefuges,dressRefuge,highLife} from '../src/campaign/refuges.js'
import {key} from '../src/game/hex.js'
import {fieldScene} from '../src/campaign/nature-scene.js'
import {Board} from '../src/game/board.js'
import {prepare} from '../src/campaign/scenarios.js'

const families=['rock','forest','hamlet','meadow','water','field','hill','marsh','heath','sand','orchard','meadow']
const tile=(f,q=0,r=0)=>({f,q,r,family:families[f],x:q*3.46,z:r*3,trunks:[],edges:[],geo:{peak:1.75,root:{x:0,z:0}},
 H(x,z){return f===0?.12+1.6*Math.max(0,1-Math.hypot(x-this.x,z-this.z)/1.59):.112},
 water(){return 1}})
function draw(t,season=1){
 const decor=[]
 dressRefuge(t,{hash:i=>Math.abs(Math.sin(i*12.23))%1,crop:()=>false,onPath:()=>false,season,view(){},
  obj:(id,...v)=>{assert.ok(v.slice(0,5).every(Number.isFinite),id);decor.push([id,...v])}})
 return decor
}
function scene(f,season=1){
 const t=tile(f),map=new Map([['0,0',t]]),board={closedRegions:new Set()}
 prepareRefuges(board,map)
 assert.deepEqual(draw(t),[])
 board.closedRegions.add(t.family+':0,0')
 const snap=structuredClone(board)
 prepareRefuges(board,map,[{cells:[{q:0,r:0}]}])
 const decor=draw(t,season)
 assert.deepEqual(board,snap)
 assert.ok(decor.every(v=>v.at(-1)))
 return decor
}
for(const f of families.keys()){
 const list=scene(f)
 assert.ok(list.length,families[f])
 assert.deepEqual(list,scene(f))
 scene(f,0);scene(f,2);scene(f,3)
}
assert.ok(scene(5,2).some(a=>a[0]==='Gerbe87'))
assert.ok(!scene(0,3).some(a=>a[0]==='Lichen87'))
const t=tile(0),b=tile(0,1),c=tile(0,2),grass=tile(11,0,1),wood=tile(1,0,-1)
const map=new Map([t,b,c,grass,wood].map(v=>[key(v.q,v.r),v]))
const ridge={closedRegions:new Set(['rock:0,0','rock:1,0'])}
t.edges=[1]
prepareRefuges(ridge,map,[{cells:[t,b]}])
assert.deepEqual(t.refuge.ridge,[t,b])
assert.equal(c.refuge,undefined)
assert.equal([t,b].filter(a=>a.nesting).length,1)
draw(t);draw(b)
assert.equal(t.refuge.pasture,true)
assert.ok(t.refuge.trees>2)
if(t.refuge.shelf)assert.ok(Math.hypot(t.refuge.shelf.x-t.refuge.ledge.x,t.refuge.shelf.z-t.refuge.ledge.z)>.59)
t.refuge.ledge={x:.62,y:.92,z:.23,a:1}
function animate(season,reduced=false,lean=false){
 const motion=[],night={value:0},weather={storm:0,cloud:.1},starts=new Map()
 const flock=highLife({tiles:[t,b],theatre:new T.Group(),motion,weather,season,clock:0,starts,night,wind:{value:1},
  detail:()=>160,lean:()=>lean,reduced,feature(){},batch:(g,m,n)=>({n,instanceMatrix:{}}),
  stamp(m,i,...a){assert.ok(i<m.n);assert.ok(a.every(Number.isFinite))}})
 const visible=sec=>{motion.forEach(fn=>fn(sec));return flock.filter(a=>a.body.visible).map(a=>a.s)}
 assert.ok(!visible(0).includes('kite87'))
 const peak=visible(3)
 assert.ok(peak.includes('chamois87'))
 assert.equal(peak.filter(id=>id==='tern87').length,reduced?0:lean?2:season===2?5:3)
 assert.equal(visible(8).includes('kite87'),!reduced)
 const field=fieldScene(new T.Scene())
 field.compose([],[...map.values()],flock,season)
 const camera=new T.OrthographicCamera(-2,2,2,-2,.1,10)
 const target=flock.find(a=>a.s===(reduced?'chamois87':'kite87'))
 const {x,y,z}=target.body.position
 camera.position.set(x,y+.11,z+3)
 camera.updateMatrixWorld()
 const hit=field.pick(camera,160,160,320,320)
 assert.ok(field.contains(hit))
 assert.equal(hit.id,target.s)
 night.value=1;assert.deepEqual(visible(9),[])
 assert.equal(field.contains(hit),false)
 night.value=0;weather.storm=1;assert.deepEqual(visible(10),[])
 weather.storm=0
 for(let i=0;i<180;i++)visible(i*.5)
}
for(const s of [0,1,2,3]){animate(s);animate(s,false,true);animate(s,true)}
for(const id of [1,3,7,9,17]){
 const campaign=prepare({id,scene:'result'}),before=campaign.export(),board=campaign.game.board
 const snap=board.snapshot()
 const copy=new Board()
 copy.restore(snap)
 const scene=new Map([...copy.tiles].map(([k,t])=>[k,{...t,f:families.indexOf(t.family)}]))
 prepareRefuges(copy,scene)
 assert.ok([...scene.values()].some(t=>t.refuge&&!t.refuge.fresh))
 assert.deepEqual(copy.snapshot(),snap)
 assert.equal(campaign.export(),before)
}
console.log('Refuges · 12 terrains, reliefs, 4 saisons, météo, mouvements réduits et souvenirs')
