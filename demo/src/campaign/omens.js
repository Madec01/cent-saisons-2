import * as T from '../../vendor/three.module.min.js'

const {min,max,sin,PI}=Math
const smooth=x=>{x=min(1,max(0,x));return x*x*(3-2*x)}
const duration={rainbow:16,aurora:26,meteor:3.8,calf:17,migration:18}

// L'horloge du plateau s'arrête avec lui. Les poses ne relancent ni le
// tirage ni la scène. Les essais ponctuels restent hors de la sauvegarde.
export function passages(random=Math.random){
 let active,start,due,wet,clearing,trial
 function reset(now){
  active=trial=null
  due=now+15+random()*17
  wet=false;clearing=-Infinity
 }
 reset(0)
 function show(name,now){
  active=name;start=now
  due=now+duration[name]+34+random()*48
 }
 return {
  reset,
  preview(name,now){
   trial=name
   show(name,now)
  },
  tick(now,season,night,w,blocked,reduced){
   if(blocked){active=trial=null;wet=false;clearing=-Infinity;due=max(due,now+8);return}
   if(w.rain>.51)wet=true
   if(wet&&w.rain<.13){
    wet=false
    if(!active&&season!==3&&night<.22)clearing=now
   }
   if(reduced&&!trial)return
   if(active&&now>=start+duration[active])active=trial=null
   if(!active){
    if(now-clearing<6&&w.cloud<.56&&night<.19){
     clearing=-Infinity
     show('rainbow',now)
    }else if(now>=due&&w.storm<.05&&w.rain<.12&&w.snow<.24&&w.haze<.53){
     if(night>.8&&w.cloud<.57)show(season===3&&random()<.76?'aurora':'meteor',now)
     else if(night<.27)show((season===0||season===2)&&random()<.72?'migration':'calf',now)
    }
   }
   if(!active)return
   const age=now-start,span=duration[active],dark=active==='aurora'||active==='meteor'
   const light=dark?smooth((night-.41)*2):1-smooth((night-.19)*2)
   const opacity=smooth(age/min(2,span*.17))*smooth((span-age)/min(3,span*.21))*light*
    (1-smooth(max(w.rain,w.storm,w.snow,w.haze)))
   return {name:active,age,u:age/span,opacity}
  }
 }
}

