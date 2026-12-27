import {localHome,opalBuilding} from './opal-homes.js'
import {isOpal,isWind} from './regions.js'
import {isGorge} from './gorge-land.js'
import {gorgeBuilding} from './gorge-models.js'
import {windBuilding} from './wind-land.js'
import {windCovers} from './wind-monuments.js'
import {coastline,wildCoast,shoreDistance} from './shoreline.js'
import {shape} from './relic-view.js'
import {survey} from './chapter.js'
import * as T from '../../vendor/three.module.min.js'

const {cos,sin,PI,hypot,min,max,floor}=Math
const TAU=2*PI
const trees=['Bois35PinMaritime#far','Bois35Hetre#far','Bois35Erable#far','Sapin-03','Sapin-01','Bois35Cypres#far']
const meadow=['#8fac55','#98b654','#a6bb5f','#9ca755','#789347']
function coast(a,id){
 return 1+.106*sin(3*a+id)+.075*cos(5*a+id)+.034*sin(9*a)+.027*cos(13*a+id)+.014*sin(22*a)
}
function field(background){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const g=canvas.getContext('2d')
 g.fillStyle=background;g.fillRect(0,0,1024,1024)
 g.setTransform(16,0,0,16,512,512)
 const texture=new T.CanvasTexture(canvas)
 texture.flipY=false
 return {g,texture}
}
function shelf(g,x,z,r,ring){
 g.save();g.translate(x,z)
 g.lineJoin='round'
 g.beginPath()
 for(const [u,v] of ring)g.lineTo(u,v)
 g.closePath()
 for(let j=25;j>=1;j--){
  g.strokeStyle='rgb('+floor(255*(1-j/26)**1.55)+',0,0)'
  g.lineWidth=r*j/24+.055;g.stroke()
 }
 g.fillStyle='red';g.fill();g.restore()
}
export function visibleShores(data,arrival,limit=1,ids=[1,2,3]){
 return ids.map(id=>{
  if(data.memories[id])return 'complete'
  if(data.runs[id]?.moves.length||data.runs[id]?.house)return 'partial'
  if(id===arrival)return 'landfall'
  if(id>limit)return 'fog'
  return data.runs[id]?'wild':'unseen'
 })
}
function localSeed(){
 const key='cent-saisons-2.atlas.coast'
 const next=Math.floor(Math.random()*1e8)+1
 try{
  const saved=Number(localStorage.getItem(key))
  if(Number.isSafeInteger(saved)&&saved>0)return saved
  localStorage.setItem(key,String(next))
 }catch{}
 return next
}
// Faisceau horizontal. La lumière se dissipe sur l’eau sans arête franche.
function lampTextures(){
 const radial=document.createElement('canvas')
 radial.width=radial.height=96
 const g=radial.getContext('2d')
 const glow=g.createRadialGradient(48,48,1,48,48,48)
 for(const [k,c] of [[0,'#fffada'],[.11,'#ffec9ad9'],[.31,'#ffcc6c6b'],[.62,'#ffc55425'],[1,'#ffb84000']])glow.addColorStop(k,c)
 g.fillStyle=glow;g.fillRect(0,0,96,96)
 const fan=document.createElement('canvas')
 fan.width=96;fan.height=128
 const ctx=fan.getContext('2d')
 for(let j=0;j<128;j++){
  const t=(j+.5)/128,w=4+44*t
  const grad=ctx.createLinearGradient(48-w,0,48+w,0)
  grad.addColorStop(0,'#ffcc8200');grad.addColorStop(.5,'#fff1c1');grad.addColorStop(1,'#ffcc8200')
  ctx.globalAlpha=(1-t)**1.35
  ctx.fillStyle=grad;ctx.fillRect(0,j,96,1)
 }
 return {halo:new T.CanvasTexture(radial),beam:new T.CanvasTexture(fan)}
}
const beam=new T.PlaneGeometry(1.68,5.9).rotateX(-PI/2).translate(0,0,2.95)
const lampCore=new T.CylinderGeometry(.098,.098,.139,8)
const brass=new T.MeshBasicMaterial({color:0xffe596})
const sleeve=new T.BoxGeometry(.022,.067,.022).translate(0,-.029,0)
const wool=new T.MeshLambertMaterial({color:0x9c5030})
const hand=new T.BoxGeometry(.022,.024,.021).translate(0,-.066,0)
const skin=new T.MeshLambertMaterial({color:0xffcf9a})
const signal=new T.PlaneGeometry(.063,.036).translate(.028,-.076,0)
const linen=new T.MeshBasicMaterial({color:0xfff0cc,side:T.DoubleSide})

