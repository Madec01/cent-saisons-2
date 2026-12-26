import * as T from '../../vendor/three.module.min.js'

const {sin,cos,hypot,PI,min,max}=Math
const TAU=2*PI
const palettes=[
 // Ombre de l'écorce, crête sèche, mousse.
 [0x513827,0xb58855,0x829154],
 [0x48515a,0xdacdb1,0x89b4a1],
 [0x562b35,0xd17553,0xab704a]
]

// Les axes suivent l'ordre de restauration. Le rattachement d'une nouvelle
// terre laisse intacts le trajet et les bifurcations des précédentes.
export function rootWood(tiles,origin,id,kind,last){
 const positions=[],rims=[],paths=[],indices=[]
 const anchors=[]
 const sides=5
 let reach=1
 const rootAt=(x,z)=>hypot(x-origin.x,z-origin.z)
 for(const tile of tiles){
  const first=!!tile.grove
  const hash=n=>{const a=sin(72.187*id+13.473*tile.x+7.932*tile.z+9.228*n)*17382;return a-Math.floor(a)}
  const base={x:tile.x+.61*(hash(1)-.5),z:tile.z+.66*(hash(2)-.5),y:-.45-.18*hash(3)}
  const nearest=anchors.reduce((a,b)=>hypot(b.x-base.x,b.z-base.z)<hypot(a.x-base.x,a.z-base.z)?b:a,origin)
  const seed=TAU*hash(6)
  const fresh=last===tile
  function tube(points,width,phase,birth,twig=false){
   let prev,acc=0
   for(let j=0;j<points.length;j++){
    const p=points[j],s=j/(points.length-1)
    const a=points[max(0,j-1)],b=points[min(points.length-1,j+1)]
    const dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y
    const l=hypot(dx,dz)||1,m=hypot(l,dy)
    const x=dx/l,z=dz/l,lean=dy/m
    if(j)acc+=hypot(p.x-a.x,p.z-a.z,p.y-a.y)
    const r=width*(.93+.13*sin(7*acc+phase)+.055*cos(13*acc))*(1-s**1.56*.99)
    const index=positions.length/3,dist=rootAt(p.x,p.z)
    reach=max(reach,dist)
    for(let i=0;i<sides;i++){
     const angle=i*TAU/sides+phase+.77*acc
     const u=cos(angle),v=sin(angle)
     const thick=r*(1+.11*cos(3*angle+acc))
     positions.push(p.x,p.y,p.z)
     rims.push((-z*u-x*v*lean)*thick,v*l/m*thick,(x*u-z*v*lean)*thick)
     paths.push(dist,birth+s*(twig?.19:.06),fresh?(twig?.27:0)+s*(twig?.59:.84):-1,phase+acc*1.6)
     if(j){
      const k=(i+1)%sides
      indices.push(prev+i,index+i,index+k,prev+i,index+k,prev+k)
     }
    }
    prev=index
   }
  }
  // Une souche immergée est reliée au nœud le plus proche. Pas de trajet
  // lumineux posé à la surface du village ou de ses chemins.
  const link=[]
  for(let i=0;i<=10;i++){
   const s=i/10,t=sin(PI*s)
   link.push({x:nearest.x*(1-s)+base.x*s+.27*t*cos(5*s+seed),
    z:nearest.z*(1-s)+base.z*s+.34*t*sin(5*s+seed),
    y:nearest.y*(1-s)+base.y*s-.13*t})
  }
  tube(link,.186,seed,-.2)
  anchors.push(base)
  const heading=Math.atan2(base.z-nearest.z,base.x-nearest.x)
  // Quelques départs espacés. Les autres terres restent liées sous le sol.
  const n=first?3:tile.f===4||hash(18)<.34?0:1
  for(let j=0;j<n;j++){
   const h=i=>hash(i+33*j+90)
   const phase=TAU*h(1),dir=first?seed+TAU*j/n+.62*h(3):heading+(j%2?-1:1)*(.13+.83*h(3)+j*.34)
   const sign=h(4)>.5?-1:1
   const length=3.64+2.03*h(2),radius=(.113+.09*h(5))*(kind===1?.76:kind===2?.87:1)
   const pts=[],count=16
   const bend=sign*(.39+.95*h(6))
   const rootDepth=.27+.12*h(7)
   let x=base.x,z=base.z
   for(let k=0;k<=count;k++){
    const s=k/count,d=s*length
    const angle=dir+bend*s+.39*sin(6.7*s+phase)+.21*cos(14*s+phase)
    if(k){x+=cos(angle)*length/count;z+=sin(angle)*length/count}
    const y=base.y+(max(-rootDepth+.098*sin(d*3.1+phase),-.43)-base.y)*min(1,d/1.76)-1.75*s**4
    pts.push({x,y,z})
   }
   tube(pts,radius,phase,-.12)
   // Radicelles opposées et tresses du saule. Leur diamètre s'ouvre
   // progressivement, sans régénérer les axes aux changements de saison.
   for(let b=0;b<(kind===1?2:1);b++){
    const k=6+b*4+Math.floor(h(20+b)*3),p=pts[k],next=pts[k+1]
    const direction=Math.atan2(next.z-p.z,next.x-p.x),side=b%2?sign:-sign
    const roots=[p],distance=(1.34+1.24*h(25+b))/10
    let x=p.x,z=p.z
    for(let i=1;i<=10;i++){
     const t=i*.1,a=direction+side*(.66+.6*sin(4*t)+.36*cos(8*t+phase))
     x+=cos(a)*distance;z+=sin(a)*distance
     roots.push({x,y:p.y-.14*sin(t*7+phase)*t-1.11*t**3,z})
    }
    tube(roots,radius*(b?.36:.52),phase+b,.04+.18*b,true)
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('rim',new T.Float32BufferAttribute(rims,3))
 geometry.setAttribute('trace',new T.Float32BufferAttribute(paths,4))
 geometry.setIndex(indices)
 geometry.computeBoundingSphere()
 geometry.boundingSphere.radius+=1
 return {geometry,reach}
}

// Une seule passe sur la surface exacte du bois. Sous la mer opaque,
// reprojeter le rayon réfracté au point de sortie de l'eau. Le test de
// profondeur masque les portions sous la terre, les pontons et les barques.
const vertexShader=/*glsl*/`
 attribute vec3 rim;
 attribute vec4 trace;
 uniform vec4 pulse;
 uniform float now;
 varying vec3 vSurface,vGrain;
 varying vec4 vRoots;
 void main(){
  float growth=pulse.x;
  float opened=smoothstep(trace.y-.015,trace.y+.22,growth);
  float newRoot=trace.z<0.?1.:smoothstep(trace.z*.84,trace.z*.84+.72,pulse.y);
  float size=(.36+.56*smoothstep(.22,.62,growth)+.27*growth)*opened*newRoot;
  vec3 p=position+rim.xyz*size;
  p.y=min(p.y,-.115);
  vec3 world=(modelMatrix*vec4(p,1.)).xyz;
  float depth=max(0.,-.035-world.y);
  vec3 eye=normalize(cameraPosition-world);
  vec2 refracted=eye.xz*.75;
  float slope=inversesqrt(max(.1,1.-dot(refracted,refracted)));
  vec2 drift=.038*vec2(sin(now*1.49+p.z*6.+p.x),cos(now*1.16+p.x*4.+p.z*3.));
  world.xz+=depth*(slope*refracted+drift);
  world.y=max(world.y,-.032);
  vSurface=world;
  vRoots=vec4(depth,trace.x/pulse.w,trace.z,trace.w);
  vGrain=normalize(rim.xyz);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`
const fragmentShader=/*glsl*/`
 uniform vec4 pulse;
 uniform vec3 bark,lightBark,moss;
 uniform float dark,now,nearShore;
 uniform sampler2D detail;
 varying vec3 vSurface,vGrain;
 varying vec4 vRoots;
 void main(){
  vec3 normal=normalize(vGrain);
  float depth=vRoots.x;
  vec2 uv=vSurface.xz;
  vec3 grit=texture2D(detail,uv*.42).rgb;
  vec3 current=texture2D(detail,uv*.21+vec2(.014*now,.007*now)).rgb;
  vec3 eye=normalize(cameraPosition-vSurface);
  float light=dot(normal,normalize(vec3(-.44,1.,.51)));
  float bands=.5+.5*cos(vRoots.w*6.+normal.y*7.+grit.r*5.);
  float grain=grit.b*.17+grit.g*.28+.14*bands;
  vec3 wood=mix(bark,lightBark,clamp(.24+.44*light+grain-.15,0.,1.));
  wood=mix(wood,moss,smoothstep(.48,.78,grit.r+.11*normal.y)*.71);
  float caustic=1.-smoothstep(.0,.064,abs(.42*current.g+.58*grit.g-.5));
  float water=smoothstep(.0,.33,depth);
  wood=mix(wood,vec3(.05,.37,.44),water*.67);
  wood+=vec3(.067,.12,.105)*water*(caustic+current.r-.7);
  wood*=mix(vec3(1.),vec3(.16,.33,.41),dark);
  wood*=.66+.39*clamp(light,0.,1.);
  float cover=nearShore*.235*(1.-smoothstep(.24,1.03,depth+.14*(current.r-.5)));
  cover*=mix(1.,.62+.38*smoothstep(.02,.58,eye.y),water);
  // À l’envol, la sève rejoint les baies proches avant la pointe des caps.
  float front=(pulse.z-4.69)*.63;
  float arrive=front-vRoots.y;
  float flow=smoothstep(-.19,.075,arrive)*(1.-smoothstep(.085,.51,arrive));
  float reveal=smoothstep(-.28,.04,arrive)*(1.-smoothstep(.29,.74,arrive));
  float under=1.-smoothstep(.32,1.39,depth+.19*(current.r-.5));
  float lift=smoothstep(4.45,5.13,pulse.z)*(1.-smoothstep(6.11,6.65,pulse.z));
  float shine=flow*lift;
  cover=max(cover,under*lift*(.29*reveal+.37*flow));
  wood=mix(wood,vec3(.99,.88,.53),shine*(.56+.21*bands));
  gl_FragColor=vec4(wood,cover);
 }`
export function seaRoots({playable,tiles,origin,id,kind,last,night,detail}){
 // Un seul maillage pour le plan des hirondelles et les gros plans.
 // Le menu conserve le rivage intact, y compris au dernier plan du chargement.
 let geometry,reach=1
 const nearShore={value:0}
 const [bark,lightBark,moss]=palettes[kind].map(n=>({value:new T.Color(n).convertLinearToSRGB()}))
 const pulse=new T.Vector4(1,5,-10,reach)
 const mat=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:true,depthWrite:false,
  uniforms:{nearShore,pulse:{value:pulse},now:{value:0},dark:night,detail:detail||{value:null},bark,lightBark,moss}})
 const mesh=new T.Mesh(new T.BufferGeometry(),mat)
 mesh.visible=false
 mesh.name='Racines sous-marines'
 mesh.renderOrder=-2
 return {mesh,pulse,
  frame(width){
   if(!playable)return
   const u=pulse.z<0?min(1,max(0,(7.1-width)/3.2)):0
   nearShore.value=u*u*(3-2*u)
   mesh.visible=u>0||pulse.z>4.45&&pulse.z<6.65
   if(mesh.visible&&!geometry){
    ;({geometry,reach}=rootWood(tiles,origin,id,kind,last))
    mesh.geometry=geometry
    pulse.w=reach
   }
  },
  move(t,growth,dt,age){
   mat.uniforms.now.value=t
   pulse.set(growth,last?dt:5,age,reach)
  },
  dispose(){mesh.geometry.dispose();mat.dispose()}
 }
}
