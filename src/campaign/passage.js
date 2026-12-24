import * as T from '../../vendor/three.module.min.js'

const point=(x,z)=>new T.Vector3(x,0,z)
const shore=p=>point(p.x,p.z)
const axis=p=>point(Math.sin(p.angle),Math.cos(p.angle))
export const jetty=p=>shore(p).addScaledVector(axis(p),1.71*p.r)
export const anchor=(layout,port)=>port?jetty(layout.points[port-1]):layout.launch.clone()

// La vue de région garde le dernier mouillage. Le plan de traversée
// commence au large dans l’axe du ponton, même en revisitant une île.
export function approach(p,t){
 const behind=axis(p),end=jetty(p)
 const remaining=Math.max(0,1-Math.max(0,t)/.967)
 const span=27*p.r
 const position=end.clone().addScaledVector(behind,span*remaining**1.65)
 return {position,behind,direction:behind.clone().negate(),yaw:p.angle}
}
