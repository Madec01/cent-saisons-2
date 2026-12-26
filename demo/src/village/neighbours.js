const {min,sin,cos,PI,hypot}=Math

// Les demi-chemins, venelles et ponts ont déjà été raccordés par buildLife.
// Ne jamais tirer un segment direct entre deux bourgs séparés par la mer.
export function tradePath(towns){
 const starts=new Map()
 for(const town of towns){
  for(const path of town.lanes38?.values()||[]){
   const gate=path.find(p=>hypot(p.x-town.center38.x,p.z-town.center38.z)>town.sites311.plaza+.063)
   if(gate)starts.set(gate,town)
  }
 }
 if(new Set(starts.values()).size<2)return
 const queue=[...starts.keys()],owner=new Map(starts),prev=new Map()
 const chain=p=>{const out=[];while(p){out.push(p);p=prev.get(p)}return out}
 for(const p of queue)for(const q of p.links){
  if(q.porch)continue
  if(!owner.has(q)){
   owner.set(q,owner.get(p));prev.set(q,p);queue.push(q)
  }else if(owner.get(q)!==owner.get(p)){
   const points=[...chain(p).reverse(),...chain(q)]
   return {from:owner.get(p),to:owner.get(q),points}
  }
 }
}

// Les vœux et l'île restaurée profitent à tous. Les cultures, la pêche
// et les routes font une différence locale, même sur une petite île.
export function prosperity(t,progress,wishes){
 const food=t.near37.some(n=>[5,10,11].includes(n.f))
 const trade=t.port||t.market||t.trails?.size||t.near37.some(n=>n.f===2)
 const wealth=Number(food)+Number(!!trade)+wishes+Number(progress>=.35)+Number(progress>=.75)
 return min(3,Math.floor((wealth+1)/2))
}

