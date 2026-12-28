// Géographie de la scène uniquement. Le plateau de la partie, ses vœux et ses
// points gardent leur classification historique, même dans une sauvegarde.
import {neighbors,key} from '../game/hex.js'
import {inlets} from './inlets.js'

function openSea(tiles){
 const radius=1+Math.max(3,...Array.from(tiles.values(),({q,r})=>Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))))
 const open=new Set(),queue=[[radius,0]]
 for(let j=0;j<queue.length;j++){
  const [q,r]=queue[j],id=key(q,r)
  if(open.has(id)||tiles.has(id)||Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))>radius)continue
  open.add(id)
  queue.push(...neighbors(q,r))
 }
 return open
}

const id=t=>key(t.q,t.r)
const order=(a,b)=>a.q-b.q||a.r-b.r
export function watershed(board){
 const water=new Map()
 water.bodies=[]
 const regions=board.regions('water')
 if(!regions.length){water.coastal=new Map();return water}
 const open=water.open=openSea(board.tiles)
 const at=t=>neighbors(t.q,t.r)
 const coast=t=>at(t).some(p=>open.has(key(...p)))
 for(const reg of regions){
  const cells=reg.cells.slice().sort(order)
  const links=new Map(),springs=new Map()
  for(const t of cells){
   const around=at(t).map(p=>board.get(...p)).filter(Boolean)
   links.set(t,around.filter(n=>reg.keys.has(id(n))))
   // En tête de vallée, prendre la paroi dans le prolongement du lit.
   // Une source latérale pourrait couper le premier virage.
   const next=links.get(t)[0]
   const upstream=next&&board.get(2*t.q-next.q,2*t.r-next.r)
   const relief=upstream?.family==='rock'?upstream:around.find(n=>n.family==='rock')||around.find(n=>n.family==='hill')
   if(relief)springs.set(t,relief)
  }
  function add(kind,part,source){
   const body={kind,id:reg.id+':'+id(part[0]),cells:part,keys:new Set(part.map(id)),
    size:part.length,source:!!source,spring:source&&id(source),peak:source&&id(springs.get(source)),
    mouth:part.some(coast),chain:kind==='river'?part.map(id):[]}
   water.bodies.push(body)
   for(const t of part)water.set(id(t),body)
   return body
  }
  const sources=[...springs.keys()].sort((a,b)=>Number(links.get(a).length>1)-Number(links.get(b).length>1)||order(a,b))
  const shore=new Set(cells.filter(coast))
  // Les nappes larges restent des baies. Un tracé étroit peut se ramifier
  // ou longer la côte avant de rejoindre son embouchure.
  const broad=cells.some(t=>links.get(t).some(a=>links.get(t).some(b=>links.get(a).includes(b))))
  if(!shore.size||!sources.length||cells.length===1||broad){
   const spring=sources[0]
   add(cells.length===1?'pond':spring?'mountainLake':'lake',cells,spring)
   continue
  }
  // Pour chaque source possible, rejoindre le rivage le plus éloigné par
  // le lit, sans repasser deux fois par une même case.
  let trunk=[]
  for(const source of sources){
   const parent=new Map([[source,null]]),queue=[source]
   let end
   for(let j=0;j<queue.length;j++){
    const t=queue[j]
    if(shore.has(t))end=t
    for(const n of links.get(t))if(!parent.has(n)){parent.set(n,t);queue.push(n)}
   }
   const path=[]
   for(let t=end;t;t=parent.get(t))path.push(t)
   if(path.length>trunk.length)trunk=path.reverse()
  }
  const river=add('river',trunk,trunk[0])
  // Chaque branche restante s'évase dans un bassin, sans couper le tronc.
  const seen=new Set(trunk)
  for(const t of cells)if(!seen.has(t)){
   const part=[t]
   seen.add(t)
   for(let j=0;j<part.length;j++)for(const n of links.get(part[j])){
    if(!seen.has(n)){seen.add(n);part.push(n)}
   }
   add('lake',part).fedBy=river.id
  }
 }
 water.coastal=inlets(board,water,open)
 return water
}
