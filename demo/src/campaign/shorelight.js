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

// Chaque riposte reste ancrée aux coordonnées du paysage, y compris si
// l’on pivote ou zoome. Aucune géométrie persistante sur le plateau.
export function celebration(ctx,e,f,screen,unit,season,weather,dark,power){
 const {family,seed}=e
 const [x,y]=screen(e)
 const size=Math.max(9,Math.min(unit,78)),pi=Math.PI
 const snow=season===3||weather.snow>.4
 const wind=weather.storm*.4+.8
 const fade=Math.sin(pi*f)
 function glow(a,b,r,color){
  const light=ctx.createRadialGradient(a,b,0,a,b,r)
  light.addColorStop(0,color);light.addColorStop(1,color.slice(0,7)+'00')
  ctx.fillStyle=light;ctx.fillRect(a-r,b-r,2*r,2*r)
 }
 ctx.save()
 ctx.globalAlpha=Math.min(1,fade*power*(1-.27*dark))
 glow(x,y,size*1.6,'#ffeeb450')
 if(family==='water'||family==='marsh'){
  ctx.strokeStyle='#d9fff3';ctx.lineWidth=1.2
  for(const off of [0,.24])if(f>off){
   const r=size*1.34*(f-off)
   ctx.beginPath();ctx.ellipse(x,y,r,.54*r,0,0,2*pi);ctx.stroke()
  }
  if(!snow&&power>.6){
   const u=2*f-1
   ctx.translate(x+.57*size*u,y-.4*size*(1-u*u));ctx.rotate(Math.atan(1.4*u))
   ctx.fillStyle='#92c9be';ctx.beginPath();ctx.ellipse(0,0,4,1.5,0,0,2*pi)
   ctx.lineTo(-6,2);ctx.lineTo(-6,-2);ctx.fill()
  }
 }else{
  const roof=family==='hamlet',rock=family==='rock'||family==='hill'
  const color=snow?'#fffcf8':rock?'#dac9ab':family==='orchard'?'#ffdacd':season===2?'#ffad56':'#f6df83'
  for(let i=0;i<Math.round(5*power);i++){
   const a=seed+i*2.39
   const u=x+size*(Math.cos(a)*(.41+.71*f)+.44*f*wind)
   const v=y+size*(.6*Math.sin(a)-.36-f*(.7+.3*Math.cos(a))-fade*.2)
   if(roof){
    const px=x+Math.sin(a)*size*.62,py=y+Math.cos(a)*size*.43
    glow(px,py,size*.37,'#ffb649b3')
    if(i%2===0)glow(u,v,size*(.21+.32*f),'#fff7e388')
   }else if(rock)glow(u,v,size*(.15+.66*f),color+'a5')
   else{
    ctx.fillStyle=color;ctx.beginPath()
    ctx.ellipse(u,v,1.2,2.7,a+f*6,0,pi*2);ctx.fill()
    if(family==='field'||family==='meadow'){
     ctx.beginPath();ctx.ellipse(u+2,v,1.2,2.6,-a-f*6,0,pi*2);ctx.fill()
    }
   }
  }
  if((family==='forest'||rock)&&e.lead&&power>.6&&weather.storm<.5){
   for(let j=0;j<(rock?1:3);j++){
    const u=x+size*(2*f-.6)+j*10,v=y-size*(1+1.4*f)-Math.sin(j*2)*9
    const flap=3*Math.sin(f*(rock?5:21)+j)
    ctx.beginPath();ctx.moveTo(u-5,v-flap);ctx.quadraticCurveTo(u-2,v-3,u,v)
    ctx.quadraticCurveTo(u+2,v-3,u+5,v-flap)
    ctx.strokeStyle=dark>.55?'#ffeac9':'#453f30';ctx.lineWidth=1.35;ctx.stroke()
   }
  }
 }
 ctx.restore()
}

export function rootReturn(ctx,start,end,f,screen,power){
 const dx=end.x-start.x,dz=end.z-start.z,d=Math.hypot(dx,dz)||1
 ctx.save();ctx.lineCap='round'
 for(let i=0;i<16;i++){
  const u=f-i*.012
  if(u<0)break
  const spread=Math.sin(u*Math.PI)*(.38*Math.sin(10*u)+.33*Math.sin(4*u))
  const [x,y]=screen({x:start.x+u*dx-spread*dz/d,z:start.z+u*dz+spread*dx/d})
  ctx.globalAlpha=Math.min(1,power*.65*Math.sin(f*Math.PI)*(1-i/16))
  ctx.fillStyle='#ffe199';ctx.beginPath();ctx.arc(x,y,2.6-i*.1,0,2*Math.PI);ctx.fill()
 }
 ctx.restore()
}
