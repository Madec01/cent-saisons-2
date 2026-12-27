import * as T from '../../vendor/three.module.min.js'

const {sin,cos,hypot,PI,min,max}=Math
const TAU=2*PI
const palettes=[
 // Ombre de l'écorce, crête sèche, mousse.
 [0x513827,0xb58855,0x829154],
 [0x48515a,0xdacdb1,0x89b4a1],
 [0x562b35,0xd17553,0xab704a],
 [0x5c3524,0xc28350,0x718859]
]

// Une seule horloge du pied de l’arbre à la dernière pointe immergée.
// Laisser la caméra prendre de la hauteur avant de gagner les caps.
const travel=2.25,release=.99
export const sapStart=3.36,sapEnd=sapStart+.76+travel+release
export const sapVisible=age=>age>sapStart-.19&&age<sapEnd
export const sapGLSL=/*glsl*/`
 uniform vec4 sapWave;
 float sapLight(vec2 point){
  float d=distance(point,sapWave.xy);
  float arrival=${sapStart}+.76*smoothstep(0.,2.55,d)+${travel}*pow(min(1.,d/sapWave.w),.85);
  float t=sapWave.z-arrival;
  return smoothstep(-.19,.12,t)*(1.-smoothstep(.17,${release},t));
 }`

// Seule la lumière traverse le sol. La carte reprend l’axe réel des racines
// en trois épaisseurs, pour obtenir une pénombre douce sans flou par image.
function lightMap(paths,uv){
 const canvas=document.createElement('canvas'),size=768
 canvas.width=canvas.height=size
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='black';ctx.fillRect(0,0,size,size)
 ctx.setTransform(size*uv.x,0,0,size*uv.x,size*uv.y,size*uv.z)
 ctx.lineJoin=ctx.lineCap='round'
 for(const [width,tone] of [[5,'#272727'],[2.5,'#757575'],[1,'#ffffff']]){
  ctx.strokeStyle=tone
  for(const {points,radius} of paths){
   // Les pointes plongent dans l'eau. Le reflet y devient plus fin.
   for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j]
    const depth=max(0,-(b.y||0)-.58)
    ctx.lineWidth=width*radius*max(.025,1-depth*.86)
    ctx.beginPath()
    ctx.moveTo(a.x,a.z)
    ctx.lineTo(b.x,b.z)
    ctx.stroke()
   }
  }
 }
 const tex=new T.CanvasTexture(canvas)
 tex.flipY=false
 return tex
}

