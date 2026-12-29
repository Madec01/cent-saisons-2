import * as T from '../../vendor/three.module.min.js'
import {sapGLSL} from './roots.js'

const {sin,cos,hypot,PI,min,floor}=Math
const TAU=2*PI
const roll=n=>{const f=sin(n*78.233+4.179)*43758.5453;return f-floor(f)}
const salt=t=>t.x*8.14+t.z*13.61
// Ombre, aubier, lichen. Les teintes sous l'eau se rapprochent du fond.
const species=[
 [0x39271f,0xb38254,0x768044],
 [0x403832,0xc0ad8e,0x658778],
 [0x442729,0xb76f53,0x78844b],
 [0x4f2e21,0xc78a58,0x60744b]
]

// Une section irrégulière tournée le long de la courbe. Les fourches prennent
// naissance sur l'axe du parent, avec le même instant de passage de la sève.
function timber(){
 const positions=[],rims=[],grain=[],timing=[],indices=[]
 function branch(points,radius,phase,mode,delay=0,duration=0){
  const curve=new T.CatmullRomCurve3(points)
  const segments=(points.length-1)*4,sides=9
  curve.arcLengthDivisions=segments*2
  const frames=curve.computeFrenetFrames(segments,false)
  const path=curve.getSpacedPoints(segments),length=curve.getLength()
  for(let i=0;i<=segments;i++){
   const k=i/segments,s=k*length,p=path[i],base=positions.length/3
   const r=radius*(1-k**1.45*.997)*(1+.159*sin(s*12+phase)+.098*cos(s*26+phase))
   for(let j=0;j<sides;j++){
    const a=TAU*j/sides,angle=a+.28*s+.13*sin(s*4+phase)
    const w=r*(1+.12*cos(3*a+phase)+.074*sin(5*a+2*s))
    const u=w*cos(angle),v=w*sin(angle),n=frames.normals[i],b=frames.binormals[i]
    positions.push(p.x,p.y,p.z)
    rims.push(n.x*u+b.x*v,n.y*u+b.y*v,n.z*u+b.z*v)
    grain.push(cos(a),sin(a),s+phase%TAU)
    timing.push(delay+duration*k,mode)
    if(i){
     const x=base+j,y=base+(j+1)%sides
     indices.push(x-sides,y-sides,x,x,y-sides,y)
    }
   }
  }
  return (k,offsets,width,time)=>{
   const i=Math.round(k*segments),p=path[i]
   branch([p,...offsets.map(v=>v.add(p))],width,phase+i,mode,delay+duration*i/segments,time)
  }
 }
 function build(name,kind,night,detail){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('rim',new T.Float32BufferAttribute(rims,3))
  // Deux composantes circulaires évitent une couture dans le fil du bois.
  geometry.setAttribute('grain',new T.Float32BufferAttribute(grain,3))
  geometry.setAttribute('timing',new T.Float32BufferAttribute(timing,2))
  geometry.setIndex(indices)
  geometry.computeBoundingSphere()
  geometry.boundingSphere.radius+=.7
  const [bark,heart,moss]=species[kind].map(n=>({value:new T.Color(n).convertLinearToSRGB()}))
  const age={value:0}
  const material=new T.ShaderMaterial({transparent:true,depthWrite:false,
   uniforms:{age,bark,heart,moss,night,detail,aura:{value:0},sapWave:{value:new T.Vector4(0,0,-10,1)}},vertexShader,fragmentShader})
  const mesh=new T.Mesh(geometry,material)
  mesh.name=name
  mesh.renderOrder=1
  // Ombre de contact sur le plan d'eau, y compris quand les ombres du
  // terrain sont déjà en cache. Même géométrie et même horloge que le bois.
  const shade=new T.ShaderMaterial({transparent:true,depthWrite:false,defines:{SHADOW_ROOT:1},
   uniforms:{age},vertexShader,fragmentShader:`
    varying vec3 vNormal,vWater;
    void main(){
     float edge=smoothstep(.04,.91,vNormal.y);
     float alpha=vWater.y*edge*(1.-smoothstep(.0,.32,vWater.x));
     gl_FragColor=vec4(.036,.105,.112,.47*alpha);
    }`})
  const shadow=new T.Mesh(geometry,shade)
  shadow.renderOrder=-1
  mesh.add(shadow)
  return {mesh,age,dispose(){mesh.removeFromParent();geometry.dispose();material.dispose();shade.dispose()}}
 }
 return {branch,build}
}

