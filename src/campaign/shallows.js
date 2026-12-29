import * as T from '../../vendor/three.module.min.js'

// Le rouge code la progression du relief. Zéro est la pleine mer, 255 un
// banc stabilisé. Chaque case conserve son départ, même après une autre pose.
const riseDelay=.61,riseTime=1.67
const clamp=x=>Math.max(0,Math.min(1,x))
// Encremer autorise 50 poses en ligne droite, plus le banc suivant.
const width=128
const idOf=({q,r})=>(r+width/2)*width+q+width/2
const maxWaves=4,waveLife=3.35
// La rive et sa vague attendent le contact, puis retrouvent ensemble
// leur vitesse de croisière. Chaque onde conserve sa propre horloge.
export function shoreTime(t,contact){
 return t-contact*(1-ease((t-contact)/.57))
}
export function shallows(){
 const bytes=new Uint8Array(width*width*4)
 const texture=new T.DataTexture(bytes,width,width)
 const uniforms={
  farewell:{value:new T.Vector4(0,0,0,-1)},
  banks496:{value:texture},tide496:{value:new T.Vector2()},
  wakes496:{value:Array.from({length:maxWaves},()=>new T.Vector4())},
  shores496:{value:Array.from({length:maxWaves*6},()=>new T.Vector2())},
  waveCount496:{value:0}
 }
 const rising=new Map(),known=new Set(),waves=[],dots=[]
 function reset(){
  rising.clear();known.clear();dots.length=0;waves.length=0
  uniforms.waveCount496.value=0
  uniforms.farewell.value.w=-1
 }
 function refresh(cells,clock,animate,land,origin){
  dots.length=0
  bytes.fill(0)
  for(const cell of cells){
   const id=idOf(cell),i=id*4
   if(animate&&origin&&!known.has(id)){
    const dx=cell.x-origin.x,dz=cell.z-origin.z,len=Math.hypot(dx,dz)||1
    rising.set(id,{start:clock,x:Math.round(127*dx/len)+128,z:Math.round(127*dz/len)+128})
   }
   known.add(id)
   const rise=rising.get(id)
   bytes[i]=rise?progress(rise,clock):255
   bytes[i+2]=rise?.x??128;bytes[i+3]=rise?.z??128
  }
  for(const t of land){
   const id=idOf(t)
   known.add(id);rising.delete(id)
   bytes[4*id]=255
  }
  texture.needsUpdate=true
 }
 function progress(rise,clock){
  return 1+Math.round(254*clamp((clock-rise.start-riseDelay)/riseTime))
 }
 function markers(cells,draw){
  const groups=new Map()
  for(const cell of cells){
   const start=rising.get(idOf(cell))?.start
   if(!groups.has(start))groups.set(start,[])
   groups.get(start).push(cell)
  }
  for(const [start,group] of groups){
   const meshes=draw(group)
   if(start!==undefined)for(const batch of meshes)dots.push({batch,start,opacity:batch.material.opacity})
  }
 }
 // Les rides ont leur propre durée de vie, indépendante de la miniature,
 // du compteur de points et du moment où commence la prochaine pose.
 function launch(clock,tile,{adjacent,reach},contact=0){
  if(waves.length===maxWaves)waves.shift()
  waves.push({start:clock,contact,x:tile.x,z:tile.z,reach,shore:adjacent.map(t=>[t.x,t.z])})
 }
 function tick(clock,visible,paused){
  uniforms.tide496.value.x=Number(!!visible)
  for(const [id,rise] of rising){
   const level=paused?255:progress(rise,clock)
   if(bytes[id*4]!==level){
    bytes[id*4]=level
    texture.needsUpdate=true
   }
   if(level===255)rising.delete(id)
  }
  for(let i=dots.length-1;i>=0;i--){
   const {batch,start,opacity}=dots[i]
   const u=paused?1:clamp((clock-start-1.03)/.73)
   batch.material.opacity=opacity*u*u*(3-2*u)
   if(u===1)dots.splice(i,1)
  }
  if(paused)waves.length=0
  while(waves.length&&clock-waves[0].start>=waveLife)waves.shift()
  uniforms.waveCount496.value=waves.length
  for(let i=0;i<waves.length;i++){
   const w=waves[i]
   uniforms.wakes496.value[i].set(w.x,w.z,shoreTime(clock-w.start,w.contact),w.reach)
   for(let j=0;j<6;j++)uniforms.shores496.value[6*i+j].set(...(w.shore[j]||w.shore[0]))
  }
 }
 return {uniforms,refresh,tick,reset,markers,launch}
}

