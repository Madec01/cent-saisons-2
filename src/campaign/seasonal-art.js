import * as T from '../../vendor/three.module.min.js'

const {PI,sin,cos,hypot,min,max,abs}=Math
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide})
// Même bruit de matière que les rapides du plateau. Les UV de la source
// mesurent la distance parcourue, les triangles de neige restent immobiles.
const waterPaint=paint.clone()
const flowTime={value:0},grain={value:null}
waterPaint.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{flowTime,grain})
 shader.vertexShader='varying vec2 brook;\n'+shader.vertexShader.replace('#include <begin_vertex>',
  '#include <begin_vertex>\n brook=uv;')
 shader.fragmentShader='uniform float flowTime;uniform sampler2D grain;varying vec2 brook;\n'+
  shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(brook.y>=0.){
    vec2 p=vec2(.21*brook.x,.41*(brook.y-flowTime));
    vec4 ripple=texture2D(grain,p);
    vec4 froth=texture2D(grain,p*1.72+.17*ripple.rg);
    float wave=.53*ripple.g+.47*froth.r;
    diffuseColor.rgb*=.72+.72*wave;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.85,.82),.84*smoothstep(.57,.84,wave+.1*froth.b));
    diffuseColor.a*=1.-smoothstep(.68,1.,abs(brook.x)+.21*(froth.g-.5));
   }`)
}
waterPaint.transparent=true
const titles={
 flowers:'La prairie aux papillons',hives:'Les ruches sauvages',torrent:'Le torrent de fonte',
 market:'Le marché des saisons',ancient:'Le doyen de la forêt',harvest:'Le champ d’abondance',
 century:'Le verger centenaire',snow:'La source des neiges',hall:'La maison commune',
 irrigation:'La roue à eau',wildlife:'La sente des lièvres',festival:'La fête de l’arbre'
}
function ease(k){k=max(0,min(1,k));return k*k*(3-2*k)}

// Même clairière au retour sur l’île. Éviter les fondations, les chemins,
// l’arbre du souvenir et les autres transformations de cette tuile.
function clearing(t,used,rad,seed,goal){
 const town=t.sites311,paths=town?[town.lanes,town.alleys]:Array.from(t.lanes38?.values()||[])
 const obstacles=used.concat(town?.lots||[],t.orchard38||[])
 if(town)obstacles.push({...town.center,rad:town.plaza})
 if(t.grove)obstacles.push(t.grove)
 if(t.deck422)obstacles.push({...t.deck422,rad:.32})
 if(t.hive37)obstacles.push({x:t.x,z:t.z,rad:.46})
 let best=-Infinity,site
 for(let i=0;i<64;i++){
  const a=seed+i*2.4,r=1.38*Math.sqrt((i+.5)/64)
  const x=t.x+r*cos(a),z=t.z+r*sin(a)
  let gap=1.69-r
  for(const p of obstacles)gap=min(gap,hypot(x-p.x,z-p.z)-(p.rad??.18))
  for(const [u,v] of t.trunks||[])gap=min(gap,hypot(x-u,z-v)-.079)
  for(const lane of paths)for(const p of lane)gap=min(gap,hypot(x-p.x,z-p.z)-.046)
  const potential=min(gap,rad+.1)-(goal?.19*hypot(x-goal.x,z-goal.z):.064*r)
  if(potential<=best)continue
  const y=t.H(x,z)
  const slope=max(abs(t.H(x+rad,z)-t.H(x-rad,z)),abs(t.H(x,z+rad)-t.H(x,z-rad)))
  const score=potential-1.9*slope-(y<.056?2:0)
  if(score>best){best=score;site={x,y,z,rad}}
 }
 used.push(site)
 return site
}

// Une géométrie locale par relief. La neige emprunte les triangles réels
// de la montagne, y compris les arêtes communes à deux sommets.
function spring(t,snow,group,part,stone,animate,phase,fresh,sprouts){
 const p=[],c=[],uv=[],color=new T.Color()
 function triangle(a,b,d,tint){
  for(const v of [a,b,d]){
   p.push(v[0],v[1],v[2]);uv.push(v[3]??0,v[4]??-1)
  }
  color.setHex(tint)
  for(let i=0;i<3;i++)c.push(color.r,color.g,color.b)
 }
 const peak=t.geo?.root||t
 if(t.bank?.geo){
  const pos=t.bank.geo.attributes.position.array
  const top=max(.48,t.geo?.peak||t.H(peak.x,peak.z))
  const point=i=>[pos[i],pos[i+1]+.01,pos[i+2]]
  function face(i){
   const h=(pos[i+1]+pos[i+4]+pos[i+7])/3
   if(h>top*(.67+.062*sin(pos[i]*12+pos[i+2]*7)))
    triangle(point(i),point(i+3),point(i+6),h>.84*top?0xfffdf3:0xd9e8ef)
  }
  if(t.bank.faces)for(const i of t.bank.faces)face(i)
  else for(let i=t.bank.start;i<t.bank.end;i+=9)face(i)
 }
 const summit=p.length/3
 const water=t.near37?.find(v=>v.f===4)
 // Une rivière issue de ce sommet possède déjà sa propre cascade.
 const existing=t.near37?.find(v=>v.source===t&&v.stream)
 const a=existing?Math.atan2(existing.x-t.x,existing.z-t.z):water?Math.atan2(water.x-t.x,water.z-t.z):.55*sin(phase)
 const dx=sin(a),dz=cos(a)
 let length=snow?.56:water?2.68:1.28
 if(existing&&!snow){
  const first=existing.stream.arms.find(arm=>arm.to.spring)?.points.at(-1)
  if(first)length=hypot(first.x-t.x,first.z-t.z)*.42
 }
 const path=[],n=snow?9:32
 let bottom=-.01
 for(let i=n;i>=0;i--){
  const k=i/n,r=.19+k*(length-.19),bend=(snow?.023:.067)*sin(8*k+phase)*sin(PI*k)
  const x=t.x+r*dx+dz*bend+(peak.x-t.x)*(1-k),z=t.z+r*dz-dx*bend+(peak.z-t.z)*(1-k)
  const w=(snow?.058:.091)*(.93+.15*sin(k*16)+.34*k)
  const ground=r>1.73&&water?water:t
  bottom=max(bottom,ground.H(x,z)+.024,ground.H(x+dz*w,z-dx*w)+.015,ground.H(x-dz*w,z+dx*w)+.015)
  path[i]=new T.Vector3(x,bottom,z)
  if(i%3===1&&(!existing||i<n*.74)){
   const side=i%2?1:-1
   const sx=x+side*dz*w*1.25,sz=z-side*dx*w*1.25,h=ground.H(sx,sz)
   const size=min(.19,.045+abs(bottom-h)*.42)
   part(group,sx,(h+bottom)*.5-.025,sz,.063,size,.076,i%4?'706d65':'998f7f',stone)
  }
  path[i].width=w
 }
 let previous,run=0
 for(const [i,v] of path.entries()){
  if(i)run+=v.distanceTo(path[i-1])
  const row=[-1,0,1].map(s=>[v.x+dz*v.width*s,v.y-.036*abs(s),v.z-dx*v.width*s,s,run])
  if(previous)for(let j=0;j<2;j++){
   const tint=path[i-1].y-v.y>.065?0x89d7cd:j?0x65b6ad:0x5caea8
   triangle(previous[j],previous[j+1],row[j],tint)
   triangle(row[j],previous[j+1],row[j+1],tint)
  }
  previous=row
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,grain.value?waterPaint:paint)
 mesh.userData.fabric311=true;mesh.receiveShadow=true;group.add(mesh)
 let flow=fresh?0:1
 if(fresh)sprouts.push(k=>{
  flow=k
  const start=snow?0:summit
  geo.setDrawRange(0,start+Math.floor((geo.attributes.position.count-start)*k/3)*3)
 })
 const drops=Array.from({length:snow?2:5},()=>part(group,0,0,0,.014,.009,.017,'dffaff',stone))
 animate(sec=>{
  for(const [j,m] of drops.entries()){
   const u=((sec*.65+j*.381)%1)*n,i=Math.floor(u)
   m.visible=u<=flow*n
   m.position.lerpVectors(path[i],path[i+1],u-i)
   m.position.y+=.012*abs(sin(sec*9+j))
  }
 })
 return {...path[Math.floor(n*.41)],yaw:a}
}

export function bloomArt({tiles,events,theatre,figure,part,block,stone,night,motion,rise,clock,season,
 lib,reduced,tree,turn=-1,feature,person,weather,wishes=[],detail}){
 if(!events?.length)return
 grain.value=detail?.value;flowTime.value=clock
 const reserved=wishes.map(v=>({...v,rad:v.id==='story'?.49:.24}))
 const models=new Map(),taken=new Map(),ticks=[],sprouts=[]
 const daylight=()=>max(0,1-night.value*1.5)*(1-(weather?.rain||0))
 const animate=fn=>{fn(clock);if(!reduced)ticks.push(fn)}
 for(const {q,r,type,at} of events){
  const t=tiles.find(v=>v.q===q&&v.r===r)
  if(!t||!titles[type])continue
  // Le torrent de printemps reprend le sommet déjà enneigé.
  if(type==='snow'&&events.some(e=>e.type==='torrent'&&e.q===q&&e.r===r))continue
  if(!taken.has(t))taken.set(t,[...reserved])
  const phase=q*5.31+r*7.14+type.length
  const fresh=!reduced&&turn>=0&&turn===at
  const group=figure(theatre)
  group.name=titles[type]
  const mountains=type==='snow'||type==='torrent'
  const water=t.near37?.find(n=>n.f===4)
  const goal=type==='irrigation'?water:type==='festival'?t.grove:null
  const rad=type==='festival'?.39:['hall','market','irrigation'].includes(type)?.33:.245
  const site=mountains?null:clearing(t,taken.get(t),rad,phase,goal)
  const {x,y,z,yaw:waterfall}=site||spring(t,type==='snow',group,part,stone,animate,phase,fresh,sprouts)
  const yaw=mountains?waterfall:type==='irrigation'&&water?Math.atan2(z-water.z,water.x-x):.45*sin(phase)
  feature?.(titles[type],{position:new T.Vector3(x,y+.13,z)},mountains?3.9:type==='ancient'?3.3:2.1,yaw)
  const origin=figure(group,x,y,z)
  origin.rotation.y=yaw
  if(fresh){
   group.visible=false
   group.scale.setScalar(mountains?1:0)
   sprouts.push(k=>{
    if(k<1)k=min(k,rise?.(x,z,.95)??1)
    group.visible=k>.001
    if(!mountains){group.scale.setScalar(k);group.position.set(x*(1-k),y*(1-k),z*(1-k))}
   })
  }
  // Les objets de la bibliothèque sont partagés entre toutes les tuiles.
  function plant(id,u=0,v=0,s=1,a=0,lift=0){
   if(!lib[id])return
   if(!models.has(id))models.set(id,[])
   const px=x+u*cos(yaw)+v*sin(yaw),pz=z-u*sin(yaw)+v*cos(yaw)
   models.get(id).push({x:px,y:t.H(px,pz)+lift,z:pz,s,a:yaw+a,fresh})
  }
  if(type==='flowers'||type==='hives'){
   const bee=type==='hives'
   if(bee)for(let i=-1;i<=1;i++)plant('Ruche37',i*.254,i*i*.07,.96,-i*.18)
   if(!bee&&season===3)for(let i=0;i<14;i++){
    const u=.47*sin(i*2.4),v=.31*cos(i*2.4),h=.12+.05*sin(i)
    block(origin,u,h/2,v,.007,h,.007,'a5905a')
    part(origin,u,h,v,.022,.015,.022,'edf3ee',stone)
   }
   if(season!==3)for(let i=0;i<(bee?9:30);i++){
    const a=2.4*i+phase,r=(bee?.34:.045)+.11*Math.sqrt(i)
    const u=cos(a)*r,v=sin(a)*r*.78
    if(hypot(x+u*cos(yaw)+v*sin(yaw)-t.x,z-u*sin(yaw)+v*cos(yaw)-t.z)<1.55)
     plant('Bouquet'+((i+season)%5),u,v,1.08+.31*sin(i),a,-.008)
   }
   if(season!==3)for(let j=0;j<2;j++){
    const insect=figure(origin),wings=[]
    part(insect,0,0,0,.009,.009,.024,'432d23',stone)
    if(bee)part(insect,0,0,.005,.012,.012,.007,'ffb126',stone)
    for(const s of [-1,1]){
     const wing=figure(insect)
     part(wing,s*.026,0,.009,.029,.005,.024,bee?'f9fffd':j?'ffae45':'79c9ff',stone)
     if(!bee)part(wing,s*.017,0,-.018,.017,.004,.014,'ffe6a4',stone)
     wings.push(wing)
    }
    animate(sec=>{
     const a=phase+sec*(1.9+j*.31)+j*PI
     insect.position.set(.34*sin(a),.21+.047*cos(a*3)+(bee?.13:0),.24*cos(a*1.42))
     insect.rotation.y=Math.atan2(cos(a),-sin(a*1.42))
     insect.scale.setScalar(daylight()*(bee?.62:1.21))
     wings[0].rotation.z=.39+.76*sin(a*(bee?21:10));wings[1].rotation.z=-wings[0].rotation.z
    })
   }
  }else if(type==='market'||type==='festival'){
   const fete=type==='festival',suffix=t.wind?'Vent':t.opal?'Opale':''
   plant('Guirlande310',0,-.08,1.08)
   if(!fete){
    plant('Etal'+suffix,-.177,0,1,.25)
    plant('Halle310'+suffix,.177,0,1,-.25)
    plant('Panier36',.27,.18,.98)
   }else{
    for(let i=-2;i<=2;i++){
     const pole=figure(origin,i*.15,.417+.015*i*i,-.08)
     block(pole,0,-.029,0,.005,.058,.005,'7c5629')
     part(pole,0,-.083,0,.042,.053,.042,i%2?'ffe285':t.wind?'ec4f32':t.opal?'43bca9':'e46a48')
     animate(sec=>pole.rotation.z=.16*sin(sec*2.35+phase+i*.64))
    }
   }
   const guest=person?.('',x,y,z,yaw,t.wind?'bd4028':t.opal?'297d80':'945128')
   if(guest)animate(sec=>{
    const a=phase+sec*3.1,d=fete?.14*sin(a):0,v=fete?.08:.152
    guest.move(x+d*cos(yaw)+v*sin(yaw),y,z-d*sin(yaw)+v*cos(yaw),yaw+.38*sin(a),a,fete?.8:0,group.scale.x*(fete?1:daylight()))
    guest.R.rotation.x=-1.24+.52*cos(a)
    if(fete)guest.L.rotation.x=-1.24-.52*cos(a)
   })
  }else if(type==='ancient'||type==='century'){
   const apple=type==='century'
   plant(apple?t.wind?'Sakura':'Pommier':t.opal?'Bois35PinMaritimeOpale':t.wind?'Bois35Erable':'Bois35Ancetre',0,0,apple?1.82:1.4,0,-.026)
   if(apple&&season>0&&season<3){
    if(!t.wind)plant('Fruits37',0,0,1.82,0,-.026)
    plant(t.wind?'Panier36':'Pommes37',.24,.16)
   }
   for(let j=0;j<4;j++)plant('Fougere',.25*cos(j*1.6),.25*sin(j*1.6),1.2,j)
  }else if(type==='harvest'){
   for(let i=-1;i<=1;i++)plant(t.crop36==='vigne'?'Cagette36':'Gerbe',i*.135,-.056,1.24,i*.17)
   plant('Botte36',-.15,.118,1.13,.45)
   plant('Panier36',.08,.105,1.19)
  }else if(type==='hall'){
   origin.scale.setScalar(t.wind?.86:.81)
   const wood=t.wind?'9e3629':'844626',roof=t.wind?'306264':t.opal?'487281':'aa452f'
   block(origin,0,0,0,.47,.108,.41,'987e66')
   block(origin,0,.069,0,.49,.038,.43,'e1bc81')
   for(const s of [-1,1]){
    for(const u of [-1,0,1])block(origin,s*.19,.212,u*.158,.033,.269,.032,wood)
    block(origin,s*.19,.147,0,.035,.021,.34,wood)
    block(origin,0,.315,s*.16,.445,.047,.03,wood)
    part(origin,s*.145,.234,.18,.036,.056,.036,'ffc459')
   }
   block(origin,0,.123,-.092,.244,.09,.062,'6d3c23')
   block(origin,0,.173,-.092,.28,.015,.074,'c88a50')
   for(const s of [-1,1])block(origin,s*.104,.185,-.092,.061,.01,.045,'efcf94')
   const tiers=t.wind?2:1
   for(let i=0;i<tiers;i++)for(const s of [-1,1]){
    const h=.414+i*.142,w=1-.36*i
    const slope=figure(origin,s*.143*w,h,0)
    slope.rotation.z=-s*.51
    block(slope,0,0,0,.348*w,.043,.51*w,roof)
    for(let j=0;j<5;j++){
     const tint=t.wind?'38726a':t.opal?'568699':'c45932'
     block(slope,(j-2)*.066*w,.022,0,.024,.009,.51*w,tint)
    }
    for(const k of [-1,1])block(slope,0,-.013,k*.252*w,.35*w,.046,.023,wood)
    block(origin,s*.29*w,h-.074*w,0,.027,.044,.54*w,'df9f45')
    block(origin,0,h+.081*w,0,.043,.042,.553*w,wood)
   }
   part(origin,0,.53+(tiers-1)*.12,0,.027,.075,.027,'f5bf54')
  }else if(type==='irrigation'){
   // Le canal est surélevé au-dessus des épis, sur trois chevalets.
   const wheel=figure(origin,0,.221,0)
   for(let j=-1;j<=1;j++){
    block(origin,j*.34,.044,0,.045,.147,.175,'875633')
    block(origin,j*.34,.109,0,.063,.029,.225,'a56b36')
   }
   block(origin,0,.116,0,.78,.024,.145,'5db9bc')
   for(const s of [-1,1]){
    block(origin,0,.119,s*.108,.037,.254,.037,'65432b')
    block(origin,0,.131,s*.082,.8,.059,.022,'ae7748')
   }
   block(origin,0,.221,0,.049,.049,.27,'e3b46b')
   for(let i=0;i<10;i++){
    const arm=figure(wheel)
    arm.rotation.z=i*PI/5
    block(arm,0,.066,0,.013,.139,.014,'854e2c')
    block(arm,0,.134,0,.051,.021,.113,'c08a4d')
    for(const s of [-1,1])block(arm,0,.112,s*.054,.073,.018,.012,'785232')
   }
   const ripples=Array.from({length:3},()=>part(origin,0,.132,0,.029,.005,.009,'c2eddf',stone))
   animate(sec=>{
    wheel.rotation.z=phase-sec*.82
    for(let i=0;i<ripples.length;i++){
     ripples[i].position.x=.35-.7*((sec*.45+i/3)%1)
     ripples[i].position.z=.031*sin(i*10+sec)
    }
   })
  }else if(type==='wildlife'){
   for(let i=0;i<2;i++){
    const hare=figure(origin),fur=i?'b48153':'ddbf94'
    part(hare,0,.047,0,.043,.042,.068,fur)
    part(hare,0,.082,.048,.036,.038,.035,fur)
    part(hare,0,.054,-.057,.022,.022,.022,'ffeed2')
    for(const s of [-1,1]){
     part(hare,s*.018,.134,.033,.012,.045,.013,fur).rotation.x=-.31
     part(hare,s*.023,.089,.073,.006,.007,.006,'302019')
    }
    animate(sec=>{
     const a=phase+sec*.73+i*1.3,hop=max(0,sin(a*11))*abs(cos(a))
     hare.position.set(.23*sin(a),hop*.058,i*.16-.08)
     hare.rotation.y=1.57*sin(1.57*cos(a));hare.rotation.x=-.22*hop
    })
   }
  }
 }
 const matrix=new T.Matrix4(),scale=new T.Vector3()
 for(const [id,list] of models){
  const batch=new T.InstancedMesh(lib[id],paint,list.length)
  batch.receiveShadow=true;batch.name=id;theatre.add(batch)
  function place(k){
   for(const [i,v] of list.entries()){
    if(k>0&&!v.fresh)continue
    matrix.makeRotationY(v.a).scale(scale.setScalar(v.s*(v.fresh?k:1))).setPosition(v.x,v.y,v.z)
    batch.setMatrixAt(i,matrix)
   }
   batch.instanceMatrix.needsUpdate=true
  }
  place(0)
  if(list.some(v=>v.fresh)){batch.frustumCulled=false;sprouts.push(place)}
 }
 if(sprouts.length)tree?.touch?.(clock)
 if(sprouts.length||ticks.length)motion.push(sec=>{
  if(sprouts.length){
   const k=ease((sec-clock-.94)/1.02)
   for(const grow of sprouts)grow(k)
   if(k===1)sprouts.length=0
  }
  flowTime.value=sec
  for(const tick of ticks)tick(sec)
 })
}