export function neighbours(env){
 const {tiles,progress,wishes,figure,person,offset,part,block,job,basket,path,motion,light,weather,night,
  rise,smooth,hour,dusk,fires,groundAt,stone,glow,widths,season,lib,batch,stamp,painted,detail,working}=env
 const towns=tiles.filter(t=>t.sites311)
 if(!towns.length)return
 // Une jardinière, puis une marquise de toile à festons, enfin un épi de
 // faîtage. Les motifs et les couleurs changent selon le pays.
 const ornaments=[[],[],[]]
 for(const t of towns){
  const level=prosperity(t,progress,wishes)
  for(const [i,h] of t.sites311.houses.entries()){
   if(!level||i>=4)break
   const high=h.house==='MaisonVent1'
   const depth=t.wind?.146:t.opal?.162:.159
   const y=high?.168:.087
   const k=h.size
   const a=h.angle
   const facade=(u,v)=>offset(h.x,h.z,a,u*k,v*k)
   if(i<level+1){
    const [x,z]=facade(-widths[h.house]*.26,depth)
    ornaments[0].push({x,y:h.y+k*y,z,a,k})
   }
   if(level>=2&&i===0){
    const [x,z]=facade(0,depth+.025)
    ornaments[1].push({x,z,y:h.y+(high?.24:.167)*k,a,k})
   }
   if(level===3&&i===1){
    const geo=lib[h.house]
    if(!geo.boundingBox)geo.computeBoundingBox()
    ornaments[2].push({x:h.x,z:h.z,y:h.y+(geo.boundingBox.max.y-.048)*k,a,k})
   }
  }
 }
 const region=tiles[0].wind?2:tiles[0].opal?1:0
 for(const [i,items] of ornaments.entries()){
  if(!items.length)continue
  const mesh=batch(lib['Bourg'+region+'-'+i+(i===0&&season===3?'-hiver':'')],painted,items.length)
  mesh.name=['Jardinières','Marquises','Girouettes'][i]
  const first=items[0]
  if(i===1)job('Les maisons fleuries',figure(undefined,first.x,first.y,first.z),1.36,first.a+.29,.37)
  let settled=false
  motion.push(()=>{
   mesh.visible=detail()>(i===0?36:20)
   if(settled)return
   settled=true
   for(const [j,{x,y,z,a,k}] of items.entries()){
    const s=rise(x,z,1.29)
    if(s<1)settled=false
    stamp(mesh,j,x,y,z,k*s,k*s,k*s,0,a)
   }
   mesh.instanceMatrix.needsUpdate=true
  })
 }

 const route=tradePath(towns)
 if(route){
  const road=path(route.points)
  const carrier=person('Échanges entre hameaux',0,0,0,0,'306665','d59544',1.68,.7,.54)
  const load=basket(carrier.torso,0,.001,.063,.87)
  const goods=[route.from,route.to].map(t=>t.port?'86c9ce':t.near37.some(n=>n.f===10)?'e84d36':t.wind?'eae9c4':'f7b73e')
  const parcels=goods.map((color,i)=>{
   const bundle=figure(load)
   for(let j=0;j<5;j++)part(bundle,.029*cos(j*2.39),.072+.007*(j%2),.023*sin(j*2.39),.015,.021,.014,color,stone)
   block(bundle,0,.082,0,.066,.013,.008,i?'b04c33':'658148')
   return bundle
  })
  const travel=road.len/.32,leg=travel+3
  motion.push(()=>{
   const time=working()%(2*leg),back=time>=leg,age=time%leg
   const dist=min(road.len,age*.32),d=back?road.len-dist:dist
   const p=road.at(d),turn=smooth((age-travel-1.08)/1.44)
   const exchange=smooth((age-travel)/.79)*(1-smooth((age-travel-1.43)/.78))
   const yaw=p.yaw+PI*(Number(back)+turn)
   carrier.move(p.x,p.y,p.z,yaw,dist*33,1-smooth((age-travel+.18)/.28),light())
   carrier.torso.rotation.x=.1+.46*exchange
   carrier.R.rotation.x=carrier.L.rotation.x=-1.24+.42*exchange
   load.position.y=.001-.034*exchange
   const other=age>travel+1.09
   for(const [i,parcel] of parcels.entries())parcel.scale.setScalar(i===Number(back!==other)?1-exchange:0)
  })
 }

 // Le feu préexiste à la veillée. Laisser dégagée l'ouverture vers la mer.
 function* gatherings(){
  for(const fire of fires)yield fire.glow.position
  // Au village, choisir un bout de place libre pour poser le photophore.
  for(const t of towns){
   const {center,plaza,lots}=t.sites311
   for(let j=0;j<24;j++){
    const a=2.4*j,d=plaza+.19+.07*(j%3)
    const x=center.x+d*sin(a),z=center.z+d*cos(a)
    if(groundAt(x,z)!==t||lots.some(p=>hypot(p.x-x,p.z-z)<p.rad+.108)||
     t.trunks.some(([u,v])=>hypot(x-u,z-v)<.14))continue
    const y=t.H(x,z)
    if(y>.07&&y<.24)yield {x,z,y:y+.13,lantern:true}
   }
  }
 }
 for(const spot of gatherings()){
  const {x,z,lantern}=spot,t=groundAt(x,z)
  const seats=[]
  for(let j=0;j<16&&seats.length<4;j++){
   const a=PI+(j%2?1:-1)*Math.ceil(j/2)*.39
   const px=x+.264*sin(a),pz=z+.264*cos(a),y=t.H(px,pz)
   if(groundAt(px,pz)!==t||y<.075||Math.abs(y-spot.y+.13)>.048||
    lantern&&(t.sites311.lots.some(p=>hypot(p.x-px,p.z-pz)<p.rad+.046)||
      hypot(t.center38.x-px,t.center38.z-pz)<t.sites311.plaza)||
    t.trunks.some(([u,v])=>hypot(px-u,pz-v)<.12)||seats.some(s=>hypot(px-s.px,pz-s.pz)<.155))continue
   seats.push({px,pz,y,a})
  }
  if(seats.length<3)continue
  const mark=figure(undefined,x,spot.y-.04,z)
  let halo
  if(lantern){
   block(mark,0,-.077,0,.126,.024,.126,'805433')
   part(mark,0,-.013,0,.041,.065,.041,'ffbb43',stone)
   block(mark,0,.047,0,.088,.011,.088,'573323')
   halo=glow(x,spot.y-.01,z,.56)
  }
  job('La veillée des histoires',mark,1.55,.09,.46)
  const guests=seats.map(({px,pz,y,a},i)=>{
   const g=person('',px,y,pz,a+PI,['ac4b2f','347988','b08334','636394'][i],i%2?'f6bf66':'6c4830')
   if(!i){
    const book=figure(g.torso,0,.033,.062)
    for(const s of [-1,1])block(book,.018*s,0,0,.038,.009,.046,'ffedc8').rotation.z=s*.32
   }
   const shine=glow(px,y+.11,pz,.19)
   return {...g,shine}
  })
  motion.push(sec=>{
   const hours=(hour()-dusk+24)%24
   const power=smooth(night.value*3)*(1-smooth((hours-3.44)/1.36))*(1-smooth(weather.rain*1.83))*rise(x,z,1.3)
   mark.visible=power>.14
   if(halo){
    halo.visible=power>.01
    halo.scale.setScalar(.54*power*(1+.06*sin(sec*8)))
    mark.scale.setScalar(power)
   }
   for(const [i,g] of guests.entries()){
    const {px,pz,y,a}=seats[i],u=sec*1.85+1.9*i
    const k=power*smooth((hours-i*.13)/.46),nod=.5+.5*sin(u*.77)
    g.shine.visible=k>.01
    if(!g.shine.visible){g.root.visible=g.shadow.visible=false;continue}
    g.move(px,y,pz,a+PI,0,0,k)
    g.shine.scale.setScalar(.155*k)
    g.torso.rotation.x=.1+.11*nod
    g.head.rotation.x=i?.15*nod:.24+.21*sin(u*.91)
    g.head.rotation.y=i?.24*sin(u*.47):.54*sin(u*.61)
    g.L.rotation.x=i?-.56-.48*nod:-1.35
    g.R.rotation.x=i?-.63-.36*nod:-1.36-.93*nod**5
   }
  })
  break
 }
}

