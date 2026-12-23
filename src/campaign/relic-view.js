import * as T from '../../vendor/three.module.min.js'
import {relics} from './relics.js'

// Un même maillage sert pour le paysage et les planches du livre.
const geometries=new Map()
function shape(id){
 if(!geometries.has(id)){
  const [points,groups]=relics[id],verts=[],colors=[]
  for(const [hex,indices] of groups){
   const color=new T.Color('#'+hex)
   for(const i of indices){
    verts.push(points[3*i]/1000,points[3*i+1]/1000,points[3*i+2]/1000)
    colors.push(color.r,color.g,color.b)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.computeVertexNormals()
  geometries.set(id,geo)
 }
 return geometries.get(id)
}
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.65,emissive:0x976726})
const glow=new T.MeshBasicMaterial({color:0xffe98a,side:T.DoubleSide})
const diamond=new T.OctahedronGeometry(.066)
export function placeRelics(items,{theatre,cell,motion,riseAt,view}){
 const nodes=[]
 for(const item of items){
  const pos=cell(item.q,item.r,0)
  const o=new T.Mesh(shape(item.id),material)
  o.name='Brindelune · '+item.id
  o.userData.item=item
  const base=item.id==='key'?1.68:item.id==='seed'?1.06:1.73
  o.position.set(pos.x,base,pos.z)
  const group=new T.Group()
  group.add(o)
  const lights=[]
  for(let i=0;i<4;i++){
   const star=new T.Mesh(diamond,glow)
   group.add(star);lights.push(star)
  }
  theatre.add(group);nodes.push(o)
  const phase=items.indexOf(item)*2
  motion.push(time=>{
   const t=time+phase,{yaw,span}=view()
   o.position.y=base+.072*Math.sin(t*1.6)
   o.rotation.set(-.56,yaw+.33*Math.sin(t*.8),item.id==='key'?-.46:.14,'YXZ')
   o.scale.setScalar(Math.min(.72,.39+span*.016)*riseAt(pos.x,pos.z,.35))
   lights.forEach((s,i)=>{
    const a=1.57*i+t*.7,radius=o.scale.x*1.1
    s.position.set(pos.x+Math.cos(a)*radius,o.position.y+Math.sin(a*2.5)*radius*.76,pos.z+Math.sin(a)*radius*.8)
    const k=(.54+.43*Math.cos(t*2.8+3*i))*o.scale.x*2
    s.scale.set(k,1.9*k,k)
   })
  })
 }
 return nodes
}

// Projection orthographique des faces dans le livre. Pas de second contexte WebGL.
export function illustration(id,spin=false){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 canvas.width=canvas.height=420
 canvas.setAttribute('aria-hidden','true')
 const geo=shape(id),{position,color}=geo.attributes
 let yaw=id==='house'?-.5:-.32
 function draw(){
  const m=new T.Matrix4().makeRotationY(yaw)
  m.premultiply(new T.Matrix4().makeRotationX(id==='house'?.33:.19))
  m.premultiply(new T.Matrix4().makeRotationZ(id==='key'?-.58:id==='house'?0:.12))
  const faces=[],light=new T.Vector3(-.5,.85,.7).normalize()
  for(let i=0;i<position.count;i+=3){
   const [a,b,c]=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(position,i+j).applyMatrix4(m))
   const n=new T.Triangle(a,b,c).getNormal(new T.Vector3())
   if(n.z<0)n.negate()
   const shade=new T.Color().fromBufferAttribute(color,i).multiplyScalar(.57+.6*Math.max(0,n.dot(light)))
   faces.push({a,b,c,z:a.z+b.z+c.z,fill:shade.getStyle()})
  }
  ctx.resetTransform();ctx.clearRect(0,0,420,420);ctx.translate(210,210)
  const size=id==='house'?159:194
  ctx.scale(size,-size);ctx.lineWidth=.004
  for(const {a,b,c,fill} of faces.sort((a,b)=>a.z-b.z)){
   ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath()
   ctx.strokeStyle=ctx.fillStyle=fill;ctx.fill();ctx.stroke()
  }
 }
 draw()
 if(spin){
  let x
  canvas.style.touchAction='pan-y'
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);x=e.clientX}
  canvas.onpointermove=e=>{
   if(!canvas.hasPointerCapture(e.pointerId))return
   yaw+=(e.clientX-x)*.025;x=e.clientX;draw()
  }
  canvas.tabIndex=0;canvas.removeAttribute('aria-hidden')
  canvas.setAttribute('aria-label','Tourner l’objet avec les flèches gauche et droite')
  canvas.onkeydown=e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key)){yaw+=e.key==='ArrowRight'?.4:-.4;draw();e.preventDefault()}
  }
 }
 return canvas
}
