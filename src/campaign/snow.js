// Neige en coordonnées du paysage. Les deux échelles ont des axes différents,
// les petites formes suivent les grandes, y compris d'une tuile à l'autre.
export const snowLight = `
 float winter475=1.-ice415;
 float cover475=max(winter475*groundFace,deposits.y);
 if(cover475>.001&&world29.y>.007&&(groundFace<.5||(id39.x>-.5&&id39.y<1.5))){
   vec2 q=world29.xz;
   vec3 dx=dFdx(world29),dz=dFdy(world29);
   vec3 face=normalize(cross(dx,dz));
   if(groundFace>.5&&world29.y>.10)face=normalize(mix(face,cliffNormal,smoothstep(.10,.32,world29.y)));
   float up=face.y;
   float flatness=smoothstep(.57,.975,up);
   vec4 bank=texture2D(detail39,mat2(.026,.019,-.017,.041)*q+.69);
   vec4 drift=texture2D(detail39,mat2(.081,-.051,.065,.132)*q+.13*(bank.rg-.5)+.28);
   float relief=1.27*(bank.r-.5)+.59*(drift.r-.5)+.24*(drift.g-.5);
   float shade=0.,lee=0.,packedPath=0.;
   if(groundFace>.5){
     vec2 uv=q*mapUV.x+mapUV.yz;
     shade=1.-texture2D(contactMap,uv).r;
     lee=1.-texture2D(contactMap,uv-normalize(band58.xy)*.22*mapUV.x).r;
     vec2 tracks=texture2D(town310,uv).rg;
     packedPath=max(step(.5,id39.x),smoothstep(.15,.83,max(tracks.r,tracks.g)+.22*(drift.g-.5)));
   }
   float high=smoothstep(.16,.88,world29.y);
   float deposit=.50*relief+.24*shade+.22*lee+.26*high-.15*packedPath;
   // Une bourrasque charge le versant sous le vent. Dès le redoux, les
   // faces au soleil et les chemins se dégagent avant les creux abrités.
   float shelter=dot(normalize(band58.xy),face.xz);
   float carried=deposits.w*deposits.y*(.18*(frontWet(q,seconds)-.61)+.14*shelter);
   float exposure=(1.-nightMix)*(1.-.72*cloudMix)*(1.-shade)*(.48+.32*rainSun*face.x);
   float retreat=cover475*(1.-cover475)*(.67*exposure+.43*packedPath-.37*lee);
   float melt=cover475+clamp(deposit+carried,-.31,.38)-retreat;
   float powder=smoothstep(.40,.68,melt)*flatness*smoothstep(.007,.062,world29.y);
   // Le vent découvre les dalles exposées, la neige reste à l'abri des ressauts.
   float scour=.31*face.x-.18*face.z+.43*relief+.24*(drift.b-.5);
   float exposed=high*groundFace*smoothstep(-.16,.19,scour+1.23*(1.-up));
   powder*=1.-exposed*(terrainRegion>2.5?.92:.72);
   if(terrainRegion>2.5){
     float mesa=groundFace*smoothstep(.22,.60,world29.y);
     powder*=1.-mesa*(.44+.5*smoothstep(-.17,.09,scour+1.-up));
   }
   float sun=clamp(sunPower*(1.-cloudMix)*1.24,0.,1.);
   float warmth=clamp(.24+.44*sun+relief-.67*shade-.17*high,0.,1.);
   vec3 snow=mix(vec3(.57,.687,.801),vec3(.864,.868,.826),warmth);
   snow+=vec3(.14,.047,-.076)*dusk*(1.-shade);
   snow*=1.-.52*shade+.16*lee-.17*packedPath;
   // Une frange humide accompagne le retrait du manteau.
   float wet=smoothstep(.17,.43,melt)*(1.-smoothstep(.43,.64,melt))*groundFace;
   outgoingLight*=1.-.18*wet*flatness;
   float closeUp=1.-smoothstep(.005,.019,max(length(dx),length(dz)));
   if(closeUp>.001&&groundFace>.5){
     vec4 grain=texture2D(detail39,q*.41+.14*drift.rg);
     float crystals=smoothstep(.81,.985,grain.a)*smoothstep(.54,.79,grain.b);
     float twinkle=smoothstep(.62,1.,sin(seconds*2.7+grain.g*35.));
     snow+=closeUp*((grain.b-.5)*.043+.36*twinkle*crystals*sun*(1.-shade));
     float grass=smoothstep(.71,.91,grain.g)*smoothstep(.24,.54,-relief)*(1.-deposits.y);
     snow=mix(snow,vec3(.38,.345,.19),grass*.75*(1.-packedPath));
   }
   snow*=mix(vec3(1.),vec3(.134,.189,.285),nightMix);
   outgoingLight=mix(outgoingLight,snow,powder*(.79-.28*packedPath-.17*shade));
 }
`
