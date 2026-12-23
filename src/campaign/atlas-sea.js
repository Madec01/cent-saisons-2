import * as T from '../../vendor/three.module.min.js'
import {marineModels} from './marine-models.js'

const {sin,cos,min,max,PI}=Math
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
const mix=(a,b,t)=>a+(b-a)*t

// Position en pixels, mesurée depuis le coin supérieur gauche, partagée
// entre la mer, les îles et leurs zones tactiles.
export function layout(w,h){
 const wide=w/h>1.06,short=h<540
 const scale=wide?min(w*.225,h*.38):min(w*.44,h*.228)
 const spots=wide?[[.56,.405],[.248,.335],[.82,.26]]:[[.65,.578],[.29,.35],[.727,.203]]
 const points=spots.map(([x,y],i)=>({
  x:w*x,y:h*y+(short?7:0),size:scale*[1,.90,.70][i]
 }))
 return {points,launch:{x:w*(wide?.44:.28),y:h*(wide?.775:.765)},scale,wide}
}

// Bateau de la faune marine, vu de dos au ras de la houle à l’approche.
function hull(name){
 const [coords,parts]=marineModels[name]
 const vertex=[],color=[]
 for(const [hex,indices] of Object.entries(parts)){
  if(['ffefc0','c75731','ffe2a1','df863a','cb3830'].includes(hex))continue
  const c=new T.Color('#'+({'fff3ca':'ffe6b4','714126':'955122','763f29':'683522'}[hex]||hex))
  for(const i of indices){
   vertex.push(coords[i*3]/1000,coords[i*3+1]/1000,coords[i*3+2]/1000)
   color.push(c.r,c.g,c.b)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertex,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.computeVertexNormals()
 return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88}))
}
function sailboat(){
 const ship=new T.Group()
 ship.add(hull('Voilier'))
 const rail=[],wood=new T.MeshStandardMaterial({color:0x985230})
 function rod(a,b,r){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u)
  const beam=new T.CylinderGeometry(r,r,dir.length(),6,1,true)
  beam.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()))
  beam.translate(...u.lerp(v,.5).toArray())
  rail.push(...beam.toNonIndexed().attributes.position.array)
  beam.dispose()
 }
 for(const s of [-1,1]){
  rod([s*.097,.14,-.415],[0,.91,.08],.003)
  rod([s*.103,.145,-.416],[s*.158,.127,-.22],.008)
  rod([s*.158,.127,-.22],[s*.14,.12,.128],.008)
 }
 for(let i=0;i<5;i++)rod([-.102,.092-i*.03,-.419],[.102,.092-i*.03,-.419],.012)
 // Deux voiles bordées de toile, gonflées et orientées de part et d’autre du mât.
 const canvas=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,emissive:0x7d4409})
 for(const side of [-1,1]){
  const sail=new T.PlaneGeometry(1,1,18,16),pos=sail.attributes.position,colors=[]
  const edge=[],foot=[]
  for(let i=0;i<pos.count;i++){
   const h=pos.getY(i)+.5,u=pos.getX(i)+.5
   const billow=.106*sin(PI*u)*(.4+.6*sin(PI*h))
   const reach=(side===1?.43:.29)*(1-h**1.32)*u
   const x=-side*(.014+reach+billow*.63)
   const z=.078+side*(reach*.86+billow+.016)
   const y=.23+h*(side===1?.65:.59)+.043*u*(1-h)-.024*sin(PI*u)*(1-h)
   pos.setXYZ(i,x,y,z)
   const color=new T.Color(i%19===0||i%19===18||i>=304?0xbf671d:side===1?0xffba39:0xffe6a3)
   color.multiplyScalar(.91+.09*cos(u*PI*8))
   colors.push(color.r,color.g,color.b)
   if(i%19===18)edge.push([x,y,z])
   if(i>=304)foot.push([x,y,z])
  }
  sail.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  sail.computeVertexNormals()
  ship.add(new T.Mesh(sail,canvas))
  for(const seam of [foot,edge])for(let i=1;i<seam.length;i++)rod(seam[i-1],seam[i],.003)
  rod(edge.at(-1),[0,.13,side===1?.477:-.419],.003)
 }
 const rig=new T.BufferGeometry()
 rig.setAttribute('position',new T.Float32BufferAttribute(rail,3))
 rig.computeVertexNormals()
 ship.add(new T.Mesh(rig,wood))
 const pennant=new T.Mesh(new T.PlaneGeometry(.245,.064,10,1),new T.MeshBasicMaterial({color:0xc8361e,side:T.DoubleSide}))
 pennant.position.set(-.122,.921,.08)
 ship.add(pennant)
 ship.userData.wave=t=>{
  const p=pennant.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   const k=.5-p.getX(i)/.245
   p.setZ(i,k*.038*sin(8*k-5*t))
   p.setY(i,(i<11?.031:-.031)*(1-.29*k)+k*.018*sin(7*k-5*t))
  }
  p.needsUpdate=true
 }
 return ship
}

