// Les figurines regardent vers +X, les pieds ou la ligne de flottaison sont à Y=0.
// Une peau par animal et un seul matériau. Les maillages sont partagés entre les
// îles, les squelettes restent indépendants. Aucun atlas de texture à charger.
import * as T from '../../vendor/three.module.min.js'

const {sin,cos,hypot,max,PI}=Math
const TAU=2*PI,sides=[-1,1]
const ivory='ffeed0',snow='fff7e6',ink='25232a',sepia='5e3b2b',gold='f6b139',rose='d88e80',rust='b5542d'
const skins=new Map(),marks=new Map()
const clay=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const gem=new T.OctahedronGeometry(),round=new T.IcosahedronGeometry(),soft=new T.DodecahedronGeometry()
const pigment=new Map()
function paint(hex){
 if(!pigment.has(hex))pigment.set(hex,new T.Color('#'+hex.replace(/^#/,'')))
 return pigment.get(hex)
}
const lengths={
 fox:.48,deer:.56,rabbit:.29,seal:.52,otter:.48,puffin:.29,ray:.64,crane:.55,panda:.43,
 pheasant:.56,leopard:.6,goat:.42,vulture:.48,lynx:.43,salamander:.34,eagle:.5,kingfisher:.29,
 beaver:.39,turtle:.35,moose:.63,frog:.24,duck:.31,bear:.54,owl:.28,chicken:.26,horse:.56,
 cow:.51,whale:1.6,fish:.33,butterfly:.2,squirrel:.32,boar:.42,hedgehog:.27,gull:.33,
 swallow:.33,cat:.31,heron:.48,dolphin:.93,bat:.22,bee:.18,penguin:.28,sheep:.33
}
const birds=new Set('puffin crane pheasant vulture eagle kingfisher duck owl chicken gull swallow heron penguin'.split(' '))
const ocean=new Set('whale dolphin fish ray'.split(' '))
const flyers=new Set('butterfly bee bat'.split(' '))

// Coordonnées de repos dans le même repère. Deux niveaux de détail gardent les
// mêmes centres d’articulation et la même enveloppe pendant un rapprochement.
function sculpt(near){
 const pos=[],col=[],joint=[],weight=[],pivots=[]
 const tmp=new T.Vector3(),rot=new T.Quaternion(),flat=new T.Euler(),north=new T.Vector3(0,1,0)
 function pivot(name,x,y,z,parent=0){
  pivots.push({name,x,y,z,parent})
  return pivots.length-1
 }
 function vertex(n,c,x,y,z){
  pos.push(x,y,z);col.push(c.r,c.g,c.b);joint.push(n,0,0,0);weight.push(1,0,0,0)
 }
 function oval(n,color,x,y,z,a,b,d,tilt=0,roll=0,yaw=0){
  const c=paint(color)
  const shape=(near?max(a,b,d)>.32?soft:round:max(a,b,d)>.43?round:gem).attributes.position
  rot.setFromEuler(flat.set(roll,yaw,tilt,'YXZ'))
  for(let i=0;i<shape.count;i++){
   tmp.set(a*shape.getX(i),b*shape.getY(i),d*shape.getZ(i)).applyQuaternion(rot)
   vertex(n,c,tmp.x+x,tmp.y+y,tmp.z+z)
  }
 }
 // Tubes effilés et aplatis. Les sommets rencontrent exactement les pivots.
 function shaft(n,color,a,b,r,s=r,flat=1){
  const d=tmp.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
  rot.setFromUnitVectors(north,d)
  const c=paint(color),m=near?6:4
  function at(i,end){
   const t=i*TAU/m,k=end?s:r,p=end?b:a
   tmp.set(k*cos(t),0,k*sin(t)*flat).applyQuaternion(rot)
   vertex(n,c,p[0]+tmp.x,p[1]+tmp.y,p[2]+tmp.z)
  }
  for(let i=0;i<m;i++){
   at(i,0);at(i,1);at(i+1,0)
   if(s>0){at(i+1,0);at(i,1);at(i+1,1)}
  }
 }
 function triangle(n,h,a,b,c){
  const tone=paint(h)
  vertex(n,tone,...a);vertex(n,tone,...b);vertex(n,tone,...c)
 }
 function eye(n,x,y,z,k,side){
  oval(n,'171920',x,y,z*side,k,k*1.1,k)
  if(near)oval(n,'fff8de',x+k*.47,y+k*.48,side*(z+k*.57),k*.31,k*.31,k*.31)
 }
 function build(bones=true){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  if(bones){
   geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(joint,4))
   geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weight,4))
  }
  geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere()
  return {geo,pivots}
 }
 return {near,pivot,oval,shaft,triangle,eye,build}
}

