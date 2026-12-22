// Les décors utilisent les géométries partagées et les lots de poolActors34.
// Leurs groupes et animations vivent exactement le temps du village (reset33).
const {sin,cos,hypot,PI,abs}=Math
const wood='74452b',oak='ae6534',honey='e59d4e',cream='fff1bf',jade='218073'
const petals=['ff6857','ffbc30','fff2ce','e55388']

// Chaque récompense regarde vers l'extérieur de la place. Deux mâts suffisent
// pour enjamber un chemin, mais la charrette et la jardinière le laissent libre.
function location(t,id,groundAt,occupied){
 const {center,plaza,lots,lanes,alleys,houses}=t.sites311
 const story=id==='story',cart=id==='season'
 const radius=story?.055:cart?.217:.163
 const preferred=story?0:cart?1.24:-1.24
 let best
 // Le relief précis est coûteux à échantillonner. Écarter d'abord les
 // emplacements qui ne peuvent pas battre le meilleur candidat connu.
 for(let i=0;i<112;i++){
  const d=plaza+radius+.039+(.98-plaza*.35)*(i/112)
  if(best&&d>=best.score)break
  const yaw=preferred+i*2.399963,dx=sin(yaw),dz=cos(yaw)
  const x=center.x+d*dx,z=center.z+d*dz
  let score=d+.17*(1-cos(yaw-preferred))
  if(best&&score>=best.score||groundAt(x,z)!==t)continue
  const anchors=[]
  for(const u of story?[-.55,.55]:[0]){
   const px=x+dz*u,pz=z-dx*u
   const near=(p,r)=> (p.x-px)**2+(p.z-pz)**2<r*r
   if(occupied.some(p=>near(p,radius+p.rad))||groundAt(px,pz)!==t)break
   if(lots.some(p=>near(p,radius+p.rad)))score+=4
   if(best&&score>=best.score)break
   if(lanes.some(p=>near(p,radius+.065)))score+=1.3
   if(alleys.some(p=>near(p,radius+.027)))score+=.6
   if(best&&score>=best.score)break
   anchors.push({x:px,z:pz,rad:radius})
  }
  if(anchors.length!==(story?2:1))continue
  // Éviter les toits dans l'axe du gros plan.
  for(const h of houses){
   const u=h.x-x,v=h.z-z,depth=u*dx+v*dz
   if(depth>0&&depth<.61&&abs(u*dz-v*dx)<.3)score+=2
  }
  if(best&&score>=best.score)continue
  const y=t.H(x,z)
  if(y<.075||y>.236)continue
  if(story){
   for(const p of anchors)p.y=t.H(p.x,p.z)
   if(anchors.some(p=>p.y<.075||abs(p.y-y)>.095))continue
  }else for(let j=0;j<6;j++){
   const u=x+radius*cos(j*PI/3),v=z+radius*sin(j*PI/3)
   if(groundAt(u,v)!==t||abs(t.H(u,v)-y)>.03){score+=3;break}
  }
  if(!best||score<best.score)best={x,y,z,yaw,score,anchors}
 }
 if(best)occupied.push(...best.anchors)
 return best
}

