import * as T from '../../vendor/three.module.min.js'
import {windCovers,windMonument} from './wind-monuments.js'
import {bellMounts} from './opale-models.js'
import {shape} from './relic-view.js'

const timber=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83})
const pad=new T.CircleGeometry(1.82,6,Math.PI/6)
const shallow=new T.MeshBasicMaterial({color:0x9de4d8,transparent:true,opacity:.37,side:T.DoubleSide})
const lens=new T.SpriteMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,color:0xffe399})
const glass=new T.CylinderGeometry(.209,.209,.198,12)
const amber=new T.MeshStandardMaterial({color:0xfff2af,emissive:0xffb337})
const petal=new T.OctahedronGeometry(1)
const petals=[0xffbc5b,0xffeee0,0xf19291].map(color=>new T.MeshBasicMaterial({color}))

const bronze=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.43,emissive:0x9f5422})
const dew=new T.SpriteMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,color:0xb1f4ef})

// Les oscillations prennent de l’ampleur dans les embruns. Chaque cloche
// a son propre axe de suspension et une période liée à sa taille.
function carillon(part,body,night,lamps,glowTex,rain,mist){
 part('chimeFrame')
 const bells=bellMounts.map(([x,y,z,k])=>{
  const bell=part('chimeBell')
  bell.material=bronze
  bell.position.set(x,y,z);bell.scale.setScalar(k)
  return bell
 })
 dew.map=glowTex
 const glints=Array.from({length:7},()=>{
  const sparkle=new T.Sprite(dew)
  body.add(sparkle)
  return sparkle
 })
 const {sin,cos,PI}=Math
 return time=>{
  const haze=mist(),wet=rain(),dark=night.value*lamps.value
  const breeze=.5+.3*sin(time*.89)+.2*cos(time*1.67)
  const strength=.13+.33*breeze+.27*wet+.25*haze
  bells.forEach((bell,i)=>{
   const phase=3.1*time/Math.sqrt(bell.scale.x)+i*1.91
   bell.rotation.x=.55*strength*sin(phase)
   bell.rotation.z=.078*strength*cos(.83*phase)
  })
  bronze.emissiveIntensity=.08+.43*dark+.21*haze
  dew.opacity=.36+.31*dark+.22*haze
  glints.forEach((star,i)=>{
   const t=(time*(.21+.014*i)+.618*i)%1
   const a=t*3.1+i*2.39
   const r=.33+.52*t
   star.position.set(r*cos(a)+.21*t,.018+t*.52+.073*sin(2*a),r*sin(a))
   star.scale.setScalar((.092+.125*strength)*sin(PI*t))
  })
 }
}

// Les modèles du livre et ceux du paysage partagent la même géométrie.
export function monument({kind,tile,preview,night,lamps,glowTex,rain,mist=()=>0,beamGeo,beamMat}){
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
 let animate
 if(/^gorge1[3-8]$/.test(kind)){
  part(kind)
  const light=new T.Sprite(lens)
  lens.map=glowTex
  light.position.set(0,kind==='gorge16'?.98:1.19,.1)
  body.add(light)
  animate=time=>{
   light.scale.setScalar((.35+night.value*lamps.value*.46)*(1+.12*Math.sin(time*1.7)))
   lens.opacity=.3+.45*night.value
  }
 }else if(windCovers.includes(kind)){
  animate=windMonument(kind,body,part,night,lamps,glowTex,rain)
 }else if(kind==='orrery'){
  part('press')
  const dial=part('moonDial'),platen=part('platen')
  dial.position.set(0,.485,.078)
  dew.map=glowTex
  for(let i=0;i<6;i++){
   const a=Math.PI*i/3,glint=new T.Sprite(dew)
   glint.position.set(.248*Math.cos(a),.248*Math.sin(a),.05)
   glint.scale.setScalar(.29);dial.add(glint)
  }
  animate=time=>{
   dial.rotation.z=-time*.26
   platen.position.y=.095*(1+Math.cos(time*1.52))
   dew.opacity=night.value*lamps.value*(.72+.23*Math.cos(time*2.7))
  }
 }else if(kind==='crabTower'){
  part('saltHouse')
  const crab=part('crab')
  crab.position.y=.54
  const claws=[-1,1].map(s=>{
   const arm=part('claw'+s)
   crab.add(arm);arm.position.x=.18*s
   return arm
  })
  animate=time=>{
   crab.rotation.y=.72*Math.sin(time*.57)+.45*Math.sin(time*.23)+rain()*.64
   claws.forEach((arm,i)=>arm.rotation.z=(i?1:-1)*(.22+.34*Math.sin(2.46*time+i)))
  }
 }else if(kind==='signal'){
  part('signalTower')
  const arms=[0,1].map(i=>{
   const arm=part('signalArm'+i)
   arm.position.set(0,.554,.089+i*.022)
   const light=new T.Sprite(lens)
   arm.add(light);light.position.set(.602,0,.068);light.scale.setScalar(.54)
   return arm
  })
  lens.map=glowTex
  const signals=[[.36,2.52],[.96,3.55],[0,Math.PI],[-.64,2.32]]
  animate=time=>{
   const tick=time/2.6,index=Math.floor(tick),phase=Math.min(1,(tick-index)*3)
   const a=signals[index%4],b=signals[(index+1)%4]
   arms.forEach((arm,i)=>arm.rotation.z=a[i]+(b[i]-a[i])*phase*phase*(3-2*phase))
   lens.opacity=night.value*lamps.value*(.76+.18*Math.cos(3*time))
  }
 }else if(kind==='chime'){
  animate=carillon(part,body,night,lamps,glowTex,rain,mist)
 }else if(mill){
  part('millBase')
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
  part('beacon')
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
