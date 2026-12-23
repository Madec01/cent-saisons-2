import * as T from '../../vendor/three.module.min.js'

// Le rouge code la progression du relief. Zéro est la pleine mer, 255 un
// banc stabilisé. Chaque case conserve son départ, même après une autre pose.
const riseDelay=.61,riseTime=1.67
const clamp=x=>Math.max(0,Math.min(1,x))
const idOf=({q,r})=>(r+32)*64+q+32
const maxWaves=4,waveLife=3.35
export function shallows(){
 const bytes=new Uint8Array(64*64*4)
 const texture=new T.DataTexture(bytes,64,64)
 const uniforms={
  banks496:{value:texture},tide496:{value:new T.Vector2()},
  wakes496:{value:Array.from({length:maxWaves},()=>new T.Vector4())},
  shores496:{value:Array.from({length:maxWaves*6},()=>new T.Vector2())},
  waveCount496:{value:0}
 }
 const rising=new Map(),known=new Set(),waves=[],dots=[]
 function reset(){
  rising.clear();known.clear();dots.length=0;waves.length=0
  uniforms.waveCount496.value=0
 }
 function refresh(cells,selected,clock,animate,land,origin){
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
   bytes[i+1]=Number(selected?.q===cell.q&&selected?.r===cell.r)*255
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
 function launch(clock,tile,{adjacent,reach}){
  if(waves.length===maxWaves)waves.shift()
  waves.push({start:clock,x:tile.x,z:tile.z,reach,shore:adjacent.map(t=>[t.x,t.z])})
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
   uniforms.wakes496.value[i].set(w.x,w.z,clock-w.start,w.reach)
   for(let j=0;j<6;j++)uniforms.shores496.value[6*i+j].set(...(w.shore[j]||w.shore[0]))
  }
 }
 return {uniforms,refresh,tick,reset,markers,launch}
}

export const wakeUniforms=/*glsl*/`
 uniform vec4 wakes496[${maxWaves}];
 uniform vec2 shores496[${maxWaves*6}];
 uniform int waveCount496;
`

// Le sable se voit par transparence sous les reflets. Le léger décalage
// du fond suit la direction du regard et les rides à la surface de l’eau.
export const shelfShader=/*glsl*/`
 if(tide496.x>.5){
  // Les trois sommets du triangle qui contient le fragment. Les contributions
  // s’éteignent à 3 unités (hauteur du triangle), avant le triangle suivant.
  vec2 st=p.xz-.065*shoreDir+.039*(surf.rg-.5)+.013*vec2(wave,w);
  vec2 axial=vec2(st.x*.288675135-st.y/6.,st.y/3.);
  vec2 base=floor(axial),f=fract(axial);
  vec2 third=vec2(step(1.,f.x+f.y));
  float cover=0.,focus=0.;
  float sinking=0.;
  for(int j=0;j<3;j++){
   vec2 offset=j==0?vec2(1.,0.):(j==1?vec2(0.,1.):third);
   vec4 state=texture2D(banks496,(base+offset+32.5)/64.);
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
   focus+=state.g*(1.-smoothstep(.65,1.82,dist));
  }
  if(cover>.04){
   float deep=min(1.,sinking);
   st-=deep*(.41*shoreDir+.073*(surf.rg-.5));
   vec4 sand=texture2D(detail39,st*.179);
   vec4 stone=texture2D(detail39,st*.078+vec2(.31,.53));
   float depth496=cover+.39*(sand.r-.5)+.24*(stone.r-.5)+.085*(sand.g-.5);
   float shelf=smoothstep(.19,.87,depth496)*smoothstep(.04,.31,cover);
   float height=.11+.36*min(1.,cover)+.62*(stone.r-.5)+.41*(sand.g-.5)+.19*(sand.r-.5);
   float alpha=shelf*(.62+.23*focus);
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
   bankLight496=alpha;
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
   foam*=1.-(1.-smoothstep(1.78,2.52,radius))*(1.-smoothstep(.72,1.19,u));
   water=mix(water,vec3(.18,.85,.82),wake*wash*.56*(1.-.73*nightMix));
   float lace=(white+.48*ripple+.23*wash)*(.41+.58*foamy+.22*caustic);
   water=mix(water,vec3(.86,1.,.96),clamp(wake*lace*(1.-.32*seaward),0.,.94)*(1.-.73*nightMix));
  }
 }
 if(tide496.x>.5&&nightMix>.0){
  water+=vec3(.035,.21,.23)*nightMix*bankLight496;
 }`

// Les côtés déjà habités restent soudés à leurs voisins. La distance au
// rivage le plus proche pilote la hauteur du sol, l’écume et la végétation.
export const emergence={repair496:{value:new T.Vector3(0,0,4)}}
export function raiseCoast(tile,tiles){
 const {x,z,bank}=tile
 const adjacent=tiles.filter(t=>t!==tile&&Math.hypot(t.x-x,t.z-z)<3.5)
 if(!adjacent.length)return
 const attr=bank.geo.attributes.position,xyz=attr.array
 function distance(x,z){
  let d=Infinity
  for(const v of adjacent)d=Math.min(d,(x-v.x)**2+(z-v.z)**2)
  return Math.max(0,Math.sqrt(d)-1.73205)
 }
 let reach=1.74
 for(const v of tile.rim)reach=Math.max(reach,distance(v[0],v[2]))
 const depth=new Float32Array(attr.count),delay=new Float32Array(attr.count)
 const source=new Float32Array(attr.count)
 const along=(x,z)=>Math.min(1,distance(x,z)/reach)
 // Ce lot contient exactement la nouvelle tuile, y compris les routes.
 for(let i=0;i<attr.count;i++){
  const px=xyz[3*i],pz=xyz[3*i+2]
  const d=distance(px,pz)
  // Aux deux bouts d’un côté commun, le rayon est plus grand qu’au
  // milieu. Immobiliser toute la jonction, même aux sommets du polygone.
  let seam=1
  for(const v of adjacent){
   const projection=((px-x)*(v.x-x)+(pz-z)*(v.z-z))/3.46410162
   seam=Math.min(seam,Math.max(0,(1.731-projection)/.21))
  }
  depth[i]=seam*Math.min(1,d/.34)*(.44+Math.max(0,xyz[3*i+1]-.18))
  delay[i]=.11+.69*along(px,pz)
 }
 let moving=false
 function restore(){
  if(!moving)return
  for(let i=0;i<attr.count;i++)xyz[3*i+1]=source[i]
  attr.needsUpdate=true
  moving=false
 }
 function lift(t){
  if(t>=1.32)return
  moving=true
  for(let i=0;i<attr.count;i++){
   const j=3*i+1
   source[i]=xyz[j]
   const u=Math.max(0,Math.min(1,(t-delay[i])/.52))
   xyz[j]=source[i]-depth[i]*(1-u*u*(3-2*u))
  }
  attr.needsUpdate=true
 }
 return {along,restore,lift,adjacent,reach}
}