// Mouettes articulées au-dessus du sillage.
function gull(){
 const bird=new T.Group()
 for(const s of [-1,1]){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.18*s,.13,0,.32*s,.14,0,.55*s,.055,0,.31*s,.08,0,.17*s,.05,0,0,-.045,0],3))
  g.setIndex([0,1,5,0,5,6,1,2,4,1,4,5,2,3,4])
  bird.add(new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,color:0xfff9e4})))
 }
 return bird
}

const fragment=/* glsl */`
 varying vec2 uv0;
 uniform sampler2D rocks,sky;
 uniform vec2 size,boat,heading;
 uniform vec3 land[5];
 uniform float time,zoom,lengthBoat,speed,limit,run;
 float hash(vec2 p){
  vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float n(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 float sq(float x){return x*x;}
 void main(){
  vec2 st=vec2(uv0.x,1.-uv0.y),p=st*size;
  float horizon=mix(-.03,.345,smoothstep(.35,1.,zoom));
  float depth=max(.001,st.y-horizon);
  float aspect=size.x/size.y;
  vec2 q=vec2((st.x-.5)*aspect,st.y);
  vec2 sea=vec2(q.x*6.,q.y*6.-3.2)/max(.18,1.+zoom*(q.y*2.7-1.6));
  float t=time;
  sea.y-=t*.018+run;
  float slow=n(sea*1.35+vec2(t*.042,0.));
  float swell=n(sea*vec2(5.,11.)+vec2(0.,2.*slow+t*.38));
  vec2 flow=sea*vec2(21.,66.)+vec2(1.7*swell,t*.64+slow*3.);
  float ripples=n(flow)+.44*n(flow*2.7-t*.85);
  float glint=smoothstep(1.09,1.49,ripples+.12*swell);
  float shelf=0.,ring=0.;
  for(int i=0;i<5;i++){
   vec3 l=land[i];
   vec2 v=(p-l.xy)/l.z;
   float radius=length(vec2(v.x,v.y*1.9-.18))+.09*slow+.038*swell;
   shelf=max(shelf,1.-smoothstep(.38,.96,radius));
   ring=max(ring,(1.-smoothstep(.44,.67,radius))*smoothstep(.33,.48,radius));
  }
  vec3 base=mix(vec3(.026,.206,.32),vec3(.025,.508,.55),.18+.64*slow+.22*st.y);
  base=mix(base,vec3(.16,.78,.70),shelf*.82);
  base+=vec3(.035,.09,.087)*(swell+.48*ripples-.76);
  base+=vec3(.21,.30,.30)*glint+ring*vec3(.19,.28,.21)*(.6+.4*sin(24.*swell+t));
  float sun=exp(-sq((st.x-.235)*aspect/(.025+.185*depth)));
  base+=vec3(1.,.87,.52)*sun*(.08+glint*.92)*(.11+.89*zoom);
  base=mix(base,vec3(.86,.91,.90),zoom*exp(-depth*7.)*.88);
  vec2 skyUV=vec2((st.x-.5)*min(1.,aspect*1.72)+.5-.055*(1.-smoothstep(.46,.59,aspect)),1.-(st.y-horizon+.345)/.345);
  vec3 clouds=texture2D(sky,vec2(skyUV.x,.995-skyUV.y*.99)).rgb;
  base=mix(base,clouds,1.-smoothstep(horizon-.004,horizon+.007,st.y));
  // Sillage ouvert en V, petite onde au mouillage, ombre de la coque.
  vec2 rel=(p-boat)/lengthBoat;
  vec2 a=vec2(dot(rel,vec2(heading.y,-heading.x)),dot(rel,heading));
  float trail=max(0.,-a.y);
  float spread=.14+trail*.39+.065*(swell-.5);
  float froth=(1.-smoothstep(.0,.08+.18*trail,abs(abs(a.x)-spread)))*smoothstep(-.4,.1,-a.y);
  float crest=froth*(1.-smoothstep(.1,2.4,trail))*(.2+.67*speed);
  base*=1.-.4*exp(-sq(a.x*4.)-sq(a.y*2.));
  base=mix(base,vec3(.93,1.,.96),clamp(crest*(.28+1.12*ripples),0.,1.));
  for(int i=4;i>=0;i--){
   vec3 l=land[i];
   vec2 v=(p-l.xy)/l.z+vec2(.5,.57);
   if(min(v.x,v.y)>.003&&max(v.x,v.y)<.997){
    int j=min(i,3);
    vec2 origin=vec2(float(j%2),float(j/2));
    vec4 island=texture2D(rocks,(origin+v)*.5);
    float fog=i<3?step(limit,float(i)):0.;
    vec3 col=mix(island.rgb,vec3(.58,.68,.67),.60*fog);
    base=mix(base,col,island.a*(i>=3?1.:step(float(i),limit)));
   }
  }
  for(int i=1;i<3;i++){
   if(float(i)<limit)continue;
   vec2 v=(p-land[i].xy)/land[i].z;
   if(abs(v.x)>.95||abs(v.y)>.62)continue;
   vec2 drift=vec2(.047*t,.016*t);
   float cloud=n(v*vec2(4.,6.)-drift)+.56*n(v*vec2(8.,14.)+drift)+.22*n(v*vec2(20.,40.)-drift*2.);
   float radius=length(v*vec2(.86,1.43)+vec2(0.,-.045))+.25*(.84-cloud);
   float veil=(1.-smoothstep(.14,.66,radius))*smoothstep(.24,1.29,cloud);
   if(float(i)>limit)veil=max(veil,.60*(1.-smoothstep(.2,.48,radius)));
   base=mix(base,vec3(.90,.95,.97),veil*.89);
  }
  gl_FragColor=vec4(base,1.);
 }`

