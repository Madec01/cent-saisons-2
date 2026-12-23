import * as T from '../../vendor/three.module.min.js'

// Le fragment de mer reconstruit sa case axiale. Un seul texel par case,
// sans ajouter de géométrie émergée ni de passe de rendu sur le téléphone.
export function shallows(){
 const size=64,bytes=new Uint8Array(size*size*4)
 const texture=new T.DataTexture(bytes,size,size)
 const uniforms={banks496:{value:texture},tide496:{value:new T.Vector2()}}
 let born=new Set(),previous=new Set(),start=-100
 function reset(){previous.clear();born.clear();start=-100}
 function refresh(cells,selected,clock,animate){
  const next=new Set()
  bytes.fill(0)
  for(const {q,r} of cells){
   const id=(r+32)*size+q+32
   next.add(id)
   if(!previous.has(id)&&animate){
    if(start!==clock)born.clear()
    born.add(id);start=clock
   }
   bytes[id*4]=born.has(id)?128:255
   bytes[id*4+1]=Number(selected?.q===q&&selected?.r===r)*255
  }
  previous=next
  texture.needsUpdate=true
 }
 function tick(clock,visible,paused){
  uniforms.tide496.value.set(Number(!!visible),paused?2:clock-start)
 }
 return {uniforms,refresh,tick,reset}
}

// Le sable se voit par transparence sous les reflets. Le léger décalage
// du fond suit la direction du regard et les rides à la surface de l’eau.
export const shelfShader=/*glsl*/`
 if(tide496.x>.5){
  vec2 axial=vec2(p.x*.288675135-p.z/6.,p.z/3.);
  vec3 hex=vec3(axial,-axial.x-axial.y);
  vec3 id=floor(hex+.5),delta=abs(id-hex);
  if(delta.x>delta.y&&delta.x>delta.z)id.x=-id.y-id.z;
  else if(delta.y>delta.z)id.y=-id.x-id.z;
  vec2 cellUV=(id.xy+32.5)/64.;
  vec2 state=texture2D(banks496,cellUV).rg;
  if(state.x>.1){
   float age=state.x>.75?1.:smoothstep(.26,1.04,tide496.y);
   vec2 local=p.xz-vec2(3.46410162*id.x+1.73205081*id.y,3.*id.y);
   vec2 bottom=local-.065*shoreDir+.039*(surf.rg-.5)+.013*vec2(wave,w);
   vec2 st=p.xz+(bottom-local);
   vec4 sand=texture2D(detail39,st*.179);
   vec4 stone=texture2D(detail39,st*.078+vec2(.31,.53));
   float hexDist=max(abs(bottom.x),abs(bottom.y)*.8660254+abs(bottom.x)*.5);
   float edge=mix(length(bottom),hexDist,.39)+.69*(sand.r-.5)+.17*(sand.g-.5);
   float height=.82-.38*edge+.41*(stone.r-.5)+.24*(sand.g-.5);
   float shelf=(1.-smoothstep(1.22,1.68,edge))*(1.-smoothstep(1.56,1.71,hexDist));
   float reveal=smoothstep(.08,.84,age-.16*edge+.08*wave);
   float alpha=shelf*reveal*(.66+.23*state.g);
   vec3 floorColor=mix(vec3(.09,.62,.59),vec3(.76,.85,.61),smoothstep(.11,.72,height));
   // Dalles de schiste et petits herbiers dans le sable.
   float foliage496=stone.g+.24*(sand.r-.5);
   float weed=smoothstep(.59,.72,foliage496)*smoothstep(.27,.62,sand.b);
   floorColor=mix(floorColor,vec3(.065,.48,.395),weed*.83);
   vec2 rockUV=st*3.3;
   vec2 rockCell=floor(rockUV);
   vec3 grain=texture2D(detail39,(rockCell+.5)/256.).rgb;
   vec2 rock=fract(rockUV)-.5+(grain.xy-.5)*.24;
   float radius=length(rock*vec2(.88,1.3));
   float pebble=(1.-smoothstep(.24,.35,radius))*smoothstep(.61,.71,grain.b);
   floorColor=mix(floorColor,vec3(.26,.56,.52)+.13*sign(-rock.x-rock.y),pebble);
   floorColor+=.055*(sand.b-.5)+vec3(.085,.123,.09)*caustic;
   floorColor+=.048*sin(22.*height+wave*.54)*smoothstep(.4,.8,sand.r);
   bankLight496=alpha;
   water=mix(water,floorColor,alpha*(1.-.55*dusk));
  }
 }`

export const shelfNight=/*glsl*/`
 // Écume chassée par le rivage qui se soulève.
 if(tide496.x>.5&&repair496.z<1.1){
  float u=repair496.z;
  vec2 d=abs(p.xz-repair496.xy);
  float dist=max(d.x,.8660254*d.y+.5*d.x)+.13*(surf.g-.5)+.043*wave;
  float crest=1.-smoothstep(.0,.17,abs(dist-1.42-.86*u));
  float wake=crest*smoothstep(.15,.43,u)*(1.-smoothstep(.48,1.1,u));
  water=mix(water,vec3(.76,.99,.91),wake*(.22+.56*caustic)*(1.-.72*nightMix));
 }
 if(tide496.x>.5&&nightMix>.0){
  water+=vec3(.035,.21,.23)*nightMix*bankLight496;
 }`
