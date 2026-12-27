// La caméra orthographique cadre la terre et les cibles de pose dans
// le plan de l’écran, même après rotation et changement d’orientation.
const {cos,sin,min,max,hypot}=Math
const mix=(a,b,u)=>a+(b-a)*u
const clamp=t=>min(1,max(0,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
export const buildPitch=(w,h)=>mix(.72,1.01,smooth((h/w-.62)/1.07))

export function frameIsland(land,spots,w,h,yaw,angle,{guided=false,review=false,playing=true}={}){
 const c=cos(yaw),s=sin(yaw),p=sin(angle),sky=cos(angle)
 const wide=w>h&&h<=520
 const top=review?0:wide?49:min(125,h*.17)
 const bottom=review?0:wide?73:guided?min(288,h*.45):min(156,h*.23)
 const space=max(90,h-top-bottom)
 let left=Infinity,right=-Infinity,north=Infinity,south=-Infinity
 const expand=(x,z,rx,rz,ridge=0)=>{
  const u=x*c-z*s,v=(z*c+x*s)*p
  left=min(left,u-rx);right=max(right,u+rx)
  north=min(north,v-max(rz,ridge*sky));south=max(south,v+rz)
 }
 for(const tile of land)expand(tile.x,tile.z,1.93,2.1*p,tile.f===0?2.75:1.55)
 // Une demi-largeur de doigt suffit pour les points blancs. Le point guidé
 // conserve plus de mer tout autour pour son anneau et l'aperçu.
 const reach=guided?1.48:.55
 for(const tile of spots)expand(tile.x,tile.z,reach,reach*p)
 const inset=playing?min(16,w*.046):min(7,w*.02)
 const span=max(playing?7.3:6.4,(right-left)*w/(w-2*inset),(south-north)*w/space)
 const x=(left+right)/2
 let z=((north+south)/2+(bottom-top)*span/(2*w))/p
 // Sur un téléphone couché, le tutoriel partage le bas de l’écran avec
 // l’aperçu. Dégager son unique cible de la zone tactile des boutons,
 // sans réduire l’île pour toutes les poses ni déplacer la vue au 2e appui.
 if(wide&&guided&&spots.length===1){
  const site=spots[0],y=h/2+(site.z*c+site.x*s-z)*p*w/span
  z+=(y-max(76,min(y,h-min(185,h*.54))))*span/(w*p)
 }
 return {cx:x*c+z*s,cy:0,cz:z*c-x*s,span}
}

// Composer le parcours à partir de vrais lieux sur l’île. Les escales sont
// reliées au plus proche pour éviter les longs allers-retours sur la mer.
export function viewpoints(land,tree,homes,monuments){
 const sites=[]
 function add(at,height,width){
  if(!at||sites.some(p=>hypot(p.x-at.x,p.z-at.z)<2.1))return
  sites.push({x:at.x,z:at.z,y:height,width})
 }
 if(tree)add(tree,tree.y+.42,4.7)
 for(const place of [homes[0],monuments[0],homes.at(-1)])if(place)add(place,(place.y??.05)+.24,3.8)
 for(const family of ['water','field','forest','rock','orchard','sand','marsh','meadow','hamlet']){
  const cells=land.filter(t=>t.family===family)
  add(cells[Math.floor(cells.length/2)],family==='rock'?1:.27,family==='rock'?6.5:5.2)
 }
 if(!sites.length)add(land[0],.25,4.5)
 const path=[sites.shift()]
 while(sites.length){
  const from=path.at(-1),d=p=>hypot(from.x-p.x,from.z-p.z)
  sites.sort((a,b)=>d(a)-d(b))
  path.push(sites.shift())
 }
 return path
}

export function interpolate(a,b,u){
 const t=smooth(u)
 return {cx:mix(a.cx,b.cx,t),cy:mix(a.cy,b.cy,t),cz:mix(a.cz,b.cz,t),
  angle:mix(a.angle,b.angle,t),yaw:mix(a.yaw,b.yaw,t),span:a.span*(b.span/a.span)**t}
}

// L’horloge ne progresse que pendant la contemplation. Les cartes ouvertes,
// une pause ou une visite manuelle ne provoquent donc aucun rattrapage.
export function drift(from,sites,aspect){
 let age=0,i=0,current=from
 function leg(){
  const site=sites[i%sites.length],distance=hypot(current.cx-site.x,current.cz-site.z)
  const span=site.width*max(1,.95*aspect)
  return {to:{cx:site.x,cy:site.y,cz:site.z,span,angle:.565+.055*cos(i*1.83),yaw:from.yaw+.21*sin(i*.88+.65)},
   duration:i===0?3.9:min(29,9+distance*1.06),lift:i===0?0:min(2,distance/9)}
 }
 let shot=leg()
 return dt=>{
  age+=dt
  if(age>=shot.duration){
   current=shot.to
   age-=shot.duration
   ++i;shot=leg()
  }
  const u=age/shot.duration,t=smooth(u)
  const view=interpolate(current,shot.to,u)
  view.span*=1+shot.lift*sin(Math.PI*t)**2
  view.angle+=.105*min(1,shot.lift)*sin(Math.PI*t)**2
  return view
 }
}

// Les commandes de construction attendent hors de l’écran jusqu’au retour.
// Un seul bouton supplémentaire, local à la contemplation, fige le cadre sans
// arrêter ni les habitants ni le cycle du jour.
export function lookout(toolbar,eye,reduced){
 const button=document.createElement('button')
 button.id='stillView'
 button.hidden=true
 toolbar.append(button)
 let saved,move,hold=false,manual=false
 function label(){
  button.textContent=hold?'Reprendre la balade':'Rester ici'
  button.hidden=!saved||!move
 }
 function stop(){
  if(!saved||!move||manual)return
  manual=true
  hold=true
  label()
 }
 function close(){
  if(!saved)return
  const previous=saved
  saved=move=null;button.onclick=null
  document.body.classList.remove('contemplating')
  eye.setAttribute('aria-pressed','false')
  label()
  return previous
 }
 function start(view,anchor,sites,aspect,still,ended){
  saved=view
  hold=manual=false
  move=still?null:drift(view,sites,aspect)
  document.body.classList.add('contemplating')
  eye.setAttribute('aria-pressed','true')
  eye.textContent=eye.title=ended?'Revoir toute l’île':'Reprendre la construction'
  label()
  button.onclick=()=>{
   hold=!hold
   if(!hold&&manual){
    const current=anchor()
    move=drift(current,sites,current.aspect)
    manual=false
   }
   label()
  }
  if(still)return drift(view,sites,aspect)(3.9)
 }
 function advance(dt){
  if(!move||hold)return
  if(reduced.matches){stop();move=null;label();return}
  return move(dt)
 }
 return {get active(){return !!saved},start,stop,close,advance}
}
