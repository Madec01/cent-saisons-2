// Les durées sont en heures de l'île. Le pas est mesuré sur la courbe
// en trois dimensions, pour garder la même cadence en montée et en plaine.
const {abs,atan2,cos,sin,hypot,min,max,PI}=Math
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
export const pace=1.67
const angle=(a,b)=>atan2(b.x-a.x,b.z-a.z)
const delta=a=>atan2(sin(a),cos(a))

export function schedule(route,day,entry=false,pause=.57){
 const points=route.points
 let distance=0,bend=0,turn=0
 for(let i=0;i<points.length;i++){
  const p=points[i],a=points[max(0,i-4)],b=points[min(points.length-1,i+4)]
  if(i){
   const prev=points[i-1]
   distance+=hypot(p.x-prev.x,p.y-prev.y,p.z-prev.z)
  }
  p.s=distance
  p.heading=p.at===0?angle(points[0],points.find(q=>q.at>0)):p.at===route.length?points[i-1].heading:angle(a,b)
  p.turn=p.at===a.at||p.at===b.at?0:delta(angle(p,b)-angle(a,p))
  if(abs(p.turn)>bend&&p.at>.58&&p.at<route.length-.45){bend=abs(p.turn);turn=i}
 }
 // Un arrêt d'observation et, si nécessaire, une hésitation avant le virage.
 const stops=[]
 function stop(index,duration,look){
  const p=points[index]
  if(p.s<.42||distance-p.s<.42||stops.some(q=>abs(q.s-p.s)<.9))return
  p.hold=duration;p.look=look
  stops.push(p)
 }
 if(!entry&&distance>1.55){
  if(!route.sky&&bend>.43)stop(max(0,turn-4),.27,Math.sign(points[turn].turn)*.34)
  const target=route.view??Math.round((points.length-1)*(.46+.13*sin(day*2.4)))
  stop(target,pause,day%2?.54:-.54)
 }
 let hours=0
 for(let i=0;i<points.length;i++){
  const p=points[i]
  let nearest=min(p.s,distance-p.s)
  for(const q of stops)nearest=min(nearest,abs(q.s-p.s))
  p.speed=pace*min(1,Math.sqrt(nearest/.17))*(1-.41*smooth(abs(p.turn)/1.32))
  if(i){
   const prev=points[i-1]
   hours+=2*(p.s-prev.s)/max(.01,p.speed+prev.speed)
  }
  p.arrive=hours
  hours+=p.hold||0
  p.leave=hours
 }
 return {points,hours,distance,stops}
}

export function stride(pose,walk,hour){
 const {points,distance,hours}=walk
 const t=min(hours,max(0,hour))
 let i=0,end=points.length-1
 while(end-i>1){
  const mid=(end+i)>>1
  if(points[mid].arrive<=t)i=mid
  else end=mid
 }
 const a=points[i],b=points[i+1],dt=max(0,t-a.leave)
 const f=min(1,dt/max(1e-8,b.arrive-a.leave))
 const speed=a.speed+(b.speed-a.speed)*f
 const d=min(b.s,a.s+dt*(a.speed+speed)/2)
 const u=(d-a.s)/max(1e-8,b.s-a.s)
 for(const key of ['x','y','z'])pose[key]=a[key]+(b[key]-a[key])*u
 const heading=a.heading+delta(b.heading-a.heading)*u
 pose.heading+=delta(heading-pose.heading)
 pose.look=t<a.leave?a.look*sin(PI*(t-a.arrive)/a.hold)**2:0
 pose.steps=d/.255
 pose.facing=smooth(min(d,distance-d)/.31)
 pose.walk=min(pose.facing,speed/pace)
 pose.stationary=t<=0||t>=hours
 pose.airborne=!!a.sky&&pose.y-a.level>.12
}
