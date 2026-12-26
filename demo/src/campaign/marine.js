// Un même circuit pour les trois visiteurs, décalés d'un tiers de tour.
// Les centres des hexagones jouables incluent les cases d’aperçu. On garde
// deux unités pour le rayon de chaque tuile et 1,23 pour les nageoires,
// les sauts du groupe et la gîte du bateau. Recalcul à chaque reconstruction.
export function seaLane(cells,reefs){
 const xs=cells.map(c=>c.x),zs=cells.map(c=>c.z)
 const x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2
 const distance=p=>Math.hypot(p.x-x,p.z-z)
 const radius=Math.max(...cells.map(p=>distance(p)+2),...reefs.map(p=>distance(p)+p.r))+1.23
 function at(sec,phase,lateral=0){
  const turn=phase*2*Math.PI+sec*.94/radius
  return {x:x+Math.sin(turn)*(radius+lateral),z:z+Math.cos(turn)*(radius+lateral),yaw:turn+Math.PI/2}
 }
 return {at,radius}
}
