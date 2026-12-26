import * as T from '../../vendor/three.module.min.js'
import {relics} from './relics.js'
import {shape} from './relic-view.js'

// Un jardin différent selon les voisins de la maison.
export const gardens={
 water:{name:'Bulles du rivage',color:0x79eaff,line:'De petites bulles portent le courrier jusqu’à la rive. Nila les pêche à l’épuisette.'},
 village:{name:'Lanternes du village',color:0xffae52,line:'Une lanterne par voisin. La maison en a gardé une de plus, au cas où la sœur de Nila rentrerait ce soir.'},
 wood:{name:'Bosquet étoilé',color:0xb8f79d,line:'Le merle a semé des étoiles dans les branches. Chaque soir, il vient vérifier si elles ont poussé.'},
 rock:{name:'Cristaux des cimes',color:0xc9bbff,line:'Les pierres ont appris à siffler comme le train. La maison leur répond par sa cheminée.'},
 meadow:{name:'Fleurs des prés',color:0xffdb72,line:'Le vent a glissé une lettre sous le volet. Pour la première fois, la maison a une adresse.'}
}
const ceramic=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88})
const ghost=new T.MeshStandardMaterial({vertexColors:true,emissive:0x492c14,side:T.DoubleSide})
const rim=new T.RingGeometry(1.81,1.88,6,1,Math.PI/6)
const pad=new T.CircleGeometry(1.83,6,Math.PI/6)
const honey=new T.MeshBasicMaterial({color:0xffdd85,side:T.DoubleSide})
const mist=new T.MeshBasicMaterial({color:0x75eddb,side:T.DoubleSide,transparent:true,opacity:.31,depthWrite:false})
const bubble=new T.IcosahedronGeometry(1,1)
const star=new T.OctahedronGeometry(1)
const pane=new T.BoxGeometry(1,1,1)
const glass=new T.MeshStandardMaterial({color:0xffcc67,emissive:0xff9918})
const aura=new T.SpriteMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,color:0xffbf55})
const glints=new T.MeshBasicMaterial()
const quartz=new T.MeshStandardMaterial({color:0xb8a2cd})
const brass=new T.MeshStandardMaterial({color:0xe9a954})
const snow=new T.MeshStandardMaterial({color:0xf5f8ff})
const leaf=new T.IcosahedronGeometry(1,0)
const bark=new T.MeshStandardMaterial({color:0x714338})
const greens=new T.MeshStandardMaterial({color:0x589151})
const {sin,cos,min,max,atan2,PI,abs}=Math
const scale=.225
const tau=2*PI
const goldLight=new T.MeshBasicMaterial({color:0xffe994,side:T.DoubleSide})
const snowPrint=new T.MeshBasicMaterial({color:0x68869e,transparent:true,opacity:.54,depthWrite:false})
const imprint=new T.CircleGeometry(1,8).rotateX(-PI/2)
const shade=new T.MeshBasicMaterial({transparent:true,opacity:.22,color:0x372721,depthWrite:false})
const contact=new T.CircleGeometry(1,20).rotateX(-PI/2)
const glimmer=new T.Shape()
for(let i=0;i<10;i++){
 const a=i*PI/5,r=i%2?.43:1
 if(!i)glimmer.moveTo(0,1)
 else glimmer.lineTo(sin(a)*r,cos(a)*r)
}
const glimmerShape=new T.ShapeGeometry(glimmer)

function mesh(parent,geo,mat,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat)
 m.position.set(x,y,z);parent.add(m)
 return m
}

