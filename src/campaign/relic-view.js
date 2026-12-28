import * as T from '../../vendor/three.module.min.js'
import {gorgeRelics} from './gorge-relics.js'
import {relics} from './relics.js'
import {loomModels} from './loom-models.js'
import {ribbon,threadDye} from './wind-ribbons.js'
import {opaleModels} from './opale-models.js'
import {northModels} from './nord-models.js'

// Un même maillage sert pour le paysage et les planches du livre.
const geometries=new Map()
export function shape(id){
 if(!geometries.has(id)){
  const dye=threadDye(id)
  const [points,groups]=gorgeRelics[id]||relics[id]||northModels[id]||opaleModels[id]||loomModels[dye?'bobbin':id],verts=[],colors=[]
  for(const [hex,indices] of groups){
   const color=new T.Color(dye&&hex==='61ddc1'?dye:'#'+hex)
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
const lightsByItem={
 stone1:[0x67cfcc,0xffed9b],stone2:[0xff8844,0xffda73],stone3:[0x6daee3,0xe7d3ff],
 casket:[0xffd66a,0x71fff2],
 inkpot:[0x66ccff,0xd7b7ff],type:[0xffbd61,0xffeee0],mirror:[0x74ede5,0xffe6a3],
 saltCup:[0x7dffd9,0xfffcab],lid:[0xff9a5b,0xffe379],ladle:[0x94efda,0xffc48a],
 skyCompass:[0x5cd1de,0xffbc53],skyAnchor:[0x91ceff,0xffffed],needle:[0xff928d,0xf5dfaa],
 nacre:[0xb0f9f2,0xffdbec],ribbon:[0x91dbf7,0xfff9d1],bell:[0xffdc77,0x93f1d4],
 horn:[0xffe6a8,0xff9458],spool:[0xff8870,0xffea96],lantern:[0x60edfa,0xd7ffff],
 whistle:[0xfffce5,0xf5c764],bonnet:[0xffb6d5,0xffef99],pie:[0xffca53,0xfffa9d],key:[0xffe28a,0xffbb39],shutter:[0x91e1b5,0xe5f6ff],seed:[0xc3ebff,0xffffee]}
const glows=Object.fromEntries(Object.entries(lightsByItem).map(([id,colors])=>[id,colors.map(color=>new T.MeshBasicMaterial({color,side:T.DoubleSide}))]))
const leaf=new T.SphereGeometry(.062,5,4)
const ripple=new T.RingGeometry(.24,.27,24)
const diamond=new T.OctahedronGeometry(.066)
export function placeRelics(items,scene){
 const {theatre,cell,motion,riseAt,view,born}=scene
 const nodes=[]
 for(const item of items){
  if(threadDye(item.id)){nodes.push(ribbon(item,scene));continue}
  const pos=cell(item.q,item.r,0)
  const model=item.slot===undefined?item.id:'casket'
  const o=new T.Mesh(shape(model),material)
  o.name='Trouvaille · '+item.id
  o.userData.item=item
  const base=item.id==='key'?1.68:item.id==='seed'?1.06:1.73
  o.position.set(pos.x,base,pos.z)
  const group=new T.Group()
  group.add(o)
  const lights=[]
  for(let i=0;i<9;i++){
   const star=new T.Mesh(item.id==='shutter'?leaf:diamond,glows[item.id][i%2])
   group.add(star);lights.push(star)
  }
  if(model==='casket'){
   for(let i=0;i<3;i++){
    const gem=new T.Mesh(diamond,glows.casket[i%2])
    gem.position.set((i-1)*.39,.485,0)
    gem.visible=i<item.stage
    o.add(gem)
   }
  }
  if(item.id==='seed'){
   const ring=new T.Mesh(ripple,glows.seed[0])
   ring.rotation.x=-Math.PI/2
   ring.position.set(pos.x,.052,pos.z)
   group.add(ring)
   motion.push(time=>ring.scale.setScalar((1+.21*Math.sin(time*2.7))*o.scale.x*2))
  }
  theatre.add(group);nodes.push(o)
  const phase=items.indexOf(item)*2
  motion.push(time=>{
   const t=time+phase,{yaw,span,width=0}=view()
   const since=born.get(item.id)
   const age=since===undefined?4:Math.max(0,time-since)
   const u=Math.min(1,age/1.36),up=1-(1-u)**3
   const growth=riseAt(pos.x,pos.z,.35)
   o.position.y=base*up+.072*Math.sin(t*1.6)+.19*Math.sin(Math.PI*u)
   const shake=item.id==='key'?Math.sin(age*39)*Math.exp(-((age-.67)**2)/.022)*.25:0
   o.rotation.set(model==='casket'?-.18:-.56,yaw+.33*Math.sin(t*.8)+up*Math.PI*2,(item.id==='key'?-.46:.14)+shake,'YXZ')
   const size=Math.min(.72,.39+span*.016)
   const cap=width?Math.min(1,36*span/(width*size)):1
   o.scale.setScalar(size*cap*growth*up)
   lights.forEach((s,i)=>{
    const a=2.4*i+t*.7,radius=o.scale.x*1.1+.44*(1-u)
    let y=o.position.y+Math.sin(a*2.5)*radius*.76
    if(item.id==='seed'&&i%3===0)y=.075
    if(item.id==='shutter')y+=.27*Math.cos(2*t+i)
    s.position.set(pos.x+Math.cos(a)*radius,y,pos.z+Math.sin(a)*radius*.8)
    const k=cap*(.54+.43*Math.cos(t*2.8+3*i))*growth*(i<4?1.27:1.55*(1-u))
    s.rotation.z=item.id==='shutter'?Math.sin(t+i)*1.3:0
    s.scale.set(k,item.id==='shutter'?2.4*k:1.9*k,k*.66)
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
   const n=T.Triangle.getNormal(a,b,c,new T.Vector3())
   if(n.z<0)n.negate()
   const shade=new T.Color().fromBufferAttribute(color,i).multiplyScalar(.57+.6*Math.max(0,n.dot(light)))
   faces.push({a,b,c,z:a.z+b.z+c.z,fill:shade.getStyle()})
  }
  ctx.resetTransform();ctx.clearRect(0,0,420,420);ctx.translate(210,id==='house'?245:210)
  const size=id==='house'?133:194
  ctx.scale(size,-size);ctx.lineWidth=.004
  for(const {a,b,c,fill} of faces.sort((a,b)=>a.z-b.z)){
   ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath()
   ctx.strokeStyle=ctx.fillStyle=fill;ctx.fill();ctx.stroke()
  }
 }
 draw()
 if(spin){
  canvas.rotateBy=delta=>{yaw+=delta;draw()}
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
