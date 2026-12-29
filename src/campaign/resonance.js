import {key,DIRS} from '../game/hex.js'

// Une prairie et un pâturage appartiennent à la même famille dans le jeu.
// Compter les régions touchées, jamais les côtés ni les points de la pose.
export function seedRegions(board,family){
 const groups=board.regions(family)
 const around=new Map()
 for(const group of groups){
  for(const {q,r} of group.cells)for(const [a,b] of DIRS){
   const id=key(q+a,r+b)
   if(board.tiles.has(id))continue
   let list=around.get(id)
   if(!list)around.set(id,list=[])
   if(list.at(-1)!==group)list.push(group)
  }
 }
 return {groups,around}
}

const colors={orchard:0xff9fbe,forest:0x91e59a,rock:0xb6baf2,meadow:0xffdd71,
 field:0xffb05b,hamlet:0xff9979,water:0x66e8ff,sand:0xffcb87,marsh:0x8af2cf,
 heath:0xe8a6ff,hill:0xd9e88b}
const clamp=v=>Math.min(1,Math.max(0,v))
const fade=v=>{const x=clamp(v);return x*x*(3-2*x)}
const beat=(t,at)=>Math.exp(-((t-at)**2)/.022)

// Les points gardent leur lot d'origine, leur opacité de marée et leur
// surface tactile. Aucune géométrie n'est ajoutée au sol.
export function seedResonance(T){
 let plan,board,version,seed,turn,focus,groups,preview,armed=false,start=null
 let dots=[],lit=false,petals,shoots=[],tiles
 const color=new T.Color(),tone=new T.Color(),white=new T.Color(0xfffdf1)
 const matrix=new T.Matrix4()
 function reset(){
  if(petals)petals.visible=false
  dots=[];shoots=[];petals=tiles=plan=seed=board=focus=groups=preview=null
  armed=lit=false;start=null
 }
 function prepare(game,land,ghost,allowed){
  dots=[];lit=false
  if(land!==tiles){petals=null;tiles=land;shoots=[]}
  if(!allowed||!game?.current){focus=null;groups=null;start=null;return}
  const next=game.current
  const changed=board!==game.board||seed!==next||turn!==game.placements
  if(changed||version!==game.board.version){
   board=game.board;version=board.version;seed=next;turn=game.placements
   plan=seedRegions(board,seed.family)
   tone.setHex(colors[seed.family]??0xffde9d)
  }
  const adjacent=ghost&&plan.around.get(key(ghost.q,ghost.r))
  const joining=adjacent?.length>1
  const target=ghost?key(ghost.q,ghost.r):null
  groups=ghost?(joining?adjacent:null):plan.groups
  if(changed||focus!==target){
   armed=!!groups?.length&&(changed||joining)
   start=null
  }
  focus=target;preview=joining?ghost:null
 }
 function markers(batch,cells){
  if(!batch||!groups?.length||focus)return
  const hits=[]
  cells.forEach((v,i)=>{
   const count=plan.around.get(key(v.q,v.r))?.length
   if(count)hits.push({i,v,join:count>1})
  })
  if(!hits.length)return
  // InstancedMesh multiplie les teintes par celle du matériau.
  batch.material.color.setHex(0xffffff)
  for(let i=0;i<cells.length;i++)batch.setColorAt(i,white)
  dots.push({batch,hits})
 }
 function points(k,t=0,still=false){
  if(!k&&!lit)return
  lit=k>0
  for(const {batch,hits} of dots){
   for(const {i,v,join} of hits){
    const pulse=join ? (still ? .5 : beat(t,.92)+beat(t,1.52)) : 0
    const scale=1+k*(.31+.49*pulse)
    matrix.makeScale(scale,1,scale).setPosition(v.x,-.018,v.z)
    batch.setMatrixAt(i,matrix)
    batch.setColorAt(i,color.copy(white).lerp(tone,k))
   }
   batch.instanceMatrix.needsUpdate=batch.instanceColor.needsUpdate=true
  }
 }
 function flowers(env){
  shoots=[]
  if(seed.family!=='orchard')return
  const cells=new Set(groups.flatMap(g=>g.cells.map(c=>key(c.q,c.r))))
  const boughs=tiles.filter(t=>cells.has(key(t.q,t.r))&&!t.dormant)
  if(!boughs.length)return
  const count=Math.min(env.lean?12:28,boughs.length*5)
  if(!petals)petals=env.batch(env.leaf,env.paint,28)
  petals.count=count
  for(let i=0;i<count;i++){
   const tree=boughs[i%boughs.length],a=i*2.399
   const x=tree.x+.76*Math.sin(a),z=tree.z+.78*Math.cos(a)
   const pink=tree.wind&&env.season<2
   const tint=env.season===3?0xeaf4ff:env.season===2?0xf0af6c:pink?0xff94b9:0xffe6bd
   petals.setColorAt(i,color.setHex(i%3?tint:0xfff2ea))
   shoots.push({x,z,y:tree.H(x,z)+.85+.22*Math.sin(5*a),a})
  }
  petals.instanceColor.needsUpdate=true
 }
 function frame(env){
  if(petals)petals.visible=false
  if(!env.allowed||!groups?.length){points(0);return false}
  if(armed&&!env.wait){
   armed=false;start=env.now
   if(!env.still)flowers(env)
   else shoots=[]
  }
  const t=env.now-start
  if(start===null||t>=2.65){start=null;points(0);return false}
  const k=env.still ? .84 : fade(t/.39)*fade((2.65-t)/.83)
  points(k,t,env.still)
  if(petals&&shoots.length&&!env.still){
   petals.visible=true
   for(const [i,p] of shoots.entries()){
    const u=clamp((t-.05*(i%9))/2.1),wave=Math.sin(Math.PI*u)
    const s=.085*wave*env.level
    const dx=preview?(preview.x-p.x)*.38:1.04,dz=preview?(preview.z-p.z)*.38:.23
    env.stamp(petals,i,p.x+u*dx,p.y+.49*wave-.45*u,p.z+u*dz+.19*Math.sin(u*6+p.a),
     s,s*.21,s*.6,p.a+u*7,u*4,u*6)
   }
   petals.instanceMatrix.needsUpdate=true
  }
  env.lee.resonate(groups,k*env.level,t,env.still,preview)
  return true
 }
 function replay(){
  if(!groups?.length)return false
  armed=true;start=null
  return true
 }
 return {reset,prepare,markers,frame,replay}
}
