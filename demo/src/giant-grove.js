import * as T from '../vendor/three.module.min.js'

// Un tronc, des racines et une futaie par site. Les rameaux reprennent
// exactement leur place quand le joueur change de saison ou rouvre l’île.
export function giantGrove(group,tile,{variant,season,id,angle=0,night,cloud,reduced}){
 const {sin,cos,PI}=Math,cedar=variant===1,willow=variant===2,snow=season===3
 const region=id<4?0:id<8?1:id<13?2:3
 const lean=[.03,.22,-.11,.1][region]+(willow?.12:0)
 const bark=[0x724b38,0x795442,0x613d37,0x8e4a32][region]
 const rock=[0x827c6f,0xae8770,0x596760,0xb65d39][region]
 const palette=[
  [0x9ab958,0x578545,0xc2833b,0x607a69],
  [0x90b68a,0x538979,0xc88f54,0x537a77],
  [0x95bc6a,0x458461,0xb65837,0x507769],
  [0x9dae65,0x637b50,0xd18d35,0x677966]
 ][region]
 const leaves=new T.Color(palette[season]).lerp(new T.Color(cedar?0x1c493e:0xaecc55),cedar?.4:willow?.23:0)
 let state=123529+tile.q*2713+tile.r*591
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const ground=(x,z)=>(tile.H?.(tile.x+cos(angle)*x+sin(angle)*z,tile.z+cos(angle)*z-sin(angle)*x)??.14)-.14
 const points=[],colors=[],col=new T.Color()
 const geometry=new T.IcosahedronGeometry(1),pos=geometry.attributes.position
 const paint=(c,k=1)=>col.set(c).multiplyScalar(k)
 function tri(a,b,c){
  points.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(col.r,col.g,col.b)
 }
 function clump(c,x,y,z,w,h,d,k=1,tilt=0){
  const u=cos(tilt),v=sin(tilt)
  for(let i=0;i<pos.count;i++){
   const a=pos.getX(i),b=pos.getY(i),f=pos.getZ(i)
   const dx=a*w*(1+.11*f),dz=f*d*(1-.09*b)
   points.push(x+dx*u-dz*v,y+b*h,z+dz*u+dx*v)
   paint(c,k*(1+b*.29))
   colors.push(col.r,col.g,col.b)
  }
 }
 // Sections perpendiculaires au fil du bois. Transporter le premier
 // rayon d'une section à la suivante évite les torsions aux coudes.
 function limb(path,n=6){
  let previous,u=new T.Vector3(1,0,0)
  for(let i=0;i<path.length;i++){
   const center=new T.Vector3().fromArray(path[i])
   const tangent=new T.Vector3().fromArray(path[i+1]||path[i]).sub(new T.Vector3().fromArray(path[i-1]||path[i])).normalize()
   if(Math.abs(tangent.dot(u))>.97)u.set(0,0,1)
   u.addScaledVector(tangent,-u.dot(tangent)).normalize()
   const v=new T.Vector3().crossVectors(tangent,u)
   const ring=Array.from({length:n},(_,j)=>{
    const a=2*PI*j/n,r=path[i][3]*(1+.075*sin(j*13.9))
    return center.clone().addScaledVector(u,r*cos(a)).addScaledVector(v,r*sin(a)).toArray()
   })
   if(previous)for(let j=0;j<n;j++){
    const k=(j+1)%n
    paint(bark,1.02+.32*sin(j*4.4))
    tri(previous[j],previous[k],ring[j]);tri(previous[k],ring[k],ring[j])
   }
   previous=ring
  }
 }
 // Contreforts noueux, affleurant à nouveau avant de plonger dans le sol.
 for(let i=0;i<7;i++){
  const a=i*2*PI/7+rand()*.41,u=cos(a),v=sin(a)
  const length=.72+.5*rand(),width=.65+.35*rand(),bend=sin(i*2.35+tile.r)
  const root=(d,f,h,w)=>{
   const x=d*u-f*v,z=d*v+f*u
   return [x,ground(x,z)+h-(snow?.025:0),z,w*width]
  }
  limb([root(.076,0,.33+.17*rand(),.093),root(.185,.005,.186,.101),
   root(.279,.021,.097,.083),root(.37,.042,.044,.068),
   root(.46,.058,.018,.056),root(.52*length+.14,.077,-.012,.042),
   root(.81*length,.116*bend,.003,.026),root(length,.16*bend,-.037,.01)],5)
  if(i%2===0)limb([root(.39,.05,.033,.039),root(.49,.118,.008,.031),root(.6,.15,-.014,.016),root(.81,.22,-.026,.007)],4)
  if(snow)for(let k=0;k<3;k++){
   const [x,y,z]=root(.29+.132*k,.037+k*.015,.069-.033*k,.1)
   clump(0xe4eff7,x,y,z,.135,.064-.012*k,.091,.99,a)
  }
 }
 limb([[0,-.08,0,.294],[0,.112,.026,.214],[-.016,.26,.05,.175],[-.086,.6,.046,.15],[lean*.48,.86,0,.146],[lean,1.31,-.06,.105],[lean,cedar?2.36:1.75,0,.036]],9)
 const count=cedar?12:9
 for(let i=0;i<count;i++){
  const f=i/(count-1),a=i*2.4+.84,u=cos(a),v=sin(a)
  const d=(cedar?.69*(1-f):.68*Math.sqrt(1-f))*(.85+.22*rand())
  const y=cedar?1.09+f*1.25:1.27+f*(willow?.47:.66)+rand()*.12
  const x=lean+d*u,z=d*v,w=(cedar?.45:.54)*(.84+.19*rand())*(cedar?1-f*.47:1)
  const h=w*(region===2?.52:cedar?.58:.76)
  limb([[lean*(cedar?1:.53),cedar?y-.21:.68+f*.55,0,.104-f*.055],
   [lean+.58*d*u,y-.32,.49*d*v,.064],[x,y,z,.026]],5)
  clump(leaves,x,y,z,w,h,w*.85,.77+f*.38,a)
  for(let j=0;j<3;j++){
   const b=a+j*2.09,dx=cos(b)*w*.67,dz=sin(b)*w*.67
   const c=region===2&&season===0&&j===2?0xe5a09a:leaves
   clump(c,x+dx,y+h*.32,z+dz,w*.63,h*.69,w*.58,.85+rand()*.4,b)
  }
  if(snow)clump(0xe4eff7,x,y+h*.61,z,w*1.09,h*.56,w,.97,a)
  if(willow&&i<6)for(let j=-2;j<=2;j++){
   const b=a+j*.35,len=.55+rand()*.51,k=.95+.54*rand()
   const spray=(f,r)=>[x+(.36+.16*f)*cos(b)-r*sin(b),y-len*f,z+(.36+.16*f)*sin(b)+r*cos(b)]
   paint(leaves,k)
   const left=spray(.37,-.085),right=spray(.38,.083),mid=spray(.44,0)
   tri(spray(0,0),left,right)
   tri(left,spray(1,-.032),mid)
   paint(leaves,k*.78)
   tri(right,mid,spray(.87,.037))
   tri(left,mid,right)
  }
 }
 // Roches moussues, crosses de fougères et quelques champignons à l’ombre.
 for(let i=0;i<13;i++){
  const a=i*2.4,r=.57+.66*rand(),x=r*cos(a),z=r*sin(a),y=ground(x,z)
  const w=.074+.15*rand()
  clump(rock,x,y,z,w,w*.73,w*.84,.78,a)
  clump(snow?0xe3edef:leaves,x,y+w*.39,z,w*.94,w*.5,w*.81,.82,a)
  if(!snow&&i%3===0){
   clump(0xe4cb99,x+.19,y+.044,z,.022,.08,.022)
   clump(0xc16436,x+.19,y+.121,z,.067,.039,.068)
  }
  if(!snow)for(let j=0;j<6;j++){
   const b=a+j*PI/3,u=cos(b),v=sin(b),l=.145+.115*rand()
   const leaf=(d,f,h)=>[x+.09+u*d*l-v*f,y+h*l,z+.08+v*d*l+u*f]
   paint(0x90a33c,.94+rand()*.61)
   tri(leaf(0,0,-.09),leaf(.63,.03,.87),leaf(1,0,.84))
   for(const side of [-1,1])for(let k=1;k<=3;k++){
    const d=.19*k
    tri(leaf(d,0,d*1.28),leaf(d+.21,side*.055,d*1.28+.27),leaf(d+.15,0,d*1.28+.19))
   }
  }
 }
 geometry.dispose()
 function mesh(xyz,rgb,m,size){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,size))
  if(size===3)g.computeVertexNormals()
  const o=new T.Mesh(g,m)
  group.add(o)
  return o
 }
 const grove=mesh(points,colors,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.96,side:T.DoubleSide}),3)
 grove.castShadow=grove.receiveShadow=true
 group.rotation.y=angle
 // Des filets de lumière perdent leur intensité aux lisières et à la nuit.
 const rays=[],tints=[]
 for(let i=0;i<4;i++){
  const x=.16+i*.18,z=.09+sin(i*2.4)*.45
  const dot=(u,v)=>{
   rays.push(x+v*.53+u*(.093+v*.13),1.37-v*1.35,z+u*.088)
   tints.push(1,.86,.48,(1-Math.abs(u))*Math.sin(v*PI))
  }
  for(const u of [-1,0])for(const v of [0,.5]){
   dot(u,v);dot(u+1,v);dot(u,v+.5)
   dot(u+1,v);dot(u+1,v+.5);dot(u,v+.5)
  }
 }
 const light=mesh(rays,tints,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.08}),4)
 light.material.forceSinglePass=true
 function dispose(){
  for(const obj of [grove,light]){
   obj.removeFromParent();obj.geometry.dispose();obj.material.dispose()
  }
  group.removeFromParent()
 }
 dispose.move=t=>{
  const wave=reduced?0:sin(t*.72+tile.q)
  light.position.z=wave*.044
  light.material.opacity=(.16+.023*wave)*(1-(night?.value??0))*(1-(cloud?.value??0)*.91)
 }
 return dispose
}
