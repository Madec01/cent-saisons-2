import {islandDone} from '../data/campaign.js'
import {regions,homeSea,accessible} from './regions.js'
import {anchor,pitch} from './passage.js'

// Une reprise sur la dernière île visitée prime sur une nouvelle traversée.
// Les anciens records restent reconnus, même en l’absence de souvenir visitable.
export function destination(data,limit,sea){
 const ids=(sea?[sea]:regions).flatMap(r=>r.islands).filter(id=>id<=limit)
 const current=ids.find(id=>data.runs[id]&&!islandDone(data,id))
 const port=ids.includes(data.port)&&data.runs[data.port]?data.port:null
 return port||current||ids.find(id=>!islandDone(data,id))||ids.find(id=>data.runs[id])||null
}
export const restored=(data,sea)=>sea.islands.filter(id=>islandDone(data,id)).length
export function routeName(sea){
 return sea.name.startsWith('Les ')?'les '+sea.name.slice(4):sea.name.startsWith('Archipel')?'l’'+sea.name:'les '+sea.name
}
export function guide(data,limit,sea){
 const id=destination(data,limit,sea)
 const next=destination(data,limit)
 if(!sea){
  const area=homeSea(next||data.port||limit)
  return {area,id:next,action:(next?'Explorer ':'Revoir ')+routeName(area)}
 }
 if(id)return {area:sea,id}
 if(next){
  const area=homeSea(next)
  return {area,action:(data.runs[next]||restored(data,area)?'Rejoindre ':'Découvrir ')+routeName(area)}
 }
 const following=regions[regions.indexOf(sea)+1]
 if(following&&accessible(following,limit))return {area:following,action:'Revoir '+routeName(following)}
 return {action:'Retour à la carte'}
}

// Projection inverse de layout() au mouillage. Aucun calcul à chaque image.
export function routePath(area,w,h,port,target){
 const end=area.points.find(p=>p.id===target)
 if(!end||target===port)return ''
 const boat=anchor(area,port)
 const span=2*Math.tan(Math.PI/13)*(area.distance-boat.z*Math.cos(pitch))
 const x=w/2+boat.x*h/span,y=h/2+boat.z*Math.sin(pitch)*h/span
 const dx=end.left-x,dy=end.top-y,d=Math.hypot(dx,dy)
 if(d<end.size*.5+22)return ''
 const bend=Math.min(48,d*.2)*(x<w/2?1:-1)
 const start=12/d,stop=1-Math.max(17,end.size*.49)/d
 return 'M'+(x+dx*start)+' '+(y+dy*start)+' Q'+(x+dx*.5-dy*bend/d)+' '+(y+dy*.5+dx*bend/d)+' '+(x+dx*stop)+' '+(y+dy*stop)
}