function mammal(sp,young,{near,pivot,oval,shaft,eye}){
 const {id,type:t}=sp
 const mist=id==='miststag',ibex=id==='ibex',flower=id==='flowerhare',ram=id==='mouflon'
 const fox=t==='fox',fennec=id==='fennec',deer=t==='deer',elk=t==='moose',goat=t==='goat'
 const hoof=deer||elk||goat||t==='cow'||t==='horse'||t==='sheep'
 const hare=t==='rabbit',panda=t==='panda',cat=t==='cat'||t==='lynx'||t==='leopard'
 const bear=t==='bear',boar=t==='boar',hedge=t==='hedgehog',squirrel=t==='squirrel',beaver=t==='beaver',otter=t==='otter'
 const stout=boar||bear||beaver||hedge||panda||t==='cow'||t==='sheep'
 const fur=sp.color||'b67341',pale=otter?'f3e5cd':boar?'c79464':ivory
 const boots=panda||fox||hoof||boar||squirrel?ink:bear?sepia:fur
 const leg=hoof?(goat?.87:t==='sheep'?.78:1.11):otter||hedge?.45:hare?.6:stout?.71:.74
 const chest=stout?.57:otter?.34:hare?.49:.415,wide=stout?.48:otter?.295:.36
 const y=leg+.09,h=young?1.18:1
 const body=pivot('body',0,y,0),neck=pivot('neck',.54,y+.11,0)
 const rise=hoof?(deer||elk||t==='horse'?.81:.38):hare?.47:boar||hedge?.06:.32
 const x=hare?.73:hedge?.85:1.02,hy=y+rise
 const head=pivot('head',x,hy,0,neck)
 const r=(hare||panda||bear?.453:boar?.376:hedge?.286:.341)*h
 oval(body,fur,-.09,y,0,hare?.84:otter?1.11:1.02,chest,wide)
 oval(body,fur,-.57,y+.018,0,.512,chest*1.04,wide*.99)
 oval(body,panda?ink:fur,.52,y,0,.485,chest*1.04,wide*1.02)
 if(!boar&&!hedge)oval(body,otter||fox||hare||deer||cat?pale:fur,.11,y-.19,0,.72,chest*.71,wide*.86)
 oval(neck,fur,(x+.51)/2,y+rise*.54,0,.335,.315+rise*.355,.306,-Math.atan2(x-.56,rise+.07))
 if(t==='horse')oval(neck,sepia,.584,y+.539,0,.189,.57,.24,-.41)
 if(fox||panda||hare||otter||deer)oval(neck,pale,x-.077,hy-.241,0,.248,.347,.26,-.4)
 oval(head,fur,x,hy,0,r*1.04,r,r)
 if(mist){
  oval(neck,'d6c6a9',x-.232,hy-.352,0,.309,.475,.308,-.28)
  for(let i=0;i<5;i++)shaft(neck,i%2?'f4e3bf':'baa38a',[x-.163,hy-.194,(i-2)*.091],[x-.137,hy-.843+.159*Math.abs(i-2),(i-2)*.064],.119,0)
 }
 if(goat)shaft(head,ibex?ink:sepia,[x+.221,hy-.175,0],[x+.123,hy-(ibex?.72:.528),0],.159,0)
 if(flower)for(let i=0;i<6;i++){
  const a=i*TAU/6
  oval(head,i%2?'f18785':'fff0cd',x+.161+.156*cos(a),hy+r*.809+.073*sin(a),.077+.144*sin(a),.098,.089,.092)
 }
 if(fox&&!fennec)oval(head,ivory,x+.136,hy+.121,0,.156,.272,.072,-.54)

 const long=fox||deer||elk||boar||hoof||hedge
 const length=(long?elk?.62:.471:cat?.26:.314)*h
 const muzzle=boar||t==='cow'?rose:elk||t==='horse'?sepia:bear||hedge?'c58d5b':pale
 oval(head,muzzle,x+length*.72,hy-.106,0,length*.75,r*.522,r*.68,long?-.29:-.16)
 oval(head,boar?'c7836e':hare?rose:ink,x+length*1.35,hy-(long?.17:.11),0,boar?.094:.072,boar?.138:.059,boar?.152:.087)
 for(const s of sides){
  if(panda){
   oval(head,ivory,x+.136,hy+.014,s*r*.707,.252,.285,.134,-.5)
   oval(head,sepia,x+.19,hy-.006,s*r*.85,.13,.177,.083,-.5)
  }
  if(fox||cat)oval(head,ivory,x+.123,hy-.098,s*r*.654,.213,.147,.122,.27)
  eye(head,x+r*.643,hy+.039,r*(panda?.921:.645),.061*h,s)
  if(!hedge&&!otter){
   const ear=pivot('ear'+s,x-.079,hy+r*.6,s*r*.565,head)
   const size=hare?.76:fennec?.684:fox||cat?.37:hoof?.287:.165
   if(fox||cat||hare||hoof||boar){
    const base=[x-.09,hy+r*.605,s*r*.593],tip=[x-(hare?.3:.194),hy+r*.59+size,s*(r*.69+size*.22)]
    const radius=fennec?.218:hare?.162:fox?.161:.13
    shaft(ear,fox&&!fennec?ink:fur,base,tip,radius,hare?.052:0,.74)
    if(near||hare||fennec)shaft(ear,rose,[base[0]+radius*.73,base[1]+.021,base[2]],tip,radius*.48,0,.62)
    if(t==='lynx')shaft(ear,ink,tip,[tip[0]-.092,tip[1]+.195,tip[2]],.036,0)
   }else{
    oval(ear,panda?ivory:fur,x-.09,hy+r*.81,s*r*.69,.144,size,.121)
    if(near)oval(ear,sepia,x-.014,hy+r*.83,s*r*.73,.071,.089,.073)
   }
  }
  if(!young&&(deer||elk||goat||t==='cow')){
   let start=[x-.134,hy+r*.774,s*.151],horn=goat?'ad8152':'ecd299'
   const count=ram?10:goat?6:t==='cow'?2:mist?6:4
   for(let i=1;i<=count;i++){
    const a=PI*(ram?1.54:ibex?.76:.68)*i/count
    const end=goat?[x-.105-(ram?.324:ibex?.51:.266)*(1-cos(a)),hy+r*.82+(ram?.47:ibex?.921:.49)*sin(a),s*(.169+.043*i)]:
      [x-.117-.101*i,hy+r*.66+i*(mist?.172:deer?.189:.161),s*(.164+i*(elk?.171:mist?.149:.114))]
    shaft(head,horn,start,end,goat?(ibex||ram?.157:.096)-.008*i:.064,i===count?0:goat?(ibex||ram?.153:.092)-.008*i:.056)
    if(ibex&&near)oval(head,'805236',...start,.154-.008*i,.104,.144-.008*i)
    if((deer||elk)&&i>1){
     if(elk)oval(head,horn,...start,.233,.097,.276,.26,-s*.55)
     shaft(head,horn,start,[start[0]+(mist?.337:.246),start[1]+.247,start[2]+s*.054],.083,0)
     if(mist&&i>2)shaft(head,horn,start,[start[0]-.374,start[1]+.292,start[2]+s*.063],.071,0)
    }
    start=end
   }
  }
  if(!young&&boar)shaft(head,ivory,[x+.314,hy-.23,s*.207],[x+.443,hy+.048,s*.253],.071,0)
  if(t==='lynx')oval(head,ivory,x-.026,hy-.141,s*.267,.215,.21,.177,-.55)
  if(near&&(cat||otter||panda||hare||fox))for(let i=0;i<3;i++)
   shaft(head,pale,[x+.205,hy-.12,s*.115],[x+.29,hy-.045-.087*i,s*.44],.009,0)
  if(t==='cow'||t==='sheep'||ram)for(let i=0;i<4;i++)
   oval(body,t==='cow'?(i%2?'774229':ink):snow,-.75+.39*i,y+.18*sin(2.5*i),s*(ram?.271:.371),.291,.312,.116)
  if(t==='leopard'||deer&&!mist||t==='lynx'||young&&boar){
   const spot=t==='leopard'||t==='lynx'?'4d403a':ivory
   for(let i=0;i<(near?16:6);i++){
    const u=i*.622%1.53-.846,a=i*2.39
    oval(body,spot,u,y+chest*.905*cos(a),s*wide*(.84-.459*cos(a)**2),.071,.058,.069)
   }
  }
  for(const f of [-1,1]){
   const px=f*.574,pz=s*wide*.62,sign=f===1?-1:1,mid=leg*.51
   const hip=pivot('hip'+f+':'+s,px,leg,pz)
   const joint=[px+sign*.115,mid,pz]
   const knee=pivot('knee'+f+':'+s,...joint,hip)
   const thick=hoof?.124:stout?.185:.139
   shaft(hip,panda?ink:fur,[px,leg+.085,pz],joint,thick*1.27,thick*.69)
   oval(hip,panda?ink:fur,px,leg*.8,pz,hare&&f<0?.294:thick*1.34,leg*.379,thick*1.29,-sign*.29)
   shaft(knee,boots,joint,[px,.09,pz],thick*.681,thick*.55)
   oval(knee,hoof?ink:boots,px+.044,.078,pz,hare?.205:.133,.095,thick*.785)
  }
 }
 if(hedge)for(let i=0;i<(near?63:25);i++){
  const a=i*2.4,u=(i*.382%1)*1.44-.86
  const p=[u,y+chest*.82*absCos(a),wide*.83*sin(a)]
  shaft(body,i%3?'795137':'be9562',p,[p[0]-.184,p[1]+.269*absCos(a),p[2]+.209*sin(a)],.133,0)
 }
 const tail=pivot('tail',-.85,y+.118,0)
 if(squirrel){
  oval(tail,fur,-1.06,y+.66,0,.353,.821,.267,.25)
  oval(tail,fur,-.824,y+1.273,0,.434,.265,.239,-.28)
 }else if(hare||bear||t==='lynx'||goat||hedge||deer||elk||t==='sheep'){
  if(!hedge)oval(tail,hare||deer?ivory:fur,-1.014,y+.08,0,.218,.204,.184)
 }else if(beaver)oval(tail,sepia,-1.433,y-.188,0,.664,.089,.281,.415)
 else{
  const raccoon=panda||t==='leopard',bush=fox||panda||t==='horse'
  const n=7
  let a=[-.79,y+.139,0]
  for(let j=1;j<=n;j++){
   const k=j/n,flow=t==='horse'||t==='cow'||boar
   const b=[-.79-k*(flow?.45:1.302),y+.139+(flow?-leg*.92*k:cat?.528*k-.203*sin(k*PI):-.38*sin(k*2.18)),.156*k*k]
   const width=bush?.214:cat?.084:otter?.181:.06
   const shade=fox&&j>5?ivory:raccoon&&j%2?(panda?'763829':ink):flow?sepia:fur
   shaft(tail,shade,a,b,width*(1-.44*k),j===n?0:width*(1-.44*(k+1/n)))
   a=b
  }
 }
}
const absCos=a=>Math.abs(cos(a))

