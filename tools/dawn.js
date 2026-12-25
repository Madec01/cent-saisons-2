// Plan carré du studio. Le bord rejoint le bleu nuit du fond même en paysage.
import * as T from '../vendor/three.module.min.js'
const {sin,cos,PI}=Math
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
let seed=420
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(900,900)
const scene=new T.Scene(),eye=new T.OrthographicCamera(-4,4,4,-4,.1,80)
eye.position.set(0,3.8,13);eye.lookAt(0,.63,0)
const clock={value:0}
const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 depthTest:false,depthWrite:false,uniforms:{t:clock},
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 p;uniform float t;
 void main(){
  float dawn=smoothstep(1.05,4.8,t);
  float h=.008;
  vec3 dark=vec3(.02353,.09412,.13725);
  vec2 q=p-vec2(.02,h-.23+.50*smoothstep(2.,5.4,t));
  float d=length(q);
  vec3 amber=vec3(1.,.693,.331);
  vec3 c=mix(dark,vec3(.105,.32,.38),exp(-3.*length(p))+.4*dawn);
  c+=dawn*(amber*.79*exp(-3.7*d)+vec3(.78,.32,.12)*exp(-9.*abs(p.y-h)-p.x*p.x*5.));
  if(p.y>h){
   float m=1.-smoothstep(.279,.282,d);
   c=mix(c,mix(vec3(1.,.56,.25),vec3(1.,.94,.665),smoothstep(-.28,.26,q.y)),m*dawn);
   for(int i=1;i<=3;i++)c+=.13*amber*dawn*(1.-smoothstep(.0,.0016,abs(d-.288-float(i)*.037)));
   float wisps=sin(p.x*8.+sin(24.*p.y)+t*.16)+cos(32.*p.x+50.*p.y)+sin(p.y*102.+cos(p.x*9.));
   c+=.072*amber*dawn*smoothstep(1.,2.8,wisps);
  }else{
   vec2 v=vec2(p.x,(p.y+.15)*3.58);
   float rip=length(v);
   float w=sin(p.y*260.+sin(p.x*15.+t)*3.+sin(p.x*21.-p.y*92.+t)*2.-t*3.)+cos(p.y*142.+p.x*6.+t)+sin(p.x*61.+p.y*424.-t);
   float r=rip-.42*(t-.97)+.008*w;
   float ring=smoothstep(.94,1.08,t)*exp(-8.*abs(r))*(.5+.5*cos(r*69.));
   float sparkle=smoothstep(.3,2.4,w)*dawn;
   c=mix(dark,vec3(.08,.414,.43),.17+dawn*.43+.056*w);
   c+=vec3(.16,.42,.34)*exp(-4.*abs(rip-.49))*(.52+.22*w)*dawn;
   c+=amber*(ring+(.23+.66*sparkle)*exp(-abs(p.x)*6.+p.y*3.)*dawn);
   c+=sparkle*vec3(.13,.09,.04);
  }
  c=mix(dark,c,1.-smoothstep(.56,1.,length(p)));
  gl_FragColor=vec4(c,1.);
 }`
}))
bg.renderOrder=-10;scene.add(bg)
const sky=new T.HemisphereLight(0xffeed5,0xa0bdd1,1.55)
const sun=new T.DirectionalLight(0xffce81,3.2)
sun.position.set(-4,5,-2)
scene.add(sky,sun)
function mesh(parent,geo,color,x,y,z){
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,flatShading:true,roughness:.93}))
 m.position.set(x,y,z);parent.add(m);return m
}
const stone=new T.DodecahedronGeometry(1,0),leaf=new T.IcosahedronGeometry(1,1)
const isle=new T.Group();scene.add(isle)
function rock(x,y,z,r,color){
 const b=mesh(isle,stone,color,x,y,z);b.scale.set(r,r*.54,r*.91)
 b.rotation.y=2*PI*random()
}
for(let i=0;i<42;i++){
 const a=i*2.4,r=Math.sqrt(i/42)*1.5
 rock(cos(a)*r,-.05-.23*r,sin(a)*r*.78,.5+random()*.42,i%3?0x405b52:0xb49359)
}
for(let i=0;i<95;i++){
 const a=i*2.4,r=Math.sqrt(i/95)*1.62
 rock(cos(a)*r,.24-.17*r,sin(a)*r*.78,.18+random()*.23,[0x648042,0x879440,0x485f36,0xbbac50][i%4])
}
const oak=new T.Group();oak.position.set(0,.37,0);isle.add(oak)
function branch(start,end,r){
 const v=end.clone().sub(start),mid=start.clone().lerp(end,.5)
 const m=mesh(oak,new T.CylinderGeometry(r*.56,r,v.length(),7),0x533925,...mid.toArray())
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
}
const base=new T.Vector3(-.14,.79,0)
branch(new T.Vector3(0,-.17,0),base,.187)
const leaves=[]
for(let j=0;j<12;j++){
 const a=j*2.4,d=Math.sqrt(j/12)*1.04
 const b=new T.Vector3(d*cos(a),1.94-d*.57,d*sin(a)),knee=new T.Vector3(b.x*.68,1.02-d*.19,b.z*.67)
 branch(base,knee,.085);branch(knee,b,.068)
 for(let i=0;i<12;i++){
  const h=random(),x=random()-.5,z=random()-.5
  const p=mesh(oak,i<5?leaf:stone,[0x274939,0x447439,0x698931,0xabaa3e,0xd7b344][Math.floor(h*4.98)],
   b.x+x*.82,b.y+h*.48-.21,b.z+z*.82)
  const r=.18+.24*random()
  leaves.push({p,r,delay:2.33+.47*random()+b.y*.31})
 }
}
const birds=[]
for(let i=0;i<6;i++){
 const body=new T.Group();scene.add(body)
 for(const side of [-1,1]){
  const wing=new T.Group();body.add(wing)
  const m=mesh(wing,stone,0x142932,side*.063,0,0)
  m.scale.set(.092,.014,.028)
 }
 birds.push(body)
}
const drop=mesh(scene,new T.SphereGeometry(.052,20,16),0xffecba,0,0,0)
drop.material.emissive.set(0xdcaf66);drop.scale.y=1.5
const dots=Array.from({length:80},()=>[mesh(scene,stone,0xffd671,0,0,0),random()*4-2,random()*2,random()])
window.drawLogo=t=>{
 clock.value=t
 drop.visible=t<.97
 drop.position.y=3.92-3.88*(t/.97)**2
 drop.scale.setScalar(.84*ease(t,.1,.36)+.1);drop.scale.y*=1.6
 const lift=ease(t,1.1,2.69)
 isle.scale.set(lift,lift**1.5,lift);isle.position.y=-.12*(1-lift)
 isle.rotation.y=-.36+.08*t
 oak.scale.setScalar(ease(t,1.94,3.52))
 for(const {p,r,delay} of leaves){
  const k=ease(t,delay,delay+.93)*r
  p.scale.set(k,k*.85,k)
 }
 birds.forEach((b,i)=>{
  const age=t-3.48-.24*i
  b.visible=age>0
  b.position.set(.35+age*.88,.99+.32*i+.62*age+.21*sin(age*2+i),-.68)
  b.rotation.y=.27*sin(age+i)+.45
  b.scale.setScalar(ease(age,0,.4)*(1-ease(age,1.8,3.1)))
  b.children.forEach((w,k)=>w.rotation.z=(k?1:-1)*(.26+.48*sin(age*11+i)))
 })
 for(const [p,x,y,r] of dots){
  const phase=(t*.24+r)%1
  p.position.set(x+.13*sin(y+t),y+phase*.91,1.44)
  p.scale.setScalar(.018*sin(PI*phase)*ease(t,2.4,4.9)*(.54+.46*sin(t*3+r*16)))
 }
 renderer.render(scene,eye)
 return renderer.domElement.toDataURL('image/jpeg',.965).split(',')[1]
}
