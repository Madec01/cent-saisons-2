// Le village flotte dans la même scène que le mât et le sillage. Les trois
// quartiers oscillent séparément. Chaque ponton pivote entre ses deux appuis.
import * as T from '../../vendor/three.module.min.js'
import {breakwater,tempest,impact} from './breakwater.js'
import {ease} from './remembrance.js'
const {sin,cos,PI,max,min}=Math
const TAU=2*PI,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),mix=(a,b,k)=>a+(b-a)*k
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
 float m=length(d-normalize(vec3(-.058,.173,-1.)));
 float disc=1.-smoothstep(.033,.035,m);
 c+=vec3(.94,.89,.73)*(disc+.21*exp(-m*10.)+stars*smoothstep(.04,.26,d.y))*(1.-dawn)*(1.-rain);
 vec2 q=uv*.61+time*.025;
 float f=noise(q)*.6+noise(q*2.7)*.3+noise(q*5.2)*.1;
 float clouds=smoothstep(.4-.19*rain,.88-.27*rain,f);
 c=mix(c,mix(vec3(.42,.51,.63),vec3(.97,.89,.73),dawn)*(.69+f*.42-.36*rain)+flash*.58,clouds*smoothstep(.004,.09,d.y));
 gl_FragColor=vec4(c,1.);
}`
const water=weather+`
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
 float stripe=exp(-19.*glitter)*(1.-smoothstep(-.68,.0,d.z));
 c+=vec3(.53,.69,.8)*stripe*(.14+1.66*smoothstep(.43,.88,a))*(1.-rain);
 c+=rim*vec3(.18,.24,.25);
 // Reflets des fanaux et ombres des trois rangées de coques.
 float side=abs(q.x);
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
 // Eclats du sillage, repérés par rapport à la poupe.
 vec2 rel=q-boat.xy;
 float wake=1.-smoothstep(.05,.46,abs(abs(rel.x+.38*(n-.5))-.31+.25*rel.y));
 c+=vec3(.6,.81,.82)*wake*smoothstep(-7.,-1.,rel.y)*(1.-smoothstep(-.6,.6,rel.y))*boat.z*(.12+.6*f);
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
function raft(h,heart){
 h.hull(0x1e4c54,0,.03,0,2.02,.52,2.77,1.27,.85)
 h.hull(wood,0,.285,0,2.61,.12,3.49)
 for(let i=0;i<(heart?20:21);i++)h.hull(boards[(i*3)%5],0,.375,(i-10)*.166,2.66,.067,.16)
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
function tree(h,ico,rnd){
 h.rod(wood,V(0,.39,0),V(0,.6,0),.94,.98,15)
 h.rod(0x527535,V(0,.6,0),V(0,.66,0),.92,.94,15)
 let p=V(0,.65,0)
 for(const [x,y,z,r,R] of [[-.12,.99,0,.38,.26],[.06,1.5,.04,.27,.215],[-.07,2.04,.09,.22,.11],[0,2.6,.05,.13,.065]]){
  const q=V(x,y,z);h.rod(wood,p,q,r,R,9);p=q
 }
 for(let i=0;i<13;i++){
  const a=i*2.4,x=sin(a),z=cos(a),y=1.38+.112*i
  const stem=V(0,y-.12,0),elbow=V(.65*x,y+.16,.65*z),tip=V(1.09*x,y+.51,1.09*z)
  h.rod(wood,stem,elbow,.103,.08);h.rod(rail,elbow,tip,.08,.018)
  for(let k=0;k<8;k++){
   const r=.25+rnd()*.43,d=1+rnd()*.31
   h.face([0x84a855,0xb8b95b,0x4c8443,0x477640,0x729635][k%5],tip.x*d+(rnd()-.5)*.82,tip.y+.57*rnd()+.18,tip.z*d+(rnd()-.5)*.82,r,r*.75,r*.84,ico)
  }
  // Pointes de lumière sur les petites feuilles à la lisière du houppier.
  for(let k=0;k<15;k++){
   const j=TAU*k/15,sign=k%2?1:-1
   const x0=tip.x*1.41+sin(j)*.41,y0=tip.y+.26+.29*sin(j*3),z0=tip.z*1.41+cos(j)*.44
   h.face([0xf2bd43,0xacc443,0x7d9835,0xe68c47,0x609737][k%5],x0,y0,z0,.17,.078+sign*.025,.127,ico)
  }
  const b=V(.77*x,.652,.77*z)
  h.rod(rail,V(-.12,.91,0),b,.115,.056)
  for(let k=0;k<5;k++)h.face(rnd()<.48?0xd77547:0xf8c857,b.x+.21*rnd(),.7+.094*rnd(),b.z+.17*rnd(),.04,.054,.04,ico)
 }
 for(let i=0;i<15;i++)h.face(0x9dbc52,(rnd()-.5)*1.59,3.21+rnd()*.35,(rnd()-.5)*1.14,.55,.49,.58,ico)
 // Une racine brise le plat-bord avant de courir dans l’eau.
 for(const s of [-1,1]){
  const a=V(s*.6,.68,.4),b=V(s*.79,.455,1.71),c=V(s*.65,.01,2.04)
  h.rod(wood,a,b,.09,.081);h.rod(wood,b,c,.088,.05)
 }
}

// Le sceau affleure entre les racines. Le papier grossit dans le champ
// avant que le fondu n’amène le lecteur devant la table de la cabine.
function scroll(ico,solid){
 const h=builder()
 h.rod(0xeabb75,V(-.55,0,0),V(.55,0,0),.108,.104,13)
 for(const s of [-1,1]){
  h.rod(0xffda91,V(.47*s,0,0),V(.565*s,0,0),.118,.119,13)
  h.rod(0xb78a58,V(.562*s,0,0),V(.567*s,0,0),.065,.069,11)
  h.rod(0xa73427,V(.056*s,0,0),V(.089*s,0,0),.114,.114,13)
  h.rod(0x91251f,V(0,.1,.036),V(.14*s,.041,.19),.022)
 }
 h.face(0xc63926,0,.101,.063,.104,.038,.084,ico)
 h.face(0xffce65,0,.13,.066,.032,.012,.031,ico)
 return h.mesh(solid)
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
function veins(){
 const v=[],uv=[]
 for(let i=0;i<6;i++){
  const sign=i%2?1:-1,length=6-(i>>1)*1.12
  for(let j=0;j<=96;j++){
   const k=j/96,z=1.89+length*k
   const x=sign*(.7+sin(k*11+.86*i)*k*.36+.19*k*sin(k*23)+k*(i<2?-.67:i<4?.27:1.04))
   for(const s of [-1,1]){
    v.push(x+s*(.29-.15*k),.016,z)
    uv.push(s,k)
   }
  }
 }
 const g=new T.BufferGeometry(),indices=[]
 for(let i=0;i<6;i++)for(let j=0;j<96;j++){
  const n=194*i+2*j
  indices.push(n,n+2,n+1,n+1,n+2,n+3)
 }
 g.setIndex(indices)
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 return new T.Mesh(g,new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{time:{value:0},progress:{value:0}},
  vertexShader:'varying vec2 arc;void main(){arc=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float progress,time;varying vec2 arc;
   void main(){
    float x=abs(arc.x+.06*sin(133.*arc.y+time*3.));
    float flow=smoothstep(.35,1.,sin(19.*arc.y-3.*time));
    float reach=smoothstep(arc.y,arc.y+.13,progress);
    float core=1.-smoothstep(.0,.12,x);
    float f=.75*core+.53*pow(max(0.,1.-x),3.);
    gl_FragColor=vec4(mix(vec3(.81,.44,.036),vec3(1.,.78,.27),core),f*reach*(.69+.38*flow)*(1.-smoothstep(.82,1.,arc.y)));
   }`
 }))
}
function shower(rnd){
 const p=[]
 for(let i=0;i<790;i++){
  const x=(rnd()-.5)*19,y=rnd()*8,z=(rnd()-.5)*15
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

// Travelling nocturne puis retour au large à l’aube.
export function villageFrame(t,aspect,reduced,soft=false){
 const e=(a,b)=>ease(t,a,b),go=e(49,60)
 const approach=e(1,20),climb=e(4,14),descend=e(12,21)
 const dive=e(24,33),turn=e(4,26),raise=e(53.3,61.1)
 const rain=e(18.9,23.1)*(1-e(26.9,30.1)),dawn=e(29.5,42)
 const width=min(1,max(.55,aspect))
 const widen=aspect>1?.91:1+.16*(1-width)
 const eye=V(-2.2+6.6*climb-5.3*descend+1.6*dive,1.34+5.4*climb-4.9*descend+2.67*dive,21.5-14.8*approach+1.14*dive)
 const focus=V(0,2.1-.94*climb+.58*descend-1.6*dive,-.85+1.09*turn+3.12*dive)
 eye.z*=widen
 if(reduced){eye.set(0,5.3,12.9);focus.set(0,1.1,.9)}
 const boat=V(-.22+.33*sin(.42*max(0,t-51)),.047,3.8+1.25*max(0,t-50))
 if(t>48){
  const dist=(aspect<1?3.5:3.1)*(1+raise*4.8)
  const angle=2.76-2.88*e(51,58),pitch=.106+1.29*raise
  focus.copy(boat);focus.y=.55*(1-raise)
  eye.copy(focus).addScaledVector(V(sin(angle)*cos(pitch),sin(pitch),cos(angle)*cos(pitch)),dist)
 }
 const storm=tempest(t,reduced,soft)
 if(!reduced){
  const high=e(14,19)*(1-e(23.15,25.9)),close=e(22.2,24.92)*(1-e(26,31.2))
  const pull=e(13.4,19.5)*(1-e(24.6,29.3))
  eye.z+=pull*2.85
  eye.x+=pull*2.37
  eye.y+=1.03*high+close*2.43
  focus.z+=.88*pull+.95*close
  focus.y+=.51*high-.77*close
  focus.x-=.33*high
  eye.x+=storm.shake*cos(t*34)
  eye.y+=storm.shake*sin(t*49)
  focus.y+=storm.shake*.2*cos(t*42)
 }
 return {eye,focus,boat,go,dawn,rain,...storm,energy:e(27,30.8)*(1-e(41,49)),roots:1.27*e(27.5,35.6),fov:min(65,46/min(1,aspect*2.05))}
}

export function floatingVillage(renderer,ship){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.04,150)
 let seed=90323
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const u={time:{value:0},rain:{value:0},flash:{value:0},dawn:{value:0},boat:{value:V()}}
 const sea=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:water}))
 sea.rotation.x=-PI/2
 const night=new T.Mesh(new T.SphereGeometry(102,24,16),new T.ShaderMaterial({uniforms:u,vertexShader,fragmentShader:sky,side:T.BackSide,depthWrite:false}))
 const air=new T.HemisphereLight(0xffdfbb,0x7d8aa8,1.5)
 const sun=new T.DirectionalLight(0xffdfa4,2.1)
 sun.position.set(-5,9,3)
 scene.fog=new T.Fog(0x6593a5,12,39)
 scene.add(sea,night,air,sun)
 const ico=new T.IcosahedronGeometry(1,0)
 const solid=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const glass=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 let storm
 const lanternsAtTree=[],decks=[],bridges=[],people=[],smoke=[],lanterns=[],fireflies=[]
 for(let ix=-2;ix<=2;ix++)for(let iz=-1;iz<=1;iz++){
  if(iz===1&&(ix===0||Math.abs(ix)===2))continue
  const x=ix*3.85,z=iz*4,heart=!ix&&!iz
  const g=new T.Group(),h=builder(),l=builder()
  raft(h,heart)
  if(heart){
   tree(h,ico,rnd)
   storm=breakwater({builder,solid,ico,rnd,boards,deck:g,scene})
   for(let i=0;i<7;i++){
    const a=TAU*i/7,b=V(1.13*sin(a),1.81+rnd()*.44,1.14*cos(a))
    const link=builder(),wick=builder()
    link.rod(wood,V(),V(0,-.55,0),.011)
    wick.rod(0xffad38,V(0,-.55,0),V(0,-.39,0),.072,.081)
    const lamp=link.mesh(solid)
    lamp.add(wick.mesh(glass));lamp.position.copy(b).add(V(0,.55,0))
    g.add(lamp);lanternsAtTree.push({lamp,i})
   }
  }else{
   home(h,l,ix+2+5*(iz+1))
   for(let i=0;i<11;i++)smoke.push(x-.49,rnd(),z-.75)
   for(let i=0;i<16;i++){
    const k=(i-8)*.104
    h.face(i%3?0x4c8035:0xb4c957,-1.13,.53,k-.2,.125,.11+rnd()*.07,.095,ico)
    h.face(i%2?0xf9cb72:0xd64744,-1.13,.68,k-.2,.062,.07,.057,ico)
   }
  }
  for(const s of [-1,1]){
   const X=s*1.08
   h.rod(wood,V(X,.4,1.52),V(X,.97,1.52),.038)
   l.hull(0xffc362,X,1.02,1.52,.117,.2,.117)
   h.hull(wood,X,1.15,1.52,.17,.04,.17)
   lanterns.push(x+X,1.03,z+1.52)
  }
  g.position.set(x,0,z)
  g.add(h.mesh(solid),l.mesh(glass))
  scene.add(g);decks.push({ix,iz,g})
  const {body,limbs}=villager(ico,decks.length,solid)
  g.add(body)
  people.push({body,limbs,phase:TAU*rnd(),heart})
 }
 for(const a of decks)for(const b of decks){
  const dx=b.ix-a.ix,dz=b.iz-a.iz
  if(dx===1&&dz===0||dx===0&&dz===1){
   const h=builder(),len=dx?1.31:.64
   for(let i=0;i<9;i++)h.hull(boards[i%5],(i-4)*len/9,0,0,len*.106,.07,.57)
   for(const s of [-1,1]){
    h.hull(wood,0,-.05,s*.2,len,.078,.073)
    h.hull(rail,0,.19,s*.26,len,.033,.03)
    for(const j of [-1,1])h.hull(wood,j*.43*len,.1,s*.26,.036,.25,.036)
   }
   const m=h.mesh(solid)
   scene.add(m);bridges.push({a:a.g,b:b.g,m,dx,len})
  }
 }
 for(let i=0;i<74;i++)fireflies.push((rnd()-.5)*3.58,.22+2.4*rnd(),.2+rnd()*3.24)
 const lamps=lights(lanterns,0),haze=lights(smoke,2),flies=lights(fireflies,1)
 const roots=veins(),rain=shower(rnd),map=scroll(ico,solid)
 scene.add(lamps,haze,flies,rain,roots,map)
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
  scene.fog.near=12+f.go*7;scene.fog.far=33+14*f.dawn
  air.color.copy(blue).lerp(gold,f.dawn)
  air.intensity=1.13+.73*f.dawn-.35*f.rain+2.7*f.flash
  sun.intensity=1.4+1.21*f.dawn-.8*f.rain+1.1*f.flash
  sun.color.copy(blue).lerp(gold,.28+.72*f.dawn)
  storm(t,f,reduced,soft)
  const swell=reduced?0:.029+.127*f.wind
  for(const {lamp,i} of lanternsAtTree){
   lamp.rotation.z=(.07+f.wind*.44)*sin(clock*3.23+i*.34)-f.wind*.24
   lamp.rotation.x=(.03+.23*f.wind)*cos(clock*3.58+i)
  }
  for(const {g,ix,iz} of decks){
   g.position.x=ix*3.85+Math.sign(ix)*f.split*.51
   g.position.y=swell*sin(1.52*clock+.65*ix+iz)-(reduced?0:.082*sin(12*max(0,t-impact))*Math.exp(-3*max(0,t-impact)))
   g.rotation.z=.24*swell*cos(1.76*clock+.45*iz+ix)
  }
  for(const {a,b,m,dx,len} of bridges){
   m.position.copy(a.position).lerp(b.position,.5);m.position.y+=.405
   const e=dx?1.27:1.68
   const gap=(dx?b.position.x-a.position.x:b.position.z-a.position.z)-2*e
   const x=dx?e:0
   const tilt=b.position.y-a.position.y-x*(a.rotation.z+b.rotation.z)
   m.position.y+=.5*x*(a.rotation.z-b.rotation.z)
   m.scale.x=Math.hypot(gap,tilt)/len
   m.rotation.set(0,dx?0:-PI/2,Math.atan2(tilt,gap),'YXZ')
  }
  for(const {body,limbs,phase,heart} of people){
   const k=phase+.65*clock,x=sin(k)*(heart?.53:.46)
   body.position.set(x,.41+.009*Math.abs(sin(clock*7+phase)),heart?1.27:1.02)
   body.rotation.y=heart?PI+sin(k)*1.18:1.42*Math.tanh(5*cos(k))
   const flee=ease(t,17.1+.23*phase,21.88)
   body.position.z-=flee*(heart?.31:.43)
   body.position.x=mix(body.position.x,heart?.83:0,flee)
   body.rotation.y=mix(body.rotation.y,PI,flee)
   body.visible=heart||flee<.99
   if(heart)body.rotation.x=-.56*f.rain
   for(const {a,l,s} of limbs){
    const step=.57*s*sin(clock*7+phase)*(1-flee)*Math.abs(cos(k))
    l.rotation.x=step;a.rotation.x=-step-(heart?.8:0)
   }
  }
  const lamp=1-.71*f.dawn
  for(const [cloud,size,energy] of [[lamps,.83,lamp],[flies,.15,.13+f.energy],[haze,.94,1-f.rain]]){
   const u=cloud.material.uniforms
   u.time.value=clock;u.energy.value=energy;u.size.value=size*canvas.height
  }
  rain.visible=!reduced&&f.rain>.01
  rain.material.uniforms.time.value=t;rain.material.uniforms.rain.value=f.rain
  roots.visible=f.energy>0
  roots.material.uniforms.time.value=clock;roots.material.uniforms.progress.value=f.roots
  const drift=ease(t,30.2,38.4)
  map.visible=t>30.2&&t<48
  map.position.set(reduced?0:-.21+.28*drift,.036+.027*cos(clock*2.7),reduced?4:2.33+2.6*drift)
  map.scale.setScalar(reduced?1:ease(t,30.2,32.8))
  map.rotation.set(.16*sin(2.4*clock),-.28-.14*sin(clock),.052*cos(clock*2.6))
  ship.visible=t>=48
  if(ship.visible){
   if(ship.parent!==scene)scene.add(ship)
   ship.position.copy(f.boat)
   ship.rotation.set(.039*sin(2.4*clock),.017*sin(clock),.07*sin(1.7*clock),'YXZ')
   ship.scale.setScalar(1.34);ship.userData.wave(clock)
  }
  u.boat.value.set(f.boat.x,f.boat.z,f.go)
  camera.position.copy(f.eye)
  camera.lookAt(f.focus);camera.fov=f.fov;camera.aspect=aspect;camera.updateProjectionMatrix()
  night.position.copy(camera.position)
  renderer.render(scene,camera)
 }
 function dispose(){
  ship.visible=true
  if(ship.parent===scene)scene.remove(ship)
  const materials=new Set()
  scene.traverse(o=>{o.geometry?.dispose();if(o.material)materials.add(o.material)})
  for(const material of materials)material.dispose()
  scene.clear()
 }
 return {draw,dispose}
}
