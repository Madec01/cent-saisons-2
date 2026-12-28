// Les refuges sont reconstruits depuis les terres déjà récompensées.
// Aucun tirage dans la file du joueur et aucun état dans la sauvegarde.
import {animalArt} from './nature-art.js'
import {key,neighbors} from '../game/hex.js'
const {cos,sin,hypot,abs,min,max,atan2,PI}=Math
export function prepareRefuges(board,map,closed=[]){
 const fresh=new Set(closed.flatMap(g=>g.cells.map(c=>key(c.q,c.r))))
 const marked=new Set()
 for(const [k,t] of map){
  if(t.ruin||t.legend||t.dormant||t.landscape||!board.closedRegions?.has?.(t.family+':'+k))continue
  t.refuge={fresh:fresh.has(k),near:neighbors(t.q,t.r).map(p=>map.get(key(...p))).filter(Boolean)}
  if(t.f!==0||marked.has(t))continue
  const ridge=[t]
  marked.add(t)
  for(const a of ridge)for(const p of neighbors(a.q,a.r)){
   const k=key(...p),b=map.get(k)
   if(b?.f!==0||marked.has(b)||b.landscape||b.dormant||!board.closedRegions.has('rock:'+k))continue
   marked.add(b);ridge.push(b)
  }
  t.refuge.ridge=ridge
  const rim=ridge.find(a=>a.edges?.length)||ridge.find(a=>neighbors(a.q,a.r).some(p=>map.get(key(...p))?.f===9))
  const tree=rim||ridge[0]
  tree.nesting=true
 }
}

export function registerRefuges(model,T){
 model('Lichen87',(b,c,r,put)=>{
  for(let i=0;i<5;i++){
   const g=new T.IcosahedronGeometry(1,0)
   g.scale(.074,.042,.058)
   put(g,['657348','83904b','4f6744','949953','788745'][i],.066*cos(i*2.39),.006,.052*sin(i*2.39),0,i)
  }
 })
 model('Pas87',(b,c,r,put)=>{
  const g=new T.IcosahedronGeometry(1,0)
  g.scale(.102,.039,.067)
  put(g,'ae9a7e',0,0,0)
 })
 model('Refuge87',(b)=>{
  for(const s of [-1,1])for(const v of [-1,1])b('644936',.13*s,-.067,.103*v,.029,.312,.026)
  for(let i=0;i<7;i++)b(i%2?'aa8056':'996d44',0,.04,i*.04-.12,.348,.025,.037)
  for(const s of [-1,1])b('775033',s*.13,.103,-.103,.024,.15,.025)
  b('956842',0,.174,-.103,.318,.023,.024)
  b('815e42',0,.092,.043,.19,.015,.04)
  for(const s of [-1,1])b('70513c',s*.074,.07,.043,.018,.05,.036)
 })
 model('AbriCorniche',(b)=>{
  for(const i of [-1,1]){
   b('715343',i*.123,.04,-.05,.029,.42,.028)
   b('425558',i*.078,.242,-.044,.194,.027,.221,-i*.45)
  }
  b('926448',0,.126,-.112,.252,.166,.024)
  b('ce9657',0,.088,-.028,.24,.024,.094)
 })
 model('Nid87',(b,c,r,put)=>{
  for(let i=0;i<16;i++){
   const a=i*2.4
   b(['725134','976e42','a38555'][i%3],.1*cos(a),.019+.013*(i%3),.1*sin(a),.135,.018,.022,.13*sin(i),PI/2-a+.11)
  }
  c('61432e',.015,.113,.083,.05,9)
  for(const s of [-1,1])put(new T.IcosahedronGeometry(.026,0),'e3dac2',s*.033,.052,s*.019)
 })
 model('Gerbe87',(b,c)=>{
  for(let i=0;i<9;i++)b(i%3?'b38b45':'dbc27e',.047*cos(i*2.4),.092,.047*sin(i*2.4),.038,.178+.04*sin(i),.04,.24*cos(i))
  c('83613a',.111,.061,.064,.019,8)
 })
}

