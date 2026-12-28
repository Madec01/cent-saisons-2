// Brumes d’Opale. Les variations sont ancrées dans le monde, même quand
// une nouvelle pose déplace la côte ou relie deux massifs.
const {hypot,min,max,sin,cos,floor,abs}=Math
function ease(t){
 t=max(0,min(1,t))
 return t*t*(3-2*t)
}

export function graniteRelief(mount,links,x,z,h,noise){
 const u=x+.27*noise(x*1.6,z*1.6),v=z+.23*noise(z,x)
 let crest=0
 for(const a of mount){
  const {root,peak,spurs}=a.geo
  const dx=u-root.x,dz=v-root.z,s=spurs[0],length=Math.sqrt(s.l2)
  const along=(dx*s.dx+dz*s.dz)/length,across=(dz*s.dx-dx*s.dz)/length
  const d=hypot(.71*along,across+.13*sin(3*along))
  const shelf=.46*ease((1.91-d)/1.44)+.31*ease((1.12-d)/.47)+.23*ease((.63-d)/.28)
  crest=max(crest,peak*shelf*ease((2.32-hypot(u-a.x,v-a.z))/.99))
 }
 for(const {p,dx,dz,len,bend,saddle} of links){
  const k=max(0,min(1,((u-p.x)*dx+(v-p.z)*dz)/len)),s=sin(Math.PI*k)
  const d=hypot(u-p.x-k*dx*len+dz*bend*s,v-p.z-k*dz*len-dx*bend*s)
  crest=max(crest,saddle*(.61*ease((1.49-d)/1.02)+.39*ease((.87-d)/.49)))
 }
 const cracks=.117*noise(x*4,z*4)+.053*sin(13*u+5*v)+.19*noise(2*x,2*z)
 return max(h,crest+cracks*ease(crest/.55))
}

// L’humus, les pans de roche fracturés et l’estran partagent leurs sommets.
export const headland=f=>f===0?1:f===8?.59:f===1?.49:f===11?.36:0
export function cliffProfile(a,noise){
 const [x,h,z]=a.land41
 const fault=noise(5*x,5*z),cut=noise(2.5*x,2.5*z)
 const width=ease((h+.03)/.43)*(.79+.49*cut+.4*fault)
 function bed(t,w){
  const r=width*w
  return [x+a.nx*r,h-(h+.092)*t,z+a.nz*r]
 }
 return [[x,h,z],bed(.043+.035*fault,.014),bed(.17+cut*.115,.039),bed(.42+.33*fault,.017),
  bed(.51+.33*fault,.111),bed(.81+.22*cut,.145),bed(1,.24)]
}
const pink=['778140','bd937b','b3806e','c5957e','aa796d','675a5c']
const dark=['677232','a58170','87645f','947068','77585a','514953']
const quartz=['8e864e','c79c84','c39583','e0bda1','bc907e','716469']
export function cliffColors(x,z,noise){
 const vein=noise(x*3,z*3)+.45*noise(x*8,z*8)
 return vein<-.16?dark:vein>.16?quartz:pink
}

export const opalGrass=[
 ['84b862','8ab964','79b363'],['94af52','a1b25a','90ac54'],
 ['96a15e','a8a75d','ad9956'],['d4e4e6','dbeae7','cbdcdb']]
export const opalSoils=[
 ['5c966e','739552','aa6949','a4c4bf'],['908061','957259','a26b47','c2cece'],
 ['f4dbae','f6e1bb','eacc9c','e5ddcb'],['86b465','8da857','be954c','d5e5e6'],
 ['68b463','81b955','92a653','d1e4dc']]
const granite=['996f65','b38472','c49a85','d5ad91','b58679']
const heath=['82964a','8e913e','a47d46','dce7e7']
export function opalSurface(x,y,z,slope,j,season,h,noise){
 if(y<.075)return season===3?h:j<.45?'dfc59e':'ead4ad'
 if(y<.27&&slope<.079)return h
 const vein=noise(2.14*x,2.14*z)
 if(slope>.081+vein*.043||y>.81+.27*vein&&slope>.032){
  return granite[min(4,floor(1.95+1.38*sin(12*y+2*x-z)+j*.96))]
 }
 return season!==3&&vein>.16&&y>.4?season===2?'9a624d':'956572':heath[season]
}

