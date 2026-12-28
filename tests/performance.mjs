import assert from 'node:assert/strict'
import {performanceMeter} from '../src/campaign/performance.js'
import {nearestPlot} from '../src/campaign/developer.js'
import {prepare} from '../src/campaign/scenarios.js'
import {chapter} from '../src/campaign/chapter.js'

let time=0
const reports=[]
const meter=performanceMeter(s=>reports.push({...s}),()=>time)
const info={render:{calls:220,triangles:222846},memory:{geometries:20,textures:14}}
function frame(t,token=t,paused=false){
 time=t
 meter.frame(info,'Léger',paused,token)
}
// Deux rendus synchrones par image ne doivent pas doubler les FPS.
for(let i=0;i<50;i++){frame(i*20);frame(i*20+5,i*20)}
assert.equal(reports.length,0)
frame(1000)
assert.deepEqual(reports[0],{fps:50,peak:20,pose:null,worst:null,count:0,profile:'Léger',calls:220,
 triangles:222846,geometries:20,textures:14,heap:null})
meter.pose()
time+=75
meter.animation()
frame(1090)
frame(1110)
meter.settled()
assert.equal(reports.at(-1).pose,90,'la reconstruction avant beginPose est incluse')
meter.animation()
frame(1130);frame(1170);frame(1190)
meter.settled()
assert.equal(reports.at(-1).pose,40)
assert.equal(reports.at(-1).worst,90)
assert.equal(reports.at(-1).count,2)
// Un passage en arrière-plan et une pause ne créent aucun faux pic.
meter.pose()
meter.interrupt()
frame(60000)
meter.settled()
assert.equal(reports.length,3)
frame(60010,60010,true)
for(let t=120000;t<=121000;t+=40)frame(t)
assert.equal(reports.at(-1).fps,25)
assert.equal(reports.at(-1).peak,40)
assert.equal(reports.at(-1).count,2)

// Reproduire les poses des scénarios Orage et Enracinement sur chaque île.
for(let id=1;id<=chapter.length;id++){
 const c=prepare({id,scene:'play'})
 for(let i=0;i<17;i++){
  const prior=c.game.board.legalCells().filter(v=>c.allowed(v.q,v.r))
   .sort((a,b)=>a.q**2+a.r**2+a.q*a.r-b.q**2-b.r**2-b.q*b.r)[0]
  const cell=nearestPlot(c)
  assert.deepEqual(cell,prior)
  assert.ok(c.place(cell.q,cell.r))
 }
}
console.log('Diagnostic de fluidité et parcours de test vérifiés sur '+chapter.length+' îles.')

import {qualityWindow} from '../src/campaign/graphics-health.js'
const budget=qualityWindow()
for(let i=0;i<5;i++)assert.equal(budget.sample(600*i,'normal',true),undefined)
assert.equal(budget.sample(3000,'normal',true),'lean')
budget.reset()
budget.sample(0,'normal',true)
budget.sample(8000,'normal',false)
for(let i=0;i<260;i++)assert.equal(budget.sample(30000+16*i,'normal',true),undefined)
for(let i=0;i<10;i++)assert.equal(budget.sample(60000+600*i,'rich',false),undefined)
console.log('600 ms répétés, reprise de veille et choix manuel OK')

import {measurement} from '../src/campaign/performance.js'
const samples=[]
const sustained=performanceMeter((s,fresh)=>{if(fresh)samples.push({...s})},()=>time)
for(let t=0;t<=3000;t+=20){
 time=t
 sustained.frame(info,t<1900?'Détaillé':'Léger',false,t)
 if(t%500===0){sustained.pose();sustained.settled()}
}
assert.equal(samples.length,3)
assert.match(measurement('Minute 1',samples),/Détaillé → Léger · 50 FPS médians/)
assert.match(measurement('Minute 2',[]),/indisponible/)
time+=68540
sustained.frame(info,'Léger',false,time)
assert(samples.at(-1).fps>0&&samples.at(-1).fps<1)
assert.match(measurement('Minute 3',samples.slice(-1)),/moins de 1 FPS médians, min moins de 1 · pic 68540 ms/)
