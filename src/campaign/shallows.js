import * as T from '../../vendor/three.module.min.js'

// Un échantillon de profondeur par centre de case sur un réseau triangulaire,
// sans ajouter de géométrie émergée ni de passe de rendu sur le téléphone.
export function shallows(){
 const size=64,bytes=new Uint8Array(size*size*4)
 const texture=new T.DataTexture(bytes,size,size)
 const uniforms={banks496:{value:texture},tide496:{value:new T.Vector2()}}
 const idOf=({q,r})=>(r+32)*size+q+32
 let born=new Set(),previous=new Set(),start=-100
 let dots=[]
 function reveal(batch,opacity){
  if(batch)dots.push({batch,opacity})
 }
 function reset(){previous.clear();born.clear();start=-100;dots=[]}
 function refresh(cells,selected,clock,animate,land){
  const next=new Set()
  dots=[]
  if(!animate)born.clear()
  bytes.fill(0)
  for(const {q,r} of cells){
   const id=idOf({q,r})
   next.add(id)
   if(!previous.has(id)&&animate){
    if(start!==clock)born.clear()
    born.add(id);start=clock
   }
   bytes[id*4]=born.has(id)?128:255
   bytes[id*4+1]=Number(selected?.q===q&&selected?.r===r)*255
  }
  // Le banc se prolonge sous la côte et la tuile qui va émerger.
  for(const t of land)bytes[4*idOf(t)]=255
  previous=next
  texture.needsUpdate=true
 }
 function tick(clock,visible,paused){
  const age=paused?2:clock-start
  uniforms.tide496.value.set(Number(!!visible),age)
  if(dots.length){
   const u=Math.max(0,Math.min(1,(age-.73)/.54))
   for(const {batch,opacity} of dots)batch.material.opacity=opacity*u*u*(3-2*u)
   if(u===1)dots=[]
  }
 }
 return {uniforms,refresh,tick,reset,reveal,isNew:t=>born.has(idOf(t))}
}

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
  float growth=smoothstep(.68,1.58,tide496.y);
  for(int j=0;j<3;j++){
   vec2 offset=j==0?vec2(1.,0.):(j==1?vec2(0.,1.):third);
   vec2 state=texture2D(banks496,(base+offset+32.5)/64.).rg;
   vec2 v=f-offset;
   float dist=length(vec2(3.46410162*v.x+1.73205081*v.y,3.*v.y));
   float influence=1.-smoothstep(.72,2.99,dist);
   float age=state.x>.75?1.:growth;
   cover+=step(.1,state.x)*age*influence;
   focus+=state.g*(1.-smoothstep(.65,1.82,dist));
  }
  if(cover>.04){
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
   bankLight496=alpha;
   water=mix(water,floorColor,alpha*(1.-.55*dusk));
  }
 }`

export const shelfNight=/*glsl*/`
 // La vague suit le même front que les sommets du terrain. La mousse
 // s’effiloche en deux rides au large, même si les repères sont masqués.
 if(repair496.z<1.9){
  float u=repair496.z;
  vec2 rel=p.xz-repair496.xy;
  float edge=max(abs(rel.x),.8660254*abs(rel.y)+.5*abs(rel.x));
  if(edge<3.45){
   float dist=10.;
   for(int j=0;j<6;j++){
    if(j>=sides496)break;
    dist=min(dist,length(p.xz-coast496[j]));
   }
   float t0=.41+.69*max(0.,dist-1.73205)/reach496;
   float gap=(u-t0)*3.9+.37*(surf.g-.5)+.19*wave+.15*(drift.r-.5);
   float ease=smoothstep(.22,.49,u)*(1.-smoothstep(1.13,1.88,u));
   float wake=ease*(1.-smoothstep(2.04,3.38,edge));
   float white=1.-smoothstep(.015,.205,abs(gap+.12));
   float ripple=1.-smoothstep(0.,.093,abs(gap+.43));
   float wash=1.-smoothstep(.09,.74,abs(gap));
   foam*=1.-(1.-smoothstep(1.78,2.52,edge))*(1.-smoothstep(.72,1.19,u));
   water=mix(water,vec3(.18,.85,.82),wake*wash*.56*(1.-.73*nightMix));
   float lace=(white+.48*ripple+.23*wash)*(.41+.58*foamy+.22*caustic);
   water=mix(water,vec3(.86,1.,.96),clamp(wake*lace,0.,.94)*(1.-.73*nightMix));
  }
 }
 if(tide496.x>.5&&nightMix>.0){
  water+=vec3(.035,.21,.23)*nightMix*bankLight496;
 }`

// Les côtés déjà habités restent soudés à leurs voisins. La distance au
// rivage le plus proche pilote la hauteur du sol, l’écume et la végétation.
export const emergence={
 repair496:{value:new T.Vector3(0,0,4)},
 coast496:{value:Array.from({length:6},()=>new T.Vector2())},
 sides496:{value:0},
 reach496:{value:1}
}
export function raiseCoast(tile,tiles){
 const {x,z,bank}=tile
 const adjacent=tiles.filter(t=>t!==tile&&Math.hypot(t.x-x,t.z-z)<3.5)
 if(!adjacent.length)return
 const attr=bank.geo.attributes.position,xyz=attr.array
 const coast=emergence.coast496.value
 emergence.sides496.value=adjacent.length
 adjacent.forEach((v,i)=>coast[i].set(v.x,v.z))
 function distance(x,z){
  let d=Infinity
  for(const v of adjacent)d=Math.min(d,(x-v.x)**2+(z-v.z)**2)
  return Math.max(0,Math.sqrt(d)-1.73205)
 }
 let reach=1.74
 for(const v of tile.rim)reach=Math.max(reach,distance(v[0],v[2]))
 emergence.reach496.value=reach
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
 return {along,restore,lift}
}
