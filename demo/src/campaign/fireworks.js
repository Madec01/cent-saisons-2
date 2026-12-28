import {tiers} from './vitality.js'

// Les positions sont en unités du paysage. Un seul lot de rubans lumineux,
// chacun tendu entre deux positions successives d’une braise dans l’espace.
const {sin,cos,PI,exp,min,max,sqrt}=Math
const noise=i=>Math.abs(sin(i*63.317+12.4)*4375.39)%1
const unit=x=>min(1,max(0,x))
const smooth=x=>unit(x)**2*(3-2*unit(x))
const gold=[1,.56,.14],pearl=[1,.93,.69],jade=[.13,.97,.81],rose=[1,.25,.36],lilac=[.56,.41,1],sky=[.2,.65,1]
// Départ, montée, déport, altitude, rayon, teinte, silhouette.
const score=[
 [0,.48,-.28,2.38,.88,gold,'bloom'],
 [.35,.51,-1.7,2.55,1.05,jade,'bloom'],[.46,.53,1.66,2.79,1.15,rose,'bloom'],
 [.79,.64,.06,3.54,1.53,lilac,'crown'],
 [1.12,.47,-2.14,2.01,.79,rose,'palm'],[1.18,.47,2.14,1.96,.79,sky,'palm'],
 [1.31,.91,0,3.23,1.97,gold,'willow'],
 [1.55,.52,-1.36,2.57,.96,jade,'palm'],[1.62,.52,1.36,2.47,1.01,rose,'palm'],
 [1.99,.53,-2.27,1.92,.81,sky,'bloom'],[2.04,.53,2.27,1.92,.81,rose,'bloom'],
 [1.93,.74,.08,3.95,1.21,pearl,'crown'],
 // Deux éventails d’ambre avant le saule, puis une réponse sur les
 // côtés lorsque la caméra s’éloigne et découvre le reste de l’île.
 [.44,.68,-2.14,3.39,.92,gold,'palm'],[.51,.68,2.14,3.39,.92,gold,'palm'],
 [2.54,.63,-2.55,3.09,1.15,jade,'crown'],[2.56,.63,2.55,3.09,1.15,gold,'crown']
]
// Conserver les indices de la partition pour que chaque gerbe garde sa
// trajectoire et sa teinte quand un nouveau duo rejoint le spectacle.
const ranks=[0,0,0,0,1,1,0,2,2,3,3,0,4,4,5,5]
const classic={shells:score.slice(0,12).map((_,i)=>i),spread:1,blossom:false}
export function finaleFor(harmony){
 const percent=harmony?.percent
 if(!Number.isFinite(percent))return classic
 const rank=tiers.findLastIndex(([threshold])=>threshold<=max(0,percent))
 return {
  shells:ranks.flatMap((r,i)=>r<=rank?[i]:[]),
  spread:.8+.3*unit(percent/100),
  blossom:rank===5
 }
}
const village=[
 [0,.36,-.87,1.59,.66,jade,'bloom'],[.11,.38,.86,1.78,.74,rose,'bloom'],
 [.17,.61,0,2.12,1.22,gold,'willow'],[.55,.45,.04,2.6,.78,pearl,'crown']
]
const vertexShader=`
 attribute vec3 fromFire,toFire,hue;
 attribute vec2 strength;
 varying vec2 uvFire;
 varying vec3 tintFire;
 varying float powerFire,reachFire;
 void main(){
  vec4 a=modelViewMatrix*vec4(fromFire,1.);
  vec4 b=modelViewMatrix*vec4(toFire,1.);
  vec2 dir=b.xy-a.xy;
  float len=length(dir);
  vec2 u=len>.00001?dir/len:vec2(1.,0.);
  float r=strength.x;
  vec4 center=mix(a,b,uv.x);
  center.xy+=u*(2.*uv.x-1.)*r+vec2(-u.y,u.x)*(uv.y*2.-1.)*r;
  gl_Position=projectionMatrix*center;
  reachFire=len/(2.*r);
  uvFire=vec2((uv.x*2.-1.)*(reachFire+1.),uv.y*2.-1.);
  tintFire=hue;
  powerFire=strength.y;
 }`
