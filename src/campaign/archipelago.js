import {survey} from './chapter.js'
import * as T from '../../vendor/three.module.min.js'

const {cos,sin,PI,hypot,min,max,floor}=Math
const TAU=2*PI
const trees=['Bois35PinMaritime#far','Bois35Hetre#far','Bois35Erable#far','Sapin-03','Sapin-01','Bois35Cypres#far']
const grass=['#8fac55','#98b654','#a6bb5f','#9ca755','#789347']
function coast(a,id){
 return 1+.106*sin(3*a+id)+.075*cos(5*a+id)+.034*sin(9*a)+.027*cos(13*a+id)+.014*sin(22*a)
}
function field(background){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1024
 const g=canvas.getContext('2d')
 g.fillStyle=background;g.fillRect(0,0,1024,1024)
 g.setTransform(16,0,0,16,512,512)
 const texture=new T.CanvasTexture(canvas)
 texture.flipY=false
 return {g,texture}
}
function shelf(g,x,z,r,ring){
 g.save();g.translate(x,z)
 g.lineJoin='round'
 g.beginPath()
 for(const [u,v] of ring)g.lineTo(u,v)
 g.closePath()
 for(let j=25;j>=1;j--){
  g.strokeStyle='rgb('+floor(255*(1-j/26)**1.55)+',0,0)'
  g.lineWidth=r*j/24+.055;g.stroke()
 }
 g.fillStyle='red';g.fill();g.restore()
}
// Une miniature en cours ne contient que les cellules déjà émergées.
// Le rayon reste stable jusqu’à ce que la côte atteigne le bord du mouillage.
export function miniature(tiles){
 const cells=tiles.map(({q,r,family})=>({u:Math.sqrt(3)*(q+r/2),v:1.5*r,family}))
 const x=cells.map(t=>t.u),z=cells.map(t=>t.v)
 const cx=(min(...x)+max(...x))/2,cz=(min(...z)+max(...z))/2
 const k=2.5/max(3,...cells.map(t=>hypot(t.u-cx,t.v-cz)+1))
 return cells.map(({u,v,family})=>({u:(u-cx)*k,v:(v-cz)*k,k,family}))
}
export function visibleShores(data,arrival){
 return [1,2,3].map(id=>data.memories[id]?'complete':data.runs[id]?'partial':arrival===id?'landfall':'sea')
}
// Les terres et leurs hauts-fonds partagent la même découpe. Les décors
// utilisent les géométries du village, regroupées par modèle et par île.
export function archipelago(scene,kit){
 const {lib,noise}=kit,depth=field('black'),shade=field('white')
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})
 const relief=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const region=new T.Group()
 scene.add(region)
 const walkers=[],mills=[]
 const foot=new T.BoxGeometry(.02,.07,.025).translate(0,-.035,0)
 const boot=new T.MeshLambertMaterial({color:0x584231})
 let seed
 const rng=()=>{seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 function island({x,z,r,angle},id,stage,run){
  const done=stage==='complete'
  seed=id*30217+112
  const root=new T.Group(),batches=new Map()
  root.position.set(x,0,z);root.scale.setScalar(r/2.5)
  region.add(root)
  const pen=shade.g
  function footprint(u,v,k,ring){
   const scale=r/2.5,a=x+u*scale,b=z+v*scale,s=scale*k
   shelf(depth.g,a,b,s,ring.map(([i,j])=>[i*s,j*s]))
   const bloom=pen.createRadialGradient(a,b,0,a,b,1.22*s)
   bloom.addColorStop(0,'#444');bloom.addColorStop(.71,'#888');bloom.addColorStop(1,'#fff')
   pen.fillStyle=bloom;pen.fillRect(a-1.23*s,b-1.23*s,2.46*s,2.46*s)
  }
  const pos=[],col=[]
  const face=(a,b,c,color)=>{
   const tint=new T.Color(color)
   pos.push(...a,...b,...c)
   for(let j=0;j<3;j++)col.push(tint.r,tint.g,tint.b)
  }
  const level=(u,v)=>{
   const a=Math.atan2(v,u),s=hypot(u,v)/(2.5*coast(a,id))
   const rise=id===2?.8:id===3?.24:.33
   const hill=Math.exp(-((u-.38)**2+(v+1)**2)*1.32)*rise
   const flat=.172+hill+.11*noise(u*1.4,v*1.4)+.034*noise(u*4,v*4)
   return min(flat,.86*(1-s)+(done?.085:.023))
  }
  function put(name,u,v,k,turn=0,y=level(u,v)-.012){
   const geo=lib[name]||lib[name.split('#')[0]]
   if(!geo)throw Error('Modèle de l’archipel manquant '+name)
   const m=new T.Matrix4().makeRotationY(turn)
   m.scale(new T.Vector3(k,k,k));m.setPosition(u,y,v)
   if(!batches.has(geo))batches.set(geo,[])
   batches.get(geo).push(m)
  }
  function inProgress(){
   const cells=miniature(survey(id,run))
   for(const {u,v,k,family} of cells){
    const water=family==='water'
    const tint=({field:'#d1a353',rock:'#918371',water:'#459aa8',marsh:'#789460',sand:'#e3c88a',forest:'#698f47'})[family]||'#98b857'
    const h=water?.034:.115
    const ring=Array.from({length:6},(_,i)=>[cos(TAU*(i+.5)/6),sin(TAU*(i+.5)/6)])
    footprint(u,v,k,ring)
    const at=([a,b],d,y)=>[u+a*k*d,y,v+b*k*d]
    for(let i=0;i<6;i++){
     const a=ring[i],b=ring[(i+1)%6]
     const connected=posAt(a,b)
     const edge=connected?1.002:.87
     const A=at(a,edge,h),B=at(b,edge,h)
     face([u,h,v],B,A,tint)
     if(!connected){
      const C=at(a,1,-.025),D=at(b,1,-.025)
      face(A,B,D,'#d4ba91');face(A,D,C,'#ddc597')
     }
    }
    function posAt([a,b],[c,d]){
     return cells.some(t=>hypot(t.u-u-k*(a+c),t.v-v-k*(b+d))<.001)
    }
    const model=({hamlet:'Colombages',house:'Chalet-03',rock:'Aiguille390',ruins:'Ruines',forest:'Sapin-01',orchard:'Sakura',marsh:'Fougere',meadow:'Fleurs',field:'Cloture',hill:'Bloc391'})[family]
    if(model)put(model,u,v,k*(family==='hamlet'?2.8:1.8),angle,h)
    if(family==='forest'||family==='orchard')for(const s of [-1,1])put(model,u+s*k*.38,v+s*k*.26,k*1.35,angle+s,h)
   }
  }
  function harbour(){
   footprint(0,0,2.5,Array.from({length:100},(_,i)=>{
    const a=TAU*i/100,d=coast(a,id)
    return [cos(a)*d,sin(a)*d]
   }))
   let last
   const steps=16,n=68
   for(let j=0;j<=steps;j++){
    const ring=[]
    for(let i=0;i<n;i++){
     const a=TAU*(i+.48*rng())/n,d=(j===0?0:(j+.52*rng())/steps)*2.65*coast(a,id)
     const u=d*cos(a),v=d*sin(a)
     ring.push([u,level(u,v),v])
    }
    if(last)for(let i=0;i<n;i++){
     const a=last[i],b=ring[i],c=ring[(i+1)%n],d=last[(i+1)%n]
     const sand=(b[1]<.084&&b[2]>-.73||b[1]<.047)
     const tint=sand?['#dbc499','#d4b989','#decba1'][floor(rng()*3)]:
      b[1]>.55?'#978c77':grass[1+Math.round(1.7*noise(a[0]*2,a[2]*2))+(done?0:1)]
     face(a,c,b,tint);if(j>1)face(a,d,c,tint)
    }
    last=ring
   }
   const axis=new T.Vector2(sin(angle),cos(angle))
   const pier=2.5*coast(PI/2-angle,id)
   const reserved=(u,v)=>u*axis.x+v*axis.y>.05&&Math.abs(u*axis.y-v*axis.x)<.45
   for(let j=0;j<87;j++){
    const a=rng()*TAU,d=2.5*coast(a,id)*(.82+rng()*.36),u=cos(a)*d,v=sin(a)*d
    if(reserved(u,v))continue
    const rocky=v<-.35||cos(a*3+id)>.36
    if(rocky||rng()<.34)put('Bloc39'+j%4,u,v,(rocky?1.12:.45)*(.24+rng()*1.23),a,max(-.09,level(u,v)-.067))
   }
   const houses=[]
   if(id===2)for(let i=0;i<4;i++)put('Aiguille39'+i%3,i*.59-.71,-1.23,1.1+.84*sin(i),i)
   {
    const row=id===1?['Colombages','Chalet-03','Pecheur','Chalet-01']:id===2?['Alpage','Chalet-01','Longere','Tour']:['Bergerie37','Moulin','Pecheur','Chalet-03']
    for(const [j,[u,v]] of [[.28,.25],[-.6,-.52],[.96,-.24],[.31,1.31]].entries()){
     if(j>1&&!done||reserved(u,v)&&j)continue
     houses.push([u,v])
     const turn=angle+.36+.14*j
     put(row[j],u,v,j?1.3:1.75,turn)
     if(row[j]==='Moulin'){
      const wheel=new T.Mesh(lib.Ailes,material)
      wheel.position.set(u+.29*sin(turn),level(u,v)+.66,v+.29*cos(turn))
      wheel.rotation.y=turn;wheel.scale.setScalar(1.3)
      root.add(wheel);mills.push(wheel)
     }
    }
    if(id===1){
     put('Sakura',.08,-.68,2.28,1)
     put('Cloture',.54,.8,1.65,.3)
    }
    if(id===3)put('Ruines',1.31,-1.12,1.4,1)
    const start=pier-.45
    put('Port',axis.x*start,axis.y*start,1.18,angle,.115)
    const u=axis.x*1.65+axis.y*.81,v=axis.y*1.65-axis.x*.81
    if(id===1||done)put('Phare',u,v,.92,angle)
    houses.push([u,v])
    for(let j=0;j<13;j++){
     const d=.31+j*.155
     put('Bloc39'+j%4,d*axis.x,d*axis.y,.61,angle,level(d*axis.x,d*axis.y)-.102)
    }
    const walker=new T.Group(),torso=new T.Mesh(lib['Ouvrier'+id],material)
    torso.position.y=.058
    const legs=[-1,1].map(s=>{const m=new T.Mesh(foot,boot);m.position.set(s*.016,.06,0);walker.add(m);return m})
    walker.add(torso);walker.scale.setScalar(1.13)
    root.add(walker);walkers.push({walker,axis,start,angle,legs,id})
   }
   for(let j=0;j<(done?145:95);j++){
    const u=rng()*4.6-2.3,v=rng()*4.4-2.2,y=level(u,v)
    if(y<.091||reserved(u,v)||houses.some(([a,b])=>hypot(a-u,b-v)<.44))continue
    if((v<-.37||Math.abs(u)>1.21)&&rng()<.83){
     put(trees[floor(rng()*trees.length)],u,v,(.75+.92*rng())*(v>0?.73:1),j)
    }else put(['BruyereRose37','Ajonc37','Fleurs','Fougere','Boutons-or'][j%5],u,v,.54+rng(),j)
   }
   for(let i=0;i<200;i++){
    const u=rng()*4.6-2.3,v=rng()*4.6-2.3
    if(level(u,v)<.092||reserved(u,v)||houses.some(([a,b])=>hypot(a-u,b-v)<.36))continue
    put(i%2?'Boutons-or':'Fleurs',u,v,.45+rng()*.52,i)
   }
  }
  if(stage==='partial')inProgress()
  else harbour()
  const mesh=new T.BufferGeometry()
  mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  mesh.setAttribute('color',new T.Float32BufferAttribute(col,3));mesh.computeVertexNormals()
  const soil=new T.Mesh(mesh,relief)
  soil.receiveShadow=true;root.add(soil)
  for(const [geometry,matrices] of batches){
   const group=new T.InstancedMesh(geometry,material,matrices.length)
   matrices.forEach((m,i)=>group.setMatrixAt(i,m))
   group.receiveShadow=group.castShadow=true
   root.add(group)
  }
 }
 function update(layout,data,stages){
  region.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   if(o.material===relief)o.geometry.dispose()
  })
  walkers.length=mills.length=0;region.clear()
  for(const [i,map] of [depth,shade].entries()){
   const g=map.g;g.fillStyle=i?'white':'black';g.fillRect(-32,-32,64,64)
   map.texture.needsUpdate=true
  }
  layout.points.forEach((p,i)=>{
   if(stages[i]!=='sea')island(p,i+1,stages[i],data.runs[i+1])
  })
 }
 function move(time){
  for(const wheel of mills)wheel.rotation.z=-time*.43
  for(const {walker,legs,axis,start,angle,id} of walkers){
   const t=time*.55+id,d=start+.44+.37*sin(t)
   walker.position.set(d*axis.x,.14,d*axis.y)
   walker.rotation.y=angle+PI*(.5-.5*Math.tanh(6*cos(t)))
   legs[0].rotation.x=.47*sin(8*time)*cos(t);legs[1].rotation.x=-legs[0].rotation.x
  }
 }
 return {update,move,depth:depth.texture,contact:shade.texture}
}
