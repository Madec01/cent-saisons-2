// Le voilier du jeu traverse le village et rejoint les vestiges du Grand Arbre.
import * as T from '../../vendor/three.module.min.js'
import {tempest} from './breakwater.js'
import {packed,count,buds} from './ancient-oak.js'
import {ease} from './remembrance.js'
const {sin,cos,PI,max,min}=Math
const TAU=2*PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const Y=V(0,1,0)
const vertexShader='varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}'
const weather=`
varying vec3 p;
uniform float time,rain,flash,dawn;
uniform vec3 boat;
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
}
vec3 skyColor(vec3 d){
 vec3 edge=mix(vec3(.33,.51,.63),vec3(.16,.27,.39),rain);
 vec3 h=mix(edge,vec3(1.,.79,.57),dawn);
 return mix(h,mix(vec3(.037,.086,.2),vec3(.31,.56,.73),dawn),smoothstep(.0,.48,d.y))+flash*vec3(.42,.52,.62);
}
`
const sky=weather+`
void main(){
 vec3 d=normalize(p-cameraPosition);
 vec2 uv=d.xz/(max(d.y,0.)+.092);
 vec3 c=skyColor(d);
 vec2 u=d.xy*130.;
 float star=hash(floor(u)),r=length(fract(u)-.5);
 float stars=(1.-smoothstep(.0,.18,r))*step(.96,star)*(.72+.27*cos(2.*time+star*780.));
 float m=length(d-normalize(vec3(-.058,.173,1.)));
 float disc=1.-smoothstep(.033,.035,m);
 c+=vec3(.94,.89,.73)*(disc+.21*exp(-m*10.)+stars*smoothstep(.04,.26,d.y))*(1.-dawn)*(1.-rain);
 vec2 q=uv*.61+time*.025;
 float f=noise(q)*.6+noise(q*2.7)*.3+noise(q*5.2)*.1;
 float clouds=smoothstep(.4-.19*rain,.88-.27*rain,f);
 c=mix(c,mix(vec3(.42,.51,.63),vec3(.97,.89,.73),dawn)*(.69+f*.42-.36*rain)+flash*.58,clouds*smoothstep(.004,.09,d.y));
 gl_FragColor=vec4(c,1.);
}`
const water=weather+`
uniform float tide,pulse;
void main(){
 vec2 q=p.xz;
 float dist=length(p-cameraPosition);
 vec2 uv=q*vec2(1.7,6.);
 float n=noise(uv+vec2(-.26,.84)*time);
 float a=noise((uv*2.2+vec2(1.5,-1.1)*time)+n);
 float f=.62*n+.38*a;
 vec3 c=mix(vec3(.039,.18,.28),vec3(.078,.43,.49),dawn)+vec3(.11,.18,.21)*(f-.52)*(1.+rain);
 vec3 d=normalize(p-cameraPosition);
 float glitter=abs(d.x+.058+(f-.5)*.51);
 float rim=smoothstep(.68,.9,f);
 float stripe=exp(-19.*glitter)*smoothstep(.0,.68,d.z);
 c+=vec3(.42,.55,.63)*stripe*(.08+.68*smoothstep(.43,.95,a))*(1.-rain);
 c+=rim*vec3(.08,.14,.17);
 // Reflets des fanaux et ombres des trois rangées de coques.
 float side=abs(q.x);q.y+=34.;
 vec2 h=vec2(min(side,abs(side-3.85)),q.y);
 float bay=length(h/vec2(1.8,2.4));
 float front=length(vec2(side-3.85,q.y-3.45)/vec2(1.66,2.2));
 float back=length(vec2(mod(q.x+1.9,3.8)-1.9,q.y+4.)/vec2(1.75,2.45));
 float hull=min(min(bay,front),mix(back,4.,smoothstep(8.,11.,side)));
 c*=.47+.53*smoothstep(.7,1.37,hull);
 float x=min(abs(side-1.08),min(abs(side-2.77),abs(side-4.93)));
 float lamps=exp(-6.*abs(x+.64*(f-.5)))*exp(-.77*abs(q.y-2.24));
 lamps+=exp(-6.*abs(side-3.3+.81*(f-.5)))*exp(-.71*abs(q.y-6.));
 c+=vec3(1.,.52,.083)*lamps*(.12+1.22*smoothstep(.42,.72,a))*(1.-.84*dawn);
 q.y-=34.;
 float isle=length(q*vec2(.88,1.))+n*.22;
 float surf=1.-smoothstep(2.48,4.9,isle);
 c=mix(c,vec3(.11,.49,.5)*(.58+dawn*.45),surf*.68);
 c+=vec3(.34,.55,.57)*surf*rim*.53;
 float off=length(q+vec2(.31*n,.3*a))+.21*(f-.5);
 float bed=1.-smoothstep(3.,4.6,off);
 c*=1.-.52*bed;
 // Une onde ambrée relaie les racines qui ont plongé dans l’eau.
 float wave=exp(-6.*abs(off-2.85-4.8*tide))*(1.-smoothstep(.45,1.,tide));
 c+=vec3(.95,.49,.135)*pulse*(.25+.75*a)*(wave+.75*exp(-2.51*abs(off-3.19)));
 c+=vec3(.76,.42,.15)*exp(-abs(q.x+(f-.5)*1.6)*2.1)*surf*smoothstep(.57,.88,a)*dawn*.57;
 // Eclats du sillage, repérés par rapport à la poupe.
 vec2 rel=q-boat.xy;
 float wake=1.-smoothstep(.05,.46,abs(abs(rel.x+.38*(n-.5))-.31+.25*rel.y));
 c+=vec3(.32,.54,.57)*wake*smoothstep(-7.,-1.,rel.y)*(1.-smoothstep(-.6,.6,rel.y))*boat.z*(.12+.6*f);
 c*=1.-.51*exp(-3.2*dot(rel,rel))*boat.z;
 float glare=exp(-4.2*abs(q.x+.86+1.4*(f-.5)));
 c+=vec3(.69,.85,1.)*flash*(.23+1.43*glare*a);
 gl_FragColor=vec4(mix(c,skyColor(vec3(0.)),smoothstep(13.,47.,dist)),1.);
}`