function slope(t,x,z,r=.088){
 const y=t.H(x,z)
 return max(abs(t.H(x+r,z)-y),abs(t.H(x-r,z)-y),abs(t.H(x,z+r)-y),abs(t.H(x,z-r)-y))
}
const d2=(a,b)=>hypot(a.x-b.x,a.z-b.z)
function facing(t,other){return atan2(other.z-t.z,other.x-t.x)}
function sample(t,a,d){
 const x=t.x+cos(a)*d,z=t.z+sin(a)*d
 return {x,z,y:t.H(x,z),a}
}

export function dressRefuge(t,{hash,onPath,crop,season,obj,view}){
 const ref=t.refuge
 if(!ref||t.dormant||t.legend||t.dry||t.landscape)return
 const near=ref.near,winter=season===3,taken=[]
 const vacant=(p,r)=>!t.buds?.some(a=>d2(p,a)<r+a.r)&&!onPath(p.x,p.z)&&!t.trunks.some(([x,z])=>hypot(x-p.x,z-p.z)<r)&&!taken.some(a=>d2(p,a)<r)
 function plant(id,p,k=1,dy=-.013,rotation=p.a){
  obj(id,p.x,p.y+dy,p.z,k,rotation,ref.fresh)
  taken.push(p)
 }
 const candidates=[]
 for(let i=0;i<(t.f===0?94:42);i++){
  const p=sample(t,hash(80010)*6.28+i*2.39996,.49+1.08*hash(80400+i))
  if(p.y<.03||!vacant(p,.15))continue
  if(t.f===5&&crop(p.x,p.z))continue
  if(t.f===2&&d2(t,p)<.65)continue
  p.slope=slope(t,p.x,p.z)
  candidates.push(p)
 }
 if(t.f===0){
  const forest=near.find(a=>a.f===1),town=near.find(a=>a.f===2),grass=near.find(a=>a.f===3||a.f===11)
  const ledges=candidates.filter(p=>p.y>.22&&p.y<t.geo.peak*.83)
  ledges.sort((a,b)=>a.slope-b.slope)
  // Plusieurs passages sur le versant du village. Renoncer au sentier
  // plutôt que traverser une falaise, un tronc ou le lit du torrent.
  if(town){
   const angle=facing(t,town),start=sample(t,angle,1.71)
   trial:for(const lookout of ledges.filter(p=>p.slope<.105&&p.y>.31&&d2(p,town)<3.15).slice(0,8)){
    const dist=d2(start,lookout),n=Math.ceil(dist/.087)
    if(n<4)continue
    for(const bendSize of [.14,-.18,.06,-.07,0]){
     const steps=[]
     for(let j=0;j<=n;j++){
      const u=j/n,bend=bendSize*sin(u*PI*2)
      const x=start.x+(lookout.x-start.x)*u-sin(angle)*bend
      const z=start.z+(lookout.z-start.z)*u+cos(angle)*bend
      const y=t.H(x,z)
      if(y<.056||y>lookout.y+.19||j&&abs(steps.at(-1).y-y)>.108||!vacant({x,z},.086))break
      steps.push({x,y,z,a:angle})
     }
     if(steps.length!==n+1)continue
     for(const [i,p] of steps.entries()){
      const q=steps[i+1]||lookout
      plant('Pas87',p,.71+.24*hash(723+i),-.016,-facing(p,q)+1.57)
     }
     plant('Refuge87',lookout,1,.022,PI/2-angle)
     if(lookout.slope<.062&&forest)plant('AbriCorniche',lookout,.92,.026,PI/2-angle)
     ref.lookout=lookout
     view('Le belvédère',lookout.x,lookout.y+.13,lookout.z,2.95,PI/2-angle)
     break trial
    }
   }
  }
  const bank=near.find(a=>a.f===4&&a.waterKind==='river')
  const slopeSide=forest||grass||near.find(a=>a.f!==4)
  const seeds=ledges.filter(p=>p.slope<.155&&p.y<t.geo.peak*.59&&(!bank||d2(p,bank)>2.57))
  if(slopeSide)seeds.sort((a,b)=>d2(a,slopeSide)-d2(b,slopeSide))
  const pine=t.gorge?'Bois35Cedre':t.opal?'Bois35PinMaritimeOpale':t.wind?'Bois35PinMaritime':'Sapin-01'
  let trees=0
  for(const p of seeds){
   if(!vacant(p,.30))continue
   const size=(.48+.38*hash(8290+trees))*(t.opal?.78:1)
   plant(trees===1&&!t.gorge&&!t.wind&&!t.opal?'Bois35Meleze':pine,p,size,-.059)
   t.trunks.push([p.x,p.z])
   if(++trees>=(forest?4:2))break
  }
  ref.trees=trees
  const ledge=ledges.find(p=>p.slope<.074&&vacant(p,.26)&&(!grass||d2(p,grass)<3.44))
  if(ledge){
   ref.ledge=ledge;taken.push(ledge)
   if(grass){
    // Laisser le passage des animaux du carnet libre à côté du chamois.
    ;(t.lots??=[]).push({...ledge,rad:.32})
    const second=ledges.find(p=>p.slope<.083&&vacant(p,.24)&&d2(p,ledge)>.59)
    if(second){ref.shelf=second;taken.push(second)}
   }else ref.shelf=ledge
  }
  ref.pasture=!!grass
  const coast=!!t.edges?.length||near.some(a=>a.f===9||a.inlet)
  const shelf=ledges.find(p=>p.y>.39&&p.slope<.114&&vacant(p,.26))
  if(shelf&&t.nesting&&(coast||hash(6011)<.32)){
   plant('Nid87',shelf,.94,.015)
   ref.nest=shelf
  }
  if(!winter){
   let count=0
   for(const p of [...ledges,...candidates]){
    if(p.slope>.09||p.y>t.geo.peak*.72||!vacant(p,.16))continue
    const flower=grass&&count%2===0
    plant(flower?season===2?'BruyereRose37':'Corolles390':count%3?'Lichen87':'Touffe391',p,flower?1.26:.73+.32*hash(4682+count))
    if(++count>=9)break
   }
  }
  return
 }

 // Quelques îlots irréguliers plutôt qu’un deuxième tapis de végétation.
 const byType={
  1:season===2?['Champignon','BoisMort415','Champignon','Fougere']:['Fougere','BoisMort415','Lichen87'],
  2:['Banc310','Muret3100','Fleurs'],
  3:['Fleurs','Fougere','Corolles391'],
  4:['Roseaux','Massette37','Bloc390'],
  5:season===2?['Gerbe87','Gerbe87','Cagette36']:['Boutons-or','Fleurs','Corolles390'],
  6:['Ajonc37','BruyereViolette37','Fougere'],
  7:['Massette37','Roseaux','Fougere'],
  8:['BruyereRose37','BruyereViolette37','Ajonc37'],
  9:['Oyat37','BoisMort415','Oyat37'],
  10:season===2?['Cagette36','Cagette36']:['Ruche37','Fleurs','Fleurs'],
  11:[t.shed37||t.waterTrough?'Touffe391':'Abreuvoir37','Touffe392','Boutons-or']
 }
 const palette=byType[t.f]
 if(!palette)return
 const water=t.f===4||t.f===7
 if(water&&!winter&&!t.inlet&&t.waterKind!=='river'){
  for(let j=0;j<20;j++){
   const p=sample(t,j*2.399,.54+hash(5297+j)*.86)
   if(p.y>-.025||t.water(p.x,p.z)>-.14||!vacant(p,.25))continue
   plant(t.wind?'Nenuphar37Lotus':'Nenuphar37',{...p,y:0},1.06,-.004)
   ref.pool=p
   break
  }
 }
 if(t.f===5&&t.wind&&season!==2)palette.splice(0,3,'Touffe391','Corolles390')
 if(water)candidates.sort((a,b)=>a.y-b.y)
 for(const [i,id] of palette.entries()){
  if(id==='Ruche37'&&(t.hive37||t.apiary))continue
  if(winter&&!['BoisMort415','Banc310','Bloc390','Abreuvoir37','Ruche37'].includes(id))continue
  const prop=['Ruche37','Abreuvoir37','Cagette36','Banc310','Gerbe87','BoisMort415'].includes(id)
  const p=candidates.find(p=>p.slope<(prop?.039:.078)&&vacant(p,prop?.30:.145)&&(!water||p.y<.14)&&p.y<.7)
  if(!p)continue
  plant(id,p,prop?.93:.83+.35*hash(2551+i),prop?-.006:-.012)
  if(id==='Ruche37'||id==='Banc310'||id==='Abreuvoir37')t.lots?.push({...p,rad:.16})
  if(id==='Ruche37')t.apiary=p
  if(!winter&&(id==='Ruche37'||id==='Champignon'||id==='Fleurs'&&!ref.bloom)){
   const fungi=id==='Champignon'
   for(let j=0;j<7;j++){
    const a=hash(726+j)*6.28,r=(fungi?.09:.21)+.16*hash(836+j)
    const x=p.x+r*cos(a),z=p.z+r*sin(a),y=t.H(x,z)
    if(y<.063||abs(y-p.y)>.05||hypot(x-t.x,z-t.z)>1.64||!vacant({x,z},fungi?.084:.17)||t.f===5&&crop(x,z))continue
    plant(fungi?'Champignon':'Boutons-or',{x,y,z,a},.51+.33*hash(218+j))
    if(!fungi)ref.bloom=p
    if(taken.length>=i+3)break
   }
  }
  if(!ref.patch)ref.patch=p
 }
}

