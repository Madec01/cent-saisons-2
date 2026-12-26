// Les allées mènent dans une maison. À la première rafale, remonter ces
// chemins depuis tous les seuils en même temps. Les habitants n'ont plus
// qu'à suivre le prochain embranchement, même au milieu d'un pont courbe.
export function shelters(paths){
 const queue=[]
 for(const path of paths){
  const porch=path[0]
  if(!porch?.porch)continue
  porch.refuge=0
  queue.push(porch)
 }
 for(let i=0;i<queue.length;i++){
  const p=queue[i]
  for(const q of p.links){
   const distance=p.refuge+Math.max(.001,Math.hypot(p.x-q.x,p.z-q.z))
   if(q.refuge<=distance)continue
   q.refuge=distance
   q.homeward=p
   queue.push(q)
  }
 }
}

// Chercher au pied d'une vraie haie ou sous un auvent. La destination est
// choisie une fois par averse et respecte les clôtures et l'habitat de l'espèce.
export function findCover(tile,homes,x,z,index,valid){
 const {cos,sin,hypot}=Math
 let best=Infinity,goal=null
 function seek(u,v,radius){
  if(hypot(x-u,z-v)-radius>best)return
  const heading=Math.atan2(z-v,x-u)+.28*sin(2.4*index)
  for(let i=0;i<12;i++){
   const a=heading+Math.ceil(i/2)*(i%2?.524:-.524)
   const tx=u+radius*cos(a),tz=v+radius*sin(a),d=hypot(tx-x,tz-z)
   if(d<best&&valid(tx,tz)){
    best=d
    goal={x:tx,z:tz,shelter:true}
   }
  }
 }
 for(const t of [tile,...tile.near37])for(const [u,v] of t.trunks)seek(u,v,.21)
 for(const h of homes)if(hypot(x-h.x,z-h.z)<3)seek(h.x,h.z,.3*h.size+.08)
 return goal
}

// L'impulsion se déplace le long des falaises. Une petite crête vient
// mourir au contact de la pierre, puis quelques gouttes retombent côté mer.
// Une seule passe instanciée, sans création d'objets à chaque image.
export function breakers({tiles,reefs,batch,stamp,motion,stone,froth,weather,rise}){
 const {sin,cos,PI,max,min,atan2}=Math
 const sites=[]
 function add(x,z,nx,nz,r){
  if(sites.some(a=>(a.x-x)**2+(a.z-z)**2<.56))return
  const phase=x*1.67+z*.74,period=3.72+.67*sin(phase*.29)
  sites.push({x,z,nx,nz,r,angle:atan2(nx,nz),phase,period})
 }
 for(const t of tiles)for(const edge of t.edges){
  const p=edge.samples[9]
  if(!p.isCliff39&&p.cliff<.52)continue
  add(p.x+p.dx+.12*p.nx,p.z+p.dz+.12*p.nz,p.nx,p.nz,.24+.11*p.cliff)
 }
 for(const {x,z,r} of reefs)if(r>.12)add(x-.75*r,z-.2*r,-.97,-.24,min(.38,r+.12))
 if(!sites.length)return
 // Répartir le budget entre les côtes sur les îles très découpées.
 const stride=Math.ceil(sites.length/26)
 const selected=sites.filter((_,i)=>!(i%stride))
 const spray=batch(stone,froth,selected.length*21)
 spray.name='Déferlantes'
 motion.push(time=>{
  const strength=weather.storm
  spray.visible=strength>.02
  if(!spray.visible)return
  let count=0
  for(const {x,z,nx,nz,r,angle,phase,period} of selected){
   const t=(time+phase+100*period)%period
   if(t>2.46)continue
   const power=strength*rise(x,z,.96)*(.84+.16*sin(time-t+phase))
   if(power<=0)continue
   for(let j=-4;j<=4;j++){
    const u=(t-.019*j*j)/1.83
    if(u<=0||u>=1)continue
    const a=sin(PI*u),w=power*r*a*(1-.027*j*j)
    const s=j*r*.31,d=.069+.84*max(0,1-1.65*u)**2+.028*sin(phase+j*7)
    stamp(spray,count++,x+nx*d+nz*s,-.033+.022*a*power,z+nz*d-nx*s,
     w*.28,w*.12,w*.15,0,angle+.15*sin(j))
   }
   for(let j=0;j<12;j++){
    const u=(t-.81-.021*j)/(.61+.23*cos(j*16+phase))
    if(u<=0||u>=1)continue
    const d=.071+r*u*(.66+.48*cos(j*6.8+phase)),s=r*sin(j*27+phase)*(.63+.52*u)
    const h=r*power*(.81+.47*cos(j*2.6))*4*u*(1-u),w=r*.056*power*sin(PI*u)
    stamp(spray,count++,x+nx*d+nz*s,-.032+h,z+nz*d-nx*s,w,w*(1.22+1.3*(1-u)),w)
   }
  }
  spray.count=count
  spray.instanceMatrix.needsUpdate=true
 })
}
