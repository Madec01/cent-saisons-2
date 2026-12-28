// Ne retenir que les faces sèches intérieures. La dernière couronne et toutes
// les jonctions restent calculées avec le relief réel des voisins du tour.
export function groundCache(){
 const plots=new Map()
 function get(t,adjacent,hills,season,dry,outgoing,enabled){
  const key=t.q+','+t.r
  if(!enabled||t.dryPass||t.canyon||outgoing||t.dormant||t.rim||t.legend||t.f===5||t.aprons||t.berths||
     t.f===4||t.f===7||adjacent.some(n=>n?.f===4||n?.f===7)){
   plots.delete(key);return null
  }
  const signature=[t.f,t.wind,t.opal,t.gorge,season,dry,t.portal37?.dx,t.portal37?.dz,...adjacent.map(n=>n?.dry?"dry"+n.f:n?.f),
   ...hills.map(n=>n.q+':'+n.r)].join('/')
  const shore=[]
  for(const s of t.shore)shore.push(s.x,s.z,s.dx,s.dz,s.cliff,s.bluff41,s.cap,s.isCliff39)
  const prior=plots.get(key)
  if(prior?.signature===signature&&prior.shore.length===shore.length&&shore.every((v,i)=>v===prior.shore[i])){
   prior.index=0
   return prior
  }
  const entry={signature,shore,positions:[],colors:[],index:0,ready:false}
  plots.set(key,entry)
  return entry
 }
 function finish(entry){
  if(!entry||entry.ready)return
  entry.positions=new Float32Array(entry.positions)
  entry.colors=new Float32Array(entry.colors)
  entry.ready=true
 }
 function retain(map){
  for(const key of plots.keys())if(!map.has(key))plots.delete(key)
 }
 return {get,finish,retain,clear:()=>plots.clear()}
}

// Les deux lectures du rivage se font avant puis après déplacement de la
// côte. Conserver l’ordre des points, y compris les ex æquo aux coutures.
export function indexShore(t){
 if(t.shore.length<16)return null
 const bins=Array.from({length:64},()=>[])
 for(const p of t.shore){
  const u=p.x-t.x+4,v=p.z-t.z+4
  const x0=Math.max(0,Math.floor(u+Math.min(-.855,p.dx-.801)))
  const z0=Math.max(0,Math.floor(v+Math.min(-.855,p.dz-.801)))
  const x1=Math.min(7,Math.floor(u+Math.max(.855,p.dx+.801)))
  const z1=Math.min(7,Math.floor(v+Math.max(.855,p.dz+.801)))
  for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)bins[i+8*j].push(p)
 }
 return bins
}
export function localShore(t,x,z){
 if(!t.coastBins)return t.shore
 const i=Math.floor(x-t.x+4),j=Math.floor(z-t.z+4)
 return i<0||i>7||j<0||j>7?t.shore:t.coastBins[i+8*j]
}

// Triangle sans index, comme dans les lots de terrain. Le produit vectoriel
// est arrondi avant normalisation comme dans les attributs Float32 de Three.
export function faceNormals(p){
 const normals=new Float32Array(p.length)
 for(let i=0;i<p.length;i+=9){
  const u=p[i+6]-p[i+3],v=p[i+7]-p[i+4],w=p[i+8]-p[i+5]
  const a=p[i]-p[i+3],b=p[i+1]-p[i+4],c=p[i+2]-p[i+5]
  const x=Math.fround(v*c-w*b),y=Math.fround(w*a-u*c),z=Math.fround(u*b-v*a)
  const scale=1/(Math.sqrt(x*x+y*y+z*z)||1)
  normals[i]=normals[i+3]=normals[i+6]=x*scale
  normals[i+1]=normals[i+4]=normals[i+7]=y*scale
  normals[i+2]=normals[i+5]=normals[i+8]=z*scale
 }
 return normals
}