export function celebrate(env,wishes){
 const {theatre,figure,part,block,stone,tiles,night,breeze,motion,groundAt,rise}=env
 const views=[],occupied=[]
 const jewel=(g,x,y,z,w,h,d,c)=>part(g,x,y,z,w,h,d,c,stone)
 function flower(g,x,y,z,i){
  for(let j=0;j<5;j++){
   const a=j*2*PI/5
   jewel(g,x+.021*cos(a),y+.021*sin(a),z,.016,.016,.011,petals[i%4])
  }
  jewel(g,x,y,z+.009,.014,.014,.011,i%4===1?'9f4623':'ffcd38')
 }
 function planter(g){
  block(g,0,.048,0,.292,.097,.139,'b3492c')
  block(g,0,.093,0,.311,.024,.153,'ef8551')
  block(g,0,.102,0,.283,.012,.124,wood)
  for(const s of [-1,1]){
   block(g,.105*s,.221,-.034,.022,.35,.024,wood)
   jewel(g,.105*s,.405,-.034,.023,.024,.023,honey)
  }
  block(g,0,.323,-.034,.312,.13,.032,honey)
  block(g,0,.323,-.014,.29,.108,.012,jade)
  // Enseigne peinte, sans texte à déchiffrer en vue éloignée.
  flower(g,0,.323,.001,2)
  for(const s of [-1,1])jewel(g,s*.082,.322,.001,.036,.014,.008,cream).rotation.z=s*.37
  for(let i=0;i<5;i++){
   const x=(i-2)*.054
   jewel(g,x,.141,.029,.053,.058,.045,i%2?'3b8540':'71a839')
   flower(g,x,.181+.026*(i%2),.061,i)
  }
 }
 function harvest(g){
  // Roues cerclées, brancards posés sur la béquille, courges et pommes.
  block(g,0,.107,0,.32,.022,.19,wood)
  for(const s of [-1,1]){
   block(g,s*.148,.159,0,.021,.104,.18,oak)
   block(g,.19,.084,s*.07,.21,.019,.018,honey).rotation.z=-.16
   block(g,.262,.031,s*.07,.018,.095,.019,wood)
   for(let j=0;j<2;j++)block(g,0,.137+.045*j,s*.093,.321,.039,.013,j?honey:oak)
   const wheel=figure(g,-.034,.086,s*.119)
   for(let j=0;j<10;j++){
    const a=PI*j/5
    block(wheel,.082*cos(a),.082*sin(a),0,.017,.056,.021,wood).rotation.z=a
    if(j<5)block(wheel,0,0,0,.157,.012,.014,honey).rotation.z=a
   }
   jewel(wheel,0,0,0,.029,.029,.033,'453132')
  }
  for(let j=0;j<12;j++){
   const x=.071*(j%4-1.5),z=j<4?-.042:j<8?.042:0
   const y=j<8?.218:.266
   jewel(g,x,y,z,.046,.039,.044,['ff8c17','d83429','eebb39','98bc35','ec5629'][j%5])
   jewel(g,x+.009,y+.036,z,.019,.009,.012,'477636').rotation.z=.51
  }
 }
 function festival(g,spot,lights){
  const pendants=[],glows=[]
  for(const [i,pole] of spot.anchors.entries()){
   const x=(i-.5)*1.1,base=pole.y-spot.y-.038
   block(g,x,(.85+base)/2,0,.031,.85-base,.031,wood)
   block(g,x,base+.091,0,.071,.18,.071,oak)
   for(const y of [.18,.66,.82])block(g,x,y,0,.046,.032,.046,honey)
   jewel(g,x,.866,0,.046,.061,.046,'ffbe36')
  }
  // Deux festons suspendus entre les mâts. Chaque élément pivote à l'attache.
  for(let row=0;row<2;row++){
   const level=u=>(row?.665:.82)-(row?.135:.088)*4*u*(1-u)
   for(let j=0;j<10;j++){
    const x=-.55+.11*j,y=level(j/10),dy=level((j+1)/10)-y
    block(g,x+.055,y+dy/2,0,hypot(.11,dy)+.004,.012,.012,row&&!lights?'49803b':wood).rotation.z=Math.atan2(dy,.11)
    const drop=figure(g,x+.055,y+dy/2,0)
    pendants.push(drop)
    if(!row){
     block(drop,0,-.045,0,.066,.066,.009,[jade,cream,'ef5c41','ffbd2d'][j%4]).rotation.z=PI/4
    }else if(lights){
     block(drop,0,-.024,0,.012,.051,.012,wood)
     block(drop,0,-.05,0,.058,.02,.056,oak)
     const bulb=jewel(drop,0,-.1,0,.047,.061,.047,j%3?'ffbb54':'ff6144')
     // Couleur locale en HDR reprise par le lot existant. Ne pas modifier
     // le matériau partagé des fleurs et des costumes de même teinte.
     bulb.material=bulb.material.clone()
     glows.push({color:bulb.material.color,base:bulb.material.color.clone()})
     jewel(drop,0,-.165,0,.013,.024,.013,honey)
    }else{
     jewel(drop,-.023,-.021,0,.039,.017,.019,'569c39').rotation.z=.59
     jewel(drop,.024,-.016,0,.037,.021,.016,'376933').rotation.z=-.6
     flower(drop,0,-.047,.015,j)
    }
   }
  }
  return sec=>{
   for(let i=0;i<pendants.length;i++){
    const wave=sin(2.84*sec-.71*i)
    pendants[i].rotation.x=(.14+.16*breeze.value)*wave
    pendants[i].rotation.z=.12*cos(1.71*sec-.58*i)
    if(i<glows.length){
     const {color,base}=glows[i]
     color.copy(base).multiplyScalar(1+night.value*(13+2.6*wave))
    }
   }
  }
 }
 for(const wish of wishes||[]){
  const {id,done,site,outcome}=wish
  if(!done||!site||!['simple','season','story'].includes(id))continue
  const t=tiles.find(t=>t.q===site.q&&t.r===site.r)
  if(!t?.sites311)continue
  const spot=location(t,id,groundAt,occupied)
  if(!spot)continue
  const {x,y,z,yaw}=spot
  const g=figure(theatre,x,y,z)
  g.name='Vœu · '+id
  g.rotation.y=yaw
  let animate
  if(id==='simple')planter(g)
  if(id==='season')harvest(g)
  if(id==='story')animate=festival(g,spot,outcome==='lights')
  motion.push(sec=>{
   const k=rise(x,z,1.24)
   g.visible=k>.01
   g.scale.setScalar(k)
   if(g.visible&&animate)animate(sec)
  })
  const story=id==='story',cart=id==='season'
  views.push({id,x,y:y+(story?.48:cart?.16:.215),z,
   yaw:yaw+(story?.1:cart?-.74:-.29),span:story?1.64:.89,pitch:story?.36:cart?.96:.52})
 }
 return views
}
