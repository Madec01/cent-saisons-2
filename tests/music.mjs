import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {gorgeAlbums,windAlbums,albums,rotation,seasonalMusic,flightMusic} from '../src/campaign/music.js'

const ids=albums.flatMap(Object.keys)
assert.equal(new Set(ids).size,18)
assert.deepEqual(albums.map(a=>Object.keys(a).length),[5,4,5,4])
assert.ok(!ids.includes('E4')&&!ids.includes('H4'))
const sw=readFileSync('sw.js','utf8')
for(const id of ids){
 const name='assets/audio/soundtrack/'+id+'.mp3'
 assert.ok(existsSync(name)&&sw.includes('"'+name+'"'))
}
let state=[{last:'P1',left:['P1','P1']},5,null,{}]
for(let i=0;i<4;i++){
 let previous
 for(let round=0;round<12;round++){
  const heard=new Set()
  for(const _ of Object.keys(albums[i])){
   // Recharger les préférences entre chaque piste.
   const order=rotation(state,v=>state=structuredClone(v))
   const id=order.pick(i,new Set())
   assert.ok(id in albums[i]&&!heard.has(id)&&id!==previous)
   heard.add(id);previous=id;order.played(i,id)
  }
 }
}
assert.deepEqual(windAlbums.map(a=>Object.keys(a).length),[3,3,3,3])
for(const [i,album] of windAlbums.entries()){
 const heard=new Set()
 for(let n=0;n<3;n++){
  const order=rotation(state,v=>state=structuredClone(v))
  const id=order.pick(i+4,new Set())
  assert(id in album&&sw.includes('assets/audio/soundtrack/'+id+'.mp3'))
  heard.add(id);order.played(i+4,id)
 }
 assert.equal(heard.size,3)
}
for(const [i,album] of gorgeAlbums.entries()){
 const order=rotation(state,v=>state=structuredClone(v))
 const heard=new Set()
 for(let n=0;n<3;n++){
  const id=order.pick(i+8,new Set())
  if(!n)assert.equal(id,'G'+(i+1))
  assert(id in album&&sw.includes('assets/audio/soundtrack/'+id+'.mp3'))
  heard.add(id);order.played(i+8,id)
 }
 assert.equal(heard.size,3)
}
assert(sw.includes('assets/audio/soundtrack/G0.mp3'))
console.log('34 titres saisonniers et thème des Gorges, rotations avec redémarrages OK')

const ctx={currentTime:0,createGain:()=>({connect(){},disconnect(){},gain:{
 setTargetAtTime(v){this.value=v},setValueAtTime(v){this.value=v},cancelScheduledValues(){},
 linearRampToValueAtTime(v,time){this.end=time;this.value=v}
}}),createBufferSource:()=>({
 connect(gain){this.ramp=gain.gain},disconnect(){},stop(){active.delete(this)},
 start(_,offset){this.offset=offset;active.add(this);started.push(this);assert.ok(active.size<=2)}
})}
const active=new Set(),started=[],timers=new Map()
let title,latest,failure,blocked,resolveFetch,offline=false
const flush=()=>new Promise(resolve=>setImmediate(resolve))
const advance=async seconds=>{
 ctx.currentTime+=seconds
 for(const [fn,time] of timers)if(ctx.currentTime>=time){timers.delete(fn);fn()}
 await flush()
}
globalThis.setTimeout=(fn,ms)=>{timers.set(fn,ctx.currentTime+ms/1000);return fn}
globalThis.clearTimeout=fn=>timers.delete(fn)
globalThis.fetch=async id=>{
 if(blocked)await new Promise(r=>resolveFetch=r)
 return {ok:id!==failure&&!(offline&&id.startsWith("V")),arrayBuffer:async()=>id}
}
globalThis.OfflineAudioContext=class{async decodeAudioData(id){return {id,duration:130}}}
const player=seasonalMusic(ctx,{},{
 url:id=>id,random:()=>.5,order:rotation([],s=>latest=structuredClone(s),()=>0),
 display:t=>title=t
})
player.update(0,.37)
await flush()
assert.equal(title,albums[0].P1)
await advance(12)
player.update(0,0,true)
assert.equal(active.size,0)
await advance(300)
player.update(0,.37)
assert.equal(started.at(-1).offset,12)
player.update(1,.37)
await flush()
assert.equal(active.size,2)
assert.equal(started.at(-1).ramp.end,ctx.currentTime+6.5)
assert.equal(started.at(-2).ramp.value,0)
player.update(2,.37)
player.update(3,.37)
await advance(6.6)
assert.equal(title,albums[3].H1)
assert.equal(active.size,2)
await advance(7)
assert.equal(active.size,1)
started.at(-1).onended()
assert.equal(title,'Pause musicale')
await advance(2)
assert.equal(active.size,0)
assert.equal(latest[3].last,'H1')
player.update(3,0)
await advance(80)
player.update(3,.37)
await advance(3.9)
assert.equal(active.size,0)
await advance(.2)
assert.equal(title,albums[3].H2)
started.at(-1).onended()
await flush()
player.update(2,.37)
await flush()
assert.equal(title,albums[2].A1)
failure='A2'
player.next()
await flush()
assert.equal(title,albums[2].A3)
assert.ok(latest[2].left.includes('A2'))
await advance(9)
blocked=true
player.update(0,.37)
blocked=false
player.update(1,.37)
await flush()
assert.equal(title,albums[1].E2)
resolveFetch()
await flush()
assert.equal(title,albums[1].E2)
assert.ok(latest[0].left.includes('P2'))
player.update(1,0)
assert.equal(active.size,0)
assert.equal(timers.size,0)
console.log('Fondu, mise en veille, reprise, respiration, changements rapides et piste absente OK')

