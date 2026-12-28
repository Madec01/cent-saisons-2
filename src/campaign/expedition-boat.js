import * as T from '../../vendor/three.module.min.js'

const {PI,sin,cos}=Math
const oak=0x97502b,rail=0x693520,brass=0xe7ad56,cord=0x76462e,blue=0x18505a
// Étrave vers +Z. Un seul maillage pour le chantier naval et le gréement fixe.
export function workshop(){
 const positions=[],colors=[],palette=new Map()
 function tri(a,b,c,paint){
  if(!palette.has(paint))palette.set(paint,new T.Color(paint))
  const {r,g,b:bl}=palette.get(paint)
  positions.push(...a,...b,...c)
  colors.push(r,g,bl,r,g,bl,r,g,bl)
 }
 function quad(a,b,c,d,paint){
  tri(a,b,c,paint);tri(a,c,d,paint)
 }
 function beam(a,b,r,paint=oak,n=5,tip=r){
  const axis=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
  const u=new T.Vector3(Math.abs(axis.y)>.9?1:0,Math.abs(axis.y)>.9?0:1,0).cross(axis).normalize()
  const v=axis.clone().cross(u)
  function point(p,r,i){
   const angle=i*2*PI/n
   return new T.Vector3(...p).addScaledVector(u,r*cos(angle)).addScaledVector(v,r*sin(angle)).toArray()
  }
  for(let i=0;i<n;i++)quad(point(a,r,i),point(a,r,i+1),point(b,tip,i+1),point(b,tip,i),paint)
 }
 function box(x,y,z,w,h,d,paint){
  for(const s of [-1,1]){
   const l=x-w/2,r=x+w/2,f=y-h/2,t=y+h/2,a=z-d/2,b=z+d/2
   const X=x+s*w/2,Y=y+s*h/2,Z=z+s*d/2
   quad([X,f,a],[X,t,a],[X,t,b],[X,f,b],paint)
   quad([l,f,Z],[r,f,Z],[r,t,Z],[l,t,Z],paint)
   quad([l,Y,a],[r,Y,a],[r,Y,b],[l,Y,b],paint)
  }
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals()
  return g
 }
 return {beam,box,tri,quad,finish}
}

