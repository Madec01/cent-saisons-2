import {terrain} from './lessons.js'

export function promiseLabel(id,closes){
 const bonus=closes.reduce((a,b)=>a+b.bonus,0)
 if(closes.length>1)return closes.length+' régions seront closes · +'+bonus+' pts'
 const c=closes[0]
 if(!c)return ''
 return (terrain(id)[c.family]||'Terres')+' · '+c.cells.length+(c.cells.length===1?' terre':' terres')+' · +'+bonus+' pt'+(bonus>1?'s':'')
}

// Une seule empreinte continue pour le vent dans les arbres, la fumée,
// les reflets et la lumière. Aucun tracé des côtés de la grille.
export function shelter(T){
 const n=128,pixels=new Uint8Array(n*n)
 const mask=new T.DataTexture(pixels,n,n,T.RedFormat)
 mask.minFilter=mask.magFilter=T.LinearFilter
 mask.needsUpdate=true
 const area=new T.Vector4(),flow=new T.Vector3()
 const ripple=new T.Vector4()
 const uniforms={lakeRipple:{value:ripple},shelterArea:{value:area},shelterFlow:{value:flow},shelterMap:{value:mask}}
 let token='',size=0,last=null
 function select(groups){
  if(groups===last)return
  last=groups
  const cells=groups.flatMap(g=>g.cells)
  const next=groups.map(g=>g.family+g.cells.map(t=>t.q+','+t.r).join('/')).join(';')
  if(next===token)return
  token=next;size=cells.length
  if(!size){area.w=0;return}
  const lake=groups.find(g=>g.family==='water')
  ripple.w=0
  if(lake){
   const h=heart(lake.cells)
   ripple.set(h.x,h.z,h.radius,1)
  }
  const x=cells.map(t=>Math.sqrt(12)*(t.q+t.r/2)),z=cells.map(t=>3*t.r)
  const x0=Math.min(...x)-3.4,z0=Math.min(...z)-3.4
  const side=Math.max(Math.max(...x)-x0,Math.max(...z)-z0)+3.4
  area.set(x0,z0,1/side,0)
  pixels.fill(0)
  const scale=n/side
  for(let i=0;i<size;i++){
   const u=(x[i]-x0)*scale-.5,v=(z[i]-z0)*scale-.5,r=scale*3.1
   for(let b=Math.max(0,Math.floor(v-r));b<=Math.min(v+r,n-1);b++)
    for(let a=Math.max(0,Math.floor(u-r));a<=Math.min(u+r,n-1);a++){
     const d=((a-u)**2+(b-v)**2)/(r*r)
     if(d<1)pixels[b*n+a]=Math.min(255,pixels[b*n+a]+255*(1-d)**2)
    }
  }
  mask.needsUpdate=true
 }
 function frame(groups,time,level,still){
  select(groups)
  if(!size)return
  const preview=time==null
  const k=preview?.48:Math.sin(Math.PI*Math.min(1,Math.max(0,(time-.57)/2.22)))**2
  area.w=k*(.79+.085*Math.min(5,size))*level
  flow.set(preview?0:1,still?0:1,preview?0:time)
 }
 function air(x,z){
  if(!area.w||!flow.y)return 0
  const u=Math.floor((x-area.x)*area.z*n),v=Math.floor((z-area.y)*area.z*n)
  if(u<0||u>=n||v<0||v>=n)return 0
  return area.w*pixels[v*n+u]/255
 }
 return {frame,air,uniforms,get active(){return !!area.w},get size(){return size}}
}

export const shelterCode=`
uniform sampler2D shelterMap;
uniform vec4 shelterArea;
uniform vec3 shelterFlow;
float shelterAt(vec2 p,float t){
 if(shelterArea.w<=0.)return 0.;
 vec2 uv=(p-shelterArea.xy)*shelterArea.z;
 float time=t*shelterFlow.y;
 float leaf=texture2D(shelterMap,uv).r;
 float fold=sin(p.x*.83+p.y*.63+sin(p.y*1.12)-time*1.85);
 float front=dot(uv,vec2(.81,.37))-.74*(shelterFlow.z-.8);
 float breath=mix(.88+.12*fold,.58+.65*exp(-5.*front*front)+.15*fold,shelterFlow.x);
 return leaf*breath*shelterArea.w;
}`

