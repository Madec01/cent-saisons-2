import * as T from '../../vendor/three.module.min.js'

const {PI,sin,cos,hypot,atan2,abs,min,max}=Math
const wings=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.9})
const blue=new T.MeshBasicMaterial({color:0x84edff})
function smooth(x){
 x=min(1,max(0,x))
 return x*x*(3-2*x)
}

// Le perron regarde vers +Z, légèrement à gauche. Préférer une arrivée du
// côté du hameau, sans entrer dans l'eau ni couper un tronc ou un bâtiment.
function pathToSteps(pose,neighbors,groundAt){
 const hamlet=neighbors.find(t=>t.family==='hamlet')
 const side=hamlet?Math.sign(hamlet.x-pose.x)||1:pose.day%2?1:-1
 let best=null
 for(const angle of [side*1.72,-side*1.72,side*1.1,-side*1.1,.08,2.4,-2.4]){
  const startX=pose.x-.082+.125*sin(angle),startZ=pose.z+.39
  const dx=sin(angle),dz=cos(angle),heights=[]
  for(let i=0;i<=15;i++){
   const x=startX+dx*.085*i,z=startZ+dz*.085*i,t=groundAt(x,z)
   if(!t||t.f===4&&t.water(x,z)<.035||hypot(x-pose.x,z-pose.z)<.305)break
   if(t.trunks?.some(([u,v])=>hypot(x-u,z-v)<.11)||
      t.sites311?.lots.some(p=>hypot(p.x-x,p.z-z)<p.rad+.045))break
   const h=t.H(x,z)
   if(h<.053||i&&abs(h-heights[i-1])>.047)break
   heights.push(h)
  }
  if(heights.length>=4&&(!best||heights.length>best.heights.length)){
   best={startX,startZ,dx,dz,angle,heights}
   if(heights.length===16)break
  }
 }
 return best
}

