import {handover,openWaterShader} from './arrival.js'
import {regions} from './regions.js'
import {harbourLife} from './harbour-life.js'
import * as T from '../../vendor/three.module.min.js'
import {archipelago,visibleShores} from './archipelago.js'
import {anchor,passage,pitch} from './passage.js'
import {marineModels} from './marine-models.js'

const {sin,cos,min,max,PI}=Math
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
const mix=(a,b,t)=>a+(b-a)*t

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
 const canvas=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,emissive:0x412b16})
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
   const color=new T.Color(i%19===0||i%19===18||i>=304?0xbf671d:side===1?0xd6ac6c:0xf0dfbb)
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

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
// Déprojection des repères tactiles sur la mer pour les deux orientations.
export function layout(w,h,sea=regions[0]){
 const aspect=w/h,wide=aspect>1.06,height=wide?max(25,41/aspect):min(56,max(39,23.8/aspect))
 const distance=height/(2*Math.tan(PI/13))
 const spots=sea.id==='gorges'?(wide?
  [[.16,.5,1.87,.26],[.47,.5,1.82,-.24],[.79,.52,1.97,-.12],[.87,.19,1.72,.26],[.56,.19,1.82,.64],[.245,.19,1.78,-.46]]:
  [[.69,.68,1.98,.24],[.23,.56,1.91,-.33],[.73,.46,1.87,.58],[.25,.354,1.88,.27],[.7,.24,1.89,-.42],[.25,.137,1.79,-.08]]):
  sea.id==='wind'?(wide?
  [[.36,.49,1.98,-.38],[.81,.49,1.89,.38],[.57,.26,1.73,-.84],[.137,.25,1.69,.55],[.875,.179,1.52,.23]]:
  [[.724,.65,2.13,.37],[.247,.505,2.12,-.28],[.697,.365,1.93,-.42],[.25,.236,1.97,.28],[.692,.137,1.76,.7]]):
  sea.id==='opal'?(wide?
  [[.39,.51,2.16,-.46],[.84,.438,2.12,.28],[.166,.29,1.98,-.64],[.614,.281,1.94,1.07]]:
  [[.69,.526,2.34,.23],[.235,.393,2.18,-.28],[.683,.186,2.03,-.28],[.255,.632,2.04,1.04]]):wide?[[.55,.50,2.38,-.94],[.195,.35,2.08,.22],[.805,.29,1.96,-.3]]:
  [[.67,.571,2.78,-.54],[.252,.364,2.54,.28],[.71,.207,2.11,-.19]]
 function location(u,v){
  const z=(v-.5)*height/(sin(pitch)+(v-.5)*height*cos(pitch)/distance)
  const span=height*(1-z*cos(pitch)/distance)
  return V((u-.5)*span*aspect,0,z)
 }
 const points=spots.map(([u,v,r,angle],i)=>{
  // Le dessin et la mer partagent les mêmes amers, même sur écran court.
  if(wide&&h<560){
   const rows={gorges:[[.17,.60],[.49,.62],[.815,.60],[.83,.285],[.51,.29],[.19,.28]],
    wind:[[.32,.60],[.70,.615],[.5,.29],[.168,.28],[.83,.28]],
    opal:[[.375,.60],[.805,.57],[.21,.30],[.62,.29]],
    north:[[.52,.56],[.21,.315],[.79,.315]]}
   ;[u,v]=rows[sea.id][i]
  }else if(!wide){
   v=.21+(v-.137)*.916
  }
  // Le ponton donne sur le large, à côté du nom et non sous la légende.
  angle=(u>.55?-1:1)*(1.32+.17*Math.abs(angle))
  const {x,z}=location(u,v)
  const size=2*r*h/(height*(1-z*cos(pitch)/distance))
  const foreshortening=sin(pitch)*distance/(distance-z*cos(pitch))
  return {id:sea.islands[i],x,z,r,angle,size,left:u*w,top:v*h,foreshortening}
 })
 return {sea,points,reefs:[],distance,aspect,wide,launch:location(wide?(sea.id==='gorges'?.32:.11):.14,wide?.54:.718)}
}
function ocean(kit,land){
 const u={horizon:{value:V(.745,.797,.807)},detail39:kit.detail39,depthMap:{value:land.depth},contactMap:{value:land.contact},lightField:{value:land.contact},
  offshore:{value:0},alpine:{value:0},opal:{value:0},fogStart:{value:0},fogEnd:{value:0},time:{value:0},cloudMix:{value:.28},mistMix:{value:.035},nightMix:{value:0},lampMix:{value:0},sunPower:{value:.8},vista39:{value:.66},
  warmTint:{value:V(1,.83,.62)},sideSun:{value:1},dusk:{value:0},beacons:{value:Array.from({length:4},()=>new T.Vector4())},
  mapUV:{value:V(1/64,.5,.5)},boat:{value:new T.Vector2()},heading:{value:new T.Vector2()},speed:{value:0},size:{value:1}}
 const mat=new T.ShaderMaterial({uniforms:u,vertexShader:`
 varying vec3 p;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:kit.cloudCode+`
 uniform sampler2D contactMap, lightField;
 uniform vec3 horizon;uniform float offshore,opal,alpine;uniform vec3 warmTint; uniform float dusk,time,speed,size,fogStart,fogEnd;
 uniform vec2 boat,heading;
 varying vec3 p;
 `+kit.seaCode+openWaterShader+`
 void main(){
  vec3 water=seaSurface35(p,time);
  float grey=dot(water,vec3(.3,.55,.15));
  water=mix(water,vec3(grey),.17);
  water=mix(water,water*vec3(.85,.96,1.06)+vec3(.05,.022,.073),opal*(1.-nightMix)*.86);
  vec2 rel=(p.xz-boat)/size;
  if(offshore>0.)water=mix(water,openWater(rel,time,opal),offshore);
  float aft=-dot(rel,heading);
  float side=abs(dot(rel,vec2(heading.y,-heading.x)));
  float swell=texture2D(detail39,p.xz*.78+time*.052).g;
  water=mix(water,water*vec3(.88,1.05,.94)+vec3(.028,.052,.04),alpine*(1.-nightMix)*(1.-offshore)*.74);
  float wake=1.-smoothstep(.0,.13+.06*max(0.,aft),abs(side-.18-.27*aft+.1*(swell-.5)));
  float foam=clamp(wake+.3*(1.-smoothstep(.04,.44,side)),0.,1.);
  water*=1.-.44*exp(-side*side*15.-aft*aft*3.);
  water=mix(water,vec3(.85,.89,.82),speed*foam*smoothstep(-.4,.12,aft)*(1.-smoothstep(.2,3.9,aft))*(.21+.62*swell));
  // Même profondeur optique que le relief, y compris au ras des vagues.
  float dist=-(viewMatrix*vec4(p,1.)).z;
  water=mix(water,horizon,smoothstep(fogStart,fogEnd,dist));
  gl_FragColor=vec4(water,1.);
 }`})
 const plane=new T.Mesh(new T.PlaneGeometry(340,340),mat)
 plane.rotation.x=-PI/2
 return {plane,u}
}
// Bancs de brume orientés vers la caméra.
function mist(scene,detail39,index){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{detail39,t:{value:0},opacity:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D detail39;uniform float t,opacity;
 void main(){
 vec2 a=v-.5;
 float m=texture2D(detail39,v*.86+vec2(t*.012,t*.004)).r;
 float n=texture2D(detail39,v*.54+vec2(-t*.01,t*.017)).g;
 float rim=length(a)+.21*(m-.5)+.07*(n-.5);
 float edge=1.-smoothstep(.38,.5,max(abs(a.x),abs(a.y)));
 gl_FragColor=vec4(.81+m*.11,.847+m*.1,.86+m*.1,(1.-smoothstep(.13,.46,rim))*edge*opacity*(.56+.62*n));
 }`})
 const cloud=new T.Mesh(new T.PlaneGeometry(1,1),mat)
 scene.add(cloud)
 return (camera,pos,time,opacity)=>{
  cloud.visible=opacity>0
  if(!cloud.visible)return
  cloud.quaternion.copy(camera.quaternion)
  cloud.position.set(pos.x+pos.r*.15*sin(index+time*.2),pos.r*.83,pos.z+.58)
  cloud.scale.set(pos.r*4.85,pos.r*3.44,1)
  mat.uniforms.t.value=time+index*71;mat.uniforms.opacity.value=opacity
 }
}
export function seaView(renderer,kit,c){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(360/13,1,.04,190)
 const land=archipelago(scene,kit),{plane,u}=ocean(kit,land)
 const ship=sailboat(),sun=new T.DirectionalLight(0xffedcb,2.02)
 ship.scale.setScalar(1.13)
 sun.position.set(-11,21,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:.1,far:57})
 sun.shadow.bias=-.00032;sun.shadow.normalBias=.021
 const sky=new T.Mesh(new T.SphereGeometry(130,24,12),new T.ShaderMaterial({
  uniforms:{time:u.time,grain:kit.detail39,atmosphere:{value:V(.745,.797,.807)},dark:{value:0}},side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;uniform sampler2D grain;uniform float time,dark;uniform vec3 atmosphere;
  void main(){
   vec3 d=normalize(v);
   vec2 q=d.xz*.066/(max(d.y,0.)+.09)+time*.001;
   vec2 cloud=texture2D(grain,q).rg;
   float haze=smoothstep(.43,.76,cloud.x*.88+.12*cloud.y);
   vec3 sky=mix(atmosphere,mix(vec3(.39,.61,.75),vec3(.029,.05,.106),dark),smoothstep(.0,.42,d.y));
   gl_FragColor=vec4(mix(sky,mix(vec3(.95,.94,.89),atmosphere,dark),haze*.7*smoothstep(.0,.09,d.y)),1.);
  }`}))
 scene.add(sky)
 scene.background=new T.Color(0xbecbce);scene.fog=new T.Fog(0xbecbce,18,57)
 const air=new T.HemisphereLight(0xfffaff,0xbac6ce,1.73)
 scene.add(plane,ship,sun,air)
 const life=harbourLife(scene,kit)
 // Un voile local cache les détails de chaque terre encore inconnue.
 const veils=Array.from({length:max(...regions.map(r=>r.islands.length))},(_,i)=>[mist(scene,kit.detail39,4+i),mist(scene,kit.detail39,9+i)])
 const fog=[0,1,2].map(i=>mist(scene,kit.detail39,i))
 const birds=[gull(),gull(),gull()],dolphin=hull('Dauphin')
 scene.add(...birds,dolphin)
 let signature,departureShores
 function draw(area,time,id,progress,castOff=null){
  const title=castOff!==null
  const {aspect,distance,points}=area
  const travelling=!!id,port=area.sea.islands.includes(c.data.port)?c.data.port:0
  const p=points.find(p=>p.id===id)||points[0]
  const flight=travelling?passage(area,port,id,progress,time):null
  // Ouvrir la sauvegarde peut modifier l'état de la destination. Le
  // paysage de départ reste celui que le joueur vient de sélectionner.
  if(!travelling)departureShores=null
  const stages=departureShores||(title?area.points.map(()=>'sea'):visibleShores(c.data,0,c.limit,area.sea.islands))
  if(travelling)departureShores=stages
  const key=[area.sea.id,area.aspect,area.height,...stages].join('/')
  if(signature!==key){
   signature=key
   land.update(area,c.data,stages)
   renderer.shadowMap.needsUpdate=true
  }
  const {position,behind,direction,yaw,scale,close,speed,coast}=flight||
   {position:anchor(area,port),direction:V(Math.sin(2.59),0,Math.cos(2.59)),behind:V(0,0,1),
    yaw:2.59-PI,scale:1.94,close:0,speed:0,coast:1}
  ship.scale.setScalar(scale)
  ship.rotation.set(.039*sin(2.4*time),yaw+PI,.07*sin(1.7*time)-.052*close,'YXZ')
  ship.position.copy(position);ship.position.y=.045+.026*sin(time*2.7)
  ship.userData.wave(time)
  const opal=area.sea.id==='opal',tide=.5-.5*cos(time*.092)
  const night=title?0:smooth((tide-.58)/.4)*coast
  const breeze=.5+.5*sin(time*.16+1.6*p.angle)
  const squall=travelling?smooth((progress-.19)/.17)*(1-smooth((progress-.42)/.26)):0
  sun.intensity=2.02-1.79*night-.55*squall-(opal?.28:0)
  air.intensity=1.73-.93*night
  air.color.setHex(opal?0xe5f0ff:0xfffaff).lerp(new T.Color(0x7394ce),night)
  u.alpine.value=area.sea.id==='wind'?1:0
  u.opal.value=opal?1:0;u.nightMix.value=night
  u.cloudMix.value=title?.28:(opal?.49:.25)+.12*breeze+.22*squall
  u.mistMix.value=title?.035:(opal?.085:.024)+.024*breeze+(opal?.16:.048)*squall
  land.move(time,0,V(),night,0)
  life(area,c.data,time,!title,coast,night)
  u.mapUV.value.set(1/64,.5,.5)
  u.offshore.value=smooth((progress-.115)/(handover-.115))
  u.time.value=time;u.speed.value=speed
  u.boat.value.set(position.x,position.z);u.heading.value.set(direction.x,direction.z)
  u.size.value=scale;u.vista39.value=title?.11:.89-.8*close
  const centre=V(0,.047,0)
  if(flight){
   camera.position.copy(flight.camera)
   centre.copy(flight.centre)
  }else camera.position.copy(centre).addScaledVector(V(0,sin(pitch),cos(pitch)),distance)
  // Le sillage mène au bateau gravé en bas à gauche du papier.
  // Le plan débute au ras des voiles, puis le mât s’aligne sur la gravure.
  if(title){
   const rise=smooth((castOff-2.6)/7.6),distance=(aspect<1?3.48:3.1)*(1+rise*4.8)
   const turn=.62-.76*smooth(castOff/7),pitch=.106+1.29*rise
   const x=-1.9+.38*castOff,z=5-castOff*.92
   ship.position.set(x,.04+.024*sin(time*2.7),z)
   ship.rotation.y=PI-.39
   ship.scale.setScalar(1)
   u.boat.value.set(x,z);u.size.value=1;u.offshore.value=.68
   u.heading.value.set(.38,-.925);u.speed.value=.94
   centre.set(x,.54*(1-rise),z)
   camera.position.copy(centre).addScaledVector(V(sin(turn)*cos(pitch),sin(pitch),cos(turn)*cos(pitch)),distance)
   camera.position.y+=.028*sin(time*.78)
   sky.material.uniforms.atmosphere.value.set(.97,.78,.62)
  }
  u.horizon.value.copy(sky.material.uniforms.atmosphere.value)
  sky.position.copy(camera.position)
  camera.aspect=aspect;camera.fov=title?Math.min(65,46/Math.min(1,aspect*2.05)):flight?.fov??360/13
  camera.lookAt(centre);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  const reveal=smooth((progress-.28)/.29)
  const focus=flight?.zoom??0
  u.fogStart.value=scene.fog.near=title?20:mix(distance+8,mix(9,17,reveal),focus)
  u.fogEnd.value=scene.fog.far=title?50:mix(distance+44,mix(49,62,reveal),focus)
  for(const [i,cloud] of fog.entries()){
   const t=time*.039+i*2.35
   cloud(camera,{x:cos(t)*area.aspect*distance*.21,z:sin(t)*distance*.17,r:3.4},time,title?0:(opal?.36:.18)*coast*(1-.64*night))
  }
  for(const [i,[low,high]] of veils.entries()){
   if(!points[i]){low(camera,p,time,0);high(camera,p,time,0);continue}
   const site=points[i],locked=stages[i]==='fog'
   const alpha=(locked?.83:stages[i]==='unseen'?.46:0)*coast*(1-.54*night)
   low(camera,{...site,z:site.z+.23*site.r,r:site.r*.92},time,alpha)
   high(camera,{...site,z:site.z+.65*site.r,r:site.r*1.03},time,alpha*.67)
  }
  const clue=points[stages.indexOf('unseen')],unseen=!!clue
  for(const [i,bird] of birds.entries()){
   const t=time*.36+i*.51
   if(title){
    const a=castOff*.75+i*.52
    bird.position.copy(ship.position).add(V(1.3*sin(a*.67)-.53+i*.29,1.52+.22*cos(a*2),-4.3-.67*i))
    bird.scale.setScalar(.32-i*.034)
   }else if(unseen){
    bird.position.set(clue.x+1.24*cos(t)+.47*(i-1),1.63+.4*sin(3*t),clue.z+.85*sin(t)-.44*i)
    bird.scale.setScalar((.89-.08*i)*coast)
   }else{
    bird.position.set(1.8*cos(t)+.61*i,1.48+.38*sin(3*t),3.1*sin(t)-1.4)
    bird.scale.setScalar((.41-.036*i)*coast)
   }
   bird.rotation.y=.72*sin(t);bird.rotation.z=.16*cos(t)
   bird.children[0].rotation.z=.15+.22*sin(t*7.)
   bird.children[1].rotation.z=-bird.children[0].rotation.z
  }
  const leap=((time%18)-7)/1.21
  dolphin.visible=!title&&Math.abs(leap)<1
  if(dolphin.visible){
   dolphin.position.copy(V(-4,0,1))
   dolphin.position.addScaledVector(V(1,0,0),-leap*1.2)
   dolphin.position.addScaledVector(V(1,0,0),1.04)
   dolphin.position.y=.32-.65*leap*leap
   dolphin.rotation.set(-leap*.87,PI,0,'YXZ');dolphin.scale.setScalar(.71*coast)
  }
  renderer.render(scene,camera)
 }
 function waterline(id){
  const {clientWidth,clientHeight}=renderer.domElement
  return land.waterline(id,camera,clientWidth,clientHeight)
 }
 const deck={boat:ship,sky,birds,dolphin,sun,air}
 function restore(){
  scene.add(ship,sky,...birds,dolphin)
  sky.material.uniforms.atmosphere.value.set(.745,.797,.807)
  sky.material.uniforms.dark.value=0
  renderer.shadowMap.needsUpdate=true
 }
 return {draw,waterline,deck,restore,invalidate(){signature=departureShores=undefined}}
}
