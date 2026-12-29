import * as T from '../../vendor/three.module.min.js'

const {sin,cos,min,max}=Math
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
const kinds=['far','cloud','near','multiple']
export function discharge(type,random=Math.random){
 const kind=type||kinds[Math.floor(random()*4)]
 const distance=kind==='near'?.19+.34*random():kind==='far'?1.5+random():.64+.57*random()
 const range=distance<.6?'near':distance<1.4?'mid':'far'
 return {kind,distance,range,delay:distance/.343,peak:kind==='cloud'?.57:kind==='far'?.76:1}
}
export function flash(event,age,soft){
 if(age<0)return 0
 if(soft)return event.peak*.12*smooth(age/.48)*(1-smooth((age-.48)/.88))
 const pulse=t=>smooth(t/.055)*(1-smooth((t-.082)/.4))
 if(event.kind==='cloud')return event.peak*smooth(age/.22)*(1-smooth((age-.22)/.63))
 return event.peak*(pulse(age)+(event.kind==='multiple'?.72*pulse(age-.42):0))
}
// Chercher une crique dans le champ avant d’envoyer la décharge en mer.
export function impact(view,kind,random){
 const {cx,cz,span,yaw,pitch,aspect,ground}=view
 const height=span/aspect,dy=max(.23,sin(pitch)),right=cos(yaw),front=sin(yaw)
 let best=-Infinity,hit
 const side=random()<.5?-1:1
 for(let i=0;i<42;i++){
  const u=(i%2?side:-side)*(.12+.32*random())
  const v=kind==='far'?.17+.17*random():-.22+.40*random()
  const x=cx+span*u*right-height*v*front/dy,z=cz-span*u*front-height*v*right/dy
  const wet=!ground(x,z)
  const score=(wet?2:0)+.21*random()-.48*Math.abs(u-.3*side)
  if(score>best){best=score;hit={x,z,wet,y:wet?0:ground(x,z).H(x,z)}}
 }
 return hit
}

// Un arc est un faisceau de rubans dans l’espace, du tronc aux ramifications.
// La largeur du cœur est exprimée en fraction du champ de la caméra.
export function lightning(hit,view,random=Math.random){
 const p=[],t=[],{span,yaw,pitch,aspect}=view
 const size=span/max(1,aspect),high=min(span/aspect*.97/max(.3,cos(pitch)),size*2.7)
 const right=new T.Vector3(cos(yaw),0,-sin(yaw)),up=new T.Vector3(0,1,0)
 const eye=new T.Vector3(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))
 function vein(a,b,scale,depth){
  const n=depth?12:54
  const curve=[a],len=a.distanceTo(b),axis=b.clone().sub(a).normalize()
  const lateral=right.clone().cross(up)
  for(let i=1;i<=n;i++){
   const k=i/n,s=len*sin(k*Math.PI)**.45
   const next=a.clone().lerp(b,k).addScaledVector(right,s*(.032*(random()-.5)+.013*sin(k*24)+.036*sin(k*9)))
    .addScaledVector(lateral,s*(random()-.5)*.032)
   curve.push(next)
   if(depth<2&&i<n-1&&(depth?random()<.09:i%7===2)){
    const end=next.clone().addScaledVector(axis,-len*(.044+.126*random()))
     .addScaledVector(right,(random()<.5?1:-1)*len*(.045+random()*.072))
    if(end.y>0)vein(next,end,scale*.46,depth+1)
   }
  }
  for(let i=1;i<=n;i++){
   const l=curve[i-1],r=curve[i]
   const normal=r.clone().sub(l).cross(eye).normalize()
   const w=.0105*size*scale*(depth?1-(i-.5)/n:1)
   for(const [q,sign] of [[l,-1],[l,1],[r,-1],[r,-1],[l,1],[r,1]]){
    const v=q.clone().addScaledVector(normal,sign*w)
    p.push(v.x,v.y,v.z);t.push(sign,scale)
   }
  }
 }
 const base=new T.Vector3(hit.x,hit.y,hit.z)
 vein(base,base.clone().addScaledVector(up,high).addScaledVector(right,(random()-.5)*size*.54),1,0)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('fiber',new T.Float32BufferAttribute(t,2))
 return g
}
export function tideLight(event,age,soft){
 if(!event?.reveal)return 0
 return soft?.31*smooth(age/.56)*(1-smooth((age-.56)/1.04)):
  smooth((age-.08)/.19)*(1-smooth((age-.32)/.83))
}
export function tempest(scene,sheet,random=Math.random){
 const field={value:new T.Vector4()},power={value:0}
 const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{power},vertexShader:`attribute vec2 fiber;varying vec2 arc;
   void main(){arc=fiber;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float power;varying vec2 arc;
   void main(){float d=abs(arc.x);float fire=1.-smoothstep(.07,.31,d);
   vec3 tint=mix(vec3(.32,.54,1.),vec3(.94,.99,1.),fire);
   gl_FragColor=vec4(tint,power*sqrt(arc.y)*(fire+.52*pow(1.-d,2.)));}`})
 material.forceSinglePass=true
 const bolt=new T.Mesh(new T.BufferGeometry(),material)
 bolt.name='Éclair maritime';bolt.visible=false;bolt.renderOrder=8;scene.add(bolt)
 let wait=1.65,age=0,event,sequence=0,trial=false,rolling=[],active=false
 function reset(test=false){
  if(active){bolt.geometry.dispose();bolt.geometry=new T.BufferGeometry()}
  trial=test;sequence=0;event=null;age=0;active=false;rolling=[];wait=test?.88:1.65
  bolt.visible=false;sheet.intensity=field.value.z=power.value=0
 }
 const last={}
 function tick(dt,intensity,soft,view,thunder){
  if(intensity<.24){
   if(active)reset()
   return
  }
  active=true
  for(const note of rolling)if((note.left-=dt)<=0)thunder(note.name,note.hit)
  rolling=rolling.filter(n=>n.left>0)
  wait-=dt
  age+=dt
  if(wait<=0){
   const kind=trial?['near','cloud','far','multiple'][sequence++%4]:null
   event=discharge(kind,random)
   age=0
   const pos=impact(view,event.kind,random)
   event.hit=pos
   event.reveal=event.kind!=='cloud'&&pos.wet&&(trial==='tide'||!trial&&random()<.11)&&
    (trial==='tide'||view.coast(pos.x,pos.z))
   const k=event.range
   last[k]=last[k]?3-last[k]:1+Math.floor(random()*2)
   rolling.push({name:k+last[k],hit:pos,left:event.delay})
   wait=trial?5.4:random()<.18?3.5+random()*2:random()<.21?24+random()*10:8+random()*9
   field.value.set(pos.x,pos.z,0,view.span/max(1,view.aspect))
   if(event.kind!=='cloud'&&!soft){
    bolt.geometry.dispose()
    bolt.geometry=lightning(pos,view,random)
   }
  }
  if(!event)return
  const f=flash(event,age,soft)*intensity
  power.value=1.65*f
  field.value.z=f
  sheet.intensity=2.28*f
  bolt.visible=f>.006&&event.kind!=='cloud'&&!soft&&bolt.geometry.attributes.position!==undefined
 }
 return {field,bolt,tick,reset,get event(){return event},get age(){return age}}
}
