// Les rencontres de terrain restent des détails du décor. Les références
// ci-dessous appartiennent à la scène reconstruite, jamais à la sauvegarde.
import {key} from '../game/hex.js'
import {landscapes} from './landscapes.js'

const {sin,cos,hypot,abs,atan2}=Math

export function planLandscapes(game,map){
 const mills=new Map()
 for(const t of map.values())if(t.mill)mills.set(t.zone,t)
 for(const site of landscapes(game)){
  const group=site.cells.map(c=>map.get(key(c.q,c.r)))
  if(group.some(t=>!t||t.dormant||t.landscape))continue
  const [main,a,b]=group
  switch(site.id){
   case 'harvest':{
    // Conserver le moulin de la parcelle s'il existe, avec son chemin et
    // sa roue régionale. Une parcelle partagée ne reçoit qu'un moulin.
    const host=mills.get(a.zone)||mills.get(b.zone)||a
    host.mill=true
    host.harvest=site.title
    mills.set(host.zone,host)
    break
   }
   case 'port':main.calling=site.title;break
   case 'honey':a.honey=site.title;break
   case 'valley':main.valley=site.title;break
   case 'sanctuary':for(const tree of group.slice(1))tree.sanctuary=site.title;break
  }
 }
}

// Trouver une clairière qui ne croise ni le chemin ni une maison. La
// même orientation est conservée pendant tout le cycle des saisons.
function clearing(t,onPath,hash){
 for(let j=0;j<20;j++){
  const a=hash(2710)*6.28+2.4*j,r=.73+.34*hash(3145+j)
  const x=t.x+r*cos(a),z=t.z+r*sin(a),h=t.H(x,z)
  if(h<.085||h>.21)continue
  if([-.27,0,.27].some(d=>[-.17,.17,0].some(v=>onPath(x+d,z+v)||abs(h-t.H(x+d,z+v))>.038)))continue
  return {x,z,h}
 }
}

export function paintSite(t,{obj,view,margin,onPath,lots,hash,season}){
 if(t.honey||t.harvest){
  const p=clearing(t,onPath,hash)
  if(!p)return
  const {x,z,h}=p
  if(t.honey){
   t.apiary=p
   for(const side of [-1,1]){
    const u=x+.154*side,w=z-.051*side
    obj('Ruche37',u,t.H(u,w)-.012,w,.94,.33-side*.13)
   }
   if(season!==3)for(let i=0;i<19;i++){
    const a=2.4*i,r=.34+.29*hash(578+i)
    const u=x+cos(a)*r,w=z+sin(a)*r,y=t.H(u,w)
    if(y<.075||margin(u-t.x,w-t.z)<.18||onPath(u,w))continue
    obj(i%3?'Bouquet'+i%5:'Boutons-or',u,y-.012,w,.81+hash(377+i)*.37,a)
   }
   view(t.honey,x,h+.13,z,2.24,.6)
  }else{
   // Les paniers restent dans la cour quand les gerbes sont rentrées.
   const load=!t.wind&&[1,2].includes(season)&&['ble','mais','foin'].includes(t.crop36)?'Gerbe':'Panier36'
   obj('Cagette36',x-.115,h-.008,z,.94,.33)
   obj(load,x+.112,h-.006,z+.02,1.08,-.13)
  }
  lots.push({x,z,rad:.32})
 }
 if(t.valley&&t.stream){
  // L'îlot de fougères suit la normale du lit et non celle de l'hexagone.
  for(const arm of t.stream.arms)for(const i of [7,11,4])for(const side of [1,-1]){
   const p=arm.points[i],q=arm.points[i+1],a=atan2(q.z-p.z,q.x-p.x)
   const d=(t.stream.width(p.x,p.z)+.28)*side
   const x=p.x-sin(a)*d,z=p.z+cos(a)*d,h=t.H(x,z)
   if(h<.068||h>.18||onPath(x,z)||margin(x-t.x,z-t.z)<.43||t.stream.distance(x,z)<.18)continue
   obj(season===3?'Roc-02':'WetRoc-02',x,h-.074,z,.77,a)
   for(let j=0;j<10;j++){
    const u=x+cos(j*2.4)*.26,w=z+sin(j*2.4)*.26,y=t.H(u,w)
    if(y<.059||y>.22||onPath(u,w))continue
    if(j%3===0)obj('Roc-01',u,y-.046,w,.32+.11*hash(j),j)
    else if(season!==3)obj('Fougere',u,y-.017,w,1.17,j)
   }
   lots.push({x,z,rad:.34})
   view(t.valley,p.x,h+.05,p.z,3.35,.32)
   return
  }
 }
}

// Un pointu au mouillage. Laisser entièrement libres les sorties de pêche
// des grands ports et les chenaux encombrés par les récifs.
export function moorBoats(tiles,{figure,cast,motion,view,reefs,margin,rise}){
 for(const t of tiles){
  if(!t.calling)continue
  const berths=Object.values(t.border).map(edge=>edge.samples[9]).sort((a,b)=>b.nz-a.nz)
  for(const a of berths){
   if(a===t.port||a===t.beacon||a===t.marketDock)continue
   const x=a.x+a.dx+.66*a.nx,z=a.z+a.dz+.66*a.nz
   if(tiles.some(g=>margin(x-g.x,z-g.z)>-.34||g.port&&hypot(g.port.x-x,g.port.z-z)<2.1))continue
   if(reefs.some(g=>hypot(g.x-x,g.z-z)<g.r+.49))continue
   t.mooring=a
   const hull=figure(undefined,x,-.031,z)
   cast(hull,t.wind?'BarqueVent':'Coque0')
   const angle=atan2(a.nx,a.nz)+1.16
   motion.push(sec=>{
    const f=sec*2.54-x
    hull.scale.setScalar(.94*rise(t.x,t.z,1.16))
    hull.position.y=-.031+.009*sin(f)
    hull.rotation.set(.035*sin(f),angle+.13*sin(.53*f),.067*cos(f),'YXZ')
   })
   view(t.calling,a.x+a.dx,.081,a.z+a.dz,3.52,angle-.84)
   break
  }
 }
}