export const wakeUniforms=/*glsl*/`
 uniform vec4 farewell;
 uniform vec4 visions496[3];
 uniform int visionCount496;
 uniform sampler2D previousFoam;
 uniform vec3 repair496;
 uniform vec4 wakes496[${maxWaves}];
 uniform vec2 shores496[${maxWaves*6}];
 uniform int waveCount496;
`

// Le sable se voit par transparence sous les reflets. Le léger décalage
// du fond suit la direction du regard et les rides à la surface de l’eau.
export const shelfShader=/*glsl*/`
 // Dernière pose. La crête part de la tuile et laisse la mer derrière elle.
 float retreat=0.,lastFoam=0.;
 if(farewell.w>=0.){
  float t= farewell.w;
  float radius=length(p.xz-farewell.xy)+.37*(drift.r-.5)+.15*wave;
  float delta=radius-mix(-1.,farewell.z,t);
  retreat=1.-smoothstep(-2.2,.0,delta);
  float foamEdge=1.-smoothstep(.04,.51,abs(delta));
  float trail=1.-smoothstep(.01,.18,abs(delta+.78));
  lastFoam=(foamEdge+.38*trail)*smoothstep(.0,.13,t)*(1.-smoothstep(.75,1.,t));
 }
 float focus=0.,ripple496=0.,shade496=0.;
 for(int i=0;i<3;i++){
  if(i>=visionCount496)break;
  vec4 v=visions496[i];
  float r=length(p.xz-v.xy);
  float d=r+.18*(surf.r-.5)+.043*wave;
  focus=max(focus,v.z*(1.-smoothstep(.74,1.93,d)));
  shade496=max(shade496,v.z*(1.-smoothstep(.23,.89,r)));
  float crest=d-.16-2.94*v.w;
  float ring=1.-smoothstep(.012,.108,abs(crest));
  ring+=.46*(1.-smoothstep(.0,.061,abs(crest+.27)));
  ripple496+=ring*(1.-smoothstep(.45,.94,v.w))*min(1.,v.z*3.);
 }
 if(tide496.x>.001||focus>.001){
  // Les trois sommets du triangle qui contient le fragment. Les contributions
  // s’éteignent à 3 unités (hauteur du triangle), avant le triangle suivant.
  vec2 st=p.xz-.065*shoreDir+.039*(surf.rg-.5)+.013*vec2(wave,w);
  vec2 axial=vec2(st.x*.288675135-st.y/6.,st.y/3.);
  vec2 base=floor(axial),f=fract(axial);
  vec2 third=vec2(step(1.,f.x+f.y));
  float cover=0.;
  float sinking=0.;
  for(int j=0;j<3;j++){
   vec2 offset=j==0?vec2(1.,0.):(j==1?vec2(0.,1.):third);
   vec4 state=texture2D(banks496,(base+offset+${width/2}.5)/${width}.);
   vec2 v=f-offset;
   vec2 local=vec2(3.46410162*v.x+1.73205081*v.y,3.*v.y);
   float dist=length(local);
   float influence=1.-smoothstep(.72,2.99,dist);
   // La lèvre proche du rivage monte en premier. La réfraction se
   // réduit à mesure que le sable se rapproche de la surface.
   float rise=state.r;
   if(rise>0.&&rise<1.){
    vec2 dir=(state.ba*255.-128.)/127.;
    float along=clamp(.5+.235*dot(local,dir),0.,1.);
    rise=smoothstep(.32*along,.68+.32*along,(rise*255.-1.)/254.);
    sinking+=influence*rise*(1.-rise)*4.;
   }
   cover+=rise*influence;
  }
  // Le sable se rapproche du regard puis redescend si la case est libérée.
  // Une case encore profonde reste lisible dès le premier toucher.
  cover=max(cover*tide496.x*(1.-retreat),focus);
  sinking+=4.*retreat*(1.-retreat);
  if(cover>.04){
   float deep=min(1.,sinking);
   st+=focus*(.19*shoreDir+.036*(surf.rg-.5));
   st-=deep*(.41*shoreDir+.073*(surf.rg-.5));
   vec4 sand=texture2D(detail39,st*.179);
   vec4 stone=texture2D(detail39,st*.078+vec2(.31,.53));
   float depth496=cover+.39*(sand.r-.5)+.24*(stone.r-.5)+.085*(sand.g-.5);
   float shelf=smoothstep(.19,.87,depth496)*smoothstep(.04,.31,cover);
   float height=.11+.22*focus+.36*min(1.,cover)+.62*(stone.r-.5)+.41*(sand.g-.5)+.19*(sand.r-.5);
   // Le sable des cases immergées se dissipe dans le courant.
   float alpha=shelf*(.62+.23*focus)*(1.-smoothstep(.07,.92,depth35.g));
   vec3 floorColor=mix(vec3(.07,.55,.55),vec3(.83,.86,.61),smoothstep(.31,.71,height));
   // Dalles de schiste et petits herbiers dans le sable.
   float foliage496=stone.g+.24*(sand.r-.5);
   float weed=smoothstep(.59,.72,foliage496)*smoothstep(.27,.62,sand.b);
   floorColor=mix(floorColor,vec3(.065,.48,.395),weed*.83);
   vec2 rockUV=st*3.3+1.9*(sand.rg-.5);
   vec2 rockCell=floor(rockUV);
   vec3 grain=texture2D(detail39,(rockCell+.5)/256.).rgb;
   vec2 rock=fract(rockUV)-.5+(grain.xy-.5)*.24;
   float radius=length(rock*vec2(.88,1.3));
   float pebble=(1.-smoothstep(.20,.35,radius))*smoothstep(.56,.68,grain.b)*smoothstep(.41,.57,stone.g);
   floorColor=mix(floorColor,vec3(.26,.56,.52)+.13*sign(-rock.x-rock.y),pebble);
   floorColor+=.055*(sand.b-.5)+vec3(.085,.123,.09)*caustic;
   floorColor+=.048*sin(22.*height+wave*.54)*smoothstep(.4,.8,sand.r);
   floorColor=mix(floorColor,vec3(.055,.48,.54),.48*deep);
   floorColor=mix(floorColor,vec3(.87,.97,.74),focus*(.18+.26*caustic));
   floorColor*=1.-.33*shade496;
   // La nuit, le relief module la lumière reçue par la mer. Conserver
   // le grain du sable sans dessiner un aplat jusqu’au bord des cases.
   bankRelief496=alpha*(.35+.65*clamp(floorColor.r,0.,1.))*(1.-.8*depth);
   water=mix(water,floorColor,alpha*(1.-.55*dusk));
  }
 }`

