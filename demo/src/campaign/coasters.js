// Le même chantier construit les trois bateaux du port et les caboteurs de la carte.
// Longueur de référence 0,50, proue vers +Z. Un moule par gréement et par région.
import * as T from '../../vendor/three.module.min.js'
import {workshop} from './expedition-boat.js'
const {sin,cos,PI}=Math
const paint={
 north:[0x285460,0xb34b31,0xc0864d,0xffedc4],
 opal:[0x236b77,0xbd5c39,0xd4a263,0xffecc9],
 wind:[0x9f4331,0x29615f,0x995732,0xf5c686],
 gorges:[0x594751,0xa54a2b,0xb56b43,0xf0d4a0]
}
const moulds=new Map(),oak=0x66371f,rope=0xad7946,brass=0xf8bf5e
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89})
export function coaster(kind,region='north',near=true){
 const key=kind+region+near
 if(moulds.has(key))return moulds.get(key)
 const [trim,red,deck,cream]=paint[region]||paint.north
 const {box,beam,quad,tri,finish}=workshop(),canvas=workshop()
 const skiff=kind===0,merchant=kind===2,east=region==='wind'
 const band=merchant?trim:red,top=skiff?.043:merchant?.085:.061
 const steps=near?10:5
 for(const s of [-1,1]){
  function station(i,y,w=1){
   const t=i/steps,u=2*t-1
   const beam=(.077+.009*kind)*(.69*Math.sin(PI*t)**.66+.48*(1-t)+.072)
   return [s*w*beam,y+(.032+(east?.033:0))*u**4,.49*t-.236+.02*y*u]
  }
  const planks=near?[[-.042,.42],[.006,.88,oak],[top*.63,.98,band],[top*.78,1,cream],[top,1,band]]:[[-.034,.5],[top*.78,1,band],[top,1,cream]]
  for(let i=0;i<steps;i++){
   for(let j=1;j<planks.length;j++){
    const [y,w,c]=planks[j],[p,v]=planks[j-1]
    quad(station(i,p,v),station(i+1,p,v),station(i+1,y,w),station(i,y,w),c)
   }
   for(let j=0;j<(near?4:1);j++){
    const a=near?j*.25:0,b=near?a+.25:1
    quad(station(i,top,a),station(i,top,b),station(i+1,top,b),station(i+1,top,a),j===3?oak:j%2?deck:rope)
   }
  }
  for(const i of [0,steps])quad(station(i,top),station(i,top,0),station(i,-.042,0),station(i,-.042,.42),band)
 }
 box(0,.026,-.245,.011,.11,.041,oak)
 if(merchant){
  box(0,.134,-.096,.137,.085,.149,cream)
  box(0,.149,-.096,.14,.026,.153,0x305260)
  box(0,.182,-.096,.16,.019,.168,trim)
  for(const s of [-1,1])box(s*.043,.202,-.096,.10,.018,.17,red)
 }else for(const z of [-.088,.096])box(0,top+.018,z,.137,.019,.035,deck)
 if(!skiff){
  const h=merchant?.57:east?.366:.459
  beam([0,top,.048],[0,h,.048],.007,oak,5,.004)
  quad([0,h,.048],[0,h,-.047],[0,h-.031,-.04],[0,h-.028,.048],red)
  const rows=near?8:4
  for(const s of [1,-1]){
   const point=(i,j)=>{
    const t=i/rows,u=j/rows
    const a=east&&s<0?.43:.055
    const width=(1-t*(1-a))*(s<0?.242:.166)
    return [.003+u*.026+.053*sin(PI*u)*(1-.69*t), (merchant?.249:.167)+(h-(merchant?.29:.21))*t+.018*u,.048+s*(.009+u*width)]
   }
   for(let i=0;i<rows;i++)for(let j=0;j<rows;j++){
    const stripe=east&&i%2===0?deck:i===rows/2-1?band:cream
    canvas.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),stripe)
   }
   if(near){
    beam([0,.164,.048],point(0,rows),.004,oak,4)
    beam([0,h-.022,.048],[s*.07,top,.001],.0019,rope,3)
    beam(point(0,rows),[0,top,s*.2],.0018,rope,3)
    box(s*.061,top+.046,.008,.01,.014,.01,brass)
    if(east&&s===-1)for(let i=2;i<rows;i+=2)beam(point(i,0),point(i,rows),.003,oak,4)
   }
  }
 }
 if(near){
  // Le pêcheur en ciré et son panier ajouré.
  const x=-.032,y=top+.021,z=merchant?.112:-.087
  box(x,y+.032,z,.047,.061,.042,merchant?red:trim)
  box(x,y+.078,z,.035,.038,.038,0xd68d55)
  beam([x,y+.091,z],[x,y+.108,z],.037,brass,8,.019)
  for(const s of [-1,1]){
   beam([x+s*.021,y+.054,z],[x+s*.022,y+.032,z+.049],.008,merchant?red:trim,4)
   beam([s*.048,top+.031,-.186],[s*.062,top+.038,-.014],.004,rope,4)
  }
  const rear=merchant?.169:-.151
  box(.033,top+.029,rear,.059,.046,.062,oak)
  for(let i=-1;i<=1;i++)box(.033+.021*i,top+.054,rear,.008,.006,.064,deck)
  for(let s of [-1,1])box(.033,top+.029,rear+.022*s,.063,.052,.006,rope)
  if(skiff)for(const s of [-1,1]){
   beam([s*.032,.104,0],[s*.161,.009,-.092],.005,deck,4)
   tri([s*.14,.021,-.08],[s*.182,0,-.078],[s*.167,0,-.121],oak)
  }
 }
 beam([0,top,-.202],[0,.17,-.202],.005,oak,4)
 box(0,.156,-.202,.024,.027,.02,brass)
 box(0,.174,-.202,.028,.008,.027,trim)
 const result={hull:finish(),sail:skiff?null:canvas.finish()}
 moulds.set(key,result)
 return result
}
const lamp=new T.OctahedronGeometry(.017),light=new T.MeshBasicMaterial({color:0xffe399})
const water=new T.PlaneGeometry(.81,1.52)
export function smallCraft(group,kind,region){
 const low=coaster(kind,region,false)
 const hull=new T.Mesh(low.hull,material),lantern=new T.Mesh(lamp,light)
 const sail=kind?new T.Mesh(low.sail,material):null
 group.add(hull,lantern)
 if(sail)group.add(sail)
 lantern.position.set(0,.156,-.212)
 return (time,wind,night,near)=>{
  const mould=near?coaster(kind,region):low
  hull.geometry=mould.hull
  lantern.visible=night>.32&&near
  if(sail){
   sail.geometry=mould.sail
   sail.scale.x=1+.22*wind+.093*sin(time*2.7)
   sail.rotation.y=.07+.14*wind+.035*sin(time*1.83)
  }
 }
}
// Un seul plan transparent par coque visible, sans particules à longue portée.
const foam=new T.ShaderMaterial({
 transparent:true,depthWrite:false,uniforms:{flow:{value:new T.Vector4()}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform vec4 flow;
 void main(){
  float t=flow.x,u=1.-v.y,x=abs(v.x-.5);
  float shear=sin(21.*u+7.*v.x-1.6*t)+.5*sin(37.*u-3.9*t+2.*v.x);
  float flecks=smoothstep(-.8,1.15,sin(77.*v.x+2.7*t+shear)*sin(91.*u-5.*t)+.64*shear);
  float wave=sin(76.*u-6.*t+sin(28.*v.x+2.3*t));
  float crosswave=sin(49.*v.x-17.*u+t);
  float edge=abs(x-.016-.32*u-.023*shear-.014*wave-.012*crosswave);
  float thrust=1.-smoothstep(.0,.046+.074*u,edge);
  float aft=smoothstep(.22,.38,u)*(1.-smoothstep(.02,.17,x));
  float trace=flow.y*(.72*thrust+.67*aft)*(.43+.57*flecks)*(.65+.2*wave+.15*crosswave)*smoothstep(.0,.08,u)*(1.-smoothstep(.23,1.,u));
  float ripple=abs(u-.458+.013*crosswave);
  float gold=flow.z*(1.-smoothstep(.012,.098,abs(x-.025*wave)))*(1.-smoothstep(.006,.107,ripple))*(.36+.19*crosswave)*(.62+.38*flecks);
  vec3 lace=mix(vec3(.81,.95,.93),vec3(.17,.91,.94),flow.w);
  trace*=1.+flow.w*(.68+1.94*flecks);
  gl_FragColor=vec4(mix(lace,vec3(.99,.78,.42),clamp(gold*2.7,0.,1.)),max(trace,gold));
 }`
})
export function waterline(root,scale=1){
 const mesh=new T.Mesh(water,foam)
 const flow=new T.Vector4()
 mesh.onBeforeRender=()=>{foam.uniforms.flow.value.copy(flow);foam.uniformsNeedUpdate=true}
 mesh.rotation.x=-PI/2;mesh.scale.setScalar(scale)
 mesh.position.set(0,.01,-.49*scale);root.add(mesh)
 return (time,speed,night,plankton=0)=>{
  mesh.visible=speed>.02||night>.04
  flow.set(time,speed*(.84-.5*night),night,plankton)
 }
}
