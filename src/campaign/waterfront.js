import {DIRS,key} from '../game/hex.js'
const {abs,min,max,sqrt,hypot,sin}=Math

// Le village choisit ses quais sur le contour des terres. Un bras de mer
// prolonge la rade, même si sa case a désormais un fond et des berges.
export function planHarbour(map,water,outline,groups){
 const towns=[...groups].filter(group=>group[0].f===2&&group.length>1)
 if(!towns.length)return
 const marine=t=>t.inlet||water.get(key(t.q,t.r))?.exit35
 let land=map
 if(towns.some(group=>group.some(t=>t.near37.some(marine)))){
  land=new Map()
  for(const [id,t] of map)if(!marine(t)){
   const {q,r,f,x,z}=t
   land.set(id,{q,r,f,x,z})
  }
  outline(land)
 }
 function faces(t){
  const coast=land.get(key(t.q,t.r))
  return Object.entries(coast.border).map(([k,edge])=>({k,nz:edge.samples[9].nz}))
   .sort((a,b)=>b.nz-a.nz)
 }
 function site(t,{k},pier){
  if(t.border[k])return t.border[k].samples[9]
  const [u,v]=DIRS[5-k],bay=map.get(key(t.q+u,t.r+v))
  const x=(t.x+bay.x)/2,z=(t.z+bay.z)/2,len=hypot(x-t.x,z-t.z)
  const berth={x,z,dx:0,dz:0,nx:(x-t.x)/len,nz:(z-t.z)/len,beacon:!pier}
  ;(bay.berths??=[]).push(berth)
  if(pier)(t.aprons??=[]).push(berth)
  return berth
 }
 for(const group of towns){
  const town=group.find(t=>faces(t).length>=2)
  if(!town)continue
  const [port,beacon]=faces(town)
  town.port=site(town,port,true)
  town.beacon=site(town,beacon,false)
  const dock=group.find(t=>t!==town&&faces(t).length)
  if(dock)dock.marketDock=site(dock,faces(dock)[0],true)
 }
}

// Une anse en pente douce sous le tablier, élargie vers le large.
export function slipway(a,x,z){
 const u=(x-a.x)*a.nx+(z-a.z)*a.nz,v=(z-a.z)*a.nx-(x-a.x)*a.nz
 if(a.beacon)return hypot(v,max(0,.83-u,u-1.72))-.60
 return hypot(v,max(0,.64-u,u-1.72))-.60-.12*min(1,max(0,u))
}

function union(a,b){
 const overlap=max(0,.21-abs(a-b))
 return min(a,b)-overlap*overlap/.84
}
export function harbourBed(berths,x,z,d){
 for(const a of berths)d=union(d,slipway(a,x,z))
 return d
}

// Déplacement et pente sont évalués dans le même repère des deux côtés
// d'une frontière. Une pose en aval ne redessine pas le cours en amont.
function meander(x,z,dx,dz){
 const sign=(abs(dx)>abs(dz)?dx:dz)<0?-1:1
 const along=sign*(x*dx+z*dz),across=sign*(z*dx-x*dz)
 const a=.87*along+.63*across+1.14,b=1.47*along-.58*across+.32
 return {offset:sign*(.55*sin(a)+.21*sin(b)),slope:.48*Math.cos(a)+.31*Math.cos(b)}
}

// Un champ fixe à deux échelles creuse les anses de façon asymétrique.
export function streamWidth(x,z,noise){
 const hollow=max(0,noise(.66*x+11,.66*z-3)+.04)
 return max(.212,min(.415,.242+.036*sin(1.58*x+.94*z)+.115*noise(1.35*x,1.35*z)+.045*noise(4*x,4*z)+.64*hollow*hollow))
}

