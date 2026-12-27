import * as T from '../../vendor/three.module.min.js'

// Un seul lot circulaire pour toute l'île. Le temps de la neige s'écoule
// plus vite sous les flocons, sans dépendre de l'heure solaire du joueur.
const limit=384
const soles={
 boot:[0,.093,.069],rabbit:[1,.154,.087],bear:[2,.123,.082],fox:[2,.104,.06],
 chicken:[3,.072,.054],deer:[4,.121,.066],moose:[4,.141,.083],cow:[4,.131,.08],
 sheep:[4,.101,.063],goat:[4,.098,.061],horse:[4,.138,.081],boar:[4,.109,.068]
}
export function snowTracks(terrain){
 const shape=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 const data=new T.InstancedBufferAttribute(new Float32Array(limit*2),2).setUsage(T.DynamicDrawUsage)
 shape.setAttribute('stamp',data)
 const time={value:0},opacity={value:0}
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  uniforms:{time,opacity},
  vertexShader:`
   attribute vec2 stamp;
   uniform float time;
   varying vec2 p;
   varying float kind,fade;
   void main(){
    p=uv*2.-1.;
    kind=stamp.y;
    fade=1.-smoothstep(2.,24.,time-stamp.x);
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 p;
   varying float kind,fade;
   uniform float opacity;
   float oval(vec2 pos,vec2 radii){return length(pos/radii);}
   void main(){
    vec2 v=vec2(abs(p.x),p.y);
    float d;
    if(kind<.5) d=min(oval(p-vec2(0.,.26),vec2(.38,.47)),oval(p+vec2(0.,.4),vec2(.33,.25)));
    else if(kind<1.5) d=min(oval(v-vec2(.34,.26),vec2(.19,.42)),oval(p+vec2(0.,.42),vec2(.21,.23)));
    else if(kind<2.5) d=min(oval(p+vec2(0.,.23),vec2(.48,.37)),min(oval(v-vec2(.21,.38),vec2(.17,.24)),oval(v-vec2(.55,.14),vec2(.14,.19))));
    else if(kind<3.5) d=min(oval(p,vec2(.13,.74)),oval(vec2(v.x-.61*(p.y+.26),p.y-.09),vec2(.16,.47)));
    else d=oval(vec2(v.x-.27+.09*p.y,p.y),vec2(.205,.59));
    float stamp=1.-smoothstep(.59,1.35,d);
    float indent=1.-smoothstep(.24,1.,length(p));
    gl_FragColor=vec4(.15,.23,.33,opacity*fade*(.39*stamp+.115*indent));
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.InstancedMesh(shape,material,limit)
 mesh.name='Pas dans la neige'
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.frustumCulled=false
 mesh.count=0
 const matrix=new T.Matrix4()
 let island=null,next=0,last=new WeakMap(),latest=-24
 function reset(){
  mesh.removeFromParent()
  island=null;mesh.count=next=time.value=0;latest=-24;last=new WeakMap()
 }
 function bind(parent,board,winter){
  if(!winter||island!==board)reset()
  if(winter){island=board;parent.add(mesh)}
 }
 function follow(actor,type,x,y,z){
  if(!island||!Object.hasOwn(soles,type))return
  const [kind,stride,size]=soles[type]
  const prev=last.get(actor)
  if(!prev){last.set(actor,{x,z,side:1});return}
  let dx=x-prev.x,dz=z-prev.z
  const dist=Math.hypot(dx,dz)
  if(dist<stride*(1+.045*Math.sin(x*13+z*11)))return
  prev.x=x;prev.z=z
  if(dist>stride*3)return
  dx/=dist;dz/=dist
  const side=kind===1?0:prev.side*size*.24
  prev.side*=-1
  x+=dz*side;z-=dx*side
  const tile=terrain(x,z)
  if(!tile||tile.f===4||tile.water(x,z)<.025)return
  const h=tile.H(x,z)
  if(h<.042||Math.abs(h-y)>.042)return
  const sx=(tile.H(x+.02,z)-h)*50,sz=(tile.H(x,z+.02)-h)*50
  if(sx*sx+sz*sz>.21)return
  matrix.set(-dz,0,-dx,0,-dz*sx+dx*sz,1,-dx*sx-dz*sz,0,dx,0,-dz,0,0,0,0,1)
  matrix.multiplyScalar(size)
  matrix.elements[15]=1
  matrix.setPosition(x,Math.max(h,y)+.005,z)
  mesh.setMatrixAt(next,matrix)
  data.setXY(next,time.value,kind)
  latest=time.value
  mesh.count=Math.min(limit,mesh.count+1)
  next=(next+1)%limit
  data.needsUpdate=mesh.instanceMatrix.needsUpdate=true
 }
 function tick(dt,snow){
  time.value+=dt*(1+5*snow)
  if(mesh.count&&time.value-latest>=24)mesh.count=next=0
 }
 function view(pixels,winter){
  opacity.value=Math.min(1,Math.max(0,(pixels-48)/94))*winter
  mesh.visible=mesh.count>0&&opacity.value>.01
 }
 return {reset,bind,follow,tick,view}
}
