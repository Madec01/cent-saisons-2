import {vitality as breath} from './vitality.js'
import {animalArt} from './nature-art.js'
import {knows} from './learning.js'
import {harmony} from './harmony.js'
import {shoreSites,footholds} from './anchoring.js'
import {seaRoots,sapStart} from './roots.js'
import * as T from '../../vendor/three.module.min.js'
import {treeModels} from './tree-models.js'
import {windTree} from './wind-tree.js'

const {sin,cos,min,max,PI,hypot}=Math
const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}
const v=(x,y,z)=>new T.Vector3(x,y,z)
const names=['Le chêne','Le saule argenté','Le cerisier','Le cèdre des falaises']
const leafColors=[
 [0x9cba48,0x538035,0xd18c26,0xdce9ec],
 [0x98c9a9,0x66a790,0xd1ae69,0xb5cdd1],
 [0xf8b1bc,0x6d9949,0xe56436,0xe4dfe8],
 [0x7ca26b,0x386f59,0x618052,0xc4d8dc]
].map(a=>a.map(c=>new T.Color(c)))
const flowerColors=[0xffd867,0xfffaeb,0xffd9d4,0xffc56e]
const wood=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96})
// La vague suit le maillage des racines et du tronc avant la floraison.
// Coordonnées locales pour les trois silhouettes, sans doubler le dessin.
const sapAge={value:-10},softPulse={value:0}
wood.onBeforeCompile=shader=>{
 shader.uniforms.sapAge=sapAge
 shader.uniforms.softPulse=softPulse
 shader.vertexShader='varying vec3 barkPos;\n'+shader.vertexShader.replace('#include <begin_vertex>', `
  #include <begin_vertex>
  barkPos=position;`)
 shader.fragmentShader='varying vec3 barkPos; uniform float sapAge,softPulse;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>', `
  #include <emissivemap_fragment>
  if(softPulse>0.){
   float vein=.4+.6*smoothstep(.28,.92,sin(barkPos.x*72.+barkPos.z*41.+barkPos.y*11.));
   totalEmissiveRadiance+=vec3(.16,.073,.018)*softPulse*vein*(1.-smoothstep(.08,.51,barkPos.y));
  }
  if(sapAge>1.3 && sapAge<4.75){
   float root=length(barkPos.xz)*(1.-smoothstep(.04,.21,barkPos.y));
   float path=barkPos.y-root*.84;
   float front=(sapAge-1.96)*.93;
   float flow=smoothstep(-.13,.14,front-path)*(1.-smoothstep(.15,.83,front-path));
   float echo=1.-smoothstep(.0,.32,abs(path-(3.34-sapAge)*1.5));
   // Le dernier reflet reste dans le collet pendant que le sol s'éclaire.
   echo=max(echo,(1.-smoothstep(.02,.23,barkPos.y))*smoothstep(3.21,${sapStart}+.12,sapAge)
    *(1.-smoothstep(3.61,4.36,sapAge)));
   totalEmissiveRadiance+=vec3(.92,.44,.085)*(flow+.52*echo)*(.38+1.65*diffuseColor.r);
  }`)
}
const foliage=new T.MeshStandardMaterial({flatShading:true,roughness:.9})
const petals=new T.MeshStandardMaterial({flatShading:true,emissive:0xfd983a})
const sap=new T.MeshBasicMaterial({color:0xffe6a1,transparent:true,opacity:.88,depthWrite:false,blending:T.AdditiveBlending})
const canopy=new T.DodecahedronGeometry(1),twig=new T.IcosahedronGeometry(1),seed=new T.OctahedronGeometry(1)
const shapes=new Map()
function trunk(model){
 if(shapes.has(model))return shapes.get(model)
 const {points,bark,faces}=model,p=[],c=[]
 const tones=bark.map(h=>new T.Color('#'+h))
 for(let i=0;i<faces.length;i+=4){
  const color=tones[faces[i]]
  for(let n=1;n<4;n++){
   const j=faces[i+n]*3
   p.push(points[j]/1000,points[j+1]/1000,points[j+2]/1000)
   c.push(color.r,color.g,color.b)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
 geo.computeVertexNormals()
 shapes.set(model,geo)
 return geo
}

// Réserve identique à chaque pose, indépendante du chemin vers la prochaine tuile.
export function grove(id){
 return {x:-.73+.15*sin(id*2.7),z:-.78+.12*cos(id*2.7),rad:.47}
}
export function vitality(game){
 const placed=game.placements,total=placed+game.queue.remaining
 return game.ended?1:placed/max(1,total)
}
const memories={
 orchard:'du parfum des pommes dans la cuisine',water:'des ricochets appris un dimanche',forest:'du sentier des mûres',
 rock:'de la neige au sommet des montagnes',hamlet:'des veillées sur la place',meadow:'des bouquets de boutons d’or',
 field:'du premier pain après les moissons',sand:'des coquillages dans les poches',marsh:'des grenouilles à la tombée du jour',
 hill:'des cerfs-volants au sommet des collines',pasture:'du son des clochettes dans les prés'
}
export function recollection(tiles,ratio){
 if(ratio===0)return 'C’est l’Arbre du Souvenir. Chaque île a le sien. Ses racines la maintiennent à flot.'
 const counts=new Map()
 for(const t of tiles)if(memories[t.family]&&!t.legend)counts.set(t.family,1+(counts.get(t.family)||0))
 const [dominant]=[...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a))
 const stage=ratio===1?'Les racines soulèvent toute l’île.':ratio>=.7?'Des fleurs s’ouvrent.':ratio>=.32?'Le feuillage s’étoffe.':'La sève remonte.'
 return stage+' Il se souvient '+(memories[dominant]||'du premier matin')+'.'
}

export function memoryTree({campaign,tiles,detail,clock,action,season,night,reduced,mapUV,onSchedule=()=>true}){
 const {id,game}=campaign,site=tiles.find(t=>t.grove)
 if(!site)return
 const kind=site.gorge?3:site.wind?2:site.opal?1:0,model=kind===2?windTree:treeModels[kind===3?0:kind]
 const root=new T.Group(),tree=new T.Group(),location=site.grove
 tree.position.set(location.x,site.H(location.x,location.z)-.013,location.z)
 root.name='Arbre du Souvenir'
 root.add(tree)
 tree.rotation.y=.27*id+.07*sin(3*id)
 const bark=new T.Mesh(trunk(model),wood)
 bark.castShadow=bark.receiveShadow=true
 tree.add(bark)
 // Le diorama aléatoire du menu ne possède ni file ni historique.
 if(!game.queue)action=null
 const ratio=game.queue?vitality(game):1,previous=action?max(0,ratio-1/(game.placements+game.queue.remaining)):ratio
 // Le développement suit les poses. L'harmonie ajoute des bouquets et
 // des perles de sève ambrée, sans toucher à la chronologie du réveil final.
 const balance=game.cycle&&game.def&&game.board&&knows(game,'harmony')?harmony(game):null
 const richness=balance?balance.progress/balance.target:0
 const perfect=!!balance?.done
 // Le don suit les liens, à distinguer du défi facultatif de l’île.
 const island=game.queue?breath(game):null
 const strength=island?.percent||0
 const prior=action?.result?.vitality?.before?.percent??strength
 const blessed=strength>=90&&game.ended&&game.breathAt!=null
 const final=ratio===1&&!!action
 const {x,y,z}=tree.position
 const sites=game.queue?shoreSites(tiles,tree.position,ratio):[]
 const roots=seaRoots({sites,mapUV,playable:!!game.queue,tiles,origin:tree.position,id,kind,last:action?.tile,night,detail})
 root.add(roots.mesh)
 const coast=footholds(sites,action?.previousSites,kind,night,detail)
 if(coast){
  coast.mesh.material.uniforms.sapWave=roots.sapWave
  root.add(coast.mesh)
 }
 const a=new T.Object3D()
 function batch(parent,geo,mat,n){
  const mesh=new T.InstancedMesh(geo,mat,n)
  mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  parent.add(mesh)
  return mesh
 }
 function stamp(mesh,i,x,y,z,w,h,d,angle,slope=0){
  a.position.set(x,y,z);a.scale.set(w,h,d)
  a.rotation.set(0,angle,slope,'YXZ')
  a.updateMatrix()
  mesh.setMatrixAt(i,a.matrix)
 }
 function hash(i){const v=sin(i*4.286+7.13*id)*1648;return v-Math.floor(v)}
 const buds=model.buds.map(([x,y,z],i)=>({x:x*.001,y:y*.001,z:z*.001,step:.07+.43*hash(i+8),r:.132+.081*hash(i),angle:i*2.4}))
 const leaves=batch(tree,canopy,foliage,buds.length*2)
 leaves.castShadow=true
 const flowers=batch(tree,twig,petals,buds.length*3)
 const sparks=batch(tree,seed,sap,23)
 const drops=perfect?batch(tree,twig,petals,Math.ceil(buds.length/4)):null
 if(drops){
  drops.name='Perles de sève'
  for(let i=0;i<drops.count;i++)drops.setColorAt(i,new T.Color(i%2?0xff932d:0xffce4b))
 }
 const hue=new T.Color(),paint=new T.Color(),blossom=new T.Color(flowerColors[kind])
 // Le feuillage et les fleurs ont des lots uniques, même pour les rameaux du saule.
 for(let i=0;i<buds.length;i++){
  const c=paint.setScalar(.68+.59*hash(i*7))
  leaves.setColorAt(i*2,c)
  leaves.setColorAt(i*2+1,c.multiplyScalar(1.13))
  for(let n=0;n<3;n++)flowers.setColorAt(i*3+n,paint.copy(blossom).lerp(new T.Color(0xff9f50),hash(i+n)*.24))
 }
 // Les fruits restent fixés au-dessous des rameaux les plus extérieurs.
 const fruitBuds=buds.filter(p=>p.y>.42).sort((a,b)=>hypot(b.x,b.z)-hypot(a.x,a.z))
 const branches=[]
 for(const p of fruitBuds){
  if(branches.every(q=>hypot(p.x-q.x,p.z-q.z)>.22))branches.push(p)
  if(branches.length===5)break
 }
 const fruits=max(strength,prior)>=75?batch(tree,twig,petals,branches.length+1):null
 if(fruits){
  fruits.name='Fruits du Souvenir'
  for(let i=0;i<fruits.count;i++)fruits.setColorAt(i,new T.Color(i%2?0xfda938:0xffcb53))
 }
 const bird=!reduced&&max(strength,prior)>=60?animalArt({type:'swallow',id:'souffle95',name:'Hirondelle',color:'#365675'}):null
 if(bird)tree.add(bird.root)
 let start=clock,flash=-100,oldSeason=season,from=season,fade=clock-3
 const promise=!!game.cycle?.next&&!game.ended
 const origin=v(x,y+.52,z)
 // Les pétales ne sont créés que pour le plan final. La même horloge
 // pilote la caméra et les effets, même sur un téléphone peu rapide.
 let driftingPetals
 function move(time,index,still=false,awakening,aura=0){
  const scene=awakening!==undefined&&!reduced&&!still&&ratio===1
  const age=scene?awakening:-10
  sapAge.value=age
  const dt=reduced||still?5:time-start,t=reduced?0:time
  const life=prior+(strength-prior)*ease((dt-.43)/1.44)
  const leafGain=ease((life-12)/46)
  const garland=ease((life-37)/35)
  const growth=previous+(ratio-previous)*ease(dt/1.48)
  roots.move(t,growth,dt,age)
  if(coast){
   coast.age.value=action?dt:5
   coast.mesh.material.uniforms.aura.value=scene||reduced?0:aura*(.72+.28*sin(.89*t))
  }
  softPulse.value=action&&!scene?ease(dt/.44)*(1-ease((dt-.44)/.8))*(.31+.25*night.value):0
  const burst=scene?ease((age-1.6)/1.07)*(1-ease((age-3.54)/1.41)):final?ease((dt-.32)/.51)*(1-ease((dt-1.11)/1.4)):0
  const glow=reduced||still?0:1-ease((time-flash)/1.62)
  const base=(.795+.224*growth)*(1+.052*sin(id*7))
  tree.scale.set(base*(1+.122*sin(2*id)),base*(1+.047*garland),base)
  if(bird){
   const f=((t+id*3.85)%29)/7
   const size=ease((life-57)/4)*ease(f*6)*ease((1-f)*6)*(1-night.value)*ease(growth*3)
   bird.root.visible=size>.04&&index<2&&onSchedule('swallow')
   if(bird.root.visible){
    const angle=f*PI*2.58
    bird.root.position.set(.91*cos(angle),1.18+.19*sin(2*angle),.88*sin(angle))
    bird.root.rotation.set(.21,-angle-PI*.5,.1*cos(angle),'YXZ')
    bird.root.scale.setScalar(size*.72)
    bird.move(time*1.41,'fly')
   }
  }
  if(fruits){
   let i=0
   const ripe=ease((life-73)/3)*ease((growth-.53)/.39)
   const crown=blessed?(scene?ease((age-2.7)/1.04):action?ease((dt-.58)/1.38):1):0
   for(const p of branches){
    const hero=i===0&&blessed
    const radius=ripe*(hero?.119*crown:.057)*(scene?.12+.88*ease((age-2.36)/1.15):1)
    const r=p.r*.91
    stamp(fruits,i++,p.x+.016*sin(t*1.35+p.angle),p.y-r*.93,p.z,radius,radius*1.11,radius,p.angle)
   }
   fruits.count=i;fruits.instanceMatrix.needsUpdate=true
  }
  if(index!==oldSeason){from=oldSeason;oldSeason=index;fade=time}
  const blend=ease((time-fade)/1.4)
  hue.copy(leafColors[kind][from]).lerp(leafColors[kind][index],blend)
  foliage.color.copy(hue).offsetHSL(.026*sin(id),.01,.012*cos(2*id))
  petals.emissiveIntensity=.08+.27*night.value+burst*.51+.22*glow
  const winter=(from===3?1-blend:0)+(index===3?blend:0)
  const bloom=(from===0?1-blend:0)+(index===0?blend:0)
  let count=0,n=0,dropCount=0
  for(const [i,p] of buds.entries()){
   const amount=ease((growth-p.step+.125*richness+.08*leafGain)/.33)
   if(!amount&&i!==1)continue
   const drift=.016*sin(t*1.35+p.angle)*amount
   const open=ease((age-1.64-.85*p.y)/.64)
   const closed=ease((age-.05)/1.26)*(1-open)
   const r=p.r*(1+.106*leafGain)*(.23+.82*growth)*amount*(1-.46*winter)*(1-.14*closed+.07*open*burst)
   const {x,y,z,angle:b}=p
   if(r>.001){
    stamp(leaves,count++,x+drift,y,z,r*1.16,r*[.87,.8,.55,.42][kind],r,b,drift*4)
    if(kind===3){
     stamp(leaves,count++,x*1.12+drift,y+.046*amount,z*1.12,r*.88,r*.34,r*.96,b,.06)
    }else if(kind===1){
     const fall=(.12+.34*hash(i+72))*amount*(1-winter*.68)
     stamp(leaves,count++,x*1.22+drift*2,y-fall*.55,z*1.22,.058*amount,fall*.62,.07*amount,b,drift*6)
    }else stamp(leaves,count++,x*1.16+drift,y+.064*amount,z*1.13,r*.74,r*.55,r*.71,b,-.31)
   }
   if(drops&&i%4===0){
    const size=.064*amount*(1-.9*closed)*(1+.05*sin(2*t+b))
    stamp(drops,dropCount++,x+drift+r*.77*cos(b),y-r*.61,z+r*.77*sin(b),size,size*1.24,size,b)
   }
   const spring=.62*bloom*(1-winter),flush=ease((growth-.64+.31*richness)/.36)
   for(let j=0;j<3;j++){
    const u=b+j*2.09
    const flower=(1+.23*richness+.195*garland+.15*ease((life-83)/9))*(1-.92*closed)*(.034+.016*hash(i+j))*(.48*ease((growth-p.step+.065)/.15)*(1-amount)+amount*(spring+flush*.81+burst*.45))
    const size=i===1&&j===0?max(promise?.086+.008*sin(t*2):.037,flower):flower
    if(size<.002)continue
    stamp(flowers,n++,x+drift+r*.77*cos(u),y+r*(kind>=2?.35:.64),z+r*.77*sin(u),size,size*.68,size,b)
   }
  }
  if(drops){drops.count=dropCount;drops.instanceMatrix.needsUpdate=true}
  leaves.count=count;flowers.count=n
  leaves.instanceMatrix.needsUpdate=flowers.instanceMatrix.needsUpdate=true
  if(scene&&age>2.31&&age<4.96){
   if(!driftingPetals){
    driftingPetals=batch(tree,twig,petals,buds.length)
    for(let i=0;i<buds.length;i++)driftingPetals.setColorAt(i,blossom)
   }
   driftingPetals.visible=true
   for(const [i,p] of buds.entries()){
    const f=min(1,max(0,(age-2.31-.71*hash(i+3))/1.94))
    const b=p.angle+f*1.7,r=f*(.43+.75*hash(i+16))
    const size=.037*sin(PI*f)**.65
    stamp(driftingPetals,i,p.x+r*cos(b),p.y+f*(1.22+hash(i)-1.44*f),p.z+r*sin(b),size,.32*size,.68*size,b,9*f+b)
   }
   driftingPetals.instanceMatrix.needsUpdate=true
  }else if(driftingPetals)driftingPetals.visible=false
  for(let i=0;i<23;i++){
   const f=(t*.207+hash(i+86))%1,b=f*2.8+i*2.39
   const r=.26+.36*hash(i)+.29*burst
   const size=(.009+.01*night.value+.019*burst+.025*glow)*sin(f*PI)*min(1,max(0,.8+growth*13+burst*23+glow*23-i))
   stamp(sparks,i,r*cos(b),.09+f*(.65+.54*growth)+burst*.37,r*sin(b),size,size*1.75,size,b)
  }
  sparks.instanceMatrix.needsUpdate=true
 }
 return {root,origin,ratio,move,kind,roots,sites,visitor:bird?{s:'hirondelle95',body:bird.root,k:.055}:null,dispose(){coast?.dispose();roots.dispose()},
  title:names[kind]+(/^[aeiouéèêâîôù]/i.test(campaign.story.name)?' d’':' de ')+campaign.story.name,
  line:recollection(tiles,ratio)+(blessed?' Sous les feuilles, un fruit du Souvenir a mûri.':strength>=75?' Des fruits ambrés oscillent sous les branches.':strength>=60?' Une hirondelle vient frôler les fleurs.':'')+(perfect?' L’île est en harmonie. La sève perle en gouttes dorées.':''),
  touch(time){flash=time},
  hit(camera,px,py,width,height,span){
   const p=origin.clone().project(camera)
   return hypot(px-(1+p.x)*width/2,py-(1-p.y)*height/2)<max(13,.45*width/span)
  }}
}