export const shelfNight=/*glsl*/`
 // L’écume suit le terrain puis la houle se propage en eau libre.
 for(int i=0;i<${maxWaves};i++){
  if(i>=waveCount496)break;
  vec4 pulse=wakes496[i];
  float u=pulse.z;
  vec2 rel=p.xz-pulse.xy;
  float radius=length(rel);
  if(radius<10.){
   float dist=20.;
   for(int j=0;j<6;j++)dist=min(dist,length(p.xz-shores496[6*i+j]));
   float away=max(0.,radius-1.85);
   float seaward=smoothstep(.55,3.8,away);
   // La vitesse initiale est celle du sol. Une fois au large, les
   // crêtes s’espacent et les petites rides rattrapent la première.
   float crossing=.41+.69*max(0.,dist-1.73205)/pulse.w;
   float travel=crossing+away*(.30-.69/pulse.w)+.012*away*away;
   float gap=(u-travel)*3.9+.37*(surf.g-.5)+.19*wave+.15*(drift.r-.5);
   float ease=smoothstep(.22,.49,u)*(1.-smoothstep(1.16,${waveLife},u));
   float wake=ease*(1.-smoothstep(2.15,9.95,radius));
   // Le côté abrité de l’île ne reçoit pas de vague de retour.
   wake*=mix(1.,smoothstep(-.8,1.35,dist-radius),seaward);
   float white=1.-smoothstep(.015,.205+.12*seaward,abs(gap+.12));
   float ripple=1.-smoothstep(0.,.093+.09*seaward,abs(gap-.48-.23*seaward));
   float wash=1.-smoothstep(.09,.74+.29*seaward,abs(gap));
   foam*=1.-smoothstep(.2,.48,u)*(1.-smoothstep(1.78,2.52,radius))*(1.-smoothstep(.72,1.19,u));
   water=mix(water,vec3(.18,.85,.82),wake*wash*.56*(1.-.73*nightMix));
   float lace=(white+.48*ripple+.23*wash)*(.41+.58*foamy+.22*caustic);
   water=mix(water,vec3(.86,1.,.96),clamp(wake*lace*(1.-.32*seaward),0.,.94)*(1.-.73*nightMix));
  }
 }
 if(lastFoam>0.){
  water=mix(water,vec3(.86,1.,.92),lastFoam*(.12+.32*foamy+.16*caustic)*(1.-.45*nightMix));
 }
 if(visionCount496>0){
  water=mix(water,vec3(.64,1.,.92),min(.68,ripple496*(.38+.38*foamy)));
  water+=focus*mix(vec3(.065,.092,.057),vec3(.044,.103,.096),nightMix);
 }
 if(tide496.x>.001&&nightMix>.0){
  water*=1.+vec3(.42,.78,.24)*nightMix*bankRelief496*tide496.x;
 }`

