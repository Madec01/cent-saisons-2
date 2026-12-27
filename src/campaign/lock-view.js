import * as T from '../../vendor/three.module.min.js'
import {shape} from './relic-view.js'
import {echoStage} from './gorge-stage.js'
import {loomView} from './loom-view.js'
import {locks} from './locks.js'

// Repère du cadran en XY, sur le couvercle. Toutes les pièces suivent la charnière.
const pi=Math.PI,tau=2*pi
const brass=0xe7ae58,light=0xffe6a3,ink=0x102935,sea=0x17606b,metal=0xa36638
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
let renderer
export function lockView(canvas,id,cover,stages,slot){
 const cfg=locks[id].chests?.[slot]||locks[id],color=new T.Color(locks[id].color),{kind}=cfg
 const face=[sea,0x7d4238,0x304173][slot]
 renderer??=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 if(cfg.echo)return echoStage(renderer,canvas,cover,stages,shape)
 if(cfg.loom)return loomView(renderer,canvas,id,cover,stages)
 const ren=renderer,scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.1,40)
 camera.position.z=12
 const materials=new Map(),geos=new Set(),motion=[]
 function group(parent,x=0,y=0,z=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
 }
 function material(c){
  if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c||0xffffff,vertexColors:!c,
    roughness:c===brass?.28:.59,metalness:c===brass?.38:.08,side:T.DoubleSide}))
  return materials.get(c)
 }
 function mesh(p,g,c,x=0,y=0,z=0){
  const cached=typeof g==='string'
  const m=new T.Mesh(cached?shape(g):g,material(c))
  if(!cached)geos.add(g)
  p.add(m);m.position.set(x,y,z);return m
 }
 function box(p,x,y,z,w,h,d,c){return mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
 function disc(p,x,y,z,r,d,c,n=48){
  const o=mesh(p,new T.CylinderGeometry(r,r,d,n),c,x,y,z);o.rotation.x=pi/2;return o
 }
 function ring(p,x,y,z,r,w,c){return mesh(p,new T.TorusGeometry(r,w,7,64),c,x,y,z)}
 function bead(p,x,y,z,r,c){return mesh(p,new T.SphereGeometry(r,12,8),c,x,y,z)}
 function line(p,a,b,z,w,c){
  const x=b[0]-a[0],y=b[1]-a[1]
  const bar=box(p,a[0]+x/2,a[1]+y/2,z,Math.hypot(x,y),w,.023,c)
  bar.rotation.z=Math.atan2(y,x);return bar
 }
 function star(p,x,y,z,r,c){
  const s=new T.Shape()
  for(let i=0;i<8;i++){
   const k=i%2?r*.31:r,a=i*pi/4
   s[i?'lineTo':'moveTo'](k*Math.cos(a),k*Math.sin(a))
  }
  s.closePath()
  return mesh(p,new T.ExtrudeGeometry(s,{depth:.027,bevelThickness:.009,bevelSize:.008,bevelSegments:1}),c,x,y,z)
 }
 const tilt=group(scene),body=group(tilt),hinge=group(body,0,.25,-1.4),lid=group(hinge,0,-.25,1.4)
 const dial=group(lid,0,.65,0);dial.rotation.x=-pi/2
 mesh(body,'cofferBody');mesh(body,'crest'+id);mesh(lid,'cofferLid')
 // Dessous du couvercle en émail et rose des vents incrustée.
 const lining=group(lid,0,.249,0)
 lining.rotation.x=pi/2
 box(lining,0,0,0,2.41,2.125,.025,0x11434b)
 for(let j=0;j<16;j++){
  const a=j*pi/8
  const ray=group(lining)
  ray.rotation.z=a
  const end=j%4===0?.997:j%2===0?.837:.616
  line(ray,[0,.12],[0,end],.024,j%4===0?.019:.012,brass)
  if(j%2===0)star(ray,0,end-.088,.044,j%4===0?.075:.042,light)
 }
 for(const r of [.49,.754,.809])ring(lining,0,0,.036,r,.01,brass)
 for(const x of [-1.04,1.04])for(const y of [-.9,.9])star(lining,x,y,.048,.077,color)
 // Les fragments sont des tiers d’hexagone. Ils convergent autour de
 // la charnière puis forment le socle du véritable monument de cette île.
 const reward=mesh(body,cover),altar=group(body)
 const shards=[0,1,2].map(i=>{
  const g=group(altar),section=new T.Shape()
  section.moveTo(0,0)
  for(const a of [-pi/3,0,pi/3])section.lineTo(.9*Math.sin(a),.9*Math.cos(a))
  section.closePath()
  mesh(g,new T.ExtrudeGeometry(section,{depth:.097,bevelThickness:.015,bevelSize:.014,bevelSegments:1}),face)
  for(const s of [-1,1]){
   line(g,[0,.86],[s*.734,.437],.114,.035,brass)
   line(g,[0,.029],[s*.734,.437],.114,.027,light)
  }
  star(g,0,.54,.144,.139,color)
  for(const x of [-.29,.29])bead(g,x,.45,.149,.038,light)
  g.rotation.z=i*tau/3
  return g
 })
 const rewardBox=new T.Box3().setFromBufferAttribute(reward.geometry.attributes.position)
 let assemble=false,flash=-1
 const glow=new T.PointLight(color,0,4)
 glow.position.set(0,.84,.83);body.add(glow)
 const sun=new T.DirectionalLight(0xffe8c2,2.05);sun.position.set(-4,7,3)
 const edge=new T.DirectionalLight(0xbdefff,1.6);edge.position.set(4,4,-4)
 scene.add(sun,edge,new T.HemisphereLight(0xfff8ea,0xaab5d2,1.54))
 const flecks=[]
 for(let i=0;i<24;i++)flecks.push(star(body,0,0,0,.019+i%4*.009,i%3?light:color))
 const anchors=[-.84,0,.84]
 // Les gemmes serties près du fermoir correspondent aux fragments déjà obtenus.
 for(let i=0;i<3;i++){
  const x=anchors[i]*.32
  disc(dial,x,-1.144,.016,.088,.035,brass,8)
  disc(dial,x,-1.144,.043,.063,.029,stages[i]?color:i===slot?light:ink,8)
 }
 const wheels=[],targets=[]
 function zone(x,y,w,h,key){
  const hit=box(dial,x,y,.225,w,h,.025,ink)
  hit.visible=false;hit.userData.key=key;targets.push(hit)
 }
 function wheel(x,y,r,i){
  const g=group(dial,x,y,.037)
  disc(g,0,0,0,r,.067,metal)
  disc(g,0,0,.045,r-.031,.043,face)
  ring(g,0,0,.079,r-.039,.018,brass)
  const n=Math.round(34*r)
  for(let j=0;j<n;j++){
   const a=tau*j/n
   const tooth=box(g,r*Math.sin(a),r*Math.cos(a),.002,.087,.091,.053,brass)
   tooth.rotation.z=-a
  }
  wheels[i]=g
  return g
 }
 if(kind==='rings'){
  const radii=[.99,.693,.398]
  const drop=bead(dial,cfg.goal[0]?1.109:0,cfg.goal[0]?0:1.109,.089,.092,color)
  for(let i=0;i<3;i++){
   const r=radii[i],g=wheel(0,0,r,i);g.position.z+=i*.117
   const inner=r-.27
   ring(g,0,0,.084,inner,.016,light)
   for(let j=1;j<12;j++){
    const a=tau*j/12,x=Math.sin(a)*(r-.153),y=Math.cos(a)*(r-.153)
    if(j%3===0)star(g,x,y,.079,.077,brass)
    else bead(g,x,y,.077,.022,light)
   }
   for(const s of [-1,1])box(g,.078*s,r-.14,.091,.021,.298,.029,brass)
   box(g,0,r-.144,.095,.135,.296,.024,ink)
   const flow=box(g,0,r-.144,.117,.091,.318,.019,color)
   const wave=bead(g,0,r,.134,.037,0xd4ffff)
   motion.push((pos,t,dt,opened)=>{
    const wet=pos.slice(0,i+1).every((v,k)=>v===cfg.goal[k])
    flow.scale.y+=((wet?1:.001)-flow.scale.y)*clamp(dt*7)
    flow.position.y=r+.01-flow.scale.y*.153
    wave.visible=wet;wave.position.y=r-((t*1.6)%1)*.29*flow.scale.y
    drop.scale.setScalar(1+.1*Math.sin(t*3))
   })
   flow.scale.y=.001
  }
  bead(dial,0,0,.438,.115,light)
  // Les trois couronnes sont concentriques. Le rayon du point de contact détermine la pièce.
  zone(0,0,2.19,2.19,-1);targets[0].position.z=.34
 }else if(kind==='tide'){
  const water=[]
  for(let i=0;i<3;i++){
   const x=anchors[i]
   box(dial,x,0,.036,.665,1.78,.09,metal)
   box(dial,x,0,.088,.602,1.724,.033,ink)
   for(let j=0;j<6;j++){
    const y=-.638+j*.255
    box(dial,x,y,.112,.505,.218,.019,sea)
    const drop=box(dial,x,y,.135,.484,.194,.038,0x53d5da)
    water.push(drop)
    box(dial,x-.22,y,.163,.019,.124,.014,0xbbfcf6)
   }
   const y=-.765+cfg.goal[i]*.255
   box(dial,x,y,.175,.734,.045,.034,light)
   for(const s of [-1,1])star(dial,x+s*.344,y,.178,.059,brass)
   zone(x,0,.82,1.99,i)
  }
  for(const x of [-.42,.42]){
   box(dial,x,0,.023,.101,1.39,.075,brass)
   disc(dial,x,.543,.098,.105,.07,metal,8)
   ring(dial,x,.543,.157,.082,.021,light)
  }
  motion.push((pos,t,dt)=>{
   water.forEach((v,i)=>{v.scale.y+=((i%6<pos[Math.floor(i/6)]?1:.001)-v.scale.y)*clamp(dt*12)})
  })
 }else if(kind==='gears'){
  const wings=[]
  for(let i=0;i<3;i++){
   const x=anchors[i],y=i===1?.108:-.079
   const g=wheel(x,y,.398,i)
   for(let j=0;j<4;j++){
    const a=j*pi/2
    bead(g,.288*Math.sin(a),.288*Math.cos(a),.088,.023,light)
   }
   box(g,0,-.076,.12,.064,.328,.04,brass)
   const head=mesh(g,new T.ConeGeometry(.139,.252,4),light,0,.151,.146)
   head.rotation.y=pi/4
   disc(g,0,0,.173,.082,.048,metal,10)
   const gem=bead(g,0,0,.213,.051,color)
   motion.push(pos=>{gem.material=material(pos[i]===cfg.goal[i]?color:ink)})
   star(dial,x,.78,.032,.097,brass)
   // Le trait d’émail prolonge chaque aiguille dans sa position cible.
   const heading=group(dial,x,y,.032)
   heading.rotation.z=-cfg.goal[i]*pi/2
   star(heading,0,.32,.187,.055,light)
   ring(heading,0,.32,.188,.071,.011,light)
   line(dial,[x-.09,-.78],[x,-.655],.07,.04,light)
   line(dial,[x+.09,-.78],[x,-.655],.07,.04,light)
   zone(x,0,.84,1.62,i)
  }
  for(const s of [-1,1]){
   const wing=group(dial,.11*s,.733,.072)
   wings.push(wing)
   for(let i=0;i<5;i++){
    const f=bead(wing,(.17+i*.157)*s,.032*i,.01,.1,i%2?light:brass)
    f.scale.set(1.64,.52,.33);f.rotation.z=s*(.13+i*.11)
   }
  }
  motion.push((pos,t,dt,open)=>wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*open*.36*Math.sin(t*7)))
 }else if(kind==='mosaic'){
  const point=i=>[(i%3-1)*.774,(.5-Math.floor(i/3))*.799]
  box(dial,0,0,.02,2.4,1.74,.043,metal)
  box(dial,0,0,.047,2.326,1.637,.026,ink)
  for(let i=0;i<6;i++)star(dial,...point(i),.064,.092,brass)
  const palette=[0xffdcc2,0xf6a692,0xffd998,0xb5e0dc,0xc0cef1]
  for(let i=0;i<5;i++){
   const g=group(dial,...point(cfg.start.indexOf(i+1)),.085)
   box(g,0,0,.025,.75,.775,.074,brass)
   box(g,0,0,.066,.70,.725,.052,face)
   // Cinq plaques émaillées portent des rayons d’une seule coquille.
   const petal=group(g,0,.071,.1)
   petal.rotation.z=(1-i)*.54
   const shell=bead(petal,0,0,.025,.153,palette[i])
   shell.scale.set(1.13,1.35,.36)
   for(let j=-2;j<=2;j++){
    line(petal,[0,-.17],[.071*j,.201-.033*Math.abs(j)],.089,.018,light)
    bead(petal,.071*j,.201-.033*Math.abs(j),.089,.019,brass)
   }
   for(let j=0;j<=i;j++)disc(g,(j-i*.5)*.079,-.253,.115,.028,.023,light,10)
   const hit=box(g,0,0,.15,.754,.77,.1,ink)
   hit.userData.key=i;hit.visible=false;targets.push(hit)
   motion.push((pos,t,dt)=>{
    const [x,y]=point(pos.indexOf(i+1))
    g.position.x+=(x-g.position.x)*clamp(dt*16)
    g.position.y+=(y-g.position.y)*clamp(dt*16)
    shell.material=material(pos[i]===i+1?color:palette[i])
   })
  }
  for(const x of [-1.045,1.045])star(dial,x,.975,.041,.067,light)
 }else if(kind==='bells'){
  // Fonderie miniature. Le nombre de points sur la portée indique la cloche.
  const metalTones=[0xc88440,0xffc875,0xffedb5]
  box(dial,0,.493,.079,2.29,.056,.087,brass)
  for(let i=0;i<3;i++){
   const x=anchors[i],g=group(dial,x,.45,.23)
   const r=.325-i*.044
   ring(g,0,-.057,0,.075,.026,light)
   const profile=[[0,0],[.5,-.05],[.63,-.17],[.74,-.45],[.8,-.81],[.91,-1],[1,-1.07],[1,-1.18],[.86,-1.2],[.74,-1.07],[0,-.94]]
   const bell=mesh(g,new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u*r,2.35*r*v)),24),metalTones[i],0,-.12)
   for(const h of [.31,.96]){
    const trim=ring(g,0,-.12-2.35*r*h,0,r*(h<.4?.7:.91),.018,light)
    trim.rotation.x=pi/2
   }
   bead(g,0,-.12-2.77*r,0,.083,metal)
   for(let k=0;k<=i;k++)bead(dial,x+(k-i*.5)*.12,-.84,.104,.044,light)
   const halo=ring(dial,x,-.105,.046,.388,.021,color)
   motion.push((pos,t)=>{
    halo.visible=flash===i
    g.rotation.z=halo.visible?.26*Math.sin(t*23):0
    bell.material=material(halo.visible?color:metalTones[i])
   })
   zone(x,-.16,.81,1.48,i)
  }
  cfg.sequence.forEach((v,i)=>{
   const x=(i-(cfg.sequence.length-1)/2)*.402
   const base=disc(dial,x,.868,.079,.174,.046,ink)
   ring(dial,x,.868,.107,.174,.015,light)
   for(let k=0;k<=v;k++)bead(dial,x+(k-v*.5)*.088,.868,.133,.035,light)
   motion.push(pos=>base.material=material(i<pos[0]?sea:i===pos[0]?metal:ink))
  })
 }else{
  const path=[]
  for(let j=0;j<42;j++){
   const x=1.275*Math.sin(j*13),y=.98*Math.cos(j*11)
   bead(dial,x,y,.021,.011+(j%4)*.005,j%3?brass:color)
  }
  for(let i=0;i<3;i++){
   const x=anchors[i],g=group(dial,x,0,.063),end=(cfg.goal[i]-2)*.409
   path.push([x,end])
   box(g,0,0,0,.122,1.89,.037,metal)
   box(g,0,0,.035,.058,1.81,.046,ink)
   for(let j=-2;j<=2;j++)disc(g,0,j*.409,.061,.061,.025,brass,8)
   ring(g,0,end,.096,.228,.027,brass)
   const slider=group(g,0,0,.14)
   disc(slider,0,0,.008,.165,.062,0x494683,12)
   star(slider,0,0,.049,.153,0xfffcdd)
   motion.push((pos,t,dt)=>slider.position.y+=((pos[i]-2)*.409-slider.position.y)*clamp(dt*13))
   zone(x,0,.821,2.1,i)
  }
  for(let j=1;j<path.length;j++)line(dial,path[j-1],path[j],.041,.033,brass)
 }
 const ray=new T.Raycaster()
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(x,y),camera)
  const hit=ray.intersectObjects(targets,false)[0]
  if(!hit)return -1
  if(kind!=='rings')return hit.object.userData.key
  // Déprojeter sur chaque étage. À vue oblique, une seule surface décale les petits anneaux.
  const localRay=ray.ray.clone().applyMatrix4(dial.matrixWorld.clone().invert())
  if(localRay.direction.z>=-.12)return -1
  for(const [i,r] of [[2,.423],[1,.723],[0,1.08]]){
   const p=localRay.at((.128+i*.117-localRay.origin.z)/localRay.direction.z,new T.Vector3())
   if(Math.hypot(p.x,p.y)<=r)return i
  }
  return -1
 }
 let width,height
 function render(pos,t,dt,yaw,pitch,open,enter){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(w!==width||h!==height){
   width=w;height=h;ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(w,h,false)
  }
  const span=Math.max(4.44+.74*open, (4.15+.74*open)*w/h)+.47*Math.abs(Math.sin(yaw*2))
  camera.left=-span/2;camera.right=span/2;camera.top=span*h/w/2;camera.bottom=-camera.top
  camera.updateProjectionMatrix()
  body.rotation.y=yaw
  tilt.rotation.x=pitch+( .33-pitch)*open
  tilt.position.y=-.12-.72*open-.87*(1-enter)
  tilt.scale.setScalar(.43+.57*enter)
  hinge.rotation.x=-1.85*ease(open*1.35)
  const rise=ease((open-.16)/.33),join=assemble?ease((open-.48)/.25):0
  altar.visible=open>.16
  altar.position.set(0,.35+1.07*rise-.65*join,.5)
  altar.rotation.x=-.19-join*1.38
  altar.rotation.y=(1-rise)*pi*2
  altar.scale.setScalar(rise)
  shards.forEach((g,i)=>{
   g.visible=assemble||i===slot
   const angle=i*tau/3
   g.position.set(-Math.sin(angle),Math.cos(angle),0).multiplyScalar((1-join)*(assemble?.67:-.46))
  })
  const build=assemble?ease((open-.71)/.29):0
  reward.visible=build>0
  reward.scale.setScalar(1.08*build)
  reward.position.set(0,.894-rewardBox.min.y*reward.scale.y,.5)
  reward.rotation.y=-.42+(build-1)*tau+.14*Math.sin(t)
  glow.intensity=open*(1.5+Math.sin(t*3)*.25)
  flecks.forEach((s,i)=>{
   const p=(t*.35+i*.19)%1
   s.visible=open>.12
   s.position.set(Math.sin(3.88*i+t*.28)*(1.33+p*.32),.28+p*2.35,Math.cos(3.88*i+t*.28)*1.14)
   s.scale.setScalar(Math.sin(p*pi)*open)
  })
  wheels.forEach((g,i)=>{
   const a=-pos[i]*pi/2
   if(!g.userData.init){g.rotation.z=a;g.userData.init=true}
   const diff=a-g.rotation.z
   g.rotation.z+=Math.atan2(Math.sin(diff),Math.cos(diff))*clamp(dt*13)
  })
  for(const fn of motion)fn(pos,t,dt,open)
  ren.render(scene,camera)
 }
 function dispose(){
  for(const g of geos)g.dispose()
  for(const m of materials.values())m.dispose()
  ren.renderLists.dispose()
 }
 return {render,dispose,pick,flash:i=>{flash=i},assemble:value=>{assemble=value}}
}
