import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {escales,departure} from '../src/campaign/escales.js'
import {Campaign,chapter} from '../src/campaign/chapter.js'

const count=chapter.length
const titles=[
 'Les chemins du souvenir','La réserve','Le Souffle de vie|Les coffres d’Opale','Éclosion','','',
 'Le métier à tisser','Marée basse','Abondance','Grand gel','','Les échos de pierre','La maturation','','',
 'Graine des Gorges','Graine des Géants','Graine des Bâtisseurs'
]
assert.equal(titles.length,count)
assert.deepEqual(escales(7,7),[])
const c=new Campaign({getItem(){},setItem(){}})
for(let id=1;id<=count;id++){
 assert.ok(c.open(id))
 c.skip()
 const g=c.game
 while(!g.ended){
  const cell=g.board.legalCells().find(({q,r})=>c.allowed(q,r))
  assert.ok(c.place(cell.q,cell.r))
 }
 if(c.pending)assert.ok(c.finish())
 const saved=c.export(),pages=departure(c.data,count)
 assert.equal(pages.map(e=>e.title).join('|'),titles[id-1])
 assert.equal(saved,c.export())
 for(const page of pages){
  assert.ok(page.why&&page.how&&page.label&&page.icon)
  assert.ok(existsSync(new URL('../assets/wonders/'+String(page.art).padStart(2,'0')+'.webp',import.meta.url)))
 }
 if(id===3||id===18){
  const copy=new Campaign({getItem:()=>saved,setItem(){}})
  assert.deepEqual(departure(copy.data,count),pages)
 }
 assert.deepEqual(departure({...c.data,plays:{[id]:2}},count),[])
 ;(c.data.ink??={})[id]=1
 assert.deepEqual(departure(c.data,count),[])
}
console.log('18 restaurations, 14 fiches, rechargement, relecture et démo vérifiés.')