function bird(sp,young,{near,pivot,oval,shaft,eye}){
 const {id,type:t}=sp
 const crane=t==='crane',tall=crane||t==='heron',owl=t==='owl',hen=t==='chicken',duck=t==='duck'
 const penguin=t==='penguin',puff=t==='puffin',upright=owl||penguin||puff
 const swallow=t==='swallow',king=t==='kingfisher',gull=t==='gull',eagle=t==='eagle',vulture=t==='vulture',pheasant=t==='pheasant'
 const plume=young&&(duck||hen)?'f4c655':sp.color
 const y=tall?1.56:duck?.128:upright?.828:.64
 const body=pivot('body',0,y,0),neck=pivot('neck',.35,y+.119,0)
 const r=(owl?.554:penguin||puff?.428:tall?.273:.336)*(young?1.19:1)
 const x=upright?.145:king?.504:tall?.883:.696,hy=y+(upright?.774:tall?1.415:vulture?.84:hen||pheasant?.683:.437)
 const head=pivot('head',x,hy,0,neck)
 const mantle=vulture?'95613a':puff||penguin?ink:duck&&!young?'996d4e':plume
 const breast=puff||penguin||owl||eagle||gull||crane||duck&&!young?ivory:king?'df8031':swallow?'ffceae':plume
 const cap=duck&&!young?'145952':pheasant?'166a58':eagle||vulture||gull?ivory:penguin||puff?ink:plume
 const feet=tall||owl?sepia:gold
 oval(body,mantle,0,y,0,upright?.561:.838,upright?.788:.492,.461,upright?-.08:.17)
 oval(body,breast,upright?.202:.14,y-.106,0,upright?.433:.761,upright?.616:.462,.41,.13)
 if(tall||vulture){
  const elbow=[.351,hy-.416,0],c=vulture?'e7ba94':crane?ivory:'abc2bf'
  shaft(neck,c,[.42,y+.061,0],elbow,.243,.134)
  shaft(neck,c,elbow,[x,hy,0],.136,.174)
  oval(neck,c,...elbow,.142,.159,.133)
  if(vulture)oval(neck,ivory,.361,y+.338,0,.391,.216,.34)
 }else if(!upright){
  oval(neck,hen?plume:duck?ivory:mantle,.524,y+.247,0,.275,.419,.27,-.434)
 }
 oval(head,cap,x,hy,0,r,r*.973,r)
 if(crane||hen&&!young)oval(head,'d23d29',x-.053,hy+r*.844,0,r*.742,crane?.069:.192,.094)
 if(hen&&!young)oval(head,rust,x+.205,hy-.268,0,.103,.182,.088)
 if(king||t==='heron')shaft(head,ink,[x-.139,hy+.144,0],[x-.689,hy+.24,0],.112,0)
 const beak=tall?.791:king?.684:duck?.444:puff?.402:eagle||vulture?.333:.274
 const tint=duck||hen||gull||eagle||tall||owl||penguin?gold:puff?'ec5229':ink
 if(duck||puff){
  oval(head,tint,x+r*.888+beak*.378,hy-.084,0,beak*.766,puff?.238:.082,.176,puff?-.262:0)
  if(puff)oval(head,gold,x+.436,hy-.067,0,.062,.243,.187,.417)
 }else{
  shaft(head,tint,[x+r*.706,hy-.05,0],[x+r*.816+beak,hy-(eagle||vulture?.177:.086),0],owl?.153:.12,0,.78)
  if(eagle||vulture)shaft(head,tint,[x+r*.816+beak*.77,hy-.126,0],[x+r*.816+beak*.79,hy-.292,0],.063,0)
 }
 for(const s of sides){
  if(owl||puff){
   oval(head,ivory,x+r*.568,hy+.01,r*s*.55,r*.505,r*.706,r*.573)
   if(owl){
    shaft(head,plume,[x-.056,hy+r*.694,s*.262],[x-.162,hy+r*1.36,s*.526],.175,0)
    oval(head,gold,x+r*.926,hy+.037,s*.274,.152,.151,.158)
   }
  }
  if(pheasant)oval(head,'e43d37',x+.087,hy+.049,s*.251,.186,.155,.091)
  if(penguin)oval(head,'eeb850',x+.023,hy-.136,s*.335,.161,.147,.086)
  eye(head,x+r*(owl?1.105:puff?.799:.502),hy+.041,owl?.259:r*(puff?.91:.769),owl?.102:.059,s)
  if(crane||king||t==='heron')shaft(head,ink,[x+.157,hy+.02,s*r*.798],[x-.305,hy-.047,s*r*.697],.053,.026)
  if(id==='starowl'){
   for(let j=0;j<4;j++)oval(body,gold,.532,y-.342+j*.175,s*.22,.056,.068,.051)
   oval(head,gold,x+.46,hy+.373,0,.056,.114,.05)
  }
  const hip=pivot('hip1:'+s,0,y-.139,s*.191)
  const knee=pivot('knee1:'+s,-.078,(y-.18)*.43,s*.191,hip)
  if(!duck){
   const joint=[-.078,(y-.18)*.43,s*.191],foot=[.039,.063,s*.191]
   shaft(hip,feet,[.039,y-.11,s*.191],joint,tall?.044:.09,.046)
   shaft(knee,feet,joint,foot,.045,.041)
   oval(knee,feet,.112,.055,s*.192,.184,.064,.115)
   if(near)for(const d of sides)shaft(knee,feet,foot,[.294,.037,s*.192+d*.09],.037,.012)
  }
  // Deux rémiges articulées au poignet. Les plumes externes se séparent au vol.
  const wing=pivot('wing'+s,.046,y+.198,s*.311)
  const reach=owl?1.22:penguin?.739:eagle||vulture||tall?1.864:hen||puff||king?.82:1.298
  const wrist=pivot('wrist'+s,-.097,y+.179,s*(.314+reach*.51),wing)
  const shade=puff||penguin?ink:eagle?'4d3529':vulture?'6b432a':gull?'9babbd':mantle
  oval(wing,shade,-.093,y+.192,s*(.291+reach*.281),.431,.14,.319*reach)
  const count=near?7:4
  for(let i=0;i<count;i++){
   const k=i/(count-1),a=[.242-.66*k,y+.181-.024*k,s*(.312+reach*.408)]
   const end=[a[0]-.216-.426*k,y+.166+.096*k,s*(.31+reach*(1.12-.32*k))]
   const feather=i===0||i===count-1||gull&&i<3?ink:i%2||penguin||puff?shade:plume
   oval(wrist,feather,(a[0]+end[0])*.5,(a[1]+end[1])*.5,(a[2]+end[2])*.5,near?.132:.194,.061,.581*hypot(a[0]-end[0],a[2]-end[2]),0,0,s*Math.atan2(end[0]-a[0],Math.abs(end[2]-a[2])))
  }
  if(near||duck||pheasant){
   for(let j=0;j<4;j++)oval(wing,duck?'4873a0':pheasant?'b58538':shade,-.26+.127*j,y+.286,s*(.29+reach*.387),.084,.042,.181)
  }
 }
 const tail=pivot('tail',-.48,y,0)
 for(let i=-2;i<=2;i++){
  const len=pheasant?1.914:hen?.625:swallow?.557+Math.abs(i)*.391:upright?.364:.774
  const point=[-.431-len,y+(hen?.591:upright?-.366:.141),i*(swallow?.21:.136)]
  const dark=pheasant?(i%2?gold:ink):swallow&&id==='copperwing'?rust:mantle
  oval(tail,dark,-.41-len*.5,(y+point[1])*.5,i*.068,.625*hypot(len,point[1]-y),.061,swallow?.047:.121,Math.atan2(y-point[1],len),0,.169*i/len)
 }
}

