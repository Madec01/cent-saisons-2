import * as T from '../../vendor/three.module.min.js'

const point=(x,z)=>new T.Vector3(x,0,z)
const shore=p=>point(p.x,p.z)
const axis=p=>point(Math.sin(p.angle),Math.cos(p.angle))
export const jetty=p=>shore(p).addScaledVector(axis(p),1.71*p.r)
export function anchor(layout,port){
 const p=layout.points.find(p=>p.id===port)
 return p?jetty(p):layout.launch.clone()
}

// La vue de région garde le dernier mouillage. Le plan de traversée
// commence au large dans l’axe du ponton, même en revisitant une île.
export function approach(p,t){
 const behind=axis(p),end=jetty(p)
 const remaining=Math.max(0,1-Math.max(0,t)/.967)
 const span=27*p.r
 const position=end.clone().addScaledVector(behind,span*remaining**1.65)
 return {position,behind,direction:behind.clone().negate(),yaw:p.angle}
}

// Les coordonnées du bateau dans le cadre servent de pivot au zoom.
// La distance évolue en proportion du champ visible, de la carte au pont.
export const pitch=1.04
export const offshore=.16
const {cos,sin,atan,tan,PI}=Math
const mix=(a,b,t)=>a+(b-a)*t
function ease(t,a,b){
 const u=Math.min(1,Math.max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}
export function passage(area,port,id,t,time){
 const {distance,aspect,points}=area,wide=aspect>1
 const p=points.find(p=>p.id===id),start=anchor(area,port),mooring=points.find(p=>p.id===port)
 const zoom=ease(t,0,.187),turn=ease(t,.022,.171)
 const tilt=ease(t,.158,.288),rise=ease(t,.63,1)
 const close=tilt*(1-rise)
 // Départ à vitesse nulle. L’accélération rejoint la route rectiligne
 // sans changer de vitesse au moment où l’horizon entre dans le cadre.
 const ramp=.13,u=Math.max(0,t-.14)
 const progress=(u<ramp?u*u/(2*ramp):u-ramp/2)/(.827-ramp/2)
 const course=approach(p,.967*progress)
 // Écarter la poupe du ponton avant de prendre le cap, même quand
 // on revient sur la même île. Le quai sort du champ par le haut.
 const exit=mooring?axis(mooring).multiplyScalar(2.65*ease(t,.018,.14)):point(0,0)
 const offset=start.clone().add(exit).sub(approach(p,0).position)
 const position=course.position.add(offset)
 const yaw=mix(2.59-PI,p.angle,ease(t,.014,.14)),azimuth=p.angle*turn
 const behind=point(sin(yaw),cos(yaw))
 const scale=mix(1.94,.77,zoom)
 const speed=ease(t,.14,.245)*(1-ease(t,.79,.97))
 const fov=mix(360/13,wide?35:47,close)
 const pull=wide?4.7:3.58,up=(wide?1.52:1.36)+.022*sin(time*1.41)
 const angle=mix(Math.atan2(up,pull),pitch,rise)
 const sight=angle-mix(Math.atan2(up,pull)-atan(wide?.093:.13),.094,rise)
 const range=mix(Math.hypot(pull,up),wide?15:Math.max(21.5,11.9/aspect),rise)
 // Première image identique à la caméra régionale, y compris si le bateau
 // est excentré. Le regard se redresse seulement une fois derrière lui.
 const depth=distance+.047*sin(pitch)-start.z*cos(pitch)
 const initialY=(-.047*cos(pitch)-start.z*sin(pitch))/depth
 const look=mix(mix(pitch,1.22,zoom),sight,tilt)
 const back=point(sin(azimuth)*cos(look),cos(azimuth)*cos(look))
 back.y=sin(look)
 const right=point(cos(azimuth),-sin(azimuth))
 const vertical=back.clone().cross(right)
 const x=start.x/depth*(1-zoom)
 const y=mix(mix(initialY,-.12*tan(PI/13),zoom),-tan(angle-sight),tilt)
 const near=mix(5.2,range*cos(angle-sight),tilt)
 const d=depth*(near/depth)**zoom
 const camera=position.clone().addScaledVector(back,d).addScaledVector(right,-x*d).addScaledVector(vertical,-y*d)
 return {position,behind,direction:behind.clone().negate(),yaw,scale,camera,centre:camera.clone().sub(back),
  fov,close,speed,offset,zoom,coast:1-ease(t,.105,offshore)}
}
