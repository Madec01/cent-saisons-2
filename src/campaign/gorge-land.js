// Terres des Gorges. Les hauteurs ne dépendent jamais de la saison ni du tour.
import {clearing} from './landscape.js'
const {cos,sin,abs,hypot,max,min,floor,PI}=Math
const ease=v=>v<0?0:v>1?1:v*v*(3-2*v)
export const isGorge=id=>id>=13&&id<=18
export const gorgeNames=['Falaise d’ocre','Cédraie','Village de corniche','Vallée fleurie','Torrent','Champ de safran','Colline','Source','Lande','Grève de grès','Abricotiers','Pâturage']
export const gorgeGrass=[
 ['9dc780','94be76','a6c985'],['a6b26f','abb876','b8ba7a'],
 ['b7b76c','a2ae72','c0ac65'],['d8e6e2','e9f1ed','cfdeda']]
export const gorgeSoils=[
 ['749d7e','659577','9b976a','c8dbdf'],['9ea361','a99a60','b18651','d3dcdb'],
 ['e9b579','e5ad76','e7a46d','e6d4bb'],['98b979','99a859','c29449','d7e2e5'],
 ['afc876','b3ba78','cbad63','d5e0dc']]
export const gorgeForecast=[
 ['rain','clear','clouds','clear'],['clear','clouds','clear','rain'],
 ['fog','clear','rain','clouds'],['snow','clear','clouds','snow']]
export const gorgeCap=f=>f===0?1:f===2?.52:f===6?.69:f===1?.4:0
export const gorgeCliff=['9a9655','e4ad70','bf704b','d38b57','a9513c','694039']

// Sommets tabulaires, talus en gradins et gorges entre deux plateaux.
// Les deux versants partagent les mêmes coordonnées pour la faille.
export function mesas(mount,links,x,z,base,noise){
 const u=x+.19*noise(1.63*x,z*1.63),v=z+.23*noise(1.61*z,x*1.61+5)
 let crest=0
 for(const {x:X,z:Z,geo:{root,spurs,peak,shape}} of mount){
  const axis=spurs[0],k=1/Math.sqrt(axis.l2),a=u-root.x,b=v-root.z
  const p=(a*axis.dx+b*axis.dz)*k,q=(a*axis.dz-b*axis.dx)*k+.07*sin(p*5)
  const d=hypot((shape===1?.58:shape===2?.86:.72)*p,q)+.094*noise(5*u,5*v)+.069*sin(4*p-1.7*q)
  const notch=ease(p/.84)*ease((.58-abs(q-.2*sin(p*3)))/.38)
  const step=.19*ease((2.29-d)/1.36)+.23*ease((1.38-d)/.47)+.18*ease((1.08-d)/.66)+.4*ease((.88-d)/.51)-.155*notch
  const shoulder=(shape===2?.84:.68)*ease((.62-hypot(p+.48,q-(shape===3?-.79:.81)))/.32)
  crest=max(crest,peak*max(step,shoulder)*ease((2.72-hypot(u-X,v-Z))/1.23))
 }
 for(const {p,dx,dz,len,bend,saddle} of links){
  const k=min(1,max(0,((u-p.x)*dx+(v-p.z)*dz)/len)),s=sin(PI*k)
  const d=abs((u-p.x)*dz-(v-p.z)*dx+bend*s)
  const wall=ease((1.12-d)/.35)*(.44+.56*ease((d-.11)/.34))
  crest=max(crest,saddle*wall*ease(2*s))
 }
 return max(base,crest+ease(crest/.4)*(.071*noise(4*x,4*z)+.045*sin(3*u+v)))
}

// Les rues montent de la place aux terrasses. Retour au sol partagé avant
// les bords. La vallée reste plane au milieu pour les animaux et les ruines.
export function gorgeGrade(t,x,z,h,margin,noise){
 const a=x-t.x,b=z-t.z,s=ease(margin(a,b)/.61)
 if(!s)return h
 if(t.f===2){
  const d=-b+.28*sin(.77*t.x)*a
  return h+s*(.155*ease((d+.14)/.59)+.168*ease((d-.65)/.36))
 }
 const ridge=abs(a+.32*sin(1.8*b+t.x))+.23*noise(x,z)
 return h+s*.31*ease((ridge-.53)/.75)
}

const layers=['a34e38','b76043','ca7954','d48b5e','ecad72']
export function gorgeSurface(x,y,z,slope,j,season,h,noise){
 if(y<.075||y<.28&&slope<.102)return h
 const seam=noise(x*1.82,z*1.82)
 // Les versants sous la première corniche gardent leur couvert. Le grès
 // apparaît uniquement sur les ruptures de pente et les hautes parois.
 if(slope<.071+.05*seam+.092*ease((.66-y)/.28)){
  if(season===3){
   // La neige accroche les replats abrités, le vent découvre les nez de grès.
   const pocket=seam+.18*sin(4*x-1.6*z)+.14*cos(8*z+3*x)+.44*noise(4.3*x,4.3*z)
   if(y<.36+.14*seam||pocket>.34&&slope<.034&&y<1.38)return j<.6?'dee9e8':'cedfe2'
  }
  if(season!==3&&(y<.66||seam>.09))return gorgeGrass[season][floor(3*j)]
 }
 const stratum=sin(16*y+.93*sin(.7*x+.46*z)+.72*seam)+.48*sin(33*y+.4*z)
 return layers[min(4,max(0,floor(1.98+1.35*stratum+j)))]
}

export function gorgeHabitat(t,{hash,sample,margin,onPath,place,closeup,season,noise,cover}){
 const {x:X,z:Z,f,H}=t
 if(t.ruin||![0,1,2,3,4,6,9,11].includes(f))return
 if(f===0){
  const {x,z}=t.geo.root
  closeup(gorgeNames[f],x,H(x,z)-.39,z,5.4,.51)
 }else if([1,2,3,4,9].includes(f))closeup(gorgeNames[f],X,.33,Z,4.36,.51)
 if(f===2)return
 const alpine=f===0||f===6
 for(let i=0;i<(alpine?79:f===3?104:33);i++){
  const [x,z]=sample(i)
  if(margin(x-X,z-Z)<.15||onPath(x,z))continue
  const h=H(x,z),k=.51+.55*hash(i+719)
  if(h<.05||f===9&&cover(x,z)<.31)continue
  if(alpine||f===9||f===4){
   if(noise(x*2,z*2)<.08||alpine&&h<.27||h>1.3)continue
   place('Bloc39Gres',x,z,k*(alpine?1.46:.77),i,-.084*k)
  }else if(!clearing(t,x,z,noise)&&noise(x*1.47,z*1.47)>.082&&season!==3){
   place(season===2?'BouquetGorgeOr':'BouquetGorge',x,z,k,i)
  }
 }
}
