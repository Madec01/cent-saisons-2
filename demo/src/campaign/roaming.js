// Le jardin reste sur la case offerte. Les haltes de la maison utilisent le
// relief déjà construit, sans ajouter ni déplacer une tuile du plateau.
import {pace,schedule,stride} from './house-walk.js'
import {obstacles,plan,stars} from './house-path.js'
import {DIRS} from '../game/hex.js'
const {abs,cos,sin,hypot,min,max,PI}=Math
const clamp=x=>max(0,min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const on=(a,b)=>a.q===b.q&&a.r===b.r
const around=(a,b)=>DIRS.some(([x,z])=>a.q+x===b.q&&a.r+z===b.r)
const disk=Array.from({length:8},(_,i)=>[.24*sin(PI*i/4),.24*cos(PI*i/4)])
const names={meadow:'dans la prairie',forest:'dans une clairière',hill:'sur la colline',heath:'dans la lande',sand:'sur la plage',orchard:'au verger',water:'sur la berge',field:'au bord du champ',marsh:'au bord du marais'}

// Chercher un seuil sec et plat, de la place pour les marches et pour Nila.
function clearing(t,blocked){
 if(t.legend)return {tile:t,x:t.x,z:t.z,y:t.H(t.x,t.z)}
 if(!names[t.family]||t.ruin)return null
 const lots=t.sites311?.lots||t.lots||[]
 for(let i=0;i<182;i++){
  const radius=i<32?.19*Math.sqrt(i):.113*Math.sqrt(i-32),a=i*2.4
  const x=t.x+sin(a)*radius,z=t.z+cos(a)*radius
  if(t.trunks?.some(([u,v])=>hypot(u-x,v-z)<.44||hypot(u-x+.09,v-z-.4)<.22))continue
  if(lots.some(p=>hypot(p.x-x,p.z-z)<p.rad+.43))continue
  const y=t.H(x,z)
  if(y<.075||blocked(x,z,y)||blocked.above(x,z,y)>y+.02||abs(t.H(x-.09,z+.4)-y)>.067)continue
  const heights=disk.map(([u,v])=>t.H(x+u,z+v))
  if(heights.every(h=>abs(h-y)<.037&&h>.052))return {tile:t,x,z,y}
 }
 return null
}

// Liste ordonnée du lieu le plus ancien au dernier traversé. Chaque case
// apparaît au plus une fois, même après des centaines de nuits.
function remember(history,t){
 const index=history.findIndex(([q,r])=>t.q===q&&t.r===r)
 if(index>=0)history.splice(index,1)
 history.push([t.q,t.r])
}
function age(history,t){
 return history.findIndex(([q,r])=>t.q===q&&t.r===r)
}

function outside(to,groundAt,blocked){
 // Choisir le rivage le plus proche, même si le jardin est à l’intérieur.
 let best
 for(let i=0;i<18;i++){
  const a=PI*i/9
  for(let r=1.6;r<27;r+=.36){
   const x=to.x+sin(a)*r,z=to.z+cos(a)*r
   if(groundAt(x,z)||blocked(x,z,.09))continue
   if(!best||r<best.r)best={x,y:.09,z,r}
   break
  }
 }
 return best
}
export function roaming({house,tiles,meshes=[],props=[],groundAt,rise,set,hour,time,arrival,settle}){
 const home=tiles.find(t=>t.legend)
 const blocked=obstacles(tiles,meshes,props)
 const stops=tiles.map(t=>clearing(t,blocked)).filter(Boolean)
 const garden=stops.find(s=>s.tile.legend)
 const rest=house.rest
 let current=rest&&stops.find(s=>on(s.tile,rest))||garden
 const history=rest?.visits?.slice()||[]
 if(!history.length)remember(history,home)
 remember(history,current.tile)
 let day=rest?.day||0
 if(rest&&current===garden&&rest.side&&!blocked(home.x+rest.side*.59,home.z+.39,garden.y))
  current={...garden,x:home.x+rest.side*.59,z:home.z+.39}
 const pose={hour,day,steps:0,walk:0,awake:1,rain:0,tap:-100,stitch:-100,bird:-100,heading:0,stationary:true,arrival:false,
  ground(x,z){const h=groundAt(x,z)?.H(x,z);return h>.035?h:null}}
 function stand(){
  pose.x=current.x;pose.y=current.y;pose.z=current.z
  pose.stationary=true;pose.walk=pose.facing=pose.look=0;pose.arrival=pose.airborne=false
 }
 stand()
 let trip=null,progress=0,entry=null,attempted=false
 const duration=24-set+rise
 const phase=h=>((h+24-set)%24)/duration
 const coast=arrival&&outside(garden,groundAt,blocked)
 const route=coast&&plan(coast,garden,groundAt,blocked,true)
 if(route){
  entry={walk:schedule(route,0,true),start:time}
  pose.arrival=true
 }
 const budget=duration-.62
 // Un terrain reconstruit possède son propre cache. Ne garder que le
 // résultat de la recherche au sol, les pauses changent chaque nuit.
 const blockedPaths=new Map()
 function pathTo(to){
  if(current.tile===to.tile||current.tile.legend&&current!==garden)return plan(current,to,groundAt,blocked)
  let unreachable=blockedPaths.get(current.tile)
  if(!unreachable)blockedPaths.set(current.tile,unreachable=new Set())
  if(unreachable.has(to.tile))return null
  const route=plan(current,to,groundAt,blocked)
  if(!route)unreachable.add(to.tile)
  return route
 }
 function depart(){
  attempted=true
  const options=stops.filter(s=>!on(current.tile,s.tile)&&distance(current,s)<budget*pace)
  const previous=history.at(-2)
  const back=s=>previous&&previous[0]===s.tile.q&&previous[1]===s.tile.r
  // Après le premier tour, explorer à nouveau les lieux oubliés depuis le plus longtemps.
  let targets=tiles.filter(t=>age(history,t)<0)
  const lastPlaces=targets.length>0&&targets.length<=3
  if(!targets.length)targets=tiles.filter(t=>age(history,t)<min(3,history.length-2))
  const range=s=>min(20,...targets.map(t=>distance(s,t)))
  const rank=s=>age(history,s.tile)*20+distance(current,s)+(back(s)?1000:0)
  options.sort((a,b)=>rank(a)-rank(b))
  if(current.tile.legend){
   const side=day%2?-1:1
   options.push({...garden,x:home.x+side*.59,z:home.z+.39})
  }
  function tryPath(to,route){
   if(!route)return false
   // Une excursion depuis le même seuil peut raccourcir la pause,
   // jamais accélérer les pas pour rattraper le lever du soleil.
   const walk=schedule(route,day+1,false,to===current&&duration<=8?.27:.57)
   if(walk.hours>budget)return false
   trip={to,route,walk,start:(duration-walk.hours)*.53}
   pose.day=day+1
   return true
  }
  // D’abord un chemin au sol vers une halte neuve et proche. Les autres
  // lieux se découvrent en passant, y compris les massifs sans seuil plat.
  const tried=new Set()
  function ground(to){
   if(tried.has(to))return false
   tried.add(to)
   return tryPath(to,pathTo(to))
  }
  for(const to of options){
   if(to.tile===current.tile||!targets.includes(to.tile)||distance(to,current)>5.6)continue
   if(ground(to))return
  }
  const tours=[]
  for(const t of targets)for(const to of options){
   if(to.tile===current.tile||to.tile===t)continue
   // Une vue depuis la lisière suffit, même en bord d'île.
   const dx=(current.x+to.x)/2-t.x,dz=(current.z+to.z)/2-t.z
   const k=min(1,1.32/max(.01,hypot(dx,dz)))
   const via={x:t.x+dx*k,z:t.z+dz*k}
   const length=distance(current,via)+distance(via,to)
   if(length<budget*pace-.7)tours.push({to,via,length})
  }
  const priority=t=>t.length+(back(t.to)?100:0)+(age(history,t.to)>=0?3:0)
  tours.sort((a,b)=>priority(a)-priority(b))
  for(const {to,via} of tours.slice(0,16)){
   if(back(to)&&options.length>1)continue
   if(tryPath(to,stars(current,to,via,groundAt,blocked,day+1)))return
  }
  if(targets.length&&day>0){
   // Pour les dernières cases, se rapprocher de la lisière la nuit
   // précédente au lieu de refaire le tour de toutes les anciennes haltes.
   const score=s=>(back(s)?500:0)+(age(history,s.tile)<0?0:40+age(history,s.tile)*(lastPlaces?.22:4))
    +range(s)*(lastPlaces?14:2)+distance(current,s)
   options.sort((a,b)=>score(a)-score(b))
  }
  // Une crête isolée peut demander une excursion depuis le même seuil.
  // Ce circuit n’est proposé que s’il fait découvrir une case visée.
  if(day>0)for(const t of targets){
   const d=distance(current,t)
   if(d<1.6||2*(d-1.54)>budget*pace-1)continue
   const dx=(current.x-t.x)/d,dz=(current.z-t.z)/d
   const edge=1.69/max(abs(dx),abs(.5*dx+.866*dz),abs(.5*dx-.866*dz))
   const via={x:t.x+dx*edge,z:t.z+dz*edge}
   if(tryPath(current,stars(current,current,via,groundAt,blocked,day+1)))return
  }
  for(const to of options){
   if(ground(to))return
   if(to.tile!==current.tile&&tryPath(to,stars(current,to,null,groundAt,blocked,day+1)))return
  }
 }
 function position(h){
  if(trip)progress=clamp((phase(h)*duration-trip.start)/trip.walk.hours)
 }
 // Les reconstructions du décor (pose, météo, saisons) ne simulent pas une nuit.
 if(!entry&&phase(hour)>.02&&phase(hour)<1){
  depart()
  position(hour)
 }
 function followNight(){
  // Retirer seulement les temps morts de la visite guidée. Une heure de
  // marche a la même durée à l’écran, quelle que soit la halte choisie.
  trip=null;stand();attempted=false;progress=0
  if(entry)entry=null
  depart()
  if(trip)trip.guided=true
  const hours=trip?.walk.hours??0,start=trip?.start??duration/2
  const travel=hours*3.1
  return {duration:6.5+travel,hour(age){
   if(age<3)return start*smooth(age/3)
   if(age<3+travel)return start+(age-3)/3.1
   return start+hours+(duration+1.85-start-hours)*smooth((age-3-travel)/3.5)
  }}
 }
 function advance(h){
  const next=phase(h)
  pose.hour=h
  if(entry)return
  if(next<1){
   if(next<=.02&&trip&&!trip.guided){trip=null;pose.day=day;stand()}
   if(next<=.02&&!trip)attempted=false
   if(next>.02&&!trip&&!attempted)depart()
   position(h)
  }else {
   attempted=false
   if(!trip)return
   let last
   for(const point of trip.route.points){
    const t=groundAt(point.x,point.z)
    if(t&&t!==last&&t!==current.tile)remember(history,t)
    last=t
   }
   remember(history,current.tile)
   current=trip.to
   remember(history,current.tile)
   day++
   const {q,r}=current.tile
   const record={q,r,day,visits:history.slice()}
   if(current.tile.legend&&current.x!==home.x)record.side=Math.sign(current.x-home.x)
   trip=null;progress=0
   stand()
   settle(record,h)
  }
 }
 function update(now,h,rain,reduced=false){
  pose.rain=rain;pose.hour=h
  const n=phase(h)
  // Les volets se ferment au crépuscule et s’ouvrent pour le départ et l’aube.
  pose.awake=n>=1?1:1-smooth(n/.06)+smooth((n-.07)/.09)-smooth((n-.91)/.065)+smooth((n-.975)/.025)
  if(entry){
   const u=reduced?1:clamp((now-entry.start)/entry.walk.hours)
   stride(pose,entry.walk,u*entry.walk.hours)
   pose.awake=1
   if(u===1){entry=null;stand()}
  }else if(trip){
   if(!reduced)stride(pose,trip.walk,progress*trip.walk.hours)
   else stand()
  }
 }
 return {pose,advance,update,followNight,get trip(){return trip},get progress(){return progress},
  get address(){return current.tile},
  get neighbors(){return tiles.filter(t=>!t.legend&&around(current.tile,t))},
  get location(){return current.tile.legend?'dans son jardin':names[current.tile.family]}}
}