// Un petit extrait de l’ancienne carte d’écume suffit, même lorsque le
// cadrage de l’atlas entier change après la pose. Il sert aussi à la relecture.
let foamPatch
export const emergence={repair496:{value:new T.Vector3(0,0,4)},previousFoam:{value:null}}
export const blendDepth=/*glsl*/`
 if(repair496.z<1.24){
  vec2 rel=p.xz-repair496.xy;
  float edge=max(abs(rel.x),abs(rel.y));
  if(edge<4.){
   vec3 oldDepth=texture2D(previousFoam,.5+rel*.125).rgb;
   float t=repair496.z;
   float d=20.;
   int offset=6*max(0,waveCount496-1);
   for(int j=0;j<6;j++)d=min(d,length(p.xz-shores496[offset+j]));
   float crossTime=.43+min(.58,.2*max(0.,d-1.73));
   float old=(1.-smoothstep(crossTime-.2,crossTime+.23,t))*(1.-smoothstep(3.,4.,edge));
   depth35=mix(depth35,oldDepth,old);
  }
 }`

const ease=t=>{const u=clamp(t);return u*u*(3-2*u)}
const key=t=>t.q+','+t.r
const stone=/^(Roc-|WetRoc-|Bloc39|Ecueil37|Aiguille39)/
function nearStones(world,x,z,sand){
 const found=new Map()
 for(const mesh of world.children){
  if(!mesh.isInstancedMesh||!stone.test(mesh.name))continue
  const a=mesh.instanceMatrix.array
  for(let i=0;i<a.length;i+=16){
   if((a[i+12]-x)**2+(a[i+14]-z)**2>9&&(!sand||(a[i+12]-sand.x)**2+(a[i+14]-sand.z)**2>9))continue
   const id=mesh.name+'@'+a[i+12]+','+a[i+14]
   found.set(id,{mesh,i})
  }
 }
 return found
}

export function rememberCoast({x,z},tiles,world,canvas,uv,sand){
 if(!foamPatch){
  foamPatch=new T.CanvasTexture(document.createElement('canvas'))
  foamPatch.image.width=foamPatch.image.height=384
  foamPatch.flipY=false
  emergence.previousFoam.value=foamPatch
 }
 const ctx=foamPatch.image.getContext('2d'),size=canvas.width*uv.x
 ctx.fillStyle='black';ctx.fillRect(0,0,384,384)
 ctx.drawImage(canvas,canvas.width*uv.y+size*(x-4),canvas.height*uv.z+size*(z-4),8*size,8*size,0,0,384,384)
 foamPatch.needsUpdate=true
 const stones=new Map()
 for(const [id,{mesh,i}] of nearStones(world,x,z,sand)){
  stones.set(id,{geometry:mesh.geometry,material:mesh.material,name:mesh.name,matrix:mesh.instanceMatrix.array.slice(i,i+16)})
 }
 const coast=new Map()
 for(const t of tiles){
  if(!t.bank.faces||Math.hypot(t.x-x,t.z-z)>3.5&&(!sand||Math.hypot(t.x-sand.x,t.z-sand.z)>3.5))continue
  const {faces,geo}=t.bank
  const indices=[],data=[]
  const {position,color,normal}=geo.attributes
  for(let f=0;f<faces.length;f++){
   const j=faces[f],a=position.array
   if((a[j]-x)**2+(a[j+2]-z)**2>3.65**2&&(!sand||(a[j]-sand.x)**2+(a[j+2]-sand.z)**2>3.65**2))continue
   indices.push(f)
   for(const attr of [position,color,normal])for(let i=j;i<j+9;i++)data.push(attr.array[i])
  }
  coast.set(key(t),{indices,data:new Float32Array(data)})
 }
 return {coast,stones}
}

