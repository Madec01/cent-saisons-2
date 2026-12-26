// Les pièces mobiles sont intégrées aux lots d'acteurs et au temps du jeu.
// Aucun minuteur, texture ou matériau propre à une île.
const {sin,cos,min,max,hypot,PI}=Math

export function windLife({tiles,homes,lib,batch,stamp,motion,rise,gust,feature,figure,part,bench,stone,
 painted,night,weather,mist,plume,closeup}){
 const peaks=tiles.filter(t=>t.f===0)
 for(const a of peaks)for(const b of a.near37)if(b.f===0&&b.x>a.x){
  // La flèche du tablier et les gardes-corps partagent les mêmes deux ancrages.
  const p=a.geo.root,q=b.geo.root,dx=q.x-p.x,dz=q.z-p.z,L=hypot(dx,dz)
  const angle=Math.atan2(dx,dz),s=sin(angle),c=cos(angle)
  const x=p.x+.27*s,z=p.z+.27*c,u=q.x-.27*s,v=q.z-.27*c,y=a.H(x,z),h=b.H(u,v)
  const root=figure(),count=32,len=L-.54
  root.position.set(x,y,z);root.rotation.y=angle
  for(let i=0;i<count;i++){
   const k=(i+.5)/count,dip=sin(k*PI),Y=(h-y)*k-.28*dip
   const plank=part(root,0,Y,k*len,.206,.018,len/count*.96,i%3?'a06034':'7c4529',bench)
   plank.rotation.x=-Math.atan((h-y-.28*PI*cos(k*PI))/len)
   for(const side of [-1,1]){
    if(i%4===0||i===count-1)part(root,.097*side,Y+.054,k*len,.014,.194,.014,'6b422d',bench)
    const line=part(root,.097*side,Y+.133-.032*dip,k*len,.013,.012,len/count*1.14,'d9b678',bench)
    line.rotation.x=-Math.atan((h-y-.312*PI*cos(k*PI))/len)
   }
  }
  closeup('Le pont suspendu',(x+u)/2,(y+h)/2-.22,(z+v)/2,4.85,angle+1.39)
  motion.push(()=>{root.scale.setScalar(min(rise(x,z,.85),rise(u,v,.85)))})
 }
 if(peaks.length){
  const n=peaks.length*6,cloud=batch(plume,mist,n)
  motion.push(sec=>{
   for(let i=0;i<n;i++){
    const t=peaks[Math.floor(i/6)],a=sec*.071+1.85*i+t.z
    const x=t.x+1.34*sin(a)+.21*cos(i),z=t.z+.89*cos(.71*a+i)
    const alpha=(.042+.067*weather.haze+.028*weather.cloud)*rise(t.x,t.z,.97)*(1-.66*night.value)
    stamp(cloud,i,x,.81+.21*sin(a+i),z,1.31+.46*cos(i),alpha*(.8+.2*sin(a*2)),1)
   }
   cloud.instanceMatrix.needsUpdate=true
  })
 }
 if(homes.length){
  const lanterns=batch(lib.LanterneVent,painted,homes.length)
  motion.push(sec=>{
   for(let i=0;i<homes.length;i++){
    const {x,y,z,house,size,angle:a}=homes[i],b=gust(x,z,sec)
    const h=house==='MaisonVent1'?.262:house==='MaisonVent2'?.189:house==='AubergeVent'?.207:.186
    const k=rise(x,z,1.16)*size*.8
    stamp(lanterns,i,x+size*(.115*cos(a)+.139*sin(a)),y+size*h,z+size*(.139*cos(a)-.115*sin(a)),k,k,k,.16*b,a,.27*b)
   }
   lanterns.instanceMatrix.needsUpdate=true
  })
 }
 for(const t of tiles.filter(t=>t.f===2&&!t.ruin).slice(0,5)){
  const {x,z}=t,kite=figure(),silk=figure(kite)
  part(silk,0,0,0,.136,.178,.017,'bf382b',stone)
  part(silk,0,0,.013,.079,.13,.017,'f6c163',stone)
  part(silk,0,0,.028,.009,.348,.007,'795337',bench)
  const thread=part(kite,0,0,0,.004,1,.004,'c5b99d',bench)
  const ribbons=Array.from({length:7},(_,i)=>part(kite,0,0,0,.023,.052,.009,i%2?'f6b646':'c23426',bench))
  kite.position.set(x,t.H(x,z),z)
  feature('Cerf-volant',kite,3.8,.72)
  motion.push(sec=>{
   const a=sec*.85+x,b=gust(x,z,sec)
   const u=.72+.13*b+.114*sin(a),v=1.38+.104*cos(a)+.11*b,w=.26*sin(.68*a)
   kite.scale.setScalar(rise(x,z,1.17)*(1-weather.storm))
   kite.visible=weather.storm<.99
   silk.position.set(u,v,w);silk.rotation.set(-.71,.56,.27*sin(a))
   thread.position.set(.5*u,.5*v,.5*w)
   thread.rotation.order='YXZ';thread.rotation.y=Math.atan2(u,w);thread.rotation.x=Math.atan2(hypot(u,w),v)
   thread.scale.y=hypot(u,v,w)
   ribbons.forEach((m,i)=>{
    const wave=a*4-.44*i
    m.position.set(u+.025*i+.022*sin(wave),v-.114-i*.037,w+.113+i*.02+.013*cos(wave))
    m.rotation.z=.55-.24*cos(wave)
   })
  })
 }
 // Poser les grues sur une berge réelle à une faible distance du plan d'eau.
 let cranes=0
 for(const t of tiles){
  if(cranes>=4||t.f!==4&&t.f!==7||t.inlet)continue
  for(let i=0;i<94;i++){
   const a=i*2.4,r=.43+i*.012,x=t.x+r*cos(a),z=t.z+r*sin(a),y=t.H(x,z)
   if(y<.016||y>.073||t.water(x,z)>.123||t.berths)continue
   const crane=figure(),body=figure(crane),wings=[]
   for(const side of [-1,1]){
    part(crane,side*.025,.077,0,.009,.171,.009,'343633',bench)
    const wing=figure(body,side*.044,0,0)
    part(wing,side*.111,0,0,.144,.012,.075,'f4f4ea')
    part(wing,side*.225,0,-.015,.071,.011,.061,'2d3940')
    wings.push(wing)
   }
   part(body,0,0,0,.071,.055,.119,'f4f3e3')
   part(body,0,.066,.08,.019,.09,.019,'f5f4e3')
   part(body,0,.144,.095,.03,.03,.037,'f5f3e4')
   part(body,0,.167,.089,.023,.013,.025,'bd2e27')
   part(body,0,.14,.15,.014,.011,.043,'714832')
   const phase=cranes++*5.9
   feature('Les grues blanches',crane,2.52,a+.63)
   motion.push(sec=>{
    const f=((sec+phase)%27)/27,flight=min(1,max(0,sin((f-.52)*PI/.48))),q=(f-.52)*PI*2/.48
    const hide=min(1,max(0,(weather.storm-.14-.013*phase)*1.8))
    const lift=flight*flight*(1-hide)
    crane.visible=hide<1
    crane.scale.setScalar(rise(x,z,.86)*min(1,4*(1-hide)))
    crane.position.set(x+.89*sin(q)*lift,y+1.13*lift,z+.75*cos(q)*lift)
    crane.rotation.y=lift>.03?PI/2+q:a+PI
    body.position.y=.158+.006*sin(sec*2+x)
    body.rotation.x=.14*(1-lift)*sin(sec*.94+z)
    for(const [j,m] of wings.entries()){
     const k=min(1,flight*6)
     m.scale.x=.23+.77*k
     m.rotation.z=(j?1:-1)*(.68*sin(sec*10)*k-.41*(1-k))
    }
   })
   break
  }
 }
}