// Un chargement bloqué ne monopolise pas le lecteur. Son retour tardif
// ne doit ni remplacer le morceau de secours, ni le compter deux fois.
blocked=true
player.update(0,.37)
blocked=false
await advance(9.1)
assert.equal(title,albums[0].P3)
const rescue=started.at(-1)
resolveFetch()
await flush()
assert.equal(started.at(-1),rescue)
assert.equal(active.size,1)
rescue.onended()
await flush()
assert.equal(title,'Pause musicale')
player.next()
await flush()
assert.equal(title,albums[0].P2)
player.update(0,0)
offline=true
player.update(4,.37)
await flush()
assert(Object.values(albums[0]).includes(title))
assert.equal(active.size,1)
assert.equal(latest[4].last,null)
player.update(4,0)
offline=false
blocked=true
player.update(5,.37)
blocked=false
await advance(9.1)
assert(Object.values(albums[1]).includes(title))
resolveFetch()
await flush()
started.at(-1).onended()
await flush()
assert.equal(title,'Pause musicale')
ctx.currentTime+=7 // Pas de minuterie déclenchée pendant cette avance.
player.update(5,.37)
assert(Object.values(windAlbums[1]).includes(title))
player.update(5,0)
assert.equal(timers.size,0)
console.log('Délai dépassé, retour tardif, pause abrégée et repli saisonnier hors ligne OK')

const cue='assets/audio/soundtrack/survol.mp3'
assert.ok(existsSync(cue)&&sw.includes('"'+cue+'"'))
ctx.decodeAudioData=async id=>({id,duration:23.8})
const flight=flightMusic(ctx,{},cue)
const trip={elapsed:0}
flight.update(trip,0)
assert.equal(active.size,0)
flight.prepare()
await flush()
for(const time of [0,4.5,9,13.45]){
 trip.elapsed=time
 flight.update(trip,.37)
 assert.equal(active.size,1)
 assert.equal(started.at(-1).offset,0)
 assert.equal(started.at(-1).buffer.id,cue)
}
flight.update(trip,0)
assert.equal(active.size,0)
flight.update(trip,.37)
assert.equal(started.at(-1).offset,13.45)
flight.update(null,.37)
assert.equal(active.size,0)
flight.update({elapsed:0},.37)
assert.equal(started.at(-1).offset,0)
flight.update(null,.37)
assert.equal(active.size,0)
flight.prepare('voiles')
await flush()
const crossing={elapsed:3}
flight.update(crossing,.37)
assert.equal(started.at(-1).buffer.id,'voiles')
const end=started.at(-1)
active.delete(end);end.onended()
assert.equal(flight.seasons.gain.value,1)
flight.update(crossing,.37)
assert.equal(active.size,0)
assert.equal(started.at(-1).offset,3)
flight.update(null,.37)
console.log('Thème du survol, veille, interruption et relecture OK')

import {regionalMusic} from '../src/campaign/music.js'
for(const id of ['nord','opale','cimes','voiles'])assert(sw.includes('assets/audio/soundtrack/'+id+'.mp3'))
const map=regionalMusic(ctx,{},id=>id,track=>title=track?.area)
map.update('north',.4,false,false)
await flush()
assert.equal(active.size,0)
map.preview('opal')
await flush()
assert.equal(title,'opal')
map.endPreview()
assert.equal(active.size,0)
map.update(null,.4,false,true)
map.update('opal',.4,false,true)
await flush()
assert.equal(title,'opal')
await advance(5)
map.update('opal',.4,true,true)
assert.equal(active.size,0)
await advance(12)
map.update(undefined,.4,false,true)
assert.equal(started.at(-1).offset,5)
map.update(undefined,0,false,true)
assert.equal(active.size,0)
map.update('north',.4,false,true)
map.update(null,.4,false,true)
await flush()
assert.equal(active.size,0)
console.log('Écoute facultative des thèmes, traversée, reprise et sortie de région OK')