const fragmentShader=`
 varying vec2 uvFire;
 varying vec3 tintFire;
 varying float powerFire,reachFire;
 void main(){
  vec2 q=vec2(max(0.,abs(uvFire.x)-reachFire),uvFire.y);
  float d=dot(q,q);
  float core=exp(-19.*d);
  float haze=max(0.,1.-d);
  gl_FragColor=vec4((tintFire+.28*core)*powerFire*(.24*haze*haze+core),1.);
 }`

export function festivities(T,scene){
 const capacity=2200
 const plane=new T.PlaneGeometry(1,1)
 const g=new T.InstancedBufferGeometry()
 g.index=plane.index
 g.setAttribute('position',plane.attributes.position)
 g.setAttribute('uv',plane.attributes.uv)
 const attribute=(name,n)=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(capacity*n),n)
  a.setUsage(T.DynamicDrawUsage);g.setAttribute(name,a)
  return a
 }
 const start=attribute('fromFire',3),end=attribute('toFire',3),hue=attribute('hue',3),strength=attribute('strength',2)
 const batch=new T.Mesh(g,new T.ShaderMaterial({vertexShader,fragmentShader,
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}))
 batch.name='Les feux du Souvenir'
 batch.visible=false;batch.frustumCulled=false;batch.renderOrder=8
 scene.add(batch)
 const glow=new T.Vector3(),site=new T.Vector3()
 const p=new T.Vector3(),prev=new T.Vector3(),tip=new T.Vector3()
 let n=0,factor,shine
 function mark(a,b,r,c,light){
  if(light<.009||n>=capacity)return
  start.setXYZ(n,a.x,a.y,a.z);end.setXYZ(n,b.x,b.y,b.z)
  hue.setXYZ(n,c[0],c[1],c[2])
  strength.setXY(n++,r*factor,light*shine)
 }
 function burst(shell,index,time,finale,lean,soft,blossom=false){
  const [startAt,rise,lift,height,radius,tint,shape]=shell
  const h=height+(blossom?.67:0)
  const begin=finale?startAt*.87:startAt
  const age=time-begin-rise,willow=shape==='willow',crown=shape==='crown',palm=shape==='palm'
  const life=(willow?1.69:crown?1.13:palm?1.06:.93)*(finale?1:.75)
  if(age< -rise||age>life)return
  const seed=173*index,z=.54*(noise(seed+7)-.5)
  // Les trois tirs du centre partent des toits, les autres s’ouvrent en éventail.
  const trail=willow?.88:.26,steps=lean?12:25
  const a=min(1,1+age/rise)
  for(let j=0;j<=steps;j++){
   const delay=trail*j/steps
   const u=min(a,1+(age-delay)/rise)
   if(u<0)break
   const drift=max(0,age+(1-u)*rise)
   p.set(lift*(.29+.71*u)+.033*sin(u*7+seed),h*u*(1.46-.46*u)-drift*drift*.14,z*u)
   const k=1-drift/trail
   if(!j&&age<0)mark(p,p,.139,pearl,1.49)
   if(j&&u<a)mark(prev,p,(willow?.085:.062)*(.5+.5*k),gold,k*(willow?.81:.67))
   prev.copy(p)
  }
  if(age<0)return
  tip.set(lift,h,z)
  const flare=(1-smooth(age/.56))*smooth(age/.09)
  const flash=flare*(soft?.16:1)*shine
  mark(tip,tip,radius*.98,tint,flare*(soft?.24:.68))
  glow.x+=flash*tint[0];glow.y+=flash*tint[1];glow.z+=flash*tint[2]
  // À l’harmonie parfaite, la dernière couronne s’ouvre en une fleur
  // à six pétales autour d’un second anneau vert, sans nouveau flash.
  if(blossom){
   const points=lean?36:72
   const open=1-exp(-4.3*age),fade=smooth(age/.21)*(1-smooth((age-.52)/.56))
   for(let i=0;i<=points;i++){
    const a=2*PI*i/points
    const d=radius*open*(.9+.38*cos(6*a))
    p.set(lift+cos(a)*d,h+.89*sin(a)*d-.74*age*age,z-.45*sin(a)*d)
    if(i)mark(prev,p,.072,gold,fade*(.81+.21*sin(13*age+i)))
    prev.copy(p)
    if(i===points)break
    if(i%3===0)mark(p,p,.103,pearl,fade*1.28)
    if(i%2===0){
     const inner=radius*open*.33
     tip.set(lift+cos(a)*inner,h+.89*sin(a)*inner-.74*age*age,z-.45*sin(a)*inner)
     mark(tip,tip,.074,jade,fade)
    }
   }
  }
  const count=finale&&index>=14?24:willow?48:crown?42:palm?17:31
  const rays=lean?Math.ceil(count*.61):count
  const segments=lean?4:willow?10:6
  for(let i=0;i<rays;i++){
   const id=seed+i,alpha=i*2.399963+index+.17*noise(id),f=(i+.5)/rays
   const theta=crown?2*PI*f:alpha
   const v=willow?.34+.59*noise(id+91):palm?.55+.4*noise(id+32):2*f-1
   const b=sqrt(1-v*v)
   const dx=crown?cos(theta):cos(theta)*b
   const dy=crown?sin(theta)*.89:v
   const dz=crown?-sin(theta)*.45:sin(theta)*b
   const lifetime=life*(.68+.32*noise(id+16))
   const fade=smooth((age+.015)/.15)*(1-smooth((age/lifetime-.47)/.53))
   if(fade<=0&&!willow)continue
   const reach=radius*(blossom?1.44+.18*cos(6*theta):crown?.89+.14*cos(6*theta):willow?1.21:.7+.36*noise(id+84))
   const tail=(willow?.75:.27)*(.72+.42*noise(id+51))
   const flicker=.8+.2*sin(23*age+id)
   const tintRay=i%6===0?pearl:tint
   // Pluie d’or détachée de chaque branche du saule.
   if(willow&&i%2===0)for(let k=0;k<(lean?2:5);k++){
    const u=.29+.087*k+.09*noise(id+k),dt=age-u
    if(dt<0||dt>.84)continue
    const d=reach*(1-exp(-u*2.45))
    p.set(lift+dx*d+.15*u+dt*(.16+.42*sin(id+k)),h+dy*d-1.39*u*u-dt*(1.12+dt),z+dz*d)
    mark(p,p,.073,k%2?gold:pearl,smooth(dt/.09)*(1-smooth(dt/.84))*(.92+.47*sin(id+k+dt*34)))
   }
   if(fade<=0)continue
   for(let j=0;j<=segments;j++){
    const u=age-j*min(tail,age)/segments
    const d=reach*(1-exp(-u*(willow?2.45:4.7)))
    const fall=u*u*(willow?1.39:palm?1.87:.87)
    p.set(lift+dx*d+.15*u,h+dy*d-fall,z+dz*d)
    if(!j){
     mark(p,p,(willow?.091:.081)*(.76+.33*noise(id+13)),tintRay,fade*flicker*1.35)
     if(!lean&&age>.27&&i%3===0)mark(p,p,.17,tintRay,.27*fade*flicker)
    }else{
     const k=1-j/(segments+1)
     mark(prev,p,(.039+.024*k)*(lean?1.24:1),tintRay,fade*k*(crown?.39:.53))
     if(!lean&&j%3===0&&noise(id+j*53)>.55){
      tip.copy(p);tip.y-=.11*(1-k);tip.x+=.053*sin(id+j)
      mark(tip,tip,.042,pearl,.83*fade*flicker)
     }
    }
    prev.copy(p)
   }
  }
 }
 function frame(center,t,level,finale,view={}){
  n=0;glow.set(0,0,0);batch.visible=false;g.instanceCount=0
  if(!center||level<=0||t<0||t>=(finale?4:2.1))return
  const {yaw=0,width=7.7,aspect=.55,lean=false,soft=false}=view
  const show=finale?(center.show??classic):null
  const scale=finale?show.spread*min(1.65,width/7.7,width/aspect/12.6):min(1.33,width/4.7,width/aspect/6.7)
  batch.position.set(center.x,center.y??.42,center.z)
  batch.rotation.y=yaw;batch.scale.setScalar(scale)
  site.set(center.x,center.z,1/(scale*scale))
  factor=min(1.72,max(1,width/scale/10))*sqrt(level)
  shine=min(1.2,sqrt(level))
  if(show){
   for(const i of show.shells)burst(score[i],i,t,true,lean,soft,show.blossom&&i===11)
  }else for(let i=0;i<village.length;i++)burst(village[i],i,t,false,lean,soft)
  g.instanceCount=n;batch.visible=n>0
  if(n)for(const a of [start,end,hue,strength]){
   a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true
  }
 }
 frame.uniforms={festivalSite:{value:site},festivalGlow:{value:glow}}
 return frame
}
