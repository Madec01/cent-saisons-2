import * as T from '../../vendor/three.module.min.js'
const {min,max,sin,cos,PI}=Math
const point=(x,z)=>new T.Vector3(x,0,z)
const world=p=>point(p.x,p.z)
export const jetty=p=>world(p).addScaledVector(point(sin(p.angle),cos(p.angle)),1.71*p.r)
export const anchor=(layout,port)=>port?jetty(layout.points[port-1]):layout.launch.clone()

// Un graphe de visibilité autour des récifs. Les arcs sont échantillonnés
// à distance constante pour que le cap change sans accélérer dans les virages.
export function route(layout,port,id){
 const {points,reefs}=layout,coast=points[id-1],centre=world(coast)
 const start=anchor(layout,port),end=jetty(coast)
 const land=[...points,...reefs].map(p=>({p:world(p),r:p.r*1.2+.22}))
 const clear=(a,b)=>land.every(({p,r})=>{
  const dir=b.clone().sub(a)
  const k=min(1,max(0,p.clone().sub(a).dot(dir)/max(.0001,dir.lengthSq())))
  return a.clone().addScaledVector(dir,k).distanceTo(p)>=r
 })
 const nodes=[start]
 for(const {p,r} of land)for(let i=0;i<16;i++){
  const a=PI*i/8
  nodes.push(p.clone().addScaledVector(point(sin(a),cos(a)),r+.36))
 }
 function leg(from,to){
  if(clear(from,to))return [to]
  const all=[from,to,...nodes],best=all.map(()=>Infinity),via=[],done=new Set()
  best[0]=0
  while(!done.has(1)){
   let k=-1
   for(let i=0;i<all.length;i++)if(!done.has(i)&&best[i]<(k<0?Infinity:best[k]))k=i
   if(k<0)throw Error('Mouillage inaccessible')
   done.add(k)
   for(let j=1;j<all.length;j++){
    const length=best[k]+all[k].distanceTo(all[j])
    if(length<best[j]&&clear(all[k],all[j])){best[j]=length;via[j]=k}
   }
  }
  const path=[]
  for(let i=1;i;i=via[i])path.unshift(all[i])
  return path
 }
 const stops=[start],forward=end.clone().sub(centre).normalize()
 function add(p){stops.push(...leg(stops.at(-1),p))}
 // En revenant à la même escale, le voilier fait un tour de l’île.
 if(port===id){
  for(let j=1;j<8;j++){
   const a=coast.angle+PI*j/4
   const stop=centre.clone().addScaledVector(point(sin(a),cos(a)),1.57*coast.r)
   if(clear(stop,stop))add(stop)
  }
 }
 const approach=end.clone().addScaledVector(forward,1.52)
 if(start.distanceTo(approach)>1.5&&clear(approach,end))add(approach)
 add(end)
 const path=new T.CatmullRomCurve3(stops)
 // Un virage très court après un long bord peut mordre sur un écueil.
 if(path.getSpacedPoints(90).every(v=>land.every(({p,r})=>p.distanceTo(v)>r-.24)))return path
 path.curveType='catmullrom';path.tension=.11
 return path
}
