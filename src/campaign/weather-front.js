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
 }
 // Le sillage humide, retardé par rapport au rideau de pluie.
 float frontWet(vec2 q,float sec){
   return .18+.48*frontRain(q,sec-1.6)+.34*frontRain(q,sec-4.9);
 }`

// Les rafales suivent la course des nuages. L'onde large précède les
// frémissements plus courts qui brisent l'uniformité des plantations.
export function windPulse(field,x,z,t,storm){
 const wave=t*field.z-(x*field.x+z*field.y)
 const fine=wave*5.7
 const broad=Math.max(0,Math.sin(wave*1.35+.59*Math.sin(z*.62-x*.34)))
 const surge=broad*broad
 return .32+.5*surge+.24*Math.sin(fine)+.14*Math.sin(fine*1.83+z*2)+
  storm*(.29+.48*surge+.1*Math.sin(fine*2.7))
}
export const windPulseGLSL=`
 uniform vec4 band58;
 float windPulse(vec2 q,float t,float storm){
   float wave=t*band58.z-dot(q,band58.xy);
   float fine=wave*5.7;
   float broad=max(0.,sin(wave*1.35+.59*sin(q.y*.62-q.x*.34)));
   float surge=broad*broad;
   return .32+.5*surge+.24*sin(fine)+.14*sin(fine*1.83+q.y*2.)+
    storm*(.29+.48*surge+.1*sin(fine*2.7));
 }`

// L'eau reste plus longtemps la nuit et sous une couverture épaisse.
// L'accumulation reste linéaire et indépendante du nombre d'images.
export function dampSoil(amount,dt,w,dry,night){
 const evaporation=dry*(1-.41*night)*(1-.24*w.cloud)*(1-w.rain)
 const downpour=w.rain*(.095+.031*w.storm)
 return Math.max(0,Math.min(1,amount+dt*(downpour-evaporation)))
}

export function snowDepth(amount,dt,w,dry,night){
 const thaw=(dry*(1-.55*night)+.099*w.rain)*(1-w.snow)
 return Math.max(0,Math.min(1,amount+dt*(w.snow*.096-thaw)))
}

// Une seule nappe verticale, inclinée vers le soleil. Les fentes du banc
// nuageux sont projetées sur le sol et restent en place lors d'une rotation.
export function sunShafts(T,scene,band58,mapUV,detail39,time){
 const strength={value:0},rise={value:new T.Vector2()},tint={value:new T.Color()}
 const material=new T.ShaderMaterial({
  uniforms:{band58,detail39,time,strength,rise,tint},
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:`
   uniform vec2 rise;
   varying vec2 ground;
   varying vec2 extent;
   void main(){
     extent=uv;
     vec4 p=modelMatrix*vec4(position,1.);
     ground=p.xz;
     p.xz+=p.y*rise;
     gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:frontGLSL+`
   uniform float time,strength;
   uniform sampler2D detail39;
   uniform vec3 tint;
   varying vec2 ground;
   varying vec2 extent;
   void main(){
     float sky=frontRain(ground,time);
     float opening=1.-smoothstep(.19,.89,sky);
     vec2 shaft=texture2D(detail39,ground*.031-band58.xy*time*.086).rg;
     float window=smoothstep(.35,.8,.58*shaft.x+.42*shaft.y);
     float fade=smoothstep(.0,.53,extent.y)*(1.-smoothstep(.48,1.,extent.y));
     fade*=1.-smoothstep(.24,.5,abs(extent.x-.5));
     gl_FragColor=vec4(tint,strength*window*opening*fade);
   }`
 })
 material.forceSinglePass=true
 const mesh=new T.Mesh(new T.PlaneGeometry(1,1),material)
 mesh.visible=false
 mesh.frustumCulled=false
 scene.add(mesh)
 return function frame(available,weather,night,sun,yaw,span){
  const light=(1-night)*(1-weather.rain)*(1-weather.snow)
  const power=light*(.084*weather.cloud+.036*weather.haze)
  mesh.visible=!!available&&power>.004&&span<32
  if(!mesh.visible)return
  const {x,y,z}=mapUV.value
  const reach=Math.min(24,.81/x)
  mesh.scale.set(reach,5.6,1)
  mesh.position.set((.5-y)/x,2.8,(.5-z)/x)
  mesh.rotation.y=yaw
  const slope=Math.max(16,sun.position.y)
  rise.value.set(sun.position.x/slope,sun.position.z/slope)
  tint.value.copy(sun.color)
  strength.value=power*Math.min(1,(32-span)/12)*Math.min(1,sun.intensity*.78)
 }
}
