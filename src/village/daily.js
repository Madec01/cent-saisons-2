import * as T from '../../vendor/three.module.min.js'
const {cos,sin,PI,hypot,min,max,abs,atan2,floor}=Math
const TAU=PI*2
const clothPaint=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:1,flatShading:true,vertexColors:true})
const shutterMat=new T.MeshStandardMaterial({roughness:.89})
const clamp=(n,lo,hi)=>max(lo,min(hi,n))

// Les activités décoratives sont recréées avec la tuile. Les repères sont
// exprimés dans le même espace que les voies et les bâtiments du plateau.
export function villageLife(env){
 const {theatre,homes,monuments,tiles,season,night,breeze,light,figure,part,block,person,job,basket,
   stick,offset,groundAt,batch,stamp,motion,rise,smooth,rnd,wind,widths,stone,bench,shutters}=env
 const towns=tiles.filter(t=>t.sites311)
 if(!towns.length)return
 const activity=(name,x,y,z,yaw,span=1.16,pitch=.45)=>{
  const marker=figure(theatre,x,y,z)
  job(name,marker,span,yaw,pitch)
  return marker
 }
 const home=homes.find(h=>h.house.startsWith('Auberge'))||homes[0]
 if(!home)return
 const ground=(x,z)=>groundAt(x,z)?.H(x,z)??0
 const v=(x,y,z)=>new T.Vector3(x,y,z)
 // Rechercher une aire libre à proximité, sans changer l'implantation du village.
 function spot(t,x,z,r,near,far,start,exclude,clearRoad=true){
  const g=t.sites311
  for(let i=0;i<115;i++){
   let a=start+i*2.399963,d=near+(far-near)*i/115
   let u=x+sin(a)*d,w=z+cos(a)*d,h=t.H(u,w)
   if(groundAt(u,w)!==t||h<.08||h>.22||hypot(u-g.center.x,w-g.center.z)<g.plaza+r-.015)continue
   if(g.lots.some(p=>hypot(p.x-u,p.z-w)<p.rad+r-.012))continue
   if(clearRoad&&g.lanes.some(p=>hypot(p.x-u,p.z-w)<.069+r))continue
   if(g.alleys.some(p=>hypot(p.x-u,p.z-w)<.023+r))continue
   if(exclude.some(p=>hypot(p.x-u,p.z-w)<p.r+r))continue
   if([0,1,2,3,4,5].some(j=>{
    const a=j*PI/3,px=u+r*cos(a),pz=w+r*sin(a)
    return groundAt(px,pz)!==t||abs(t.H(px,pz)-h)>.026
   }))continue
   let selected={x:u,y:h,z:w,a,r,t}
   exclude.push(selected);return selected
  }
 }
 const reserved=monuments.filter(p=>p.id==='Etal').map(p=>({...p,r:.24}))
 // Quatre battants par façade, en un seul lot. Rotation autour des gonds
 // et décalage d'une maison à l'autre au crépuscule et à l'aube.
 const leaves=batch(bench,shutterMat,homes.length*4)
 leaves.name='Volets'
 const facades=homes.map((h,i)=>{
  for(let j=0;j<4;j++)leaves.setColorAt(i*4+j,new T.Color('#'+shutters[h.house]))
  // Les façades sur pilotis sont plus hautes et légèrement en retrait.
  const [height,depth]=({MaisonVent0:[.124,.124],MaisonVent1:[.201,.118],
   MaisonVent2:[.128,.136],AubergeVent:[.148,.132]})[h.house]||[.138,.137]
  return {...h,phase:rnd(floor(h.x*313),floor(h.z*241)),half:widths[h.house]*.29,height,depth}
 })
 const watch=activity('Les volets',home.x,home.y+.101,home.z,home.angle+.35,1.16,.33)
 motion.push(()=>{
  let index=0
  for(const h of facades){
   const closed=smooth((night.value-.04-.54*h.phase)/.37)
   const scale=h.size*rise(h.x,h.z,1.21)
   for(let pane of [-1,1])for(let s of [-1,1]){
    let a=PI*smooth(closed*1.1-.05*(s+1))
    let [x,z]=offset(h.x,h.z,h.angle,scale*(h.half*pane+s*(.021+.0105*cos(a))),scale*(h.depth+.0105*sin(a)))
    stamp(leaves,index++,x,h.y+h.height*scale,z,.021*scale,.054*scale,.006*scale,0,h.angle-s*a)
   }
  }
  leaves.instanceMatrix.needsUpdate=true
  watch.visible=rise(home.x,home.z,1.2)>.98
 })
 // Les pinces sont fixes. Les ourlets sont libres, avec une rafale commune
 // et une onde amortie le long de chaque pièce de linge.
 function laundry(){
  if(season===3)return
  let pair
  for(const t of towns){
   const hs=t.sites311.houses
   for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++){
    const a=hs[i],b=hs[j],d=hypot(a.x-b.x,a.z-b.z)
    if(d<.82||d>1.47)continue
    const yaw=atan2(a.z-b.z,b.x-a.x)
    const length=d-.376,x=(a.x+b.x)*.5,z=(a.z+b.z)*.5
    if(hypot(x-t.center38.x,z-t.center38.z)<.57)continue
    let clear=true
    for(let k=0;k<8;k++){
     let [u,w]=offset(x,z,yaw,length*(k/7-.5),0)
     if(t.sites311.lanes.some(p=>hypot(u-p.x,w-p.z)<.128)||hs.some(h=>h!==a&&h!==b&&hypot(h.x-u,h.z-w)<.237))clear=false
    }
    let score=length+.51*cos(yaw)
    if(clear&&(!pair||pair.score<score))pair={x,z,length,yaw,score}
   }
  }
  if(!pair)return
  const {x,z,length:L,yaw}=pair,y=ground(x,z)
  const rope=figure(theatre,x,y,z);rope.rotation.y=yaw
  const peg=activity('La lessive',x,y+.086,z,yaw+.16,max(1.19,L*1.65),.37)
  const level=u=>.264-.047*(1-4*(u/L)**2)
  for(const sign of [-1,1])block(rope,L*.5*sign,.122,0,.013,.32,.013,'744429')
  for(let i=0;i<12;i++){
   const a=L*(i/12-.5),b=L*((i+1)/12-.5)
   stick(rope,v(a,level(a),0),v(b,level(b),0),.004,'856039')
  }
  const geo=new T.BufferGeometry(),vertices=[],colors=[],faces=[],anchors=[]
  const count=clamp(floor(L/.107),3,7),cols=6,rows=6
  for(let j=0;j<count;j++){
   const w=.76*L/count,h=[.133,.085,.117,.152][j%4],c=L*((j+.5)/count-.5),base=anchors.length
   for(let sign of [-1,1])block(rope,c+w*.42*sign,level(c+w*.42*sign),0,.009,.023,.009,'c79854')
   for(let b=0;b<=rows;b++)for(let a=0;a<=cols;a++){
    let u=c+w*(a/cols-.5),f=b/rows
    anchors.push({u,top:level(u),f,h,j})
    vertices.push(u,level(u)-h*f,0)
    colors.push(...new T.Color(b===rows-1&&j%2===0?'#62a5ad':['#fff5d5','#d96a56','#f5e7cc','#69a4bb','#ffd378'][j%5]).toArray())
    const i=base+b*(cols+1)+a
    if(a<cols&&b<rows)faces.push(i,i+cols+1,i+1,i+1,i+cols+1,i+cols+2)
   }
  }
  const pos=new T.Float32BufferAttribute(vertices,3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',pos);geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(faces);geo.computeVertexNormals()
  const cloth=new T.Mesh(geo,clothPaint);cloth.frustumCulled=false;cloth.userData.fabric311=true;cloth.castShadow=true;rope.add(cloth)
  motion.push(sec=>{
   const k=rise(x,z,1.23)*light()
   rope.scale.setScalar(k);peg.visible=rope.visible=k>.05
   if(!rope.visible)return
   const gust=wind(x,z,sec)
   for(let i=0;i<anchors.length;i++){
    const {u,top,f,h,j}=anchors[i]
    const wave=clamp(.65*gust+.17*breeze.value*sin(3.84*sec+12*u-3*f+j*.8),-.94,.94)*f
    pos.setXYZ(i,u+.009*f*wave,top-h*f*cos(wave),h*f*sin(wave)+.005*f*sin(70*u+j))
   }
   pos.needsUpdate=true;geo.computeVertexNormals()
  })
 }
 laundry()

 function seated(x,y,z,a,coat,cap,cup,seed,show){
  const guest=person('',x,y,z,a,coat,cap)
  const mug=figure(guest.R,.003,-.058,.01)
  if(cup){
   block(mug,0,0,0,.026,.031,.026,'f6dcc0')
   block(mug,0,.016,0,.021,.002,.021,'5e3522')
   block(mug,.017,0,0,.008,.015,.008,'e8bc83')
  }
  motion.push(sec=>{
   const t=sec*(.94+.08*seed)+seed*4.3
   const sip=cup?smooth((sin(t*.72)-.58)/.39):0
   guest.move(x,y,z,a,0,0,show())
   guest.legs[0].rotation.x=-1.05-.07*sin(2*t)
   guest.legs[1].rotation.x=-.96+.06*cos(2*t)
   guest.R.rotation.x=-1.03-1.11*sip-.13*sin(t*2.7)
   guest.R.rotation.z=-.42*sip
   guest.L.rotation.x=-.84-.35*(.5+.5*sin(t*2.23))**3
   guest.torso.rotation.x=.07*sin(t)-.05*sip
   guest.head.rotation.y=.27*sin(.76*t)+.18*cos(.32*t)
   guest.head.rotation.x=.1*cos(t*1.93)-.17*sip
   mug.rotation.x=-guest.R.rotation.x-.28*sip
  })
 }
 const benchSite=towns.find(t=>t.market&&t.seat311)?.seat311||towns.find(t=>t.seat311)?.seat311
 if(benchSite){
  const {x,y,z,a}=benchSite
  const mark=activity('Sur le banc',x,y+.032,z,a+1.31,1.15,.52)
  seated(x,y,z,a,'52787d','d18843',false,2,light)
  motion.push(()=>mark.visible=light()>.1)
 }
 const inn=homes.find(h=>h.house.startsWith('Auberge'))
 if(inn){
  const t=groundAt(inn.x,inn.z)
  const patio=t?.sites311&&spot(t,inn.x,inn.z,.147,.31,.74,inn.angle+.9,reserved)
  if(patio){
   const {x,y,z}=patio,a=inn.angle+.35
   const mark=activity('À la terrasse',x,y+.04,z,a,1.23,.43)
   const g=figure(theatre,x,y,z);g.rotation.y=a
   block(g,0,.092,0,.123,.012,.137,'cc8c53')
   for(let i of [-1,1]){
    for(let j of [-1,1])block(g,i*.046,.044,j*.052,.01,.111,.011,'764225')
    block(g,i*.116,.05,0,.085,.011,.078,'915530')
    block(g,i*.149,.104,0,.012,.04,.076,'aa683a')
    for(let j of [-1,1])for(let f of [-1,1])block(g,i*.116+f*.029,f===i?.052:.021,j*.026,.008,f===i?.129:.069,.009,'704729')
    const [u,w]=offset(x,z,a,.113*i,0)
    seated(u,y,w,a-i*PI/2,i===1?'bc6136':'384f83',i===1?'476346':'d5a856',true,i+2,light)
   }
   part(g,0,.107,-.045,.014,.025,.014,'269594')
   for(let j=-1;j<2;j++)part(g,j*.011,.139,-.043,.009,.009,.01,j?'ffb028':'e84526',stone)
   motion.push(()=>{g.scale.setScalar(rise(x,z,1.32));mark.visible=light()>.1})
  }
 }
 // Deux enfants s'échangent un ballon. Chaque frappe correspond à une
 // arrivée au pied. Les temps d'attente et la hauteur des passes varient.
 const square=towns.find(t=>t.market)||towns[0]
 if(season!==3){
  const {x:ox,z:oz}=square.center38
  let field
  const g=square.sites311
  for(let i=0;i<30&&!field;i++){
   const a=.1+i*2.4,r=g.plaza+.063
   const [x,z]=offset(ox,oz,a,0,r)
   let clear=true
   for(let j=-3;j<=3;j++){
    const [u,w]=offset(x,z,a,j*.057,0)
    if(groundAt(u,w)!==square||square.H(u,w)<.084||g.lots.some(p=>hypot(u-p.x,w-p.z)<p.rad+.038)||reserved.some(p=>hypot(u-p.x,w-p.z)<p.r+.036))clear=false
   }
   if(clear)field={x,z,a}
  }
  if(field){
   const {x,z,a}=field
   const mark=activity('Jeu de ballon',x,square.H(x,z),z,a+.22,1.2,.56)
   const ball=figure()
   part(ball,0,0,0,.025,.025,.025,'de5024',stone)
   part(ball,0,0,0,.026,.008,.026,'ffd468')
   const kids=[person('',x,0,z,a,'457294','ad5628'),person('',x,0,z,a,'da802b','649579')]
   motion.push(sec=>{
    const time=sec*.531,leg=floor(time),u=time-leg,sign=leg%2===0?1:-1
    const f=clamp((u-.17)/.693,0,1),k=light()
    const spin=.026*sin(leg*11.87),h=.089+.089*rnd(leg,21)
    const [px,pz]=offset(x,z,a,sign*(f*2-1)*.144,spin*sin(PI*f))
    const hop=4*f*(1-f)*h
    ball.position.set(px,ground(px,pz)+.036+hop,pz)
    ball.rotation.z=-sign*f*PI*3
    ball.scale.setScalar(k*rise(x,z,1.24));mark.visible=k>.1
    kids.forEach((kid,i)=>{
     const side=2*i-1,shoot=side===-sign
     const kick=shoot?smooth((u-.044)/.139)*(1-smooth((u-.183)/.26)):0
     const advance=.023*sin(PI*u)**2
     const [xx,zz]=offset(x,z,a,side*(.183+.017*sin(PI*u)**2),advance)
     kid.move(xx,ground(xx,zz)+.008,zz,a-side*PI/2,sec*8,.42*sin(PI*u),.69*k)
     kid.legs[0].rotation.x-=1.29*kick
     kid.torso.rotation.x=.11-.24*kick
     kid.L.rotation.z=-.35-.41*kick;kid.R.rotation.z=.35+.39*kick;kid.head.rotation.x=.21-hop*1.7
    })
   })
  }
 }
 // Petites poules de cour : les courtes marches alternent avec des coups de bec.
 const quiet=towns.find(t=>!t.market)||square
 let yard
 for(const h of quiet.sites311.houses){
  yard=spot(quiet,h.x,h.z,.189,.39,.68,h.angle+PI,reserved)
  if(yard)break
 }
 if(yard){
  const {x,y,z}=yard
  const mark=activity('Dans la basse-cour',x,y,z,3.35,1.04,.64)
  for(let j=0;j<3;j++){
   const body=figure(),head=figure(body,0,.038,.026)
   const fur=['fff0cf','bc632a','e4c283'][j]
   part(body,0,.029,0,.023,.023,.032,fur,stone)
   part(body,0,.044,-.029,.015,.021,.011,j===1?'52352a':fur,stone).rotation.x=-.52
   part(head,0,.013,.003,.014,.017,.014,fur)
   part(head,0,.029,.003,.006,.007,.012,'cd3727')
   part(head,0,.011,.019,.007,.006,.009,'ffb51c',stone)
   for(let i of [-1,1])part(head,.012*i,.018,.009,.003,.003,.003,'35251c')
   const legs=[-1,1].map(s=>block(body,s*.009,.011,0,.004,.022,.005,'d79528'))
   function goal(n){
    const phi=TAU*(j+.22+.51*rnd(n,j+44))/3,r=.055+.116*rnd(j,n+31)
    return [x+cos(phi)*r,z+sin(phi)*r]
   }
   motion.push(sec=>{
    const time=sec/(2.27+.42*j)+.32*j,n=floor(time),u=time-n,f=smooth(u/.48)
    const [a,b]=goal(n),[c,d]=goal(n+1),[e,h]=goal(n-1)
    const xx=a+(c-a)*f,zz=b+(d-b)*f,turn=atan2(a-e,b-h),delta=atan2(c-a,d-b)-turn
    const k=light(),peck=smooth((u-.47)/.08)*(1-smooth((u-.92)/.07))*(.5-.5*cos(31*u))
    body.rotation.y=turn+atan2(sin(delta),cos(delta))*smooth(u/.134)
    body.position.set(xx,ground(xx,zz)+.003+.003*sin(24*u)*sin(PI*f),zz)
    body.scale.setScalar(k*rise(xx,zz,1.08)*(.76+j*.06));head.rotation.x=1.27*peck
    head.position.y=.038-.024*peck;mark.visible=k>.1
    legs.forEach((leg,i)=>leg.rotation.x=(i?1:-1)*.71*sin(u*31)*sin(f*PI))
   })
  }
 }

 // Marchand de primeurs. Transfert de la cagette depuis la route jusqu'à
 // le côté du comptoir, puis retour à vide pendant que le stock diminue.
 const stand=monuments.find(v=>v.id==='Etal'&&v.a<0)
 if(stand){
  const [x,z]=offset(stand.x,stand.z,stand.a,.222,.068)
  const [bx,bz]=offset(stand.x,stand.z,stand.a,.165,.025)
  const road=env.paths.filter(path=>path.length>=16&&hypot(path[0].x-square.center38.x,path[0].z-square.center38.z)<.045)
  const dest=p=>hypot(p.x-x,p.z-z)
  const path=road.sort((a,b)=>dest(a[7])-dest(b[7]))[0]
  if(path){
   let i=6
   for(let j=7;j<path.length-1;j++)if(dest(path[j])<dest(path[i]))i=j
   const pts=[...path.slice(i).reverse(),{x,z}]
   const cumulative=[0]
   for(let n=1;n<pts.length;n++)cumulative.push(cumulative[n-1]+hypot(pts[n].x-pts[n-1].x,pts[n].z-pts[n-1].z))
   const length=cumulative.at(-1),travel=max(3.2,length/.245)
   const courier=person('Livraison au marché',x,ground(x,z),z,stand.a,'994830','d9b560',1.04,.82,.59)
   const box=figure()
   block(box,0,.01,0,.102,.017,.07,'744329')
   for(let s of [-1,1]){
    block(box,0,.029,s*.034,.105,.029,.007,'c68a46')
    block(box,s*.05,.029,0,.007,.029,.068,'99643b')
   }
   const goods=Array.from({length:8},(_,n)=>part(box,(n%4-1.5)*.021,.044,.014*(n<4?1:-1),.012,.013,.012,n%2?'eb4822':'fbab26',stone))
   motion.push(sec=>{
    const time=(sec+travel-.96)%(2*travel+4.4),back=time>=travel+2
    const f=clamp(back?1-(time-travel-2)/travel:time/travel,0,1),d=length*f
    let j=1;while(j<pts.length-1&&cumulative[j]<d)j++
    const a=pts[j-1],b=pts[j],u=(d-cumulative[j-1])/max(.0001,cumulative[j]-cumulative[j-1])
    const xx=a.x+(b.x-a.x)*u,zz=a.z+(b.z-a.z)*u
    const end=smooth((time-travel-.38)/.8),homeTurn=smooth((time-2*travel-2.37)/1.53)
    const along=atan2(b.x-a.x,b.z-a.z),turn=atan2(bx-x,bz-z)-along
    const facing=atan2(sin(turn),cos(turn))*smooth((time-travel+.36)/.47)*(1-smooth((time-travel-1.22)/.78))
    const yaw=along+facing+PI*(smooth((time-travel-1.22)/.78)+homeTurn)
    const power=light(),k=power*smooth(f*12),y=ground(xx,zz)+.018
    courier.move(xx,y,zz,yaw,31*d,f>0&&f<1?1:0,k)
    courier.torso.rotation.x=.64*sin(end*PI)
    if(!back)courier.R.rotation.x=courier.L.rotation.x=-1.24*(1-smooth((time-travel-1.14)/.46))
    const [u0,v0]=offset(xx,zz,yaw,0,.061)
    box.position.set(u0+(bx-u0)*end,y+.088+(ground(bx,bz)+.018-y-.088)*end,v0+(bz-v0)*end)
    box.rotation.y=stand.a
    box.scale.setScalar(end===1?power*(1-smooth((time-2*travel-1.76)/.67)):k)
    const stock=1-smooth((time-travel-2)/travel)
    goods.forEach((g,n)=>g.scale.setScalar(.012*smooth(8*stock-n)))
   })
  }
 }
}

