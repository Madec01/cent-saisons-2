import * as T from '../../vendor/three.module.min.js'

// Le paysage entrant reste animé. Seule la vue sortante est gardée sur le GPU.
// Les deux passes utilisent les mêmes coordonnées écran, même après rotation.
const wave=1.28
const colors=[0xbfe8a8,0xffe9a8,0xf2c08a,0xeef4fa]
const front=/* glsl */`
 uniform float time, direction, widthPx;
 uniform vec2 size;
 // x croît dans le sens du geste, y va du bas vers le haut.
 float edge(float y){
  float t=clamp(time/1.28,0.,1.);
  float phase=time*2.35;
  float bend=sin(y*6.28+phase)*.66+sin(y*13.8-phase)*.25+sin(y*24.+phase)*.09;
  return mix(-.14,1.22,mix(t,t*t*(3.-2.*t),.34))+bend*widthPx/size.x*.62;
 }
 float along(float x){return .5+direction*(x-.5);}
`
const veil=/* glsl */`
 varying vec2 coord;
 uniform sampler2D previous;
 uniform vec3 tint;
 ${front}
 void main(){
  float d=(edge(coord.y)-along(coord.x))*size.x/widthPx;
  if(d < -0.5){gl_FragColor=texture2D(previous,coord);return;}
  if(d > 1.65)discard;
  float cover=1.-smoothstep(-.28,.28,d);
  float veil=smoothstep(-.5,.04,d)*(1.-smoothstep(.04,1.65,d));
  float rim=1.-smoothstep(.0,.076,abs(d));
  float thread=1.-smoothstep(.0,.024,abs(d-.18-.034*sin(coord.y*20.+time*4.)));
  float sheen=.43*veil+.41*rim+.18*thread;
  vec3 sparkle=mix(tint,vec3(1.,.995,.93),.83*rim+.62*thread);
  float alpha=mix(cover,1.,sheen);
  // Les couleurs copiées sont déjà dans l’espace de l’écran.
  vec3 old=texture2D(previous,coord).rgb;
  gl_FragColor=vec4(mix(old*cover,sparkle,sheen)/max(alpha,.0001),alpha);
 }
`
const drift=/* glsl */`
 ${front}
 uniform float summer,dpr;
 varying vec2 style;
 void main(){
  vec2 p=position.xy;
  float seed=position.z;
  float passed=(edge(p.y)-along(p.x))*size.x;
  float age=passed/(size.x*.92);
  float k=clamp(age/.53,0.,1.);
  style=vec2(seed,smoothstep(-.025,.055,age)*(1.-smoothstep(.15,.55,age))*(1.-smoothstep(1.13,1.52,time)));
  p.x+=(direction*k*23.+10.*sin(k*5.+seed*45.))/size.x;
  p.y+=(mix(-1.,1.,summer)*k*(23.+seed*36.)+4.*sin(k*3.+seed*21.))/size.y;
  gl_PointSize=dpr*(7.+seed*8.)*(1.-.3*k);
  gl_Position=vec4(p*2.-1.,0.,1.);
 }
`
const fleck=/* glsl */`
 varying vec2 style;
 uniform float time,season;
 void main(){
  if(style.y<.01)discard;
  float a=style.x*32.+time*(style.x*6.-3.);
  vec2 p=mat2(cos(a),-sin(a),sin(a),cos(a))*(gl_PointCoord-.5)*2.;
  float r=length(p);
  vec3 color;
  float ink;
  if(season<.5){
   // Pétales rosés, un peu recourbés.
   p.x+=.22*p.y*p.y;
   float petal=length(vec2(p.x*1.65,p.y+.13));
   ink=1.-smoothstep(.68,.86,petal);
   color=mix(vec3(1.,.62,.73),vec3(1.,.97,.91),.55+.45*p.y);
  }else if(season<1.5){
   float glow=1.-smoothstep(.0,1.,r);
   ink=glow*glow+.72*(1.-smoothstep(.02,.16,min(abs(p.x),abs(p.y))))*glow;
   color=vec3(1.,.94,.57);
  }else if(season<2.5){
   p.x+=p.y*p.y*.19;
   ink=1.-smoothstep(.35,.52,abs(p.x)+p.y*p.y*.68);
   color=mix(vec3(.94,.33,.06),vec3(1.,.88,.27),style.x*.72+step(0.,p.x)*.26);
  }else{
   float spoke=r*abs(sin(3.*atan(p.y,p.x+.0001)));
   ink=(1.-smoothstep(.15,.35,spoke))*(1.-smoothstep(.52,.92,r));
   color=vec3(.95,.99,1.);
  }
  gl_FragColor=vec4(color,ink*style.y);
 }
`