function buildHull(far=false){
 const {beam,box,tri,quad,finish}=workshop()
 const lights=workshop()
 // Couples de la coque et remontée du plat-bord aux extrémités.
 const stations=[[-.418,.102],[-.35,.135],[-.23,.155],[-.08,.16],[.09,.149],[.23,.121],[.34,.08],[.42,.037],[.482,0]]
 const strakes=[[-.076,.22],[-.032,.75,rail],[.004,.91,0x874329],[.031,.97,0xa35630],[.041,.992,rail],[.079,1,blue],[.09,1,brass],[.122,1,0x143e46]]
 const lift=z=>.032*(z/.47)**4
 for(const s of [-1,1]){
  const side=(i,y=.122,ratio=1)=>{
   const [z,w]=stations[i]
   return [s*w*ratio,y+lift(z),z]
  }
  for(let i=1;i<stations.length;i++){
   for(let j=1;j<strakes.length;j++){
    const [y0,r0]=strakes[j-1],[y,r,color]=strakes[j]
    quad(side(i-1,y0,r0),side(i,y0,r0),side(i,y,r),side(i-1,y,r),color)
    if(i===1)quad(side(0,y0,r0),side(0,y,r),[0,y+lift(-.418),-.418],[0,y0+lift(-.418),-.418],color)
   }
   if(far){
    quad(side(i-1,.117,0),side(i,.117,0),side(i,.117),side(i-1,.117),0xd39858)
    continue
   }
   beam(side(i-1),side(i),.008,oak)
   beam(side(i-1,.04,.99),side(i,.04,.99),.004,rail,4)
   if(i<=2||i>=6){
    beam(side(i-1,.164),side(i,.164),.004,0xc58546)
    beam(side(i-1),side(i-1,.164),.005,rail)
   }
   if(i===2||i===8)beam(side(i),side(i,.164),.005,rail)
   // Lattes jointives en éventail sur la tonture du pont.
   for(let j=0;j<7;j++){
    const a=j/7,b=(j+.94)/7,c=(j+1)/7
    const plank=(l,r,tint)=>quad(side(i-1,.117,l),side(i,.117,l),side(i,.117,r),side(i-1,.117,r),tint)
    plank(a,b,[0xc8844c,0xd39858,0xcc8d50][j%3]);plank(b,c,rail)
   }
  }
  if(far){
   lights.box(s*.097,.186,-.414,.025,.026,.025,0xffd987)
   for(const z of [-.191,-.111,-.031])lights.box(s*.098,.167,z,.004,.046,.057,0x20434c)
   continue
  }
  for(const z of [-.208,.19]){
   const x=s*(z>0?.116:.14)
   beam([x,.118,z],[x,.152,z],.008,rail)
   beam([x,.15,z-.016],[x,.15,z+.016],.005,brass)
  }
  // Fanaux de poupe, huisserie de la cabine et deux haubans par bord.
  const x=s*.097
  box(x,.185,-.414,.024,.044,.024,rail)
  lights.box(x,.186,-.414,.025,.026,.025,0xffd987)
  beam([x,.204,-.414],[x,.218,-.414],.021,blue,6,.004)
  for(const z of [-.22,.16])beam([s*(z<0?.153:.134),.127,z],[0,.79,.078],.0023,cord,4)
  beam([x,.16,-.414],[0,.905,.078],.002,cord,4)
  box(s*.089,.166,-.108,.008,.095,.257,oak)
  for(const z of [-.191,-.111,-.031]){
   box(s*.094,.167,z,.006,.062,.072,0xecc88a)
   lights.box(s*.098,.167,z,.004,.046,.057,0x20434c)
   box(s*.101,.167,z,.003,.047,.004,brass)
  }
  for(let i=0;i<5;i++){
   const a=s*.022*i,b=a+s*.022
   const roof=(x,z)=>[x,.241-2.55*x*x,z]
   quad(roof(a,-.249),roof(b,-.249),roof(b,.033),roof(a,.033),i%2?0xa9442a:0xb95131)
   for(const z of [-.249,.033]){
    beam(roof(a,z),roof(b,z),.007,rail,4)
    quad(roof(a,z),roof(b,z),[b,.205,z],[a,.205,z],oak)
   }
  }
  beam([s*.11,.207,-.25],[s*.11,.207,.035],.007,rail)
 }
 box(0,.162,-.108,.175,.094,.245,0xe8c78b)
 if(far){
  box(0,.223,-.108,.215,.035,.282,0xb95131)
  box(0,.18,-.369,.064,.105,.049,blue)
  beam([0,.122,.31],[0,.206,.573],.014,oak,4,.006)
  beam([0,.122,.078],[0,.971,.078],.017,oak,5,.009)
  for(const s of [-1,1])beam([0,.222,.078],cloth(s,1,0),.008,oak,4,.005)
  return {timber:finish(),glass:lights.finish()}
 }
 box(0,.165,-.235,.078,.096,.012,rail)
 for(const x of [-.017,.017])box(x,.164,-.242,.031,.087,.004,oak)
 box(.019,.158,-.247,.009,.009,.007,brass)
 // Le navigateur à la barre et les deux palans des haubans.
 box(0,.162,-.369,.062,.081,.046,blue)
 box(0,.221,-.369,.044,.047,.044,0xc18953)
 beam([0,.241,-.369],[0,.261,-.369],.039,rail,8,.029)
 for(const s of [-1,1]){
  beam([s*.029,.19,-.368],[s*.036,.18,-.316],.01,blue)
  for(const z of [-.22,.16]){
   const x=s*(z<0?.145:.126)
   beam([x-.005,.163,z],[x+.005,.163,z],.011,brass,6)
  }
 }
 // Barre à roue et tableau arrière.
 beam([0,.12,-.307],[0,.193,-.307],.011,rail)
 const wheel=(a,r)=>[r*cos(a),.184+r*sin(a),-.32]
 for(let i=0;i<12;i++){
  const a=i*PI/6
  beam(wheel(a,.038),wheel(a+PI/6,.038),.0045,oak,4)
  if(i%2===0)beam(wheel(a,0),wheel(a,.051),.003,brass,4)
 }
 box(0,.184,-.319,.016,.016,.018,brass)
 box(0,.14,-.418,.219,.015,.017,oak)
 box(0,.019,-.433,.019,.154,.032,rail)
 box(0,.025,-.451,.021,.014,.006,brass)
 for(let i=0;i<8;i++){
  const a=i*PI/4,p=(angle,r)=>[r*sin(angle),.114+r*cos(angle),-.428]
  tri(p(a-.52,.011),p(a,i%2?.018:.034),p(a+.52,.011),brass)
 }
 box(0,.114,-.426,.016,.016,.005,brass)
 // Écoutille, aussière lovée et beaupré.
 box(0,.132,.231,.117,.026,.116,rail)
 for(let i=-2;i<=2;i++)box(.022*i,.148,.231,.019,.008,.104,0xb47744)
 for(let i=0;i<32;i++){
  const loop=j=>[.067+(.012+.00065*j)*cos(j*PI/5),.126,.133+(.015+.00065*j)*sin(j*PI/5)]
  beam(loop(i),loop(i+1),.0035,0xe3bc7d,4)
 }
 beam([0,.122,.31],[0,.206,.573],.014,oak,6,.006)
 beam([0,.202,.568],[0,.919,.078],.0024,cord,4)
 beam([0,.122,.078],[0,.971,.078],.017,oak,8,.009)
 for(const y of [.196,.268,.781,.878,.96])beam([0,y,.078],[0,y+.012,.078],y<.3?.019:.012,brass,8)
 for(const s of [1,-1]){
  const corner=cloth(s,1,0)
  beam([0,.222,.078],corner,.008,oak,6,.005)
  beam(corner,[0,.15,s===1?.477:-.419],.0028,cord,4)
 }
 return {timber:finish(),glass:lights.finish()}
}

