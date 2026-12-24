import * as T from '../../vendor/three.module.min.js'
import {shape} from './relic-view.js'

const timber=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83})
const pad=new T.CircleGeometry(1.82,6,Math.PI/6)
const shallow=new T.MeshBasicMaterial({color:0x9de4d8,transparent:true,opacity:.37,side:T.DoubleSide})
const lens=new T.SpriteMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,color:0xffe399})
const glass=new T.CylinderGeometry(.209,.209,.198,12)
const amber=new T.MeshStandardMaterial({color:0xfff2af,emissive:0xffb337})
const petal=new T.OctahedronGeometry(1)
const petals=[0xffbc5b,0xffeee0,0xf19291].map(color=>new T.MeshBasicMaterial({color}))

// Les modèles du livre et ceux du paysage partagent la même géométrie.
export function monument({kind,tile,preview,night,lamps,glowTex,rain,beamGeo,beamMat}){
 const mill=kind==='mill',root=new T.Group(),body=new T.Group()
 root.name=kind
 root.position.set(tile.x,preview?.14:tile.H(tile.x,tile.z),tile.z)
 if(preview){
  const base=new T.Mesh(pad,shallow)
  base.rotation.x=-Math.PI/2;root.add(base)
 }
 root.add(body)
 body.scale.setScalar(.66);body.position.y=.53
 const part=id=>{
  const mesh=new T.Mesh(shape(id),timber)
  mesh.castShadow=mesh.receiveShadow=true;body.add(mesh)
  return mesh
 }
 part(mill?'millBase':'beacon')
 let animate
 if(mill){
  const sails=part('sails')
  sails.position.set(0,.14,.36)
  const flowers=Array.from({length:15},(_,i)=>{
   const flake=new T.Mesh(petal,petals[i%3])
   root.add(flake);return flake
  })
  let last,angle=0
  animate=time=>{
   angle+=Math.max(0,Math.min(.1,time-(last??time)))*(.74+.22*Math.sin(.53*time)+.67*rain())
   last=time;sails.rotation.z=-angle
   flowers.forEach((f,i)=>{
    const u=(i*.618+angle*.23)%1
    f.position.set(u*2.7-.64,.13+Math.sin(Math.PI*u)*(.29+.29*Math.sin(i+time*.6)**2),.41+.42*Math.cos(i*2+u*4))
    const k=.029*Math.sin(Math.PI*u)
    f.scale.set(k*1.52,k*.51,k);f.rotation.set(time+i,4*u,i+time*.7)
   })
  }
 }else{
  const beam=new T.Mesh(beamGeo,beamMat),fire=new T.Sprite(lens)
  const core=new T.Mesh(glass,amber)
  core.position.y=.30
  beam.frustumCulled=false
  lens.map=glowTex
  beam.position.y=fire.position.y=.30
  body.add(beam,fire,core)
  animate=time=>{
   const dark=night.value*lamps.value
   beam.rotation.y=time*.64-1.11;beam.visible=dark>.01
   amber.emissiveIntensity=.33+dark*2.7
   lens.opacity=.14+dark*.86
   fire.position.x=.24*Math.sin(.27);fire.position.z=.24*Math.cos(.27)
   fire.scale.setScalar(.64+.55*dark+.08*Math.sin(5*time))
  }
 }
 return {root,move:animate,dispose(){root.clear()}}
}
