// Les positions de la roche et du sol sont définitives seulement en fin de
// tuile. Attendre les derniers éboulis avant d'enraciner les arbres du massif.
const tree=/^(Bois35|Sapin-|Birch|Oak|Sakura|Pommier|Peuplier|Saule)/
const stone=/^(Bloc39|Roc-|MousseVent|Grotte37|Refuge87|AbriCorniche|Pas87|TourVent|Menhir|Aiguille39)/
const {min,max,abs,cos,sin,hypot}=Math

// Hauteur et pente du triangle réellement affiché, y compris sur un sol
// réutilisé depuis le cache. H seul ne tient pas compte des facettes.
export function footing(p,faces,x,z){
 for(const i of faces){
  const u=x-p[i],v=z-p[i+2]
  const ax=p[i+3]-p[i],az=p[i+5]-p[i+2],bx=p[i+6]-p[i],bz=p[i+8]-p[i+2]
  if(u<min(0,ax,bx)||u>max(0,ax,bx)||v<min(0,az,bz)||v>max(0,az,bz))continue
  const det=ax*bz-az*bx
  if(abs(det)<1e-9)continue
  const a=(u*bz-v*bx)/det,b=(v*ax-u*az)/det
  if(a< -1e-6||b< -1e-6||a+b>1.000001)continue
  const ay=p[i+4]-p[i+1],by=p[i+7]-p[i+1]
  return {y:p[i+1]+a*ay+b*by,slope:hypot(ay*bz-by*az,by*ax-ay*bx)/abs(det)}
 }
}

export function mountainGrove(t,lib,emit){
 const trees=[],rocks=[]
 function bounds(id){
  const g=lib[id]
  if(!g.boundingBox)g.computeBoundingBox()
  return g.boundingBox
 }
 function place(id,x,y,z,k,a=0,unfold=false){
  if(tree.test(id)){
   trees.push({id,x,z,k,a,unfold})
   return
  }
  if(stone.test(id)){
   const box=bounds(id),c=cos(a),s=sin(a)
   const top=y+box.max.y*k
   if(top>.07)rocks.push({x,z,c,s,top,x0:k*box.min.x,x1:k*box.max.x,z0:k*box.min.z,z1:k*box.max.z})
  }
  emit(id,x,y,z,k,a,unfold)
 }
 // Distance dans le repère du bloc incliné, en gardant la rotation du modèle.
 function blocked(x,y,z,r){
  for(const b of rocks){
   if(b.top<y)continue
   const u=(x-b.x)*b.c-(z-b.z)*b.s,v=(x-b.x)*b.s+(z-b.z)*b.c
   const dx=max(0,b.x0-u,u-b.x1),dz=max(0,b.z0-v,v-b.z1)
   if(dx*dx+dz*dz<r*r)return true
  }
  return false
 }
 function fit({id,k,a,unfold},p,rows,x,z){
  const base=footing(p,rows[Math.floor((z-t.z+2)*5)]||[],x,z)
  if(!base||base.slope>.82||base.y<.07)return false
  const peak=t.geo.peak,alt=base.y/peak
  if(alt>.74)return false
  // Conserver une trouée pour le lit et les pierres de la cascade.
  for(const n of t.near37)if(n.source===t&&n.springPoint){
   const {x:u,z:v}=n.springPoint,dx=t.x-u,dz=t.z-v
   const f=max(0,min(.83,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
   if(hypot(x-u-f*dx,z-v-f*dz)<.5)return false
  }
  // La silhouette dépend du dénivelé et garde la progression du Souffle.
  const box=bounds(id),h=box.max.y
  const limit=min(.59,peak*.32)*(1-.48*alt)*(1-.19*base.slope)
  const scale=limit*k/(limit+.76*k*h)
  const height=h*scale,y=base.y-min(.021,height*.06)
  if(height<.105||blocked(x,base.y-.009,z,.025+.055*scale))return false
  // Les pins maritimes ont une couronne déportée. Essayer de l'orienter
  // vers le vide quand un pan de roche touche le feuillage côté amont.
  const lean=(box.max.x+box.min.x)*.5*scale
  const radius=max(box.max.x-box.min.x,box.max.z-box.min.z)*.56*scale
  const low=y+height*(id.startsWith('Sapin')?.20:.29)
  for(const angle of abs(lean)>.025?[a,a+Math.PI,a+1.57,a-1.57]:[a]){
   const u=x+lean*cos(angle),v=z-lean*sin(angle)
   if(blocked(u,low,v,radius))continue
   let clear=true
   for(let j=0;j<8;j++){
    const dx=cos(j*Math.PI/4)*radius,dz=sin(j*Math.PI/4)*radius
    if(t.H(u+dx,v+dz)>low+.014){clear=false;break}
   }
   if(!clear)continue
   emit(id,x,y,z,scale,angle,unfold)
   return base
  }
  return false
 }
 function finish(p,onPath){
  if(!trees.length)return
  // Index éphémère des triangles par bande, seulement à la reconstruction.
  const rows=[]
  for(const i of t.bank.faces){
   const a=p[i+2],b=p[i+5],c=p[i+8]
   const end=Math.floor((max(a,b,c)-t.z+2)*5)
   for(let j=Math.floor((min(a,b,c)-t.z+2)*5);j<=end;j++)(rows[j]??=[]).push(i)
  }
  const lastRefuge=trees.length-(t.refuge?.trees||0)
  for(const [index,item] of trees.entries()){
   const {x,z}=item
   if(fit(item,p,rows,x,z))continue
   const trunk=t.trunks.find(([u,v])=>x===u&&z===v)
   const bud=t.buds?.find(b=>b.x===x&&b.z===z)
   const lot=t.lots?.find(b=>b.x===x&&b.z===z)
   // Chercher un balcon en aval, sans déplacer un autre tronc ni un sentier.
   const dir=Math.atan2(z-t.z,x-t.x)
   let found=false
   for(let i=0;i<10;i++){
    const a=dir+((i%5)-2)*.82,r=i<5?.31:.58
    const u=x+r*cos(a),v=z+r*sin(a)
    if(hypot(u-t.x,v-t.z)>1.63||onPath?.(u,v)||t.trunks.some(([tx,tz])=>hypot(u-tx,v-tz)<.27))continue
    if(t.H(u,v)>t.H(x,z)+.06)continue
    const base=fit(item,p,rows,u,v)
    if(!base)continue
    if(trunk){trunk[0]=u;trunk[1]=v}
    for(const entry of [bud,lot])if(entry)Object.assign(entry,{x:u,z:v,y:base.y})
    found=true
    break
   }
   if(found)continue
   if(trunk)t.trunks.splice(t.trunks.indexOf(trunk),1)
   if(bud)t.buds.splice(t.buds.indexOf(bud),1)
   if(lot)t.lots.splice(t.lots.indexOf(lot),1)
   if(index>=lastRefuge)t.refuge.trees--
  }
 }
 return {place,finish}
}
