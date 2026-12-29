import * as T from '../../vendor/three.module.min.js'

// Le cliché conserve les couleurs et l'anticrénelage de l'écran. Seule
// la distance est relue à résolution réduite, sans ombres ni transparences.
export function portraitLens(renderer){
 const screen=renderer.domElement,quad=new T.Scene(),eye=new T.Camera()
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide})
 const uniforms={
  shot:{value:null},rangeMap:{value:null},lens:{value:new T.Matrix4()},
  radius:{value:new T.Vector2()},reach:{value:1}
 }
 const material=new T.ShaderMaterial({
  uniforms,depthTest:false,depthWrite:false,toneMapped:false,
  vertexShader:`
   varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 coord;
   uniform sampler2D shot,rangeMap;
   uniform mat4 lens;
   uniform float reach;
   uniform vec2 radius;
   float distanceAt(vec2 uv){
    vec4 pos=lens*vec4(uv*2.-1.,texture2D(rangeMap,uv).r*2.-1.,1.);
    return -pos.z/pos.w;
   }
   void main(){
    float center=distanceAt(vec2(.5));
    float pixel=distanceAt(coord);
    float amount=smoothstep(.094,.5,abs(pixel-center)/reach);
    vec3 rgb=texture2D(shot,coord).rgb;
    if(amount>.028){
     float weight=1.;
     vec2 offset=vec2(1.,0.);
     for(int i=0;i<14;i++){
      offset=mat2(-.73737,.67549,-.67549,-.73737)*offset;
      vec2 uv=coord+amount*radius*offset*sqrt((float(i)+.5)/14.);
      float w=1.-smoothstep(.08,.31,abs(distanceAt(uv)-pixel)/reach);
      rgb+=w*texture2D(shot,uv).rgb;
      weight+=w;
     }
     rgb/=weight;
    }
    gl_FragColor=vec4(rgb,1.);
   }`
 })
 const film=new T.Mesh(new T.PlaneGeometry(2,2),material)
 film.frustumCulled=false
 quad.add(film)
 let target
 function release(){
  target?.dispose()
  target=null
  uniforms.rangeMap.value=null
  uniforms.shot.value?.dispose()
  uniforms.shot.value=null
 }
 function expose(scene,camera,span){
  const {width:w,height:h}=screen
  if(!w||!h||renderer.getContext().isContextLost())return
  const shot=uniforms.shot
  if(shot.value?.image.width!==w||shot.value?.image.height!==h){
   release()
   shot.value=new T.FramebufferTexture(w,h)
   shot.value.minFilter=shot.value.magFilter=T.LinearFilter
   const scale=Math.min(1,768/Math.max(w,h))
   const x=Math.ceil(w*scale),y=Math.ceil(h*scale)
   target=new T.WebGLRenderTarget(x,y,{depthTexture:new T.DepthTexture(x,y)})
   uniforms.rangeMap.value=target.depthTexture
  }
  renderer.copyFramebufferToTexture(shot.value)
  const hidden=[],previous=scene.overrideMaterial,prior=renderer.getRenderTarget()
  const shadows=renderer.shadowMap.needsUpdate
  try{
   scene.traverseVisible(o=>{
    if(o.material&&(!o.isMesh||o.material.depthWrite===false||o.material.transparent)){
     hidden.push(o);o.visible=false
    }
   })
   renderer.shadowMap.needsUpdate=false
   scene.overrideMaterial=depth
   renderer.setRenderTarget(target)
   renderer.render(scene,camera)
  }finally{
   renderer.setRenderTarget(prior)
   renderer.shadowMap.needsUpdate=shadows
   scene.overrideMaterial=previous
   for(const o of hidden)o.visible=true
  }
  uniforms.lens.value.copy(camera.projectionMatrixInverse)
  uniforms.reach.value=Math.max(1.6,span/Math.max(1,w/h))
  uniforms.radius.value.set(1/w,1/h).multiplyScalar(Math.min(9,.006*Math.min(w,h)))
  renderer.render(quad,eye)
 }
 return {expose,release}
}
