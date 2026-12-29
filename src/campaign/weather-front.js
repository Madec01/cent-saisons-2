// Un même front en coordonnées du monde pour les particules, la lumière
// et l'écoute. Les basses pressions se déplacent plus vite au large.
const belts=[
 [.23,.08,.28],  // Nord
 [.27,-.11,.39], // Opale
 [.15,.22,.33],  // montagnes
 [.32,.09,.38]   // plateaux secs
]
export function climateBand(region,storm,soft,field){
 const [x,z,speed]=belts[region]||belts[0]
 field.set(x,z,speed*(soft?.35:1),.04+.48*storm)
}
export function localCover(field,x,z,time){
 const wave=x*field.x+z*field.y-time*field.z
 const cross=z*field.x-x*field.y
 const value=.5+.46*Math.cos(wave+.64*Math.sin(cross+wave*.31))+.16*Math.sin(cross*1.67+wave*.53)
 const f=Math.max(0,Math.min(1,(value-.1)/.65))
 return field.w+(1-field.w)*f*f*(3-2*f)
}
export const frontGLSL=`
 uniform vec4 band58;
 float frontRain(vec2 q,float sec){
   float wave=dot(q,band58.xy)-sec*band58.z;
   float across=dot(q,vec2(-band58.y,band58.x));
   float v=.5+.46*cos(wave+.64*sin(across+wave*.31))+.16*sin(across*1.67+wave*.53);
   return mix(band58.w,1.,smoothstep(.1,.75,v));
 }`