// Un reflet à la hauteur de la mer. Le test de profondeur laisse les
// falaises, les arbres et les habitants devant la lumière. Une seule passe
// sur une bande d'eau, uniquement pendant un phénomène céleste.
export function reflectionsOfSky(scene){
 const phase={value:new T.Vector4()},size={value:1}
 const mat=new T.ShaderMaterial({
  uniforms:{phase,size},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   varying vec2 uvSky;
   void main(){
    vec2 p=vec2(position.x*2.,.49+position.y*.91);
    uvSky=p;
    // Projection orthographique de l'intersection du regard avec la mer.
    vec3 cam=vec3((p.x-projectionMatrix[3].x)/projectionMatrix[0].x,
                  (p.y-projectionMatrix[3].y)/projectionMatrix[1].y,0.);
    cam.z=(-.029-cameraPosition.y-dot(cam.xy,viewMatrix[1].xy))/max(.08,viewMatrix[1].z);
    gl_Position=projectionMatrix*vec4(cam,1.);
   }`,
  fragmentShader:`
   uniform vec4 phase;
   uniform float size;
   varying vec2 uvSky;
   void main(){
    vec2 p=uvSky;
    float t=phase.y;
    float ripple=sin(p.y*252.+sin(p.x*45.+t)*2.-t*1.6)+.47*sin(p.x*60.+p.y*517.+t*2.);
    float edge=(1.-smoothstep(.72,.99,abs(p.x)))*smoothstep(.05,.21,p.y)*(1.-smoothstep(.72,.94,p.y));
    vec3 light;
    if(phase.x<1.5){
     float d=p.y-.66+.46*p.x*p.x+.02*p.x+.004*ripple;
     vec3 band=exp(-pow(abs((d-vec3(.035,.0,-.036))*27.),vec3(2.)));
     light=band*vec3(.31,.28,.32)+vec3(.058,.04,.031)*exp(-d*d*85.);
    }else if(phase.x<2.5){
     float x=p.x+.09*sin(t*.4)+.065*sin(t*.2+6.*p.y);
     float foot=.64+.08*sin(4.5*x+t*.37)+.034*sin(x*9.-t*.62);
     float d=foot-p.y+.008*ripple;
     float folds=.64+.13*sin(x*52.+t*1.7)+.09*sin(87.*x+sin(t*.72)*5.)+.085*sin(152.*x-t*1.4);
     vec3 tint=mix(vec3(.09,.64,.48),vec3(.33,.19,.59),smoothstep(.02,.26,d));
     light=tint*folds*exp(-abs(d)*5.)*smoothstep(-.06,.018,d)
      +vec3(.04,.18,.17)*exp(-abs(d+.078)*23.);
    }else{
     float k=phase.z;
     float head=.73-1.6*k;
     vec2 q=vec2(p.x-head,(p.y-.76+.37*k)*size);
     vec2 axis=normalize(vec2(1.6,.37*size));
     float along=dot(q,axis),side=length(q-along*axis);
     float tail=smoothstep(-.01,.012,along)*(1.-smoothstep(0.,.59,along));
     light=vec3(.94,.89,.73)*(exp(-length(q)*77.)+tail*exp(-side*181.))
       +vec3(.21,.41,.62)*tail*exp(-side*32.);
    }
    gl_FragColor=vec4(light,phase.w*edge*(.91+.07*ripple));
   }`
 })
 const reflection=new T.Mesh(new T.PlaneGeometry(1,1),mat)
 reflection.name='Reflet du ciel'
 reflection.frustumCulled=reflection.visible=false
 reflection.renderOrder=4
 scene.add(reflection)
 return (event,span,aspect)=>{
  const mode=({rainbow:1,aurora:2,meteor:3})[event?.name]
  reflection.visible=!!mode&&span>5&&event.opacity>.001
  if(!reflection.visible)return
  phase.value.set(mode,event.age,event.u,event.opacity*smooth((span-5)/5))
  size.value=1/aspect
 }
}

export function registerBirds(model){
 const shape=(x,y,z)=>new T.IcosahedronGeometry(1,0).scale(x,y,z)
 model('Oie',(b,c,r,put)=>{
  put(shape(.049,.046,.138),'f2e7ca',0,0,-.015)
  b('fcf4dd',0,.014,.107,.033,.036,.145)
  put(shape(.031,.029,.041),'fff3d4',0,.022,.18)
  b('ce7629',0,.019,.224,.022,.017,.041)
 })
 model('Plumes',(b,c,r,put)=>{
  put(shape(.164,.019,.089),'fff8e4',.113,.009,-.017,0,.17)
  for(let i=0;i<4;i++)put(shape(.074,.01,.021),i<3?'39414c':'756f64',.227-.01*i,0,-.089+.031*i,0,.37-.1*i)
 })
}

// Le V suit une trajectoire en coordonnées du monde, même si on fait
// pivoter la caméra. Le groupe revient du sud au printemps.
export function migration({tiles,lib,batch,stamp,painted,motion,event,season,lean}){
 if(season!==0&&season!==2)return
 const body=batch(lib.Oie,painted,9),wings=batch(lib.Plumes,painted,18)
 body.name='Vol migratoire'
 const x0=tiles.reduce((v,t)=>v+t.x,0)/tiles.length,z0=tiles.reduce((v,t)=>v+t.z,0)/tiles.length
 const radius=max(8,...tiles.map(t=>Math.hypot(t.x-x0,t.z-z0)+4))
 const yaw=season===0?2.45:2.45-PI,dx=sin(yaw),dz=Math.cos(yaw)
 motion.push(sec=>{
  const e=event()
  body.visible=wings.visible=e?.name==='migration'&&e.opacity>.01
  if(!body.visible)return
  const n=lean()?5:9
  body.count=n;wings.count=2*n
  for(let i=0;i<n;i++){
   const rank=Math.ceil(i/2),lag=rank*.63+.1*sin(sec*.93+i)
   const along=(e.u*2-1)*radius-lag,side=(i%2?1:-1)*rank*.79+.23*sin(5*e.u)
   const x=x0+along*dx+side*dz,z=z0+along*dz-side*dx
   const y=3.45+.12*sin(sec*2+i)+.12*rank
   const k=(i===0?1.69:1.47)*e.opacity
   stamp(body,i,x,y,z,k,k,k,0,yaw)
   const flap=.16+(.44+.37*sin(sec*1.4+i))*sin(sec*10.4-1.1*i)
   for(let j=0;j<2;j++){
    const s=j?1:-1
    stamp(wings,i*2+j,x,y,z,k*s,k,k,0,yaw,flap*s)
   }
  }
  body.instanceMatrix.needsUpdate=wings.instanceMatrix.needsUpdate=true
 })
}