// Le Livre et la maison partagent le même maillage. Chaque sommet des
// pièces mobiles suit un seul os, comme les charnières d'un jouet en bois.
function articulate(){
 const bones=[],legs=[],shutters=[]
 function bone(name,parent,x=0,y=0,z=0){
  const b=new T.Bone()
  b.name=name;b.position.set(x,y,z);bones.push(b)
  parent?.add(b)
  return b
 }
 const body=bone('body')
 const steps=bone('steps',body,0,-.56,.73)
 for(const side of [-1,1]){
  const a=side*.93
  for(const sign of [-1,1]){
   const u=sign*.203
   const hinge=bone('shutter.'+side+'.'+sign,body,u*cos(a)+.849*sin(a),-.083,.849*cos(a)-u*sin(a))
   shutters.push({hinge,sign})
   const name='leg.'+side+'.'+sign+'.'
   const hip=bone(name+0,body,side*.45,-.52,sign*.37)
   const knee=bone(name+1,hip,side*.0765,-.174,sign*.0444)
   const foot=bone(name+2,knee,-side*.045,-.146,sign*.0851)
   legs.push({hip,knee,foot,sign,diagonal:sign*side})
  }
 }
 const geo=shape('house')
 if(!geo.hasAttribute('skinIndex')){
  const [points,groups,joints]=relics.house
  const indices=new Uint16Array(geo.attributes.position.count*4)
  const weights=new Float32Array(indices.length)
  const byVertex=new Uint16Array(points.length/3)
  for(let i=1;i<bones.length;i++){
   for(const v of joints[bones[i].name])byVertex[v]=i
  }
  let k=0
  for(const [,faces] of groups)for(const v of faces){
   indices[k]=byVertex[v];weights[k]=1;k+=4
  }
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
  geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 }
 const skin=new T.SkinnedMesh(geo,ceramic)
 // Les os restent dans le repère du corps. Le saut et le cap sont appliqués
 // par le parent commun aux murs, à la neige et aux vitres.
 body.updateMatrixWorld(true)
 skin.bindMode=T.DetachedBindMode
 skin.bind(new T.Skeleton(bones),new T.Matrix4())
 skin.castShadow=skin.receiveShadow=true
 skin.boundingSphere=new T.Sphere(new T.Vector3(0,.35,0),1.85)
 const thigh=Math.hypot(.174,.0444),shin=Math.hypot(.146,.0851)
 function animate(height,phase,walk,awake){
  steps.rotation.x=-.25*walk-.19*(1-awake)
  for(const {hinge,sign} of shutters)hinge.rotation.y=-sign*PI*(1-awake)
  // Les paires diagonales alternent. Résoudre les deux segments dans le
  // plan du pas pour que le pied porteur reste au sol pendant la flexion.
  for(const {hip,knee,foot,sign,diagonal} of legs){
   const lift=max(0,cos(phase)*diagonal)*walk
   const reach=.077*sign+.127*sin(phase)*diagonal*walk
   const down=height-.718-.117*lift
   const length=min(thigh+shin,max(.06,Math.hypot(reach,down)))
   const shaft=atan2(-reach,down)
   const bend=Math.acos(min(1,(thigh*thigh+length*length-shin*shin)/(2*thigh*length)))
   const upper=shaft+sign*bend
   const lower=atan2(-reach-thigh*sin(upper),down-thigh*cos(upper))
   hip.rotation.x=upper+sign*atan2(.0444,.174)
   knee.rotation.x=lower+sign*atan2(.0851,.146)-hip.rotation.x
   foot.rotation.x=-hip.rotation.x-knee.rotation.x-.26*lift
  }
  body.updateMatrixWorld(true)
 }
 return {skin,animate}
}

