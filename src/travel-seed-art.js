import * as T from '../vendor/three.module.min.js'

import {giantGrove} from './giant-grove.js'

// Le lit de la rivière reste dans le terrain. Deux rives irrégulières
// épousent sa direction. Un seul maillage coloré pour le décor fixe.
const {sin,cos,PI}=Math
const bark=0x6e4531,timber=0x9b6242,amber=0xf5c367
export function travelSeedArt(group,tile,options){
 const {seed,variant:v,season:s,id,angle}=options
 if(seed==='giants')return giantGrove(group,tile,options)
 let state=(tile.q*2153+tile.r*771+72051)>>>0
 const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const snow=s===3,region=id<4?0:id<8?1:id<13?2:3
 const roof=snow?0xe1e7e7:[0xad4831,0x405875,0x345759,0x287a78][region]
 const wall=[0xf1d697,0xd7b5a0,0xf6debc,0xe29d64][region]
 const strata=[[0x64645b,0x827567,0xaca089,0x978972],[0x675452,0x966d63,0xb88978,0xd4a08b],[0x475957,0x627b76,0x92a19b,0x839182],[0x904537,0xc67344,0xd49162,0xffcb89]][region]
 const leaf=[0x92b75b,0x57824d,0xc18a41,0xd3e0df][s]
 const points=[],colors=[],col=new T.Color(),p=new T.Vector3(),m=new T.Matrix4(),rot=new T.Quaternion(),scale=new T.Vector3()
 const box=new T.BoxGeometry(),stone=new T.IcosahedronGeometry(1),cone=new T.CylinderGeometry(.06,1,1,7)
 function piece(geo,c,x,y,z,w,h,d,a=0,b=0,t=0){
  m.compose(p.set(x,y,z),rot.setFromEuler(new T.Euler(t,a,b,'YXZ')),scale.set(w,h,d))
  const vs=geo.attributes.position,idx=geo.index
  col.setHex(c).multiplyScalar(.91+.14*rand())
  for(let i=0;i<(idx?.count||vs.count);i++){
   p.fromBufferAttribute(vs,idx?idx.getX(i):i).applyMatrix4(m)
   points.push(p.x,p.y,p.z);colors.push(col.r,col.g,col.b)
  }
 }
 const block=(...a)=>piece(box,...a)
 function tree(x,y,z,k,fruit=false){
  block(bark,x,y+.31*k,z,.083*k,.59*k,.073*k)
  if(fruit){
   for(let j=0;j<3;j++){
    const a=2.1*j
    piece(stone,s===0&&region===2?0xe9a4aa:leaf,x+.14*k*cos(a),y+k*(.56+.09*j),z+.11*k*sin(a),.28*k,.28*k,.26*k)
   }
  }else for(let j=0;j<3;j++){
   const r=(.29-.05*j)*k
   piece(cone,snow&&j?leaf:j?0x4d7553:0x34594b,x,y+(.5+j*.23)*k,z,r,.61*k,r)
  }
 }
 if(seed==='gorges'){
  for(const sign of [-1,1])for(let i=0;i<5;i++){
   const x=(i-2)*.61,z=sign*(.78+.17*rand()+.14*sin(i*1.1))
   const h=(.41+.45*rand()+.3*sin(PI*i/4))*[.87,1.3,1.48][v]*(i===4?.57:1)
   const top=snow?0xd4e1e8:v===1?strata[3]:leaf
   const spin=rand()*.26
   for(let j=0;j<5;j++){
    const k=1-j*.075
    piece(stone,j===4?top:strata[j],x+.04*rand(),-.14+h*(j+.5)/5,z+.05*j*sign,(.59+.14*rand())*k,j===4?.13:h*.28,.69*k,spin,.04)
   }
   if(v!==1&&i!==4)tree(x,h*.9-.08,z+sign*.17,.32+rand()*.39)
   for(let j=0;j<3;j++)piece(stone,strata[1],x+.34*rand(),.05,z*.5,.13,.06+rand()*.14,.16)
  }
  if(v===1){
   for(let i=-6;i<=6;i++){
    const a=i*PI/14
    block(i%2?strata[3]:strata[2],.18,.79+.71*cos(a),.89*sin(a),.36,.25,.23,0,0,a)
   }
   for(const z of [-.86,.86])block(strata[1],.18,.52,z,.41,.83,.31)
  }else if(v===0){
   // La passerelle suit une chaînette peu profonde.
   for(let i=-8;i<=8;i++){
    const z=i*.139,y=.65+.21*z*z
    block(timber,-.25,y,z,.38,.04,.126)
    for(const side of [-1,1]){
     block(bark,-.25+.17*side,y+.18,z,.02,.018,.158,0,0,-.4*z)
     if(!(i%4))block(bark,-.25+.17*side,y+.06,z,.038,.34,.038)
    }
   }
  }else{
   for(let i=0;i<7;i++)block(timber,1.08,.24,-.78+i*.113,.4,.045,.103)
   for(const z of [-.76,-.13])for(const x of [.91,1.24])block(bark,x,.115,z,.05,.38,.05)
  }
 }else{
  const pilot=v===2,fort=v===1,high=pilot?.28:fort?.42:.08
  if(!pilot)for(let i=0;i<10;i++){
   const a=i*PI/5
   piece(stone,fort?strata[i%3]:leaf,.76*cos(a),-.13,.76*sin(a),.84,high+.19,.79,a)
  }
  for(const z of [-.53,.53])for(let j=0;j<14;j++){
   block(pilot?timber:0xc2a380,-1.16+j*.181,high,z,.177,.053,.91)
   if(pilot&&j%3===0)for(const d of [-.38,.38])block(bark,-1.16+j*.181,.06,z+d,.071,.66,.071)
  }
  block(timber,0,high,0,.4,.043,.37)
  if(pilot)for(let j=0;j<6;j++)block(timber,1.22+j*.13,high,-.48,.117,.05,.33)
  function house(x,z,k,spire=false){
   const h=k*(spire?1.12:.52),y=high+h
   block(wall,x,high+h/2,z,k*.52,h,k*.46)
   for(const d of [-1,1]){
    for(const a of [-.14,.14])block(d>0?amber:0x573d30,x+a*k,y-.19*k,z+d*k*.234,.091*k,.135*k,.016)
    if(region!==3&&!spire)block(roof,x+.155*d*k,y+.117*k,z,.398*k,.076*k,.61*k,0,-d*.61)
   }
   block(bark,x,high+.105*k,z+Math.sign(-z)*k*.239,.096*k,.22*k,.02)
   if(spire||region===2){
    piece(cone,roof,x,y+.226*k,z,.464*k,.55*k,.46*k)
    gem(x,y+.51*k,z)
   }else if(region===3)block(roof,x,y+.04,z,k*.61,.088,k*.57)
   else block(strata[0],x+.122*k,y+.204*k,z-.1*k,.09,.38*k,.095)
  }
  function gem(x,y,z){piece(stone,amber,x,y,z,.051,.081,.051)}
  house(-.78,-.56,.86);house(.1,-.55,1,fort);house(.84,-.51,.76)
  house(-.49,.62,.84);house(.47,.59,.78)
  if(fort){
   for(const x of [-1.1,1.1]){
    house(x,.76,.61,true)
    for(let i=0;i<6;i++)block(strata[2],x,.52,i*.18-.42,.107,.63,.184)
   }
  }else for(let i=0;i<8;i++){
   const a=i*PI/4
   if(!pilot||cos(a)<0)tree(1.34*cos(a),-.03,1.25*sin(a),.49+.26*rand(),!pilot)
  }
 }
 box.dispose();stone.dispose();cone.dispose()
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.93})
 const mesh=new T.Mesh(geo,mat)
 mesh.receiveShadow=mesh.castShadow=true
 group.add(mesh);group.rotation.y=angle
 // Les habitants traversent la cour ou le pont. Un petit esquif longe le fjord.
 const boat=seed==='gorges'&&v===2
 const crew=new T.Group()
 const parts=[]
 function detail(geometry,color,y){
  const piece=new T.Mesh(geometry,new T.MeshStandardMaterial({color}))
  piece.position.y=y;crew.add(piece);parts.push(piece)
  return piece
 }
 if(boat){
  detail(new T.IcosahedronGeometry(1,0),bark,0).scale.set(.24,.072,.097)
  detail(new T.ConeGeometry(.083,.32,3),0xffedc4,.19).scale.z=.3
 }else{
  detail(new T.ConeGeometry(.048,.116,6),0xb35434,.055)
  detail(new T.IcosahedronGeometry(.043,0),0xffc28c,.138)
 }
 group.add(crew)
 function move(t){
  const u=Math.sin(t*.51+tile.q)
  if(seed==='builders')crew.position.set(0,(v===2?.28:v===1?.42:.08)+.03+.013*Math.abs(sin(t*6)),u*.44)
  else if(boat)crew.position.set(.9*u,.095+.012*sin(t*4),0)
  else if(v===0)crew.position.set(-.25,.68+.21*u*u,u)
  else crew.visible=false
 }
 move(0)
 const dispose=()=>{geo.dispose();mat.dispose();for(const p of parts){p.geometry.dispose();p.material.dispose()}}
 dispose.move=move
 return dispose
}
