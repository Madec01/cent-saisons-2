import * as T from '../../vendor/three.module.min.js'
import {looms} from './looms.js'

const cloth=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72,emissive:0x331923})
const knot=new T.OctahedronGeometry(.088)
const gold=new T.MeshBasicMaterial({color:0xffe6a8})
export function threadDye(id){
 const match=/^thread(\d+)([abc])$/.exec(id)
 return match&&looms[match[1]]?.dyes['abc'.indexOf(match[2])]
}

// Chaque courant se fixe au relief du lieu qui l’a éveillé. La rive libre
// de la soie suit le même champ de vent que les arbres et les voiles.
export function ribbon(item,{theatre,cell,motion,riseAt,view,born,groundAt,wind}){
 const {x,z}=cell(item.q,item.r,0)
 const base=Math.max(0,groundAt(x,z)?.H(x,z)??0)+1.19
 const geometry=new T.PlaneGeometry(1,1,24,4)
 const {position:p}=geometry.attributes,colors=[]
 const dye=new T.Color(threadDye(item.id)),trim=new T.Color(0xffe5a5)
 for(let i=0;i<p.count;i++){
  const row=Math.floor(i/25),col=i%25
  const gilded=row===0||row===4||col===2||col===21||col===11+Math.abs(row-2)||col===15-Math.abs(row-2)
  colors.push(...(gilded?trim:dye).toArray())
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const silk=new T.Mesh(geometry,cloth),group=new T.Group()
 silk.userData={item,fabric311:true}
 silk.name='Courant · '+item.id
 silk.position.set(x,base,z)
 const motes=Array.from({length:6},()=>{
  const sparkle=new T.Mesh(knot,gold)
  silk.add(sparkle);return sparkle
 })
 const phase='abc'.indexOf(item.id.at(-1))*2
 group.add(silk);theatre.add(group)
 motion.push(time=>{
  const t=time+phase,age=born.has(item.id)?Math.max(0,time-born.get(item.id)):3
  const up=1-(1-Math.min(1,age/1.26))**3
  const {span,yaw}=view()
  const gust=wind(x,z,time)
  silk.position.y=base*up+.087*Math.sin(t*2.7)
  silk.scale.setScalar(Math.min(1.18,.67+span*.021)*riseAt(x,z,.43)*up)
  silk.rotation.set(-.72,yaw+.19*Math.sin(t),.27,'YXZ')
  for(let i=0;i<p.count;i++){
   const u=(i%25)/24,v=Math.floor(i/25)-2
   const wave=u*7.6-4.1*t
   const width=v===0?0:Math.sign(v)*(Math.abs(v)===2?.162:.134)
   p.setXYZ(i,(u-.5)*1.58+(1-Math.abs(v)*.5)*(.087-.21*u**7),
    width+.117*Math.cos(wave)+.08*gust*u,.144*Math.sin(wave)+gust*u*.118)
  }
  p.needsUpdate=true;geometry.computeVertexNormals()
  motes.forEach((star,i)=>{
   const u=(t*.42+i*.167)%1
   star.position.set((u-.5)*1.89,.38*Math.cos(3.2*i+t),.09*Math.sin(i+t))
   star.scale.setScalar(.68*Math.sin(u*Math.PI))
  })
 })
 return silk
}