// Seuls les rochers qui perdent leur place rentrent dans le sol. Les blocs
// conservés ne sont jamais doublés, même en rejouant la dernière pose.
function retreatStones(before,world,x,z,sand){
 const next=nearStones(world,x,z,sand),groups=new Map()
 for(const [id,rock] of before){
  if(next.has(id))continue
  const {name}=rock
  if(!groups.has(name))groups.set(name,[])
  groups.get(name).push(rock)
 }
 const views=[]
 for(const list of groups.values()){
  const mesh=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
  mesh.receiveShadow=true;mesh.frustumCulled=false
  world.add(mesh)
  views.push({mesh,list})
 }
 return t=>{
  if(t>=.74){
   for(const {mesh} of views){world.remove(mesh);mesh.dispose()}
   views.length=0
   return
  }
  for(const {mesh,list} of views){
   const arr=mesh.instanceMatrix.array
   for(let j=0;j<list.length;j++){
    const m=list[j].matrix,i=16*j,u=ease((t-.23)/.51)
    arr.set(m,i)
    for(let k=0;k<12;k++)arr[i+k]*=1-u
    arr[i+13]-=.13*u
   }
   mesh.instanceMatrix.needsUpdate=true
  }
 }
}

// Déplacer les triangles de l’ancienne côte et leurs doubles sur la nouvelle
// tuile en un seul geste. Les indices du maillage sont stables par face, les
// coordonnées restent communes aux trois tuiles qui se rejoignent à un cap.
function joinCoast(before,adjacent,bank,along,season){
 const groups=[],edge=new Map(),vertices=new Map()
 const dest=bank.geo.attributes.position.array
 const id=(x,z)=>x+','+z
 for(const j of bank.faces){
  for(let i=j;i<j+9;i+=3){
   const k=id(dest[i],dest[i+2])
   if(!vertices.has(k))vertices.set(k,[])
   vertices.get(k).push(i)
  }
 }
 for(const tile of adjacent){
  const was=before.coast.get(key(tile))
  if(!was)continue
  const {geo,faces}=tile.bank
  const {position,color,normal}=geo.attributes,attrs=season?[position,normal]:[position,normal,color]
  const points=[],start=[],at=position.array
  const contour=new Map()
  for(let f=0;f<was.indices.length;f++){
   const j=faces[was.indices[f]]
   for(let v=0;v<9;v+=3){
    const i=j+v,k=27*f+v,px=at[i],pz=at[i+2]
    const joint=vertices.get(id(px,pz))
    const dx=was.data[k]-px,dz=was.data[k+2]-pz
    if(!joint&&!dx&&!dz&&at[i+1]===was.data[k+1])continue
    const delay=.24+.69*along(px,pz)
    if(joint)edge.set(joint,{at,i,px,pz,dx,dz,delay})
    if(dx||dz)contour.set(id(px,pz),{dx,dz,delay})
    points.push(i,delay)
    for(const off of [0,18,9])for(let n=0;n<3;n++)start.push(was.data[k+off+n])
   }
  }
  if(points.length)groups.push({attrs,points,start:new Float32Array(start),end:new Float32Array(start.length)})
  // Rattacher également les parois verticales et les surfaces d’eau.
  const sides=[],origin=[]
  let face=0
  for(let i=tile.bank.start;i<tile.bank.end;i+=3){
   if(i===faces[face]){face++;i+=6;continue}
   const d=contour.get(id(at[i],at[i+2]))
   if(!d)continue
   sides.push(i,d.delay)
   origin.push(at[i]+d.dx,at[i+1],at[i+2]+d.dz,0,0,0,0,0,0)
  }
  if(sides.length)groups.push({attrs:[position],points:sides,start:origin,end:new Float32Array(origin.length)})
 }
 // Étaler le déplacement horizontal sur le premier mètre de terrain
 // immergé. Sans ce prolongement les premières rangées se replient.
 const skirt=[]
 for(let i=0;i<dest.length;i+=3){
  let nearest,dist=1
  for(const node of edge.values()){
   const d=(node.px-dest[i])**2+(node.pz-dest[i+2])**2
   if(d<dist){dist=d;nearest=node}
  }
  if(!nearest)continue
  const weight=1-ease(Math.sqrt(dist))
  skirt.push(i,weight*nearest.dx,weight*nearest.dz,nearest.delay)
 }
 function apply(time){
  for(const {attrs,points,start,end} of groups){
   for(let p=0;p<points.length;p+=2){
    const i=points[p],u=ease((time-points[p+1])/.49)
    for(let n=0;n<attrs.length;n++){
     const a=attrs[n].array,k=9*p/2+3*n
     for(let j=0;j<3;j++){
      end[k+j]=a[i+j]
      a[i+j]=start[k+j]+(end[k+j]-start[k+j])*u
     }
    }
   }
   for(const a of attrs)a.needsUpdate=true
  }
  for(let k=0;k<skirt.length;k+=4){
   const j=skirt[k],weight=1-ease((time-skirt[k+3])/.49)
   dest[j]+=skirt[k+1]*weight;dest[j+2]+=skirt[k+2]*weight
  }
  for(const [copies,{at,i}] of edge){
   for(const j of copies){
    dest[j]=at[i];dest[j+1]=at[i+1];dest[j+2]=at[i+2]
   }
  }
 }
 function restore(){
  for(const {attrs,points,end} of groups){
   for(let p=0;p<points.length;p+=2){
    for(let n=0;n<attrs.length;n++){
     const a=attrs[n].array,k=9*p/2+3*n,i=points[p]
     for(let j=0;j<3;j++)a[i+j]=end[k+j]
    }
   }
   for(const a of attrs)a.needsUpdate=true
  }
 }
 return {apply,restore}
}