// Les terres et leurs hauts-fonds partagent la même découpe. Les décors
// utilisent les géométries du village, regroupées par modèle et par île.
export function archipelago(scene,kit){
 const {lib,noise}=kit,profile=localSeed(),depth=field('black'),shade=field('white')
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})
 const relief=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const region=new T.Group()
 scene.add(region)
 const walkers=[],mills=[],lamps=[]
 const textures=lampTextures()
 const light={transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}
 const shaft=new T.MeshBasicMaterial({...light,map:textures.beam,side:T.DoubleSide})
 const foot=new T.BoxGeometry(.02,.07,.025).translate(0,-.035,0)
 const boot=new T.MeshLambertMaterial({color:0x584231})
 let seed
 const rng=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 function island({x,z,r,angle},id,stage,run){
  const opal=isOpal(id),wind=isWind(id),gorge=isGorge(id)
  const grass=gorge?['#a3af74','#c38257','#8fa670','#98ad6e','#989646']:wind?['#719a60','#94a856','#87ad60','#799665','#87ae79']:opal?['#73885d','#798960','#8f9b71','#a3a87a','#797c53']:meadow
  const done=stage==='complete',built=done||stage==='partial'
  const wild=!built&&stage!=='title'&&stage!=='landfall'
  seed=id*30217+112
  const root=new T.Group(),batches=new Map()
  root.position.set(x,0,z);root.scale.setScalar(r/2.5)
  root.userData.id=id
  region.add(root)
  const pen=shade.g
  function footprint(u,v,k,ring){
   const scale=r/2.5,a=x+u*scale,b=z+v*scale,s=scale*k
   shelf(depth.g,a,b,s,ring.map(([i,j])=>[i*s,j*s]))
   const bloom=pen.createRadialGradient(a,b,0,a,b,1.22*s)
   bloom.addColorStop(0,'#444');bloom.addColorStop(.71,'#888');bloom.addColorStop(1,'#fff')
   pen.fillStyle=bloom;pen.fillRect(a-1.23*s,b-1.23*s,2.46*s,2.46*s)
  }
  const pos=[],col=[]
  const face=(a,b,c,color)=>{
   const tint=new T.Color(color)
   pos.push(...a,...b,...c)
   for(let j=0;j<3;j++)col.push(tint.r,tint.g,tint.b)
  }
  const level=(u,v)=>{
   const a=Math.atan2(v,u),s=hypot(u,v)/(2.5*coast(a,id))
   const rise=gorge?1.14:wind?.95:id===2?.8:id===3?.24:opal?.86:.33
   const hill=Math.exp(-((u-.38)**2+(v+1)**2)*1.32)*rise
   const flat=.172+hill+.11*noise(u*1.4,v*1.4)+.034*noise(u*4,v*4)
   return min(flat,(opal?1.82:.86)*(1-s)+(done?.085:.023))
  }
  function put(name,u,v,k,turn=0,y=level(u,v)-.012){
   const asset=gorge?gorgeBuilding(name):wind?windBuilding(name):opal?opalBuilding(name):name
   const geo=(name==='bretonHouse'||name==='menhir')?shape(name):lib[asset]||lib[asset.split('#')[0]]
   if(!geo)throw Error('Modèle de l’archipel manquant '+name)
   const m=new T.Matrix4().makeRotationY(turn)
   m.scale(new T.Vector3(k,k,k));m.setPosition(u,y,v)
   if(!batches.has(geo))batches.set(geo,[])
   batches.get(geo).push(m)
   if(name==='Phare'&&done){
    const glow=new T.Sprite(new T.SpriteMaterial({...light,map:textures.halo}))
    const ray=new T.Mesh(beam,shaft)
    const core=new T.Mesh(lampCore,brass)
    const optical=new T.Group()
    optical.position.set(u,y+.861*k,v)
    core.scale.setScalar(k);glow.position.y=.089*k
    ray.rotation.x=.066
    optical.add(core,glow,ray);root.add(optical)
    lamps.push({optical,glow,ray,id})
   }
  }
  // Un seul relief continu, découpé par le même tracé que sur le papier.
  // Les sommets du littoral sont interpolés, même sur une petite île.
  function landscape(){
   const {paths,symbols}=wild?wildCoast(profile,id):coastline(survey(id,run),5)
   const distance=shoreDistance(paths)
   const cells=symbols.map(([u,v,family,k])=>({u,v,family,k:Math.min(.86,2*k)}))
   const nearest=(u,v)=>{
    let best=Infinity,cell
    for(const t of cells){
     const d=(t.u-u)**2+(t.v-v)**2
     if(d<best){best=d;cell=t}
    }
    return cell
   }
   const elevation=(u,v,d,cell)=>{
    const rise=cell?.family==='rock'?(gorge?.64:wind?.68:.39):cell?.family==='hill'?.26:.14
    const base=cell?.family==='water'?.058:.084+rise*(.83+.28*cos(3*u+id)+.23*sin(4*v))+.06*noise(4*u,4*v)
    return min(base+(opal&&v<-.65?.27*min(1,-v-.65):0),.014+(gorge?1.78:wind?1.39:opal?1.62:.64)*d)
   }
   const height=(u,v)=>elevation(u,v,distance(u,v),nearest(u,v))
   const scale=r/2.5
   for(const map of [depth.g,shade.g]){
    map.save();map.translate(x,z);map.scale(scale,scale);map.lineJoin='round'
    map.beginPath()
    for(const line of paths){
     map.moveTo(...line[0])
     for(const pt of line)map.lineTo(...pt)
     map.closePath()
    }
    const contact=map===shade.g
    for(let i=14;i>0;i--){
     const n=1-i/15
     map.lineWidth=.06+i*(contact?.047:.146)
     map.strokeStyle=contact?'rgb('+Array(3).fill(floor(255-150*n*n)).join(',')+')':'rgb('+floor(245*n**1.55)+',0,0)'
     map.stroke()
    }
    map.fillStyle=contact?'#626262':'red';map.fill('evenodd');map.restore()
   }
   const colors=gorge?{water:'#439d9c',field:'#b07c6d',sand:'#e3ae72',marsh:'#7d9d77',rock:'#c47851',forest:'#41715a',orchard:'#ecab97'}:wind?{water:'#4b9f95',field:'#93ac60',sand:'#afa99d',marsh:'#729d75',rock:'#627e71',forest:'#428359',orchard:'#db928b'}:{water:'#509fac',field:'#c1a34f',sand:'#d5b378',marsh:'#7d9761',rock:opal?'#b98a79':'#8b925e',forest:opal?'#457457':'#698946',orchard:'#89a54c'}
   function vertex(u,v){
    const d=distance(u,v)
    return {u,v,d,p:[u,elevation(u,v,d,nearest(u,v)),v]}
   }
   function triangle(a,b,c){
    if(a.d<=0&&b.d<=0&&c.d<=0)return
    const pts=[]
    function cut(m,n){
     if(m.d>0)pts.push(m.p)
     if((m.d>0)!==(n.d>0)){
      const t=m.d/(m.d-n.d)
      pts.push([m.u+(n.u-m.u)*t,-.015,m.v+(n.v-m.v)*t])
     }
    }
    cut(a,b);cut(b,c);cut(c,a)
    const u=(a.u+b.u+c.u)/3,v=(a.v+b.v+c.v)/3
    const type=nearest(u,v)?.family
    const shore=(a.d+b.d+c.d)/3<.116
    const color=shore&&gorge&&v<.5?['#ca7c51','#a6543d','#d99260'][floor(rng()*3)]:shore&&opal&&v<.5?['#95726a','#ba9482','#a1887a'][floor(rng()*3)]:shore?['#cfb37f','#e3c991','#dcc08f'][floor(rng()*3)]:
     wild?['#a79478','#988572','#a28b77'][floor(rng()*3)]:colors[type]||grass[floor(rng()*3)]
    for(let i=2;i<pts.length;i++)face(pts[0],pts[i-1],pts[i],color)
   }
   let previous
   const steps=wild?38:54
   for(let j=0;j<=steps;j++){
    const row=[]
    for(let i=0;i<=steps;i++){
     const a=vertex(((i+.36*rng())/steps-.5)*6.45,((j+.36*rng())/steps-.5)*6.45)
     row.push(a)
     if(j&&i){
      triangle(previous[i-1],row[i-1],a)
      triangle(previous[i-1],a,previous[i])
     }
    }
    previous=row
   }
   const homes=[]
   for(const {u,v,family,k} of cells){
    const size=min(1.42,max(.6,k*2.7))
    if(family==='beacon'||family==='mill'||family==='chime'||family==='crabTower'||family==='signal'||family==='orrery'||family?.startsWith('gorge')||windCovers.includes(family)){
     const marker=new T.Mesh(shape(family),material)
     const k=size*.36
     marker.position.set(u,height(u,v)+.79*k,v)
     marker.scale.setScalar(k);marker.rotation.y=angle;root.add(marker)
     homes.push([u,v]);continue
    }
    let model=({hamlet:'Colombages',house:'Chalet-03',rock:'Aiguille390',ruins:'Ruines',forest:'Sapin-01',orchard:'Sakura',marsh:'Fougere',meadow:'Fleurs',field:'Cloture',hill:'Bloc391'})[family]
    if(family==='hamlet'){
     if(!done&&run?.moves.length<2&&!homes.length)model='Ruines'
     else if(gorge)model='MaisonGorge'+homes.length%3+'#far'
     else if(wind)model='MaisonVent'+homes.length%3
     else if(opal)model=localHome(id,homes.length?.3:.9)
     else if(id===3&&!homes.length&&done&&!run.house)model='Moulin'
     else if(homes.length)model=homes.length%2?'Pecheur':'Chalet-01'
     homes.push([u,v])
    }
    if(gorge)model=({forest:'Bois35Cedre#far',hill:'Bloc39Gres',rock:'MesaGorge',orchard:'Bois35Abricot#far',
     meadow:'BouquetGorge#far',field:'SafranGorge',sand:'Bloc39Gres'})[family]||model
    if(wind)model=({forest:'Bois35Bambou#far',hill:'MousseVent',rock:'AiguilleVent',marsh:'Nenuphar37Lotus',
     meadow:'Touffe39HautesHerbes',field:'Touffe39Riz',house:'EgliseVent',sand:'GaletsVent'})[family]||model
    if(opal&&family==='forest')model='Bois35PinMaritimeOpale#far'
    if(opal&&family==='rock')model='Bloc39Opale2'
    if(!model)continue
    const y=height(u,v)-.016
    if(opal&&family==='ruins')model='menhir'
    const kModel=model==='menhir'?.43:(gorge||wind||opal)&&family==='hamlet'?1.68:opal&&family==='rock'?.68:1
    put(model,u,v,size*kModel,angle,y)
    if(model==='Moulin'){
     const wheel=new T.Mesh(lib.Ailes,material)
     wheel.position.set(u+.29*sin(angle)*size/1.3,y+.66*size/1.3,v+.29*cos(angle)*size/1.3)
     wheel.rotation.y=angle;wheel.scale.setScalar(size);root.add(wheel);mills.push(wheel)
    }
   }
   const axis=new T.Vector2(sin(angle),cos(angle))
   let pier
   if(done){
    // Chercher une plage face au mouillage, même sur une péninsule décentrée.
    let best=-Infinity
    for(const loop of paths)for(const [u,v] of loop){
     const score=u*axis.x+v*axis.y-.9*Math.abs(u*axis.y-v*axis.x)
     if(score>best){best=score;pier=[u,v]}
    }
    const [u,v]=pier
    const wharf=new T.Group()
    wharf.position.set(u,0,v);root.add(wharf)
    const start=-.27
    put('Port',u+axis.x*start,v+axis.y*start,1,angle,.092)
    walkerAt(wharf,axis,start)
    const site=cells.filter(c=>c.family!=='water').sort((a,b)=>hypot(a.u-u,a.v-v)-hypot(b.u-u,b.v-v)).find(t=>hypot(t.u-u,t.v-v)>.52&&!homes.some(([a,b])=>hypot(t.u-a,t.v-b)<.45))
    if(site)put('Phare',site.u,site.v,.77,angle,height(site.u,site.v))
    else{
     // Les tout petits îlots ont parfois un unique hameau. Chercher la
     // parcelle accessible la plus proche du quai, à l’écart des toits.
     for(let i=0;i<16;i++){
      const a=i*TAU/16,px=u+.58*sin(a),pz=v+.58*cos(a)
      if(distance(px,pz)<.14||homes.some(([h,k])=>hypot(px-h,pz-k)<.4))continue
      put('Phare',px,pz,.71,angle,height(px,pz));break
     }
    }
   }
   for(let i=0;i<(wild?180:385);i++){
    const u=rng()*5.6-2.8,v=rng()*5.6-2.8
    const y=height(u,v)
    if(y<-.06||homes.some(([a,b])=>hypot(a-u,b-v)<.36)||pier&&hypot(u-pier[0],v-pier[1])<.49)continue
    const type=nearest(u,v)?.family
    if(y<.075||wild){
     if(type!=='water'&&rng()<(wild?.18:.66))put(gorge?'Bloc39Gres':wind?'MousseVent':opal?'Bloc39Opale'+i%3:'Bloc39'+i%4,u,v,.24+rng()*(opal?.41:.69),i,y-.055)
    }else if(opal&&type!=='forest'&&type!=='field'){
     put(i%7===0?'Ajonc37':i%3?'BruyereViolette37':'BruyereRose37',u,v,.82+.45*rng(),i,y-.021)
    }else if(type!=='field'&&(type==='forest'||rng()<(wild?.64:.29))){
     put(gorge?'Bois35Cedre#far':wind?'Bois35Bambou#far':opal?'Bois35PinMaritimeOpale#far':trees[i%trees.length],u,v,.66+rng()*.99,opal?.31:i,y-.034)
    }else put(i%2?'Fleurs':'Ajonc37',u,v,.55+rng()*.55,i,y-.015)
   }
  }
  function walkerAt(parent,axis,start){
   const walker=new T.Group(),torso=new T.Mesh(lib['Ouvrier'+id]||lib.Ouvrier0,material)
   torso.position.y=.058
   const legs=[-1,1].map(s=>{const m=new T.Mesh(foot,boot);m.position.set(s*.016,.06,0);walker.add(m);return m})
   walker.add(torso);walker.scale.setScalar(1.13)
   const arms=[-1,1].map(s=>{
    const arm=new T.Group()
    arm.position.set(.03*s,.114,0)
    arm.add(new T.Mesh(sleeve,wool),new T.Mesh(hand,skin))
    walker.add(arm);return arm
   })
   const kerchief=new T.Mesh(signal,linen)
   arms[1].add(kerchief)
   parent.add(walker);walkers.push({walker,axis,start,angle,legs,id,arms,kerchief})
  }
  function harbour(){
   footprint(0,0,2.5,Array.from({length:100},(_,i)=>{
    const a=TAU*i/100,d=coast(a,id)
    return [cos(a)*d,sin(a)*d]
   }))
   let last
   const steps=16,n=68
   for(let j=0;j<=steps;j++){
    const ring=[]
    for(let i=0;i<n;i++){
     const a=TAU*(i+.48*rng())/n,d=(j===0?0:(j+.52*rng())/steps)*2.65*coast(a,id)
     const u=d*cos(a),v=d*sin(a)
     ring.push([u,level(u,v),v])
    }
    if(last)for(let i=0;i<n;i++){
     const a=last[i],b=ring[i],c=ring[(i+1)%n],d=last[(i+1)%n]
     const sand=(b[1]<.084&&b[2]>-.73||b[1]<.047)
     const tint=gorge&&b[2]<-.31&&b[1]<.29?'#cd8257':opal&&b[2]<-.31&&b[1]<.29?'#ac8a7a':sand?['#dbc499','#d4b989','#decba1'][floor(rng()*3)]:
      b[1]>.55?'#978c77':grass[1+Math.round(1.7*noise(a[0]*2,a[2]*2))+(done?0:1)]
     face(a,c,b,tint);if(j>1)face(a,d,c,tint)
    }
    last=ring
   }
   const axis=new T.Vector2(sin(angle),cos(angle))
   const pier=2.5*coast(PI/2-angle,id)
   const reserved=(u,v)=>u*axis.x+v*axis.y>.05&&Math.abs(u*axis.y-v*axis.x)<.45
   for(let j=0;j<87;j++){
    const a=rng()*TAU,d=2.5*coast(a,id)*(.82+rng()*.36),u=cos(a)*d,v=sin(a)*d
    if(reserved(u,v))continue
    const rocky=v<-.35||cos(a*3+id)>.36
    if(rocky||rng()<.34)put(gorge?'Bloc39Gres':wind?'MousseVent':opal?'Bloc39Opale'+j%3:'Bloc39'+j%4,u,v,(rocky?1.12:.45)*(.24+rng()*1.23),a,max(-.09,level(u,v)-.067))
   }
   if(stage==='landfall'){
    put('Ruines',.36,.24,1.52,angle)
    return
   }
   const houses=[]
   if(gorge)for(let i=0;i<2;i++)put('MesaGorge',i*.83-.55,-.95,.89+.42*sin(i+id),i)
   if(wind)for(let i=0;i<3;i++)put('AiguilleVent',i*.66-.85,-1.15,.85+.72*sin(i+id),i)
   if(id===2)for(let i=0;i<4;i++)put('Aiguille39'+i%3,i*.59-.71,-1.23,1.1+.84*sin(i),i)
   {
    const row=gorge?['MaisonGorge1','MaisonGorge0','TourGorge','AubergeGorge']:wind?['MaisonVent0','MaisonVent1','TourVent','AubergeVent']:opal?[localHome(id,.94),'LongereOpale','PecheurOpale','Bretonne']:id===1?['Colombages','Chalet-03','Pecheur','Chalet-01']:id===2?['Alpage','Chalet-01','Longere','Tour']:['Bergerie37','Moulin','Pecheur','Chalet-03']
    for(const [j,[u,v]] of [[.28,.25],[-.6,-.52],[.96,-.24],[.31,1.31]].entries()){
     if(j>1&&!done||reserved(u,v)&&j)continue
     houses.push([u,v])
     const turn=angle+.36+.14*j
     put(row[j],u,v,opal?(j?1.52:1.88):j?1.3:1.75,turn)
     if(row[j]==='Moulin'){
      const wheel=new T.Mesh(lib.Ailes,material)
      wheel.position.set(u+.29*sin(turn),level(u,v)+.66,v+.29*cos(turn))
      wheel.rotation.y=turn;wheel.scale.setScalar(1.3)
      root.add(wheel);mills.push(wheel)
     }
    }
    if(id===1){
     put('Sakura',.08,-.68,2.28,1)
     put('Cloture',.54,.8,1.65,.3)
    }
    if(opal){
     // Les failles de granit sont adossées à la côte nord.
     for(let i=0;i<17;i++){
      const a=PI*(1.025+.83*i/16),d=2.28*coast(a,id)
      const u=d*cos(a),v=d*sin(a)
      put('Bloc39Opale'+i%3,u,v,.95+.36*cos(i*2.7),i,level(u,v)-.033)
     }
     for(const [u,v,k] of [[.67,-1.23,.69],[1.14,-1.12,.53],[1.5,-.83,.38]])put(id===5?'SalineOpale':id===6?'Bois35PinMaritimeOpale#far':id===7?'MaisonEncre':'menhir',u,v,id===4?k:k*1.94,.4)
    }
    if(id===3)put('Ruines',1.31,-1.12,1.4,1)
    const start=pier-.45
    put('Port',axis.x*start,axis.y*start,1.18,angle,.115)
    const u=axis.x*1.65+axis.y*.81,v=axis.y*1.65-axis.x*.81
    if(id===1||done||opal||wind||gorge)put('Phare',u,v,.92,angle)
    houses.push([u,v])
    for(let j=0;j<13;j++){
     const d=.31+j*.155
     put(gorge?'Bloc39Gres':wind?'MousseVent':opal?'Bloc39Opale'+j%3:'Bloc39'+j%4,d*axis.x,d*axis.y,.61,angle,level(d*axis.x,d*axis.y)-.102)
    }
    walkerAt(root,axis,start)
   }
   for(let j=0;j<(done?145:95);j++){
    const u=rng()*4.6-2.3,v=rng()*4.4-2.2,y=level(u,v)
    if(y<.091||reserved(u,v)||houses.some(([a,b])=>hypot(a-u,b-v)<.44))continue
    if((v<-.37||Math.abs(u)>1.21)&&rng()<(opal?.24:.83)){
     put(gorge?'Bois35Cedre#far':wind?'Bois35Bambou#far':opal?'Bois35PinMaritimeOpale#far':trees[floor(rng()*trees.length)],u,v,(.75+.92*rng())*(v>0?.73:1),opal?.31:j)
    }else put(['BruyereRose37','Ajonc37','Fleurs','Fougere','Boutons-or'][j%5],u,v,.54+rng(),j)
   }
   for(let i=0;i<200;i++){
    const u=rng()*4.6-2.3,v=rng()*4.6-2.3
    if(level(u,v)<.092||reserved(u,v)||houses.some(([a,b])=>hypot(a-u,b-v)<.36))continue
    put(gorge?'BouquetGorge#far':opal?(i%4?'BruyereViolette37':'Ajonc37'):i%2?'Boutons-or':'Fleurs',u,v,.45+rng()*.52,i)
   }
  }
  if(built||wild)landscape()
  else harbour()
  const mesh=new T.BufferGeometry()
  mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  mesh.setAttribute('color',new T.Float32BufferAttribute(col,3));mesh.computeVertexNormals()
  const soil=new T.Mesh(mesh,relief)
  soil.receiveShadow=true;root.add(soil)
  root.userData.ground=soil
  for(const [geometry,matrices] of batches){
   const group=new T.InstancedMesh(geometry,material,matrices.length)
   matrices.forEach((m,i)=>group.setMatrixAt(i,m))
   group.receiveShadow=group.castShadow=true
   root.add(group)
  }
 }
 function update(layout,data,stages){
  region.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   if(o.material===relief)o.geometry.dispose()
  })
  for(const {glow} of lamps)glow.material.dispose()
  lamps.length=walkers.length=mills.length=0;region.clear()
  for(const [i,map] of [depth,shade].entries()){
   const g=map.g;g.fillStyle=i?'white':'black';g.fillRect(-32,-32,64,64)
   map.texture.needsUpdate=true
  }
  layout.points.forEach((p,i)=>{
   const id=p.id??i+1
   if(stages[i]!=='sea')island(p,id,stages[i],data.memories[id]||data.runs[id])
  })
 }
 function move(time,dip,shift,night=0,arrival=0){
  region.position.set(shift.x,-dip,shift.z)
  for(const wheel of mills)wheel.rotation.z=-time*.43
  shaft.opacity=.48*night
  for(const {optical,glow,ray,id} of lamps){
   optical.visible=night>.015
   if(!optical.visible)continue
   const turn=time*(.94+.041*id)+id*2.39
   const flash=max(0,cos(turn))**7
   ray.rotation.set(.066,turn,0,'YXZ')
   glow.scale.setScalar(1.52+1.18*flash)
   glow.material.opacity=(.54+.46*flash)*night
  }
  const u=min(1,max(0,(arrival-.53)/.22)),greet=u*u*(3-2*u)
  for(const {walker,legs,axis,start,angle,id,arms,kerchief} of walkers){
   const t=time*.55+id,d=start+(.44+.37*sin(t))*(1-greet)+greet*.84
   walker.position.set(d*axis.x,.14,d*axis.y)
   walker.rotation.y=angle+PI*(.5-.5*Math.tanh(6*cos(t)))*(1-greet)
   legs[0].rotation.x=.47*sin(8*time)*cos(t)*(1-greet);legs[1].rotation.x=-legs[0].rotation.x
   arms[0].rotation.x=legs[1].rotation.x;arms[1].rotation.x=legs[0].rotation.x
   arms[1].rotation.z=greet*(2.43+.58*sin(time*7.7))
   kerchief.visible=greet>.52
   kerchief.rotation.y=.59*sin(9*time)
  }
 }
 // Les deux extrémités de chaque segment sont les intersections
 // du triangle rendu avec le plan de la mer, y compris dans les lagunes.
 function waterline(id,camera,w,h){
  const soil=region.children.find(o=>o.userData.id===id).userData.ground
  const vertices=soil.geometry.attributes.position
  const transform=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  transform.multiply(soil.matrixWorld)
  const point=new T.Vector3(),line=new Path2D()
  for(let i=0;i<vertices.count;i+=3){
   if(vertices.getY(i)>0&&vertices.getY(i+1)>0&&vertices.getY(i+2)>0)continue
   let start=true
   for(let j=0;j<3;j++){
    const a=i+j,b=i+(j+1)%3,ya=vertices.getY(a),yb=vertices.getY(b)
    if((ya>0)===(yb>0))continue
    const t=ya/(ya-yb)
    point.set((1-t)*vertices.getX(a)+t*vertices.getX(b),0,
              (1-t)*vertices.getZ(a)+t*vertices.getZ(b)).applyMatrix4(transform)
    const x=(1+point.x)*w/2,y=(1-point.y)*h/2
    if(start)line.moveTo(x,y)
    else line.lineTo(x,y)
    start=false
   }
  }
  return line
 }
 return {update,move,waterline,show(visible){region.visible=visible},depth:depth.texture,contact:shade.texture}
}
