// Échantillonner le ciel au pas des anciennes répétitions sur les deux axes.
window.check=()=>{
 const size=96,target=new T.WebGLRenderTarget(size,size)
 const sky=new T.ShaderMaterial({
  uniforms:{detail39,cloudMix:{value:1},mistMix:{value:1},offset:{value:new T.Vector2()},sec:{value:0}},
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:cloudCode+`
   uniform vec2 offset;
   uniform float sec;
   void main(){
    vec2 p=(gl_FragCoord.xy-48.)*.47+offset;
    gl_FragColor=vec4(weather29(p,sec),0.,1.);
   }`
 })
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),sky)
 quad.frustumCulled=false
 const previous=ren.getRenderTarget()
 function sample(x,z,time=0){
  sky.uniforms.offset.value.set(x,z)
  sky.uniforms.sec.value=time
  ren.setRenderTarget(target)
  ren.render(quad,camera)
  const pixels=new Uint8Array(size*size*4)
  ren.readRenderTargetPixels(target,0,0,size,size,pixels)
  return pixels
 }
 try{
  const origin=sample(0,0)
  function difference(pixels,channel){
   let total=0
   for(let i=channel;i<pixels.length;i+=4)total+=Math.abs(pixels[i]-origin[i])
   return total/(size*size)
  }
  const clouds=difference(sample(2*Math.PI/.58,0),0)
  const fog=difference(sample(0,2*Math.PI/1.9),1)
  const later=sample(0,0,12)
  if(clouds<6||fog<6)throw Error('Motif répété ou ciel uniforme')
  if(difference(later,0)<2||difference(later,1)<2)throw Error('Atmosphère immobile')
  sky.uniforms.cloudMix.value=sky.uniforms.mistMix.value=0
  const clear=sample(0,0)
  for(let i=0;i<clear.length;i+=4)if(clear[i]!==255||clear[i+1]!==0)throw Error('Voile par temps dégagé')
 }finally{
  ren.setRenderTarget(previous)
  quad.geometry.dispose();sky.dispose();target.dispose()
 }
}