function aquatic(sp,young,{near,pivot,oval,shaft,eye}){
 const {type:t,id}=sp,ray=t==='ray',seal=t==='seal',whale=t==='whale',fish=t==='fish'
 const tint=sp.color,y=seal?.201:fish?-.018:ray?.004:-.055
 const body=pivot('body',0,y,0),head=pivot('head',.69,y,0)
 const r=young?1.17:1
 const w=whale?.492:fish?.313:ray?.51:.371
 oval(body,tint,0,y,0,1.221,ray?.172:w,w)
 oval(body,ivory,.146,y-w*.318,0,1.01,ray?.095:w*.793,w*.915)
 if(!ray){
  const x=seal?1.003:.846,h=y+(seal?.313:.085)
  oval(head,tint,x,h,0,(whale?.708:.522)*r,w*r,w*r)
  if(seal){
   oval(head,ivory,x+.319,h-.09,0,.219,.155,.235)
   oval(head,ink,x+.49,h-.031,0,.092,.057,.086)
   for(let i=0;i<(near?23:9);i++){
    const a=2.398*i,z=.327*sin(a),v=.323*cos(a)
    oval(body,i%3?'596367':ivory,(i%7-3)*.199,y+v,z,.097,.063,.071)
   }
  }else if(t==='dolphin')oval(head,tint,1.303,h-.104,0,.439,.088,.128)
  if(id==='koi')for(let i=0;i<4;i++)oval(body,i===2?ink:snow,.514-.435*i,y+.19,0,.148,.154,.212)
  if(whale)for(const d of sides)oval(body,'3c576a',.598,y+.424,d*.096,.102,.069,.061)
  if(!seal)shaft(body,tint,[-.149,y+.092,0],[-.51,y+w+.229,0],.212,0,.33)
  if(id==='moonfish')for(let i=0;i<5;i++)
   oval(body,'ffedab',.611-i*.237,y+.246,0,.084,.085,.094)
  for(const s of sides){
   eye(head,x+.206,h+.091,w*r*.771,fish?.073:.056,s)
   if(seal&&near)for(let i=-1;i<=1;i++)shaft(head,ivory,[x+.363,h-.093,.187*s],[x+.48,h-.102+i*.097,.415*s],.012,0)
  }
 }
 for(const s of sides){
  const wing=pivot('wing'+s,.081,y,s*w*.571)
  if(ray){
   shaft(wing,tint,[.01,y,s*.183],[-.246,y+.089,s*1.482],.69,0,.161)
   oval(wing,tint,.089,y,s*.484,.69,.129,.441)
   for(let i=0;i<(near?7:3);i++)oval(wing,ivory,.252*cos(2.4*i),y+.113,s*(.35+.073*i),.054,.031,.053)
   eye(body,.672,y+.121,.171,.071,s)
  }else oval(wing,tint,-.019,y-.103,s*w*1.35,.206,.078,w*.833,0,.305*s,s*-.781)
 }
 const tail=pivot('tail',-.597,y,0),fluke=pivot('fluke',-1.339,y,0,tail)
 shaft(tail,tint,[-.537,y,0],[ray?-2.07:-1.494,y,0],ray?.096:w*.848,ray?.009:.123)
 if(!ray)for(const s of sides){
  if(fish)oval(fluke,tint,-1.493,y+s*.157,0,.344,.165,.075,-s*.574)
  else oval(fluke,seal?ink:tint,-1.549,y,s*.305,.252,.084,.46,0,.082*s,.639*s)
 }
}