const vertexShader=/*glsl*/`
 attribute vec3 rim,grain;
 attribute vec2 timing;
 uniform float age;
 varying vec3 vNormal,vGrain,vWater;
 varying vec2 vRootXZ;
 varying float germ;
 void main(){
  float t=age-timing.x;
  float show=1.;
  vec3 p=position;
  // 2 = poussée de la pose, 1 = nouveau cap, 0 = en place, -1 = recouvert.
  if(timing.y>1.5){
   // La terre vient recouvrir le bois. Aucune projection sur son relief.
   float up=smoothstep(-.12,.19,t);
   float sink=smoothstep(.22,.62,t);
   show=up*(1.-sink);
   p.y-=.36*(1.-up)+.34*sink;
  }else if(timing.y>.5){
   show=smoothstep(.64,1.56,t);
   p.y-=.39*(1.-show);
  }else if(timing.y<-.5){
   show=1.-smoothstep(.0,.63,age);
   p.y-=.39*(1.-show);
  }
  #ifdef SHADOW_ROOT
   p.xz+=vec2(.026,-.018)+rim.xz*1.86*show;
   show*=1.-smoothstep(.07,.31,abs(p.y+.035));
   p.y=-.033;
  #else
   p+=rim*(.36+.64*show);
  #endif
  float depth=max(0.,-.035-p.y);
  vec2 refracted=normalize(cameraPosition-p).xz*.75;
  p.xz+=depth*refracted*inversesqrt(1.-dot(refracted,refracted));
  p.y=max(-.031,p.y);
  vWater=vec3(depth,show,p.y+.035);
  // Un mince reflet suit la sève sur le bois qui rejoint la graine.
  // Les racines installées le long des côtes restent inchangées.
  germ=timing.y>1.5?smoothstep(.04,.21,t)*(1.-smoothstep(.21,.41,t)):0.;
  vRootXZ=p.xz;
  vNormal=normalize(rim);
  vGrain=grain;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`
const fragmentShader=sapGLSL+/*glsl*/`
 varying vec3 vNormal,vGrain,vWater;
 varying vec2 vRootXZ;
 varying float germ;
 uniform vec3 bark,heart,moss;
 uniform sampler2D detail;
 uniform float night,aura;
 void main(){
  vec3 n=normalize(vNormal);
  float s=vGrain.z,a=atan(vGrain.y,vGrain.x);
  vec3 noiseWood=texture2D(detail,vec2(s*.21,vGrain.y*.37+vGrain.x*.22)).rgb;
  float line=8.*a+.65*sin(3.*s+2.*a)+2.5*noiseWood.g;
  float groove=smoothstep(.52,.98,cos(line))*(1.-smoothstep(.8,2.7,fwidth(line)));
  float light=clamp(dot(n,normalize(vec3(-.44,1.,.51))),0.,1.);
  vec3 wood=mix(bark,heart,clamp(.21+.59*light+.67*(noiseWood.b-.5)-.37*groove-.23*(1.-smoothstep(.0,.14,vWater.z)),0.,1.));
  wood=mix(wood,moss,.68*smoothstep(.54,.77,noiseWood.r+.13*n.y));
  float wet=1.-smoothstep(.0,.11,vWater.z);
  wood*=1.-.19*wet;
  wood+=vec3(.11,.14,.13)*wet*pow(light,9.);
  float water=smoothstep(.0,.23,vWater.x);
  wood=mix(wood,vec3(.09,.38,.41),water*.76);
  float rim=1.-smoothstep(.0,.022,abs(vWater.z-vWater.x));
  wood=mix(wood,vec3(.69,.85,.77),rim*.51*noiseWood.g);
  wood*=mix(vec3(1.),vec3(.24,.38,.49),night);
  wood+=vec3(.095,.315,.27)*aura*rim*(.29+noiseWood.g);
  if(sapWave.z>0.)wood+=vec3(.69,.45,.12)*sapLight(vRootXZ)*(.85-.29*groove);
  wood+=vec3(.29,.19,.075)*germ*(1.-.6*groove)*(1.-.47*night);
  float cover=(1.-smoothstep(.0,.36,vWater.x))*(1.-.42*water);
  gl_FragColor=vec4(wood,cover*vWater.y);
 }`

