import * as T from '../../vendor/three.module.min.js'
import {travelSeedArt} from '../travel-seed-art.js'

// Les repères ne vivent que dans l'atelier. Leur position au sol reste
// identique entre les deux touchers, même si le relief vient de changer.
export function travellerScene(){
 const disc=new T.CircleGeometry(.17,16)
 const light=new T.MeshBasicMaterial({color:0xfff4cd,depthTest:false,depthWrite:false,transparent:true,opacity:.94})
 const rim=new T.RingGeometry(.17,.24,16)
 const dark=new T.MeshBasicMaterial({color:0x15464c,depthTest:false,depthWrite:false,transparent:true,opacity:.84})
 const spots=[],cleanup=[]
 const matrix=new T.Matrix4(),size=new T.Vector3()
 let outside,inside
 function clearMarkers(){
  for(const mesh of [outside,inside])if(mesh){
   mesh.removeFromParent()
   mesh.dispose()
  }
  outside=inside=null
  spots.length=0
 }
 function clear(){
  for(const dispose of cleanup)dispose()
  clearMarkers()
  cleanup.length=0
 }
 function prepare(c,tiles,ui){
  if(!c.memory)return
  for(const site of ui.visible()){
   const t=tiles.find(t=>t.q===site.q&&t.r===site.r)
   if(t)t.landscape=site
  }
 }
 function populate(c,tiles,ui,season,theatre,night,cloud,reduced){
  if(!c.memory)return
  for(const t of tiles){
   if(t.landscape&&!t.ravine?.seed){
    const group=new T.Group()
    group.position.set(t.x,t.f===4?0:.14,t.z)
    theatre.add(group)
    const dispose=travelSeedArt(group,t,{id:c.id,season,night,cloud,reduced,preview:false,...t.landscape})
    if(dispose)cleanup.push(dispose)
   }
  }
  markers(tiles,ui,theatre)
 }
 // Deux appels de dessin, quel que soit le nombre d'emplacements.
 function markers(tiles,ui,theatre){
  clearMarkers()
  if(!ui.points.length)return
  for(const site of ui.points){
   const t=tiles.find(t=>t.q===site.q&&t.r===site.r)
   if(t)spots.push({site,center:new T.Vector3(t.x,.14,t.z),selected:site.q===ui.preview?.q&&site.r===ui.preview?.r})
  }
  outside=new T.InstancedMesh(rim,dark,spots.length)
  inside=new T.InstancedMesh(disc,light,spots.length)
  outside.renderOrder=97;inside.renderOrder=98
  outside.frustumCulled=inside.frustumCulled=false
  theatre.add(outside,inside)
 }
 function face(camera,scale,clock,hidden=false){
  for(const piece of cleanup)piece.move?.(clock)
  if(!spots.length)return
  outside.visible=inside.visible=!hidden
  if(hidden)return
  size.setScalar(Math.max(.5,Math.min(3,scale*25)))
  let n=0
  for(const {center,selected} of spots)if(!selected){
   matrix.compose(center,camera.quaternion,size)
   outside.setMatrixAt(n,matrix)
   inside.setMatrixAt(n++,matrix)
  }
  outside.count=inside.count=n
  outside.instanceMatrix.needsUpdate=inside.instanceMatrix.needsUpdate=true
 }
 function pick(camera,x,y,w,h){
  let nearest=Infinity,best
  const pad=Math.max(16,1.52*w/(camera.right-camera.left))
  for(const {site,center} of spots){
   const v=center.clone().project(camera)
   const d=Math.hypot((v.x+1)*w/2-x,(1-v.y)*h/2-y)
   if(d<pad&&d<nearest){nearest=d;best=site}
  }
  return best
 }
 return {clear,prepare,populate,face,pick,markers}
}
