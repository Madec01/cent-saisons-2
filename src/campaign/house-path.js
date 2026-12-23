// Rayon du toit enneigé et marge pour le roulis des pattes. La pointe
// de la cheminée monte plus haut que les volets, y compris au toucher.
const {abs,ceil,floor,hypot,min,max}=Math
const clearance=.34
const tree=/^(Bois35|Sakura|Pommier|Peuplier|Saule|Sapin-|Birch|Oak|Meleze)/
const soft=/^(Culture36|Fleurs|Boutons|Bouquet|Corolles|Touffe|Oyat|Roseaux|Fougere|Bruyere|Ajonc|Massette|Passerelle422|Tablier)/

// Deux étages pour les grands arbres. Les triangles qui coupent le plan
// de séparation appartiennent aux deux volumes, branches inclinées incluses.
const shapes=new WeakMap()
function bounds(geometry,split){
 if(shapes.has(geometry))return shapes.get(geometry)
 if(!geometry.boundingBox)geometry.computeBoundingBox()
 const {min:lo,max:hi}=geometry.boundingBox
 let boxes=[{lo,hi}]
 if(split&&hi.y>.64){
  const pos=geometry.attributes.position,index=geometry.index,cut=hi.y*.66
  boxes=[0,1].map(()=>({lo:{x:Infinity,y:Infinity,z:Infinity},hi:{x:-Infinity,y:-Infinity,z:-Infinity}}))
  for(let i=0;i<(index?.count??pos.count);i+=3){
   const a=index?index.getX(i):i,b=index?index.getX(i+1):i+1,c=index?index.getX(i+2):i+2
   const bottom=min(pos.getY(a),pos.getY(b),pos.getY(c)),top=max(pos.getY(a),pos.getY(b),pos.getY(c))
   for(let j=Number(bottom>cut);j<=Number(top>=cut);j++){
    const {lo,hi}=boxes[j]
    lo.y=min(lo.y,bottom);hi.y=max(hi.y,top)
    lo.x=min(lo.x,pos.getX(a),pos.getX(b),pos.getX(c))
    lo.z=min(lo.z,pos.getZ(a),pos.getZ(b),pos.getZ(c))
    hi.x=max(hi.x,pos.getX(a),pos.getX(b),pos.getX(c))
    hi.z=max(hi.z,pos.getZ(a),pos.getZ(b),pos.getZ(c))
   }
  }
 }
 shapes.set(geometry,boxes)
 return boxes
}

