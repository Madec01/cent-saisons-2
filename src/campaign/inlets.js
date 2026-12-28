// Géographie visuelle. Les familles et les régions du jeu gardent leurs points.
import {DIRS,key} from '../game/hex.js'

export function inlets(board,water,open){
 const result=new Map()
 for(const body of water.bodies){
  const coasts=[], mouths=new Map()
  let flanked=false,broad=false
  for(const {q,r} of body.cells){
   const id=key(q,r),sides=[],rocks=[],links=[]
   DIRS.forEach(([u,v],j)=>{
    if(board.isSea(q+u,r+v)&&(!open||open.has(key(q+u,r+v)))){
     sides.push(j)
     coasts.push({q,r,j})
    }
    if(board.get(q+u,r+v)?.family==='rock')rocks.push(j)
    if(body.keys.has(key(q+u,r+v)))links.push(j)
   })
   if(sides.length)mouths.set(id,sides)
   if(rocks.some(a=>rocks.some(b=>Math.abs(a-b)===3)))flanked=true
   if(links.some(j=>links.includes((j+1)%6)))broad=true
  }
  if(!coasts.length)continue
  // Deux parois opposées peuvent faire classer une anse comme rivière par
  // les règles du score. Conserver les vraies sources à la tête des vallées.
  const fjord=flanked&&!broad
  if(body.kind==='river'&&(!fjord||body.spring&&body.chain.length>1&&!mouths.has(body.spring)))continue
  const through=coasts.some(a=>coasts.some(b=>{
   const dq=a.q-b.q,dr=a.r-b.r
   return Math.abs(a.j-b.j)===3 && Math.max(Math.abs(dq),Math.abs(dr),Math.abs(dq+dr))>=1
  }))
  const name=through?'Chenal':fjord?'Fjord':body.cells.length===1?'Crique':
   broad||mouths.size===body.cells.length?'Baie':'Bras de mer'
  const width=({'Fjord':.58,'Bras de mer':.72,'Chenal':.80,'Crique':.91,'Baie':1.04})[name]
  // Distance par le lit (et non à vol d’oiseau à travers un promontoire).
  const queue=body.cells.filter(t=>mouths.has(key(t.q,t.r)))
  const depth=new Map([...mouths.keys()].map(id=>[id,0]))
  for(let i=0;i<queue.length;i++){
   const {q,r}=queue[i],id=key(q,r),steps=depth.get(id)
   result.set(id,{name,width,steps,sides:mouths.get(id)||[]})
   for(const [u,v] of DIRS){
    const k=key(q+u,r+v)
    if(body.keys.has(k)&&!depth.has(k)){
     queue.push({q:q+u,r:r+v})
     depth.set(k,steps+1)
    }
   }
  }
 }
 return result
}
