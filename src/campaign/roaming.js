// Le jardin reste sur la case offerte. Les haltes de la maison utilisent le
// relief déjà construit, sans ajouter ni déplacer une tuile du plateau.
import {obstacles,plan} from './house-path.js'
import {DIRS} from '../game/hex.js'
const {abs,atan2,cos,sin,hypot,min,max,PI}=Math
const clamp=x=>max(0,min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const on=(a,b)=>a.q===b.q&&a.r===b.r
const mix=(a,b,u)=>a+(b-a)*u
const around=(a,b)=>DIRS.some(([x,z])=>a.q+x===b.q&&a.r+z===b.r)
const disk=Array.from({length:8},(_,i)=>[.24*sin(PI*i/4),.24*cos(PI*i/4)])
const names={meadow:'dans la prairie',forest:'dans une clairière',hill:'sur la colline',heath:'dans la lande',sand:'sur la plage',orchard:'au verger'}

// Chercher un seuil sec et plat, de la place pour les marches et pour Nila.
function clearing(t,blocked){
 if(t.legend)return {tile:t,x:t.x,z:t.z,y:t.H(t.x,t.z)}
 if(!names[t.family]||t.ruin)return null
 const lots=t.sites311?.lots||t.lots||[]
 for(let i=0;i<32;i++){
  const radius=.19*Math.sqrt(i),a=i*2.4
  const x=t.x+sin(a)*radius,z=t.z+cos(a)*radius
  if(t.trunks?.some(([u,v])=>hypot(u-x,v-z)<.44||hypot(u-x+.09,v-z-.4)<.22))continue
  if(lots.some(p=>hypot(p.x-x,p.z-z)<p.rad+.43))continue
  const y=t.H(x,z)
  if(y<.075||blocked(x,z,y)||abs(t.H(x-.09,z+.4)-y)>.067)continue
  const heights=disk.map(([u,v])=>t.H(x+u,z+v))
  if(heights.every(h=>abs(h-y)<.037&&h>.052))return {tile:t,x,z,y}
 }
 return null
}

function destinations(stops,from,day){
 const options=stops.filter(s=>!on(s.tile,from.tile))
 const rank=s=>distance(from,s)+(s.tile.legend?2:0)
 options.sort((a,b)=>rank(a)-rank(b)||a.tile.q-b.tile.q||a.tile.r-b.tile.r)
 const pool=options.filter(s=>rank(s)<=rank(options[0])+3.4)
 if(!pool.length)return []
 const first=pool[(day-1)%min(pool.length,4)]
 return [first,...options.filter(s=>s!==first)]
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
function walk(pose,route,u){
 const {length,points}=route
 const k=clamp(u),d=length*(k*.55+smooth(k)*.45)
 let i=1
 while(i<points.length-1&&points[i].at<d)i++
 const a=points[i-1],b=points[i],v=(d-a.at)/(b.at-a.at)
 for(const key of ['x','y','z'])pose[key]=mix(a[key],b[key],v)
 const ahead=points[min(points.length-1,i+2)],behind=points[max(0,i-3)]
 const heading=atan2(ahead.x-behind.x,ahead.z-behind.z)
 pose.heading+=atan2(sin(heading-pose.heading),cos(heading-pose.heading))
 pose.steps=d/.255
 pose.walk=smooth(min(d,length-d)/.31)
 pose.stationary=false
}

export function roaming({house,tiles,meshes=[],props=[],groundAt,rise,set,hour,time,arrival,previous,settle}){
 const home=tiles.find(t=>t.legend)
 const blocked=obstacles(tiles,meshes,props)
 const stops=tiles.map(t=>clearing(t,blocked)).filter(Boolean)
 const garden=stops.find(s=>s.tile.legend)
 const rest=house.rest
 let current=rest&&stops.find(s=>on(s.tile,rest))||garden
 let day=rest?.day||0
 if(rest&&current===garden&&rest.side&&!blocked(home.x+rest.side*.59,home.z+.39,garden.y))
  current={...garden,x:home.x+rest.side*.59,z:home.z+.39}
 const pose={hour,day,steps:0,walk:0,awake:1,rain:0,tap:-100,heading:0,stationary:true,arrival:false,
  ground(x,z){const h=groundAt(x,z)?.H(x,z);return h>.035?h:null}}
 function stand(){
  pose.x=current.x;pose.y=current.y;pose.z=current.z
  pose.stationary=true;pose.walk=0;pose.arrival=false
 }
 stand()
 let trip=null,progress=0,entry=null,attempted=false
 const duration=24-set+rise
 const phase=h=>((h+24-set)%24)/duration
 const coast=arrival&&outside(garden,groundAt,blocked)
 const route=coast&&plan(coast,garden,groundAt,blocked,true)
 if(route){
  entry={route,start:time,duration:min(6,2.8+route.length*.23)}
  pose.arrival=true
 }
 function depart(target){
  const saved=target&&stops.find(s=>on(s.tile,target)&&!on(s.tile,current.tile))
  attempted=true
  const options=destinations(stops,current,day+1)
  if(saved)options.unshift(saved)
  // Si les clairières sont fermées, rester du côté accessible du jardin.
  if(current.tile.legend){
   const side=day%2?-1:1
   options.push({...garden,x:home.x+side*.59,z:home.z+.39})
  }
  let coast
  for(const to of new Set(options)){
   if(coast&&(to.tile===current.tile||distance(to,current)>coast.route.length))break
   const route=plan(current,to,groundAt,blocked)
   if(!route)continue
   // Privilégier la terre ferme quand une autre halte est à portée.
   if(route.points.filter(p=>p.water).length>route.points.length*.45){
    if(!coast||route.length<coast.route.length)coast={to,route}
    if(to!==saved)continue
   }
   trip={to,route}
   break
  }
  trip??=coast
  if(trip)pose.day=day+1
 }
 // Les reconstructions du décor (pose, météo, saisons) ne simulent pas une nuit.
 if(!arrival&&phase(hour)>.06&&phase(hour)<1){
  depart(previous?.trip?.to.tile)
  progress=previous?.trip?previous.progress:clamp((phase(hour)-.06)/.915)
 }
 function advance(h,now){
  const next=phase(h)
  pose.hour=h
  if(entry)return
  if(next<1){
   if(next<=.06&&trip){trip=null;pose.day=day;stand()}
   if(next<=.06)attempted=false
   if(next>.06&&!trip&&!attempted)depart()
   if(trip)progress=clamp((next-.06)/.915)
  }else {
   attempted=false
   if(!trip)return
   current=trip.to
   day++
   const {q,r}=current.tile
   const record={q,r,day}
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
   const u=reduced?1:clamp((now-entry.start)/entry.duration)
   walk(pose,entry.route,u)
   pose.awake=1
   if(u===1){entry=null;stand()}
  }else if(trip){
   if(!reduced)walk(pose,trip.route,progress)
   else stand()
  }
 }
 return {pose,advance,update,get trip(){return trip},get progress(){return progress},
  get address(){return current.tile},
  get neighbors(){return tiles.filter(t=>!t.legend&&around(current.tile,t))},
  get location(){return current.tile.legend?'dans son jardin':names[current.tile.family]}}
}