export function obstacles(tiles,meshes,props=[]){
 const cells=new Map(),key=(x,z)=>floor(x)*256+floor(z)
 function add(x,z,w,d,bottom=-Infinity,top=Infinity,step=false){
  const box={x,z,w,d,bottom,top,step}
  for(let i=floor(x-w-.5);i<=x+w+.5;i++)for(let j=floor(z-d-.5);j<=z+d+.5;j++){
   const k=key(i,j)
   if(!cells.has(k))cells.set(k,[])
   cells.get(k).push(box)
  }
 }
 for(const p of props)add(p.x,p.z,p.r,p.r,-Infinity,(p.y??0)+.38)
 for(const t of tiles){
  if(t.legend){
   for(const s of [-1,1])add(t.x+s,t.z-.79,.38,.38,-Infinity,t.H(t.x+s,t.z-.79)+1.05)
  }else{
   for(const [x,z] of t.trunks||[])add(x,z,.055,.055,-Infinity,(t.H?.(x,z)??0)+.72)
   for(const p of t.sites311?.lots||t.lots||[])add(p.x,p.z,p.rad,p.rad,-Infinity,(t.H?.(p.x,p.z)??0)+.55)
  }
 }
 // Les matrices des lots du terrain comprennent la taille et la rotation
 // réelles des murets, rochers, clôtures, ruches, toits et arbres.
 for(const mesh of meshes){
  if(!mesh.isInstancedMesh||soft.test(mesh.name))continue
  const boxes=bounds(mesh.geometry,tree.test(mesh.name)),m=mesh.instanceMatrix.array
  const step=/^(Roc-|Bloc39|Ecueil)/.test(mesh.name)
  for(let i=0;i<mesh.count*16;i+=16)for(const {lo,hi} of boxes){
   const u=(hi.x+lo.x)/2,v=(hi.y+lo.y)/2,w=(hi.z+lo.z)/2
   const a=(hi.x-lo.x)/2,b=(hi.y-lo.y)/2,c=(hi.z-lo.z)/2
   const mid=k=>m[i+12+k]+m[i+k]*u+m[i+4+k]*v+m[i+8+k]*w
   const half=k=>abs(m[i+k])*a+abs(m[i+4+k])*b+abs(m[i+8+k])*c
   const y=mid(1),h=half(1)
   if(y+h>.025)add(mid(0),mid(2),half(0),half(2),y-h,y+h,step)
  }
 }
 function floorAt(x,z,y){
  const candidates=cells.get(key(x,z))
  if(!candidates)return y
  let height=y
  for(const p of candidates){
   if(p.top<y+.012||p.bottom>y+.8)continue
   const a=max(0,abs(p.x-x)-p.w),b=max(0,abs(p.z-z)-p.d)
   if(a*a+b*b>=clearance*clearance)continue
   if(!p.step||p.top>y+.145)return Infinity
   height=max(height,p.top+.01)
  }
  if(height>y)for(const p of candidates){
   if(p.bottom<=y+.8||p.bottom>height+.8)continue
   if(abs(p.x-x)<p.w+clearance&&abs(p.z-z)<p.d+clearance)return Infinity
  }
  return height
 }
 const blocked=(x,z,y)=>floorAt(x,z,y)>y
 blocked.floorAt=floorAt
 blocked.above=(x,z,y)=>{
  const candidates=cells.get(key(x,z))
  if(!candidates)return y
  for(const p of candidates){
   const a=max(0,abs(p.x-x)-p.w),b=max(0,abs(p.z-z)-p.d)
   if(a*a+b*b<.375**2)y=max(y,p.top)
  }
  return y
 }
 return blocked
}

// Recherche A* locale sur le relief. Une halte inaccessible est écartée.
// La maison peut faire quelques pas sur l'eau pour contourner une falaise.
export function plan(from,to,groundAt,blocked,arrival=false){
 const step=.18,cache=new Map(),queue=[]
 const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
 const direct=distance(from,to)
 const limit=direct+4.8
 function sample(x,z){
  const h=groundAt(x,z)?.H(x,z)??0,y=h<.042?.09:h
  const foot=blocked.floorAt(x,z,y)
  if(!Number.isFinite(foot))return null
  return {x,z,y:foot,level:y,water:h<.042,cost:Infinity}
 }
 function point(i,j){
  const id=i*1024+j
  if(!cache.has(id)){
   const v=sample(from.x+i*step,from.z+j*step)
   if(v){v.i=i;v.j=j}
   cache.set(id,v)
  }
  return cache.get(id)
 }
 function push(p,prev,cost){
  p.cost=cost;p.prev=prev
  const item={p,f:cost+distance(p,to)}
  let k=queue.length
  while(k>0){
   const up=(k-1)>>1
   if(queue[up].f<=item.f)break
   queue[k]=queue[up];k=up
  }
  queue[k]=item
 }
 function pop(){
  const p=queue[0].p,tail=queue.pop()
  if(queue.length){
   let i=0
   while(i*2+1<queue.length){
    let j=i*2+1
    if(j+1<queue.length&&queue[j+1].f<queue[j].f)j++
    if(queue[j].f>=tail.f)break
    queue[i]=queue[j];i=j
   }
   queue[i]=tail
  }
  return p
 }
 function edge(a,b,output){
  const n=ceil(distance(a,b)/.07)
  let prev=a,cost=0
  for(let j=1;j<=n;j++){
   const q=j===n?b:sample(a.x+(b.x-a.x)*j/n,a.z+(b.z-a.z)*j/n)
   if(!q||abs(q.level-prev.level)>.101)return Infinity
   cost+=distance(prev,q)*(q.water&&!arrival?2.45:1)+abs(q.y-prev.y)*1.6
   if(output)output.push(q)
   prev=q
  }
  return cost
 }
 const start=point(0,0),end=sample(to.x,to.z)
 if(!start||!end||direct<.001)return null
 push(start,null,0)
 let last
 while(queue.length&&cache.size<3600){
  const a=pop()
  if(a.closed)continue
  a.closed=true
  if(distance(a,to)<step*1.65&&edge(a,end)<Infinity){last=a;break}
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const b=point(a.i+i,a.j+j)
   if(!b||b.closed||distance(b,from)+distance(b,to)>limit||b.cost<=a.cost+distance(a,b))continue
   const cost=a.cost+edge(a,b)
   if(cost<b.cost)push(b,a,cost)
  }
 }
 if(!last)return null
 const path=[end]
 for(let p=last;p;p=p.prev)path.push(p)
 path.reverse()
 // Raccourcis uniquement si le segment entier est dégagé et de coût comparable.
 const points=[start]
 for(let i=0;i<path.length-1;){
  let j=min(path.length-1,i+12)
  while(j>i+1){
   const endCost=path[j]===end?last.cost+edge(last,end):path[j].cost
   if(edge(path[i],path[j])<=(endCost-path[i].cost)*1.06)break
   j--
  }
  edge(path[i],path[j],points)
  i=j
 }
 // Lever les pattes avant une petite pierre et redescendre progressivement.
 for(let i=1;i<points.length;i++){
  const p=points[i],a=points[i-1]
  p.y=max(p.y,a.y-distance(a,p)*.68)
 }
 for(let i=points.length-2;i>=0;i--){
  const p=points[i],b=points[i+1]
  p.y=max(p.y,b.y-distance(b,p)*.68)
 }
 let length=0
 for(let i=0;i<points.length;i++){
  if(blocked(points[i].x,points[i].z,points[i].y))return null
  if(i)length+=distance(points[i-1],points[i])
  points[i].at=length
 }
 return {points,length}
}

