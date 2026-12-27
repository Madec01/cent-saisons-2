import * as T from '../../vendor/three.module.min.js'

const {PI,sin,cos,min,max}=Math
const TAU=2*PI
const ease=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}
// Largeur, hauteur, aplatissement, tégument, reflets, côtes et torsion.
// La pastille du plateau et le germe partagent l'index du terrain rendu.
const types=[
 [.74,1.08,.87,0x697282,0xe9f8ff,5, .47],  // cristal des sommets
 [.76,.99,.96,0x126052,0x67d698,8,.08],    // gland
 [.81,.90,.97,0xa54412,0xffd675,6,.47],    // ambre
 [.70,1.03,.82,0x286725,0xbcff83,3,.32],   // grain de prairie
 [.86,.86,1,0x1764b4,0xc0feff,0,0],        // perle
 [.53,1.21,.84,0xb05d12,0xffe985,2,.19],   // froment
 [.86,.90,.97,0x576530,0xf8c758,5,.24],
 [.62,1.09,.86,0x145450,0x7adaa8,6,.34],
 [.73,1.01,.88,0x714272,0xefadd7,4,.28],
 [.87,.86,.63,0xbf8e89,0xfff6d2,9,.48],    // nacre
 [.78,.98,.79,0x963c41,0xffa89a,5,-.35],   // noyau
 [.68,1.05,.86,0x987449,0xfdf6c9,7,.21]
]

// Un maillage par variété, même pour la cupule et les nervures.
export function seedShape(f){
 const [w,h,d,bottom,top,ribs,twist]=types[f]
 const seed=new T.BufferGeometry(),points=[],colors=[],faces=[]
 const stone=f===0,acorn=f===1,pearl=f===4
 const low=new T.Color(bottom),high=new T.Color(top),tint=new T.Color()
 const sections=stone?10:24
 function surface(at,rows){
  const first=points.length/3
  for(let i=0;i<=rows;i++)for(let j=0;j<sections;j++){
   const [x,y,z,c]=at(i/rows,j*TAU/sections)
   points.push(x,y,z);colors.push(c.r,c.g,c.b)
   if(i){
    const a=first+(i-1)*sections+j,b=first+(i-1)*sections+(j+1)%sections
    faces.push(a,a+sections,b,b,a+sections,b+sections)
   }
  }
 }
 surface((t,a)=>{
  const y=-cos(PI*t),r=sin(PI*t)
  const ridge=ribs?cos(a*ribs):0,vein=max(0,ridge)**7
  const spread=stone?1-.32*Math.abs(y):acorn?1+.24*y:pearl?1:1-.23*y
  const b=a+twist*y,k=r*spread*w*(1+(stone?.16:.054)*ridge)
  const glint=pearl?.47+.24*y+.24*cos(a+2*y):.43+.28*y-.11*ridge+.36*vein
  tint.copy(low).lerp(high,glint)
  if(vein>.8&&f===2)tint.set(0xffdf8a)
  if(f===5&&ridge>.98)tint.set(0x93511e)
  return [k*cos(b),h*y,k*d*sin(b),tint]
 },stone?4:14)
 if(acorn){
  surface((t,a)=>{
   const y=.30+.68*t,r=.86*Math.sqrt(1-t*t)*(1+.026*sin(12*a+t*7))
   return [r*cos(a),y,r*sin(a),tint.set(t===0?0xf9cf71:cos(12*a+18*t)>.1?0x926036:0xbc8848)]
  },7)
 }
 if(!stone&&!pearl&&f!==9){
  surface((t,a)=>{
   const r=(acorn?.101:.081)*(1-.68*t)
   return [r*cos(a)+.11*t*t,h*(.89+.31*t),r*sin(a),tint.set(t>.68?0xffe7a1:0x9c6a32)]
  },4)
 }
 seed.setAttribute('position',new T.Float32BufferAttribute(points,3))
 seed.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 seed.setIndex(faces)
 const result=stone?seed.toNonIndexed():seed
 result.computeVertexNormals()
 return result
}

// Une onde mince et une ombre très douce, avec le même point de contact
// que la graine. Les bords de la ride ne forment pas un cercle parfait.
function pool(){
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{pulse:{value:0},opacity:{value:1}},transparent:true,depthWrite:false,
  vertexShader:`varying vec2 p;
   void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;
   uniform float pulse,opacity;
   void main(){
    float r=length(p)+.011*sin(15.*p.x+8.*p.y)*cos(8.*p.y);
    float ring=abs(r-(.08+.84*pulse));
    float foam=(1.-smoothstep(.0,.051,ring))*smoothstep(.0,.07,pulse)*(1.-pulse);
    float shade=(1.-smoothstep(.0,.49,r))*(1.-smoothstep(.06,.61,pulse));
    gl_FragColor=vec4(mix(vec3(.03,.18,.18),vec3(.96,1.,.86),smoothstep(.0,.16,foam)),opacity*(.48*shade+.76*foam));
   }`
 }))
 mesh.rotation.x=-PI/2;mesh.position.y=-.018;mesh.renderOrder=7
 return mesh
}

