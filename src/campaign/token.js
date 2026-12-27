// Un seul maillage par aperçu. Les modèles du décor restent intacts.
import * as T from '../../vendor/three.module.min.js'

function tokenGeometry(family,lib,water){
 const gorge=family.startsWith('gorge:')
 if(gorge)family=family.slice(6)
 const wind=family.startsWith('wind:')
 if(wind)family=family.slice(5)
 const opal=family.startsWith('opal:')
 if(opal)family=family.slice(5)
 const pos=[],colors=[],fade=[]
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
 const top=.182
 if(!water){
  const outline=new T.Shape()
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3+Math.PI/6,x=1.77*Math.cos(a),y=1.77*Math.sin(a)
   const end=s=>[x*.87+1.77*.13*Math.cos(a+s),y*.87+1.77*.13*Math.sin(a+s)]
   if(!i)outline.moveTo(...end(-Math.PI/3))
   else outline.lineTo(...end(-Math.PI/3))
   outline.quadraticCurveTo(x,y,...end(Math.PI/3))
  }
  outline.closePath()
  const wood=new T.ExtrudeGeometry(outline,{depth:.107,bevelSize:.052,bevelThickness:.036,bevelSegments:2,curveSegments:4})
  add(wood.rotateX(-Math.PI/2),0xc7b598,0,top-.143,0)
 }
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
 // Un seul plan d’eau aux rives souples. Le bord transparent se perd
 // dans le sable sans masquer les rochers ni les tiges des roseaux.
 function pond(){
  const n=56,marsh=family==='marsh'
  const outline=Array.from({length:n},(_,i)=>{
   const a=2*Math.PI*i/n
   const r=1+.14*Math.sin(3*a+.6)+.087*Math.sin(5*a-.7)+.035*Math.cos(8*a)
   return [.94*r*Math.cos(a),.68*r*Math.sin(a)-.17*Math.cos(a)]
  })
  const deep=new T.Color(marsh?0x175e58:0x075485)
  const shallows=new T.Color(marsh?0x65b078:0x2cc2be)
  const rim=new T.Color(0xbde9ca)
  function point(i,k,c,f){
   const [x,z]=outline[i%n]
   pos.push(x*k,top+.035,z*k)
   colors.push(c.r,c.g,c.b)
   fade.push(f)
  }
  for(let i=0;i<n;i++){
   point(i,0,deep,0);point(i+1,.72,shallows,0);point(i,.72,shallows,0)
   point(i,.72,shallows,0);point(i+1,.72,shallows,0);point(i,1,rim,1)
   point(i,1,rim,1);point(i+1,.72,shallows,0);point(i+1,1,rim,1)
  }
 }
 if(gorge&&family==='rock'){
  model('MesaGorge',-.19,-.12,1.43,.17)
  model('MesaGorge',.42,.15,.68,.44)
 }else if(gorge&&family==='forest'){
  model('Bois35Cedre',-.22,-.1,1.31)
  model('Bois35Cedre',.34,.14,.83)
 }else if(gorge&&family==='hamlet'){
  model('MaisonGorge1',-.11,0,1.32,-.43,-.15)
  model('Bois35Cedre',.47,-.15,.85)
 }else if(gorge&&(family==='field'||family==='meadow')){
  const id=family==='field'?'SafranGorge':'BouquetGorge'
  model(id,-.25,.04,.84)
  model(id,.24,-.11,1.12,-.73)
 }else if(wind&&family==='rock'){
  model('AiguilleVent',-.26,-.1,1.3,-.12)
  model('AiguilleVent',.36,.1,.79,.53)
  model('MousseVent',-.33,.34,.48)
 }else if(wind&&family==='forest'){
  model('Bois35Bambou',-.29,-.09,1.22,.56)
  model('Bois35Bambou',.25,.04,1.51,-.24)
  model('MousseVent',-.17,.27,.54)
 }else if(wind&&family==='hamlet'){
  model('MaisonVent1',-.13,0,1.21,-.37)
  model('Sakura',.47,-.28,.71)
 }else if(wind&&family==='field'){
  for(let i=0;i<3;i++){
   const h=i*.135,z=.34-i*.34
   pebble(0x779647,0,top+h,z,.84-i*.09,.134,.33)
   pebble(0x56b6ad,0,top+h+.098,z,.71-i*.09,.061,.266)
   for(let j=-1;j<2;j++)model('Touffe39Riz',j*.255,z,.278,j,h+.126)
  }
 }else if(wind&&family==='meadow'){
  model('Touffe39HautesHerbes',-.18,0,.89)
  model('Touffe39Epis',.25,0,.77,1)
 }else if(wind&&family==='sand'){
  model('GaletsVent',-.23,.16,.81)
  model('MousseVent',.23,-.16,.83)
 }else if(opal&&family==='rock'){
  model('Bloc39Opale2',-.24,-.11,1.21,.12)
  model('Bloc39Opale0',.41,.03,.87,-.37)
  model('ArmerieOpale',-.25,.36,.46)
 }else if(opal&&family==='forest'){
  model('Bois35PinMaritimeOpale',-.23,-.17,1.22,.13)
  model('Bois35PinMaritimeOpale',.35,.17,.92,.4)
  model('Ajonc37',-.36,.23,.47)
 }else if(opal&&family==='hamlet'){
  model('Bretonne',-.13,0,1.24,-.31)
  model('ArmerieOpale',.46,.24,.46)
 }else if(family==='rock'){
  summit(-.26,-.1,.68,1.14);summit(.35,.07,.55,.83)
  model('Sapin-02',-.43,.32,.45)
 }else if(family==='forest'){
  model('Sapin-02',-.35,.05,.97,.4)
  model('Sapin-01',.06,-.22,1.31)
  model('Sapin-03',.37,.19,.78,-1)
  model('Fougere',-.08,.37,.31)
 }else if(family==='hamlet'){
  if(water){
   model('Chalet-01',-.31,.12,1.05,-.28)
   model('Chalet-01',.41,-.26,.74,.38)
  }else model('Chalet-01',0,0,1.25,-.28,-.087)
  model('Fougere',-.51,.29,.26)
 }else if(family==='water'||family==='marsh'){
  if(water)pond()
  else{
   pebble(0x348b98,0,top+.011,0,.92,.106,.61)
   pebble(0x76beb9,-.17,top+.075,.065,.63,.054,.36)
  }
  if(wind&&family==='marsh')model('Nenuphar37Lotus',-.15,.077,.99,.42,.061)
  else if(water&&family==='marsh'){
   model('Massette37',-.19,-.22,.96)
   model(opal?'SalicorneOpale':'Roseaux',.07,.23,.7,.5)
  }
  model('Massette37',.36,-.16,.83,.3)
  model(gorge?'Bloc39Gres':wind?'MousseVent':'Roc-01',.51,.14,wind?.53:.35)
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
  if(gorge)model('Bloc39Gres',.24,.15,.55)
  if(opal)model('Bloc39Opale0',.33,.16,.46)
 }else if(family==='orchard'){
  model(gorge?'Bois35Abricot':wind?'Sakura':'Pommier',0,0,1.17)
 }else if(family==='meadow'||family==='heath'){
  if(water&&family==='heath'){
   model('BruyereRose37',-.25,.07,.87)
   model('BruyereViolette37',.23,-.12,.91)
  }else{
   model('Bouquet0',-.27,.1,.79)
   model('Bouquet1',.073,-.16,1.02,1.4)
  }
  model('Boutons-or',.36,.18,.57)
 }else{
  if(opal)for(const x of [-.33,.33])model('Muret310Opale',x,-.4,.66)
  for(const x of [-.32,.2])for(const z of [-.13,.13])
   add(new T.CylinderGeometry(.05,.06,.3,5),0x6a4834,x,top+.15,z)
  pebble(0xece6d5,-.09,.716,0,.61,.39,.42)
  pebble(0x514138,.41,.728,.15,.25,.24,.25)
  pebble(0xfff8de,.4,.92,.14,.24,.14,.21)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 if(water)geo.setAttribute('shoreFade',new T.BufferAttribute(new Float32Array(pos.length/3),1).set(fade))
 else geo.setAttribute('carved',new T.BufferAttribute(new Float32Array(pos.length/3).fill(1,base/3),1))
 geo.computeVertexNormals()
 return geo
}

