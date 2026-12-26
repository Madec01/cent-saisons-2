import * as T from '../../vendor/three.module.min.js'

// Le plateau est déjà sauvegardé quand la traversée commence. La capture
// retarde seulement la révélation de la nouvelle rive, sans bloquer le jeu.
const cover=/* glsl */`
 varying vec2 uv0;
 uniform sampler2D previous;
 uniform float phase;
 uniform vec2 source,shore,scale;
 void main(){
  vec2 a=(uv0-source)*scale,b=(uv0-shore)*scale;
  float noise=.08*sin(b.x*5.+b.y*4.)+.06*cos(b.y*9.);
  float d=length(b)+noise;
  float delay=mix(.14,.66,1.-smoothstep(1.7,3.8,d));
  delay*=smoothstep(.6,2.1,length(a));
  float old=1.-smoothstep(delay,delay+.31,phase);
  float foam=1.-smoothstep(.0,.32,abs(d-(phase-.67)*8.));
  float rim=foam*smoothstep(.71,.81,phase)*(1.-smoothstep(.84,1.,phase))*.58;
  vec3 c=texture2D(previous,uv0).rgb;
  gl_FragColor=vec4(mix(c,vec3(.8,.97,1.),rim/max(.001,old+rim)),min(1.,old+rim));
 }`
const surface=/* glsl */`
 varying vec3 local,tint;
 uniform float opacity;
 void main(){
  float d=length(local.xz)+.07*sin(8.*local.x+local.z*5.)+.04*cos(9.*local.z);
  float edge=smoothstep(1.14,1.58,d);
  float k=opacity*(1.-smoothstep(1.39,1.69,d));
  if(k<.01)discard;
  gl_FragColor=vec4(mix(tint,vec3(.30,.64,.76),edge*.67),k);
  #include <colorspace_fragment>
 }`
const vertex=/* glsl */`
 uniform vec3 skyLight,sunLight,sunDir;
 varying vec3 local,tint;
 void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;
   n=mat3(instanceMatrix)*n;
  #endif
  local=p.xyz;
  float sun=max(0.,dot(normalize(n),sunDir));
  tint=color*(skyLight+sunLight*sun)+vec3(.006,.018,.03);
  gl_Position=projectionMatrix*modelViewMatrix*p;
 }`
const ease=x=>T.MathUtils.smoothstep(x,0,1)

// Extraire les triangles du vrai relief et les instances enracinées sur
// la terre de départ. Le décor emprunte les géométries partagées du jeu.
function fragment(tile,world,material){
 const root=new T.Group(),{x,z,bank}=tile
 const ground=new T.BufferGeometry()
 for(const name of ['position','normal','color']){
  const arr=bank.geo.attributes[name].array.slice(bank.start,bank.end)
  ground.setAttribute(name,new T.BufferAttribute(arr,3))
 }
 ground.translate(-x,0,-z)
 const soil=new T.Mesh(ground,material)
 root.add(soil)
 const mat=new T.Matrix4()
 for(const m of world.children){
  if(!m.isInstancedMesh||!m.geometry.attributes.color)continue
  const indices=[],v=m.instanceMatrix.array
  for(let i=0;i<m.count;i++){
   const j=i*16
   if((v[j+12]-x)**2+(v[j+14]-z)**2<1.46**2)indices.push(i)
  }
  if(!indices.length)continue
  const props=new T.InstancedMesh(m.geometry,material,indices.length)
  indices.forEach((i,j)=>{
   m.getMatrixAt(i,mat)
   mat.elements[12]-=x;mat.elements[14]-=z
   props.setMatrixAt(j,mat)
  })
  props.renderOrder=1
  root.add(props)
 }
 // Une fine lentille de glace comble aussi les étangs et les bras de mer.
 const ice=new T.IcosahedronGeometry(1,2).scale(1.58,.36,1.58).translate(0,-.32,0)
 const colors=new Float32Array(ice.attributes.position.count*3)
 for(let i=0;i<colors.length;i+=3)colors.set([.23,.58,.77],i)
 ice.setAttribute('color',new T.BufferAttribute(colors,3))
 root.add(new T.Mesh(ice,material))
 return root
}