// Deux cubiques par traversée, avec des tangentes communes au milieu
// et aux raccords. Source, pont, lac et sortie en mer gardent leurs ancrages.
export function streamBed(t,ends,noise){
 const targets=t.outlet?[...ends,t.outlet]:ends
 const arms=targets.map(to=>{
  const factor=to===t.outlet||to.spring?1:.5
  const x=(to.x-t.x)*factor,z=(to.z-t.z)*factor,L=hypot(x,z)
  return {to,x,z,L,nx:x/L,nz:z/L}
 })
 for(const a of arms){
  const {to,x,z,L,nx,nz}=a,other=arms.length===2?arms.find(b=>b!==a):null
  const tx=nx-(other?.nx||0),tz=nz-(other?.nz||0),norm=hypot(tx,tz)||1
  const dx=tx/norm,dz=tz/norm
  const straight=other?max(0,-nx*other.nx-nz*other.nz):0
  const center=meander(t.x,t.z,dx,dz),rim=meander(t.x+x,t.z+z,nx,nz)
  const inset=other&&!t.bridge?.27:0
  const offset=t.bridge?0:straight*center.offset
  const mx=inset*(nx+(other?.nx||0))-offset*dz
  const mz=inset*(nz+(other?.nz||0))+offset*dx
  const tilt=straight*(t.bridge?.22:1)*center.slope
  const free=to!==t.outlet&&!to.spring&&(!to.waterKind||to.waterKind==='river')
  const e=free?.81*rim.offset:0,slope=free?.75*rim.slope:0
  const ex=x-e*nz,ez=z+e*nx
  if(free)a.seam={x:t.x+ex,z:t.z+ez,dx:(nx-slope*nz)/hypot(1,slope),dz:(nz+slope*nx)/hypot(1,slope)}
  const points=a.points=[],segments=a.segments=[]
  for(let i=0;i<=16;i++){
   const u=i/16,v=1-u,c=3*v*v*u*.39*L,d=3*v*u*u*.35*L
   const start=v*v*(1+2*u),end=u*u*(1+2*v)
   const p={x:t.x+start*mx+c*(dx-tilt*dz)+end*ex-d*(nx-slope*nz),
            z:t.z+start*mz+c*(dz+tilt*dx)+end*ez-d*(nz+slope*nx)}
   const last=points.at(-1)
   if(last){
    const dx=p.x-last.x,dz=p.z-last.z
    segments.push({x:last.x,z:last.z,dx,dz,inv:1/(dx*dx+dz*dz)})
   }
   points.push(p)
  }
 }
 const ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k)
 // Respecter les accès aux ponts, les quais et les chenaux des marais.
 function clearance(x,z){
  let k=1
  for(const n of t.pool.protectedBeds)k*=ease((hypot(n.x-x,n.z-z)-2.01)/.86)
  return k
 }
 function gorge(x,z){
  if(!t.pool)return 0
  let k=0
  for(const a of t.canyon||[])for(const v of a.beds)k=max(k,ease((3.45-hypot(x-v.x,z-v.z))/2.17))
  return k*clearance(x,z)
 }
 function basin(x,z){
  if(!t.pool)return 0
  return t.pool.strength*clearance(x,z)*ease((1.21-hypot(x-t.pool.x,z-t.pool.z)+.16*noise(x*2,z*2))/.88)
 }
 const width=(x,z)=>{
  const w=streamWidth(x,z,noise)
  return t.pool?w+gorge(x,z)*(min(.218,w*.77)-w)+.395*basin(x,z):w
 }
 function distance(x,z){
  const radius=width(x,z)
  let d=10
  for(const a of arms){
   let best=Infinity
   for(const p of a.segments){
    const u=x-p.x,v=z-p.z,k=max(0,min(1,(u*p.dx+v*p.dz)*p.inv))
    best=min(best,(u-k*p.dx)**2+(v-k*p.dz)**2)
   }
   const axial=(x-t.x)*a.nx+(z-t.z)*a.nz
   // Au raccord, la normale à la tangente commune mesure les deux rives.
   // Le segment le plus proche peut appartenir à la case voisine.
   if(a.seam&&axial>a.L-.22){
    const s=a.seam,side=(x-s.x)*s.dz-(z-s.z)*s.dx
    const f=max(0,(a.L-axial)/.22)
    best=side*side+(best-side*side)*f*f*(3-2*f)
   }
   const progress=max(0,min(1,axial/a.L))
   const spread=a.to===t.outlet?.32+.14*noise(x*1.6,z*1.6):a.to.waterKind==='lake'?.29:0
   const bank=sqrt(best)-radius-spread*progress*progress*(2-progress)
   d=arms.length>2?union(d,bank):min(d,bank)
  }
  return d
 }
 return {arms,distance,width,basin,gorge,signature:(t.bridge?'pont|':'')+targets.map(p=>[p.x,p.z,p.waterKind].join(',')).join('|')}
}