// Chaque élément est assemblé une fois puis instancié par le moteur.
export function registerOpal(model,shape,timber,T){
 // Trois dalles inclinées, fendues dans la masse. Surfaces planes émoussées.
 for(let i=0;i<3;i++)model('Bloc39Opale'+i,(box,cyl,roof,put)=>{
  function slab(col,x,y,z,w,h,d,angle){
   const g=new T.DodecahedronGeometry(1),p=g.attributes.position
   for(let j=0;j<p.count;j++){
    const u=p.getX(j),v=p.getY(j),a=p.getZ(j)
    p.setXYZ(j,w*(u+.12*v),h*(max(-.78,min(.71,v))+.06*a),d*a)
   }
   put(g,col,x,y,z,0,.19*i,angle)
  }
  const tilt=[-.26,.14,.29][i]
  slab('815e59',0,.02,0,.37,.31,.32,tilt)
  slab(i===1?'c49583':'b58371',-.042,.265,0,.34,.19,.3,tilt)
  if(i===1)slab('e4c4a0',-.079,.397,.01,.294,.034,.25,tilt)
  slab(i===2?'bd9386':'cfa188',i===0?.025:-.092,.418,.02,.32-.035*i,.11+i*.106,.258,tilt)
  slab('9d7769',.23,.091,.11,.185,.213,.18,-.24)
 })
 for(const far of [false,true])model('Bois35PinMaritimeOpale'+(far?'#far':''),(box,cyl,roof,put)=>{
  const elbow=[.043,.255,0],tip=[.246,.486,.007]
  timber(put,[0,-.071,0],elbow,.062,.041,'604435')
  timber(put,elbow,tip,.041,.018,'715039')
  if(!far){
   timber(put,elbow,[.31,.328,.016],.024,.012,'604336')
   timber(put,[.144,.356,0],[.083,.511,-.035],.023,.01,'674337')
   timber(put,tip,[.41,.532,-.021],.019,.009,'674337')
   shape(put,'244c39',.34,.374,.03,.203,.091,.156,.03,.097)
   shape(put,'426c43',.415,.407,.057,.168,.084,.144,.032,.124)
  }
  shape(put,'234d41',.25,.506,0,.361,.112,.233,.02,.072)
  shape(put,'32664d',.117,.556,-.032,.201,.106,.183,.053,.138)
  shape(put,'497d52',.333,.593,.018,.253,.086,.165,.027,.039)
  if(!far)shape(put,'74934a',.429,.629,.008,.162,.051,.126,.118,-.069)
 })
 model('Muret310Opale',(box,cyl,roof,put)=>{
  box('776058',0,.021,0,.272,.136,.111)
  for(let i=0;i<3;i++){
   box(['b3957f','978279','c2a887'][i],(i-1)*.091,.066,0,.086,.066,.132,.066*sin(i),.053*i)
  }
  box('bc9b83',-.061,.131,0,.143,.064,.115,.049)
  box('997c72',.076,.125,0,.114,.065,.124,-.026)
  shape(put,'728041',0,.159,0,.147,.033,.074,.03,-.034)
 })
 for(let i=0;i<2;i++)model(i?'SalicorneOpale':'ArmerieOpale',(box,cyl,roof,put)=>{
  shape(put,i?'779242':'55743c',0,.034,0,.114,.068,.094)
  for(let j=0;j<6;j++){
   const x=.072*cos(2.4*j),z=.078*sin(2.4*j),y=.092+.041*sin(3.1*j+1)
   if(!i)timber(put,[x*.8,.02,z],[x,y,z],.005,.004,'66752d',3)
   shape(put,i?j%2?'b8492e':'ce7331':j%2?'f98eae':'f4b8c5',x,y,z,.027,i?.075:.03,.028,j,.17)
  }
 })
}

// Deux talus ajourés. La barrière s’ouvre sur les chemins existants et
// ne coupe pas un troupeau en deux dès que les prés se rejoignent.
export function bocage(t,hash,onPath,place,win){
 const phase=hash(218)*6
 for(let i=0;i<34;i++){
  const a=i*Math.PI/17+.14*phase
  const r=1.45+.096*sin(a*3+phase)+.067*cos(4*a+phase)+.036*sin(a+phase)
  const dx=r*cos(a),dz=r*sin(a),x=t.x+dx,z=t.z+dz
  if(i%17<2||t.H(x,z)<.094||onPath(x,z))continue
  if(t.near37.some(v=>v.f===11&&(v.x-t.x)*dx+(v.z-t.z)*dz>3.9))continue
  const tangent=Math.atan2(.288*cos(a*3+phase)-.268*sin(4*a+phase)+.036*cos(a+phase),r)
  place('Muret310Opale',x,z,.99+.083*hash(i+910),-a-Math.PI/2+tangent,-.019)
  if(win||sin(a*4+phase)<-.29)continue
  const u=x+.127*cos(a),v=z+.127*sin(a)
  if(t.H(u,v)>.082&&!onPath(u,v))place(i%4?'ArmerieOpale':'Ajonc37',u,v,.72+.45*hash(210+i),i)
 }
}