// Toile peinte une fois en coordonnées de coupe. Les coutures suivent ensuite le vent.
function linen(){
 if(typeof document==='undefined')return null
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#ffedcd';ctx.fillRect(0,0,512,512)
 function stroke(color,width,points){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath()
  for(const [x,y] of points)ctx.lineTo(x,y)
  ctx.stroke()
 }
 for(let i=1;i<8;i++){
  const y=512-i*68
  ctx.fillStyle=i%2?'#a95b2212':'#fff8e918';ctx.fillRect(0,y,512,68)
  stroke('#99512666',2,[[0,y],[512,y]])
  stroke('#fff9ec',1,[[0,y+3],[512,y+3]])
  for(let x=45;x<512;x+=59)stroke('#7b4126a6',2,[[x-3,y+10],[x,y],[x+5,y+9]])
 }
 // Rose des vents du navigateur. Sur la petite voile, seules les coutures restent.
 ctx.save();ctx.translate(205,334);ctx.scale(1.09,1)
 ctx.strokeStyle='#325e60';ctx.lineWidth=4
 ctx.beginPath();ctx.arc(0,0,63,0,2*PI);ctx.stroke()
 ctx.strokeStyle='#a45b32';ctx.lineWidth=2
 ctx.beginPath();ctx.arc(0,0,71,0,2*PI);ctx.stroke()
 for(let i=0;i<8;i++){
  ctx.rotate(PI/4)
  for(const s of [-1,1]){
   ctx.fillStyle=i%2?s===1?'#234b50':'#497877':'#b96b35'
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*(i%2?17:10),-16)
   ctx.lineTo(0,i===7?-116:i%2?-91:-55);ctx.fill()
  }
 }
 ctx.fillStyle='#ffe2a5';ctx.beginPath();ctx.arc(0,0,11,0,2*PI);ctx.fill()
 ctx.restore()
 const tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace
 return tex
}
function cloth(s,u,h,gust=0){
 const reach=(s===1?.43:.29)*(1-h**1.32)*u
 const fullness=sin(PI*u)*(.29+.71*sin(PI*h))*(1-h**3)
 const belly=(.081+gust*h)*fullness
 return [-s*(.014+reach+belly*.63),.23+h*(s===1?.65:.59)+.043*u*(1-h)-.024*sin(PI*u)*(1-h),.078+s*(reach*.86+belly+.016)]
}

