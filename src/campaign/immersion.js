import * as T from '../../vendor/three.module.min.js'
import {makeToken} from './token.js'

// Une seule vignette par modèle et par région, sans contexte GL supplémentaire.
export function miniatures(renderer,lib){
 const cache=new Map(),size=160
 const light=new T.DirectionalLight(0xfff0d7,2.38)
 light.position.set(-4,7,3)
 const studio=new T.Scene(),eye=new T.OrthographicCamera(-1.85,1.85,1.85,-1.85,.1,18)
 eye.position.set(1,5,7);eye.lookAt(0,.45,0)
 studio.add(light,new T.HemisphereLight(0xfff9ed,0xe2dfcc,1.88))
 return family=>{
  if(cache.has(family))return cache.get(family)
  const piece=makeToken(family,lib)
  const {position,carved}=piece.geometry.attributes
  for(let i=0;i<position.count;i++)if(carved.getX(i)){
   position.setXYZ(i,position.getX(i)*1.32,.18+(position.getY(i)-.18)*1.32,position.getZ(i)*1.32)
  }
  piece.material.dispose()
  piece.material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const ground=new T.Mesh(new T.CylinderGeometry(1.52,1.56,.055,6),
   new T.MeshLambertMaterial({color:/sand|water/.test(family)?0xe4c892:/field/.test(family)?0xcb994c:0x93aa60}))
  ground.position.y=.17
  studio.add(piece,ground)
  const prev=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),bg=renderer.getClearColor(new T.Color())
  const target=new T.WebGLRenderTarget(size,size,{colorSpace:T.SRGBColorSpace})
  const pixels=new Uint8Array(size*size*4)
  try{
   renderer.setRenderTarget(target);renderer.setClearColor(0,0)
   renderer.render(studio,eye)
   renderer.readRenderTargetPixels(target,0,0,size,size,pixels)
  }finally{
   renderer.setRenderTarget(prev);renderer.setClearColor(bg,alpha)
   target.dispose()
   for(const mesh of [piece,ground]){
    studio.remove(mesh);mesh.geometry.dispose();mesh.material.dispose()
   }
  }
  const cv=document.createElement('canvas')
  cv.width=cv.height=size
  const ctx=cv.getContext('2d'),image=ctx.createImageData(size,size)
  const stride=4*size
  for(let i=0;i<size;i++)image.data.set(pixels.subarray(i*stride,(i+1)*stride),(size-1-i)*stride)
  ctx.putImageData(image,0,0)
  const uri=cv.toDataURL()
  cache.set(family,uri)
  return uri
 }
}

const body=document.body
export function immersion(canvas,canRest){
 let idle,settle,waking
 function wake(){
  body.classList.remove('quiet')
  clearTimeout(idle)
  idle=setTimeout(()=>{
   if(canRest()&&!document.querySelector('dialog[open], button:focus-visible'))body.classList.add('quiet')
  },8500)
 }
 function move(){
  body.classList.add('looking')
  clearTimeout(settle)
  settle=setTimeout(()=>body.classList.remove('looking'),400)
 }
 document.addEventListener('pointerdown',e=>{
  waking=body.classList.contains('quiet')&&e.target===canvas?e.pointerId:null
  wake()
 },{capture:true,passive:true})
 window.addEventListener('resize',wake,{passive:true})
 for(const event of ['pointermove','keydown','wheel','click'])
  document.addEventListener(event,wake,{passive:true})
 function track(close){
  body.classList.toggle('closeView',close)
 }
 return {wake,move,track,consumed:e=>waking===e.pointerId}
}
