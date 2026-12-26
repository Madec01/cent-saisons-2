// Portée inférieure au deuxième anneau de cases. Les deux côtés d'une
// couture voient donc les mêmes dunes, y compris au sommet de trois cases.
function smooth(u){
 u=Math.min(1,Math.max(0,u))
 return u*u*(3-2*u)
}
export function beachCover(beaches,x,z,noise){
 let mass=0
 for(const beach of beaches){
  const u=x-beach.x,v=z-beach.z,r2=u*u+v*v
  if(r2>=2.7*2.7)continue
  mass+=smooth((2.7-Math.sqrt(r2))/2.1)
  if(mass>=.89)return 1
 }
 if(!mass)return 0
 // Les bancs de sable se rejoignent avant de découper la lisière.
 // Le bruit est ancré dans l'île et ne déplace ni le cœur ni les extrémités.
 const edge=.86*noise(1.13*x+15,1.13*z)+.46*noise(2.64*x,2.64*z+7)+.21*noise(6*x,6*z)
 return smooth((mass-.11)/.78+edge*4*mass*(1-mass)*smooth((.78-mass)/.24))
}
