import {key} from '../game/hex.js'

// Le nombre de vrais voisins et le palier du lieu sont distincts.
// Une côte peut nourrir une terre, mais ne joue pas la phrase des six côtés.
export function response(v,tile){
 const state=v?.after,cell=state?.cells.get(key(tile.q,tile.r))
 if(!cell?.good)return null
 const n=cell.good,near=cell.links.filter(e=>e.pts>0).map(e=>e.tile)
 const cells=new Set([cell.tile,...near])
 if(n>=4)for(const t of near){
  for(const e of state.cells.get(key(t.q,t.r))?.links||[]){
   if(e.pts>0)cells.add(e.tile)
  }
 }
 return {n,groups:[{family:'breath',cells:[...cells]}],strength:[0,.19,.33,.51,.64,.8,1][n]}
}

// Une seule petite rafale, attachée aux couronnes existantes. Les deux
// premiers contacts utilisent uniquement le vent du matériau de terrain.
export function gust({pulse,tiles,season,batch,leaf,paint,stamp,color,lean}){
 if(pulse.n<3)return
 const byId=new Map(tiles.map(t=>[key(t.q,t.r),t]))
 const spots=pulse.groups[0].cells.map(c=>byId.get(key(c.q,c.r)))
  .filter(t=>t&&!t.dormant&&t.f!==4&&!t.legend)
 if(!spots.length)return
 const n=Math.min(lean?9:20,spots.length*3,pulse.n*3)
 const m=batch(leaf,paint,n)
 m.visible=false
 const tones=[['e9bebe','fff2e4'],['b2ba5c','91ad5d'],['d79a4c','b36938'],['dbe8ed','fbf7f1']][season]
 const starts=Array.from({length:n},(_,i)=>{
  const t=spots[i%spots.length],a=i*2.399
  const x=t.x+.9*Math.cos(a),z=t.z+.85*Math.sin(a)
  m.setColorAt(i,color(tones[i%2]))
  return {x,z,y:t.H(x,z)+(t.f===1?.92:t.f===2?.62:.17),delay:.78+.057*(i%spots.length)+.08*(i%3)}
 })
 return (time,level)=>{
  m.visible=level>0&&time>.76&&time<3.12
  if(!m.visible)return
  for(const [i,p] of starts.entries()){
   const u=Math.min(1,Math.max(0,(time-p.delay)/1.39)),k=.059*level*Math.sin(Math.PI*u)
   stamp(m,i,p.x+u*1.22,p.y+.51*Math.sin(u*3.47),p.z+.28*Math.sin(u*5+i),k,k*.18,k*.5,u*6,i+u*3,u*8)
  }
  m.instanceMatrix.needsUpdate=true
 }
}