export const touchWater=.33
export const firstDrift=.5
export function sowing(scene){
 const models=new Map()
 const shell=new T.MeshStandardMaterial({vertexColors:true,roughness:.48,emissive:0x332008})
 const glass=new T.MeshStandardMaterial({vertexColors:true,roughness:.19,transparent:true,opacity:.85,emissive:0x04233e})
 const pollen=new T.OctahedronGeometry(1),spark=new T.MeshBasicMaterial({color:0xffe9aa})
 const leaves=new T.SphereGeometry(1,9,6),green=new T.MeshStandardMaterial({color:0xaac943,emissive:0x344c0c})
 const dot=new T.Object3D()
 const root=new T.Group(),body=new T.Mesh(leaves,shell),shadow=pool()
 const specks=new T.InstancedMesh(pollen,spark,7),bud=new T.Group()
 specks.frustumCulled=false
 for(const s of [-1,1]){
  const leaf=new T.Mesh(leaves,green)
  leaf.scale.set(.187,.05,.101)
  leaf.rotation.z=s*.62;leaf.position.set(.13*s,.113,.035*s)
  bud.add(leaf)
 }
 root.name='Germination';root.visible=false;root.add(body,shadow,bud,specks);scene.add(root)
 const point=new T.Vector3()
 let origin,start
 function plant(at,f,now,from){
  if(!models.has(f))models.set(f,seedShape(f))
  origin=from
  start=now
  root.position.set(at.x,0,at.z)
  body.geometry=models.get(f)
  body.material=f===4?glass:shell
  body.renderOrder=8
  root.visible=true
 }
 // Le départ est fixé à l’écran, la destination reste ancrée dans la mer.
 // Reprojeter après le cadrage permet de suivre le zoom sans dérive.
 function tick(clock,camera,canvas,angle,still,drop){
  if(!root.visible)return
  if(still||!drop||clock-drop.start>touchWater+.64){reset();return}
  const age=clock-start,hit=clock-drop.start-touchWater
  const k=min(1,max(0,age/(touchWater+drop.start-start))),u=ease(k)
  const w=canvas.clientWidth,h=canvas.clientHeight,unit=(camera.right-camera.left)/w
  const light=ease(age/.08),dive=ease((k-.74)/.26)
  // Vol plus discret, même échelle au contact de l’eau pour le pollen et le germe.
  const size=unit*min(17,max(12,w*.036))*(.8+.2*dive)
  body.visible=hit<.12
  if(hit<0){
   point.copy(root.position);point.y=-.029;point.project(camera)
   const arc=sin(PI*k),bend=origin.x<0?1:-1
   const lift=min(.32,240/h,max(.15,.43*(point.y-origin.y)),max(0,1-point.y))
   point.x=origin.x+(point.x-origin.x)*u+bend*min(.14,85/w)*arc
   point.y=origin.y+(point.y-origin.y)*u+lift*arc
   point.z-=.18*(1-ease((k-.78)/.22))
   body.position.copy(point.unproject(camera)).sub(root.position)
  }else body.position.set(0,-.029-hit*2.1,0)
  body.rotation.set(.16+.51*u,angle+.42*age+2.01*u,-.58+1.26*u,'YXZ')
  body.scale.setScalar(size*(.52+.48*light)*(1-.59*dive))
  const wave=shadow.material.uniforms
  wave.pulse.value=ease(hit/.57);wave.opacity.value=ease((k-.85)/.15)
  shadow.scale.setScalar(1.05+.33*wave.pulse.value)
  shadow.visible=k>.85&&hit<.57
  const sprout=ease((hit-.11)/.17)*(1-ease((hit-.37)/.25))
  bud.visible=sprout>0
  if(bud.visible){
   bud.rotation.y=angle+.13*sin(age*4)
   bud.position.y=.23*sprout-.04
   bud.scale.setScalar(1.21*sprout)
  }
  specks.visible=hit<.43&&light>.03
  if(!specks.visible)return
  for(let i=0;i<specks.count;i++){
   const a=age*.92+i*2.4,r=size*(1+.64*sin(i*7)+.69*u)
   const phase=(age*.57+i*.39)%1,flight=ease((hit+.145)/.56)
   dot.position.copy(body.position)
   dot.position.x+=cos(a)*r*(1-.59*u+flight)
   dot.position.z+=sin(a)*r*(1-.59*u+flight)
   dot.position.y=max(.01,body.position.y)+size*1.6*(phase-.46)+flight*.46
   dot.scale.setScalar(size*.095*light*sin(PI*phase)*(1-flight))
   dot.rotation.y=a;dot.updateMatrix();specks.setMatrixAt(i,dot.matrix)
  }
  specks.instanceMatrix.needsUpdate=true
 }
 function reset(){root.visible=false;origin=null}
 return {plant,tick,reset}
}
