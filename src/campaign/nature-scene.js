import * as T from '../../vendor/three.module.min.js'
import {wakePath} from './daily.js'
import {neighbors,key} from '../game/hex.js'
import {animalArt,traceArt} from './nature-art.js'

const {sin,cos,hypot,PI}=Math
const fly=new Set('vulture eagle gull swallow kingfisher butterfly bee bat'.split(' '))
const small=new Set(['bee','butterfly'])
const swimmers=new Set('duck fish frog beaver otter'.split(' '))
const families=new Set('rabbit deer goat duck bear moose fox boar'.split(' '))
const travelers=new Set(['gull','crane','heron','swallow','duck'])
// Un cercle dégagé à l’intérieur de la tuile. L’eau et les arbres sont
// échantillonnés à la création du sentier, jamais dans la boucle graphique.
function clearing(t,water,seed){
 let best=-Infinity,place
 for(let j=0;j<24;j++){
  const a=j*2.4+seed,d=.32+j*.048,x=t.x+cos(a)*d,z=t.z+sin(a)*d
  let room=1.64-d
  for(const [u,v] of t.trunks||[])room=Math.min(room,hypot(x-u,z-v)-.19)
  for(const lot of t.lots||[])room=Math.min(room,hypot(x-lot.x,z-lot.z)-(lot.rad||.28))
  const y=t.H(x,z)
  const clearance=Math.min(room,water?-t.water(x,z):t.water(x,z))
  const slope=water?0:Math.max(...[[-.22,0],[.22,0],[0,.22],[0,-.22]].map(([u,v])=>Math.abs(t.H(x+u,z+v)-y)))
  const score=clearance+((water?y<.01:y>.045)?1:0)-4*slope
  if(score>best){
   best=score;place={x,z,r:Math.max(.05,Math.min(.34,clearance*.68)),y}
  }
 }
 return place
}
function berth(t,tiles){
 const options=neighbors(t.q,t.r).filter(p=>!tiles.has(key(...p)))
 let best=-Infinity,place
 for(const [q,r] of options){
  const x=Math.sqrt(12)*(q+r/2),z=3*r
  const gap=hypot(x,z)
  if(gap>best){best=gap;place={x,z,r:1.04,y:0}}
 }
 return place
}
function actor(row,tiles,old,season,spawn,formation,snowStep){
 const {sp,tile,ready}=row,trace=!ready
 let t=tiles.get(key(tile.q,tile.r))
 // La semelle de la montagne offre une surface plus lisible que son sommet.
 if(trace&&(t?.family==='rock'||t?.canyon&&sp.trace!=='vague')){
  const bank=neighbors(t.q,t.r).map(p=>tiles.get(key(...p))).filter(v=>v?.H&&v.water&&!['water','rock','marsh'].includes(v.family))
  t=bank.find(v=>sp.pattern.includes(v.family))||bank[0]||t
 }
 if(!t?.H||!t.water)return
 const existing=ready&&old.find(a=>a.s===sp.id)
 if(existing){
  const root=existing.body
  if(spawn&&season===0&&families.has(sp.type)){
   if(sp.type==='duck'){
    const kin=[animalArt(sp,true),animalArt(sp,true)],group=new T.Group(),trail=wakePath()
    for(const child of kin)group.add(child.root)
    return {row,root,group,companions:kin.map(k=>k.root),brood:true,
     dispose(){group.removeFromParent();for(const k of kin)k.dispose()},
     update(time,near){
      const path=trail(root.position,root.rotation.y)
      for(const [i,k] of kin.entries()){
       const v=path[7+i*7]
       k.root.visible=!!v&&root.visible&&!!root.parent&&(i===0||near)
       if(!k.root.visible)continue
       k.root.position.set(v.x,root.position.y+.003*sin(time*4+i),v.z)
       k.root.rotation.y=v.yaw
       k.move(time+.16*i,'swim',time%1,near)
      }
     }}
   }
   const child=animalArt(sp,true),group=child.root
   return {row,root,group,companions:[group],brood:true,dispose(){group.removeFromParent();child.dispose()},update(time,near){
    const pos=root.position,dir=root.rotation.y
    group.position.set(pos.x-.23*cos(dir)+.14*sin(dir),pos.y,pos.z+.23*sin(dir)+.14*cos(dir))
    group.rotation.y=dir
    child.move(time,'walk',time%1,near)
   }}
  }
  return {row,root,update(){},dispose(){}}
 }
 const id=sp.id,type=sp.type
 const seed=Array.from(id).reduce((n,c)=>n+c.charCodeAt(0),0)*.81
 const flock=!trace&&formation&&season===2&&travelers.has(type)
 const brood=!trace&&spawn&&season===0&&families.has(type)
 const flying=!trace&&(fly.has(type)||flock)
 const sea=sp.sea&&(!trace||sp.trace==='vague')
 const wave=trace&&sp.trace==='vague'
 const wet=sea||wave||!trace&&swimmers.has(type)&&(t.family==='water'||t.water(t.x,t.z)<0)
 const shelf=ready&&type==='goat'&&t.refuge?.shelf
 const base=shelf?{...shelf,r:.046}:id==='moonmoth'?{x:t.x,z:t.z,y:.14}:(sea&&berth(t,tiles))||clearing(t,wet,seed)
 // Les rides suivent le vrai chenal, même si le milieu de la tuile est rocheux.
 if(wave&&t.stream&&!sea){
  let depth=0
  for(const arm of t.stream.arms)for(const p of arm.points){
   const room=Math.min(-t.water(p.x,p.z),1.65-hypot(p.x-t.x,p.z-t.z))
   if(room>depth){depth=room;Object.assign(base,{x:p.x,z:p.z,y:0,r:room})}
  }
 }
 const art=trace?traceArt(sp):animalArt(sp),root=art.root
 const kin=flock?[animalArt(sp),animalArt(sp)]:brood?[animalArt(sp,true)]:[]
 const group=new T.Group()
 group.add(root)
 for(const k of kin)group.add(k.root)
 const {x,z,r}=base
 let track
 if(trace){
  root.position.set(x,Math.max(0,base.y)+.018,z)
  root.rotation.y=seed
  if(wave&&t.stream&&!sea)root.scale.setScalar(Math.min(1,r/.22))
  // Une petite empreinte peut chevaucher un talus. Plaquer uniquement
  // ses sommets sur le terrain, sans toucher à la géométrie partagée.
  if(!sea&&sp.trace!=='vague'){
   const mesh=root.children[0]
   track=mesh.geometry=mesh.geometry.clone()
   const p=track.attributes.position
   for(let j=0;j<p.count;j++){
    const u=p.getX(j),v=p.getZ(j)
    const h=t.H(x+u*cos(seed)+v*sin(seed),z-u*sin(seed)+v*cos(seed))
    p.setY(j,p.getY(j)+Math.max(0,h)-Math.max(0,base.y))
   }
   track.computeBoundingSphere()
  }
 }
 const radius=id==='moonmoth'?1.31:flying?small.has(type)?.42:flock?2.45:1.37:r
 function update(time,near){
  if(trace){
   art.move(time)
   return
  }
  const pace=id==='moonmoth'?.62:flying?small.has(type)?1.21:.62:sea?.35:.64
  const tick=time*pace+seed,wait=wet||flying?0:Math.min(1,Math.max(0,cos(tick)*3))
  const angle=tick-(wet||flying?0:.94*sin(tick))
  const cycle=(time*.22+seed)%1
  const jump=type==='dolphin'&&cycle<.27||['frog','rabbit'].includes(type)&&wait<.5&&cycle<.12
  const dive=type==='whale'&&cycle>.69||type==='kingfisher'&&cycle<.24
  const action=jump?'jump':dive?'dive':flying?'fly':wet?'swim':wait>.6?'graze':'walk'
  const u=x+radius*cos(angle),v=z+radius*.69*sin(angle),dir=Math.atan2(-.69*cos(angle),-sin(angle))
  let h=wet?.008+.014*sin(tick*5):Math.max(.005,t.H(u,v))
  if(flying)h=Math.max(0,base.y)+(id==='moonmoth'?.57:small.has(type)?.33:flock?2.32:1.48)+.12*sin(tick*3)
  if(flying&&t.refuge&&t.geo&&(type==='eagle'||type==='vulture'))h=Math.max(h,t.geo.peak+.59+.15*sin(tick))
  if(dive)h-=type==='whale'?.15*sin((cycle-.69)/.31*PI):h*.955*sin(cycle/.24*PI)
  if(jump)h+=(sea?.41:.107)*sin(cycle/(sea?.27:.12)*PI)
  root.position.set(u,h,v);root.rotation.y=dir
  if(action==="walk"&&!wet&&!sea&&!flying)snowStep?.(root,type,u,h,v)
  const phase=jump?cycle/(sea?.27:.12):dive?(type==='whale'?(cycle-.69)/.31:cycle/.24):cycle
  art.move(time,action,phase,near)
  for(const [i,k] of kin.entries()){
   const behind=flock?.62:.22,side=flock?(i?1:-1)*.52:.085
   const a=u-behind*cos(dir)+side*sin(dir),b=v+behind*sin(dir)+side*cos(dir)
   k.root.position.set(a,flock||wet?h:Math.max(.01,t.H(a,b)),b)
   k.root.rotation.y=dir
   k.move(time+i*.32+.31,action,phase,near)
  }
 }
 return {row,root,group,companions:kin.map(k=>k.root),brood,flock,update,dispose(){group.removeFromParent();track?.dispose();art.dispose();for(const k of kin)k.dispose()}}
}