function small(sp,young,{near,pivot,oval,shaft,eye,triangle}){
 const t=sp.type,turtle=t==='turtle',frog=t==='frog',bug=flyers.has(t),bat=t==='bat',bee=t==='bee'
 const y=bug?.231:frog?.294:.225,coat=t==='salamander'?'343839':sp.color
 const body=pivot('body',0,y,0),head=pivot('head',.581,y,0),tail=pivot('tail',-.493,y,0)
 oval(body,coat,0,y,0,bug?.669:.856,turtle?.409:bug?.19:.241,turtle?.633:bug?.195:frog?.472:.286)
 oval(head,coat,.733,y+.059,0,.341,frog?.244:.216,frog?.426:.249)
 if(turtle){
  oval(body,'536f4b',-.071,y+.12,0,.887,.449,.688)
  for(let j=0;j<7;j++){
   const a=j*PI/3,k=j===6?0:1
   oval(body,j%2?'c4a760':coat,-.067+.511*k*cos(a),y+.532-.124*k,.392*k*sin(a),.281,.119,.232)
  }
 }else if(bee)for(let i=0;i<3;i++)oval(body,ink,-.372+i*.229,y,0,.069,.203,.207)
 else if(!bug&&!frog){
  shaft(tail,coat,[-.45,y,0],[-1.631,y*.36,0],.251,0)
  for(let i=0;i<11;i++)oval(body,sp.color,-.64+.132*i,y+.189,.113*sin(i*2.39),.104,.056,.074)
 }
 for(const s of sides){
  if(frog)oval(head,coat,.798,y+.232,.263*s,.172,.181,.137)
  eye(head,.884,y+(frog?.275:.11),frog?.346:.199,.077,s)
  if(bug){
   if(bat)shaft(head,'714a48',[.671,y+.176,s*.166],[.614,y+.497,s*.173],.116,0)
   else shaft(head,ink,[.781,y+.124,s*.118],[1.121,y+.45,s*.31],.029,.012)
   const wing=pivot('wing'+s,0,y+.058,s*.085)
   if(bat){
    const elbow=[.432,y+.229,s*.676]
    const shoulder=[.117,y+.024,s*.118],base=[-.552,y+.048,s*.128]
    let prev=base
    triangle(wing,coat,shoulder,elbow,base)
    for(let i=0;i<5;i++){
     const finger=[-.916+.251*i,y+.02+.037*i,s*(.483+.359*i)]
     const mid=[(finger[0]+prev[0])/2+.105,y+.064,s*(.246+.34*i)]
     triangle(wing,'482d45',elbow,prev,mid)
     triangle(wing,'583e54',elbow,mid,finger)
     shaft(wing,coat,elbow,finger,.033,.014)
     prev=finger
    }
   }else{
    oval(wing,bee?'ebf6e8':ink,.173,y+.082,s*.826,.553,.081,.773,0,0,s*.389)
    oval(wing,bee?'dcecea':ink,-.402,y+.096,s*.596,.372,.088,.556,0,0,-s*.214)
    if(!bee){
     oval(wing,coat,.162,y+.117,s*.81,.459,.084,.641,0,0,s*.389)
     oval(wing,coat,.162,y+.032,s*.81,.459,.084,.641,0,0,s*.389)
     oval(wing,coat,-.367,y+.113,s*.598,.322,.091,.456,0,0,-s*.214)
     if(sp.id==='moonmoth'){
      shaft(wing,coat,[-.54,y+.11,s*.67],[-1.32,y+.09,s*.88],.124,.016)
      oval(wing,gold,-.365,y+.19,s*.64,.151,.044,.154)
      oval(wing,ink,-.372,y+.213,s*.64,.092,.038,.09)
     }
     for(let i=0;i<3;i++)oval(wing,ivory,.272-.233*i,y+.162,s*(1.201-.179*i),.102,.045,.097)
    }
   }
  }else for(const f of sides){
   const x=f*.41,z=s*(turtle?.434:.27),hip=pivot('hip'+f+':'+s,x,y,z)
   const joint=[x-.213,y*.67,z+s*.243],knee=pivot('knee'+f+':'+s,...joint,hip)
   const foot=[x+.173,.05,z+s*(frog?.29:.335)]
   shaft(hip,coat,[x,y,z],joint,frog?.211:.151,.096)
   shaft(knee,coat,joint,foot,.088,.059)
   oval(knee,coat,...foot,.167,.063,.099)
   if(near&&frog)for(let j=-1;j<2;j++)shaft(knee,coat,foot,[foot[0]+.207,.033,foot[2]+j*.134],.037,.013)
  }
 }
}

