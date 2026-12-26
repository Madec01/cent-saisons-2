// Le pivot du mât, les planches et les bruitages partagent une horloge.
// Aucun état accumulé, même si le jeu change d’orientation ou reprend en retard.
import * as T from '../../vendor/three.module.min.js'
import {ease} from './remembrance.js'
const {sin,cos,PI,max,min,exp}=Math
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const distant=18.94,strike=23.18,impact=strike+1.02
const length=2.76
const mix=(a,b,k)=>a+(b-a)*k
const arc=(t,start,span)=>ease(t,start,start+.045)*(1-ease(t,start+.045,start+span))

export function tempest(t,reduced=false,soft=false){
 const wind=ease(t,14,22)*(1-ease(t,25,30))
 const age=t-strike
 const a=max(0,age-.074)/(impact-strike-.074)
 // La vitesse angulaire augmente avant le choc. Le mât rebondit une seule fois.
 const d=max(0,t-impact)
 const fall=min(a,1)**1.85*(PI/2-.022)+.034*ease(d,0,.46)-.072*sin(15*d)*exp(-4*d)
 const far=arc(t,distant,.65)
 const bolt=arc(t,strike,.34)
 const flash=reduced?0:soft?.084*ease(t,strike-.24,strike+.12)*(1-ease(t,strike+.12,strike+.91)):
  .37*far+.88*bolt+.22*arc(t,strike+.24,.61)
 const shake=reduced?0:.052*exp(-6*Math.abs(age-.09))+.11*exp(-6*Math.abs(t-impact))
 return {wind,fall,flash,far,bolt,shake,split:ease(t,impact,impact+2.55)}
}

export function plank(i,t){
 const d=max(0,t-impact-.033*i)
 const side=i%2?-1:1
 // Une planche est entraînée vers le bas avant de remonter à la surface.
 const drift=ease(d,.09,2.52)
 const y=.38-.37*ease(d,0,.29)-.19*sin(d*8)*ease(d,.08,.28)*exp(-1.26*d)
 return {x:side*(.04+drift)*(.95+.62*sin(i*8)**2)-.04*side,
  y,z:1.824+.18*i+drift*(.49+.51*cos(i)),
  roll:side*(.52+i*.016)*sin(9*d)*exp(-1.7*d),
  pitch:sin(i*14)*min(.95,1.52*d)*exp(-1.26*d),yaw:side*(.12+.85*sin(i*13.4))*drift}
}

// Canaux ionisés dans l’espace, dédoublés pour la lueur autour du cœur.
function discharge(builder,seed,width,scale){
 const h=builder()
 function rnd(){return (seed=Math.imul(seed,16807)>>>0)/4294967296}
 function stroke(a,steps,w){
  for(let i=0;i<steps;i++){
   const b=a.clone().add(V((rnd()-.43)*.35,(.064+.146*rnd()),.24*(rnd()-.5)))
   h.rod(0xffffff,a,b,w,w,4)
   if(steps>24&&(i===6||i===13||i===18||i===26)){
    let tail=b
    for(let k=0;k<8;k++){
     const tip=tail.clone().add(V((i%3?-1:1)*(.034+rnd()*.161),rnd()*.127,rnd()*.19-.095))
     h.rod(0xffffff,tail,tip,w*.52,w*.36,4)
     tail=tip
    }
   }
   a=b
  }
 }
 stroke(V(),34,width)
 const material=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending})
 const core=h.mesh(material)
 core.scale.setScalar(scale)
 return core
}