export function seaView(renderer,redraw){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,1,1,0,.1,6000)
 camera.position.z=3000
 const loader=new T.TextureLoader()
 function texture(file){
  const map=loader.load(new URL('../../assets/atlas/'+file+'.webp',import.meta.url).href,redraw)
  map.flipY=false
  return {value:map}
 }
 const u={rocks:texture('escales'),sky:texture('aube'),time:{value:0},zoom:{value:0},
  run:{value:0},speed:{value:0},lengthBoat:{value:0},limit:{value:1},size:{value:new T.Vector2()},
  heading:{value:new T.Vector2()},boat:{value:new T.Vector2()},
  land:{value:Array.from({length:5},()=>new T.Vector3())}}
 const sea=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:u,vertexShader:'varying vec2 uv0; void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:fragment,depthWrite:false,depthTest:false
 }))
 sea.frustumCulled=false;sea.renderOrder=-10
 scene.add(sea)
 const ship=sailboat(),pivot=new T.Group(),sun=new T.DirectionalLight(0xffedc2,2.45)
 sun.position.set(-2,4,2)
 pivot.add(ship);scene.add(pivot,sun,new T.HemisphereLight(0xfff6e5,0xaedfec,1.97))
 const dolphins=[hull('Dauphin'),hull('Dauphin')]
 dolphins[1].material=dolphins[0].material
 scene.add(...dolphins)
 const birds=[gull(),gull(),gull()]
 scene.add(...birds)
 function draw(layout,w,h,time,limit,id=1,progress=0){
  const {points,launch,scale}=layout,dest=points[id-1]
  camera.right=w;camera.top=h;camera.updateProjectionMatrix()
  const ride=smooth(progress/.62),zoom=smooth((progress-.17)/.46),approach=smooth((progress-.49)/.51)
  const span=min(w,h),turn=sin(ride*PI)*scale*.31
  const dx=dest.x-launch.x,dz=dest.y-launch.y
  let x=launch.x+dx*ride*.72+turn,y=launch.y+dz*ride*.72
  // La caméra descend dans l’axe du bateau, le décor lointain glisse moins vite.
  const length=mix(scale*.41,span*.43,zoom)
  const bx=mix(x,w*(.45+.016*sin(time*1.7)),zoom)
  const by=mix(y,h*(.78-.04*approach),zoom)
  const initial=Math.atan2((points[0].x-launch.x)*.72+scale*.31*PI,(launch.y-points[0].y)*.72)
  const bearing=Math.atan2(dx*.72+cos(PI*ride)*scale*.31*PI,-dz*.72)
  const theta=mix(mix(initial,bearing,smooth(progress/.18)),.16+.065*sin(time*1.5),zoom)
  const destinations=[...points,{x:w*.002,y:h*.87,size:scale*.96},{x:w*.97,y:h*.403,size:scale*.30}]
  for(const [i,l] of destinations.entries()){
   const goal=i===id-1
   const fx=goal?w*(.60-.053*approach):(l.x>dest.x?1.38:-.38)*w
   const fy=goal?h*(.36+.069*approach):h*.365
   const size=goal?span*(.16+.30*approach):span*.19
   const drift=1+zoom*(1-zoom)*1.3
   u.land.value[i].set(mix(bx+(l.x-x)*drift,fx,zoom),mix(by+(l.y-y)*drift,fy,zoom),mix(l.size*drift,size,zoom))
  }
  u.run.value=progress*1.9;u.size.value.set(w,h);u.time.value=time;u.zoom.value=zoom;u.limit.value=limit
  u.boat.value.set(bx,by);u.heading.value.set(sin(theta),-cos(theta))
  u.lengthBoat.value=length;u.speed.value=smooth(progress*9)
  pivot.position.set(bx,h-by+sin(2.4*time)*length*.014,0)
  pivot.scale.setScalar(length)
  pivot.rotation.x=mix(.85,.21,zoom)
  ship.rotation.set(.022*sin(2*time),PI-theta,.044*cos(1.8*time),'YXZ')
  ship.userData.wave(time)
  for(const [i,bird] of birds.entries()){
   const t=time*.43+i*1.8
   bird.position.set(w*(.48+.38*sin(t*.60)+i*.04),h*(1-mix(.44+.088*sin(t),.127+.06*sin(t),zoom)),span)
   bird.scale.setScalar(mix(.044,.109,zoom)*span*(i===0?1:.73))
   bird.rotation.z=.14*cos(t)
   bird.children[0].rotation.z=.15+.22*sin(t*7.)
   bird.children[1].rotation.z=-bird.children[0].rotation.z
  }
  // Un saut décalé à tribord. Les dauphins plongent avant l’arrivée.
  for(const [i,dolphin] of dolphins.entries()){
   const k=(progress-.747-i*.066)/.114,leap=1-k*k
   dolphin.visible=leap>0
   if(!dolphin.visible)continue
   dolphin.scale.setScalar(span*(.21-i*.042)*smooth(leap*3))
   dolphin.position.set(w*.5+span*(.34-.066*k+.068*i),h*.36+span*(.09*leap+.032*k-.07*i),0)
   dolphin.rotation.set(-.83*k,-1.96,.14,'YXZ')
  }
  renderer.render(scene,camera)
 }
 return {draw}
}