// Quand une ceinture de bois ferme le passage, les marches d’étoiles
// passent au-dessus du relief. Le départ et l’arrivée se font à la verticale
// sur des seuils vérifiés, sans couper les branches voisines.
export function stars(from,to,via,groundAt,blocked,day){
 const points=[],targets=via?[via,to]:[to]
 let start=from,view,length=0
 for(const end of targets){
  const dx=end.x-start.x,dz=end.z-start.z,d=hypot(dx,dz)
  if(d<.1)return null
  const n=ceil(d/.065),bend=Math.sin(day*2.4)*min(.46,d*.14)
  for(let i=points.length?1:0;i<=n;i++){
   const k=i/n,offset=bend*Math.sin(Math.PI*k)
   const x=start.x+k*dx-offset*dz/d,z=start.z+k*dz+offset*dx/d
   const level=max(.04,groundAt(x,z)?.H(x,z)??0)
   let y=blocked.above(x,z,level)
   for(let j=0;j<6;j++){
    const u=x+.3*Math.sin(j*Math.PI/3),v=z+.3*Math.cos(j*Math.PI/3)
    y=max(y,(groundAt(u,v)?.H(u,v)??0)+.07)
   }
   const prev=points.at(-1)
   if(prev)length+=hypot(x-prev.x,z-prev.z)
   points.push({x,y:y+.13,z,at:length,sky:true,level})
  }
  if(end===via)view=points.length-1
  start=end
 }
 // Le toit doit pouvoir monter librement à chaque extrémité.
 if(blocked.above(from.x,from.z,from.y)>from.y+.02||blocked.above(to.x,to.z,to.y)>to.y+.02)return null
 for(let i=1;i<points.length;i++){
  const p=points[i],a=points[i-1]
  p.y=max(p.y,a.y-.64*(p.at-a.at))
 }
 for(let i=points.length-2;i>=0;i--){
  const p=points[i],b=points[i+1]
  p.y=max(p.y,b.y-.64*(b.at-p.at))
 }
 if(points.some(p=>blocked(p.x,p.z,p.y)))return null
 const first=points[0],last=points.at(-1)
 const up=max(2,ceil((first.y-from.y)/.075)),down=max(2,ceil((last.y-to.y)/.075))
 const lift=Array.from({length:up},(_,i)=>({...first,y:from.y+(first.y-from.y)*i/up}))
 for(let i=1;i<=down;i++)points.push({...last,y:last.y+(to.y-last.y)*i/down})
 return {points:lift.concat(points),length,view:view===undefined?undefined:view+up,sky:true}
}
