// Une arête partagée appartient à l’intérieur des terres. Les sommets sont
// entiers sur cette grille, même pour les anses, chenaux et lacs fermés.
export function outline(tiles){
 const shores=new Map()
 const corners=[[1,-1],[1,1],[0,2],[-1,1],[-1,-1],[0,-2]]
 for(const {q,r} of tiles){
  const ring=corners.map(([x,y])=>[x+2*q+r,y+3*r])
  ring.forEach((a,i)=>{
   const b=ring[(i+1)%6]
   if(!shores.delete([b,a].join()))shores.set([a,b].join(),[a,b])
  })
 }
 const edges=new Map([...shores.values()].map(([a,b])=>[a.join(),b]))
 const loops=[]
 while(edges.size){
  let a=edges.keys().next().value
  const loop=[]
  while(edges.has(a)){
   const b=edges.get(a)
   edges.delete(a)
   loop.push([b[0]*Math.sqrt(3),b[1]])
   a=b.join()
  }
  loops.push(loop)
 }
 return loops
}

// Les côtes sont adoucies à l’échelle de la plume, sans effacer les criques.
export function coastline(tiles,size){
 const loops=outline(tiles),all=loops.flat()
 const axis=i=>{
  const v=all.map(p=>p[i]),a=Math.min(...v),b=Math.max(...v)
  return [(a+b)/2,b-a]
 }
 const [cx,w]=axis(0),[cy,h]=axis(1),k=size/Math.max(w,h)
 const at=(x,y)=>[(x-cx)*k,(y-cy)*k]
 const paths=loops.map(loop=>{
  const p=[]
  loop.forEach(([x,y],i)=>{
   const [u,v]=loop[(i+1)%loop.length],[a,b]=loop[(i+loop.length-1)%loop.length]
   for(let j=0;j<9;j++){
    const t=j/9,m=(1-t)**2/2,n=t*t/2
    const [xx,yy]=at(x+(a-x)*m+(u-x)*n,y+(b-y)*m+(v-y)*n)
    p.push([xx+size*.0075*Math.sin((yy*.25+xx*.11)*250/size),yy+size*.0058*Math.cos((xx*.39-yy*.13)*250/size)])
   }
  })
  return [...p,p[0]]
 })
 return {paths,symbols:tiles.map(({q,r,family})=>[...at((q*2+r)*Math.sqrt(3),3*r),family,k])}
}

// Chaque mouillage garde son profil entre deux visites. La forme de la
// campagne libre prend le relais dès la première pose.
export function wildCoast(seed,id){
 const phase=(seed*.0037+id*57.17)%(2*Math.PI)
 const path=[]
 for(let i=0;i<144;i++){
  const a=i*Math.PI/72
  const r=2.08+.31*Math.cos(2*a+phase)+.27*Math.sin(3*a+phase*3)
   +.19*Math.sin(5*a+id*4)+.097*Math.sin(8*a-phase)+.06*Math.sin(13*a+phase)+.04*Math.sin(23*a+id)
  path.push([r*Math.cos(a),r*Math.sin(a)])
 }
 path.push(path[0])
 return {paths:[path],symbols:[]}
}

// Distance signée au rivage. La règle pair-impair conserve les anses,
// les terres disjointes et les chenaux intérieurs sur la miniature.
export function shoreDistance(paths){
 const edges=[]
 for(const loop of paths)for(let i=1;i<loop.length;i++){
  const [x,y]=loop[i-1],[u,v]=loop[i],dx=u-x,dy=v-y
  if(dx||dy)edges.push({x,y,v,dx,dy,inv:1/(dx*dx+dy*dy)})
 }
 return (a,b)=>{
  let inside=false,best=Infinity
  for(const {x,y,v,dx,dy,inv} of edges){
   if((y>b)!==(v>b)&&a<x+(b-y)*dx/dy)inside=!inside
   const t=Math.max(0,Math.min(1,((a-x)*dx+(b-y)*dy)*inv))
   const du=a-x-t*dx,dv=b-y-t*dy
   best=Math.min(best,du*du+dv*dv)
  }
  return (inside?1:-1)*Math.sqrt(best)
 }
}
