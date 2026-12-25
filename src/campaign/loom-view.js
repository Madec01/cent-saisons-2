import * as T from '../../vendor/three.module.min.js'
import {shape} from './relic-view.js'
import {looms} from './looms.js'

const {PI,sin,cos}=Math
const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}

// Une broderie unique, découpée aux tiers du dessin. Les lisières raccordent
// aux deux extrémités de chaque bande quand la navette passe derrière le bâti.
function tapestry(id){
 const cfg=looms[id],canvas=document.createElement('canvas')
 canvas.width=960;canvas.height=720
 const c=canvas.getContext('2d')
 c.scale(2,2)
 const gold='#ffd678',linen='#fff1ca',dark='#162530'
 function line(points,color,width=2,fill=false){
  c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  c.lineWidth=width;c.strokeStyle=c.fillStyle=color
  if(fill)c.fill();else c.stroke()
 }
 function ring(x,y,r,color,w=2,a=0,b=2*PI){
  c.beginPath();c.arc(x,y,r,a,b)
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 function diamond(x,y,r,h,color){line([[x-r,y],[x,y-h],[x+r,y],[x,y+h]],color,1,true)}
 for(let i=0;i<3;i++){
  const y=i*120
  c.fillStyle=cfg.dyes[i];c.fillRect(0,y,480,120)
  const g=c.createLinearGradient(0,y,0,y+120)
  for(const [p,a] of [[0,'f0'],[.11,'90'],[.37,'63'],[.83,'9f'],[1,'f0']])g.addColorStop(p,dark+a)
  c.fillStyle=g;c.fillRect(0,y,480,120)
  for(let j=0;j<20;j++){
   const x=j*24+12
   for(const v of [-1,1]){
    diamond(x,y+60+v*51,9,6,gold+'c0')
    diamond(x,y+60+v*51,5,3,dark)
    if(x<85||x>395)diamond(x,y+60+v*25,3,7,linen+'98')
   }
  }
  for(const v of [-1,1])line([[0,y+60+v*43],[480,y+60+v*43]],gold+'8a',1)
 }
 c.save();c.translate(240,180)
 ring(0,0,148,gold,3);ring(0,0,140,linen,1)
 for(let j=0;j<36;j++){
  c.rotate(PI/18);diamond(0,135,2,j%3?3:12,gold)
 }
 for(const s of [-1,1]){
  c.save();c.scale(s,1)
  if(id===8){
   line([[0,37],[16,-46],[146,-103],[86,-5]],linen,1,true)
   line([[0,37],[86,-5],[146,-103]],'#ec8a55',1,true)
   line([[0,74],[0,20],[86,-5]],gold,1,true)
   line([[0,37],[86,-5],[146,-103]],dark,2)
   line([[0,23],[24,-25],[116,-84]],'#b46544',2)
   line([[0,35],[0,109],[31,51]],linen,1,true)
  }else if(id===9){
   line([[12,58],[112,-114],[179,25],[209,-6],[240,58]],'#172e49',1,true)
   line([[75,-49],[112,-114],[145,-46],[113,-64],[107,-50],[92,-69]],linen,1,true)
   line([[0,35],[99,35],[152,50],[239,50]],gold,9)
   line([[102,100],[102,-55]],gold,12)
   for(let i=0;i<7;i++)line([[15*i,33],[15*i,6-i*i]],linen,3)
   line([[0,4],[32,0],[67,-13],[102,-42],[164,17]],linen,5)
   diamond(102,-55,13,16,gold)
  }else if(id===10){
   for(let i=1;i<=5;i++)ring(0,0,i*24,i%2?linen:gold,8-i,-1.03,1.03)
   for(let i=0;i<8;i++)diamond(i*26,0,9,12+23*sin(i*1.78),linen)
   for(let j=0;j<3;j++)diamond(46+j*27,-72-j*9,6,13,gold)
  }else if(id===11){
   const petal=s===1?'#ff8764':'#c3edf8'
   line([[92,129],[66,67],[81,26],[63,-25],[29,-62],[-17,-83]],gold,8)
   line([[76,39],[39,7],[20,-34]],linen,5)
   line([[77,17],[118,-21],[130,-51]],linen,4)
   for(const [x,y] of [[32,0],[19,-34],[66,-34],[121,-39],[13,-79],[68,47],[96,74]]){
    c.save();c.translate(x,y)
    for(let i=0;i<6;i++){c.rotate(PI/3);diamond(0,12,8,11,petal)}
    diamond(0,0,6,7,gold);c.restore()
   }
  }else{
   for(let i=0;i<4;i++){
    line([[0,-137],[21,-25],[0,0]],linen,1,true)
    line([[0,-137],[-21,-25],[0,0]],gold,1,true)
    c.rotate(PI/4)
   }
  }
  c.restore()
 }
 c.restore()
 for(const y of [60,180,300]){
  diamond(240,y,22,32,dark)
  diamond(240,y,18,27,gold)
  diamond(240,y,13,21,'#914835')
  diamond(240,y,8,15,linen)
 }
 for(let y=0;y<360;y+=2)line([[0,y],[480,y]],'#150d2e35',.7)
 for(let x=0;x<480;x+=2)line([[x,0],[x,360]],'#fffac526',.6)
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace;texture.wrapS=T.RepeatWrapping
 return texture
}

export function loomView(ren,canvas,id,cover,stages){
 const cfg=looms[id],scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,30)
 camera.position.z=8
 const group=new T.Group(),frame=new T.Group()
 scene.add(group);group.add(frame)
 const timber=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.65})
 const reward=new T.Mesh(shape(cover),timber)
 frame.add(new T.Mesh(shape('loomFrame'),timber))
 group.add(reward)
 const sun=new T.DirectionalLight(0xffefd7,2.1),rim=new T.DirectionalLight(0xffbe88,2.5)
 sun.position.set(-2,4,4);rim.position.set(1,3,-4)
 scene.add(sun,rim,new T.HemisphereLight(0xfffaff,0xf6d8ff,1.66))
 const texture=tapestry(id)
 const cord=new T.CylinderGeometry(.009,.009,1.98,5)
 const brass=new T.MeshStandardMaterial({color:0xe9aa53})
 for(let i=-12;i<=12;i++){
  const thread=new T.Mesh(cord,brass)
  thread.position.set(i*.097,0,-.077)
  frame.add(thread)
 }
 const bands=stages.map((available,i)=>{
  const mat=new T.MeshStandardMaterial({map:texture,side:T.DoubleSide,roughness:.95,emissiveMap:texture,emissive:0xffffff})
  const band=new T.Mesh(new T.PlaneGeometry(2.42,.575,48,2),mat)
  band.position.set(0,.58*(1-i),0)
  band.visible=available;band.userData.key=i
  frame.add(band);return band
 })
 const mote=new T.OctahedronGeometry(.021)
 const sparks=Array.from({length:31},()=>{
  const star=new T.Mesh(mote,brass);group.add(star);return star
 })
 const ray=new T.Raycaster()
 function pick(x,y){
  ray.setFromCamera(new T.Vector2(x,y),camera)
  return ray.intersectObjects(bands,false)[0]?.object.userData.key??-1
 }
 let width,height,drag=[0,0,0]
 function tug(key,amount){drag=cfg.weave[key].map(v=>v*amount)}
 function render(pos,t,dt,yaw,pitch,open,enter){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(w!==width||h!==height){
   width=w;height=h;ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(w,h,false)
   const span=Math.max(3.55,3.21*w/h)
   camera.left=-span/2;camera.right=span/2;camera.top=span*h/w/2;camera.bottom=-camera.top
   camera.updateProjectionMatrix()
  }
  const fade=ease((open-.27)/.69)
  group.rotation.set(pitch-.934,yaw,0,'YXZ')
  group.scale.setScalar(.66+.34*enter)
  frame.scale.setScalar(1-.997*fade)
  frame.position.y=-.09-.86*fade
  frame.rotation.x=-1.42*fade
  frame.visible=fade<1
  bands.forEach((band,i)=>{
   const {position:p,uv}=band.geometry.attributes
   const target=pos[i]+drag[i]
   let offset=band.userData.offset??target
   const delta=target-offset
   const shift=delta-4*Math.round(delta/4)
   offset+=shift*(dt===1||drag[i]?1:1-Math.exp(-dt*17))
   band.userData.offset=offset
   for(let j=0;j<p.count;j++){
    const u=j%49/48,v=Math.floor(j/49)/2
    const tension=Math.min(1,Math.abs(shift)+Math.abs(drag[i]))
    p.setZ(j,.02+sin(PI*u)*(.042+.018*sin(u*6+t+i)+tension*.11*sin(u*7-3*offset))+.011*cos(24*PI*u+i*PI))
    uv.setXY(j,u-offset/4,1-(i+.01+v*.98)/3)
   }
   p.needsUpdate=uv.needsUpdate=true
   band.geometry.computeVertexNormals()
   const aligned=pos[i]===0
   band.material.color.setScalar(aligned?1:.66)
   band.material.emissiveIntensity=(aligned?.14:.03)+.75*sin(open*PI)
  })
  reward.visible=fade>0
  reward.position.set(0,-.38*(1-fade),.74)
  reward.scale.setScalar(1.42*fade)
  reward.rotation.set(.16,-.35+PI*1.7*(1-fade)+.15*sin(t),0)
  sparks.forEach((spark,i)=>{
   const phase=(i*.618+t*.29)%1,a=i*2.39+t*.46
   spark.position.set((.88+.52*phase)*cos(a),2.52*phase-1.11,1.19*sin(a))
   spark.scale.setScalar(sin(phase*PI)*open*1.54)
  })
  ren.render(scene,camera)
 }
 function dispose(){
  for(const band of bands){band.geometry.dispose();band.material.dispose()}
  for(const shared of [timber,brass,mote,cord,texture])shared.dispose()
  ren.renderLists.dispose()
 }
 return {render,dispose,pick,tug}
}
