import {DIRS,key} from '../game/hex.js'
const {abs,min,max,sqrt,hypot,sin,PI}=Math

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

// Chaque demi-méandre est une cubique. En traversant une case on garde
// une tangente commune au centre, et la normale du côté au raccord suivant.
// Les reflets, le courant et le lit empruntent les mêmes échantillons.
export function streamBed(t,ends,noise){
 const targets=t.outlet?[...ends,t.outlet]:ends
 const arms=targets.map(to=>{
  const factor=to===t.outlet||to.spring?1:.5
  const x=(to.x-t.x)*factor,z=(to.z-t.z)*factor,L=hypot(x,z)
  return {to,x,z,L,nx:x/L,nz:z/L}
 })
 for(const a of arms){
  const {to,x,z,L,nx,nz}=a,other=arms.length===2?arms.find(b=>b!==a):null
  const tx=nx-(other?.nx||0),tz=nz-(other?.nz||0)
  // Couper légèrement l’intérieur du virage pour arrondir la rive concave.
  const inset=other&&!t.outlet&&!ends.some(b=>b.spring)?.20:0
  const mx=inset*(nx+(other?.nx||0)),mz=inset*(nz+(other?.nz||0))
  const s=.38*L/hypot(tx,tz)
  const bend=to===t.outlet?to.bend:(inset&&hypot(mx,mz)>.1?.05:.14)*sin(t.x+1.6*t.z+2*nx+nz)
  const points=a.points=[],segments=a.segments=[]
  for(let i=0;i<=16;i++){
   const u=i/16,v=1-u,c=3*v*v*u*s,d=u*u*(u+1.86*v),w=bend*sin(PI*u)**2
   const p={x:t.x+(v*v*v+3*v*v*u)*mx+c*tx+d*x-w*nz,z:t.z+(v*v*v+3*v*v*u)*mz+c*tz+d*z+w*nx}
   const last=points.at(-1)
   if(last){
    const dx=p.x-last.x,dz=p.z-last.z
    segments.push({x:last.x,z:last.z,dx,dz,inv:1/(dx*dx+dz*dz)})
   }
   points.push(p)
  }
 }
 function distance(x,z){
  const width=.38+.038*sin(1.45*x+1.2*z)+.073*noise(1.13*x,1.13*z)+.018*noise(3*x,3*z)
  let d=10
  for(const a of arms){
   let best=Infinity
   for(const p of a.segments){
    const u=x-p.x,v=z-p.z,k=max(0,min(1,(u*p.dx+v*p.dz)*p.inv))
    best=min(best,(u-k*p.dx)**2+(v-k*p.dz)**2)
   }
   const progress=max(0,min(1,((x-t.x)*a.nx+(z-t.z)*a.nz)/a.L))
   const spread=a.to===t.outlet?.24:a.to.waterKind==='lake'?.29:0
   const bank=sqrt(best)-width-spread*progress**2
   d=arms.length>2?union(d,bank):min(d,bank)
  }
  return d
 }
 return {arms,distance,signature:targets.map(p=>[p.x,p.z,p.waterKind].join(',')).join('|')}
}
