// Une pièce, un seul maillage. Aucune lecture des voisins ou des variantes du paysage.
import * as T from '../../vendor/three.module.min.js'

export function makeToken(family){
 const pos=[],colors=[]
 function add(geo,hex,x,y,z,rz=0){
  const c=new T.Color(hex)
  geo.rotateZ(rz).translate(x,y,z)
  const p=geo.attributes.position,indices=geo.index
  for(let n=0;n<(indices?.count??p.count);n++){
   const i=indices?indices.getX(n):n
   pos.push(p.getX(i),p.getY(i),p.getZ(i))
   colors.push(c.r,c.g,c.b)
  }
  geo.dispose()
 }
 const box=(c,x,y,z,w,h,d,r)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,r)
 const pebble=(c,x,y,z,w,h=w,d=w)=>add(new T.IcosahedronGeometry(1).scale(w,h,d),c,x,y,z)
 const cone=(c,x,y,z,w,h,top=0)=>add(new T.CylinderGeometry(top,w,h,8),c,x,y,z)
 // Chant de noyer, filet et plateau d'érable aux angles adoucis.
 const outline=new T.Shape()
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3+Math.PI/6,x=1.79*Math.cos(a),y=1.79*Math.sin(a)
  const end=s=>[x*.92+1.79*.08*Math.cos(a+s),y*.92+1.79*.08*Math.sin(a+s)]
  if(!i)outline.moveTo(...end(-Math.PI/3))
  else outline.lineTo(...end(-Math.PI/3))
  outline.quadraticCurveTo(x,y,...end(Math.PI/3))
 }
 outline.closePath()
 function layer(color,y,depth,k){
  const geo=new T.ExtrudeGeometry(outline,{depth,bevelSize:.034,bevelThickness:.024,bevelSegments:1,curveSegments:3})
  add(geo.rotateX(-Math.PI/2).scale(k,1,k),color,0,y,0)
 }
 layer(0x935633,.001,.108,1)
 layer(0xe4ac61,.108,.038,1.005)
 layer(0xa0663b,.151,.018,.987)
 layer(0xf1d09a,.176,.038,.934)
 const soil=(col=0x75a048,w=1.02)=>pebble(col,0,.245,0,w,.17,.77)
 const stem=(x,z,h)=>cone(0x704024,x,.26+h/2,z,.085,h,.057)
 function pine(x,z,k){
  stem(x,z,.58*k)
  for(let i=0;i<3;i++)cone([0x185540,0x297558,0x4c935b][i],x,.26+(.58+i*.28)*k,z,(.48-i*.071)*k,.72*k)
 }
 function flowers(col){
  for(const [x,z,h] of [[-.53,.06,.47],[.02,-.16,.65],[.46,.17,.38]]){
   cone(0x416e37,x,.34+h/2,z,.032,h,.025)
   for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    pebble(col,x+.167*Math.cos(a),.34+h+.08*Math.sin(a),z+.142*Math.sin(a),.121,.103,.119)
   }
   pebble(0xffad25,x,.42+h,z+.04,.139)
  }
 }
 if(family==='rock'){
  for(const [x,z,r,h] of [[-.39,-.12,.77,1.55],[.44,.15,.69,1.08]]){
   cone(0x626e80,x,.24+h*.33,z,r,h*.66,r*.34)
   cone(0xfafff7,x,.24+h*.83,z,r*.34,h*.34)
  }
 }else if(family==='forest'){
  soil();pine(-.5,.08,.86);pine(.08,-.32,1.24);pine(.52,.25,.72)
 }else if(family==='hamlet'){
  soil()
  box(0xffecc8,0,.705,0,1.23,.80,.91)
  for(const sign of [-1,1]){
   box(0xaf4028,sign*.36,1.25,0,.94,.13,1.19,-sign*.62)
   box(0x274551,sign*.414,.79,.465,.194,.237,.04)
  }
  for(let i=0;i<6;i++)box(0xffecc8,0,1.1+.066*i,0,1.16-.188*i,.074,.9)
  box(0x723625,0,.6,.476,.296,.56,.05)
  box(0x814238,.41,1.39,-.22,.184,.59,.19)
 }else if(family==='water'||family==='marsh'){
  soil(family==='water'?0x2995a3:0x527f46,1.18)
  pebble(0x67d3cc,-.24,.367,.12,.58,.059,.36)
  for(let i=0;i<(family==='water'?2:5);i++){
   const x=.66-i*.23,z=-.18+.13*Math.cos(i*4),h=.39+.23*Math.sin(i*2)
   cone(0x55722a,x,.47+h*.5,z,.042,h+.28,.02)
   cone(0x8e4524,x,.64+h,z,.083,.32,.073)
  }
 }else if(family==='field'){
  soil(0xb6752b)
  for(let i=-1;i<=1;i++){
   const h=i===0?1.13:.88,x=i*.42
   box(0xc18018,x,.32+h*.5,0,.055,h,.055)
   for(let j=0;j<4;j++)for(const s of [-1,1])
    add(new T.IcosahedronGeometry(1).scale(.103,.178,.113),j%2?0xffcc37:0xee9b0a,x+s*.108,h-.2+j*.157,0,-s*.54)
   pebble(0xffdf54,x,h+.414,0,.111,.197,.11)
  }
 }else if(family==='hill'){
  pebble(0x49783b,-.29,.29,-.18,.92,.79,.69)
  pebble(0x97be46,.37,.31,.26,.81,.48,.56)
 }else if(family==='sand'){
  soil(0xd79c50);pebble(0x319fa6,.1,.325,.28,.84,.09,.38)
  for(let i=0;i<5;i++){
   const a=i*Math.PI*.4
   add(new T.ConeGeometry(.184,.69,5).rotateX(Math.PI/2).rotateY(a),0xe96130,.28*Math.sin(a),.5,-.12+.28*Math.cos(a))
  }
 }else if(family==='orchard'){
  soil();stem(0,0,.83)
  pebble(0x4d8c3d,0,1.16,0,.83,.68,.74)
  for(let i=0;i<8;i++)pebble(0xe93621,.58*Math.sin(i*2.4),1.24+.32*Math.sin(i*4),.58*Math.cos(i*2.4),.167)
 }else if(family==='meadow' || family==='heath'){
  soil();flowers(family==='heath'?0xc471ef:0xfffff1)
 }else{
  soil()
  for(let x of [-.42,.22])for(let z of [-.18,.18])stem(x,z,.38)
  pebble(0xfff8de,-.12,.828,0,.81,.52,.57);pebble(0x473326,.537,.896,.21,.33,.32,.33)
  pebble(0xfff8de,.524,1.16,.19,.32,.17,.28)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 local42;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocal42=position;')
  shader.fragmentShader='varying vec3 local42;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   outgoingLight+=diffuseColor.rgb*vec3(.135,.15,.19);
   if(local42.y<.24){
    vec2 p=local42.xz;
    float wave=p.y*48.+2.*sin(p.x*2.+p.y*4.)+.7*sin(11.*p.y);
    float grain=.038*sin(wave)+.025*sin(wave*2.37);
    outgoingLight*=.95+grain-.44*exp(-dot(p,p*vec2(1.7,3.8)));
   }
   #include <opaque_fragment>`)
 }
 const m=new T.Mesh(geo,mat)
 m.name='Miniature'
 return m
}