export function frostFlight(renderer,camera,tile,target,world,sun,sky){
 const canvas=renderer.domElement
 if(!tile?.bank?.geo||!canvas.width||!canvas.height||renderer.getContext().isContextLost())return
 const previous=new T.FramebufferTexture(canvas.width,canvas.height)
 renderer.copyFramebufferToTexture(previous)
 const view=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
 const current=new T.Matrix4()
 const project=p=>{
  const v=new T.Vector3(p.x,.16,p.z).applyMatrix4(view)
  return new T.Vector2((v.x+1)/2,(v.y+1)/2)
 }
 const scene=new T.Scene(),phase={value:0},opacity={value:0}
 const curtain=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:false,
  uniforms:{phase,previous:{value:previous},source:{value:project(tile)},shore:{value:project(target)},
   scale:{value:new T.Vector2(camera.right-camera.left,camera.top-camera.bottom)}},
  vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:cover
 }))
 curtain.frustumCulled=false;curtain.renderOrder=-2
 const body=new T.ShaderMaterial({uniforms:{opacity,
  skyLight:{value:sky.color.clone().multiplyScalar(sky.intensity/Math.PI)},
  sunLight:{value:sun.color.clone().multiplyScalar(sun.intensity/Math.PI)},
  sunDir:{value:sun.position.clone().normalize()}
 },vertexShader:vertex,fragmentShader:surface,
  transparent:true,vertexColors:true,side:T.DoubleSide,forceSinglePass:true})
 const floe=fragment(tile,world,body)
 scene.add(curtain,floe)
 const dx=target.x-tile.x,dz=target.z-tile.z,length=Math.hypot(dx,dz)
 const height=Math.min(3.6,.95+.14*length)
 const duration=1.28+Math.min(.64,length*.034)
 function path(t,v){
  const u=ease((t-.1)/.8),lift=Math.sin(Math.PI*ease(t))
  const bend=lift*Math.min(.12,1.5/length)
  return v.set(tile.x+dx*u-dz*bend,.025+height*lift,tile.z+dz*u+dx*bend)
 }
 const points=new T.BufferAttribute(new Float32Array(48*3),3)
 const dust=new T.Points(new T.BufferGeometry().setAttribute('position',points),new T.PointsMaterial({
  color:0xb6edff,transparent:true,depthWrite:false,size:.084,opacity:.8
 }))
 dust.frustumCulled=false;dust.renderOrder=-1;scene.add(dust)
 const v=new T.Vector3()
 function render(t){
  phase.value=t
  curtain.visible=t<.98&&canvas.width===previous.image.width&&canvas.height===previous.image.height&&
   current.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).equals(view)
  path(t,floe.position)
  floe.scale.setScalar(1-.17*Math.sin(Math.PI*t))
  floe.rotation.z=.074*Math.sin(2*Math.PI*t)
  opacity.value=ease(t/.1)*(1-ease((t-.75)/.25))
  for(let i=0;i<points.count;i++){
   const age=i/points.count,s=t-.24*age
   path(s,v)
   const r=.2+age*.68
   points.setXYZ(i,v.x+r*Math.sin(17*i+t*3),v.y-.55*age+.28*Math.sin(i*9),v.z+r*Math.cos(i*13+t*3))
  }
  points.needsUpdate=true
  dust.material.opacity=.83*ease(t/.22)*(1-ease((t-.72)/.28))
  const clear=renderer.autoClear
  renderer.autoClear=false
  try{renderer.clearDepth();renderer.render(scene,camera)}finally{renderer.autoClear=clear}
 }
 function dispose(){
  previous.dispose()
  curtain.geometry.dispose();curtain.material.dispose()
  dust.geometry.dispose();dust.material.dispose()
  for(const m of floe.children){
   if(m.isInstancedMesh)m.dispose()
   else m.geometry.dispose()
  }
  body.dispose()
 }
 return {duration,render,dispose}
}
