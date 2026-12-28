// La variation vient du terrain. Refaire le plateau ou changer de saison
// ne déplace ni les clairières ni les lignes de culture.
const {sin,cos,hypot,atan2}=Math

// Rangs parallèles aux courbes de niveau, à partir de la première parcelle
// qui touche le relief. Une seule trame sert aux champs contigus, aux rigoles
// et aux déplacements des ouvriers. La première terrasse de riz est en bas.
export function furrows(fields,neighbours,flatAngle){
 const start=fields[0]
 let dx=0,dz=0
 for(const field of fields){
  for(const a of neighbours){
   if(a.f!==0&&a.f!==6)continue
   const x=a.x-field.x,z=a.z-field.z
   if(x*x+z*z>12.01)continue
   const weight=a.f===0?1:.6
   dx+=weight*x;dz+=weight*z
  }
  if(hypot(dx,dz)>.1)break
 }
 const sloped=hypot(dx,dz)>.1
 const angle=!sloped?flatAngle:start.wind?atan2(dx,-dz):atan2(dz,dx)
 const ca=cos(angle),sa=sin(angle)
 const height=sloped&&!start.wind?.165:0
 const bend=v=>height*(1-cos(v*1.25))
 // L'axe transversal pointe vers le haut du versant.
 const point=(i,j)=>{
  const v=.103*j,u=.174*i+bend(v)
  return {x:start.x+u*ca-v*sa,z:start.z+u*sa+v*ca}
 }
 const along=(x,z)=>(z-start.z)*ca-(x-start.x)*sa
 const column=(x,z)=>((x-start.x)*ca+(z-start.z)*sa-bend(along(x,z)))/.174
 function follow(a,b,u){
  const x=a.x+(b.x-a.x)*u,z=a.z+(b.z-a.z)*u
  if(height===0)return {x,z}
  const d=bend(along(x,z))-(1-u)*bend(along(a.x,a.z))-u*bend(along(b.x,b.z))
  return {x:x+ca*d,z:z+sa*d}
 }
 return {angle,point,along,column,follow,signature:[start.x,start.z,angle,height]}
}

// Les prés s'ouvrent en nappes, les touffes hautes sur leurs marges.
// Le creux décentré et l'irrégularité évitent une pelouse circulaire par case.
export function clearing(t,x,z,noise){
 const dx=x-t.x,dz=z-t.z
 const d=t.f===11?hypot(dx,dz):hypot(dx+.34*sin(t.z*1.7+1),.87*dz+.24*sin(t.x*1.8))
 return d+.35*noise(x*1.56,z*1.56)<(t.f===11?1.01:.84)
}

// Laisse de mer, galets et oyats occupent les mêmes bancs de sable,
// y compris lorsqu'une plage se prolonge sur une tuile voisine.
export function strand(x,z,noise){
 return noise(.94*x+3,.94*z-6)+.17*sin(3.42*x+1.94*z+1.49*noise(x,z))
}

// Les petites colonies suivent les normales des deux berges. On contrôle
// la distance au vrai lit pour ne jamais traverser un méandre ou une cale.
export function bankside(t,hash,noise,margin,onPath,place,winter){
 const {x:X,z:Z,H,water}=t
 for(const arm of t.stream.arms){
  for(let i=1;i<arm.points.length-1;i+=2){
   const a=arm.points[i-1],b=arm.points[i+1],p=arm.points[i]
   const dx=b.x-a.x,dz=b.z-a.z,len=hypot(dx,dz)
   if(len<.001)continue
   for(const side of [-1,1]){
    const nx=-dz*side/len,nz=dx*side/len
    const seed=61000+i*4+side
    // Les lisières alternent entre des rives nues et des roselières.
    const patch=noise(p.x*1.17+nx,p.z*1.17+nz)
    if(patch<-.09||hash(seed+3)>.76)continue
    const d=t.stream.width(p.x,p.z)+.09+.12*hash(seed)
    const x=p.x+d*nx,z=p.z+d*nz
    if(margin(x-X,z-Z)<.17||onPath(x,z))continue
    const depth=water(x,z)
    if(depth<.02||depth>.24)continue
    const h=H(x,z)
    if(h<.013||h>.176)continue
    if(winter||patch<.033){
     if(hash(seed+1)<.59)place(t.wind?'GaletsVent':t.opal?'Bloc39Opale1':'Roc-02',x,z,t.wind?.67:.23+.23*hash(seed+2),i,-.020)
     continue
    }
    if(h<.13&&patch>.086&&hash(seed+12)>.84){
     const angle=atan2(-nx,-nz)
     place('ProcheRacines',x,z,.93,angle,-.014)
     if(h>.063&&hash(seed+16)>.55)place(t.wind?'Bois35Erable':t.gorge?'Bois35Olivier':t.opal?'Bois35PinMaritimeOpale':'Saule',x,z,.64,angle,-.025)
     continue
    }
    const model=t.opal&&depth<.1?'SalicorneOpale':t.wind&&depth>.11?'Touffe39HautesHerbes':i%4===1?'Roseaux':'Massette37'
    place(model,x,z,.56+.42*hash(seed+1),atan2(nx,nz),-.012)
   }
  }
 }
}

// Les taches de sécheresse débordent sur les bords des terrains voisins.
// Portée inférieure au second anneau, avec les mêmes poids de part et d’autre.
export function dryCover(patches,x,z,noise){
 let weight=0
 for(const a of patches){
  const dx=x-a.x,dz=z-a.z,r2=dx*dx+dz*dz
  if(r2>=6.76)continue
  const w=Math.min(1,(2.6-Math.sqrt(r2))/2.08)
  weight+=w*w*(3-2*w)
 }
 if(!weight)return 0
 const cloud=noise(.94*x+17,.94*z-6),tufts=noise(2.38*x,2.38*z+11)
 const blend=Math.max(0,Math.min(1,weight+.54*cloud+.29*tufts))
 return Math.min(1,weight*3)*blend*blend*(3-2*blend)*(.86+.21*tufts)
}
