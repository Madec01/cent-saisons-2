// Audit reproductible sur téléphone simulé hors rendu. Deux options légales
// tirées sans remise par tour, sans pouvoir, sans recours aux vues DEV.
import {Campaign,chapter} from '../src/campaign/chapter.js'
import {tale} from '../src/campaign/brindelune.js'
import {vitality} from '../src/campaign/vitality.js'
import {residents} from '../src/campaign/residents.js'
import {key} from '../src/game/hex.js'
import assert from 'node:assert/strict'
const [mode='mixte',start=1,count=1]=process.argv.slice(2)
for(let seed=+start;seed<+start+Number(count);seed++){
 let x=seed,random=()=>((x=Math.imul(x,1664525)+1013904223>>>0)/4294967296)
 const c=new Campaign({getItem(){},setItem(){}},true,false)
 const total={mode,seed,stars:0,items:0,wishes:0,percent:0,poses:0}
 for(let id=1;id<=chapter.length;id++){
  assert(c.open(id))
  const g=c.game,{board}=g
  while(!g.ended){
   const moves=board.legalCells().filter(p=>c.allowed(p.q,p.r))
   const page=(mode==="mixte"||mode==="récit")&&c.knows('book')?Math.min(c.tale.count,3):0
   let best=-Infinity,cell
   for(let i=0;i<(mode==='hasard'?1:2)&&moves.length;i++){
    const p=moves.splice(Math.floor(random()*moves.length),1)[0],{q,r}=p
    let value=0
    if(mode!=='hasard'){
     value=g.preview(q,r).total
     if(['vœux','mixte'].includes(mode)&&c.knows('wishes'))
      value+=(mode==='mixte'?5:100)*residents(c,{q,r,tile:g.current}).length
     if(['récit','harmonie','mixte'].includes(mode))board.simulate(()=>{
      board.place(q,r,g.current)
      try{
       if(mode!=='harmonie'&&page)value+=(mode==='mixte'?10:100)*tale(g,false,c.volume).sites.slice(0,page).filter(Boolean).length
       if(mode!=='récit'&&g.breathAt!==undefined)value+=(mode==='mixte'?.6:100)*vitality({board,def:g.def,breathAt:0}).percent
      }finally{board.tiles.delete(key(q,r))}
     })
    }
    if(value>best){best=value;cell=p}
   }
   assert(c.place(cell.q,cell.r))
   total.poses++
  }
  if(c.pending)assert(c.finish())
  assert(c.data.memories[id])
  total.stars+=g.result.stars
  total.items+=c.tale.items.length
  total.wishes+=c.wishes.filter(w=>w.done).length
  if(id>3)total.percent+=vitality(g).percent/(chapter.length-3)
 }
 console.log(JSON.stringify(total))
}