export function raiseCoast(tile,tiles,before,world,season,sand){
 const {x,z,bank}=tile
 // La plage de Marée basse appartient au même lot que la graine.
 // Mesurer le front depuis les anciennes rives, jamais depuis la plage neuve.
 const adjacent=tiles.filter(t=>t!==tile&&t!==sand&&(Math.hypot(t.x-x,t.z-z)<3.5||sand&&Math.hypot(t.x-sand.x,t.z-sand.z)<3.5))
 if(!adjacent.length)return
 const attr=bank.geo.attributes.position,xyz=attr.array
 function distance(x,z){
  let d=Infinity
  for(const v of adjacent)d=Math.min(d,(x-v.x)**2+(z-v.z)**2)
  return Math.max(0,Math.sqrt(d)-1.73205)
 }
 let reach=1.74
 for(const v of sand?tile.rim.concat(sand.rim):tile.rim)reach=Math.max(reach,distance(v[0],v[2]))
 const depth=new Float32Array(attr.count),delay=new Float32Array(attr.count)
 const source=new Float32Array(xyz.length)
 const along=(x,z)=>Math.min(1,distance(x,z)/reach)
 const surface=sand?{geo:bank.geo,faces:bank.faces.concat(sand.bank.faces)}:bank
 const join=joinCoast(before,adjacent,surface,along,season)
 const stones=retreatStones(before.stones,world,x,z,sand)
 // Ce lot contient seulement les nouvelles terres et leurs routes.
 for(let i=0;i<attr.count;i++){
  const px=xyz[3*i],pz=xyz[3*i+2]
  // Tout le sol hors raccord commence sous l’eau, y compris les
  // extrémités des caps qui débordent de l’hexagone théorique.
  depth[i]=.44+Math.max(0,xyz[3*i+1]-.18)
  delay[i]=.11+.69*along(px,pz)
 }
 let moving=false
 function restore(){
  if(!moving)return
  xyz.set(source)
  join.restore()
  attr.needsUpdate=true
  moving=false
 }
 function lift(t){
  if(t>=1.42){stones(t);return}
  moving=true
  source.set(xyz)
  for(let i=0;i<attr.count;i++){
   const j=3*i+1
   const u=Math.max(0,Math.min(1,(t-delay[i])/.52))
   xyz[j]=source[j]-depth[i]*(1-u*u*(3-2*u))
  }
  join.apply(t)
  stones(t)
  attr.needsUpdate=true
 }
 function finish(){restore();stones(2)}
 return {along,restore,finish,lift,adjacent,reach}
}
