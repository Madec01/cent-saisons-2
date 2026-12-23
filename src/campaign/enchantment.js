import * as T from '../../vendor/three.module.min.js'

const {sin,cos,hypot,min,max,PI}=Math
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
const seed=t=>t.q*5.13+t.r*7.31
const stone=new T.IcosahedronGeometry(1,0),facet=new T.OctahedronGeometry(1),veil=new T.PlaneGeometry()
const earth=new T.MeshStandardMaterial({roughness:.92}),gem=new T.MeshBasicMaterial()
const aura=new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false})
// Les halos restent face à la caméra, y compris pendant le survol de l'île.
aura.onBeforeCompile=shader=>{
 shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
  vec4 mvPosition=modelViewMatrix*instanceMatrix[3];
  mvPosition.xy+=position.xy*instanceMatrix[0][0];
  gl_Position=projectionMatrix*mvPosition;`)
}

// Trois lots pour toute l’île. Chaque pièce garde sa couleur
// et son indice entre deux images. Aucun maillage individuel dans la scène.
function batch(geometry,material){
 const colors=[],matrix=new T.Matrix4(),rotation=new T.Euler(),scale=new T.Vector3()
 let mesh
 function piece(color){
  const i=colors.push(color)-1
  return (x,y,z,w,h=w,d=w,yaw=0,tilt=0)=>{
   matrix.makeRotationFromEuler(rotation.set(0,yaw,tilt,'YXZ')).scale(scale.set(w,h,d)).setPosition(x,y,z)
   mesh.setMatrixAt(i,matrix)
  }
 }
 function mount(root){
  if(!colors.length)return
  mesh=new T.InstancedMesh(geometry,material,colors.length)
  mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const c=new T.Color()
  colors.forEach((v,i)=>mesh.setColorAt(i,c.setHex(v)))
  root.add(mesh)
 }
 return {piece,mount}
}

// Choisir les emplacements une seule fois, à la construction du terrain.
// Le même agencement est retrouvé après un changement de saison.
function clearings(t,count){
 const sites=[],v=t.sites311,paths=v?[v.lanes,v.alleys]:Array.from(t.lanes38?.values()||[])
 const woods=t.family==='forest',rock=t.family==='rock',village=t.family==='hamlet'
 for(let i=0;i<80&&sites.length<count;i++){
  const a=seed(t)+i*2.4,r=.31+(i*.382%1)*(woods?.84:1.04)
  const x=t.x+r*cos(a),z=t.z+r*sin(a),y=t.H(x,z)
  if(y<.075||!rock&&y>.48||sites.some(p=>hypot(p.x-x,p.z-z)<.37))continue
  if(t.trunks?.some(([u,w])=>hypot(u-x,w-z)<(woods?.12:.21)))continue
  if(v&&(hypot(x-v.center.x,z-v.center.z)<v.plaza+.056||v.lots.some(p=>hypot(x-p.x,z-p.z)<p.rad+.049)))continue
  if(paths.some(path=>path.some(p=>hypot(x-p.x,z-p.z)<.11)))continue
  if(t.deck422&&hypot(x-t.deck422.x,z-t.deck422.z)<.28)continue
  if(village&&i<42&&!v?.lanes.some(p=>hypot(x-p.x,z-p.z)<.22))continue
  sites.push({x,y,z})
 }
 return sites
}

export function enchantment({tiles,night,season,glowTex,pose,riseAt=()=>1}){
 const root=new T.Group(),parts=[],batches=[batch(stone,earth),batch(facet,gem),batch(veil,aura)]
 const [solid,light,halo]=batches.map(b=>b.piece)
 root.name='La lumière de la maison'
 aura.map=glowTex

 function add(t,x,z,animate){
  const phase=seed(t)+x*9.5+z*2.4
  let strength=-1
  parts.push((time,n,dt)=>{
   const d=hypot(x-pose.x,z-pose.z)
   // Les apparitions s’épanouissent vite et se résorbent en deux secondes.
   const target=(1-smooth((d-.55)/2.42))*smooth((d-.37)/.26)
   if(!strength&&!target)return
   if(strength<0||d<.37)strength=target
   else strength+=max(-dt/2,min(dt*3.4,target-strength))
   animate(1.29*strength*riseAt(t.x,t.z,1.42),time,n,phase)
  })
 }

 // Feux follets bicolores, avec un cœur et quatre rayons. Les plus
 // proches frôlent le perron, ceux de la périphérie sont plus petits.
 const colors=[0xffba39,0x33f3da,0xff6694,0xb478ff,0x56bfff]
 const lights=Array.from({length:28},(_,i)=>{
  const color=colors[i%colors.length]
  return {glow:halo(color),ray:light(color),cross:light(color),heart:light(0xfff9d4)}
 })
 function shimmer(time,n){
  for(let i=0;i<lights.length;i++){
   const {glow,ray,cross,heart}=lights[i]
   const phase=i*2.4,drift=time*(.34+.1*cos(i))
   const a=phase+time*.27+.24*sin(time*.8+i)
   const f=.09+.82*((i*.382)%1)+.09*sin(drift+i)
   const r=.43+f*1.25
   const x=pose.x+r*cos(a),z=pose.z+r*sin(a)
   const h=pose.ground?.(x,z)??pose.y
   const y=max(h,pose.y-.12)+.19+.13*sin(time*1.3+phase)+.12*sin(phase*3)**2
   const pulse=.72+.28*cos(i+time*(1.9+.38*sin(i)))
   const s=(1-.81*smooth(f))*pulse
   const angle=.27*sin(i+time)
   glow(x,y,z,s*(.36+.24*n))
   ray(x,y,z,.021*s,.085*s,.021*s,.27,angle)
   cross(x,y,z,.064*s,.019*s,.019*s,.27,angle)
   heart(x,y+.005*s,z+.008*s,.021*s)
  }
 }

 function forest(t,{x,y,z}){
  const stem=solid(0xeed6aa),cap=light(0x75edcb),spot=light(0xfff6cf)
  const firefly=light(0xffef82),shine=halo(0x88ffe5),spark=halo(0xffdf62)
  add(t,x,z,(s,time,n,p)=>{
   const f=time*.85+p,h=y+.076*s
   stem(x,y+.033*s,z,.014*s,.052*s,.014*s)
   cap(x,h,z,.064*s,.039*s,.064*s,p)
   spot(x+.015*s,h+.026*s,z+.008*s,.011*s)
   shine(x,h+.01,z,.29*s*n)
   const u=x+.19*cos(f),v=z+.16*sin(f*1.6),a=y+.26+.12*sin(2*f)
   const glow=s*n*(.61+.39*cos(3*f))
   firefly(u,a,v,.018*glow)
   spark(u,a,v,.32*glow)
  })
 }

 function meadow(t,{x,y,z}){
  const stalk=solid(0x60904d),heart=light(0xffbc41),shine=halo(0xffcd5a)
  const petals=Array.from({length:5},()=>light(colors[Math.floor(Math.abs(9*x+7*z))%colors.length]))
  add(t,x,z,(s,time,n,p)=>{
   const h=y+s*(.087+.021*sin(p)),u=x+.014*s*cos(time*1.6+p)
   stalk((x+u)/2,(y+h)/2,z,.007*s,(h-y)*.57,.007*s)
   heart(u,h,z,.026*s)
   for(let j=0;j<5;j++){
    const a=2*PI*j/5+p
    petals[j](u+.044*s*cos(a),h+.009*s,z-.044*s*sin(a),.045*s,.012*s,.021*s,a,.22)
   }
   shine(u,h+.024,z,.27*s*n)
  })
 }

 function hamlet(t,{x,y,z}){
  const post=solid(0x593e32),roof=solid(0x204468),lantern=light(0x7be6ff),shine=halo(0x50c5ff)
  add(t,x,z,(s,time,n,p)=>{
   const h=y+s*.22
   post(x,y+.09*s,z,.013*s,.136*s,.013*s)
   lantern(x,h,z,.058*s,.071*s,.058*s,p)
   roof(x,h+.057*s,z,.07*s,.026*s,.07*s)
   shine(x,h,z,s*n*(.53+.04*sin(2*time+p)))
  })
 }

 function rock(t,{x,y,z}){
  const shine=halo(0xae8dff),shards=[light(0x928ff1),light(0xdbc2ff),light(0x83c1e6)]
  add(t,x,z,(s,time,n,p)=>{
   for(let j=-1;j<=1;j++){
    const h=(j===0?.194:.123)*s
    shards[j+1](x+.082*j*s*cos(p),y+.49*h,z-.082*j*s*sin(p),.065*s,h,.052*s,p,-.37*j)
   }
   shine(x,y+.19*s,z,.51*s*n*(.88+.12*sin(time+p)))
  })
 }

 function orchard(t){
  const trees=t.orchard38||[],count=min(5,trees.length)
  for(let i=0;i<count;i++){
   const {x,z,k,r}=trees[Math.floor(i*trees.length/count)]
   const a=r+i*2.4,u=x+.232*k*cos(a),v=z+.232*k*sin(a),y=t.H(x,z)-.024+.326*k
   const apple=light(i%2?0xff9e4f:0xffce52),leaf=solid(0x80b83b),shine=halo(0xffb141)
   add(t,u,v,(s,time,n,p)=>{
    const f=s*k
    apple(u,y,v,.047*f,.062*f,.047*f,a)
    leaf(u+.017*f,y+.054*f,v,.033*f,.013*f,.017*f,a,.48)
    shine(u,y,v,.42*f*n*(.81+.19*cos(time*1.7+p)))
   })
  }
 }

 function field(t,{x,y,z}){
  const straw=solid(0xd89526),grains=Array.from({length:5},(_,i)=>light(i%2?0xffbe38:0xffe26e)),stem=solid(0xa06623)
  const left=light(0xff9a52),right=light(0xffda73),shine=halo(0xffbd52)
  add(t,x,z,(s,time,n,p)=>{
   const sway=.115*sin(time*1.9+p),height=y+.291*s
   straw(x-.146*s*sway,y+.126*s,z,.012*s,.163*s,.011*s,0,sway)
   for(let j=0;j<5;j++){
    const side=j===4?0:j%2?1:-1
    grains[j](x+s*(.014*side-.29*sway),height+.023*(j-2)*s,z,.014*s,.032*s,.016*s,0,sway-.54*side)
   }
   const a=time*.85+p,u=x+.29*cos(a),v=z+.29*sin(a),h=height+.183+.097*sin(a*2.6)
   const wing=.61+.58*sin(time*22+p),w=.043*cos(wing)*s,b=h+.043*sin(wing)*s
   stem(u,h,v,.011*s,.011*s,.051*s,a)
   left(u+w*cos(a),b,v-w*sin(a),.052*s,.009*s,.043*s,a,wing)
   right(u-w*cos(a),b,v+w*sin(a),.052*s,.009*s,.043*s,a,-wing)
   shine(u,h,v,.287*n*s)
  })
 }

 function water(t){
  // Conserver les poissons dans le lit réel, même sur une rivière étroite.
  // Chercher une trajectoire circulaire entièrement immergée, à l'écart du pont.
  for(let i=0,count=0;i<32&&count<3;i++){
   const a=seed(t)+2.4*i,r=.19+(i*.358%1)*.86
   const x=t.x+r*cos(a),z=t.z+r*sin(a),radius=i<12?.22:.12
   const end=t.bridge?.[0]
   if(end&&Math.abs((end.x-t.x)*(z-t.z)-(end.z-t.z)*(x-t.x))<3.47*(radius+.18))continue
   let clear=t.water(x,z)<-.06
   for(let j=0;clear&&j<8;j++){
    if(t.water(x+(radius+.054)*cos(j*PI/4),z+(radius+.054)*sin(j*PI/4))>-.06){clear=false;break}
   }
   if(!clear)continue
   count++
   const wave=light(0xffe6a8),shine=halo(0xffc239)
   const fish=season===3?null:light(0xffbd56),tail=fish&&light(0xffe775)
   add(t,x,z,(s,time,n,p)=>{
    const u=time*.81+p,dx=cos(u),dz=sin(u),f=s*(.38+.62*n)
    const glint=f*(.56+.44*sin(3*u))
    wave(x,.004,z,.103*glint,.004*glint,.014*glint)
    shine(x,.011,z,.33*glint)
    if(!fish)return
    fish(x+radius*dx,-.003,z+radius*dz,.022*f,.003*f,.071*f,-u)
    tail(x+radius*dx+.078*f*dz,-.003,z+radius*dz-.078*f*dx,.026*f,.003*f,.028*f,-u+.45*sin(13*time+p))
   })
  }
 }

 const gardens={forest,meadow,field,hamlet,rock},counts={forest:9,meadow:13,field:5,hamlet:5,rock:5}
 for(const t of tiles){
  if(t.legend)for(const point of clearings(t,14))meadow(t,point)
  else if(t.family==='water'&&t.water)water(t)
  else if(t.family==='orchard')orchard(t)
  else if(gardens[t.family])for(const point of clearings(t,counts[t.family]))gardens[t.family](t,point)
 }
 for(const b of batches)b.mount(root)
 let previous
 function move(time){
  const dt=previous===undefined?0:max(0,time-previous)
  previous=time
  const n=smooth(night.value)
  aura.opacity=.57+.26*n
  shimmer(time,n)
  for(const part of parts)part(time,.45+.55*n,dt)
  for(const mesh of root.children)mesh.instanceMatrix.needsUpdate=true
 }
 function dispose(){
  for(const mesh of root.children)mesh.dispose()
  root.clear()
 }
 return {root,move,dispose}
}
