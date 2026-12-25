import * as T from '../../vendor/three.module.min.js'
const {sin,cos,PI}=Math
const letter=new T.BoxGeometry(.172,.114,.014)
const lantern=new T.OctahedronGeometry(.076)
const leaves=new T.IcosahedronGeometry(.137,0)
const pennant=new T.ConeGeometry(.076,.224,3)
const bird=new T.BufferGeometry()
bird.setAttribute('position',new T.Float32BufferAttribute([
 0,0,.138, 0,0,-.076, -.19,.118,-.05,
 0,0,.138, .19,.118,-.05, 0,0,-.076,
 0,0,.096, 0,.12,.19, -.028,0,.02,
 0,.04,-.18, -.028,0,.02, .028,0,.02
],3))
bird.computeVertexNormals()
const dyes=[0xffe6c6,0xffac45,0xf14a47,0x52dada,0xff9bb8,0x80b652,0xff8343,0xbdedfe].map(color=>
 new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.23,side:T.DoubleSide}))
const lit=new T.SpriteMaterial({depthWrite:false,transparent:true,blending:T.AdditiveBlending,color:0xffeb9c})

export const windCovers=['letterTree','giantBridge','whisper','reunion','windTemple']
export function windMonument(kind,body,part,night,lamps,glowTex,rain){
 part(kind)
 lit.map=glowTex
 const add=(geo,palette)=>{
  const o=new T.Mesh(geo,dyes[palette])
  body.add(o);return o
 }
 const glow=o=>{
  const fire=new T.Sprite(lit)
  fire.scale.setScalar(.56);o.add(fire)
 }
 if(kind==='letterTree'){
  const mail=Array.from({length:11},(_,i)=>{
   const o=add(i%2?letter:lantern,i%2?0:1)
   if(!(i%2))glow(o)
   return o
  })
  return time=>{
   lit.opacity=.29+night.value*lamps.value*.63
   mail.forEach((o,i)=>{
    const a=2.4*i+time*(i%2?.73:.21)
    const r=.68+.16*sin(a*3+time)
    o.position.set(cos(a)*r,.24+.53*sin(a*2+i)+.09*sin(time*1.65),sin(a)*r)
    o.rotation.set(.44*cos(time),-a,.39*sin(time*2+i))
    o.scale.y=i%2?1:1.55
   })
  }
 }
 if(kind==='giantBridge'){
  const flags=Array.from({length:18},(_,i)=>{
   const x=(i%9-4)*.135
   const o=add(pennant,1+i%4)
   o.position.set(x,.22+.665*x*x,i<9?.28:-.28)
   return o
  })
  return t=>flags.forEach((o,i)=>{
   o.rotation.set(PI+.42*sin(t*3+i),.34*cos(t+i),.33+(.31+.25*rain())*sin(t*3-i*.6))
  })
 }
 if(kind==='whisper'){
  const pulses=Array.from({length:24},(_,i)=>add(lantern,i%2?3:0))
  return t=>pulses.forEach((o,i)=>{
   const u=(t*.42+i*.028)%1,a=PI*4*u+(i%2)*PI
   const r=.92+.157*cos(a*3)
   o.position.set(r*cos(a),-.4+u*.88,r*sin(a))
   o.scale.setScalar(.61*sin(u*PI))
  })
 }
 if(kind==='reunion'){
  const trees=Array.from({length:20},(_,i)=>add(leaves,4+i%4))
  return t=>trees.forEach((o,i)=>{
   const s=i<10?1:-1,u=i%10/10
   const season=t/6+(s+1)*.45*(1+cos(t*.29))
   const a=season-i*.066
   o.material=dyes[4+(Math.floor(a)+4)%4]
   o.position.set(s*(.718-.654*u),.383+.38*u+.049*sin(i+t),.251*cos(i*2.39))
   o.rotation.y=.53*sin(t+i)
   o.scale.setScalar(.59+.65*sin(PI*(a-Math.floor(a))))
  })
 }
 const wheel=part('prayerWheel')
 wheel.position.y=-.204
 const cranes=Array.from({length:6},(_,i)=>add(bird,i%2?0:1))
 return t=>{
  wheel.rotation.y=t*.66
  cranes.forEach((o,i)=>{
   const u=(.139*t+.17*i)%1,a=7*u+i*2.4
   const r=.31+.942*u
   o.position.set(r*cos(a),1.52*u-.14+.057*sin(12*u),r*sin(a))
   o.rotation.set(-.37,-a,.2*cos(a*3))
   o.scale.setScalar(1.19*sin(u*PI))
   o.scale.y*=1+.59*sin(i+6*t)
  })
 }
}
