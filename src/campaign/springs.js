import {footing} from './alpine.js'

const {min,max,sin,hypot,floor,PI}=Math

// La hauteur théorique ne tient pas compte des corniches triangulées ni
// des joints partagés. Indexer seulement les deux sols de la chute.
function bed(t){
 const bank=t.bank,faces=bank?.faces||bank?.bed
 if(!faces||!bank.geo)return (x,z)=>t.H(x,z)
 const p=bank.geo.attributes.position.array
 const rows=[]
 for(const i of faces){
  const a=p[i+2],b=p[i+5],c=p[i+8]
  const end=floor((max(a,b,c)-t.z+2)*6)
  for(let j=floor((min(a,b,c)-t.z+2)*6);j<=end;j++)(rows[j]??=[]).push(i)
 }
 return (x,z)=>footing(p,rows[floor((z-t.z+2)*6)]||[],x,z)?.y
}

// Remonter de la vasque jusqu'à la première épaule accessible. Un col
// derrière une crête ne peut pas alimenter le cours d'eau par les airs.
export function springBed(m,water,to){
 const mountain=bed(m),pool=water&&bed(water)
 const height=(x,z)=>mountain(x,z)??pool?.(x,z)
 const root=m.geo?.root||m,peak=m.geo?.peak||.65
 const ux=root.x-to.x,uz=root.z-to.z,L=hypot(ux,uz)
 const dx=ux/L,dz=uz/L
 const limit=m.f===6?.37:peak*(m.wind?.58:m.gorge?.69:.64)
 const run=L-(m.wind?.66:.51)
 const n=max(12,Math.ceil(run/.043))
 const path=[]
 let bottom=-.006
 for(let i=0;i<=n;i++){
  const f=i/n,u=f*run,bend=.064*sin(f*7)*sin(PI*f)
  const x=to.x+dx*u+dz*bend,z=to.z+dz*u-dx*bend
  const ground=height(x,z)
  if(ground==null||ground>limit+.095||bottom>.01&&bottom-ground>.086)break
  bottom=max(bottom,ground+.026)
  const radius=(m.gorge?.116:.086)+.052*(1-f)+.011*sin(14*f)
  path.push({x,y:bottom,z,radius,ground})
  if(bottom>=limit)break
 }
 return {path,height,dx,dz}
}

// Petit filet de fonte sans lac. Partir sous la calotte et s'arrêter
// sur le premier replat, avant de rejoindre un autre versant.
export function meltBed(m,angle,short){
 const height=bed(m),root=m.geo?.root||m
 const dx=-sin(angle),dz=-Math.cos(angle)
 const path=[]
 for(let i=0;i<32;i++){
  const r=.54+i*.035,x=root.x-dx*r,z=root.z-dz*r
  const ground=height(x,z)
  if(ground==null||ground<.05)break
  if(!path.length&&ground>m.geo.peak*.68)continue
  const last=path.at(-1)
  if(last&&ground>last.y+.006)break
  const y=min(last?.y??Infinity,ground+.022)
  path.push({x,y,z,ground,radius:(short?.048:.069)*(.95+.09*sin(i))})
  if(path.length>=(short?9:24))break
 }
 return {path:path.reverse(),height,dx,dz}
}

// Les lèvres suivent la pierre et rentrent légèrement dans le talus.
export function edgeHeight(height,x,z,y){
 const rock=height(x,z)
 return rock==null?y-.023:min(y+.034,max(y-.075,rock+.008))
}