export function fieldScene(scene,snowStep){
 const group=new T.Group(),point=new T.Vector3(),actors=new Map()
 let residents=[]
 group.name='Les hôtes de l’île'
 scene.add(group)
 function clear(){residents=[];for(const a of actors.values())a.dispose();actors.clear()}
 function compose(rows,tiles,old,season,prefer){
  residents=old
  const map=new Map(tiles.map(t=>[key(t.q,t.r),t]))
  const priority=r=>r.sp.id===prefer?100:r.pinned?50:(r.sp.group==='commune'?0:5)+(r.found?0:2)+r.stage
  const sorted=rows.filter(r=>r.tile&&(r.ready||r.trail)).sort((a,b)=>priority(b)-priority(a))
  const desired=[...sorted.filter(r=>r.ready).slice(0,7)]
  const tracks=new Set()
  for(const row of sorted){
   if(row.ready)continue
   const at=key(row.tile.q,row.tile.r)
   if(tracks.has(at))continue
   tracks.add(at);desired.push(row)
   if(tracks.size===3)break
  }
  // Les figurines du moteur de points restent touchables hors du budget
  // des rencontres supplémentaires. Elles ne sont jamais clonées.
  for(const r of sorted)if(r.ready&&old.some(a=>a.s===r.sp.id)&&!desired.includes(r))desired.push(r)
  for(const [id,a] of actors){
   const b=desired.find(r=>r.sp.id===id)
   if(!b||a.row.ready!==b.ready){a.dispose();actors.delete(id)}
   else a.row=b
  }
  let brood=false,flock=false
  for(const a of actors.values()){brood||=a.brood;flock||=a.flock}
  for(const r of desired){
   if(actors.has(r.sp.id))continue
   const a=actor(r,map,old,season,!brood,!flock,snowStep)
   if(!a)continue
   actors.set(r.sp.id,a)
   brood||=a.brood;flock||=a.flock
   if(a.group)group.add(a.group)
  }
 }
 // Les animaux du paysage peuvent partager une fiche, mais chaque corps
 // garde sa position, y compris les petits et les membres d’un banc.
 function eachBody(cb){
  for(const a of actors.values()){
   if(!a.row.ready)continue
   if(!residents.some(v=>v.s===a.row.sp.id))cb(a.root,a.row.sp.id)
   for(const root of a.companions||[])cb(root,a.row.sp.id)
  }
  for(const v of residents)if(v.body.visible)cb(v.body,v.s,v)
 }
 function project(root,camera,height){
  if(root.scale.x<.01)return false
  for(let n=root;n;n=n.parent)if(!n.visible)return false
  root.getWorldPosition(point)
  point.y+=height
  point.project(camera)
  return Math.abs(point.z)<=1
 }
 return {clear,compose,group,
  hasVisitor(camera){
   let found=false
   eachBody((root,id,v)=>{
    if(found||!actors.get(id)?.row.ready||v?.marine&&root.position.y<-.17)return
    if(project(root,camera,.09)&&Math.abs(point.x)<.76&&Math.abs(point.y)<.5)found=true
   })
   return found
  },
  contains(hit){
   if(hit.trace)return actors.get(hit.id)?.root===hit.root
   let present=false
   eachBody((root,id)=>{if(root===hit.root&&id===hit.id)present=true})
   return present
  },
  update(t,near){for(const a of actors.values())a.update(t,near)},
  find:id=>actors.get(id),
  pick(camera,x,y,w,h){
   if(!group.visible)return
   let best=Infinity,match
   const pixels=w/(camera.right-camera.left)
   function consider(root,id,v,trace=false){
    if(v?.marine&&root.position.y<-.17)return
    const height=trace?.015:v?.marine?0:v?.k?v.k:.09
    if(!project(root,camera,height))return
    const dist=hypot((1+point.x)*w/2-x,(1-point.y)*h/2-y)
    // À fort zoom, inclure la tête et les ailes, avec une limite pour
    // laisser les voisins accessibles. Mesures en pixels CSS.
    const mesh=v?.marine?root:root.children[0]
    const radius=v?.k?v.k*1.65:(mesh?.geometry?.boundingSphere?.radius||.14)*(mesh?.scale.x||1)
    const core=trace?6:Math.min(v?.marine?70:45,Math.max(9,radius*pixels))
    const margin=dist-core
    if(margin>(trace?12:15))return
    const rank=Math.max(0,margin)+.55*dist+(trace?12:0)
    if(rank<best){best=rank;match={root,id,trace,dist,direct:margin<=3}}
   }
   eachBody(consider)
   for(const a of actors.values())if(!a.row.ready)consider(a.root,a.row.sp.id,null,true)
   return match
  }
 }
}
