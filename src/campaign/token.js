// Un seul maillage par aperçu. Les modèles du décor restent intacts.
import * as T from '../../vendor/three.module.min.js'

export function makeToken(family,lib){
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
 const pebble=(c,x,y,z,w,h=w,d=w)=>add(new T.IcosahedronGeometry(1).scale(w,h,d),c,x,y,z)
 const outline=new T.Shape()
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3+Math.PI/6,x=1.77*Math.cos(a),y=1.77*Math.sin(a)
  const end=s=>[x*.87+1.77*.13*Math.cos(a+s),y*.87+1.77*.13*Math.sin(a+s)]
  if(!i)outline.moveTo(...end(-Math.PI/3))
  else outline.lineTo(...end(-Math.PI/3))
  outline.quadraticCurveTo(x,y,...end(Math.PI/3))
 }
 outline.closePath()
 const top=.182
 const wood=new T.ExtrudeGeometry(outline,{depth:.107,bevelSize:.052,bevelThickness:.036,bevelSegments:2,curveSegments:4})
 add(wood.rotateX(-Math.PI/2),0xc7b598,0,top-.143,0)
 const base=pos.length
 function model(id,x,z,extent,yaw=0,rise=0){
  const geo=lib[id]
  if(!geo.boundingBox)geo.computeBoundingBox()
  const b=geo.boundingBox,size=b.getSize(new T.Vector3()),mid=b.getCenter(new T.Vector3())
  const k=extent/Math.max(size.x,size.y,size.z)
  const {color,position:p}=geo.attributes,ca=Math.cos(yaw),sa=Math.sin(yaw)
  for(let n=0;n<(geo.index?.count??p.count);n++){
   const i=geo.index?geo.index.getX(n):n
   const u=(p.getX(i)-mid.x)*k,v=(p.getZ(i)-mid.z)*k
   pos.push(x+ca*u+sa*v,top+rise+(p.getY(i)-b.min.y)*k,z-sa*u+ca*v)
   colors.push(color.getX(i),color.getY(i),color.getZ(i))
  }
 }
 function summit(x,z,w,h){
  const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   const u=p.getX(i),v=p.getZ(i),t=(p.getY(i)+1)/2
   const y=Math.max(0,(t-.31)/.69)
   const k=w*(1-.62*y+.1*Math.sin(5*u+3*v))
   pos.push(x+k*u+.11*y,top+y*h,z+k*v)
   const c=new T.Color(y>.72+.14*u?0xf2eee3:y<.11?0x68704d:0x797470)
   colors.push(c.r,c.g,c.b)
  }
  g.dispose()
 }
 if(family==='rock'){
  summit(-.26,-.1,.68,1.14);summit(.35,.07,.55,.83)
  model('Sapin-02',-.43,.32,.45)
 }else if(family==='forest'){
  model('Sapin-02',-.35,.05,.97,.4)
  model('Sapin-01',.06,-.22,1.31)
  model('Sapin-03',.37,.19,.78,-1)
  model('Fougere',-.08,.37,.31)
 }else if(family==='hamlet'){
  model('Chalet-01',0,0,1.25,-.28,-.087)
  model('Fougere',-.51,.29,.26)
 }else if(family==='water'||family==='marsh'){
  pebble(0x348b98,0,top+.011,0,.92,.106,.61)
  pebble(0x76beb9,-.17,top+.075,.065,.63,.054,.36)
  model('Massette37',.36,-.16,.83,.3)
  model('Roc-01',.51,.14,.35)
  model('Roc-02',-.52,-.14,.26)
 }else if(family==='field'){
  model('Wheat',-.28,.06,.86,.37)
  model('Wheat',.07,-.12,1.14)
  model('Wheat',.37,.16,.78,-.56)
 }else if(family==='hill'){
  pebble(0x647746,-.21,top,-.11,.66,.59,.56)
  pebble(0x91aa58,.25,top,.18,.61,.35,.47)
 }else if(family==='sand'){
  pebble(0xdac392,0,top,0,.86,.12,.58)
  model('Oyat37',-.19,-.12,.64)
 }else if(family==='orchard'){
  model('Pommier',0,0,1.17)
 }else if(family==='meadow'||family==='heath'){
  model('Bouquet0',-.27,.1,.79)
  model('Bouquet1',.073,-.16,1.02,1.4)
  model('Boutons-or',.36,.18,.57)
 }else{
  for(const x of [-.32,.2])for(const z of [-.13,.13])
   add(new T.CylinderGeometry(.05,.06,.3,5),0x6a4834,x,top+.15,z)
  pebble(0xece6d5,-.09,.716,0,.61,.39,.42)
  pebble(0x514138,.41,.728,.15,.25,.24,.25)
  pebble(0xfff8de,.4,.92,.14,.24,.14,.21)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setAttribute('carved',new T.BufferAttribute(new Float32Array(pos.length/3).fill(1,base/3),1))
 geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const sink={value:0}
 mat.onBeforeCompile=shader=>{
  shader.uniforms.sink=sink
  shader.vertexShader='attribute float carved; uniform float sink; varying vec3 local43; varying float figure;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   local43=position;
   figure=carved;
   if(carved>.5)transformed.y-=1.4*smoothstep(0.,.26,sink);
  `)
  shader.fragmentShader='uniform float sink; varying vec3 local43; varying float figure;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 p=local43.xz;
   float ring=length((p-vec2(.59,-.34))*vec2(.49,1.));
   float vein=p.y*43.+2.5*sin(p.x*1.4+p.y*2.)+.54*sin(12.*p.y)+2.7*exp(-9.*ring);
   float grain=.041*sin(vein)+.023*sin(vein*2.39)+.013*sin(vein*4.12+3.*p.x);
   if(sink>.18 && length(p)+grain<(sink-.18)*8.)discard;
   outgoingLight+=diffuseColor.rgb*vec3(.18,.19,.235);
   if(figure<.5){
    vec2 a=abs(p);
    float edge=max(a.x,dot(a,vec2(.5,.866025)));
    float rim=smoothstep(1.48,1.60,edge+.17*grain);
    float shadow=exp(-dot(p-vec2(.03,.055),p*vec2(3.1,5.3)));
    outgoingLight*=(.96+grain-.31*rim-.5*shadow);
    outgoingLight*=mix(.67,1.,smoothstep(.07,.17,local43.y));
   }else{
    outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.21,.72,.07))),.10);
    outgoingLight*=.73+.27*smoothstep(.18,.39,local43.y);
   }
   #include <opaque_fragment>`)
 }
 const m=new T.Mesh(geo,mat)
 m.name='Miniature'
 m.sink=sink
 return m
}