export function breakwater({builder,solid,ico,rnd,boards,deck,scene}){
 const mast=new T.Group(),foot=V(-.494,.488,2.035)
 mast.position.copy(foot)
 deck.add(mast)
 const h=builder()
 h.rod(0x71412d,V(0,-.12),V(0,length),.089,.043,9)
 for(const y of [.08,.17,1.6,2.57,2.67])h.rod(0xd19c56,V(0,y-.026),V(0,y+.026),y<1?.103:.073)
 h.rod(0x825131,V(-.49,2.28),V(.47,2.28),.031)
 h.face(0xc69b56,0,length,0,.071,.11,.071,ico)
 mast.add(h.mesh(solid))
 const sail=new T.PlaneGeometry(1,1,7,5)
 const cloth=new T.Mesh(sail,new T.MeshLambertMaterial({color:0xbe5c39,side:T.DoubleSide}))
 cloth.frustumCulled=false
 mast.add(cloth)
 // Les drisses cessent de porter dès que le gréement cède.
 const threads=[]
 for(const s of [-1,1]){
  const m=new T.Mesh(new T.CylinderGeometry(.009,.009,1,5),solid.clone())
  m.material.vertexColors=false;m.material.color.setHex(0xa7885d)
  deck.add(m);threads.push({s,m})
 }
 const debris=[]
 for(let i=0;i<12;i++){
  const h=builder()
  h.hull(boards[(i*3)%5],0,0,0,1.06,.068,.174)
  for(const s of [-1,1])h.hull(0x513423,s*.435,.034,0,.024,.004,.024)
  const m=h.mesh(solid)
  deck.add(m);debris.push(m)
 }
 const posts=[]
 for(const s of [-1,1]){
  const h=builder()
  h.hull(0x633720,0,-.06,1.1,.10,.08,2.23)
  for(let i=0;i<3;i++){
   const z=.41+.84*i
   h.rod(0x71412d,V(0,-.16,z),V(0,.35,z),.039)
   h.rod(0xd3a566,V(0,.27,z),V(0,.315,z),.046)
   if(i<2)for(let k=0;k<8;k++){
    const p=f=>V(0,.27-.068*sin(PI*f),z+.84*f)
    h.rod(0xd9b27b,p(k/8),p((k+1)/8),.013,.013,4)
   }
  }
  const m=h.mesh(solid)
  deck.add(m);posts.push({s,m})
 }
 const gulls=[]
 for(let i=0;i<6;i++){
  const group=new T.Group(),chest=builder(),wings=[]
  chest.face(0xe4e1d1,0,0,0,.056,.055,.126,ico)
  chest.face(0xffc241,0,.037,.13,.033,.02,.044,ico)
  group.add(chest.mesh(solid))
  for(const sign of [-1,1]){
   const h=builder()
   h.tri(0xd0d5df,V(),V(.166*sign,.072,-.024),V(0,.01,-.092))
   h.tri(0xb9c2ce,V(.13*sign,.056,-.03),V(.29*sign,.051,-.133),V(.126*sign,.055,-.075))
   const m=h.mesh(solid);wings.push(m);group.add(m)
  }
  scene.add(group);gulls.push({group,wings,i})
 }
 const chips=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial(),81)
 const obj=new T.Object3D()
 const particles=Array.from({length:81},(_,i)=>{
  const spark=i<18,wood=i<43,dir=rnd()*2*PI,speed=(spark?.69:.58)+1.62*rnd()
  const tint=spark?0xffbe55:wood?boards[i%5]:0xb3deec
  chips.setColorAt(i,new T.Color(tint))
  return {spark,wood,x:cos(dir)*speed,z:sin(dir)*speed,y:1.43+rnd()*2.13,
   start:(spark?strike:impact)+rnd()*(spark?.12:.29),i}
 })
 chips.frustumCulled=false;deck.add(chips)
 const lightning=discharge(builder,11,.016,1),fork=discharge(builder,24,.014,2.87)
 const corona=discharge(builder,11,.054,1)
 corona.material.color.setHex(0x779efc)
 fork.position.set(-7.3,1.38,-14)
 scene.add(fork);deck.add(lightning,corona)
 const light=new T.PointLight(0xc5e0ff,0,8,1.28)
 deck.add(light)
 const at=V(),base=V(),up=V(0,1,0)
 const sailPos=sail.attributes.position
 return (t,f,reduced,soft)=>{
  const k=reduced?0:t
  for(const {group,wings,i} of gulls){
   const elapsed=max(0,t-12.5-i*.36)
   group.visible=!reduced&&elapsed<6
   if(!group.visible)continue
   const dir=i%2?-1:1
   const flight=elapsed*ease(elapsed,0,.46)
   group.position.set(dir*3.85-dir*flight*1.83,2.29+flight*1.09+.067*sin(13*k)*min(1,flight),.58-.266*i-.55*flight)
   group.rotation.y=-dir*1.78
   wings.forEach((wing,j)=>wing.rotation.z=(j?1:-1)*mix(-1.16,.85*sin(12*k+i),ease(elapsed,0,.19)))
  }
  const gone=ease(t,impact+.11,impact+2.2)
  const heading=.345+.58*gone
  mast.rotation.set(f.fall,heading,0,'YXZ')
  mast.position.copy(foot)
  mast.position.x+=1.23*gone
  mast.position.z+=.56*gone
  mast.position.y-=.395*gone+.062*ease(t,impact,impact+.32)*(1-gone)
  for(let i=0;i<sailPos.count;i++){
   const x=(i%8)/7-.5,h=Math.floor(i/8)/5
   const billow=h*(.12+.22*f.wind)
   sailPos.setXYZ(i, x*(.85-.24*h)-billow*(.71+.29*sin(9*k+5*h)),
    2.28-h*(.99-.28*f.wind)+.078*billow*sin(10*k+6*x),.036+billow*(1.15+.62*sin(6*x+8*h+13*k)))
  }
  sailPos.needsUpdate=true;sail.computeVertexNormals()
  for(const {m,s} of threads){
   const drop=ease(t,strike+.72,impact+.59)
   at.set(.41*s,2.27,0).applyQuaternion(mast.quaternion).add(mast.position)
   base.set(s*(.55+.67*gone),.38-.31*gone,3.8+gone)
   at.lerp(base,drop*.38)
   m.position.copy(at).lerp(base,.5)
   m.scale.y=at.distanceTo(base)
   m.quaternion.setFromUnitVectors(up,at.sub(base).normalize())
  }
  for(const [i,m] of debris.entries()){
   const p=plank(i,t)
   m.position.set(p.x,p.y+.043*gone*sin(3*k+i),p.z)
   m.rotation.set(p.pitch,p.yaw,p.roll)
  }
  for(const {m,s} of posts){
   m.position.set(s*(.496+.36*gone),.38-.28*gone,1.68)
   m.rotation.set(.21*sin(PI*gone),.46*s*gone,-s*.77*gone)
  }
  const show=!soft&&!reduced
  lightning.visible=corona.visible=show&&f.bolt>0
  fork.visible=show&&f.far>0
  lightning.material.opacity=f.bolt;corona.material.opacity=f.bolt*.058
  fork.material.opacity=f.far*.36
  lightning.position.set(0,length,0).applyQuaternion(mast.quaternion).add(mast.position)
  corona.position.copy(lightning.position);light.position.copy(lightning.position)
  light.intensity=t<strike-.02?0:f.flash*12
  chips.visible=!reduced&&t>strike&&t<impact+1.75
  if(chips.visible){
   for(const p of particles){
    const d=t-p.start
    const birth=p.spark?V(foot.x,foot.y+length,foot.z):V(-.26+.26*sin(p.i),.35,2.89+.65*cos(p.i))
    obj.position.copy(birth).add(V(p.x*d,p.y*d-4.9*d*d,p.z*d))
    const scale=d>0&&obj.position.y>0?(p.spark?.025:p.wood?.044:.032)*(1-ease(d,.32,1.14)):0
    obj.scale.set(scale*.49,scale*(p.wood?2.45:1.27),scale*.55)
    obj.rotation.set(d*(12+sin(p.i)*9),p.i,d*9)
    obj.updateMatrix();chips.setMatrixAt(p.i,obj.matrix)
   }
   chips.instanceMatrix.needsUpdate=true
  }
 }
}