// Les axes suivent l'ordre de restauration. Le rattachement d'une nouvelle
// terre laisse intacts le trajet et les bifurcations des précédentes.
export function rootWood(tiles,origin,id,kind,last,ocean=false,sites=[]){
 const positions=[],rims=[],paths=[],indices=[]
 const anchors=[],veins=[]
 const sides=5
 let reach=1
 const rootAt=(x,z)=>hypot(x-origin.x,z-origin.z)
 for(const tile of tiles){
  const first=!!tile.grove
  if(ocean){
   // Les anciennes racines restent orientées vers le large, même si
   // le joueur tourne la caméra. Elles partent de la dernière terre
   // dans chaque direction pour toujours émerger sous le trait de côte.
   if(!first)continue
  }
  const hash=n=>{const a=sin(72.187*id+13.473*tile.x+7.932*tile.z+9.228*n)*17382;return a-Math.floor(a)}
  const base={x:tile.x+.61*(hash(1)-.5),z:tile.z+.66*(hash(2)-.5),y:-.45-.18*hash(3)}
  const nearest=anchors.reduce((a,b)=>hypot(b.x-base.x,b.z-base.z)<hypot(a.x-base.x,a.z-base.z)?b:a,origin)
  const seed=TAU*hash(6)
  const fresh=last===tile
  let capX,capZ
  function tube(points,width,phase,birth,twig=false){
   if(!ocean)veins.push({points,radius:width})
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
     paths.push(dist,birth+s*(twig?.19:.06),ocean?-2-hypot(p.x-capX,p.z-capZ):fresh?(twig?.27:0)+s*(twig?.59:.84):-1,phase+acc*1.6)
     if(j){
      const k=(i+1)%sides
      indices.push(prev+i,index+i,index+k,prev+i,index+k,prev+k)
     }
    }
    prev=index
   }
  }
  if(ocean){
   for(let j=0;j<7;j++){
    const angle=j*TAU/7+seed,dx=cos(angle),dz=sin(angle)
    const advance=a=>dx*a.x+dz*a.z
    const cap=tiles.reduce((a,b)=>advance(a)>advance(b)?a:b)
    const phase=hash(j+44)*TAU
    capX=cap.x;capZ=cap.z
    let x=cap.x,z=cap.z
    const path=[]
    for(let i=0;i<=70;i++){
     const a=angle+.41*sin(phase+i*.29)+.23*cos(i*.43)+.13*sin(i*1.17)
     x+=.47*cos(a);z+=.47*sin(a)
     path.push({x,y:-.39-.095*sin(i*.36+phase)-.18*cos(i*.21)+.055*sin(i),z})
    }
    tube(path,.145+hash(87+j)*.078,phase,-.42)
    for(let h=0;h<6;h++){
     const k=3+Math.floor(hash(h+20*j)*33),p=path[k],branch=[p]
     let x=p.x,z=p.z
     const turn=(h%2?-1:1)*(.49+.55*hash(18+h))
     for(let i=1;i<=21;i++){
      const a=angle+turn+.47*sin(i*.43+phase)+.23*cos(i*.74+turn)
      x+=.38*cos(a);z+=.38*sin(a)
      branch.push({x,y:p.y-.14*sin(i*.36)-.75*(i/21)**3,z})
     }
     tube(branch,.085+hash(k)*.05,phase+h,-.46)
    }
   }
   continue
  }
  // La souche immergée rejoint le nœud le plus proche.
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
 // Les racines de bois du rivage ont leur propre maillage. Raccorder
 // leur pied à la même carte sans doubler leur géométrie.
 for(const site of sites){
  const dist=p=>hypot(site.x-p.x,site.z-p.z)
  const start=anchors.reduce((a,b)=>dist(a)<dist(b)?a:b,origin)
  const middle={x:(start.x+site.x)*.5-site.dz*.19,z:(start.z+site.z)*.5+site.dx*.19}
  veins.push({points:[start,middle,site],radius:.145})
  reach=max(reach,rootAt(site.x,site.z)+1.55)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('rim',new T.Float32BufferAttribute(rims,3))
 geometry.setAttribute('trace',new T.Float32BufferAttribute(paths,4))
 geometry.setIndex(indices)
 geometry.computeBoundingSphere()
 geometry.boundingSphere.radius+=1
 return {geometry,reach,veins}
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
  vRoots=vec4(depth,trace.x,trace.z,trace.w);
  vGrain=normalize(rim.xyz);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`
const fragmentShader=sapGLSL+/*glsl*/`
 uniform vec4 pulse;
 uniform vec3 bark,lightBark,moss;
 uniform float dark,now,nearShore,deepLight;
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
  float shine=sapLight(uv);
  float under=1.-smoothstep(.32,1.39,depth+.19*(current.r-.5));
  cover=max(cover,under*shine*.76);
  wood=mix(wood,vec3(1.,.84,.46),shine*(.68+.21*bands));
  if(deepLight>0.){
   float pearl=.36+.14*bands+.15*caustic;
   float offshore=max(0.,-2.-vRoots.z);
   float veil=(1.-.91*smoothstep(2.,21.,offshore))*(.63+.37*current.r);
   vec3 tint=mix(vec3(.09,.48,.56),vec3(.96,.81,.41),pearl);
   wood=mix(wood,tint,deepLight);
   cover=max(cover,deepLight*veil*(.33+.36*pearl)*under);
  }
  gl_FragColor=vec4(wood,cover);
 }`
export function seaRoots({playable,tiles,origin,id,kind,last,night,detail,sites=[],mapUV}){
 // Un seul maillage pour le plan des hirondelles et les gros plans.
 // Le menu conserve le rivage intact, y compris au dernier plan du chargement.
 let geometry,veins,texture,reach=1
 const sapWave={value:new T.Vector4(origin.x,origin.z,-10,1)}
 const nearShore={value:0},deepLight={value:0}
 const [bark,lightBark,moss]=palettes[kind].map(n=>({value:new T.Color(n).convertLinearToSRGB()}))
 const pulse=new T.Vector4(1,5,-10,reach)
 const mat=new T.ShaderMaterial({vertexShader,fragmentShader,transparent:true,depthWrite:false,
  uniforms:{sapWave,nearShore,deepLight,pulse:{value:pulse},now:{value:0},dark:night,detail:detail||{value:null},bark,lightBark,moss}})
 const mesh=new T.Mesh(new T.BufferGeometry(),mat)
 mesh.visible=false
 mesh.name='Racines sous-marines'
 mesh.renderOrder=-2
 let network
 return {mesh,pulse,sapWave,get texture(){return texture},
  frame(width,flash=0){
   if(!playable)return
   deepLight.value=flash
   if(flash>0&&!network){
    network=new T.Mesh(rootWood(tiles,origin,id,kind,null,true).geometry,mat)
    network.name='Racines du large'
    network.renderOrder=-2
    mesh.add(network)
   }
   if(network)network.visible=flash>0
   const u=pulse.z<0?min(1,max(0,(7.1-width)/3.2)):0
   nearShore.value=u*u*(3-2*u)
   const awakening=sapVisible(pulse.z)
   mesh.visible=flash>0||u>0||awakening
   if(mesh.visible&&!geometry){
    ;({geometry,reach,veins}=rootWood(tiles,origin,id,kind,last,false,sites))
    mesh.geometry=geometry
    pulse.w=reach
    sapWave.value.w=reach
   }
   if(awakening&&mapUV&&!texture){
    texture=lightMap(veins,mapUV)
    veins=null
   }
  },
  move(t,growth,dt,age){
   mat.uniforms.now.value=t
   pulse.set(growth,last?dt:5,age,reach)
   sapWave.value.z=age
  },
  dispose(){texture?.dispose();network?.geometry.dispose();mesh.geometry.dispose();mat.dispose()}
 }
}