// Les traces restent aux coordonnées du pas même lorsque la maison tourne.
// Buffers circulaires bornés, deux appels de rendu même après une longue marche.
function passage(root,pose,winter){
 const matrix=new T.Object3D()
 const trail=new T.InstancedMesh(glimmerShape,goldLight,42)
 trail.frustumCulled=false;root.add(trail)
 let tracks
 if(winter){
  tracks=new T.InstancedMesh(imprint,snowPrint,32)
  tracks.frustumCulled=false;root.add(tracks)
 }
 const footprints=Array.from({length:32},()=>({time:-100}))
 const points=Array.from({length:24},()=>({time:-100}))
 const origin=new T.Vector3()
 let lastTap=-100,lastPoint=-100,lastStep=-1,iFoot=0,iPoint=0
 function move(time,chimney,yaw,walk,grounded){
  const now=Math.floor(pose.steps*2)
  if(tracks&&grounded&&walk>.25&&now!==lastStep){
   const side=now%2?1:-1
   const x=pose.x+scale*(side*.55*cos(yaw)-.42*sin(yaw))
   const z=pose.z+scale*(-side*.55*sin(yaw)-.42*cos(yaw))
   const h=pose.ground?pose.ground(x,z):pose.y
   if(Number.isFinite(h)){
    const p=footprints[iFoot++%footprints.length]
    p.x=x-root.position.x;p.y=h-root.position.y+.006;p.z=z-root.position.z
    p.time=time;p.yaw=yaw
   }
   lastStep=now
  }
  if(tracks){
   let count=0
   for(const p of footprints){
    const t=(time-p.time)/2.3
    if(t>=1)continue
    matrix.position.set(p.x,p.y,p.z)
    matrix.rotation.set(0,p.yaw,0)
    const s=min(1,(1-t)*4)*scale
    matrix.scale.set(.13*s,1,.215*s);matrix.updateMatrix()
    tracks.setMatrixAt(count++,matrix.matrix)
   }
   tracks.count=count;tracks.visible=count>0
   if(count)tracks.instanceMatrix.needsUpdate=true
  }
  if(walk>.1&&time-lastPoint>.055){
   lastPoint=time
   const p=points[iPoint++%points.length]
   p.x=pose.x-root.position.x;p.y=pose.y-root.position.y;p.z=pose.z-root.position.z;p.time=time
  }
  let count=0
  function sparkle(x,y,z,r,a){
   matrix.position.set(x,y,z)
   matrix.rotation.set(-.42,.65*sin(a),a)
   matrix.scale.setScalar(r);matrix.updateMatrix()
   trail.setMatrixAt(count++,matrix.matrix)
  }
  for(let i=0;i<points.length;i++){
   const p=points[i],t=(time-p.time)/1.32
   if(t>=1)continue
   const k=i*2.4
   sparkle(p.x+.12*sin(k),p.y+.06+t*(.26+.2*cos(k)),p.z+.12*cos(k),(.025+.009*sin(k+time*8))*(1-t),k+t*3)
  }
  // Une marche lumineuse pour chaque paire de pattes au-dessus des cimes.
  if(pose.airborne){
   const x=pose.x-root.position.x,y=pose.y-root.position.y,z=pose.z-root.position.z
   for(const side of [-1,1])for(const end of [-1,1]){
    const u=.113*side,v=.098*end
    matrix.position.set(x+u*cos(yaw)+v*sin(yaw),y-.006,z-u*sin(yaw)+v*cos(yaw))
    matrix.rotation.set(-PI/2,yaw,end*side*.2,'YXZ')
    matrix.scale.setScalar(.063+.021*cos(Math.PI*2*pose.steps)*end*side)
    matrix.updateMatrix()
    trail.setMatrixAt(count++,matrix.matrix)
   }
  }
  if(pose.tap!==lastTap){
   origin.copy(chimney).sub(root.position)
   lastTap=pose.tap
  }
  for(let i=0;i<14;i++){
   const t=(time-lastTap-.024*i)/1.24
   if(t<0||t>=1)continue
   const k=i*2.4,r=t*(.39+.12*sin(i)),h=t*(1.46+.33*cos(k)-1.5*t)
   sparkle(origin.x+r*cos(k),origin.y+h,origin.z+r*sin(k),(.031+.009*sin(k))*sin(PI*t)**.5,k+t*4)
  }
  trail.count=count;trail.visible=count>0
  if(count)trail.instanceMatrix.needsUpdate=true
 }
 return {move,dispose(){tracks?.dispose();trail.dispose()}}
}