function skin(sp,young){
 const key=sp.id+'/'+sp.type+'/'+sp.color+'/'+young
 if(!skins.has(key)){
  const t=sp.type
  const carve=birds.has(t)?bird:ocean.has(t)||t==='seal'?aquatic:flyers.has(t)||['salamander','turtle','frog'].includes(t)?small:mammal
  function build(near){
   const kit=sculpt(near)
   carve(sp,young,kit)
   return kit.build()
  }
  const low=build(false)
  const size=low.geo.boundingBox.getSize(new T.Vector3())
  const scale=(lengths[t]||.36)*(young?.624:1)/size.x
  skins.set(key,{...low,scale,detail:()=>build(true).geo})
 }
 return skins.get(key)
}

export function animalArt(sp,young=sp.young===true){
 const type=sp.type,isBird=birds.has(type),flyer=flyers.has(type),water=ocean.has(type)
 const model=skin(sp,young)
 const root=new T.Group(),mesh=new T.SkinnedMesh(model.geo,clay)
 const bones=[],joints={}
 root.name=sp.name||sp.id
 for(const {name,x,y,z,parent} of model.pivots){
  const bone=new T.Bone()
  bone.name=name
  bone.position.set(x,y,z)
  if(bones.length){
   const origin=model.pivots[parent]
   bone.position.sub(origin)
   bones[parent].add(bone)
  }else mesh.add(bone)
  bones.push(bone);joints[name]=bone
 }
 mesh.bind(new T.Skeleton(bones))
 mesh.boundingSphere=model.geo.boundingSphere.clone()
 mesh.boundingSphere.radius*=1.64
 mesh.name=sp.id
 mesh.scale.setScalar(model.scale)
 root.add(mesh)
 const {body,head,tail,neck,fluke}=joints
 const y=body.position.y,breath=young?3.7:2.33,swimFin=type==='fish'||type==='seal'||type==='ray'
 const cycle=type==='whale'?1.31:young?5.67:3.58
 const legs=[],wings=[],ears=[]
 for(const s of sides){
  const wing=joints['wing'+s],wrist=joints['wrist'+s],ear=joints['ear'+s]
  if(wing)wings.push({wing,wrist,s})
  if(ear)ears.push({ear,s})
  for(const f of sides){
   const suffix=f+':'+s,hip=joints['hip'+suffix]
   if(hip)legs.push({hip,knee:joints['knee'+suffix],s,f})
  }
 }
 function move(time,activity='idle',phase=0,near=false){
  mesh.geometry=near?(model.high??=model.detail()):model.geo
  const fly=activity==='fly',walk=activity==='walk',jump=activity==='jump',dive=activity==='dive'
  const swim=activity==='swim'||water||dive
  const u=phase*TAU,arc=sin(PI*phase)
  const gait=walk?time*(young?11.2:8.8):swim?time*cycle:u
  const pulse=sin(time*breath)
  const paddle=swim&&(type==='otter'||type==='beaver'||type==='frog')
  mesh.position.y=paddle?-model.scale*(y-.084):0
  const wingPhase=time*(type==='bee'?47:flyer?19:young?13:type==='eagle'||type==='vulture'?4.64:8.82)
  const soar=type==='vulture'||type==='eagle'?max(.121,.44+.641*sin(.98*time)):1
  const wingBeat=sin(wingPhase)*soar
  body.position.y=y+.013*pulse+(walk?.053*absCos(gait):swim?.049*sin(gait):fly?.047*wingBeat:jump?.088*arc:0)
  body.rotation.z=dive?-.69*sin(u):jump?.285*sin(u):fly?.052*wingBeat:walk?.032*cos(gait*2):.013*pulse
  body.rotation.x=walk?.036*sin(gait):swim?.061*sin(gait):0
  body.rotation.y=swim?.081*cos(gait):0
  if(type==='duck')body.position.y+=fly?.382:0
  const feed=activity==='graze'?arc*(.854+.111*sin(3*u)):0
  if(neck){
   neck.rotation.z=-feed*(isBird?1.32:1.04)+.042*sin(time*1.94)
   neck.rotation.y=.085*sin(time*1.42)
  }
  const gaze=walk?.115:fly||swim?.049:type==='owl'?.92:.36
  head.rotation.y=gaze*sin(time*1.374+.46*sin(time*2.7))
  head.rotation.x=(walk||swim?.036:.094)*cos(time*2.114)
  head.rotation.z=-feed*.436+.068*sin(time*2.41)+(walk?.074*sin(gait):0)
  if(tail){
   const flex=sin((swim?gait:time*3.243)+.413)
   tail.rotation.y=swim?(swimFin?.48:.12)*flex:walk?.251*sin(gait):.213*flex
   tail.rotation.z=swim&&!swimFin?.322*flex:isBird?.157*cos(3.21*time):.104*pulse
   if(fluke){
    const whip=sin(gait-.646)
    fluke.rotation.y=swimFin?.431*whip:0
    fluke.rotation.z=swimFin?0:.399*whip
   }
  }
  for(const {ear,s} of ears){
   ear.rotation.z=-.048-.178*max(0,sin(time*4.8+s))**9-(jump?.498*arc:0)
   ear.rotation.x=s*(.085+.056*pulse)
  }
  for(const {hip,knee,s,f} of legs){
   const paw=sin(gait)*s*f
   const flex=max(0,cos(gait)*s*f)
   const tucked=fly||swim
   hip.rotation.z=walk?.477*paw:jump?f*.811*arc:tucked?-.978+.181*paw:0
   knee.rotation.z=walk?-.65*flex:jump?-.61*arc:tucked?-.26:0
   hip.rotation.x=(swim?.35:jump?.23*arc:0)*s
  }
  for(const {wing,wrist,s} of wings){
   if(isBird){
    wing.rotation.order='YXZ'
    wing.scale.z=fly?1:type==='penguin'?.271:.398
    wing.rotation.y=s*(fly?-.067+.115*wingBeat:-.384)
    wing.rotation.x=s*(fly?-.182+.652*wingBeat:.993+.03*pulse)
    wing.rotation.z=fly?.086*cos(time*8):-.15
    wrist.scale.x=fly?1:.595
    wrist.rotation.y=s*(fly?-.053:.138)
    wrist.rotation.x=s*(fly?.32*sin(wingPhase-.44)*soar:-.136)
   }else if(flyer){
    wing.rotation.x=-s*(fly?.242+.861*wingBeat:.497+.27*pulse)
    wing.rotation.y=s*.141*sin(3*time)
   }else{
    wing.rotation.x=s*((type==='ray'?.41:.329)*sin(gait+.369)+.088)
    wing.rotation.y=s*(type==='seal'?.41*cos(gait):.067)
   }
  }
 }
 move(0)
 return {root,move,dispose(){mesh.skeleton.dispose()}}
}