export function makeToken(family,lib){
 const geo=tokenGeometry(family,lib,false)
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

// L’aperçu reste indépendant de la grille tactile, qui est recréée dès
// qu’on change de case. Les deux dernières visions peuvent encore s’effacer.
export function waterPreview(scene,lib,detail,night){
 const root=new T.Group(),views=[],cache=new Map()
 const pools={value:Array.from({length:3},()=>new T.Vector4())}
 const count={value:0}
 root.name='Reflets des hauts-fonds'
 scene.add(root)
 const ease=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)}
 const clock={value:0}
 let active
 function vision(family){
  if(!cache.has(family))cache.set(family,tokenGeometry(family,lib,true))
  const material=new T.ShaderMaterial({
   transparent:true,vertexColors:true,side:T.DoubleSide,forceSinglePass:true,
   uniforms:{clock,detail,night,strength:{value:0}},
   vertexShader:`
    uniform float clock,strength;
    attribute float shoreFade;
    varying vec4 tint;
    varying vec3 site;
    void main(){
     vec3 p=position;
     float height=p.y-.182;
     float wave=sin(p.x*7.+clock*2.2+p.z*5.)+.46*sin(13.*p.z-clock*2.);
     p.x+=wave*(.009+.021*(1.-strength));
     p.z+=.013*sin(p.x*8.+clock*1.6)+.16*(1.-strength);
     p.y=.018+max(0.,height)*(.30+.58*strength)+.007*wave;
     float light=.67+.48*max(0.,dot(normal,normalize(vec3(-.6,.9,.42))));
     tint=vec4(color*light,1.-shoreFade);
     site=p;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
   fragmentShader:`
    uniform sampler2D detail;
    uniform float clock,strength,night;
    varying vec4 tint;
    varying vec3 site;
    void main(){
     vec2 st=site.xz+.42*site.y;
     vec3 grain=texture2D(detail,.42*st+vec2(.02,.05)*clock).rgb;
     float glint=1.-smoothstep(.01,.08,abs(grain.r+.53*grain.g-.77));
     float clear=smoothstep(.02,.61,site.y+.16*(grain.g-.5));
     vec3 hue=mix(tint.rgb,vec3(.035,.49,.5),.46-.31*clear+.25*(1.-strength));
     hue+=vec3(.16,.3,.28)*glint*(.66-.43*clear);
     hue=mix(hue,hue*vec3(.56,.79,.91)+vec3(.015,.06,.085),night);
     gl_FragColor=vec4(hue,tint.a*strength*(.55+.33*clear));
     #include <colorspace_fragment>
    }`
  })
  const mesh=new T.Mesh(cache.get(family),material)
  mesh.renderOrder=5
  return mesh
 }
 function marks(edges){
  const pos=[],rgb=[]
  for(const {angle,pts} of edges){
   const col=new T.Color(pts>0?0x80ffc0:0xff806d)
   for(let j=0;j<20;j++){
    for(const [k,s] of [[0,1],[0,-1],[1,1],[1,1],[0,-1],[1,-1]]){
     const u=(j+k)/20,a=angle+.82*(u-.5),r=1.38+s*.068*Math.sin(Math.PI*u)
     pos.push(r*Math.cos(a),.105,r*Math.sin(a))
     rgb.push(col.r,col.g,col.b)
    }
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,vertexColors:true,depthWrite:false}))
  m.renderOrder=6
  return m
 }
 function remove(v){
  root.remove(v.mesh)
  v.mesh.material.dispose()
  if(v.marks){v.marks.geometry.dispose();v.marks.material.dispose()}
  views.splice(views.indexOf(v),1)
 }
 function reset(){
  active=null
  while(views.length)remove(views[0])
  count.value=0
 }
 function release(now,placing=false){
  if(!active)return
  active.exit=now
  active.placing=placing
  active=null
 }
 function select(cell,family,edges,now){
  if(active&&active.x===cell.x&&active.z===cell.z&&active.family===family)return
  release(now)
  if(views.length===pools.value.length)remove(views[0])
  const {x,z}=cell,mesh=vision(family)
  mesh.position.set(x,0,z)
  active={x,z,family,mesh,start:now}
  if(edges.length){
   active.marks=marks(edges)
   mesh.add(active.marks)
  }
  views.push(active)
  root.add(mesh)
 }
 function tick(now,visible,still){
  root.visible=visible
  if(!still)clock.value=now
  let i=0
  for(let j=views.length-1;j>=0;j--){
   const v=views[j]
   if(still)v.start=now-1
   const age=now-v.start,elapsed=now-(v.exit??now)
   const fade=v===active?0:still?1:ease(elapsed/(v.placing?.76:.44))
   if(fade>=1){remove(v);continue}
   // Lors d’une annulation rapide, redescendre depuis la hauteur atteinte.
   const rise=v.placing?age:age-elapsed
   const level=(.16+.84*ease(rise/.52))*(1-fade)
   const strength=v.mesh.material.uniforms.strength
   strength.value=level
   v.mesh.scale.setScalar(1.09+.14*level)
   if(v.marks){
    v.marks.scale.setScalar(1/v.mesh.scale.x)
    v.marks.material.opacity=.96*(v===active?1:1-ease(elapsed/.19))
   }
   pools.value[i++].set(v.x,v.z,level,age)
  }
  count.value=visible?i:0
 }
 return {select,release,tick,reset,uniforms:{visions496:pools,visionCount496:count}}
}