// Pour les croissants et les lacs en L, le centre géométrique peut être à
// terre. Ancrer l’effet sur la case la plus proche du centre du groupe.
export function heart(cells){
 const points=cells.map(({q,r})=>({x:Math.sqrt(3)*(2*q+r),z:3*r}))
 const avg=k=>points.reduce((s,p)=>s+p[k],0)/points.length
 const x=avg('x'),z=avg('z')
 const distance=p=>Math.hypot(p.x-x,p.z-z)
 const origin=points.sort((a,b)=>distance(a)-distance(b))[0]
 return {...origin,radius:Math.max(...points.map(p=>Math.hypot(origin.x-p.x,origin.z-p.z)))+1.65}
}

// Fusées en volume. Une traînée, puis des braises qui ralentissent et
// retombent sous leur poids. Même géométrie réutilisée pour le survol.
export function festivities(T,scene){
 const ember=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
  new T.MeshBasicMaterial({transparent:true,opacity:.93,depthWrite:false,toneMapped:false}),384)
 ember.visible=false;ember.frustumCulled=false;ember.renderOrder=5;scene.add(ember)
 const transform=new T.Matrix4(),color=new T.Color()
 const line=new T.Vector3(),axis=new T.Vector3(0,1,0),spin=new T.Quaternion(),scale3=new T.Vector3(),mid=new T.Vector3()
 const noise=i=>Math.abs(Math.sin(i*63.317+12.4)*4375.39)%1
 let count=0
 function spark(x,y,z,r,c){
  if(count>=384||r<.002)return
  transform.makeScale(r,r*1.14,r);transform.setPosition(x,y,z)
  ember.setMatrixAt(count,transform);ember.setColorAt(count++,color.setHex(c))
 }
 function trail(x,y,z,prev,r,c){
  if(count>=384||r<.001)return
  line.set(x-prev.x,y-prev.y,z-prev.z)
  const length=line.length()
  if(length<.0001)return
  spin.setFromUnitVectors(axis,line.normalize())
  mid.set(x,y,z).lerp(prev,.5)
  transform.compose(mid,spin,scale3.set(r,.63*length,r))
  ember.setMatrixAt(count,transform);ember.setColorAt(count++,color.setHex(c))
 }
 const prev=new T.Vector3()
 function volley(center,t,scale,level,seed){
  if(t<0||t>1.65)return
  const x=center.x+scale*(seed?.59:-.38),z=center.z+.19*seed
  const tint=seed?0xff936a:0xffcb74
  const h=scale*(seed?1.98:2.43),r=.046*scale*Math.sqrt(level)
  for(let j=0;j<9;j++){
   const k=(t-j*.013)/.53
   if(k>=0&&k<=1)spark(x-.14*(1-k),.45+h*k*(1.46-.46*k),z,r*(1-j*.1),j<2?0xfff4c9:tint)
  }
  if(t<.53)return
  for(let i=0;i<39;i++){
   const a=i*2.39996+seed+.47*noise(i+90),u=(i+.5)/19.5-1,b=Math.sqrt(1-u*u)
   const life=.51+.49*noise(i+seed),speed=scale*(.64+.81*noise(i+19))
   for(let j=0;j<4;j++){
    const dt=t-.53-j*(.034+.016*noise(i+43))
    if(dt<=0||dt>=life)break
    const d=speed*(1-Math.exp(-dt*3.1))
    const px=x+b*Math.cos(a)*d+dt*.24,py=.45+h+u*d-scale*1.63*dt*dt,pz=z+b*Math.sin(a)*d
    const size=r*(1-(t-.53)/life)*(1+.25*noise(i+76))
    if(!j)spark(px,py,pz,size,dt<.38?0xfff2c2:tint)
    else trail(px,py,pz,prev,size*(.85-.18*j),j===1?tint:seed?0xf98152:0xf9aa54)
    prev.set(px,py,pz)
   }
  }
 }
 return (center,t,level,finale)=>{
  count=0
  if(center&&level>0){
   volley(center,t,finale?1.35:1,level,0)
   if(finale||level>1)volley(center,t-.45,finale?1.35:.86,level,1)
  }
  ember.visible=!!count
  if(count){ember.count=count;ember.instanceMatrix.needsUpdate=ember.instanceColor.needsUpdate=true}
 }
}