function basis(x,z,dx,dz){
 return (u,v,y)=>new T.Vector3(x+dx*u-dz*v,y,z+dz*u+dx*v)
}
export function anchoring(tile,tree,night,detail){
 if(!tree)return
 const {x,z}=tile,dx=x-tree.origin.x,dz=z-tree.origin.z,d=hypot(dx,dz)
 if(!d)return
 const seed=salt(tile),h=i=>roll(seed+i),side=h(3)<.5?-1:1
 const at=basis(x,z,dx/d,dz/d),off=basis(0,0,dx/d,dz/d)
 const bend=side*(.29+.35*h(2)),height=tile.f===4?-.024:.052
 const wood=timber()
 const fork=wood.branch([
  at(-2.39,-.11,-.59),at(-1.78,.09,-.24),at(-1.21,.43*bend,-.047),
  at(-.63,.18*bend,height),at(-.24,.61*bend,.022),at(.03,.54*bend,-.029),at(.23,bend,-.055),
  at(.88,1.68*bend,.034),at(1.34,1.52*bend,-.076),at(1.94,1.78*bend,-.39)
 ],.148+.026*h(4),seed,2,-.12,1.03)
 fork(.32,[off(.28,-.29*side,.011),off(.56,-.44*side,-.022),off(.67,-.74*side,-.098),off(1.23,-.93*side,-.088),
  off(1.57,-1.19*side,-.094),off(2.12,-1.26*side,-.37)],.098,.58)
 fork(.56,[off(.31,-.23*side,.042),off(.45,-.47*side,-.007),off(.77,-.58*side,-.03),off(1.46,-.47*side,-.29)],.069,.38)
 fork(.43,[off(.17,.48*side,-.034),off(.55,.76*side,-.19),off(.51,1.18*side,-.43)],.062,.37)
 return wood.build('Enracinement',tree.kind,night,detail)
}

// Chaque point d'appui se fixe sur un échantillon de la côte déformée.
// Parcourir les tuiles dans l'ordre de pose privilégie les anciens ancrages.
export function shoreSites(tiles,origin,ratio){
 const sites=[]
 if(tiles.length<3)return sites
 const limit=min(5,1+floor(ratio*5))
 const berths=tiles.flatMap(t=>[t.marketDock,t.port,t.beacon,t.mooring,...(t.berths||[])]).filter(Boolean)
 for(const t of tiles){
  if(t.legend||t.f===4||t.f===7||t.lagoon37||t.inlet||!t.edges?.length)continue
  let best,score=.12
  for(const edge of t.edges){
   const key=salt(t)+edge.x*3.1+edge.z*7.13
   const p=edge.samples[6+floor(roll(key)*6)]
   if(p.carved43)continue
   const x=p.x+p.dx,z=p.z+p.dz,dx=p.nx,dz=p.nz
   const dot=((x-origin.x)*dx+(z-origin.z)*dz)/hypot(x-origin.x,z-origin.z)
   if(dot<.08||sites.some(s=>hypot(s.x-x,s.z-z)<4.4))continue
   if(berths.some(b=>hypot(b.x+(b.dx||0)-x,b.z+(b.dz||0)-z)<2.1))continue
   if(tiles.some(a=>a!==t&&hypot(a.x-x-dx,a.z-z-dz)<2.23))continue
   const weight=dot+.38*roll(key+4)
   if(weight>score){best={key,x,z,dx,dz};score=weight}
  }
  if(best)sites.push(best)
  if(sites.length===limit)break
 }
 return sites
}

export function footholds(sites,previous,kind,night,detail){
 if(!sites.length&&!previous?.length)return
 const wood=timber()
 function add({x,z,dx,dz,key},mode){
  const at=basis(x,z,dx,dz),off=basis(0,0,dx,dz)
  const side=roll(key+1)<.5?-1:1,bend=side*(.29+.48*roll(key+3))
  const height=.008+.064*roll(key+2),width=.105+.055*roll(key+7)
  const k=.74+.48*roll(key+6)
  const fork=wood.branch([
   at(-.61,.12,-.39),at(-.21,-.09,-.11),at(.04,0,height*.36),
   at(.23*k,bend*.39,height),at(.45*k,bend*.46,-.033),at(.63*k,bend*.81,-.127),
   at(.68*k,bend*1.11,-.106),at(.91*k,bend*1.22,-.24),at(1.19*k,bend*1.14,-.61)
  ],width,key,mode,0,.39)
  fork(.38,[off(.15,-side*.18,-.034),off(.17,-side*.31,-.13),
   off(.31,-side*.48,-.17),off(.33,-side*.64,-.34),off(.72,-side*.78,-.57)],width*.69,.22)
  fork(.31,[off(.11,side*.17,-.05),off(.09,side*.31,-.14),off(.31,side*.39,-.31)],width*.42,.16)
  fork(.59,[off(.21,-side*.05,-.049),off(.39,-side*.21,-.19),off(.8,-side*.19,-.49)],width*.36,.19)
 }
 for(const s of sites)add(s,previous&&!previous.some(p=>p.key===s.key)?1:0)
 for(const p of previous||[])if(!sites.some(s=>s.key===p.key))add(p,-1)
 return wood.build('Racines du rivage',kind,night,detail)
}
