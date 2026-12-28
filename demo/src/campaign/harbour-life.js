import {coaster,waterline} from './coasters.js'
import * as T from '../../vendor/three.module.min.js'
import {marineModels} from './marine-models.js'

const {sin,cos,PI,hypot,max,min}=Math
const TAU=2*PI
const at=(x,z)=>new T.Vector3(x,0,z)
const smooth=n=>{const t=max(0,min(1,n));return t*t*(3-2*t)}

function geometry(vertex,color){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertex,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.computeVertexNormals()
 return g
}
function whaleGeometry(){
 const [coords,parts]=marineModels.Baleine,vertex=[],color=[]
 for(const [hex,indices] of Object.entries(parts)){
  const c=new T.Color('#'+hex)
  for(const i of indices){
   vertex.push(coords[i*3]/1000,coords[i*3+1]/1000,coords[i*3+2]/1000)
   color.push(c.r,c.g,c.b)
  }
 }
 return geometry(vertex,color)
}
// Un circuit fermé, échantillonné à vitesse constante. Un seul port rétabli
// lance la pêche côtière, deux ports ouvrent une navette entre leurs rades.
function route(a,b,points){
 const pa=at(a.x,a.z),pb=at(b.x,b.z),across=pb.clone().sub(pa)
 const direction=a===b?at(0,1):across.normalize(),side=at(direction.z,-direction.x)
 const samples=[]
 for(let i=0;i<80;i++){
  const t=TAU*i/80
  let p
  if(a===b){
   const bearing=a.angle+t+.31
   p=pa.clone().addScaledVector(at(sin(bearing),cos(bearing)),a.r*(2.02+.18*sin(2*t)))
  }else{
   const from=pa.clone().addScaledVector(direction,a.r*1.83)
   const to=pb.clone().addScaledVector(direction,-b.r*1.83)
   p=from.lerp(to,.5+.5*cos(t)).addScaledVector(side,1.51*sin(t)+.37*sin(2*t))
  }
  // Laisser de l'eau entre les coques, les quais et les chenaux étroits.
  for(const q of points){
   const reach=q.r*1.71
   const x=q.x+sin(q.angle)*reach,z=q.z+cos(q.angle)*reach
   const dx=p.x-x,dz=p.z-z,d=hypot(dx,dz)
   if(d<2.38){
    const ang=Math.atan2(dx,dz)
    const r=1.61+.77*(d/2.38)**3
    p.set(x+r*sin(ang),0,z+r*cos(ang))
   }
  }
  samples.push(p)
 }
 return new T.CatmullRomCurve3(samples,true)
}
function wake(){
 const trail=new T.Mesh(new T.PlaneGeometry(1.48,2.2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{time:{value:0},alpha:{value:1}},
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;
   uniform float time,alpha;
   void main(){
    float u=abs(v.x-.5),t=v.y;
    float wave=.021*sin(35.*t-5.*time+4.*v.x);
    float edge=abs(u-.09-.32*t+wave);
    float trace=1.-smoothstep(.0,.045+.066*t,edge);
    float foam=.51+.26*sin(t*28.+v.x*4.-time*6.);
    float a=trace*foam+.22*(1.-smoothstep(.01,.14,u));
    gl_FragColor=vec4(.8,.96,.93,alpha*a*smoothstep(.0,.11,t)*(1.-smoothstep(.13,1.,t)));
   }`
 }))
 trail.rotation.x=-PI/2;trail.position.set(0,.009,-.98)
 return trail
}
export function harbourLife(scene,kit){
 const traffic=new T.Group()
 scene.add(traffic)
 const fleet=[1,2,0].map((kind,i)=>{
  const geometry=coaster(kind,'north',false)
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true})
  const boat=new T.Mesh(geometry.hull,mat),root=new T.Group()
  const sail=kind?new T.Mesh(geometry.sail,mat):null
  if(sail)boat.add(sail)
  const lantern=new T.Mesh(new T.OctahedronGeometry(.033),new T.MeshBasicMaterial({color:0xffe6a3,transparent:true}))
  lantern.position.set(0,.156,-.212)
  boat.add(lantern);root.add(boat);traffic.add(root)
  boat.scale.setScalar(1.58)
  root.name=['Pêche côtière','Courrier bleu','Navette des graveurs'][i]
  return {boat,kind,sail,trail:waterline(root,1.58),root,lantern}
 })
 const whale=new T.Mesh(whaleGeometry(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true}))
 whale.name='Baleine de passage'
 const spray=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xe1ffff,transparent:true,depthWrite:false}))
 const foam=wake()
 traffic.add(whale,spray,foam)
 let last,signature,paths=[]
 const tangent=at(0,0)
 return function update(area,data,time,visible,opacity,night=0){
  traffic.visible=visible&&opacity>.001
  if(!traffic.visible)return
  const key=area.points.reduce((mask,p,i)=>mask+(data.memories[p.id]?2**i:0),0)
  traffic.visible=!!key
  if(!traffic.visible)return
  if(last!==area||key!==signature){
   last=area;signature=key
   for(const {boat,kind,sail} of fleet){
    const model=coaster(kind,area.sea.id,false)
    boat.geometry=model.hull
    if(sail)sail.geometry=model.sail
   }
   const complete=area.points.filter(p=>data.memories[p.id])
   paths=[route(complete[0],complete[1]||complete[0],area.points)]
   if(complete.length>2)paths.push(route(complete[area.wide?0:1],complete[2],area.points))
   if(complete.length>3)paths.push(route(complete[1],complete[3],area.points))
  }
  fleet.forEach(({boat,sail,trail,root,lantern},i)=>{
   const path=paths[i]
   root.visible=!!path
   if(!path)return
   const u=(time*(i?.86:.97)/path.getLength()+.21+i*.46)%1
   path.getPointAt(u,root.position)
   path.getTangentAt(u,tangent)
   root.rotation.y=Math.atan2(tangent.x,tangent.z)
   root.scale.setScalar(i?.97:1.04)
   boat.position.y=.025+.012*sin(3.43*time+i)
   boat.rotation.set(.046*sin(2*time+i),0,.067*cos(time*2.2+i))
   boat.material.opacity=opacity
   if(sail)sail.scale.x=1+.14*sin(time*1.72+i)
   trail(time,opacity,night*opacity)
   lantern.material.opacity=opacity*night
  })
  // Une respiration au sud du chenal, très rarement et sans notification.
  const phase=(time+57)%79
  whale.visible=phase<6
  spray.visible=foam.visible=false
  if(!whale.visible)return
  const x=(phase-3)*1.21,z=area.launch.z*.77
  const breath=sin(PI*phase/6)
  whale.position.set(x,-.77+.90*breath,z)
  whale.rotation.set(-.42*cos(PI*phase/6),PI/2,0,'YXZ')
  whale.scale.setScalar(1.82)
  whale.material.opacity=opacity
  foam.visible=true
  foam.rotation.set(-PI/2,PI/2,0,'YXZ')
  foam.position.set(x-.86,.01,z)
  foam.material.uniforms.time.value=time
  foam.material.uniforms.alpha.value=opacity*breath*.56
  const jet=smooth((phase-1.6)/.62)*(1-smooth((phase-2.22)/1.18))
  spray.visible=jet>0
  spray.position.set(x+.53,.24+jet*.49,z)
  spray.scale.set(.07+.14*jet,.48*jet,.14*jet)
  spray.material.opacity=jet*opacity*.83
 }
}