export function companions({neighbors,night,pose,figure,part,block,stone,lib,groundAt,person,dawn}){
 const root=new T.Group()
 root.name='Les amis de la maison'
 // Même silhouette et même démarche que les enfants du village.
 const kid=person('',0,0,0,0,'267d82','cf4034')
 root.add(kid.root,kid.shadow)
 kid.root.name='Nila au matin'
 part(kid.head,0,.056,-.006,.013,.013,.013,'ffcc67',stone)
 part(kid.head,0,-.013,-.024,.018,.026,.014,'71432e')
 part(kid.torso,0,.065,.003,.035,.01,.031,'ffce67')
 block(kid.torso,-.018,.04,-.029,.015,.05,.01,'eeb23d').rotation.z=-.23
 // Les deux voisins empruntent le passage vérifié de Nila. Le facteur
 // a sa sacoche et son pli cacheté, le boulanger son tablier et son pain.
 function guest(baker){
  const coat=baker?'bc653d':'24578a'
  const g=person('',0,0,0,0,coat,baker?'fff1ce':'193f67')
  g.root.name=baker?'Le boulanger':'Le facteur'
  root.add(g.root,g.shadow)
  if(baker){
   block(g.torso,0,.03,.029,.056,.075,.014,'f8edcc')
   part(g.head,0,.055,0,.044,.026,.041,'fff3d4')
  }else{
   block(g.torso,0,.038,.032,.011,.094,.008,'6f3a24').rotation.z=.62
   block(g.torso,.041,.002,0,.037,.04,.055,'984c2c')
   part(g.head,0,.035,.031,.009,.009,.005,'ffc248',stone)
  }
  const gift=figure(g.R,0,-.061,.014)
  if(baker){
   part(gift,0,0,0,.039,.017,.022,'db8532')
   for(let j=-1;j<2;j++)part(gift,j*.016,0,.016,.005,.012,.008,'ffe092').rotation.z=.36
  }else{
   block(gift,0,0,0,.056,.009,.043,'fff4c8')
   part(gift,0,0,.021,.009,.005,.009,'c13729',stone)
  }
  return g
 }
 const post=guest(false),baker=guest(true)
 // Une maille se dessine entre les mains de Nila et la lucarne.
 const thread=Array.from({length:20},(_,i)=>part(root,0,0,0,.01,.01,.01,i%3?'fff6b8':'ffbd48',stone))
 let route,routeX,routeZ
 function visit(time){
  post.root.visible=post.shadow.visible=baker.root.visible=baker.shadow.visible=false
  for(const bead of thread)bead.visible=false
  const morning=pose.hour-dawn
  if(!pose.stationary||pose.arrival||morning<=0||morning>=5){
   kid.root.visible=kid.shadow.visible=false
   return
  }
  // Recalculer une seule fois après le déménagement, même à heure fixe.
  if(routeX!==pose.x||routeZ!==pose.z){
   routeX=pose.x;routeZ=pose.z
   route=pathToSteps(pose,neighbors,groundAt)
  }
  if(!route){kid.root.visible=kid.shadow.visible=false;return}
  const {startX,startZ,dx,dz,angle,heights}=route
  const out=smooth((morning-3.72)/1.28),arrive=smooth(morning/1.35)
  const position=(1-arrive+out)*(heights.length-1)
  const i=min(Math.floor(position),heights.length-2)
  const h=heights[i]+(heights[i+1]-heights[i])*(position-i)
  const d=position*.085,x=startX+dx*d,z=startZ+dz*d
  const towardDoor=atan2(pose.x-.05-startX,pose.z+.19-startZ)
  const turn=atan2(sin(towardDoor-angle),cos(towardDoor-angle))
  const greet=smooth((morning-1.11)/.34)*(1-smooth((morning-3.36)/.39))
  const yaw=angle+Math.sign(turn)*PI*(1-smooth((morning-1.06)/.39))+turn*greet
  const walking=abs(sin(PI*(arrive+out)))
  const light=smooth(morning/.35)*smooth((5-morning)/.36)*(1-night.value)
  kid.move(x,h,z,yaw,d*42,walking,.86*light)
  kid.head.rotation.x-=.55*greet
  kid.head.rotation.y+=.21*greet*sin(time*1.31)
  const reply=smooth((time-pose.stitch)/.28)*smooth((2.3-time+pose.stitch)/.57)
  if(reply>0){
   const progress=smooth((time-pose.stitch)/1.53)*1.32
   for(let j=0;j<thread.length;j++){
    const u=progress-j*.029
    if(u<0)break
    if(u>1)continue
    const bead=thread[j],curl=.165*sin(PI*u)
    bead.visible=true
    bead.position.set(x+(pose.x-x)*u+curl*sin(u*PI*4),h+.145+(pose.y+.29-h)*u+.105*sin(PI*u*2),z+(pose.z+.16-z)*u+.13*sin(PI*u))
    bead.scale.setScalar(reply*(j?.018-.00065*j:.029))
   }
  }
  kid.L.rotation.x-=2.34*reply
  kid.L.rotation.z=-.42*reply
  const wave=reply+(1-reply)*greet*(.18+.82*smooth(.5+sin(1.37*time)))
  kid.R.rotation.x-=2.49*wave
  kid.R.rotation.z=wave*(.62+.29*sin(time*7.9))
  kid.torso.rotation.z=.048*sin(time*3.1)*wave
  if(!pose.day||heights.length<5||morning<=.63||morning>=4.21)return
  const visitor=pose.day%2?post:baker
  const approach=smooth((morning-.63)/1.07),leave=smooth((morning-3.13)/1.08)
  const reach=approach-leave
  const offset=min(4,heights.length-1)
  const at=offset+(heights.length-1-offset)*(1-reach)
  const j=min(Math.floor(at),heights.length-2)
  const gx=startX+dx*at*.085,gz=startZ+dz*at*.085
  const gy=heights[j]+(heights[j+1]-heights[j])*(at-j)
  const hello=smooth((morning-1.42)/.4)*smooth((3.47-morning)/.41)
  const direction=atan2(pose.x-gx,pose.z-gz)
  const rotation=angle+PI*(1-smooth((morning-1.32)/.44))+atan2(sin(direction-angle),cos(direction-angle))*hello
  const present=smooth(reach*3)*smooth((at-position-1.7)/1.7)
  const walk=abs(sin(PI*reach))
  visitor.move(gx,gy,gz,rotation,at*3.7,walk,1.12*light*present)
  const bow=hello*(.51+.49*sin(time*3))
  visitor.torso.rotation.x=.22*bow
  visitor.R.rotation.x=-1.24-hello*.65-.36*bow
  visitor.L.rotation.x-=hello*(visitor===post?2.45:.9)
  visitor.L.rotation.z=-hello*(.54+.25*sin(7*time))
  visitor.head.rotation.x-=.4*hello
 }

 // Le merle du volet a gardé son bouton. Ses ailes sont celles des oiseaux
 // du village. Le vol alterne des rafales de battements et de courtes glisses.
 const bird=figure(root),fur='25374a'
 bird.name='Le merle au bouton'
 bird.rotation.order='YXZ'
 part(bird,0,0,0,.042,.043,.076,fur)
 part(bird,0,.038,.053,.038,.037,.039,fur)
 part(bird,0,.032,.097,.015,.013,.029,'ffad32',stone)
 part(bird,0,-.006,-.079,.024,.01,.072,fur).rotation.x=.12
 for(const side of [-1,1])part(bird,side*.029,.044,.074,.006,.006,.006,'ffe58a',stone)
 const button=new T.Mesh(stone,blue)
 button.scale.set(.017,.017,.007);button.position.set(0,.016,.115);bird.add(button)
 const flight=[-1,1].map(side=>{
  const wing=new T.Mesh(lib.Aile33,wings)
  wing.scale.x=side
  bird.add(wing)
  return wing
 })
 function fly(time){
  const show=pose.day%3!==2&&!pose.arrival&&!pose.stationary
  const k=show?smooth((pose.facing??pose.walk)*2)*smooth(night.value*3):0
  bird.visible=k>.01
  if(!bird.visible)return
  const loop=smooth((time-pose.bird)/1.75)
  const yaw=pose.heading+.7*sin(.98*time)+2*PI*loop,dx=sin(yaw),dz=cos(yaw)
  const gap=.57+.09*cos(time*2.36),side=.28*sin(time*1.6)
  const beat=sin(time*28)*(.36+.51*smooth(1.5*sin(2.85*time)))
  bird.scale.setScalar(.74*k)
  bird.position.set(pose.x-dx*gap+dz*side,pose.y+.62+.36*sin(PI*loop)+.12*sin(time*3.21)+.018*beat,pose.z-dz*gap-dx*side)
  bird.rotation.set(-.19*cos(time*3.21),yaw-.33*sin(time*1.6),-.38*cos(.98*time),'YXZ')
  flight[0].rotation.z=-beat
  flight[1].rotation.z=beat
  button.rotation.y=sin(time*6.2)
  button.scale.set(.017,.017,.007).multiplyScalar(1+2*sin(PI*loop))
 }
 // Les cibles suivent la projection de la caméra, y compris au bilan.
 function hit(camera,x,y,width,height){
  for(const [object,offset,id] of [[kid.root,.097,'stitch'],[bird,.024,'bird']]){
   if(!object.visible||object.scale.x<.18)continue
   const v=object.position.clone()
   v.y+=offset
   v.project(camera)
   if(hypot(x-(1+v.x)*width/2,y-(1-v.y)*height/2)<25)return id
  }
 }
 return {root,hit,move(time){visit(time);fly(time)},dispose(){root.removeFromParent()}}
}
