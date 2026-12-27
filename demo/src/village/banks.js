const {cos,sin,hypot,PI,abs}=Math

// Remonter de l'eau vers la terre le long d'un rayon. Chercher la berge
// réelle, qui peut changer après une pose, et non le bord de l'hexagone.
export function bankWalk(water,land,groundAt){
 const bearing=Math.atan2(land.x-water.x,land.z-water.z)
 for(const shift of [0,.16,-.16,.31,-.31]){
  const a=bearing+shift,dx=sin(a),dz=cos(a)
  let edge,points=[]
  for(let i=0;i<55;i++){
   const d=.12+i*.046,x=water.x+d*dx,z=water.z+d*dz
   const tile=groundAt(x,z)
   if(!tile||tile!==land&&tile!==water)break
   const y=tile.H(x,z)
   if(y<.003){
    points=[]
    if(tile===water)edge={x,z,y}
    continue
   }
   if(!edge||y>.38||tile.trunks.some(([u,v])=>hypot(u-x,v-z)<.14))break
   if(!points.length&&y<.038)continue
   if(!points.length&&hypot(x-edge.x,z-edge.z)>.19)break
   if(points.length&&abs(points.at(-1).y-y)>.061)break
   points.push({x,y,z})
   if(points.length>=19)return {points,edge,yaw:a+PI}
  }
 }
}

export function riverside({tiles,season,groundAt,figure,person,part,block,basket,path,job,stone,motion,
 light,rise,smooth,weather,hour,night,working,heronAwake}){
 if(season===3)return
 let drinking,bird,angler
 for(const t of tiles){
  if(t.f!==4||t.bridge||t.legend)continue
  for(const n of t.near37){
   if(n.legend||n.ruin)continue
   const kind=n.f===7||n.f===1?'bird':n.f===2?'angler':n.f===3?'drinking':null
   if(!kind||kind==='drinking'&&t.inlet||({drinking,bird,angler})[kind])continue
   const shore=bankWalk(t,n,groundAt)
   if(!shore)continue
   if(kind==='bird')bird=shore
   if(kind==='drinking')drinking=shore
   if(kind==='angler'){
    const p=shore.points[3],a=shore.yaw
    const x=p.x+.835*sin(a),z=p.z+.835*cos(a)
    if(groundAt(x,z)===t&&t.H(x,z)<.003)angler=shore
   }
  }
  if(drinking&&bird&&angler)break
 }
 if(drinking){
  const trail=path(drinking.points),neckColor='be7848'
  const doe=figure(),neck=figure(doe,0,.112,.066),legs=[]
  job('La biche vient boire',doe,1.35,drinking.yaw+1.23,.42)
  part(doe,0,.105,0,.051,.056,.103,'a66138')
  part(doe,0,.117,-.092,.028,.032,.025,'f4dfb9')
  part(neck,0,.037,.021,.029,.065,.029,neckColor).rotation.x=.45
  part(neck,0,.075,.061,.031,.035,.038,neckColor)
  part(neck,0,.068,.096,.019,.016,.02,'352724')
  for(const s of [-1,1]){
   part(neck,.024*s,.107,.041,.013,.028,.012,'824524',stone).rotation.z=-.66*s
   part(neck,s*.025,.083,.073,.005,.006,.005,'211818')
   for(const a of [-1,1]){
    const leg=figure(doe,s*.023,.094,a*.057)
    part(leg,0,-.045,0,.009,.05,.009,'674330')
    legs.push(leg)
   }
  }
  motion.push(sec=>{
   const t=(sec+1.5)%25
   const weight=smooth((hour()-5)/2)*(1-smooth((hour()-18)/2))*light()
   const gain=weight*smooth(t/.94)*(1-smooth((t-11)/1.44))
   doe.visible=gain>.01
   if(!doe.visible)return
   const u=smooth(t/3.66)-smooth((t-8.67)/3.66),p=trail.at((1-u)*trail.len)
   doe.position.set(p.x,p.y,p.z)
   doe.scale.setScalar(gain*rise(p.x,p.z,1.32))
   doe.rotation.y=drinking.yaw+PI*smooth((t-7.9)/.95)
   const drink=smooth((t-3.57)/.79)*(1-smooth((t-7.12)/.77))
   neck.rotation.x=drink*(1.94+.08*sin(sec*5))
   neck.rotation.y=(1-drink)*.23*sin(sec*2)
   doe.rotation.x=drink*.29
   legs.forEach((g,i)=>g.rotation.x=.44*sin(u*33+(i%3?0:PI))*sin(u*PI)-drink*.22)
  })
 }
 if(bird){
  const {edge:{x,z},yaw}=bird
  const root=figure(undefined,x,0,z),neck=figure(root,0,.139,.034)
  root.rotation.y=yaw
  job('Le héron des rives',root,1.11,yaw+1.36,.41)
  for(const s of [-1,1]){
   block(root,s*.019,.054,0,.006,.152,.006,'b37e41')
   part(root,s*.026,.126,-.022,.023,.041,.085,'677b92',stone)
  }
  part(root,0,.126,.006,.039,.045,.086,'cbd7d3')
  part(neck,0,.046,.017,.017,.063,.017,'edece2').rotation.x=.33
  part(neck,0,.102,.049,.023,.022,.037,'f5f4e3')
  part(neck,0,.116,.026,.02,.009,.047,'233951')
  part(neck,0,.101,.112,.009,.009,.059,'f6a32f',stone)
  motion.push(sec=>{
   const t=(sec+4)%8.7
   root.scale.setScalar(rise(x,z,1.21)*(1-smooth(weather.rain*1.35))*(1-smooth(night.value*1.41)))
   root.visible=root.scale.x>.03&&heronAwake()
   const dart=smooth((t-6.02)/.33)*(1-smooth((t-6.54)/.7))
   neck.rotation.x=.08*sin(sec*1.8)+1.88*dart
   neck.rotation.y=(1-dart)*.54*sin(sec*.93)
  })
 }
 if(angler){
  // Lancer en éventail sur la rive douce, puis remonter les deux mains.
  const {x,y,z}=angler.points[3],a=angler.yaw
  const p=person('La pêche à l’épervier',x,y,z,a,'425d71','db8433',2.23,a+1.16,.51)
  basket(p.root,-.089,.018,0,.74)
  const net=figure(p.root)
  for(let i=0;i<12;i++){
   const theta=i*PI/6
   const r=figure(net);r.rotation.y=theta
   block(r,0,0,.12,.004,.004,.24,'e1d7b6')
   for(const d of [.086,.162])block(r,0,0,d,d*.54,.003,.003,'b9bca6')
   block(r,0,0,.232,.124,.006,.006,'ba9d65')
   part(r,0,0,.234,.012,.008,.012,i%2?'e46235':'efdb92',stone)
  }
  motion.push(()=>{
   const time=working()%13
   const cast=smooth((time-1.6)/1.25),pull=smooth((time-6.4)/4.4)
   const reach=cast-pull,spread=smooth((time-1.68)/.97)*(1-smooth((time-5.67)/2.69))
   p.move(x,y,z,a,0,0,light())
   p.R.rotation.x=p.L.rotation.x=-1.24-.87*sin(cast*PI)+.37*sin(working()*5)*sin(pull*PI)
   p.torso.rotation.x=.06+.35*reach
   p.torso.rotation.y=.62*sin(cast*PI)
   net.position.set(0,.089-(y+.078)*reach+.223*sin(cast*PI),.085+.75*reach)
   net.scale.set(.095+.94*spread,.8,.24+.78*spread)
   net.rotation.y=cast*1.55
  })
 }
}
