// Le jardin reste sur la case offerte. Les haltes de la maison utilisent le
// relief déjà construit, sans ajouter ni déplacer une tuile du plateau.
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
function clearing(t){
 if(t.legend)return {tile:t,x:t.x,z:t.z,y:t.H(t.x,t.z)}
 if(!names[t.family]||t.ruin)return null
 const lots=t.sites311?.lots||t.lots||[]
 for(let i=0;i<32;i++){
  const radius=.19*Math.sqrt(i),a=i*2.4
  const x=t.x+sin(a)*radius,z=t.z+cos(a)*radius
  if(t.trunks?.some(([u,v])=>hypot(u-x,v-z)<.44||hypot(u-x+.09,v-z-.4)<.22))continue
  if(lots.some(p=>hypot(p.x-x,p.z-z)<p.rad+.43))continue
  const y=t.H(x,z)
  if(y<.075||abs(t.H(x-.09,z+.4)-y)>.067)continue
  const heights=disk.map(([u,v])=>t.H(x+u,z+v))
  if(heights.every(h=>abs(h-y)<.037&&h>.052))return {tile:t,x,z,y}
 }
 return null
}

function nextStop(stops,from,day){
 const options=stops.filter(s=>!on(s.tile,from.tile))
 if(!options.length){
  // Même au premier tour, la maison peut changer de côté dans son jardin.
  const t=from.tile
  return {tile:t,x:t.x+(day%2?.59:-.59),z:t.z+.39,y:.175}
 }
 const rank=s=>distance(from,s)+(s.tile.legend?2:0)
 options.sort((a,b)=>rank(a)-rank(b)||a.tile.q-b.tile.q||a.tile.r-b.tile.r)
 const pool=options.filter(s=>rank(s)<=rank(options[0])+3.4)
 return pool[(day-1)%min(pool.length,4)]
}

// Essayer plusieurs chemins courbes, puis franchir les obstacles inévitables
// en quelques pas dans les étoiles. Le profil de hauteur est calculé une fois.
function path(from,to,groundAt,arrival){
 const dx=to.x-from.x,dz=to.z-from.z,len=hypot(dx,dz)||1
 const count=max(16,Math.ceil(len/.09))
 let best=Infinity,points
 for(const bend of [0,.48,-.48,1,-1,1.56,-1.56]){
  let cost=abs(bend)*2
  const route=[]
  for(let i=0;i<=count;i++){
   const u=i/count,b=sin(PI*u)*bend
   const x=from.x+u*dx-b*dz/len,z=from.z+u*dz+b*dx/len
   const t=groundAt(x,z),h=t?.H(x,z)??0
   let y=max(h,.042)
   if(!t||h<.04){
    y=.083+.064*sin(PI*u)
    cost+=arrival?.035:.34
   }else if(i>1&&i<count-1){
    const crowded=t.trunks?.some(([a,b])=>(x-a)**2+(z-b)**2<.39**2)
    const building=(t.sites311?.lots||t.lots||[]).some(p=>hypot(p.x-x,p.z-z)<p.rad+.27)
    const tree=t.legend&&abs(abs(x-t.x)-1)<.50&&abs(z-t.z+.79)<.5
    if(crowded||building||tree){cost+=2;y+=building?1.19:.98}
    cost+=max(0,h-.23)*2
   }
   route.push({x,y,z})
  }
  if(cost<best){best=cost;points=route}
  if(best<.01)break
 }
 let length=0
 const heights=points.map(p=>p.y)
 for(let i=0;i<points.length;i++){
  const p=points[i]
  if(i)length+=distance(points[i-1],p)
  p.at=length
  // Anticiper la montée pour ne pas heurter les cimes à pleine vitesse.
  for(let j=max(0,i-18);j<=min(count,i+18);j++){
   p.y=max(p.y,heights[j]-.006*(i-j)**2)
  }
  const fade=smooth(min(i,count-i)/5)
  p.y=mix(i<count/2?from.y:to.y,p.y,fade)
 }
 return {length,points}
}
function outside(to,groundAt){
 // Choisir le rivage le plus proche, même si le jardin est à l’intérieur.
 let best
 for(let i=0;i<18;i++){
  const a=PI*i/9
  for(let r=1.6;r<27;r+=.36){
   const x=to.x+sin(a)*r,z=to.z+cos(a)*r
   if(groundAt(x,z))continue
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
 const heading=atan2(b.x-a.x,b.z-a.z)
 pose.heading+=atan2(sin(heading-pose.heading),cos(heading-pose.heading))
 pose.steps=d/.255
 pose.walk=smooth(min(d,length-d)/.31)
 pose.stationary=false
}

export function roaming({house,tiles,groundAt,rise,set,hour,time,arrival,previous,settle}){
 const home=tiles.find(t=>t.legend)
 const stops=tiles.map(clearing).filter(Boolean)
 const garden=stops.find(s=>s.tile.legend)
 const rest=house.rest
 let current=rest&&stops.find(s=>on(s.tile,rest))||garden
 let day=rest?.day||0
 if(rest&&current===garden&&rest.side)current={...garden,x:home.x+rest.side*.59,z:home.z+.39}
 const pose={hour,day,steps:0,walk:0,awake:1,magic:1,rain:0,tap:-100,heading:0,stationary:true,arrival:false,
  ground(x,z){const h=groundAt(x,z)?.H(x,z);return h>.035?h:null}}
 function stand(){
  pose.x=current.x;pose.y=current.y;pose.z=current.z
  pose.stationary=true;pose.walk=0;pose.arrival=false
 }
 stand()
 let trip=null,progress=0,magicAt=-100,entry=null
 const duration=24-set+rise
 const phase=h=>((h+24-set)%24)/duration
 if(arrival){
  const route=path(outside(garden,groundAt),garden,groundAt,true)
  entry={route,start:time,duration:min(6,2.8+route.length*.23)}
  pose.arrival=true
 }
 function depart(target){
  const saved=target&&stops.find(s=>on(s.tile,target)&&!on(s.tile,current.tile))
  const to=saved||nextStop(stops,current,day+1)
  trip={to,route:path(current,to,groundAt,false)}
  pose.day=day+1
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
   if(next>.06&&!trip)depart()
   if(trip)progress=clamp((next-.06)/.915)
  }else if(trip){
   current=trip.to
   day++
   const {q,r}=current.tile
   const record={q,r,day}
   if(current.tile.legend&&current.x!==home.x)record.side=Math.sign(current.x-home.x)
   trip=null;progress=0;magicAt=now-1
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
   pose.magic=smooth((u-.77)/.23)
   pose.awake=1
   if(u===1){entry=null;stand();magicAt=now-1.6}
  }else if(trip){
   if(!reduced)walk(pose,trip.route,progress)
   else stand()
   pose.magic=1-smooth((progress-.52)/.36)
  }else pose.magic=smooth((now-magicAt)/3.1)
 }
 return {pose,advance,update,get trip(){return trip},get progress(){return progress},
  get address(){return current.tile},
  get neighbors(){return tiles.filter(t=>!t.legend&&around(current.tile,t))},
  get location(){return current.tile.legend?'dans son jardin':names[current.tile.family]}}
}
