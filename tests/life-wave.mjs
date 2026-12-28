import assert from 'node:assert/strict'
import {response,gust} from '../src/campaign/life-wave.js'
import {key,DIRS} from '../src/game/hex.js'
import {vitality} from '../src/campaign/vitality.js'
import {FreeBoard} from '../src/campaign/free-island.js'
const tile={family:'forest',q:0,r:0},board=new FreeBoard(30)
const g={breathAt:0,board}
board.place(0,0,tile)
assert.equal(response({after:vitality(g)},tile),null)
for(let i=0;i<6;i++){
 const [q,r]=DIRS[i]
 board.place(q,r,{family:'rock'})
 const pulse=response({after:vitality(g)},tile)
 assert.equal(pulse.n,i+1)
 assert.equal(pulse.groups[0].cells.length,i+2)
 const tiles=[...board.tiles.values()].map(t=>({...t,x:3*t.q,z:3*t.r,H:()=>.2}))
 const batch=()=>({setColorAt(){},instanceMatrix:{}})
 const stamp=(m,...a)=>assert.ok(a.every(Number.isFinite))
 const f=gust({pulse,tiles,season:3,batch,stamp,color:x=>x})
 if(i<2)assert.equal(f,undefined)
 else for(const t of [0,.9,1.9,3.8])f(t,1)
}
assert.equal(vitality(g).cells.get(key(0,0)).good,6)
console.log('Du premier lien aux six côtés, positions et fin de rafale OK')
import {celebration} from '../src/campaign/life-wave.js'
for(let f=0;f<12;f++)for(const dark of [true,false])for(const season of [0,3]){
 const t={q:1,r:-1,x:1,z:2,vital:{level:6},f,H:()=>.2,water:()=>-.33}
 const m={instanceMatrix:{},instanceColor:{},setColorAt(){}}
 const c=celebration({groups:[{cells:[t]}],tiles:[t],season,dark,water:new Map(),awake:()=>true,
  batch:()=>m,stamp:(m,...a)=>assert.ok(a.every(Number.isFinite)),color:x=>x})
 for(let i=0;i<42;i++)c.move?.(i*.1,1)
 assert.ok(!m.visible)
}
console.log('Douze célébrations, jour et nuit, été des fleurs et hiver OK')
