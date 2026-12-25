// Mesure en mer ouverte pour isoler le contraste du fond du halo des rives.
window.check=()=>{
 const size=48,target=new T.WebGLRenderTarget(size,size)
 const u=sea.material.uniforms
 const shelf=shallows()
 shelf.refresh([cell(0,0,0)],0,false,[])
 const field=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1)
 field.needsUpdate=true
 const uniforms={...u,...shelf.uniforms,cloudMix:{value:0},mistMix:{value:0},
  dusk:{value:0},sideSun:{value:1},nightMix:{value:1},time:{value:0},vista39:{value:1},
  depthMap:{value:field},contactMap:{value:field},lightField:{value:field},
  sprout:{value:new T.Vector4(0,0,1,1)},visionCount496:{value:0}}
 const shader=new T.ShaderMaterial({uniforms,fragmentShader:sea.material.fragmentShader,
  vertexShader:'varying vec3 p;void main(){p=vec3(position.x,0.,position.y)*2.8;gl_Position=vec4(position.xy,0.,1.);}'})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),shader)
 quad.frustumCulled=false
 const previous=ren.getRenderTarget()
 function sample(phase,visible){
  uniforms.nightMix.value=phase
  shelf.tick(0,visible,true)
  ren.setRenderTarget(target);ren.render(quad,camera)
  const pixels=new Uint8Array(size*size*4)
  ren.readRenderTargetPixels(target,0,0,size,size,pixels)
  return pixels
 }
 try{
  function contrast(n){
   const sea=sample(n,false),bank=sample(n,true)
   let gain=0,count=0
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=4*(y*size+x),d=Math.hypot(x+.5-size/2,y+.5-size/2)*5.6/size
    const light=p=>.213*p[i]+.715*p[i+1]+.072*p[i+2]
    if(d>3.2&&light(bank)!==light(sea))throw Error('La pleine mer a changé')
    if(d<.7){gain+=light(bank)-light(sea);count++}
   }
   return gain/count
  }
  const day=contrast(0),dusk=contrast(.5),night=contrast(1)
  if(!(day>dusk&&dusk>night&&night>1&&night<10))throw Error('Contraste des fonds '+[day,dusk,night])
  return {day,dusk,night}
 }finally{
  ren.setRenderTarget(previous)
  quad.geometry.dispose();shader.dispose();field.dispose();target.dispose()
 }
}