export function blueHouse({site,tile,night,lamps,glowTex,season,pose}){
 const preview=!site.placed
 const root=new T.Group(),mobile=new T.Group(),chimney=new T.Vector3()
 root.name=preview?'Aperçu de la maison':'Maison aux volets bleus'
 root.position.set(tile.x,preview?.14:tile.H(tile.x,tile.z),tile.z)
 pose??={x:tile.x,y:root.position.y,z:tile.z,walk:0,steps:0,awake:1,rain:0,tap:-100,heading:0}
 root.add(mobile)
 mobile.scale.setScalar(scale)
 const shadow=preview?null:mesh(root,contact,shade)
 const rig=preview?null:articulate()
 if(rig)mobile.add(rig.skin)
 else mesh(mobile,shape('house'),ghost)
 mesh(mobile,shape('panes'),glass)
 if(season===3)mesh(mobile,shape('snowcap'),snow)
 if(preview){
  mesh(root,rim,honey).rotation.x=-Math.PI/2
  mesh(root,pad,mist).rotation.x=-Math.PI/2
 }else{
  aura.map=glowTex
  for(const side of [-1,1]){
   const halo=new T.Sprite(aura)
   halo.position.set(side*.691,-.06,.522)
   halo.scale.setScalar(1.26);mobile.add(halo)
  }
 }
 const accents=new T.Group()
 root.add(accents)
 glints.color.setHex(gardens[site.garden].color)
 const planted=(x,z)=>tile.H(tile.x+x,tile.z+z)-root.position.y
 if(!preview)for(const s of [-1,1]){
  const x=s,z=-.79,y=planted(x,z)
  if(site.garden==='wood'){
   mesh(accents,pane,bark,x,y+.26,z).scale.set(.06,.6,.06)
   for(let j=0;j<3;j++){
    const crown=mesh(accents,leaf,season===3?snow:greens,x+.13*Math.cos(j*2.1),y+.52+j*.104,z+.13*Math.sin(j*2.1))
    crown.scale.set(.24,.23,.22)
   }
  }else if(site.garden==='village'){
   mesh(accents,pane,bark,x,y+.23,z).scale.set(.04,.51,.04)
   mesh(accents,pane,brass,x,y+.48,z).scale.set(.14,.16,.14)
   mesh(accents,leaf,bark,x,y+.58,z).scale.set(.14,.07,.14)
  }else if(site.garden==='rock'){
   for(let j=0;j<3;j++)mesh(accents,star,quartz,x+.12*j,y+.06,z+.1*j).scale.set(.1,.18+j*.09,.1)
  }else if(site.garden==='meadow'){
   for(let j=0;j<5;j++){
    const a=1.26*j
    mesh(accents,leaf,brass,x+.11*Math.cos(a),y+.13,z+.11*Math.sin(a)).scale.set(.085,.04,.085)
   }
  }
 }
 const water=site.garden==='water'
 const sparks=preview?new T.InstancedMesh(water?bubble:star,glints,9):null
 if(sparks){sparks.frustumCulled=false;root.add(sparks)}
 const stamp=new T.Object3D()
 const trace=preview?null:passage(root,pose,season===3)
 const rest=-.26
 let base=rest,wasWalking=false,wetSince=-100
 function move(time){
  const {walk,awake,steps,rain,heading,facing=walk,look=0}=pose
  if(!preview&&pose.focus){
   const dx=pose.x-tile.x,dz=pose.z-tile.z
   for(const tree of accents.children){
    const relX=tree.position.x-dx,relZ=tree.position.z-dz
    tree.visible=relZ<0||relZ>1.8||abs(relX-.277*relZ)>.56
   }
  }else if(!preview)for(const tree of accents.children)tree.visible=true
  const dark=night.value*lamps.value
  const phase=tau*steps
  if(!wasWalking&&facing>0)base=heading+atan2(sin(rest-heading),cos(rest-heading))
  // Garder le cap continu pendant la marche, puis retrouver la façade.
  if(facing>=.99)base=heading+atan2(sin(rest-heading),cos(rest-heading))
  wasWalking=facing>0
  const yaw=base+(heading-base)*facing+look
  if(rain>.14&&time-wetSince>10.7)wetSince=time
  const wet=time-wetSince
  const shake=wet<1.17?sin(wet*PI/1.17)*sin(wet*34)*rain:0
  const t=time-pose.tap
  const jump=t>=0&&t<.53?sin(PI*t/.53):0
  const bend=t>.52&&t<.87?sin(PI*(t-.52)/.35):0
  const stretch=sin(awake*PI)*(1-walk)
  const breath=sin(time*2.15)*(.012+.014*(1-awake))*(1-walk)
  const height=1.016-.115*(1-awake)*(1-walk)+.064*stretch+breath-.024*abs(sin(phase))*walk-.097*bend
  const lift=preview?.10+.014*sin(time*2):.102*jump
  mobile.position.set(pose.x-root.position.x,pose.y-root.position.y+scale*height+lift,pose.z-root.position.z)
  const tilt=.043*sin(phase)*walk+.072*shake+.11*jump+.085*look
  mobile.rotation.set(-.047*stretch-.08*jump,yaw+.14*shake,preview?.032*sin(time*2):tilt,'YXZ')
  rig?.animate(height,phase,walk,awake)
  chimney.set(-.63,1.255,-.13).multiplyScalar(scale).applyQuaternion(mobile.quaternion).add(mobile.position).add(root.position)
  if(shadow){
   const ground=pose.ground?pose.ground(pose.x,pose.z):pose.y
   const gap=Number.isFinite(ground)?max(0,pose.y-ground):1
   // Dans les airs, ne pas projeter une ombre ou des pas sur la mer.
   shadow.visible=gap<.25
   if(shadow.visible){
    const s=scale*(1-3*gap-.25*jump)
    shadow.position.set(mobile.position.x,ground-root.position.y+.005,mobile.position.z)
    shadow.rotation.y=yaw
    shadow.scale.set(.84*s,1,.95*s)
   }
   trace.move(time,chimney,yaw,walk,gap<.055)
  }
  glass.emissiveIntensity=.1+dark*2.3
  aura.opacity=dark*(.86+.08*sin(time*3))*(.2+.8*awake)
  if(!sparks)return
  for(let i=0;i<sparks.count;i++){
   const k=i*2.4+time*.34,h=(i*.382+.31*time)%1
   const size=(.009+dark*.019+Number(preview)*.011)*(.64+.36*sin(4*time+i))
   const r=.63+.28*sin(k*3)
   const y=water?.15+h*.72:.32+.2*cos(k*2+i)+h*.4
   stamp.position.set(r*cos(k),y,r*sin(k))
   if(water)stamp.scale.setScalar(size*1.5)
   else stamp.scale.set(size,size*1.65,size)
   stamp.updateMatrix();sparks.setMatrixAt(i,stamp.matrix)
  }
  sparks.instanceMatrix.needsUpdate=true
 }
 return {root,mobile,chimney,move,dispose(){
  sparks?.dispose();trace?.dispose();rig?.skin.skeleton.dispose()
 }}
}
