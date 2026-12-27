import * as T from '../../vendor/three.module.min.js'
export function echoStage(renderer,canvas,cover,stages,shape){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,2,-2,.1,30)
 camera.position.z=10
 const light=new T.DirectionalLight(0xffedc3,2.4)
 light.position.set(-2,4,4)
 const ring=new T.Group()
 scene.add(light,new T.HemisphereLight(0xfff8ea,0x69767a,1.8),ring)
 const meshes=['stone1','stone2','stone3',cover].map((id,i)=>{
  const m=new T.Mesh(shape(id),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.65}))
  m.position.x=i===3?0:1.75*(i-1)
  ring.add(m)
  return m
 })
 const caster=new T.Raycaster()
 let pulse=-1
 return {
  flash(i){pulse=i},tug(){},
  pick(x,y){
   caster.setFromCamera({x,y},camera)
   return meshes.indexOf(caster.intersectObjects(meshes.slice(0,3),false)[0]?.object)
  },
  render(pos,t,dt,yaw,pitch,open,enter){
   const w=canvas.clientWidth,h=canvas.clientHeight
   if(!w||!h)return
   const span=Math.max(2.98,1.84*w/h)
   camera.left=-span;camera.right=span;camera.top=span*h/w;camera.bottom=-camera.top
   camera.updateProjectionMatrix()
   renderer.setSize(w,h,false);renderer.setClearColor(0,0)
   ring.rotation.set(pitch-1.11,yaw,0,'YXZ')
   for(const [i,m] of meshes.entries()){
    const k=enter*(i===3?1.12*open:(1-open)*(.84+(pulse===i?.17:0)))
    m.visible=k>.005;m.scale.setScalar(k)
    m.material.emissive.setHex(i===pulse?0xffba57:0)
    m.material.color.setScalar(stages[i]===false?.19:1)
    m.rotation.y=i===3?open*Math.PI*2:.12*Math.sin(t+i)
    m.position.y=i===3?-.19:.05*Math.sin(t*1.7+i)
   }
   renderer.render(scene,camera)
  },
  dispose(){for(const m of meshes)m.material.dispose()}
 }
}
