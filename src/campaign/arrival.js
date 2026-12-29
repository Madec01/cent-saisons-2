import * as T from '../../vendor/three.module.min.js'
import {passage} from './passage.js'
const {sin,cos,tan,PI,max,min}=Math
const mix=(a,b,t)=>a+(b-a)*t
const ease=(t,a,b)=>{const u=max(0,min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
const vector=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const handover=.187

// Un couloir de mouillage droit. Chaque tuile est majorée par son disque
// circonscrit, avec une réserve pour le ponton, la coque et les rochers.
export function landfall(tiles,heading){
 const forward=vector(sin(heading),0,cos(heading)),right=vector(forward.z,0,-forward.x)
 const sites=tiles.map(t=>({x:t.x*right.x+t.z*right.z,z:t.x*forward.x+t.z*forward.z}))
 const middle=(min(...sites.map(t=>t.x))+max(...sites.map(t=>t.x)))/2
 const land=sites.filter((_,i)=>tiles[i].f!==4)
 const lane=(land.length?land:sites).reduce((a,b)=>Math.abs(a.x-middle)<Math.abs(b.x-middle)?a:b).x
 let stop=-Infinity
 for(const p of sites){
  const d=Math.abs(p.x-lane)
  if(d<3.45)stop=max(stop,p.z+Math.sqrt(3.45**2-d*d))
 }
 return {anchor:forward.clone().multiplyScalar(stop).addScaledVector(right,lane),forward,right}
}

// Le champ se resserre autour du même plan de mise au point. Quand k
// atteint zéro, les sommets sont projetés exactement comme dans le jeu.
export function lens(camera,width,aspect,depth,k,far){
 const near=.048
 const m=k/depth,b=1-k
 const a=(m*(far+near)+2*b)/(far-near)
 camera.projectionMatrix.set(2/width,0,0,0, 0,2*aspect/width,0,0,
  0,0,-a,-(m*near+b)-a*near, 0,0,-m,b)
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
}
export function approachView(tiles,area,port,id,time,t,frame){
 const flight=passage(area,port,id,t,time),heading=area.points.find(p=>p.id===id).angle
 const {forward,right,anchor}=landfall(tiles,heading)
 const u=max(0,(.872-t)/(.872-handover)),size=min(1,tiles.length/24)
 const distance=(38+18*size)*u**1.58
 const ship=anchor.clone().addScaledVector(forward,distance)
 const rise=ease(t,.604,.985),steer=ease(t,.52,.953),sea=ease(t,.31,.60)
 const deck=ship.clone().add(flight.camera.clone().sub(flight.position))
 const look=flight.centre.clone().sub(flight.camera).normalize()
 const pitch=Math.asin(-look.y)
 // À la sortie du zoom, garder le même angle au-dessus du pont. La
 // remontée prend le relais avant que le navire ne masque le rivage.
 const shoulder=.38*sea*(1-rise)
 const chase=ship.clone().addScaledVector(forward,area.aspect>1?4.7:3.58).addScaledVector(right,shoulder)
 chase.y=(area.aspect>1?1.52:1.36)+.022*sin(time*1.41)
 deck.lerp(chase,ease(t,.31,.51))
 const finalPitch=mix(pitch,.087,sea)
 const axis=vector(-forward.x*cos(finalPitch),-sin(finalPitch),-forward.z*cos(finalPitch))
 look.lerp(axis,ease(t,.32,.55)).normalize()
 const aim=vector(frame.cx,frame.cy,frame.cz)
 const origin=deck.clone().addScaledVector(look,4.2)
 const focus=origin.clone().lerp(aim,steer)
 const eyePitch=mix(Math.asin(-look.y),frame.pitch,rise)
 const yaw=mix(Math.atan2(-look.x,-look.z),0,ease(t,.64,.975))
 const targetDepth=frame.free===false?55:max(55,frame.width*1.6*max(1,1/area.aspect))
 const depth=4.2*(targetDepth/4.2)**rise
 const eye=focus.clone().addScaledVector(vector(sin(yaw)*cos(eyePitch),sin(eyePitch),cos(yaw)*cos(eyePitch)),depth)
 const fov=mix(flight.fov,area.aspect>1?35:47,sea)
 const width=2*4.2*tan(fov*PI/360)*area.aspect
 const span=width*(frame.width/width)**rise
 return {ship,eye,focus,depth,span,rise,heading,flight,forward,shore:distance}
}

// Les deux mers n'ont pas la même origine. Au raccord, les petites
// vagues sont repérées par rapport à la coque dans les deux scènes.
export const openWaterShader=`
 vec3 openWater(vec2 rel,float time,float opal){
  vec2 uv=rel*vec2(.19,.32)+time*vec2(.012,.036);
  vec3 swell=texture2D(detail39,uv).rgb;
  float crest=smoothstep(.71,.95,swell.g+.18*swell.b);
  return mix(vec3(.13,.46,.54),vec3(.15,.43,.54),opal)
   +vec3(.06,.12,.13)*(swell.r-.5)+.058*crest;
 }`
export const surfUniforms={
 offshore419:{value:new T.Vector2()},bow419:{value:new T.Vector4(0,0,0,0)},course419:{value:new T.Vector4()},horizon419:{value:vector()}
}
export const surfShader=openWaterShader+`
 uniform vec2 offshore419;
 uniform vec4 bow419,course419;
 uniform vec3 horizon419;
 vec3 crossing419(vec3 water){
  if(bow419.w<0.){
   float range=-(viewMatrix*vec4(p,1.)).z;
   return mix(water,horizon419,smoothstep(course419.z,course419.w,range));
  }
  if(bow419.w==0.)return water;
  vec2 rel=(p.xz-bow419.xy)/max(.02,bow419.z);
  if(offshore419.x>0.)water=mix(water,openWater(rel,time,offshore419.y),offshore419.x);
  float aft=dot(rel,course419.xy);
  float side=abs(dot(rel,vec2(course419.y,-course419.x)));
  float swell=texture2D(detail39,p.xz*.78+time*.052).g;
  float eddy=texture2D(detail39,rel*.42+vec2(.044*time,-.18*time)).r;
  float foam=1.-smoothstep(.0,.14+.085*max(0.,aft),abs(side-.16-.25*aft+.19*(swell-.5)+.22*(eddy-.5)));
  foam=min(1.,foam+.3*(1.-smoothstep(.04,.44,side)));
  water*=1.-.44*exp(-side*side*15.-aft*aft*3.);
  vec3 froth=mix(vec3(.85,.89,.82),vec3(.31,.43,.50),nightMix);
  water=mix(water,froth,bow419.w*foam*smoothstep(-.4,.12,aft)*(1.-smoothstep(.2,3.9,aft))*(.14+.55*swell)*(.38+.62*smoothstep(.22,.71,eddy)));
  float dist=-(viewMatrix*vec4(p,1.)).z;
  return mix(water,horizon419,smoothstep(course419.z,course419.w,dist));
 }`

export function crossingStage(scene,water){
 const camera=new T.PerspectiveCamera()
 const fog=scene.fog=new T.Fog(0xbecbce,1e5,2e5)
 const {bow419,course419,horizon419}=surfUniforms
 let objects
 function draw(ren,kit,tiles,area,port,id,time,t,frame,night,dusk){
  const v=approachView(tiles,area,port,id,time,t,frame)
  const {eye,focus,ship,depth,rise,heading,forward,flight}=v
  camera.position.copy(eye);camera.lookAt(focus);camera.updateMatrixWorld()
  lens(camera,v.span,area.aspect,depth,1-rise,max(260,depth*3))
  const {boat,sky,birds,dolphin}=kit
  if(!objects){
   objects=[boat,sky,...birds,dolphin]
   scene.add(...objects)
  }
  water.scale.setScalar(frame.free===false?2-rise:max(2,depth/30))
  sky.position.copy(eye)
  const horizon=horizon419.value.set(.745,.797,.807)
  horizon.lerp(vector(.94,.703,.57),dusk*.82).lerp(vector(.12,.19,.31),night)
  sky.material.uniforms.atmosphere.value.copy(horizon)
  sky.material.uniforms.dark.value=night
  sky.material.uniforms.time.value=time
  const reveal=ease(t,.295,.58)
  fog.color.setRGB(horizon.x,horizon.y,horizon.z,T.SRGBColorSpace)
  fog.near=mix(6,14,reveal)+rise*depth*1.9
  fog.far=mix(26,54,reveal)+rise*depth*2.7
  const scale=flight.scale*(1-ease(t,.875,.986))
  boat.scale.setScalar(scale)
  boat.rotation.set(.039*sin(2.4*time),heading+PI,.07*sin(1.7*time)-.052*flight.close,'YXZ')
  boat.position.copy(ship);boat.position.y=.045+.026*sin(time*2.7)
  boat.userData.wave(time,0,night)
  surfUniforms.offshore419.value.set(1-ease(t,handover,.283),area.sea.id==='opal'?1:0)
  bow419.value.set(ship.x,ship.z,scale,max(.0001,flight.speed))
  course419.value.set(forward.x,forward.z,fog.near,fog.far)
  for(const [i,bird] of birds.entries()){
   const a=time*.36+i*.51
   bird.position.copy(ship).addScaledVector(forward,-8-i*1.6)
   bird.position.addScaledVector(vector(forward.z,0,-forward.x),3.8*sin(a*.71)-.6*i)
   bird.position.y=1.96+.16*i+.24*cos(a*2.1)
   bird.scale.setScalar((.51-.046*i)*flight.close*(1-ease(t,.53,.694)))
   bird.rotation.y=heading+.72*sin(a);bird.rotation.z=.16*cos(a)
   bird.children[0].rotation.z=.15+.22*sin(a*7)
   bird.children[1].rotation.z=-bird.children[0].rotation.z
  }
  const leap=(t-.49)/.116
  dolphin.visible=Math.abs(leap)<1
  if(dolphin.visible){
   dolphin.position.copy(ship).addScaledVector(forward,-1.35-leap*1.2)
   dolphin.position.addScaledVector(vector(forward.z,0,-forward.x),-.81)
   dolphin.position.y=.32-.65*leap*leap
   dolphin.rotation.set(-leap*.87,heading+PI,0,'YXZ');dolphin.scale.setScalar(.71)
  }
  ren.render(scene,camera)
 }
 function end(){
  if(objects)scene.remove(...objects)
  objects=null
  fog.near=1e5;fog.far=2e5
  bow419.value.w=0
 }
 return {draw,end}
}

export function seaDome(time,grain){
 return new T.Mesh(new T.SphereGeometry(130,24,12),new T.ShaderMaterial({
  uniforms:{time,grain,halo:{value:0},atmosphere:{value:new T.Vector3(.745,.797,.807)},dark:{value:0},overcast:{value:0}},side:T.BackSide,depthWrite:false,
  // En Relief, le recul de la caméra peut dépasser le rayon du dôme.
  // Seule la direction compte pour le ciel. Garder sa profondeur au
  // plan lointain, même pendant le raccord avec la vue orthographique.
  vertexShader:`varying vec3 v;
   void main(){
    v=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_Position.z=gl_Position.w;
   }`,
  fragmentShader:`varying vec3 v;uniform sampler2D grain;uniform float time,dark;uniform vec3 atmosphere;
  uniform float overcast,halo;
  void main(){
   vec3 d=normalize(v);
   vec2 q=d.xz*.066/(max(d.y,0.)+.09)+time*.001;
   vec2 cloud=texture2D(grain,q).rg;
   float haze=smoothstep(.43,.76,cloud.x*.88+.12*cloud.y);
   vec3 sky=mix(atmosphere,mix(vec3(.39,.61,.75),vec3(.029,.05,.106),dark),smoothstep(.0,.42,d.y));
   vec2 cirrus=texture2D(grain,q*vec2(.73,1.53)-time*.00172).gb;
   haze=clamp(.65*haze+.27*smoothstep(.31,.71,cirrus.x)+overcast*.54,0.,1.);
   vec2 st=d.xz/max(.01,1.+d.y)*112.;
   vec2 cell=floor(st);
   float star=fract(sin(dot(cell,vec2(71.37,16.91)))*4375.52);
   float speck=step(.972,star)*(1.-smoothstep(.018,.138,length(fract(st)-.5)));
   float moon=length(d-normalize(vec3(-.25,.285,-1.)));
   float bright=(.89*(1.-smoothstep(.044,.048,moon))+.17*exp(-9.*moon));
   sky+=vec3(.85,.89,.83)*(bright+.52*speck)*dark*smoothstep(.02,.17,d.y)*(1.-overcast);
   if(halo>0.){
    vec3 ring=(moon-vec3(.212,.221,.231))/.023;
    sky+=halo*dark*smoothstep(.03,.16,d.y)*(.083*exp(-ring*ring)+.062*exp(-6.*moon));
   }
   gl_FragColor=vec4(mix(sky,mix(vec3(.95,.94,.89),atmosphere,dark),haze*.7*smoothstep(.0,.09,d.y)),1.);
  }`}))
}
