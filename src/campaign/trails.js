import {DIRS,key} from '../game/hex.js'

// Réseau visuel seulement. Les points des sentiers restent calculés par les règles.
function cost(t){
 if(t.ruin||t.lagoon37||t.crop36==='riz')return Infinity
 switch(t.f){
  case 2:case 3:return 1
  case 8:case 10:case 11:return 1.24
  case 5:return 1.42
  case 1:return 1.65
  case 6:case 9:return 2.45
  case 4:return t.bridge?1.3:Infinity
  default:return Infinity
 }
}

// Chaque bourg rejoint le réseau existant au moindre coût. Une connexion peut
// emprunter un pont dans son axe, jamais couper le lit d'une rivière.
export function linkVillages(map){
 const towns=[...map.values()].filter(t=>t.f===2)
 if(towns.length<2)return
 const connected=new Set()
 for(const town of towns){
  if(connected.has(town))continue
  const queue=new Map([[town,0]]),parent=new Map(),seen=new Set()
  let end
  while(queue.size){
   let a,dist=Infinity
   for(const [t,value] of queue)if(value<dist){a=t;dist=value}
   if(connected.has(a)){end=a;break}
   queue.delete(a);seen.add(a)
   for(const [dq,dr] of DIRS){
    const b=map.get(key(a.q+dq,a.r+dr))
    if(!b||seen.has(b)||a.bridge&&!a.bridge.includes(b)||b.bridge&&!b.bridge.includes(a))continue
    const weight=cost(b)
    if(!Number.isFinite(weight))continue
    const next=dist+(a.roads?.includes(b) ? .66 : 1)*weight
    if(next>=(queue.get(b)??Infinity))continue
    queue.set(b,next);parent.set(b,a)
   }
  }
  connected.add(town)
  while(end&&parent.has(end)){
   const prev=parent.get(end)
   for(const [a,b] of [[prev,end],[end,prev]]){
    connected.add(a)
    if(a.bridge)continue
    a.trails??=new Set()
    a.trails.add(b)
    if(!a.roads?.includes(b))(a.roads??=[]).push(b)
   }
   end=prev
  }
 }
}

// Les deux rives de la même arête partagent un passage et une tangente.
// Les bras du sentier arrivent à la perpendiculaire de la limite, sans coude.
export function crossing(t,n,random){
 const flip=t.q<n.q||t.q===n.q&&t.r<n.r?1:-1
 const offset=n.bridge?0:flip*(random(t.q+n.q+21,t.r+n.r+74)-.5)*.216
 return {x:(t.x+n.x)*.5+(n.z-t.z)*offset,z:(t.z+n.z)*.5-(n.x-t.x)*offset}
}
// Le chemin contourne le milieu d’une parcelle. La tangente commune aux deux
// demi-courbes évite de dessiner un angle au point de passage.
export function countryBend(t,center,random){
 if(t.f===2||t.trails?.size!==2)return center
 const [a,b]=[...t.trails],p=crossing(t,a,random),q=crossing(t,b,random)
 const length=Math.hypot(q.x-p.x,q.z-p.z)
 const ux=(q.x-p.x)/length,uz=(q.z-p.z)/length
 const midX=(p.x+q.x)/2,midZ=(p.z+q.z)/2
 const seed=random(t.q+713,t.r-53)
 const offset=(seed>.5?1:-1)*(.48+.43*Math.abs(seed-.5))
 const turn=Math.hypot(midX-t.x,midZ-t.z)>.52
 const x=turn?t.x*.55+midX*.45:midX+uz*offset
 const z=turn?t.z*.55+midZ*.45:midZ-ux*offset
 return {x,z,ux,uz}
}
export function trailNodes(t,n,center,random){
 const end=crossing(t,n,random)
 const dx=end.x-center.x,dz=end.z-center.z
 const seed=random(t.q+31*n.q+127,t.r+43*n.r+557)
 const bend=(seed>.5?1:-1)*(.31+.21*Math.abs(seed-.5))
 const side=(n.z-t.z)/Math.sqrt(12),front=(n.x-t.x)/Math.sqrt(12)
 const dir=dx*center.ux+dz*center.uz>0?1:-1
 const ax=center.ux===undefined?dx*.33+side*bend:dir*center.ux*.65
 const az=center.uz===undefined?dz*.33-front*bend:dir*center.uz*.65
 const nodes=[]
 for(let i=0;i<=24;i++){
  const u=i/24,v=1-u
  const weave=Math.sin(Math.PI*u*2)*.036*Math.sin(Math.PI*u)**2
  const a=u*u*u+3*v*u*u
  const lead=3*u*v*v,tail=3*u*u*v
  nodes.push({x:center.x+dx*a+ax*lead-front*.55*tail+side*weave,
              z:center.z+dz*a+az*lead-side*.55*tail-front*weave})
 }
 return nodes
}
