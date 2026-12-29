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
 const seed=new T.Vector4()
 const uniforms={seedBreeze:{value:seed},lakeRipple:{value:ripple},shelterArea:{value:area},shelterFlow:{value:flow},shelterMap:{value:mask}}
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
  seed.set(0,0,0,0)
  select(groups)
  if(!size)return
  const preview=time==null
  const k=preview?.48:Math.sin(Math.PI*Math.min(1,Math.max(0,(time-.57)/2.22)))**2
  area.w=k*(.79+.085*Math.min(5,size))*level
  flow.set(preview?0:1,still?0:1,preview?0:time)
 }
 // La même carte de vent sert aux éclaircies et aux clôtures, jamais les
 // deux en même temps. Le front de la brise converge vers la future terre.
 function resonate(groups,amount,t,still,goal){
  select(groups)
  const family=groups[0].family
  seed.set(goal?.x??0,goal?.z??0,goal?1:0,family==='sand'?2:family==='water'?3:1)
  area.w=amount
  flow.set(0,still?0:1,still?1.3:t)
 }
 function air(x,z){
  if(!area.w||!flow.y)return 0
  const u=Math.floor((x-area.x)*area.z*n),v=Math.floor((z-area.y)*area.z*n)
  if(u<0||u>=n||v<0||v>=n)return 0
  return area.w*pixels[v*n+u]/255
 }
 return {frame,resonate,air,uniforms,get active(){return !!area.w},get size(){return size}}
}

export const shelterCode=`
uniform sampler2D shelterMap;
uniform vec4 shelterArea,seedBreeze;
uniform vec3 shelterFlow;
float shelterAt(vec2 p,float t){
 if(shelterArea.w<=0.)return 0.;
 vec2 uv=(p-shelterArea.xy)*shelterArea.z;
 float time=t*shelterFlow.y;
 float leaf=texture2D(shelterMap,uv).r;
 float fold=sin(p.x*.83+p.y*.63+sin(p.y*1.12)-time*1.85);
 if(seedBreeze.w>0.){
  float distanceToSeed=length(p-seedBreeze.xy)*shelterArea.z;
  float sweep=mix(dot(uv,vec2(.73,.41)),1.-distanceToSeed,seedBreeze.z);
  float breeze=sweep-.49*shelterFlow.z+.045*fold;
  return leaf*shelterArea.w*(.68+.54*exp(-21.*breeze*breeze)+.09*fold);
 }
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

export {festivities,finaleFor} from './fireworks.js'