// Une seule géométrie par groupe articulé et une palette par sommet.
function builder(){
 const points=[],colors=[],tints=new Map()
 function tri(c,a,b,d){
  if(!tints.has(c))tints.set(c,new T.Color(c))
  const t=tints.get(c)
  for(const v of [a,b,d]){
   points.push(v.x,v.y,v.z)
   colors.push(t.r,t.g,t.b)
  }
 }
 function quad(c,a,b,d,e){tri(c,a,b,d);tri(c,a,d,e)}
 function hull(c,x,y,z,w,h,l,top=1,bow=1){
  const ring=(Y,W,L)=>[V(x-W*bow,Y,z+L),V(x+W*bow,Y,z+L),V(x+W,Y,z-L),V(x-W,Y,z-L)]
  const low=ring(y-h/2,w/2,l/2),high=ring(y+h/2,w*top/2,l*top/2)
  quad(c,...high);quad(c,...[...low].reverse())
  for(let i=0;i<4;i++){const j=(i+1)%4;quad(c,low[i],low[j],high[j],high[i])}
 }
 function rod(c,a,b,r,end=r,n=6){
  const dir=b.clone().sub(a).normalize()
  const u=V().crossVectors(dir,Math.abs(dir.y)>.94?V(0,0,1):Y).normalize(),v=V().crossVectors(dir,u)
  let p=a.clone().addScaledVector(u,r),q=b.clone().addScaledVector(u,end)
  for(let i=1;i<=n;i++){
   const k=i*TAU/n
   const x=a.clone().addScaledVector(u,r*cos(k)).addScaledVector(v,r*sin(k))
   const y=b.clone().addScaledVector(u,end*cos(k)).addScaledVector(v,end*sin(k))
   quad(c,p,x,y,q);tri(c,b,q,y);p=x;q=y
  }
 }
 function face(c,x,y,z,rx,ry,rz,g){
  const p=g.attributes.position
  const v=i=>V(x+rx*p.getX(i),y+ry*p.getY(i),z+rz*p.getZ(i))
  for(let i=0;i<p.count;i+=3)tri(c,v(i),v(i+1),v(i+2))
 }
 function mesh(material){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  return new T.Mesh(g,material)
 }
 return {hull,rod,tri,quad,face,mesh}
}
const boards=[0xb88153,0xc58b5e,0xaa7244,0xb37748,0xb9814a]
const wood=0x613720,rail=0x8c512e
function raft(h){
 h.hull(0x1e4c54,0,.03,0,2.02,.52,2.77,1.27,.85)
 h.hull(wood,0,.285,0,2.61,.12,3.49)
 for(let i=0;i<21;i++)h.hull(boards[(i*3)%5],0,.375,(i-10)*.166,2.66,.067,.16)
 for(const x of [-1.17,1.17])for(const z of [-1.53,1.53]){
  h.rod(rail,V(x,.13,z),V(x,.65,z),.071)
  h.rod(0xe4c98a,V(x,.56,z),V(x,.62,z),.079)
 }
}
function home(h,l,number){
 const tiles=[0xa24830,0x3d7985,0xa65a34,0x58587a,0x63814d]
 const wall=[0xddad77,0xecc89d,0xbc8065][number%3],roof=tiles[number%5]
 h.hull(wall,0,.95,-.22,1.9,1.09,1.67)
 for(const x of [-.9,.9])for(const z of [.62,-1.04])h.hull(wood,x,.95,z,.11,1.1,.11)
 for(const z of [.62,-1.065])h.tri(wall,V(-.95,1.48,z),V(.95,1.48,z),V(0,2.14,z))
 for(const s of [-1,1]){
  const a=V(0,2.17,.82),b=V(1.13*s,1.34,.82),c=V(1.13*s,1.34,-1.29),d=V(0,2.17,-1.29)
  h.quad(roof,a,b,c,d)
  h.rod(wood,a,b,.052);h.rod(wood,b,c,.059)
  for(let j=1;j<=6;j++)h.rod(roof,a.clone().lerp(b,j/7),d.clone().lerp(c,j/7),.024)
  for(const z of [-.54,.18]){
   h.hull(wood,.96*s,.98,z,.08,.51,.38)
   l.hull(0xffcc75,1.01*s,.99,z,.02,.37,.27)
  }
  h.hull(wood,.56*s,.92,.634,.39,.49,.07)
  l.hull(0xffd88c,.56*s,.92,.676,.29,.39,.015)
  h.hull(rail,.56*s,.92,.69,.028,.42,.02)
  h.hull(rail,.56*s,.94,.69,.33,.027,.02)
  h.hull(wood,.56*s,.66,.72,.44,.067,.19)
 }
 h.rod(rail,V(0,2.17,.88),V(0,2.17,-1.3),.06)
 h.hull(wood,0,.82,.64,.48,.84,.12)
 h.hull(0x34615a,0,.81,.71,.37,.78,.045)
 h.hull(0x633225,-.49,1.98,-.75,.28,.84,.32)
 h.hull(wood,-.49,2.39,-.75,.36,.13,.4)
 h.rod(wood,V(1.13,.37,1.16),V(1.13,2.56,1.16),.03)
 const a=V(1.13,2.51,1.16),b=V(-1.13,1.14,1.16)
 h.rod(wood,a,b,.01)
 for(let i=0;i<8;i++){
  const p=a.clone().lerp(b,.025+i*.117)
  h.tri([0xd96245,0xf5c976,0x6ab5b4][i%3],p,p.clone().add(V(-.2,-.12,0)),p.clone().add(V(-.02,-.26,0)))
 }
 for(let j=0;j<2;j++){
  const x=j?.85:-.7
  h.rod(rail,V(x,.4,1.3),V(x,.84,1.3),.186)
  for(let i=0;i<2;i++)h.rod(0x3d4338,V(x,.45+i*.27,1.3),V(x,.49+i*.27,1.3),.19)
 }
}
function villager(ico,i,solid){
 const body=new T.Group(),h=builder()
 const hat=[0xdd7155,0x243b59,0x5e4936,0xc3a459][i%4],skin=i%3?0xe5a170:0x9a583a
 const jacket=[0xe0873d,0x349190,0xa95136,0x9687aa,0xe29d93][i%5]
 h.rod(jacket,V(0,.086,0),V(0,.24,0),.071,.054)
 h.face(skin,0,.298,0,.071,.077,.064,ico)
 h.face(hat,0,.345,-.006,.083,.061,.079,ico)
 h.rod(hat,V(0,.337,0),V(0,.35,0),.097,.094)
 for(const x of [-.025,.025])h.face(wood,x,.295,.052,.009,.009,.009,ico)
 body.add(h.mesh(solid))
 const limbs=[]
 for(const s of [-1,1]){
  const arm=builder(),leg=builder()
  arm.rod(jacket,V(),V(.024*s,-.1,0),.025,.018)
  arm.face(skin,.024*s,-.105,0,.021,.022,.021,ico)
  leg.rod(0x303646,V(),V(0,-.093,0),.026,.018)
  leg.hull(wood,0,-.102,.008,.044,.026,.067)
  const a=arm.mesh(solid),l=leg.mesh(solid)
  a.position.set(.056*s,.215,0);l.position.set(.03*s,.117,0)
  body.add(a,l);limbs.push({a,l,s})
 }
 return {body,limbs}
}
function lights(source,mode){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(source,3))
 return new T.Points(g,new T.ShaderMaterial({
  uniforms:{time:{value:0},energy:{value:1},size:{value:1},mist:{value:mode===2},mobile:{value:mode!==0}},
  vertexShader:`uniform float size,time;uniform bool mobile,mist;varying float light;
   void main(){
    vec3 p=position;
    float phase=2.1*time+p.x*17.+p.y*9.+p.z*4.;
    light=.86+.14*cos(phase);
    if(mist){
     float rise=fract(.37*time+position.y);
     p.y=2.4+rise*1.6;p.x+=rise*(.42+.2*sin(phase*.21));p.z+=rise*.31;
     light=.21*(1.-rise);
    }else if(mobile){
     p.x+=.18*sin(phase*.41);p.y+=.14*cos(phase*.46);
     light*=.5+.5*sin(phase);
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(size/max(.05,-eye.z),2.,96.);
   }`,
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  fragmentShader:`uniform float energy;uniform bool mist;varying float light;
   void main(){
    float d=length(gl_PointCoord-.5)*2.;
    float halo=pow(max(0.,1.-d),3.);
    vec3 hue=mix(vec3(1.,.51,.1),vec3(1.,.97,.65),1.-smoothstep(.0,.16,d));
    gl_FragColor=vec4(mist?vec3(.69,.77,.84):hue,(mist?halo:halo*.8+1.-smoothstep(.03,.16,d))*light*energy);
   }`
 }))
}
function shower(rnd){
 const p=[]
 for(let i=0;i<790;i++){
  const x=(rnd()-.5)*19,y=rnd()*8,z=(rnd()-.5)*22-11
  p.push(x,y,z,x+.034,y,z)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 return new T.LineSegments(g,new T.ShaderMaterial({
  uniforms:{time:{value:0},rain:{value:0}},
  vertexShader:`uniform float time;void main(){
   vec3 p=position;
   float h=mod(p.y-time*6.4,8.);
   p.x+=(h-p.y)*.188;
   p.y=h+.18*float(gl_VertexID%2);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,
  transparent:true,depthWrite:false,
  fragmentShader:'uniform float rain;void main(){gl_FragColor=vec4(.7,.82,.92,rain*.19);}'
 }))
}

// Le sillage relie le village, à trente-quatre unités au sud, au dernier
// rocher. La seule ellipse a lieu dans la cabine, sous le papier opaque.
export function villageFrame(t,aspect,reduced,soft=false){
 const e=(a,b)=>ease(t,a,b),storm=tempest(t,reduced,soft)
 const rain=e(16.7,21.5)*(1-e(24.4,28.6)),dawn=e(24,36)
 const go=1-e(21,27),near=e(12,26),approach=e(22,31),gift=e(30.6,37.5)
 const z=-39+1.43*min(t,20)+4.82*(1-(1-min(1,max(0,t-20)/7))**2)
 const boat=V(-.63-.77*near,.046,z)
 const wide=aspect>1?1.16:1
 const eye=V(2.1-3.5*e(1,13)+3.6*near,3.8-2.37*e(1,13)+.58*near,z-5.8+2.25*e(1,13))
 const focus=V(boat.x*.7,.9-.25*e(1,13),z+1.2)
 focus.lerp(V(0,2.1,0),near)
 eye.lerp(V(1.14,2.42,-8.86*wide),approach)
 eye.lerp(V(.08,1.66,-5.22*wide),gift)
 focus.lerp(V(0,1.76,-1.28),gift)
 // Le mât se détache devant la souche, puis la caméra monte vers le cœur.
 const reveal=e(12,23),close=e(24,30.9)
 const breadth=min(1,max(0,(1-aspect)*1.65))
 eye.z-=reveal*(1-gift)*(3.7+6.6*breadth)*(1-.97*close)
 eye.y+=reveal*(1-gift)*(.37+.62*close)
 eye.x-=reveal*(1-gift)*(1.73-.78*close)
 focus.y+=reveal*(1-gift)*(1.06-1.09*close)
 if(!reduced){
  eye.y+=.055*sin(t*1.6)*go+storm.shake*.2
  eye.x+=.028*sin(t*2.7)*go
 }else{
  eye.set(1.05,3.6,-12.5-6*breadth)
  focus.set(0,2.88,-1)
  boat.z=-6.1
 }
 if(t>48){
  const high=e(53,61)
  boat.set(-.21,.047,8+1.2*(t-50))
  focus.copy(boat);focus.y=.55*(1-high)
  const angle=reduced?2.75:2.13+1.03*e(50.5,58)
  const pitch=reduced?.42:.185+1.19*high
  eye.copy(focus).addScaledVector(V(sin(angle)*cos(pitch),sin(pitch),cos(angle)*cos(pitch)),reduced?5.3:3.72+16*high)
 }
 return {eye,focus,boat,go:t>48?1:go,dawn,rain,...storm,energy:e(30.42,30.88)*(1-e(31.67,34.8)),roots:e(30.61,33.91),fov:min(65,46/min(1,aspect*2.05))}
}

// Maillage indexé des contreforts, cicatrices et ramures. Les attributs
// suivent le fil du bois pour que la lumière ne coupe jamais la silhouette.
function ancientOak(){
 const raw=atob(packed),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 const src=new DataView(bytes.buffer),g=new T.BufferGeometry()
 const positions=new Float32Array(count*3),fibres=new Float32Array(count*4)
 for(let i=0;i<count;i++){
  const p=i*12
  for(let j=0;j<3;j++)positions[3*i+j]=src.getInt16(p+2*j,true)/2000
  fibres[4*i]=src.getUint16(p+6,true)/2048
  fibres[4*i+1]=src.getUint16(p+8,true)/2048
  fibres[4*i+2]=bytes[p+10]/255
  fibres[4*i+3]=bytes[p+11]
 }
 // Fermer la couture UV des anneaux en partageant les normales des deux bords.
 const indices=new Uint16Array(bytes.buffer,count*12)
 g.setAttribute('position',new T.BufferAttribute(positions,3))
 g.setIndex(new T.BufferAttribute(indices,1))
 g.computeVertexNormals()
 const extra=new Map()
 for(let i=0;i<indices.length;i+=3){
  const a=fibres[4*indices[i]],b=fibres[4*indices[i+1]],c=fibres[4*indices[i+2]]
  const low=min(a,b,c),high=max(a,b,c)
  if(high-low<.75)continue
  for(let j=i;j<i+3;j++){
   const k=indices[j]
   if(fibres[k*4]!==0)continue
   if(!extra.has(k))extra.set(k,{index:count+extra.size,u:Math.round(high+.49)})
   indices[j]=extra.get(k).index
  }
 }
 for(const [name,source,n] of [['position',positions,3],['normal',g.attributes.normal.array,3],['fibre',fibres,4]]){
  const dest=new Float32Array((count+extra.size)*n)
  dest.set(source)
  for(const [i,{index,u}] of extra){
   dest.set(source.subarray(i*n,i*n+n),index*n)
   if(name==='fibre')dest[index*n]=u
  }
  g.setAttribute(name,new T.BufferAttribute(dest,n))
 }
 return g
}
function lastShore(scene,solid,ico,rnd){
 const rock=builder()
 rock.face(0x796553,0,-.07,0,2.84,.56,2.67,ico)
 for(let i=0;i<135;i++){
  const a=i*2.399,r=1.53+1.89*rnd(),x=r*sin(a),z=r*.84*cos(a)
  const size=.13+.63*rnd(),y=.33-.19*(r-1.42)
  rock.face([0x715847,0x64565b,0x605457,0x867969,0x564f51][i%5],x,y-.23,z,size,size*.46,size*.9,ico)
 }
 const cliff=rock.mesh(solid.clone())
 scene.add(cliff)
 const wood=new T.MeshStandardMaterial({roughness:.96,side:T.DoubleSide})
 const pulse={value:0},advance={value:0},ember={value:0}
 wood.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{pulse,advance,ember})
  const vary='varying vec3 bark; varying vec4 grain;\n'
  shader.vertexShader=vary+'attribute vec4 fibre;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n bark=position; grain=fibre;')
  shader.fragmentShader=vary+'uniform float pulse,advance,ember;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float h=grain.y;
   float x=grain.x*6.283185;
   float y=x+.47*sin(h*3.2+x*2.)+.23*sin(9.*h+x);
   float thread=y*3.+1.2*sin(2.*y+4.*h)+.43*sin(14.*h);
   float fine=1.-smoothstep(.66,2.73,fwidth(thread));
   float groove=sin(y)+.29*sin(2.12*y+h*6.)+.18*sin(5.*y+h*11.);
   float grainLight=(.72+.17*groove+.13*fine*cos(thread))*grain.z;
   vec3 tint=mix(vec3(.122,.061,.037),vec3(.36,.202,.087),grainLight);
   tint*=.53+grainLight*.63;
   float cut=step(1.5,grain.w);
   if(grain.w>1.5)tint=vec3(.61,.35,.12)*grain.z;
   if(grain.w>2.5)tint=vec3(.92,.64,.19)*grain.z;
   diffuseColor.rgb=tint*mix(.24,1.,smoothstep(.05,.79,bark.y));
  `).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   float radius=length(bark.xz);
   float toHeart=length((bark-vec3(.02,1.97,-.45))*vec3(1.,.72,1.));
   float vein=pow(.5+.5*cos(thread),6.)*fine*smoothstep(-.4,.9,groove);
   float warm=smoothstep(-.47,1.23,groove);
   float knot=1.-.73*(1.-smoothstep(.0,.37,abs(bark.y-1.42)))*(1.-smoothstep(.84,1.23,radius));
   float gleam=(.035+.14*warm+1.02*vein)*knot;
   float reach=max(0.,max(1.99-bark.y,radius-.39));
   float lightUp=smoothstep(toHeart*.36,toHeart*.36+.23,advance);
   float lightDown=smoothstep(reach*.29,reach*.29+.18,advance);
   float flow=mix(lightUp,lightDown,step(.5,grain.w));
   float scar=exp(-1.72*toHeart);
   float wave=flow*gleam*(1.-.86*cut);
   totalEmissiveRadiance+=vec3(1.,.38,.043)*(pulse*scar*gleam+ember*wave);
  `)
 }
 const tree=new T.Mesh(ancientOak(),wood)
 wood.forceSinglePass=cliff.material.forceSinglePass=true
 scene.add(tree)
 const sparks=[],nuts=[]
 for(let i=0;i<117;i++)sparks.push((rnd()-.5)*5,.48+4*rnd(),-rnd()*2.9)
 const pollen=lights(sparks,1)
 scene.add(pollen)
 const seed=builder()
 seed.face(0xf8a234,0,0,0,.063,.109,.059,ico)
 seed.rod(0xd99a51,V(0,.081,0),V(.036,.16,0),.011,.005)
 for(const dir of [-1,1]){
  const a=V(.019,.12,0),b=V(.145*dir,.174,.022)
  for(const s of [-1,1])seed.tri(s>0?0xf9cb4c:0x94a94b,a,b,V(.076*dir,.16+.038*s,.044*s))
 }
 const grain=seed.mesh(solid)
 const seam=new T.Mesh(new T.IcosahedronGeometry(1),new T.MeshBasicMaterial({color:0xffe6a1}))
 seam.scale.set(.066,.082,.021)
 grain.add(seam)
 for(let i=0;i<9;i++){
  const [x,y,z]=buds[i]
  const obj=grain.clone(),halo=lights([0,0,0],0)
  obj.add(halo)
  scene.add(obj)
  nuts.push({obj,halo,from:V(x,y,z)})
 }
 const glow=new T.PointLight(0xffaf48,0,5.6)
 scene.add(glow)
 return (t,clock,height,reduced)=>{
  // Le voile de brume laisse d’abord deviner le rocher quand le cap est en vue.
  const sight=ease(t,17.1,22.7)
  for(const o of [tree,cliff]){
   o.visible=sight>0
   o.material.transparent=sight<1
   o.material.opacity=sight
  }
  const beat=(start,d)=>ease(t,start,start+.18)*(1-ease(t,start+.18,start+d))
  const heart=beat(28.3,.65)+beat(29.08,.65)+beat(29.88,2.4)
  pulse.value=(reduced?.34:.95)*heart+.093*ease(t,30.5,33)
  advance.value=1.13*ease(t,29.88,30.96)
  ember.value=(reduced?.19:.54)*ease(t,29.88,30.35)*(1-.91*ease(t,30.85,33.81))
  const u=pollen.material.uniforms
  u.size.value=height*.19;u.time.value=clock;u.energy.value=ease(t,27,34)*.56
  const trail=ease(t,31.2,36.9)
  glow.position.set(0,1.93,-1.03-2.6*trail)
  glow.intensity=pulse.value*.54+trail*.46
  for(const [i,{obj,from,halo}] of nuts.entries()){
   const k=ease(t,30.5+i*.32,36.2+i*.17)
   const a=i*2.4+(reduced?0:3.4*k),r=i===0?0:.23+.037*i
   const dest=V(r*cos(a),1.67+r*sin(a)*.72,-3.16+.2*cos(i))
   // Les graines se détachent des branches, puis passent devant le tronc.
   const arc=reduced?0:sin(PI*k)
   obj.position.copy(from).lerp(dest,k)
   obj.position.z-=arc*(1.17+.42*cos(i))
   obj.position.y+=arc*.38
   obj.position.x+=.51*arc*sin(a)
   obj.rotation.set(-.3,clock*.97+i,.46*sin(i+clock))
   obj.visible=k>0&&t<38
   obj.scale.setScalar(.05+.75*ease(k,0,.7))
   halo.material.uniforms.size.value=height*.38
   halo.material.uniforms.energy.value=k*.84
  }
 }
}

export function floatingVillage(renderer,ship){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.04,150)
 let seed=90323
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const u={tide:{value:0},pulse:{value:0},time:{value:0},rain:{value:0},flash:{value:0},dawn:{value:0},boat:{value:V()}}
 const sea=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:water}))
 sea.rotation.x=-PI/2
 const night=new T.Mesh(new T.SphereGeometry(102,24,16),new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:sky,side:T.BackSide,depthWrite:false}))
 const air=new T.HemisphereLight(0xffdfbb,0x7d8aa8,1.5)
 const sun=new T.DirectionalLight(0xffdfa4,2.1)
 sun.position.set(-5,9,-3)
 scene.fog=new T.Fog(0x6593a5,12,39)
 scene.add(sea,night,air,sun,ship)
 const ico=new T.IcosahedronGeometry(1,0)
 const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const glass=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const shore=lastShore(scene,solid,ico,rnd)
 const decks=[]
 for(const side of [-1,1])for(let i=0;i<4;i++){
  const g=new T.Group(),h=builder(),l=builder()
  raft(h);home(h,l,i+(side+1)*2)
  const {body,limbs}=villager(ico,i,solid)
  body.position.set(.56,.41,1.17);body.rotation.y=-side*1.6
  const lamp=lights([.56,1,.65,-.56,1,.65],0)
  g.add(h.mesh(solid),l.mesh(glass),body,lamp)
  g.position.set(side*(3.46+.33*sin(i)),0,-38.5+i*4.3)
  g.rotation.y=side*.16
  scene.add(g);decks.push({g,lamp,limbs,side})
 }
 const rain=shower(rnd)
 scene.add(rain)
 const blue=new T.Color(0x9cbde4),gold=new T.Color(0xffe6c4)
 const fog=new T.Color(0x547f9b),morning=new T.Color(0xf7c995)
 ico.dispose()
 function draw(t,reduced,soft=false){
  const canvas=renderer.domElement,aspect=canvas.clientWidth/canvas.clientHeight
  if(!aspect||!Number.isFinite(aspect))return
  const f=villageFrame(t,aspect,reduced,soft)
  const clock=reduced?0:t
  u.dawn.value=f.dawn;u.flash.value=f.flash;u.rain.value=f.rain;u.time.value=clock
  scene.fog.color.copy(fog).lerp(morning,f.dawn)
  scene.fog.near=6+6*ease(t,18,26);scene.fog.far=15+24*ease(t,17.5,25)
  air.color.copy(blue).lerp(gold,f.dawn)
  air.intensity=1.13+.73*f.dawn-.35*f.rain+2.7*f.flash
  sun.intensity=1.4+1.21*f.dawn-.8*f.rain+1.1*f.flash
  sun.color.copy(blue).lerp(gold,.28+.72*f.dawn)
  shore(t,clock,canvas.height,reduced)
  for(const [i,{g,lamp,limbs,side}] of decks.entries()){
   g.position.y=.044*sin(clock*1.66+i)
   g.rotation.z=.018*sin(clock*1.22+i)
   const wave=limbs[side===1?0:1].a
   wave.rotation.z=side*(2.44+.43*sin(clock*4.3+i))
   lamp.material.uniforms.size.value=.74*canvas.height
  }
  rain.position.z=f.boat.z
  rain.visible=!reduced&&f.rain>.01
  rain.material.uniforms.time.value=t;rain.material.uniforms.rain.value=f.rain
  u.pulse.value=f.energy*(reduced?.38:1);u.tide.value=f.roots
  ship.visible=true
  ship.position.copy(f.boat);ship.position.y+=.024*sin(clock*2.7)
  ship.rotation.set(.039*sin(2.4*clock),.017*sin(clock),(.07+.14*f.wind)*sin(1.7*clock),'YXZ')
  ship.scale.setScalar(1.34);ship.userData.wave(clock)
  u.boat.value.set(f.boat.x,f.boat.z,f.go)
  camera.position.copy(f.eye)
  camera.lookAt(f.focus);camera.fov=f.fov;camera.aspect=aspect;camera.updateProjectionMatrix()
  night.position.copy(camera.position)
  renderer.render(scene,camera)
 }
 function dispose(){
  scene.remove(ship)
  const materials=new Set(),geometries=new Set()
  scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material)})
  for(const geo of geometries)geo.dispose()
  for(const material of materials)material.dispose()
  scene.clear()
 }
 return {draw,dispose}
}