export const visitorNames={kite87:'Milan des hauteurs',chamois87:'Chamois',crag87:'Chocard des falaises',tern87:'Sterne du large'}
const clamp=v=>min(1,max(0,v))
const ease=v=>clamp(v)**2*(3-2*clamp(v))
const pulse=(age,duration,fade)=>ease(age/fade)*ease((duration-age)/fade)

// Le temps des passages appartient à l’île. Les poses suivantes reconstruisent
// la scène, sans relancer un envol ni réinitialiser la ronde des rapaces.
export function highLife({tiles,theatre,motion,weather,season,clock,starts,night,wind,detail,lean,reduced,response=()=>1,feature,stamp,batch,mist,plume,stone,froth}){
 // Les massifs ouverts les plus vivants peuvent déjà accueillir les
 // visiteurs. La fermeture garde la priorité et son envol particulier.
 const peaks=tiles.filter(t=>t.f===0&&(t.refuge||t.vital?.level>=3))
  .map(t=>t.refuge?t:{...t,refuge:{near:t.near37,ledge:t.aerie,pasture:t.vital.level>=5}})
 const residents=[]
 if(!peaks.length)return residents
 for(const t of peaks)if(t.refuge.fresh)starts.set(key(t.q,t.r),clock+.18)
 const age=(t,time)=>time-(starts.get(key(t.q,t.r))??-1000)
 const bands=peaks.filter(t=>t.refuge.ridge).sort((a,b)=>age(a,clock)-age(b,clock)||b.refuge.ridge.length-a.refuge.ridge.length)
 const visitors=(id,type,color)=>{
  const art=animalArt({type,id,color,name:visitorNames[id]})
  theatre.add(art.root)
  art.root.visible=false
  residents.push({s:id,body:art.root,k:.11})
  return art
 }
 // Les oiseaux ne traversent pas les cols, même quand les silhouettes
 // voisines sont plus hautes que le perchoir de départ.
 const t=bands[0]||peaks.reduce((a,b)=>(b.vital?.level||0)>(a.vital?.level||0)?b:a)
 const summit=max(...tiles.filter(p=>p.f===0&&p.geo&&d2(p,t)<5.4).map(p=>p.geo.peak),t.geo.peak)
 const nest=peaks.find(a=>a.refuge.nest)
 const roof=t.geo.root
 const phase=abs(t.q*13+t.r*7)
 const cycle=(peak,time,period,offset)=>starts.has(key(peak.q,peak.r))?age(peak,time)%period:(time+offset)%period
 if(!reduced){
  const kite=visitors('kite87','eagle','875334')
  const root=kite.root
  feature('Le vol du milan',root,3.55,.46)
  motion.push(time=>{
   const lap=cycle(t,time,67,phase)
   const flight=lap-1.42
   const alpha=(1-night.value)*(1-weather.storm)*pulse(flight,16,2.25)
   const rest=nest&&age(nest,time)>3&&(lap>35&&lap<54)
   const perch=rest?pulse(lap-35,19,1.65)*(1-night.value)*(1-weather.storm):0
   root.visible=alpha+perch>.04
   if(!root.visible)return
   if(perch>0){
    const p=nest.refuge.nest
    root.position.set(p.x,p.y+.061,p.z)
    root.rotation.set(0,-p.a,0)
    root.scale.setScalar(.66*perch)
    kite.move(time,'idle',0,detail()>125)
    return
   }
   const a=flight*.59+phase,r=1.28+.58*sin(.47*flight)
   root.position.set(roof.x+r*cos(a),summit+.76+.33*sin(a*.73),roof.z+.82*r*sin(a))
   root.rotation.set(.21+.11*sin(a),atan2(-.82*cos(a),-sin(a)),.03*cos(a),'YXZ')
   root.scale.setScalar(.69*alpha)
   kite.move(time,'fly',0,detail()>112)
  })
  // Une courte sortie en éventail. Les chocards se posent dans la roche
  // ou s'éloignent en migration avant l'hiver.
  const led=t.refuge.nest||t.refuge.shelf||{...roof,y:t.geo.peak}
  const coast=!!t.edges?.length
  for(let i=0;i<(t.refuge.ridge?(season===2?5:3):0);i++){
   const bird=visitors(coast?'tern87':'crag87',coast?'gull':'swallow',coast?'b5c5ce':'394353')
   const root=bird.root
   motion.push(time=>{
    const seconds=cycle(t,time,83,phase*1.7+61)-.8-i*.15
    const alpha=pulse(seconds,5.75,.65)*(1-night.value)*(1-weather.storm)
    root.visible=alpha>.04&&(i<2||!lean()&&response()>.6)
    if(!root.visible)return
    const u=seconds/5.75,heading=led.a??.6
    const rise=ease(u*3.4),spread=u*u*(season===2?6.6:4.7)
    const angle=heading+(i-1)*.21+sin(u*3.5)*.49
    const y=led.y+.15+(summit+.62-led.y)*rise+.15*sin(seconds*2.7+i)+i*.117
    root.position.set(led.x+cos(angle)*spread,y,led.z+sin(angle)*spread)
    root.rotation.set(.22*cos(u*3),-angle,.52*(1-rise),'YXZ')
    root.scale.setScalar((coast?.56:.71)*alpha)
    bird.move(time*1.6+i*.43,'fly')
   })
  }
 }
 const pasture=peaks.find(t=>t.refuge.pasture&&t.refuge.ledge)
 if(pasture){
  const art=visitors('chamois87','goat','a98056'),root=art.root
  const p=pasture.refuge.ledge
  root.position.set(p.x,p.y+.009,p.z)
  root.rotation.y=PI/2-p.a
  feature('Le chamois des alpages',root,1.92,PI/2-p.a)
  motion.push(time=>{
   const visit=cycle(pasture,time,56,phase*.91)-1.16
   const k=(reduced?1:pulse(visit,19,1.45))*(1-night.value)*(1-weather.storm)
   root.visible=k>.05
   if(!root.visible)return
   root.scale.setScalar(k*.83)
   if(!reduced)root.rotation.y=PI/2-p.a+.18*sin(.71*time)
   const graze=reduced?0:clamp(((time+phase)%8-2)/2.75)
   art.move(reduced?0:time,'graze',graze,detail()>120)
  })
 }
 if(reduced)return residents

 // Une seule bande de brume, modelée par le vent, entre deux sommets.
 const col=bands.find(t=>t.refuge.ridge.length>1)
 const summitMist=peaks.find(p=>p.vital?.level===6)
 const puffs=batch(plume,mist,(col||summitMist?9:0)+12)
 const dust=batch(stone,froth,26)
 const origin=roof
 // Le dégel et les coulées épousent la pente réelle. Sur un replat,
 // arrêter la trace avant le premier ressaut plutôt que remonter.
 const slide=[{x:roof.x,z:roof.z,y:t.H(roof.x,roof.z)}]
 if(season===0||season===3){
  const water=t.refuge.near.find(p=>p.f===4)
  const angle=water?facing(t,water):1.14+.45*sin(phase)
  for(let i=0;i<26;i++){
   const prev=slide.at(-1)
   let best,score=Infinity
   for(const turn of [0,.28,-.28,.61,-.61,1,-1]){
    const a=angle+turn+.19*sin(i*.36)
    const x=prev.x+.054*cos(a),z=prev.z+.054*sin(a),y=t.H(x,z)
    const cost=y+.043*turn*turn
    if(cost<score&&y<=prev.y+.002&&y>.14&&hypot(x-t.x,z-t.z)<1.6){
     score=cost;best={x,y,z,a}
    }
   }
   if(!best)break
   slide.push(best)
  }
 }
 const n=col?.refuge.ridge[1]
 motion.push(time=>{
  let count=0,snow=0
  const k=clamp(wind.value*1.3),local=ease((detail()-11)/32)*min(1.12,response())
  if(summitMist&&(!col||!col.refuge.fresh)){
   const front=(time+phase)%53
   const strength=local*pulse(front,34,8)*(.063+weather.cloud*.093)
   if(strength>.002)for(let i=0;i<9;i++){
    const x=summitMist.x+.63*cos(i*2.4)+.31*sin(time*.27+i)
    const z=summitMist.z+.72*sin(i*2.4)
    stamp(puffs,count++,x,summitMist.geo.peak*.58+.12*sin(time*.28+i),z,1.61,strength,1)
   }
  }else if(col){
   const wave=(time+phase)%44
   const strength=local*pulse(wave,24,6)*ease((age(col,time)-.72)/2)*(.09+weather.cloud*.065)
   if(strength>.002)for(let i=0;i<9;i++){
    const u=.33+.34*(i/8)+.145*sin(time*.37+i*.71)*k
    const x=col.x+(n.x-col.x)*u,z=col.z+(n.z-col.z)*u
    const y=min(col.geo.peak,n.geo.peak)*.76+.18*sin(i+time*.36)
    stamp(puffs,count++,x+.34*cos(i*2),y,z+.43*sin(i*2),1.52+.32*sin(i),strength,1)
   }
  }
  const release=cycle(t,time,39,phase)-.72
  if(season===3&&release>0&&release<4.2&&local>.01){
   const gust=pulse(release,4.2,.83)*k*local
   for(let j=0;j<6;j++){
    const a=(release*.43+j/6)%1
    stamp(puffs,count++,origin.x+.96*a+.11*sin(j),t.geo.peak+.19*a,origin.z+.13*sin(j*4),.16+.42*a,.29*gust*sin(a*PI),1)
   }
  }
  if(slide.length>4&&local>.01&&release>0&&release<4.2){
   if(season===3){
    for(let i=0;i<6;i++){
     const a=clamp((release-.32-i*.11)/2.37)
     if(!a||a===1)continue
     const f=a*a*(slide.length-1),p=slide[Math.floor(f)],q=slide[Math.ceil(f)],u=f%1
     const x=p.x+(q.x-p.x)*u,y=p.y+(q.y-p.y)*u,z=p.z+(q.z-p.z)*u
     stamp(puffs,count++,x+.049*sin(i),y+.046,z+.042*cos(i),.13+.31*a,.35*sin(a*PI)*local,1)
    }
   }else if(season===0){
    for(let i=1;i<slide.length;i++){
     const p=slide[i-1],q=slide[i],dy=p.y-q.y
     const glint=pulse(release-1.32*i/slide.length,2.77,.54)*local
     if(glint>.02)stamp(dust,snow++,(p.x+q.x)/2,(p.y+q.y)/2+.012,(p.z+q.z)/2,.011*glint,.008*glint,.63*hypot(.054,dy),atan2(dy,.054),PI/2-q.a)
    }
   }
  }
  for(const [m,num] of [[puffs,count],[dust,snow]]){
   m.visible=num>0
   if(num){m.count=num;m.instanceMatrix.needsUpdate=true}
  }
 })
 return residents
}
