// Le Souffle mesure les voisinages durables, indépendamment de la météo,
// de la variante saisonnière du score et de l'ordre où les graines ont poussé.
import {DIRS,key} from '../game/hex.js'
import {affinity} from '../data/tiles.js'

export const tiers=[
 [0,100,'Naissante'],[20,105,'Enracinée'],[40,115,'Florissante'],
 [60,125,'Prospère'],[75,140,'Rayonnante'],[90,150,'Harmonie parfaite']
]
const cache=new WeakMap()
const occupied=t=>t&&t.family!=='ruins'&&t.family!=='garden'
const cellKey=t=>key(t.q,t.r)
const enabled=g=>g?.breathAt!==undefined||g?.breathView
const shore=new Set(['sand','hamlet','rock','water','marsh'])

function measure(g,extra,closes=[]){
 const board=g.board,cells=new Map(),links=[]
 let good=0,bad=0,excellent=0,neutral=0,same=0
 function add(tile){
  if(occupied(tile))cells.set(cellKey(tile),{tile,level:0,good:0,bad:0,links:[],coastal:0})
 }
 for(const tile of board.tiles.values())add(tile)
 if(extra)add(extra)
 // Chaque paire possède une et une seule orientation de référence.
 for(const {tile:a} of cells.values())for(let d=0;d<3;d++){
  const [u,v]=DIRS[d],b=cells.get(key(a.q+u,a.r+v))?.tile
  if(!b)continue
  const pts=affinity(a.family,b.family)
  links.push({a,b,pts})
  if(pts>1)excellent++
  else if(pts>0)good++
  else if(pts<0)bad++
  else neutral++
  if(a.family===b.family)same++
  for(const [t,n] of [[a,b],[b,a]]){
   const c=cells.get(cellKey(t))
   c.links.push({tile:n,pts})
   if(pts>0)c.good++
   if(pts<0)c.bad++
  }
 }
 const paid=new Set(board.closedRegions)
 for(const reg of closes)for(const t of reg.cells)paid.add(reg.family+':'+cellKey(t))
 const seen=new Set(),sights=new Set()
 let closed=0,settled=0
 for(const [id,c] of cells){
  const t=c.tile,f=t.family
  const has=name=>c.links.some(n=>n.tile.family===name)
  const count=name=>c.links.filter(n=>n.tile.family===name).length
  const coast=shore.has(f)&&DIRS.some(([x,y])=>{
   const u=t.q+x,v=t.r+y
   return !cells.has(key(u,v))&&board.isSea(u,v)
  })
  // Une rive ou un port ne remplace jamais plus d'un côté, et
  // demande au moins deux vrais liens. Aucun bonus de points par côté vide.
  const source=f==='water'&&(has('rock')||has('hill'))&&has('water')
  if(c.good>=2&&(source||coast&&(f!=='hamlet'||has('water')||has('sand'))))c.coastal=1
  c.level=Math.min(6,c.good+c.coastal)
  const local=g.def?.echo?{tile:'water',pair:['rock','hamlet']}:g.def?.localBonus
  if(local?.tile===f&&local.pair.every(has))sights.add('local')
  if(f==='hamlet'){
   if(count('field')>=2)sights.add('harvest')
   if(has('sand')&&has('water')&&coast)sights.add('port')
   if(has('forest')&&c.links.some(n=>n.tile.family==='meadow'&&n.tile.variant!==3))sights.add('honey')
  }
  if(f==='rock'&&count('forest')>=3&&DIRS.some((_,i)=>[0,1,2].every(j=>{
   const [x,y]=DIRS[(i+j)%6]
   return cells.get(key(t.q+x,t.r+y))?.tile.family==='forest'
  })))sights.add('sanctuary')
  if(!paid.has(f+':'+id)||seen.has(id))continue
  const group=[c]
  seen.add(id)
  let balance=0
  for(const part of group){
   balance+=part.good-part.bad
   for(const {tile:n} of part.links){
    const k=cellKey(n)
    if(n.family===f&&!seen.has(k)&&paid.has(f+':'+k)){
     seen.add(k);group.push(cells.get(k))
    }
   }
  }
  closed++
  if(balance>=group.length)settled++
 }
 // Les bords neutres comptent dans le dénominateur, les espaces libres
 // n'y entrent jamais. Modérer les monocultures et le premier duo parfait.
 // Une vallée alimentée par un sommet et un cours jusqu'à la mer.
 const wet=new Set()
 for(const [k,c] of cells){
  if(c.tile.family!=='water'||wet.has(k))continue
  const stream=[c];wet.add(k)
  let forest=false,rock=false,mouth=false,interior=false,broad=false
  for(const a of stream){
   const around=DIRS.map(([x,y])=>cells.get(key(a.tile.q+x,a.tile.r+y)))
   const beach=around.some((n,i)=>!n&&board.isSea(a.tile.q+DIRS[i][0],a.tile.r+DIRS[i][1]))
   mouth||=beach;interior||=!beach
   for(const [i,n] of around.entries()){
    if(!n)continue
    rock||=n.tile.family==='rock'&&!beach
    forest||=n.tile.family==='forest'
    if(n.tile.family!=='water')continue
    if(around[(i+1)%6]?.tile.family==='water')broad=true
    const id=cellKey(n.tile)
    if(!wet.has(id)){wet.add(id);stream.push(n)}
   }
  }
  if(!broad&&rock&&interior&&mouth&&stream.length>=2){
   sights.add('ocean')
   if(forest)sights.add('valley')
  }
 }
 const n=links.length
 const mix=n?1-.55*Math.max(0,2*same/n-1):0
 const raw=(good+2*excellent-bad)*mix/Math.max(1,n)*52
 const percent=Math.max(0,Math.min(100,Math.round((raw+Math.min(4,settled)+Math.min(6,2*sights.size))*Math.min(1,cells.size/7))))
 const i=tiers.findLastIndex(t=>t[0]<=percent)
 const [,rate,name]=tiers[i]
 return {percent,name,peak:Math.max(percent,g.breathPeak||0),next:tiers[i+1]?.[0]??null,
  factor:rate/100,good,bad,excellent,neutral,closed,settled,landmarks:sights.size,cells,links}
}
export function vitality(g){
 if(!g?.board||!enabled(g))return null
 const board=g.board,v=board.version
 let entry=cache.get(g)
 if(!entry||entry.v!==v||entry.board!==board||entry.garden!==board.garden){
  entry={board,v,garden:board.garden,state:measure(g)}
  cache.set(g,entry)
 }
 return entry.state
}
export function recordVitality(g){
 const h=vitality(g)
 if(!h)return
 g.breathPeak=h.peak
 return {percent:h.percent,peak:h.peak,perfect:[...h.cells.values()].some(t=>t.level===6)}
}
// Crédit entier et fraction en centièmes, reconstruits avec la partie.
// Le palier visible AVANT la pose paie celle-ci, son résultat fixe le suivant.
export function previewVitality(g,q,r,tile,p,prior){
 const before=prior||vitality(g)
 if(!before||!p)return p
 const after=prior?vitality(g):measure(g,{...tile,q,r},p.closes),changes=[]
 for(const [id,c] of after.cells){
  const from=before.cells.get(id)?.level||0
  if(c.level>from)changes.push({q:c.tile.q,r:c.tile.r,from,to:c.level})
 }
 const factor=g.breathAt!=null&&g.placements>=g.breathAt?before.factor:1
 const base=p.total,credit=(g.breathCredit||0)+Math.max(0,base)*Math.round((factor-1)*100)
 const bonus=Math.floor(credit/100)
 p.vitality={before,after,base,bonus,factor,changes,credit:credit%100}
 if(bonus){p.base.push({label:'Harmonie',pts:bonus});p.total+=bonus}
 return p
}
export function attachVitality(g,run){
 if(run.breathAt!==undefined)g.breathAt=run.breathAt
}
