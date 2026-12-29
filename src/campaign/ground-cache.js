// Chaque sol garde ses six secteurs. Les façades côté mer, les chemins et
// le décor restent indépendants. Aucun ancien plateau dans le cache.
function footprint(t,adjacent,hills,season,dry,body,faces){
 const key=a=>a&&[a.q,a.r]
 const rows=[t.f,t.wind,t.opal,t.gorge,season,dry,faces,t.ruin,t.portal37?.dx,t.portal37?.dz,
  adjacent.map(n=>n&&[n.f,n.dry,n.waterKind,n.inlet?.name,n.lagoon37===t,n.outlet?.x,n.outlet?.z]),hills.map(key),
  t.crop36,t.furrow?.signature,t.inlet?.name,t.inlet?.width,t.inlet?.sides,
  t.waterKind,!!body?.fedBy,t.stream?.signature,t.springPoint?.x,t.springPoint?.z,
  key(t.lagoon37),t.lagoon37?.inlet?.name,key(t.dryPass?.a),key(t.dryPass?.b)]
 // Un seuil peut se déplacer en amont d'une pose. Seule la partie du
 // profil qui entre dans ce sol intervient dans son empreinte.
 if(t.pool)rows.push(t.pool.protectedBeds.map(key))
 for(const cut of t.canyon||[])rows.push(cut.borders.map(key),cut.beds.map(key),
  cut.nearby.map(a=>[a.x,a.z,a.dx,a.dz,a.l,a.s,a.high,a.end]))
 return JSON.stringify(rows)
}
export function groundCache(){
 const plots=new Map()
 function get(t,adjacent,hills,season,dry,outgoing,enabled,body,joints,faces){
  const key=t.q+','+t.r
  // Le retrait des berges dépend du maillage du tour précédent.
  if(!enabled||outgoing||t.dormant||t.legend||t.aprons||t.berths||t.oldBed||t.flood43||t.landscape){
   plots.delete(key);return null
  }
  const signature=footprint(t,adjacent,hills,season,dry,body,faces)
  const shore=[]
  for(const s of t.shore)shore.push(s.x,s.z,s.dx,s.dz,s.cliff,s.bluff41,s.cap,s.isCliff39)
  const prior=plots.get(key)
  if(prior?.signature===signature&&prior.shore.length===shore.length&&shore.every((v,i)=>v===prior.shore[i])&&
     (!joints||prior.seams.every(([id,x,y,z,shared])=>{
      const v=joints.get(id)
      return !v ? !shared : v[0]===x&&v[1]===y&&v[2]===z
     })))return prior
  const entry={signature,shore,seams:[],sectors:[],ready:false}
  plots.set(key,entry)
  return entry
 }
 function finish(entry){
  if(entry)entry.ready=true
 }
 function retain(map){
  for(const [key,entry] of plots)if(!map.has(key)||(!entry.ready&&entry.sectors.length))plots.delete(key)
 }
 return {get,finish,retain,clear:()=>plots.clear()}
}

// Les indices changent quand un secteur ou une route le précède. Conserver
// des décalages relatifs, y compris pour les surfaces d'eau intercalées.
export function storeSector(entry,positions,colors,bank,cuts,base,first,uv,cut,rim){
 const faces=bank.faces||bank.bed
 entry.sectors.push({
  positions:new Float32Array(positions.slice(base)),colors:new Float32Array(colors.slice(base)),
  faces:faces?.slice(first).map(i=>i-base),
  water:bank.waterUV.slice(uv).map((v,i)=>i%3?v:v-base/3*2),
  cuts:cuts.slice(cut),rim
 })
}
export function reuseSector(block,positions,colors,bank,cuts){
 const base=positions.length,faces=bank.faces||bank.bed
 if(faces)for(const offset of block.faces)faces.push(offset+base)
 const water=block.water
 for(let i=0;i<water.length;i+=3)bank.waterUV.push(water[i]+base/3*2,water[i+1],water[i+2])
 for(const v of block.cuts)cuts.push(v)
 const end=base+block.positions.length
 for(let i=base;i<end;i++){
  positions.push(block.positions[i-base])
  colors.push(block.colors[i-base])
 }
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
