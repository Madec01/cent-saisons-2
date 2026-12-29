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

// Les trois angles ont le même point de visée. Sur un grand plateau,
// le premier passage à l’horizon rapproche la caméra de ce point.
export const angles=[1.11,.57,.185]
export function inclined(view,index){
 const ratio=max(1,view.aspect)
 const span=index===0?view.span:min(view.span,(index===1?6.6:4.7)*ratio)
 return {...view,angle:angles[index],span}
}

// Attendre un vrai glissement commun aux deux doigts. Sur mobile un seul
// doigt change par événement, même pour un pincement symétrique.
export function tiltGesture(pair,angle,height,building=false){
 const start=pair.map(p=>p.clientY)
 const dx=pair[1].clientX-pair[0].clientX
 let mode=''
 return points=>{
  if(mode==='zoom')return
  const a=points[0].clientY-start[0],b=points[1].clientY-start[1]
  if(!mode){
   const spread=points[1].clientX-points[0].clientX-dx
   if((building&&Math.abs(spread)>18)||a*b<0&&Math.abs(a-b)>19){mode='zoom';return}
   if(a*b<=0||min(Math.abs(a),Math.abs(b))<8)return
   if(Math.abs(a-b)>max(18,Math.abs(a+b)*.38))return
   mode='tilt'
  }
  const pitch=angle+(a+b)*.94/height
  return building?max(2*Math.PI/9,min(4*Math.PI/9,pitch)):max(.105,min(1.38,pitch))
 }
}

// Chercher une ouverture autour de la direction choisie au moment de
// passer à l’horizon, sans lutter ensuite contre la rotation au doigt.
export function clearBearing(view,ground,rocks=[]){
 const {cx,cz,cy,angle,span,aspect,yaw}=view
 const limit=min(13,span/max(.12,min(1.34,.9*aspect)))
 const y=max(cy,ground(cx,cz)+.2)
 let best=Infinity,chosen=yaw
 for(const offset of [0,.28,-.28,.56,-.56,.91,-.91,1.31,-1.31,1.92,-1.92,2.52,-2.52,Math.PI]){
  const dir=yaw+offset,c=cos(dir),s=sin(dir)
  let score=Math.abs(offset)*.31,peak=0
  for(let i=1;i<=21;i++){
   const d=limit*i/21
   const spread=min(.7,span*.16)*(1-i/25)
   for(const side of [0,-spread,spread]){
    const h=ground(cx+s*d+c*side,cz+c*d-s*side)
    const gap=max(0,h+.25-y-d*Math.tan(angle))*(side?.5:1)
    peak=max(peak,gap);score+=gap*.18
   }
  }
  // Le terrain donne la base, les blocs de granit dépassent parfois
  // largement cette hauteur. Protéger la largeur du sujet en perspective.
  for(const rock of rocks){
   const x=rock.x-cx,z=rock.z-cz,d=x*s+z*c
   if(d<=rock.r||d>limit+rock.r)continue
   const margin=rock.r+min(1.23,span*.26)*max(.18,1-.75*d/limit)
   const side=Math.abs(x*c-z*s)
   if(side>=margin)continue
   const gap=rock.h+.18-y-(d-rock.r)*Math.tan(angle)
   if(gap>0)score+=(2+gap*5)*min(1,(margin-side)/.2)
  }
  score+=peak*4
  if(score<best){best=score;chosen=dir}
  if(!best)break
 }
 return chosen
}
export function lookout(toolbar,eye,reduced,repaint,ground,rocks){
 const button=document.createElement('button')
 button.id='stillView'
 button.hidden=true
 const strip=document.createElement('div')
 strip.id='views3d'
 strip.setAttribute('role','group')
 strip.setAttribute('aria-label','Angle de vue')
 const presets=['Dessus','Relief','Horizon'].map((name,i)=>{
  const el=document.createElement('button')
  el.type='button';el.textContent=name
  el.onclick=()=>choose(i)
  strip.append(el)
  return el
 })
 strip.hidden=true
 const route=document.createElement('select')
 route.id='walkRoute'
 route.setAttribute('aria-label','Itinéraire de la promenade')
 for(const [id,title] of [['all','Balade de l’île'],['land','Paysages'],['life','Scènes de vie'],['free','Vue libre']])route.add(new Option(title,id))
 route.hidden=true
 document.body.append(route)
 toolbar.append(button,strip)
 let saved,move,hold=false,manual=false,transition,anchor,still
 function label(){
  button.textContent=hold?'Reprendre la balade':'Rester ici'
  button.hidden=!saved||!move
  strip.hidden=!saved
  route.hidden=!saved||still||reduced.matches
 }
 function mark(index){
  presets.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
 }
 function stop(){
  transition=null
  if(!saved||manual)return
  manual=hold=true;route.value='free'
  label()
 }
 function choose(index){
  stop()
  const from=anchor(),to=inclined(from,index)
  if(index===2&&ground)to.yaw=clearBearing(to,ground,rocks?.(to))
  transition={from,to,age:0}
  mark(index)
  if(still||reduced.matches){transition=null;repaint(to)}
 }
 function close(){
  if(!saved)return
  const previous=saved
  saved=move=transition=anchor=null;button.onclick=route.onchange=null
  document.body.classList.remove('contemplating')
  eye.setAttribute('aria-pressed','false')
  label()
  return previous
 }
 function start(view,readView,sites,aspect,frozen,ended,tours={}){
  saved=view;anchor=readView;still=frozen
  hold=manual=false;route.value='all'
  route.options[2].disabled=!tours.life?.length
  function tour(){
   if(route.value==='free'){stop();return}
   const current=anchor(),path=tours[route.value]
   transition=null;hold=manual=false
   move=drift(current,path?.length?path:sites,current.aspect)
   mark(1);label()
  }
  route.onchange=tour
  move=still?null:drift(view,sites,aspect)
  document.body.classList.add('contemplating')
  eye.setAttribute('aria-pressed','true')
  eye.textContent=eye.title=ended?'Revoir toute l’île':'Reprendre la construction'
  mark(1);label()
  button.onclick=()=>{
   hold=!hold
   if(!hold&&manual){
    route.value='all';tour()
   }
   label()
  }
  if(still)return drift(view,sites,aspect)(3.9)
 }
 function advance(dt){
  if(transition){
   transition.age+=dt
   const u=reduced.matches?1:min(1,transition.age/1.26)
   const view=interpolate(transition.from,transition.to,u)
   if(u===1)transition=null
   return view
  }
  if(!move||hold)return
  if(reduced.matches){stop();move=null;label();return}
  return move(dt)
 }
 return {get active(){return !!saved},start,stop,close,advance,tilt(){stop();mark(-1)}}
}
