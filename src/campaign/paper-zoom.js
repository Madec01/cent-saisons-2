// Les coordonnées restent en pixels du papier. Le point sous les deux
// doigts accompagne leur milieu même si l’on déplace et zoome à la fois.
export function paperZoom(view,paper){
 const less=document.getElementById('zoomOutMap'),more=document.getElementById('zoomInMap')
 const fingers=new Map()
 let target='north'
 let k=1,x=0,y=0,moved=false,origin,previous
 const clamp=(n,m)=>Math.max(-m,Math.min(m,n))
 function focus(scale,dx,dy,animate=false){
  k=Math.max(1,Math.min(4,scale))
  const w=paper.clientWidth,h=paper.clientHeight
  const room=(length,screen)=>Math.max(0,Math.min(length*(k-1)/2,(length*k-screen)/2+screen*.22))
  x=clamp(dx,room(w,view.clientWidth));y=clamp(dy,room(h,view.clientHeight))
  paper.style.transition=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'transform .47s ease-in-out':'none'
  paper.style.transform='translate('+x+'px,'+y+'px) scale('+k+')'
  less.disabled=k<=1;more.disabled=k>=4
 }
 function zoom(scale,a,b=a){
  const ratio=Math.max(1,Math.min(4,scale))/k
  focus(scale,b.x+(x-a.x)*ratio,b.y+(y-a.y)*ratio)
 }
 function centre(scale,animate){
  // Centrer le titre et les deux compteurs lors du relevé. Garder la
  // côte au centre quand le joueur agrandit ensuite le dessin.
  const offset=scale>2?.19:view.clientHeight<=540?.251:.216
  if(target==='gorges')return focus(scale,-.28*paper.clientWidth*scale,0,animate)
  if(target==='wind')return focus(scale,-.19*paper.clientWidth*scale,-.25*paper.clientHeight*scale,animate)
  const southern=target==='opal'
  focus(scale,(southern?.15:-.01)*paper.clientWidth*scale,(southern?-.09:offset)*paper.clientHeight*scale,animate)
 }
 less.onclick=()=>focus(k/1.65,x/1.65,y/1.65,true)
 more.onclick=()=>centre(k*1.65,true)
 const pos=e=>({x:e.clientX-view.clientWidth/2,y:e.clientY-view.clientHeight/2})
 function pair(){
  const [a,b=a]=fingers.values()
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 view.addEventListener('pointerdown',e=>{
  if(e.target.closest('#paperTools,#bottle,#greatTreeEntry')||e.button!==0)return
  if(!fingers.size){moved=false;origin=pos(e)}
  else moved=true
  fingers.set(e.pointerId,pos(e));previous=pair()
  e.target.setPointerCapture(e.pointerId)
 })
 view.addEventListener('pointermove',e=>{
  if(!fingers.has(e.pointerId))return
  fingers.set(e.pointerId,pos(e))
  const p=pair()
  if(!moved&&Math.hypot(p.x-origin.x,p.y-origin.y)<6)return
  moved=true
  zoom(k*p.d/previous.d,previous,p);previous=p
 })
 function release(e){
  if(fingers.delete(e.pointerId)&&fingers.size)previous=pair()
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(type,release)
 view.addEventListener('click',e=>{
  if(e.target.closest('#paperTools,#bottle,#greatTreeEntry'))return
  if(moved&&e.detail){e.preventDefault();e.stopPropagation();return}
  if(!e.detail||!paper.contains(e.target)||e.target.closest('#north,#opal,#windSea,#gorges'))return
  const p=pos(e),scale=Math.min(4,k*1.65),ratio=scale/k
  focus(scale,p.x+(x-p.x)*ratio,p.y+(y-p.y)*ratio,true)
 },true)
 view.addEventListener('wheel',e=>{
  e.preventDefault();zoom(k*Math.exp(-e.deltaY*.0025),pos(e))
 },{passive:false})
 return {reset(detail=false,sea='north'){target=sea;fingers.clear();moved=false;centre(detail?1.76:1,false)},
  resize(){focus(k,x,y)},get scale(){return k}}
}
