// Courbes continues autour des terres voisines. Un lac intérieur garde sa rive.
import {DIRS,key} from '../game/hex.js'
import {terrain} from './lessons.js'

const tau=Math.PI*2,D=Math.sqrt(12)
const corner=(x,z,a)=>[x+2*Math.cos(a),z+2*Math.sin(a)]
const code=([x,z])=>Math.round(x*100)+','+Math.round(z*100)
export function borders(cells){
 const sites=new Set(cells.map(p=>key(p.q,p.r))),edges=new Map(),loops=[]
 for(const {q,r} of cells){
  const x=D*(q+r/2),z=3*r
  DIRS.forEach(([u,v],i)=>{
   if(sites.has(key(q+u,r+v)))return
   const a=-i*tau/6,p=corner(x,z,a-tau/12),end=corner(x,z,a+tau/12)
   edges.set(code(p),{p,end})
  })
 }
 while(edges.size){
  let e=edges.values().next().value
  const ring=[]
  while(e){
   edges.delete(code(e.p));ring.push(e.p)
   e=edges.get(code(e.end))
  }
  loops.push(ring)
 }
 return loops
}
export function promiseLabel(id,closes){
 const bonus=closes.reduce((a,b)=>a+b.bonus,0)
 if(closes.length>1)return closes.length+' régions seront closes · +'+bonus+' pts'
 const c=closes[0]
 if(!c)return ''
 return (terrain(id)[c.family]||'Terres')+' · Fermeture de '+c.cells.length+(c.cells.length===1?' terre':' terres')+' · +'+bonus+' pt'+(bonus>1?'s':'')
}
function contour(ctx,loop,project){
 const points=loop.map(([x,z])=>project(x,.21,z))
 const [x,y]=points[0],[u,v]=points.at(-1)
 ctx.moveTo((x+u)/2,(y+v)/2)
 for(let i=0;i<points.length;i++){
  const [a,b]=points[i],[c,d]=points[(i+1)%points.length]
  ctx.quadraticCurveTo(a,b,(a+c)/2,(b+d)/2)
 }
 ctx.closePath()
}
export function shine(canvas,vector){
 let rings,edges
 function select(preview){
  rings=preview?.closes.map(c=>borders(c.cells))||[]
  edges=preview?.edges.filter(e=>e.pts>0)||[]
  if(!rings.length&&!edges.length)canvas.hidden=true
 }
 select(null)
 function frame(camera,cv,time,still,ghost){
  if(!ghost||(!rings.length&&!edges.length)){canvas.hidden=true;return}
  const {width:w,height:h}=cv.getBoundingClientRect(),k=Math.min(devicePixelRatio,2)
  if(canvas.width!==Math.round(w*k)||canvas.height!==Math.round(h*k)){
   canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)
  }
  canvas.hidden=false
  const ctx=canvas.getContext('2d')
  ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,w,h)
  function project(x,y,z){
   vector.set(x,y,z).project(camera)
   return [(1+vector.x)*w/2,(1-vector.y)*h/2]
  }
  const t=still?0:time
  ctx.save()
  for(const loops of rings){
   ctx.beginPath()
   for(const loop of loops)contour(ctx,loop,project)
   ctx.fillStyle='rgba(255,215,100,.115)';ctx.fill('evenodd')
   ctx.strokeStyle='#4d371e72';ctx.lineWidth=3.6;ctx.stroke()
   ctx.strokeStyle='#ffdc87';ctx.lineWidth=1.65;ctx.stroke()
   ctx.save();ctx.setLineDash([12,58]);ctx.lineDashOffset=-32*t
   ctx.strokeStyle='#fff9d8';ctx.shadowBlur=6*k;ctx.shadowColor='#ffe285';ctx.stroke();ctx.restore()
  }
  for(const e of edges){
   const f=.48+.11*Math.sin(t*2.7),[x,y]=project(ghost.x+(D*(e.q+e.r/2)-ghost.x)*f,.24,ghost.z+(3*e.r-ghost.z)*f)
   const light=ctx.createRadialGradient(x,y,0,x,y,10)
   light.addColorStop(0,'#e1fff4');light.addColorStop(.21,'#acfcd6af');light.addColorStop(1,'#93ffda00')
   ctx.fillStyle=light;ctx.fillRect(x-10,y-10,20,20)
  }
  ctx.restore()
 }
 return {select,frame}
}