function sails(far){
 const xyz=[],uv=[],rgb=[],index=[],flex=[]
 const N=far?7:20,M=far?8:22
 for(const s of [-1,1]){
  const offset=xyz.length/3
  for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
   const h=j/M,u=i/N,k=offset+j*(N+1)+i
   const p=cloth(s,u,h)
   xyz.push(...p)
   // Même texture pour le foc, dans la partie vierge de la toile.
   uv.push((s===1?0:.66)+u*(1-h**1.32)*(s===1?1:.33),h)
   const edge=i===0||i===N||j===0||j===M
   const color=new T.Color(edge?0xaa5929:s===1?0xeac88e:0xfff8ec)
   color.multiplyScalar(.94+.06*cos(PI*u*8))
   rgb.push(color.r,color.g,color.b)
   if(!edge)flex.push([k,p[0],p[2],cloth(s,u,h,1)[2]-p[2],h])
   if(i<N&&j<M){
    index.push(k,k+1,k+N+1)
    if(j<M-1)index.push(k+1,k+N+2,k+N+1)
   }
  }
 }
 const g=new T.BufferGeometry()
 const pos=new T.Float32BufferAttribute(xyz,3).setUsage(T.DynamicDrawUsage)
 g.setIndex(index)
 g.setAttribute('position',pos)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.computeVertexNormals()
 // Flèche de quelques millimètres au centre, toutes les attaches restent fixes.
 function trim(t,wind){
  const pressure=.013*sin(2.1*t)+wind*.009*sin(5*t)
  for(let i=0;i<flex.length;i++){
   const [k,x,z,f,h]=flex[i]
   const d=f*(pressure+.004*sin(3.2*t-5*h))
   pos.setX(k,x-.63*d);pos.setZ(k,z+d)
  }
  pos.needsUpdate=true
 }
 return {g,trim}
}

let frames,distant,fabric,joinery
export function sailboat(far=false){
 const ship=new T.Group()
 const frame=far?(distant??=buildHull(true)):(frames??=buildHull())
 joinery??=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86})
 fabric??=new T.MeshStandardMaterial({vertexColors:true,map:linen(),side:T.DoubleSide,roughness:1,emissive:0x372413})
 const hull=new T.Mesh(frame.timber,joinery)
 const light=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const windows=new T.Mesh(frame.glass.clone(),light)
 windows.name='Fanaux et cabine'
 const panes=frame.glass.attributes.color
 const lit=new T.Color(0xffc270)
 const glass=new T.Color(0x20434c)
 const glow=new T.Color()
 // Seule la teinte des vitres varie avec la nuit. Chaque scène a son heure.
 const tint=windows.geometry.attributes.color
 let previousLight=-1
 hull.name='Coque et gréement'
 const {g,trim}=sails(far)
 const sail=new T.Mesh(g,fabric)
 sail.name='Voiles'
 const flag=new T.PlaneGeometry(1,1,16,2),colors=[]
 const p=flag.attributes.position
 p.setUsage(T.DynamicDrawUsage)
 for(let i=0;i<p.count;i++){
  const col=i%17
  colors.push(...new T.Color(col===2?0xffba57:col===1?0x9d3021:0xcd3920).toArray())
 }
 flag.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const pennant=new T.Mesh(flag,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 pennant.name='Flamme'
 ship.add(hull,sail,pennant,windows)
 ship.userData.wave=(t,wind=0,night=0)=>{
  const level=Math.round(night*64)/64
  if(level!==previousLight){
   glow.copy(glass).lerp(lit,level*.86)
   for(let i=0;i<panes.count;i++)if(panes.getX(i)<.5)tint.setXYZ(i,glow.r,glow.g,glow.b)
   tint.needsUpdate=true
   previousLight=level
  }
  trim(t,wind)
  for(let i=0;i<p.count;i++){
   const row=1-Math.floor(i/17),k=i%17/16
   const phase=8*k-5*t
   const x=-.245*k+(row===0?.044*k**3:0)
   p.setXYZ(i,x,.923+row*(.032-.011*k)+k*.018*sin(phase-k),.078+k*(.038+.013*wind)*sin(phase))
  }
  p.needsUpdate=true
 }
 ship.userData.wave(0)
 return ship
}