export function registerHomes(model){
 for(const [region,[cloth,flower,timber]] of [
  ['a94435','fc9768','774430'],['367c91','eee5ab','455868'],['ba4237','f99eb2','653526']
 ].entries()){
  const id='Bourg'+region+'-'
  for(const frost of [false,true])model(id+'0'+(frost?'-hiver':''),b=>{
   b(timber,0,0,0,.111,.022,.042)
   b('cc8951',0,.008,0,.116,.009,.049)
   for(let i=-2;i<=2;i++){
    b(frost?'5c795f':'5c9138',i*.021,.021,.006,.02,.027,.02,i*.39)
    b(frost?'fffaf0':i%2?'ffda70':flower,i*.021,.034+.005*cos(i),.011,.019,.016,.018,.4*i)
   }
  })
  model(id+'1',b=>{
   for(let j=-3;j<=3;j++){
    const c=j%2?cloth:'ffe8b0'
    b(c,.027*j,0,0,.027,.012,.109)
    b(c,.027*j,-.015,.048,.027,.028+.008*cos(j*2),.009)
   }
   for(const sign of [-1,1])b(timber,sign*.084,-.02,0,.009,.047,.009)
  })
  model(id+'2',b=>{
   b(timber,0,.045,0,.012,.145,.012)
   b('d79a4a',0,.118,0,.019,.019,.02,.7)
   b('e9b957',0,.088,0,.136,.009,.009)
   b(cloth,-.049,.088,0,.04,.05,.009,.22)
   b('ffe5a0',.055,.088,0,.031,.031,.009,.78)
  })
 }
}
