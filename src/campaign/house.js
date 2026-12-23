import * as T from '../../vendor/three.module.min.js'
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
const snow=new T.MeshStandardMaterial({color:0xf5f8ff})
const leaf=new T.IcosahedronGeometry(1,0)
const bark=new T.MeshStandardMaterial({color:0x714338})
const greens=new T.MeshStandardMaterial({color:0x589151})
const scale=.72
function mesh(parent,geo,mat,x=0,y=0,z=0){
 const m=new T.Mesh(geo,mat)
 m.position.set(x,y,z);parent.add(m)
 return m
}

export function blueHouse({site,tile,night,lamps,glowTex,season,arrival=false}){
 const preview=!site.placed
 const root=new T.Group(),house=new T.Group()
 root.name=preview?'Aperçu de la maison':'Maison aux volets bleus'
 root.position.set(tile.x,preview?.14:tile.H(tile.x,tile.z),tile.z)
 root.add(house)
 house.rotation.y=-.26
 const part=mesh(house,shape('house'),preview?ghost:ceramic)
 part.castShadow=part.receiveShadow=!preview
 mesh(house,shape('panes'),glass)
 if(season===3)mesh(house,shape('snowcap'),snow)
 if(preview){
  mesh(root,rim,honey).rotation.x=-Math.PI/2
  mesh(root,pad,mist).rotation.x=-Math.PI/2
 }else{
  aura.map=glowTex
  const halo=new T.Sprite(aura)
  halo.position.set(.691,-.06,.476);halo.scale.setScalar(1.26);house.add(halo)
  const other=halo.clone()
  other.position.x=-.691;house.add(other)
 }
 const accents=new T.Group()
 root.add(accents)
 glints.color.setHex(gardens[site.garden].color)
 const planted=(x,z)=>tile.H(tile.x+x,tile.z+z)-root.position.y
 if(!preview)for(const s of [-1,1]){
  const x=s*1.03,z=-.34,y=planted(x,z)
  if(site.garden==='wood'){
   mesh(accents,pane,bark,x,y+.26,z).scale.set(.06,.6,.06)
   for(let j=0;j<3;j++){
    const crown=mesh(accents,leaf,season===3?snow:greens,x+.13*Math.cos(j*2.1),y+.52+j*.104,z+.13*Math.sin(j*2.1))
    crown.scale.set(.24,.23,.22)
   }
  }else if(site.garden==='village'){
   mesh(accents,pane,bark,x,y+.23,z).scale.set(.04,.51,.04)
   mesh(accents,pane,glass,x,y+.48,z).scale.set(.14,.16,.14)
   mesh(accents,leaf,bark,x,y+.58,z).scale.set(.14,.07,.14)
  }else if(site.garden==='rock'){
   for(let j=0;j<3;j++)mesh(accents,star,glints,x+.12*j,y+.06,z+.1*j).scale.set(.1,.18+j*.09,.1)
  }else if(site.garden==='meadow'){
   for(let j=0;j<5;j++){
    const a=1.26*j
    mesh(accents,leaf,honey,x+.11*Math.cos(a),y+.13,z+.11*Math.sin(a)).scale.set(.085,.04,.085)
   }
  }
 }
 const water=site.garden==='water'
 const sparks=new T.InstancedMesh(water?bubble:star,glints,22)
 sparks.frustumCulled=false;root.add(sparks)
 const pose=new T.Object3D()
 let start
 function move(time){
  start??=time
  const age=time-start,dark=night.value*lamps.value
  const fall=arrival?Math.max(0,1-age/.82):0
  const bounce=arrival&&age>.82?Math.sin((age-.82)*13)*Math.exp(-5*(age-.82)):0
  house.scale.setScalar(scale*(1-.38*fall))
  house.position.y=scale*1.02+(preview?.28+.046*Math.sin(time*2):fall*fall*2.1+.17*bounce)
  house.rotation.z=preview?.032*Math.sin(2*time):.24*fall*Math.sin(14*age)-.12*bounce
  accents.scale.setScalar(1-fall)
  glass.emissiveIntensity=.1+dark*2.3
  aura.opacity=dark*(.86+.08*Math.sin(time*3))
  const burst=arrival&&age>.77&&age<2.32?(age-.77)/1.55:0
  const count=burst?22:preview?9:site.garden==='water'?11:dark>.1?10:4
  sparks.count=count
  for(let i=0;i<count;i++){
   const k=i*2.4+time*.34,h=(i*.382+.31*time)%1
   const size=burst?.063*(1-burst):(.013+dark*.026+Number(preview)*.022)*(.64+.36*Math.sin(4*time+i))
   const r=burst?.28+burst*1.36:.82+.28*Math.sin(k*3)
   const y=burst?.14+Math.sin(burst*Math.PI)*(1.12+.6*Math.sin(i)):site.garden==='water'?.15+h*1.44:.75+.42*Math.cos(k*2+i)+h*.65
   pose.position.set(r*Math.cos(k),y,r*Math.sin(k))
   if(water)pose.scale.setScalar(size*1.5)
   else pose.scale.set(size,size*1.65,size)
   pose.updateMatrix();sparks.setMatrixAt(i,pose.matrix)
  }
  sparks.instanceMatrix.needsUpdate=true
 }
 return {root,move,dispose:()=>sparks.dispose()}
}