// Signes réellement posés sur le sol. Les empreintes vont par deux ou trois,
// les plumes et brindilles gardent une épaisseur même vues de profil.
function traceGeometry(sp){
 const {trace,type,color}=sp
 const {oval,shaft,build}=sculpt(false)
 const disc=(c,x,z,a,b,angle=0,y=.018)=>oval(0,c,x,y,z,a,.013,b,0,0,angle)
 const line=(c,x,z,u,v,r=.022,y=.028)=>shaft(0,c,[x,y,z],[u,y,v],r,r*.64,.716)
 const dark='5c4030',ochre='cb9756',glint='ffdda0'
 if(trace==='plume'||trace==='aile'){
  const feather=(x,z,a)=>{
   for(let j=0;j<10;j++){
    const u=j/9,k=.105*sin(PI*u)+.04
    for(const s of sides){
     const x0=x+u*.932,z0=z+a*u+.079*sin(3*u)
     disc(j>7?ivory:j%3?color:ochre,x0,z0+k*s*.37,.153,k*.695,-s*.54-a,.024)
    }
   }
   line(glint,x-.181,z,x+.938,z+a,.025,.04)
  }
  feather(-.38,trace==='aile'?-.048:-.19,trace==='aile'?-.34:.38)
  if(trace==='aile')feather(-.38,.048,.29)
 }else if(trace==='nid'){
  for(let i=0;i<15;i++){
   const a=i*TAU/15,b=a+1.317
   line(i%3?ochre:sepia,.449*cos(a),.324*sin(a),.454*cos(b),.321*sin(b),.052,.049+.021*(i%3))
  }
  for(let j=0;j<3;j++)oval(0,j?'d9dcbf':'ffe4a8',.146*cos(j*2.1),.072,.107*sin(j*2.1),.109,.112,.088)
 }else if(trace==='branche'){
  line(sepia,-.58,-.114,.449,.102,.056)
  for(const s of sides){
   line(ochre,s*.13,s*.027,.316*s,s*.287,.036)
   disc(s<0?'7b913d':'aaba51',s*.348,s*.277,.183,.076,-.8,.047)
  }
  for(let i=0;i<5;i++)disc(glint,.43+.024*i,.014-.064*i,.058,.045,i)
 }else if(trace==='vague'){
  for(let j=0;j<3;j++)for(let i=0;i<9;i++){
   const a=(i-4)*.281,r=.319+j*.287
   line(j===1?'a6efdf':snow,r*cos(a)-.391,.668*r*sin(a),r*cos(a+.241)-.391,.668*r*sin(a+.241),.034,.043)
  }
 }else{
  for(const s of sides){
   const x=.238*s,z=.088*s
   if(trace==='sabot'){
    for(const k of sides)disc(dark,x,z+k*.105,.213,.086,k*.216)
   }else if(birds.has(type)){
    for(let i=-1;i<=1;i++)line(dark,x-.094,z,x+.228,z+.153*i,.048)
    line(dark,x-.094,z,x-.217,z,.038)
   }else{
    disc(dark,x-.058,z,.136,.152)
    for(let i=0;i<4;i++){
     const a=i*.741-1.11
     disc(dark,x+.15*cos(a),z+.21*sin(a),.079,.051,-a)
    }
   }
   if(trace==='sable')for(let j=0;j<4;j++)disc(glint,x-.16+j*.105,z+.239*s,.058,.044)
  }
 }
 const {geo}=build(false)
 geo.scale(.313,.313,.313)
 geo.computeBoundingBox();geo.computeBoundingSphere()
 return geo
}
export function traceArt(sp){
 const key=sp.trace+'/'+sp.type+'/'+sp.color
 if(!marks.has(key))marks.set(key,traceGeometry(sp))
 const root=new T.Group(),mesh=new T.Mesh(marks.get(key),clay)
 root.name='Trace · '+sp.id
 root.add(mesh)
 function move(time){
  if(sp.trace==='vague'){
   mesh.scale.setScalar(.91+.117*sin(time*2.4))
   mesh.position.y=.006+.005*sin(time*3.68)
  }else if(sp.trace==='plume'||sp.trace==='aile')mesh.rotation.y=.058*sin(time*2.06)
 }
 return {root,move,dispose(){}}
}