export function seasonWave(renderer){
 const canvas=renderer.domElement,scene=new T.Scene(),camera=new T.Camera()
 const uniforms={
  previous:{value:null},size:{value:new T.Vector2()},tint:{value:new T.Color()},
  direction:{value:1},widthPx:{value:54},season:{value:0},summer:{value:0},
  time:{value:0},dpr:{value:1}
 }
 const shader=(vertexShader,fragmentShader)=>new T.ShaderMaterial({
  uniforms,vertexShader,fragmentShader,transparent:true,depthTest:false,depthWrite:false,toneMapped:false
 })
 const curtain=new T.Mesh(new T.PlaneGeometry(2,2),shader(
  'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',veil))
 curtain.frustumCulled=false
 scene.add(curtain)
 const data=new T.BufferAttribute(new Float32Array(180*3),3)
 const dust=new T.Points(new T.BufferGeometry().setAttribute('position',data),shader(drift,fleck))
 dust.frustumCulled=false;dust.renderOrder=1;scene.add(dust)
 const projected=new T.Vector3(),pose=new T.Matrix4()
 let start=null
 function stop(){
  uniforms.previous.value?.dispose()
  uniforms.previous.value=null
  start=null
 }
 function begin(direction,season,view,tiles,density){
  stop()
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h||renderer.getContext().isContextLost())return
  const texture=new T.FramebufferTexture(canvas.width,canvas.height)
  renderer.copyFramebufferToTexture(texture)
  uniforms.previous.value=texture
  uniforms.size.value.set(w,h)
  uniforms.widthPx.value=Math.min(100,w*.14)
  uniforms.dpr.value=canvas.width/w
  uniforms.direction.value=direction
  uniforms.season.value=season
  uniforms.tint.value.setHex(colors[season],T.NoColorSpace)
  uniforms.summer.value=Number(season===1)
  pose.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse)
  // Les grains naissent sur la projection des tuiles, jamais dans le large.
  let count=0,seed=235+season
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const per=Math.min(58,Math.round((4+Math.max(0,view.projectionMatrix.elements[0]-.13)*98)*density))
  for(let i=0;i<per&&count<data.count;i++)for(const tile of tiles){
   const a=random()*Math.PI*2,r=Math.sqrt(random())*1.56
   projected.set(tile.x+r*Math.sin(a),.25+random()*.72,tile.z+r*Math.cos(a)).applyMatrix4(pose)
   if(Math.abs(projected.x)>1||Math.abs(projected.y)>1)continue
   data.setXYZ(count++,.5+.5*projected.x,.5+.5*projected.y,random())
   if(count===data.count)break
  }
  data.needsUpdate=true
  dust.geometry.setDrawRange(0,count)
 }
 const current=new T.Matrix4()
 function render(view,clock){
  const old=uniforms.previous.value
  if(!old)return
  start??=clock
  const age=clock-start
  if(age>=wave+.24||canvas.width!==old.image.width||canvas.height!==old.image.height||
     !current.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse).equals(pose)){
   stop()
   return
  }
  uniforms.time.value=age
  curtain.visible=age<wave
  const clear=renderer.autoClear
  renderer.autoClear=false
  try{renderer.render(scene,camera)}finally{renderer.autoClear=clear}
 }
 return {begin,render,stop,get active(){return !!uniforms.previous.value}}
}
