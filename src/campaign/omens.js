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
  tick(now,season,night,w,blocked,reduced,whaleAwake=true){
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
     else if(night<.27){
      if((season===0||season===2)&&random()<.72)show('migration',now)
      else if(whaleAwake)show('calf',now)
      else due=now+8
     }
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

// Les reflets sont calculés dans la mer, avant l’écume et les marqueurs.
// Ils partagent ses rides et sa profondeur, sans plan superposé aux cases.
export const skyGLSL=/* glsl */`
 uniform vec4 passage;
 uniform float skyAspect;
 varying vec2 uvSky;
 vec3 polarLight(vec2 p,float t,vec2 drift,vec2 swell){
  // Deux nappes qui dérivent à des vitesses différentes. Les plis suivent
  // la courbe de chaque nappe et changent d’écartement au fil du temps.
  float x=p.x+.055*sin(.21*t+3.*p.y)+.045*(p.y-.5);
  vec2 flow=textureLod(detail39,vec2(.26*x-.008*t,.083*p.y+.004*t+.31),0.).rg-.5;
  float y=p.y+.021*flow.x+.014*drift.r+.005*swell.g;
  float arc=.592+.108*sin(x*3.25+.22*t)+.052*sin(6.6*x-.26*t)+.091*flow.x;
  float d=arc-y;
  float fold=x+.14*d+.054*sin(6.*x+3.*d+.29*t)+.041*flow.y
             +.035*sin(8.*d+2.7*x-.18*t)+.024*drift.r;
  vec3 silk=textureLod(detail39,vec2(.78*fold+.012*t,.105*d-.005*t+.63),1.1).rgb;
  float soft=exp(-abs(d)*6.);
  float veil=smoothstep(-.044,.023,d)*exp(-max(0.,d)*4.6);
  float hem=exp(-d*d*1550.);
  float strength=.18+.96*silk.r+.39*silk.g+.14*silk.b;
  vec3 color=mix(vec3(.073,.40,.274),vec3(.065,.19,.34),smoothstep(.012,.14,d));
  color=mix(color,vec3(.265,.093,.423),smoothstep(.09,.31,d));
  float rays=smoothstep(.22,.78,.62*silk.g+.38*silk.b);
  vec3 glow=(color*veil*(.61+.47*rays)+vec3(.038,.082,.102)*soft+vec3(.042,.114,.068)*hem)*strength;
  float far=.71+.082*sin(3.84*x-.146*t)+.114*flow.x-y;
  float halo=exp(-abs(far)*10.);
  glow+=mix(vec3(.078,.26,.234),vec3(.128,.065,.30),smoothstep(.025,.20,far))
        *halo*(.32+.76*smoothstep(-.035,.012,far))*(.63+flow.x+silk.g*.38);
  float bend=d-.093-.062*sin(4.2*x+.26*t)-.10*flow.x;
  glow+=vec3(.087,.245,.238)*exp(-abs(bend)*25.)*smoothstep(.0,.21,abs(x+.16))*(.55+flow.y);
  return glow*(.88+.12*drift.g+.12*swell.r);
 }
 vec3 skyLight(vec2 drift,vec2 swell){
  vec2 p=uvSky;
  float t=passage.y;
  float edge=(1.-smoothstep(.72,.99,abs(p.x)))*smoothstep(.05,.21,p.y)*(1.-smoothstep(.72,.94,p.y));
  if(edge<=0.)return vec3(0.);
  if(passage.x==2.)return polarLight(p,t,drift,swell)*(edge*passage.w*smoothstep(.04,.31,p.y));
  float ripple=sin(p.y*252.+sin(p.x*45.+t)*2.-t*1.6)+.47*sin(p.x*60.+p.y*517.+t*2.);
  vec3 light;
  if(passage.x==1.){
   float d=p.y-.66+.46*p.x*p.x+.02*p.x+.004*ripple;
   vec3 band=exp(-pow(abs((d-vec3(.035,.0,-.036))*27.),vec3(2.)));
   light=band*vec3(.31,.28,.32)+vec3(.058,.04,.031)*exp(-d*d*85.);
  }else{
   float k=passage.z;
   float head=.73-1.6*k;
   vec2 q=vec2(p.x-head,(p.y-.76+.37*k)*skyAspect);
   vec2 axis=normalize(vec2(1.6,.37*skyAspect));
   float along=dot(q,axis),side=length(q-along*axis);
   float tail=smoothstep(-.01,.012,along)*(1.-smoothstep(0.,.59,along));
   light=vec3(.94,.89,.73)*(exp(-length(q)*77.)+tail*exp(-side*181.))
     +vec3(.21,.41,.62)*tail*exp(-side*32.);
  }
  return light*(passage.w*edge*(.91+.07*ripple));
 }`

export function reflectionsOfSky(sea){
 const passage=new T.Vector4(0,0,0,0)
 const shader=sea.material.uniforms
 shader.passage={value:passage}
 shader.skyAspect={value:1}
 const modes={rainbow:1,aurora:2,meteor:3}
 return (event,span,aspect)=>{
  const mode=modes[event?.name]
  if(!mode||span<=5||event.opacity<=.001){
   passage.set(0,0,0,0)
   return
  }
  passage.set(mode,event.age,event.u,event.opacity*smooth((span-5)/5))
  shader.skyAspect.value=1/aspect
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
 // Les oies suivent les falaises, les cols ou le fond des gorges.
 const region=tiles[0],pass=region.gorge?1.06:region.wind?.68:region.opal?2.88:2.45
 const spacing=region.gorge?.53:region.wind?.68:region.opal?.93:.79
 const summit=tiles.reduce((v,t)=>Math.max(v,t.geo?.peak||0),0)
 const yaw=pass-(season===0?0:PI),dx=sin(yaw),dz=Math.cos(yaw)
 motion.push(sec=>{
  const e=event()
  body.visible=wings.visible=e?.name==='migration'&&e.opacity>.01
  if(!body.visible)return
  const n=lean()?5:9
  body.count=n;wings.count=2*n
  for(let i=0;i<n;i++){
   const rank=Math.ceil(i/2),lag=rank*.63+.1*sin(sec*.93+i)
   const along=(e.u*2-1)*radius-lag,side=(i%2?1:-1)*rank*spacing+.23*sin(5*e.u)
   const x=x0+along*dx+side*dz,z=z0+along*dz-side*dx
   const y=max(3.45,summit+.58)+.12*sin(sec*2+i)+.12*rank+(region.wind?.57:region.gorge?.32:.12)*sin(e.u*PI)
   const k=(i===0?1.69:1.47)*e.opacity
   stamp(body,i,x,y,z,k,k,k,0,yaw)
   const glide=smooth((sin(sec*.94-.31*rank)-.25)*2)
   const flap=.16+(1.-.91*glide)*(.44+.37*sin(sec*1.4+i))*sin(sec*10.4-1.1*i)
   for(let j=0;j<2;j++){
    const s=j?1:-1
    stamp(wings,i*2+j,x,y,z,k*s,k,k,0,yaw,flap*s)
   }
  }
  body.instanceMatrix.needsUpdate=wings.instanceMatrix.needsUpdate=true
 })
}
