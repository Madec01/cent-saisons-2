// Ne retenir que les faces sèches intérieures. La dernière couronne et toutes
// les jonctions restent calculées avec le relief réel des voisins du tour.
export function groundCache(){
 const plots=new Map()
 function get(t,adjacent,hills,season,dry,outgoing,enabled){
  const key=t.q+','+t.r
  if(!enabled||outgoing||t.dormant||t.rim||t.legend||t.f===5||t.aprons||t.berths||
     t.f===4||t.f===7||adjacent.some(n=>n?.f===4||n?.f===7)){
   plots.delete(key);return null
  }
  const signature=[t.f,t.wind,t.opal,t.gorge,season,dry,...adjacent.map(n=>n?.dry?"dry"+n.f:n?.f),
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
 return {get,finish,clear:()=>plots.clear()}
}
