import {portraitLens} from './campaign/photo-focus.js'
import {wonder} from './campaign/afterglow.js'
import {patience,crossing} from './campaign/squall-life.js'
import {catchment} from './campaign/runoff.js'
import {valleyMist} from './campaign/valley-mist.js'
import {springBed,edgeHeight} from './campaign/springs.js'
import {mountainGrove,footing} from './campaign/alpine.js'
import {darkroom,crop as photoCrop} from './campaign/photography.js'
import {acousticSpace,acoustics} from './campaign/air-and-stone.js'
import {regionalEar} from './campaign/regional-ear.js'
import {landing as landingSound,growthAnswer,closure} from './campaign/land-sounds.js'
import {closeFoley} from './campaign/close-foley.js'
import {activity,watch as watchAt,harbourPeriod,greeting,glance} from './campaign/daily.js'
import {response,celebration,gust as lifeGust} from './campaign/life-wave.js'
import {vigour} from './campaign/living-land.js'
import {vitality} from './campaign/vitality.js'
import {growth,cultivate,registerLand,shoreLife,shoreNames} from './campaign/living-land.js'
import {prepareRefuges,registerRefuges,dressRefuge,highLife,visitorNames} from './campaign/refuges.js'
import {vitalityLens} from './campaign/vital-lens.js'
import {stampResult,cardEdition} from './campaign/impressions.js'
import {promisedSite} from './campaign/landscapes.js'
import {seedResonance} from './campaign/resonance.js'
import {shelter,shelterCode,heart,festivities,finaleFor} from './campaign/shorelight.js'
import {snowTracks} from './campaign/snow-tracks.js'
import {sunShafts,climateBand,localCover,dampSoil,snowDepth,frontGLSL,windPulse,windPulseGLSL} from './campaign/weather-front.js'
import {snowLight} from './campaign/snow.js'
import {bindAlbum,keepPhoto} from './campaign/album.js'
import {coastalModels,distanceModel} from './campaign/distance.js'
import {dismissOnBackdrop} from './campaign/dismiss.js'
import {guideHidden,canTeach,teaching} from './campaign/lessons.js'
import {resumeGuide,teach,confirmHarmonyLesson,preferThread,manual,guidePanel,nightHint,firstGesture,clearGesture,observationHint} from './campaign/tutorial.js'
import {sapGLSL,sapVisible} from './campaign/roots.js'
import {tempest,tideLight} from './campaign/storm.js'
import {sowing,firstDrift,touchWater} from './campaign/seeds.js'
import {anchoring} from './campaign/anchoring.js'
import {grove,memoryTree} from './campaign/memory-tree.js'
import {beachCover} from './campaign/beach.js'
import {frameIsland,buildPitch,viewpoints,lookout,tiltGesture} from './campaign/camera.js'
import {furrows,clearing,strand,bankside,dryCover} from './campaign/landscape.js'
import {immersion,miniatures} from './campaign/immersion.js'
import {lens as focusLens,seaDome,crossingStage,surfUniforms,surfShader,handover} from './campaign/arrival.js'
import {opalBuilding,localHome,buildOpal} from './campaign/opal-homes.js'
import {isOpal,isWind} from './campaign/regions.js'
import {windLife} from './campaign/wind-life.js'
import {isGorge,gorgeNames,gorgeGrass,gorgeSoils,gorgeForecast,gorgeCap,gorgeCliff,mesas,gorgeGrade,gorgeSurface,gorgeHabitat} from './campaign/gorge-land.js'
import {registerGorge,gorgeBuilding,gorgeCrops,saffron} from './campaign/gorge-models.js'
import {windModels} from './campaign/wind-models.js'
import {registerWind,windNames,windGrass,windSoils,windBuilding,windForecast,karst,windSurface,windHabitat,rice,riceHeight} from './campaign/wind-land.js'
import {registerOpal,graniteRelief,headland,cliffProfile,cliffColors,opalGrass,opalSoils,opalSurface,bocage} from './campaign/opal-land.js'
import {planHarbour,streamBed,streamWidth,slipway,harbourBed} from './campaign/waterfront.js'
import {shallows,shoreTime,wakeUniforms,shelfShader,shelfNight,raiseCoast,emergence,rememberCoast,blendDepth} from './campaign/shallows.js'
import {frostFlight} from './campaign/frost.js'
import {seasonWave} from './campaign/season-wave.js'
import {seasonHUD,targetsFor} from './campaign/cycle-ui.js'
import {bloomArt} from './campaign/seasonal-art.js'
import {developer} from './campaign/developer.js'
import {skyControls} from './campaign/sky.js'
import {roaming} from './campaign/roaming.js'
import {companions} from './campaign/companions.js'
import {enchantment} from './campaign/enchantment.js'
import {blueHouse,gardens} from './campaign/house.js'
import {inspectLock} from './campaign/lock-panel.js'
import {locks} from './campaign/locks.js'
import {treasure} from './campaign/treasure.js'
import {monument} from './campaign/monuments.js'
import {placeRelics,shape as opalShape} from './campaign/relic-view.js'
import {rotation,seasonalMusic,flightMusic,regionalMusic} from './campaign/music.js'
import {closeMix,ambiencePlayer,reliefMix,locate} from './campaign/soundscape.js'
import {landmarks} from './landmarks.js'
import {celebrate} from './village/celebrations.js'
import {notebook} from './campaign/notebook.js'
import {transmission} from './campaign/bequest.js'
import {landscapeGoal} from './campaign/harmony.js'
import {voyage,takeoffTime,awakeningTime,awakeningFrame,postcard} from './campaign/voyage.js'
import {smallCraft,waterline} from './campaign/coasters.js'
import {sailboat} from './campaign/expedition-boat.js'
import {marineModels} from './campaign/marine-models.js'
import {seaLane} from './campaign/marine.js'
import {planLandscapes,paintSite,moorBoats,localScenery} from './campaign/scenic-art.js'
import {planRavines,carveValleys,incision,strata,weatherRock,dryPasses,dryCut} from './campaign/ravines.js'
import {watershed} from './campaign/watershed.js'
import {linkVillages,trailNodes,countryBend} from './campaign/trails.js'
import {makeToken,waterPreview} from './campaign/token.js'
import {observeSky} from './campaign/wonders.js'
import {wonderBook} from './campaign/wonder-book.js'
import {naturalist} from './campaign/nature.js'
import {species as fieldSpecies,dialMinute,inSeasonAndTime} from './campaign/nature-data.js'
import { Campaign,chapter } from './campaign/chapter.js'
import {travellerUI} from './campaign/traveller-ui.js'
import {travellerScene} from './campaign/traveller-scene.js'
import { campaignUI } from './campaign/interface.js'
import * as T from '../vendor/three.module.min.js';
import {groundCache,storeSector,reuseSector,indexShore,localShore,faceNormals} from './campaign/ground-cache.js'
import {qualityWindow,protectGraphics} from './campaign/graphics-health.js'
import { opening,islandSeconds,transition as approachSeconds,titleProgress } from './campaign/opening.js'
import {memoryFrame} from './campaign/remembrance.js'
import { titleIsland,rememberedIsland } from './campaign/title-island.js'
import {shelters,findCover,breakers} from './village/squall.js'
import {neighbours,registerHomes} from './village/neighbours.js'
import {riverside} from './village/banks.js'
import {passages,reflectionsOfSky,skyGLSL,migration,registerBirds} from './campaign/omens.js'
import { villageLife } from './village/daily.js';
const asset = path => new URL('../assets/'+path,import.meta.url).href
function reportLoad(detail){
 document.dispatchEvent(new CustomEvent('island-load',{detail}))
 // Donner une image à la barre avant chaque étape synchrone coûteuse.
 if(opening.phase==='loading')return new Promise(resolve=>setTimeout(resolve,16))
}
await reportLoad('Préparation du paysage')
async function readAsset(path){
 const r=await fetch(asset(path))
 if(!r.ok)throw Error('Ressource introuvable '+path)
 return r.json()
}
const [models,clips]=await Promise.all([readAsset('models/models.json'),readAsset('audio/sfx/credits.json')]).catch(error=>{
 const notice=document.createElement('p')
 notice.textContent='Les ressources du village ne sont pas accessibles. Ouvre le jeu depuis son serveur web et recharge la page.'
 document.querySelector('main').replaceChildren(notice)
 throw error
})
import {Board} from './game/board.js';
import {apply,preview} from './game/rules.js';
import {key,parse,DIRS} from './game/hex.js';
import {SEASONS} from './data/tiles.js';
const $=id=>document.getElementById(id),cv=document.querySelector('canvas'),dialog=document.querySelector('dialog');
dismissOnBackdrop()
$('help').onclick=()=>dialog.showModal();
const {sqrt,cos,sin,abs,min,max,hypot,floor,PI}=Math,A=sqrt(3),D=2*A;
const keys=['rock','forest','hamlet','meadow','water','field','hill'],names=['Montagne','Forêt','Hameau','Prairie','Eau','Champ','Colline'];
const icons=[
'<path fill="#688294" d="M1 31 16 7 28 31"/><path fill="#49566a" d="M10 31 28 2 46 31"/><path fill="#fff" d="M19 16 28 2 36 15 28 11 25 16"/>',
'<path fill="#79513c" d="M20 18h6v15h-6z"/><path fill="#63a455" d="M0 29 12 6 24 29M24 28 35 6 46 28"/><path fill="#225747" d="M9 29 23 0 37 29"/>',
'<path fill="#f3cf92" d="M7 16 23 4 39 16V31H7"/><path fill="#bb5033" d="M1 18 23 0 45 18H36L23 9 10 18"/><path fill="#774535" d="M19 20h8v11h-8z"/>',
'<path fill="#85b658" d="M0 31Q15 0 46 31"/><circle fill="#ffdb57" cx="30" cy="8" r="6"/><path fill="#52894a" d="M7 31Q31 7 46 31"/>',
'<path fill="#439bbe" d="M23 0Q49 32 23 33Q-3 32 23 0"/><path fill="none" stroke="#a9f5fc" stroke-width="3" d="M17 20Q13 26 23 28"/>',
'<path fill="#dea042" d="M0 23 22 9 46 22 23 34"/><path stroke="#ffe185" stroke-width="3" d="M7 20 29 31M13 16 35 27M20 12 42 23"/>','<path fill="#9bb84f" d="M1 30 Q14 -12 34 30"/><path fill="#488653" d="M8 30 Q32 -3 45 30Z"/>'];
keys.push('marsh','heath','sand','orchard','meadow')
names.push('Marais','Lande','Plage','Verger','Pâturage')
icons.push(
 '<ellipse cx="22" cy="27" rx="21" ry="6" fill="#418a92"/><path d="M17 27V9m8 18V5m7 22-1-11M18 27l-8-10m16 10 11-14" stroke="#718537" stroke-width="2"/><path d="M17 12V6m8 1V2m6 15v-6" stroke="#865027" stroke-width="4" stroke-linecap="round"/>',
 '<path fill="#74913c" d="M2 32Q8 6 22 17T44 32"/><g fill="#9750a0"><circle cx="13" cy="17" r="7"/><circle cx="23" cy="10" r="8"/><circle cx="32" cy="18" r="8"/></g><circle cx="22" cy="21" r="7" fill="#cc80b9"/>',
 '<circle cx="32" cy="10" r="8" fill="#edb64b"/><path d="M1 23Q12 5 38 25L44 33H1" fill="#e1ae60"/><path d="M2 26Q14 33 23 25T44 22V33H2" fill="#4aabb8"/>',
 '<path stroke="#885330" stroke-width="5" d="M23 18V33"/><circle fill="#58883b" cx="23" cy="14" r="14"/><path fill="#e44b2e" d="M12 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0M22 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M25 21a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/>',
 '<path stroke="#5b4235" stroke-width="4" d="M13 18v13m14-13v13"/><ellipse fill="#d2c49c" cx="20" cy="16" rx="17" ry="11"/><circle fill="#fffdf3" cx="14" cy="13" r="9"/><circle fill="#fffdf3" cx="23" cy="11" r="10"/><ellipse fill="#534638" cx="34" cy="16" rx="8" ry="9"/><circle fill="white" cx="36" cy="14" r="2"/>')
// Icône réservée à l’indice des ruines de départ.
names.push('Ruines')
icons.push('<path fill="#927e64" d="M5 32V9H16V2H24V15H33V9H40V32H29V22Q22 13 16 22V32Z"/><path stroke="#d7bb8e" d="M6 17H17M29 22H40M10 24H16M16 9H24"/>')
await opening.beforeGraphics
await reportLoad('Préparation de la lumière')
let ren;
try{ren=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true})}catch(e){$('label').textContent='WebGL 2 requis · ouvrir dans Chrome avec accélération graphique.';throw e}
const wave=seasonWave(ren)
ren.setPixelRatio(min(devicePixelRatio,2));ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
let scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,140),sun=new T.DirectionalLight(0xffedcb,2.1);
scene.add(new T.HemisphereLight(0xfffaff,0xbac6ce,1.79),sun);sun.position.set(-11,18,8);sun.castShadow=true;const shadowSize=matchMedia("(pointer:coarse)").matches?1024:1536;sun.shadow.mapSize.set(shadowSize,shadowSize);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.1,far:65});sun.shadow.normalBias=.018;sun.shadow.bias=-.0002;
let sea=new T.Mesh(new T.PlaneGeometry(220,220),new T.ShaderMaterial({vertexShader:`
 varying vec3 p;
 varying vec2 uvSky;
 void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  uvSky=gl_Position.xy/gl_Position.w;
 }`}))
sea.renderOrder=3;sea.rotation.x=-PI/2;sea.position.y=-.035;scene.add(sea)
const encounters=passages(),skyReflection=reflectionsOfSky(sea)
let passing
const palette=new Map();
function rgb(h){if(!palette.has(h))palette.set(h,new T.Color('#'+h));return palette.get(h)}
function geometry(P,C,terrain=false){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(P,3))
 g.setAttribute('color',new T.Float32BufferAttribute(C,3))
 if(terrain)g.setAttribute('normal',new T.BufferAttribute(faceNormals(g.attributes.position.array),3))
 else g.computeVertexNormals()
 return g
}
Object.assign(models,landmarks,windModels)
const lib={};for(const [id,parts] of Object.entries(models)){let p=[],c=[];for(let [h,verts] of parts){p.push(...verts);let col=rgb(h);for(let i=0;i<verts.length;i+=3)c.push(col.r,col.g,col.b)}lib[id]=geometry(p,c)}
await reportLoad('Création des villages')
const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:1,side:T.DoubleSide});
let world=new T.Group(),grid=new T.Group(),targets=[],p=[],c=[],instances={},tileList,season;
scene.add(world,grid);
function clear(g){for(let o of [...g.children]){if(o.isInstancedMesh){o.userData.view34?.dispose();o.userData.far34?.dispose();o.dispose()}else o.geometry.dispose();if(o.material!==solid&&o.material!==straw&&o.material!==foliage)o.material.dispose();g.remove(o)}}
function mesh(g,cast=true){let m=new T.Mesh(g,solid);m.castShadow=cast;m.receiveShadow=true;world.add(m)}
function tri(a,b,d,h){p.push(a[0],a[1],a[2],b[0],b[1],b[2],d[0],d[1],d[2]);let col=rgb(h);for(let i=0;i<3;i++)c.push(col.r,col.g,col.b)}
function quad(a,b,d,e,h){tri(a,b,d,h);tri(a,d,e,h)}
// Plan d'usure en coordonnées monde. R = terre battue, V = pavés, B = jardins.
const plan310=document.createElement('canvas')
plan310.width=plan310.height=1536
const brush310=plan310.getContext('2d'),town310=new T.CanvasTexture(plan310)
town310.flipY=false
function resetPlan310(){
 const b=brush310
 b.resetTransform()
 b.globalCompositeOperation='source-over';b.fillStyle='black';b.fillRect(0,0,1536,1536)
 const {x,y,z}=mapUV.value
 b.setTransform(x*1536,0,0,x*1536,y*1536,z*1536)
 b.globalCompositeOperation='lighter';b.lineCap=b.lineJoin='round'
 town310.needsUpdate=true
}
function stain310(x,z,w,d,a,pave=false){
 const b=brush310
 b.save();b.translate(x,z);b.rotate(-a);b.scale(w,d)
 let g=b.createRadialGradient(0,0,0,0,0,1)
 g.addColorStop(0,pave?'#98ff00':'#ff0048')
 g.addColorStop(.58,pave?'#66f500':'#b20058')
 g.addColorStop(1,'#000000')
 b.fillStyle=g;b.fillRect(-1,-1,2,2);b.restore()
}
function trace310(nodes,width,paved){
 const b=brush310
 b.beginPath()
 for(let p of nodes)b.lineTo(p.x,p.z)
 for(let [w,v] of [[4.5,31],[3.3,55],[2.5,72],[1.84,75]]){
  b.lineWidth=w*width
  b.strokeStyle='rgb('+v+','+(paved?v*.57:0)+',0)';b.stroke()
 }
}
const contactSheet=document.createElement('canvas')
contactSheet.width=contactSheet.height=1536
const ink=contactSheet.getContext('2d'),shadowField=new T.CanvasTexture(contactSheet)
shadowField.flipY=false
const contactPower={value:.83},texturePower={value:.76}
// Carte de matière périodique. Les quatre bandes passent par les mipmaps du GPU.
const vista39={value:0}
const detail39=(()=>{
 const N=256,data=new Uint8Array(N*N*4)
 function octave(x,y,n){
  let a=x*n/N,b=y*n/N,i=floor(a),j=floor(b),u=smooth01(a-i),v=smooth01(b-j)
  const at=(s,t)=>rnd(s%n+n*4,t%n)
  return (1-v)*((1-u)*at(i,j)+u*at(i+1,j))+v*((1-u)*at(i,j+1)+u*at(i+1,j+1))
 }
 for(let y=0,k=0;y<N;y++)for(let x=0;x<N;x++){
  data[k++]=255*(.67*octave(x,y,5)+.33*octave(x,y,12))
  data[k++]=255*(.62*octave(x,y,24)+.38*octave(x,y,50))
  data[k++]=255*(.69*octave(x,y,93)+.31*rnd(x,y))
  data[k++]=255*rnd(y+77,x+1243)
 }
 const tex=new T.DataTexture(data,N,N)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true
 return {value:tex}
})()
function imprint(id,x,z,k,r){
 const house=/^(MaisonGorge|MaisonVent|MaisonEncre|MaisonSel|MaisonCap|Bretonne|Chalet|Longere|Colombages|Pecheur|Alpage|Brique|Cidrerie|Observatoire|Chateau|Eglise|Phare|Moulin|Ferme|Auberge|Etal|Halle310|Puits|Fontaine|Tour|Ruines|Bergerie|Lavoir|Chantier)/.test(id)
 const tree=/^(Bois35|Sakura|Pommier|Peuplier|Saule|Couronne|Sapin|Meleze|Oak|Birch|Haie|Ajonc|Bruyere)/.test(id)
 const rock=/^(MousseVent|GaletsVent|Roc|Bloc39|Aiguille39|Menhir|Ruche|Muret310|Banc310|Tonneaux310|Jardin|Abreuvoir|Cagette|Charrette|Souche35|Piquet37|Ecueil)/.test(id)
 if(!house&&!tree&&!rock)return
 const g=lib[id]
 if(!g.boundingBox)g.computeBoundingBox()
 const {min:a,max:b}=g.boundingBox
 if(!g.attributes.uv){
  const u=new Float32Array(g.attributes.position.count*2)
  for(let i=0;i<u.length;i+=2){
    u[i]=house?1:rock?2:3
    u[i+1]=(g.attributes.position.getY(i/2)-a.y)/max(.001,b.y-a.y)
  }
  g.setAttribute('uv',new T.BufferAttribute(u,2))
 }
 const w=(b.x-a.x)*24*k,h=(b.z-a.z)*24*k
 ink.save();ink.translate(768+48*x,768+48*z);ink.rotate(-r)
 // Rouge : ombre de contact inchangée. Vert et bleu : feuillage et bâti,
 // renvoyés dans l'eau sans ajouter de texture ni de rendu miroir.
 const tint=tree?'0,211,0':house?'0,0,211':'0,0,0'
 function bloom(w,h,o){
  ink.save();ink.scale(max(1,w),max(1,h))
  let grad=ink.createRadialGradient(0,0,0,0,0,1)
  for(const [u,a] of [[0,o],[.4,.51*o],[1,0]])grad.addColorStop(u,'rgba('+tint+','+a+')')
  ink.fillStyle=grad;ink.fillRect(-1,-1,2,2);ink.restore()
 }
 if(tree){bloom(w*1.94,h*1.94,.47);bloom(w*.76,h*.76,.87)}
 else{
  ink.translate((b.x+a.x)*24*k,(b.z+a.z)*24*k)
  bloom(w*2.38,h*2.38,.76)
  if(house){
   ink.fillStyle='rgba('+tint+',.19)'
   for(let f=.57;f<=1.36;f+=.092)ink.fillRect(-w*f,-h*f,w*2*f,h*2*f)
  }else bloom(w*1.26,h*1.26,.78)
 }
 ink.restore()
}
function habitat(x,z){
 return noise(.52*x+11.31,.52*z+4.4)+.44*noise(1.34*x,1.34*z)
}
const sky=scene.children.find(o=>o.isHemisphereLight)
const breeze={value:1},blush={value:0},tint={value:new T.Color()},sunSide={value:1}
let paths28=[],walkers=[],chimneys=[],mist,autoSun=false,solar=9
// À la fermeture du métier, une onde de vent parcourt les cultures et la canopée.
const loomGust={value:new T.Vector3(-100,0,0)}
const squall={value:0}
const windCode=windPulseGLSL+`uniform float gust,squall;
uniform vec3 loomGust;
float windAt(vec2 q,float t){
 float loomTime=(t-loomGust.x)*.36;
 float pulse=0.;
 if(loomTime>=0.&&loomTime<=1.){
   float d=abs(q.x-mix(loomGust.y,loomGust.z,loomTime));
   pulse=1.-smoothstep(.6,4.,d);
 }
 // Même rafale pour les cimes, les voiles et les lanternes.
 return gust*(windPulse(q,t,squall)+pulse);}`
function gustAt(x,z,t){
 return breeze.value*windPulse(band58.value,x,z,t,weatherNow.storm)
}
const plumeGeo=new T.PlaneGeometry(1,1)
const plumeMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{dusk:blush},vertexShader:`
varying vec2 coord;varying float fade;
void main(){
 coord=uv-.5;
 vec4 pos=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
 pos.xy+=position.xy*instanceMatrix[0].x;
 fade=instanceMatrix[1].y;
 gl_Position=projectionMatrix*pos;}`,fragmentShader:`
varying vec2 coord;varying float fade;uniform float dusk;
void main(){float a=1.-smoothstep(.06,.5,length(coord));gl_FragColor=vec4(mix(vec3(.96,.92,.84),vec3(.92,.66,.54),dusk),fade*a);}`})
const puffMatrix=new T.Matrix4()
let tracks=[],previousFauna=[],previousSteps=[]
function buildLife(){
 if(mist){mist.dispose();mist=null}
 if(chimneys.length){mist=new T.InstancedMesh(plumeGeo,plumeMat,chimneys.length*10);mist.frustumCulled=false;live.add(mist)}
 let junctions=new Map()
 for(let path of paths28){
 for(let [i,p] of path.entries()){
 p.links=[]
 if(i){path[i-1].links.push(p);p.links.push(path[i-1])}
 let ix=floor(p.x*8),iz=floor(p.z*8)
 for(let j=ix-1;j<=ix+1;j++)for(let k=iz-1;k<=iz+1;k++)for(let n of junctions.get(j+','+k)||[]){
 if(n.route!==p.route&&hypot(n.x-p.x,n.z-p.z)<.092&&abs(p.y-n.y)<.084){n.links.push(p);p.links.push(n)}}
 let key=ix+','+iz
 if(!junctions.has(key))junctions.set(key,[])
 junctions.get(key).push(p)
 }}
 let paths=paths28.filter(p=>p.length>10)
 if(!paths.length)return
 const neighbours=[]
 let routesReady=false
 for(let i=0;i<min(18,Math.ceil(homes.length*.29));i++){
 let route=paths[floor((i*.618+.138)%1*paths.length)],p=route[floor(route.length*(.2+.63*rnd(i,61)))]
 let root=new T.Group(),limbs=[],coat=['b73724','275f76','cb8429','773853','477251'][i%5]
 live.add(root)
 part(root,0,.068,0,.026,.037,.023,coat)
 const face=new T.Group();face.position.set(0,.106,0);root.add(face)
 part(face,0,0,.002,.021,.022,.021,['e9b18a','a8633d','d58c59','ffcfaa'][i%4])
 part(face,0,.008,-.006,.022,.019,.02,['42281d','b97c42','563e33'][i%3])
 const cap=['be6433','254757','a68541','843644','e8bf6b'][i%5]
 part(face,0,.021,0,.027,.014,.025,cap)
 if(i%3===0)part(face,0,.015,0,.038,.004,.038,cap)
 part(root,0,.086,.005,.028,.008,.024,i%2?'f6cc78':'e7debd')
 if(i%2)block38(root,.024,.062,-.017,.026,.032,.031,'8b532e')
 let stride=0
 for(let j of [-1,1]){
 limbs.push(part(root,j*.011,.025,0,.009,.025,.01,'403444'))
 limbs.push(part(root,j*.025,.066,0,.007,.023,.009,coat))}
 const foot=new T.Mesh(contact,shade);foot.rotation.x=-PI/2;foot.scale.set(.045,.03,1);live.add(foot)
 let next=null,prior=null,remaining=0,stop=0,speed=.18+.115*rnd(i,733),dist=0,seed=12,heading=0
 let escaping=false
 let footsteps=0,inside=false
 const resident={root,until:-1,next:3+i,partner:null}
 neighbours.push(resident)
 let saved=previousSteps[i]
 if(saved){
  let limit=.22
  for(let road of (saved.indoors?paths28:paths))for(let n of road){
   let d=hypot(n.x-saved.x,n.z-saved.z)
   if(d<limit){limit=d;p=n}
  }
  seed=saved.seed;heading=root.rotation.y=saved.angle;dist=saved.dist;stop=saved.stop
  if(limit<.22&&!p.porch){
   let forward=n=>(n.x-p.x)*sin(heading)+(n.z-p.z)*cos(heading)
   next=p.links.slice().sort((a,b)=>forward(b)-forward(a))[0]
   if(next)remaining=hypot(next.x-p.x,next.z-p.z)
  }
 }
 const caution=patience(rnd(i,543),saved?.dryUntil)
 tracks.push(()=>({dryUntil:caution.until,indoors:escaping&&p.porch===true,x:root.position.x,z:root.position.z,seed,angle:root.rotation.y,dist,stop}))
 function rand(){return rnd(i+52,seed++)}
 walkers.push(dt=>{
 const storm=weatherNow.storm,rainHere=rainAtSite(p.x,p.z)
 const refuge=caution.check(clock,rainHere,weatherNow.snow,storm)
 const home=night.value>.22+.31*rnd(i,544)
 if(!routesReady&&(refuge||home)){shelters(paths28);routesReady=true}
 const run=(home||refuge)&&p.refuge!==undefined
 if(run&&resident.partner){
  resident.partner.until=resident.until=-1
  resident.partner.partner=null;resident.partner=null
 }
 if(run&&!escaping){
  stop=0
  // Faire demi-tour si le porche est derrière nous, sans sauter de nœud.
  if(next&&next.refuge>p.refuge){
   remaining=max(0,hypot(next.x-p.x,next.z-p.z)-remaining)
   const far=next;next=p;p=far
   heading=Math.atan2(next.x-p.x,next.z-p.z)
  }
 }
 escaping=run
 // Un salut mutuel ne change ni les itinéraires ni la fuite par mauvais temps.
 if(resident.partner&&clock>=resident.until)resident.partner=null
 if(dt&&clock>=resident.next&&!run&&night.value<.22&&rainHere<.22&&
    cv.width/span>55&&tier34!=='lean'&&!reducedHouse.matches){
  resident.next=clock+.31
  for(const other of neighbours){
   if(other===resident||other.next>clock+.3||!other.root.visible)continue
   const gap=root.position.distanceTo(other.root.position)
   if(gap<.103||gap>.216)continue
   const chat=rnd(i+floor(clock/21),712)<(season===3?.19:.51)
   for(const a of [resident,other]){
    a.partner=a===resident?other:resident
    a.chat=chat;a.reply=a===other;a.start=clock
    a.until=clock+(chat?2.36:1.52)
    a.next=clock+19+8*rnd(i,713)
   }
   break
  }
 }
 const greet=!run&&clock<resident.until
 if(stop>0)stop-=dt
 let budget=greet||stop>0?0:dt*speed*(1+.47*rainHere+(refuge?.33:0)+1.72*smooth01(storm*3))
 for(let loop=0;loop<12&&budget>0;loop++){
 if(!next){
 if(run)next=p.homeward
 else{
  let list=p.links.filter(q=>q!==prior&&(!prior||hypot(q.x-prior.x,q.z-prior.z)>.034))
  next=list[floor(rand()*list.length)]||prior||p.links[0]
 }
 if(!next)break
 remaining=hypot(next.x-p.x,next.z-p.z)
 heading=Math.atan2(next.x-p.x,next.z-p.z)}
 let d=min(remaining,budget)
 remaining-=d;dist+=d;budget-=d
 if(remaining<.00001){prior=p;p=next;next=null
 if(run)continue
 if(rainHere<.28&&night.value<.42&&monuments.some(a=>a.id==='Etal'&&hypot(a.x-p.x,a.z-p.z)<.31)&&rand()<.22){stop=1.6+rand()*2.2;break}
 if((p.links.length===1||p.links.length>=3&&rand()<.09)){stop=(.55+rand()*2.9)*(1-.68*rainHere);break}}
 }
 let u=next?1-remaining/max(.00001,hypot(next.x-p.x,next.z-p.z)):0
 let q=next||p,x=p.x+(q.x-p.x)*u,y=p.y+(q.y-p.y)*u,z=p.z+(q.z-p.z)*u
 const guest=greet&&resident.partner.root.position
 const direction=greet?Math.atan2(guest.x-x,guest.z-z):heading
 root.rotation.y+=Math.atan2(sin(direction-root.rotation.y),cos(direction-root.rotation.y))*min(1,dt*11)
 const grown=riseAt(x,z,1.04)
 const tucked=!!(run&&p.porch)
 if(tucked&&!inside)hearGesture('porch',x,z)
 inside=tucked
 root.visible=!tucked
 const wet=p.refuge===undefined?.56*rainHere:0
 root.scale.setScalar((.89+.19*rnd(i,72))*grown*(1-.98*smooth01(night.value))*(1-.79*smooth01(wet)));foot.visible=root.visible&&root.scale.x>.66
 stride+=((greet||stop>0||!root.visible?0:1)-stride)*(1-Math.exp(-11*dt))
 root.rotation.x=(.11*rainHere+.13*storm)*stride
 if(foot.visible&&stride>.82&&dist>footsteps){
  footsteps=dist+.93+.78*rnd(i,72)
  hearGesture('walk',x,z)
 }
 const gait=dist*(31+3*rnd(i,71))
 root.position.set(x,y+.002+(1.-cos(gait*2))*.0023*stride,z);foot.position.set(x,y+.004,z)
 if(dt&&foot.visible)prints.follow(root,"boot",x,y,z)
 root.rotation.z=.046*sin(gait)*stride
 face.rotation.y=(.08+.43*(1-stride))*sin(clock*1.94+i*4)
 face.rotation.x=.072*sin(clock*1.54+i)
 limbs.forEach((a,j)=>a.rotation.x=sin(gait)*(j===0||j===3?1:-1)*stride*(j%2?.37:.55))
 if(greet){
  const cue=greeting(clock-resident.start,resident.reply,resident.chat)
  limbs[3].rotation.x=-cue.arm
  face.rotation.x=cue.nod;face.rotation.y*=.18
 }else if(rainHere>.18&&!reducedHouse.matches&&tier34!=='lean'){
  const hood=smooth01((rainHere-.18)/.5)
  limbs[3].rotation.x+=( -2.38+.09*sin(gait)-limbs[3].rotation.x)*hood
  face.rotation.x+=.24*hood
 }else if(!run&&passing&&tier34!=='lean'&&!reducedHouse.matches&&cv.width/span>55){
  const u=glance(passing,rnd(i,714))
  face.rotation.x-=.46*u
  if(i%4===1)limbs[3].rotation.x-=1.73*u
 }
 })
 }
}
function riseAt(x,z,when){
 if(!drop||margin(x-drop.center.x,z-drop.center.z)<0&&(!drop.sand||margin(x-drop.sand.x,z-drop.sand.z)<0))return 1
 if(drop.surge)when=max(when,.67+.62*drop.surge.along(x,z))
 return smooth01((clock-drop.start-when)/.28)
}
function moveLife(dt){
 for(let fn of walkers)fn(dt)
 if(mist){
 let idx=0
 for(let [i,p] of chimneys.entries()){
 if(cam34&&camera.right>0&&!sailing419&&!inView34(p.x,p.y,p.z,1.9))continue
 if(tier34==='lean'&&cv.width/span<26&&i%2)continue
 const draft=lee.air(p.x,p.z)
 for(let j=0;j<10;j++){
 let age=(clock*(.32+.089*rnd(i,40))+j/10+rnd(i,725))%1
 let span=age*(.66+.23*rnd(i,10)),drift=span*((.33+.23*draft)*breeze.value+.41*gustAt(p.x,p.z,clock-age))
 let grow=riseAt(p.x,p.z,.61+.78*age),w=(.077+age*.29)*grow
 puffMatrix.makeScale(w,(1-age)**1.55*.48*grow,1);puffMatrix.setPosition(p.x+drift+.04*age*sin(age*12+i+clock),p.y+span,p.z+.12*drift+.033*sin(clock*1.8+i)*age)
 mist.setMatrixAt(idx++,puffMatrix)
 }}
 mist.count=idx;mist.instanceMatrix.needsUpdate=true
 }
}
const direct={value:.78},lamps={value:.52},lampPower={value:0}
const night={value:0},cloud={value:0},haze={value:0}
const mapUV={value:new T.Vector3(1/32,.5,.5)}
const band58={value:new T.Vector4(.23,.08,.28,.04)}
function localRain(x,z){
 return weatherNow.rain*localCover(band58.value,x,z,clock)
}
const cloudCode=frontGLSL+`uniform vec4 strike433;uniform vec3 mapUV;uniform sampler2D detail39;uniform float vista39;uniform float nightMix,cloudMix,mistMix,lampMix,sunPower;
// Même ciel sur la mer, les terres et les habitants. Les couches glissent
// en coordonnées monde, avec des orientations et des vitesses distinctes.
vec2 weather29(vec2 q,float sec){
 if(cloudMix+mistMix<.001)return vec2(1.,0.);
 vec2 wind=band58.xy*(sec*band58.z*4.);
 vec2 broad=texture2D(detail39,mat2(.0076,.0051,-.0051,.0076)*(q-wind)+.32).rg-.5;
 vec2 curl=vec2(broad.x-.24*broad.y,broad.x*.46+.61*broad.y);
 vec2 bank=texture2D(detail39,mat2(.019,-.012,.013,.017)*(q-wind*.79)+.123*curl+.74).rg-.5;
 vec2 tuft=texture2D(detail39,mat2(.027,.043,-.043,.027)*(q-wind*1.08)+.09*bank+.12*curl).rg-.5;
 float cover=smoothstep(-.26,.24,.63*broad.x+.59*bank.x+.31*tuft.x+.12*broad.y);
 float veil=.48+.37*bank.x+.35*broad.y+.25*tuft.x+.12*bank.y;
 float front=frontRain(q,sec);
 float sky=mix(.13,.96,front)*(.105+.255*cover);
 float opening=(1.-nightMix)*(1.-smoothstep(.08,.47,front))*(1.-cover);
 return vec2(1.-cloudMix*sky+.116*opening*cloudMix,mistMix*clamp(veil,.18,.77)*(.73+.27*front));
}`
const lightCanvas=document.createElement('canvas');lightCanvas.width=lightCanvas.height=768
const lc=lightCanvas.getContext('2d'),lanternMap=new T.CanvasTexture(lightCanvas);lanternMap.flipY=false
const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=96
const gc=glowCanvas.getContext('2d'),gr=gc.createRadialGradient(48,48,0,48,48,48)
for(let [n,a] of [[0,1],[.09,.92],[.23,.38],[.53,.1],[1,0]])gr.addColorStop(n,'rgba(255,255,255,'+a+')')
gc.fillStyle=gr;gc.fillRect(0,0,96,96)
const glowTex=new T.CanvasTexture(glowCanvas)
const glowMaterials=[0xffa43f,0xffe6aa,0xff6922,0xffed81].map(color=>new T.SpriteMaterial({map:glowTex,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
// A soft shaft facing the camera, with no opaque cone edge or flat end cap.
const beamGeo=new T.PlaneGeometry(1,1,1,12)
const beamMat=new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 uniforms:{power:lampPower,fog:haze,overcast:cloud},
 vertexShader:`
 varying vec2 shaft;
 void main(){
  float t=uv.y;shaft=vec2(uv.x*2.-1.,t);
  vec3 axis=normalize(modelViewMatrix[2].xyz);
  vec3 across=vec3(axis.y,-axis.x,0.)/max(.18,length(axis.xy));
  vec3 center=(modelViewMatrix*vec4(0.,-.35*t,6.1*t,1.)).xyz;
  gl_Position=projectionMatrix*vec4(center+across*shaft.x*(.085+1.12*t),1.);
 }`,
 fragmentShader:`
 uniform float power,fog,overcast;
 varying vec2 shaft;
 void main(){
  float v=shaft.y;
  float soft=exp(-4.8*shaft.x*shaft.x)*pow(max(0.,1.-v),1.7);
  float lit=(.36+.44*fog+.09*overcast)*power*soft;
  gl_FragColor=vec4(1.,.84,.57,lit);
 }`
})
const beaconRays=Array.from({length:4},()=>new T.Vector4(0,0,0,0))
function turnLight(){
 for(let [i,m] of beams.entries()){
  let angle=clock*.56+i*1.93-1.10
  m.visible=lampPower.value>.003;m.rotation.y=angle
  let dx=sin(angle),dz=cos(angle)
  if(i<beaconRays.length)beaconRays[i].set(m.position.x,m.position.z,dx,dz)
  let lamp=m.userData.lens
  lamp.position.copy(m.position);lamp.position.x+=.094*dx;lamp.position.z+=.094*dz
  lamp.scale.setScalar(.54+.29*max(0,cos(angle-yaw))**8)
 }
}
let posts=[],lights=[],beams=[],fires=[],flies=[],beaconSites=[],weatherType='clear'
function lanterns(){
 posts=[];lights=[];beams=[];fires=[];flies=[];for(let ray of beaconRays)ray.set(0,0,0,0)
 atlasLayer(lc,768,'#000')
 function glow(x,y,z,r,kind=0,pool=0){
 let o=new T.Sprite(glowMaterials[kind]);o.position.set(x,y,z);o.scale.setScalar(r);live.add(o);lights.push(o)
 if(pool){
 let u=384+x*24,v=384+z*24,s=pool*24,g=lc.createRadialGradient(u,v,0,u,v,s)
 g.addColorStop(0,'rgba(255,255,255,.91)');g.addColorStop(.4,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)')
 lc.fillStyle=g;lc.fillRect(u-s,v-s,s*2,s*2)}
 return o}
 for(let h of homes){
 let x=h.x+.153*h.size*sin(h.angle),z=h.z+.153*h.size*cos(h.angle)
 glow(x,h.y+.144*h.size,z,.204*h.size,0,.367*h.size)}
 for(const a of monuments)if(a.id==='Etal'){
  for(let side of [-1,1])glow(a.x+.104*side*cos(a.a)+.089*sin(a.a),a.y+.165,a.z-.104*side*sin(a.a)+.089*cos(a.a),.165,0,.31)
 }
 for(let [i,path] of paths28.entries()){
 if(path.length<16||i%2)continue
 let a=path[8],b=path[9],d=hypot(b.x-a.x,b.z-a.z)||1
 let x=a.x+(b.z-a.z)*.107/d,z=a.z-(b.x-a.x)*.107/d
 if(homes.some(h=>hypot(h.x-x,h.z-z)<.245)||monuments.some(a=>['Etal','Fontaine','Eglise'].includes(a.id)&&hypot(x-a.x,z-a.z)<.299))continue
 ink.save();ink.translate(768+48*x,768+48*z)
 let foot310=ink.createRadialGradient(0,0,0,0,0,5)
 foot310.addColorStop(0,'rgba(0,0,0,.72)');foot310.addColorStop(1,'rgba(0,0,0,0)')
 ink.fillStyle=foot310;ink.fillRect(-5,-5,10,10);ink.restore()
 const post=new T.Group();live.add(post);post.position.set(x,a.y,z);posts.push(post)
 block38(post,0,.078,0,.017,.19,.017,'654423')
 block38(post,0,.002,0,.039,.101,.039,'8c7967')
 const lamp=figure(post,0,.151,0)
 post.userData.lamp=lamp
 block38(lamp,0,.007,0,.048,.012,.048,'382721')
 block38(lamp,0,.033,0,.033,.044,.033,'fdb546')
 part(lamp,0,.064,0,.037,.016,.037,'453124')
 post.userData.halos=[glow(x,a.y+.18,z,.33,1,.47),glow(x,a.y+.19,z,.14,0)]}
 for(const town of tileList)if(town.port&&!town.dormant){
  const a=town.port
  glow(a.x+a.dx+.884*a.nx+.355*a.nz,.221,a.z+a.dz+.884*a.nz-.355*a.nx,.235,0,.51)
 }
 for(let a of beaconSites){
 let m=new T.Mesh(beamGeo,beamMat);m.position.set(a.x,a.y,a.z);live.add(m);beams.push(m)
 m.userData.lens=glow(a.x,a.y,a.z,.63,1,.29)}
 for(let t of tileList){
 if(t.dormant)continue
 if(t.f===3||t.f===1){
 if(season===1)for(let j=0;j<7;j++){
 let x=t.x+2.3*(rnd(j+15,t.q+48)-.5),z=t.z+2.3*(rnd(j+27,t.r+43)-.5)
 flies.push({o:glow(x,.29,z,.092,3),x,z})}}
 if(t.legend||t.f!==3||fires.length>=3)continue
 let x=t.x+.81,z=t.z+.49,y=t.H(x,z)
 if(y<.08||t.trunks.some(([u,v])=>hypot(x-u,z-v)<.36))continue
 const hearth=new T.Group();live.add(hearth)
 for(let j=0;j<9;j++)part(hearth,x+.13*cos(j*.698),y+.012,z+.13*sin(j*.698),.046,.04,.04,'766758')
 for(let j of [-1,1])part(hearth,x,y+.035,z,.117,.028,.026,'693d20').rotation.y=j*.67
 let flames=[]
 for(let j=0;j<3;j++){let o=part(hearth,x+(j-1)*.032,y+.089,z,.047,.095,.044,j===1?'ffda65':'ff7826',stone)
 o.material.emissive.set(j===1?0xffbe38:0xfd4112);flames.push(o)}
 fires.push({hearth,flames,glow:glow(x,y+.13,z,.78,2,.81)})}
 lanternMap.needsUpdate=true
}
const rainGeo=new T.BufferGeometry(),snowGeo=new T.BufferGeometry(),N=1050
// La distribution de départ des gouttes ne dépend ni de la caméra ni
// de la saison. Garder la même suite de positions quand la qualité change.
const rainSeeds=Array.from({length:N},(_,i)=>({
 mass:rnd(i,37),base:6*rnd(i,6),u:rnd(i,19)-.5,v:rnd(i,20)-.5,threshold:rnd(i,92)
}))
const drops=new T.BufferAttribute(new Float32Array(N*6),3),flakes=new T.BufferAttribute(new Float32Array(N*3),3)
rainGeo.setAttribute('position',drops);snowGeo.setAttribute('position',flakes)
drops.setUsage(T.DynamicDrawUsage);flakes.setUsage(T.DynamicDrawUsage)
const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xc2e9ff,transparent:true,opacity:.38,depthWrite:false}))
const snow=new T.Points(snowGeo,new T.PointsMaterial({color:0xffffff,size:2.6,transparent:true,opacity:.86,depthWrite:false}))
// Un flocon de profil présente des bords plus doux qu'un carré de pixels.
snow.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec2 edge=gl_PointCoord-.5;
  diffuseColor.a*=1.-smoothstep(.043,.25,dot(edge,edge));
  #include <opaque_fragment>`)
}
rain.frustumCulled=snow.frustumCulled=false;scene.add(rain,snow)
function atmosphere(){
 springBreeze()
 for(const post of posts){
  const {x,z}=post.position,{lamp,halos}=post.userData
  post.scale.setScalar(riseAt(x,z,.95))
  const swing=weatherNow.storm*(.19*gustAt(x,z,clock)+.21*breeze.value*sin(clock*7.7-x-z))
  lamp.rotation.z=-swing
  lamp.rotation.x=swing*.34
  for(const halo of halos){
   halo.position.x=x+.033*sin(swing)
   halo.position.z=z+.033*sin(lamp.rotation.x)
  }
 }
 for(let spot of lights)spot.visible=lampPower.value>.003&&riseAt(spot.position.x,spot.position.z,.64)>.6
 for(let [i,m] of glowMaterials.entries())m.opacity=lampPower.value*(i===0?.65:i===1?.8:1)
 turnLight()
 for(let [i,a] of fires.entries()){
 const dry=drop?.surge?riseAt(a.glow.position.x,a.glow.position.z,1.08):1
 a.hearth.visible=dry>.01
 a.hearth.position.y=-.31*(1-dry)
 let power=dry*(.84+.16*sin(clock*13+i))*((1-weatherNow.rain)*night.value)
 a.glow.scale.setScalar(.78*power)
 a.flames.forEach((f,j)=>{f.scale.y=(.095+.035*sin(11*clock+j*2))*power;f.visible=power>.02;f.rotation.z=-.22*breeze.value+.14*sin(clock*9+j)})}
 if(lampPower.value>.003)for(let [i,a] of flies.entries()){
 a.o.position.set(a.x+.18*sin(clock+i),.33+.14*cos(clock*.74+2*i),a.z+.21*sin(.65*clock+i))
 const shine=rareSky.flies*(.5+.5*cos(a.x*1.4+.84*a.z-1.6*clock))
 a.o.position.y+=shine*(.19+.13*sin(i+clock))
 a.o.scale.setScalar((1-weatherNow.rain)*(.116*max(0,sin(clock*1.9+i))+.128*shine))}
 rain.visible=weatherNow.rain>.001;snow.visible=weatherNow.snow>.001
 rain.material.opacity=(.35+.44*lightning433.field.value.z)*weatherNow.rain*(1-.5*night.value)
 snow.material.opacity=.78*weatherNow.snow*(1-.5*night.value)
 if(!rain.visible&&!snow.visible)return
 let width=span*1.15,height=span*cv.clientHeight/cv.clientWidth/sin(angle)+6
 const ca=cos(yaw),sa=sin(yaw)
 for(let kind=0;kind<2;kind++){
  const wet=kind===0
  if(!(wet?rain:snow).visible)continue
  const buffer=wet?drops:flakes
  const breezeX=band58.value.x*breeze.value,breezeZ=band58.value.y*breeze.value
  const n=min(N,Math.round(N*(foyer ? .34 : 1)*profile34.particles*min(1,.4+span*.045)))
  let count=0
  for(let i=0;i<n;i++){
   const seed=rainSeeds[i],mass=seed.mass
   const travel=(clock*(wet?4.7+mass*2.35:.48+.59*mass))%6
   let h=(seed.base+6-travel)%6
   let u=seed.u*width
   let v=seed.v*height+2
   let x=cx+u*ca+v*sa,z=cz-u*sa+v*ca
   const lean=wet?(.82+.55*weatherNow.storm)*(1-.32*mass):1.24-.48*mass
   if(!wet){
    const eddy=sin(i*3.1+clock*(.73+.42*mass)+.46*sin(clock+i))
    x+=1.46*breezeZ*eddy;z-=1.46*breezeX*eddy
   }
   x-=h*breezeX*lean;z-=h*breezeZ*lean
   // Une trouée assèche aussi les rideaux de pluie vus au loin.
   const density=localCover(band58.value,x,z,clock)
   if(seed.threshold>(wet?density:.33+.67*density))continue
   if(wet){
    const len=.102+.104*mass+.042*weatherNow.storm
    buffer.setXYZ(count++,x,h,z)
    buffer.setXYZ(count++,x+len*breezeX*lean,h-len,z+len*breezeZ*lean)
   }
   else buffer.setXYZ(count++,x,h,z)
  }
  ;(wet?rainGeo:snowGeo).setDrawRange(0,count)
  buffer.clearUpdateRanges()
  if(count){
   buffer.addUpdateRange(0,count*3)
   buffer.needsUpdate=true
  }
 }
}
const profiles={
 clear: {name:'Dégagé',cloud:0,haze:0,rain:0,snow:0},
 clouds:{name:'Nuageux',cloud:.91,haze:.04,rain:0,snow:0},
 rain:  {name:'Pluie',cloud:.82,haze:.22,rain:1,snow:0},
 snow:  {name:'Neige',cloud:.59,haze:.35,rain:0,snow:1},
 storm: {name:'Orage',cloud:1,haze:.37,rain:1,snow:0,storm:1},
 fog:   {name:'Brume',cloud:.29,haze:.87,rain:0,snow:0}
}
const forecast=[
 ['clouds','rain','clear','clouds'],['clear','clouds','clear','clear'],
 ['fog','clouds','rain','clear'],['snow','clouds','snow','clear']
]
// Les entrées maritimes persistent le matin. Les choix manuels de météo
// gardent la priorité, y compris au retour d’un survol.
const opalForecast=[
 ['clouds','fog','clear','rain'],['fog','clear','clear','clouds'],
 ['fog','rain','clouds','fog'],['clouds','fog','snow','clear']
]
// Les précipitations laissent une trace après le passage du front.
const deposits={value:new T.Vector4()},sheet=new T.HemisphereLight(0xd1deff,0x8292ae,0)
scene.add(sheet)
const lightning433=tempest(scene,sheet)
function climate(dt){
 const w=weatherNow,layer=deposits.value
 climateBand(seaRegion.value,w.storm,reducedHouse.matches,band58.value)
 prints.tick(dt,w.snow)
 const dry=[.037,.067,.028,.018][season]
 layer.x=dampSoil(layer.x,dt,w,dry,night.value)
 layer.y=snowDepth(layer.y,dt,w,dry,night.value)
 layer.w=w.snow
 layer.z=w.rain
 const storm=tour44||onMap||sailing419||foyer||weatherType!=='storm'?0:w.storm
 lightning433.tick(dt,storm,reducedHouse.matches||$('softFlashes').checked,
  {cx,cz,span,yaw,pitch:angle,aspect:cv.clientWidth/max(1,cv.clientHeight),ground:groundAt,
   coast:(x,z)=>tileList.some(t=>hypot(t.x-x,t.z-z)<7.8)},thunder)
 if(storm<.24&&thunderNotes.size)hushThunder()
 if(storm>.24&&audioCtx&&hasGesture&&+$('thunderVolume').value&&!storms.size)
  for(const name of ['near1','mid1','far1','near2','mid2','far2'])stormClip(name)

}
const magicSky=wonder(),rareSky=magicSky.out
const weatherNow={cloud:0,haze:0,rain:0,snow:0,storm:0}
let front=null
function smooth01(t){t=min(1,max(0,t));return t*t*(3-2*t)}
function updateWeather(dt,dawn,instant=false){
 if(foyer?.story){
  const {ice=0,thaw=0,tide=0}=foyer.frame||{}
  const snow=ice*(1-thaw)
  Object.assign(weatherNow,{haze:.075+.78*tide,cloud:.1+.22*snow+.39*tide,snow,rain:0,storm:0})
  cloud.value=weatherNow.cloud
  return
 }
 const choice=$('weather').value,auto=choice==='auto'
 const region=foyer?foyer.demo.id:onMap?null:campaign?.id
 const weather=isGorge(region)?gorgeForecast:isWind(region)?windForecast:isOpal(region)?opalForecast:forecast
 // Quelques après-midi d’été et soirées d’automne seulement.
 const squall=auto&&campaign?.game&&!foyer&&!onMap&&
  (season===1&&solar>=14&&solar<18||season===2&&solar>=18&&solar<22)&&
  rnd(campaign.id*91+season,Math.floor(campaign.game.placements/3)+441)<.32
 const next=auto?(abs(solar-dawn)<1?'fog':squall?'storm':weather[season][floor(solar/6)]):choice
 if(next!=='storm'&&weatherType==='storm')quietSky()
 if(instant||next!==weatherType){
  weatherType=next
  // Always start from the displayed mix, including during an interrupted shower.
  front={start:{...weatherNow},elapsed:0,duration:auto?9:5}
 }
 if(!front)return
 const target=profiles[weatherType]
 front.elapsed+=dt
 const t=paused||instant?1:min(1,front.elapsed/front.duration)
 for(let key of ['cloud','haze','rain','snow','storm']){
  let a=front.start[key],b=target[key]??0,precip=key==='rain'||key==='snow'
  // Clouds gather first and disperse last.
  let f=precip?(b>a?(t-.23)/.77:t/.75):(b<a?(t-.11)/.89:t/.90)
  weatherNow[key]=a+(b-a)*smooth01(f)
 }
 cloud.value=weatherNow.cloud;haze.value=weatherNow.haze
 if(t>=1)front=null
}
const rises415=[6.5,5.5,7,8],sets415=[20,21.5,18.5,17]
let dayLength=read('dayLength',90)
if(![45,90,180].includes(dayLength))dayLength=90
function storeHour(){
 if(onMap||!campaign?.run||campaign.game.ended||campaign.run.hour===solar)return
 campaign.run.hour=solar
 campaign.save()
}
let nightMode415=read('nightMode415','manual'),dawn415=null
// Un appui maintenu ne change ni la préférence de nuit ni la durée du jour.
let dawnPress=null
function clearDawnPress(){
 const press=dawnPress
 if(press)clearTimeout(press.timer)
 dawnPress=null
 return press
}
function releaseDawn(){
 const press=clearDawnPress()
 if(!press?.fast||press.fast!==dawn415)return
 if(press.temporary)cancelDawn415()
 refreshClock()
}
function bindDawn(button){
 let skipClick=false
 button.oncontextmenu=e=>e.preventDefault()
 button.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||dawnPress)return
  skipClick=false
  if(dawn415?.walk||(!dawn415&&!canDawn415()))return
  clearGesture('night')
  const press=dawnPress={id:e.pointerId,initial:dawn415}
  button.setPointerCapture(e.pointerId)
  press.timer=setTimeout(()=>{
   if(press!==dawnPress||document.hidden||onMap||button.hidden||press.initial!==dawn415)return
   press.temporary=!dawn415
   if(press.temporary)startDawn415()
   if(!dawn415)return
   skipClick=true
   press.fast=dawn415
   refreshClock()
  },300)
 }
 const release=e=>{if(e.pointerId===dawnPress?.id)releaseDawn()}
 button.onpointerup=button.onpointercancel=button.onlostpointercapture=release
 window.addEventListener('blur',releaseDawn)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseDawn()})
 button.onclick=e=>{
  // Le navigateur émet aussi un clic au relâchement d’un appui long.
  if(skipClick&&e.detail){skipClick=false;return}
  if(dawn415){
   if(nightMode415==='auto'&&!dawn415.walk){autoSun=false;$('cycle').checked=false;save('cycle42',false)}
   cancelDawn415();refreshClock()
  }else if(trackingHouse&&!canDawn415())watchNight()
  else startDawn415()
 }
}
function canDawn415(){
 return solar>=sets415[season]+.32||solar<rises415[season]
}
function startDawn415(){
 if(dawn415||!canDawn415()||onMap)return
 endFieldTime()
 const rise=rises415[season]
 const start=solar>=sets415[season]?solar-24:solar
 // Le temps solaire est continu à minuit. Seule sa vitesse change.
 const hours=rise+.42-start
 dawn415={start,hours,duration:min(8,1.1+hours*.94),age:0,season,resumePause:paused}
 if(paused){paused=false;pause()}
 refreshClock()
}
// Parenthèse de contemplation sur un souvenir. La vitesse du jour et
// le passage automatique des nuits reprennent après la rencontre.
let fieldTime=null
function endFieldTime(){
 if(!fieldTime)return
 fieldTime=null
 nature?.cancelWait()
}
function meetWildlife({season:target,hour}){
 if(!campaign.memory||tour44||onMap){nature.cancelWait();return}
 cancelDawn415()
 if(trackingHouse)unfollowHouse()
 if(balcony.active)endLookout()
 follow=null
 if(season!==target)viewSeason(1,target)
 const hours=(hour-solar+24)%24
 fieldTime={start:solar,hours,age:0,duration:min(3.6,1.3+hours*.12),done:false}
 if(paused||reducedHouse.matches){
  solar=hour
  wanderer?.advance(solar,clock)
  light()
  fieldTime.done=true
  nature.arrived()
  paint()
 }
}
function cancelDawn415(){
 endFieldTime()
 const restore=dawn415?.resumePause
 if(dawn415?.walk)$('houseNight').textContent='☾ Suivre une nuit'
 dawn415=null
 clearDawnPress()
 if(restore){paused=true;pause()}
}
function timeOfDay415(dt){
 // Un animal touché à la dernière minute laisse finir le croquis.
 // Les animations continuent, seule l’heure de l’île attend le retour.
 if(nature?.observing)return
 if(fieldTime){
  const t=fieldTime
  if(!t.done){
   t.age+=dt
   const f=min(1,t.age/t.duration)
   solar=(t.start+smooth01(f)*t.hours)%24
   if(f===1&&!wave.active){
    t.done=true
    nature.arrived()
   }
  }
  return
 }
 if(dawn415&&dawn415.season!==season)cancelDawn415()
 if(!dawn415&&autoSun){
  solar=(solar+dt*24/dayLength)%24
  if(nightMode415==='auto'&&canDawn415()&&!onMap)startDawn415()
 }
 const d=dawn415
 if(!d)return
 d.age+=dt*(dawnPress?.fast===d?4:1)
 const f=min(1,d.age/d.duration)
 // Ralentir aux deux horizons. L'horloge des objets et le score restent indépendants.
 const u=.13*f+.87*(.5-.5*cos(PI*f))
 solar=(d.start+(d.walk?d.hour(d.age):d.hours*u)+24)%24
 if(f===1){
  cancelDawn415()
  $('hour').value=solar
 }
}
function refreshClock(){
 const minutes=dialMinute(solar)
 const btn=$('dawn415')
 if(btn){
  const hide=!dawn415&&!trackingHouse&&(nightMode415!=='manual'||!canDawn415())
  if(btn.hidden!==hide){
   btn.hidden=hide
   if(!hide&&campaignRoot&&!onMap&&!trackingHouse&&!dawn415)firstGesture(campaign,'night')
   if(hide)clearGesture('night')
  }
  const fast=!!dawn415&&dawnPress?.fast===dawn415
  const follow=trackingHouse&&!canDawn415()
  const label=fast?'☾':dawn415?'Arrêter le défilement':follow?'☾ Suivre une nuit':'☾ Jusqu’à l’aube'
  if(btn.textContent!==label){
   btn.textContent=label
   btn.classList.toggle('fastDawn',fast)
   btn.title=fast?'Nuit accélérée ×4':dawn415?.walk||(!dawn415&&follow)?label:
    dawn415?'Toucher pour arrêter, maintenir pour accélérer ×4':'Toucher pour avancer jusqu’au matin, maintenir pour accélérer ×4'
  }
  nightHint()
 }
 if(minutes!==lastMinute){
  lastMinute=minutes
  $('hourText').textContent=floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0')
  if(autoSun||dawn415||fieldTime)$('hour').value=minutes/60
 }
 let label=$('hourText').textContent+' · '+profiles[weatherType].name+(front?'…':'')
 const dial=$('clock')
 const time=$('voyage')?$('hourText').textContent:label
 if(dial.textContent!==time)dial.textContent=time
 if(dial.title!==label)dial.title=label
}
const moonTint=new T.Color(0x9fbeff),nightSky=new T.Color(0x91ade3),nightGround=new T.Color(0x626482)
const sunsetSky=new T.Color(0xf9a4a1),sunsetGround=new T.Color(0xce6754),twilight=new T.Color(0x9098da)
let lastMinute=-1,shadowTime=-1,shadowSeason=-1
function light(dt=0){
 
 const rise=rises415[season],set=sets415[season]
 updateWeather(dawn415?dt*2.35:dt,rise)
 haze.value=min(.92,weatherNow.haze*($('weather').value==='auto'?.58:1)+.26*Math.exp(-((solar-rise-.7)**2)*.92)*(1.-.53*weatherNow.cloud))
 const length=set-rise,since=(solar-rise+24)%24,isDay=since<length
 // The two arcs meet at each horizon. Midnight never resets the light direction.
 const u=isDay?since/length:(since-length)/(24-length)
 const arc=sin(PI*u),height=arc*arc*(1.85-.85*arc)
 const elev=isDay?height:0
 const edge=max(solar-set,rise-solar),warm=1-smooth01(elev/.55)
 const n=night.value=smooth01((edge+.62)/2.12)
 const fade=smooth01(edge/1.5)
 sunSide.value=(isDay?-1:1)*cos(PI*u)
 blush.value=warm*(1-n)
 tint.value.set([0xff8966,0xff784d,0xff6239,0xff94a0][season])
 if(shadowTime!==solar||shadowSeason!==season){
  sun.position.set(22*sunSide.value,5.3+height*(isDay?[19,22,17,12][season]:15),7+season*1.5)
  sun.position.setLength(32)
  if(shadowSeason!==season||!dt||clock-lastShadow34>=(overview34 ? .09 : profile34.delay))ren.shadowMap.needsUpdate=true
  shadowTime=solar;shadowSeason=season
 }
 sun.color.set([0xffedd5,0xffedcb,0xffdeac,0xe3efff][season]).lerp(tint.value,warm*.84).lerp(moonTint,n)
 sun.intensity=((1.87+elev*.57)*direct.value*(1-n)+.556*n)*(1-.55*cloud.value)
 sky.intensity=((1.14+elev*.32)*(1-.26*fade)*(1-n)+.966*n)*(1-.13*cloud.value)
 if(campaign&&shown&&!onMap&&!tour44&&!sailing419&&!foyer&&!balcony?.active&&!photoTools?.active)
  sky.intensity+=.21*n*smooth01((span-9)/15)
 sky.color.set([0xd6e8fe,0xdbeaff,0xeee2da,0xc3dafe][season]).lerp(sunsetSky,warm*.69).lerp(twilight,fade).lerp(nightSky,n)
 sky.groundColor.set(0xe4c498).lerp(sunsetGround,warm).lerp(nightGround,n)
 lampPower.value=n*lamps.value
 if(seasonFade)seasonFade.goal=lightSnapshot()
 if(tour44?.fade)blendSky(tour44.fade.light,lightSnapshot(),smooth01((tour44.elapsed-tour44.fade.start)/1.6))
 if(departure&&tour44&&tour44.elapsed<takeoffTime){
  const u=tour44.ritual?smooth01(tour44.ritual.age/2.65):smooth01(tour44.elapsed/takeoffTime)
  blendSky(departure.sky,lightSnapshot(),u)
  haze.value=departure.haze+(haze.value-departure.haze)*u
  shadowTime=-1
 }else refreshClock()
 if(!dt&&tileList){mixAt=-1;mix31()}
}
function controls(){
 for(const [id,uniform,base] of [['shade',contactPower,100],['surface',texturePower,100],['wind',breeze,65],['direct',direct,100],['lamps',lamps,100]]){
  uniform.value=+$(id).value/base
  $(id+'Text').textContent=$(id).value+' %'
 }
}
controls()
$('weather').onchange=()=>{light();if(paused)moveLife(0);mixAt=-1;mix31();paint()}
$('dark').onclick=()=>{cancelDawn415();$('hour').value=solar=23;wanderer?.advance(solar,clock);light();paint();$('settings').close()}
$('lighting').onclick=()=>$('settings').showModal()
$('hour').oninput=()=>{cancelDawn415();solar=+$('hour').value;wanderer?.advance(solar,clock);light();paint()}
for(let id of ['shade','surface','wind','direct','lamps'])$(id).oninput=()=>{controls();light();moveLife(0);paint()}
$('cycle').onchange=()=>{cancelDawn415();autoSun=$('cycle').checked;save('cycle42',autoSun);if(autoSun){paused=false;pause()}}
$('natural').onclick=()=>{
 cancelDawn415()
 $('weather').value='auto';deposits.value.set(0,0,0,0);sheet.intensity=0;solar=+$('hour').defaultValue;autoSun=!!campaign;$('cycle').checked=autoSun;save('cycle42',autoSun)
 if(campaign){$('dayLength').value=dayLength=90;save('dayLength',90)}
 if($('nightMode415')){nightMode415='manual';$('nightMode415').value=nightMode415;save('nightMode415',nightMode415)}
 for(const id of ['wind','hour','shade','surface','direct','lamps'])$(id).value=$(id).defaultValue
 wanderer?.advance(solar,clock);controls();light();moveLife(0);paint()
}
function obj(id,x,y,z,k,angle=0,unfold=false){
 if(/^(Bois35|Sakura|Pommier|Peuplier|Saule|Sapin-|Birch|Oak)/.test(id)&&k>.54){
  const g=lib[id];if(!g.boundingBox)g.computeBoundingBox()
  trees33.push({x,y:y+g.boundingBox.max.y*k+.014,z,k,shed:!/^Sapin-0[12]/.test(id)&&!evergreen35.test(id)})
 }
 if(/^(Bouquet|Fleurs|Boutons)/.test(id))nectar.push({x,y,z})
 if(blossoms.includes(id))petals31.push({x,y,z,k});if(flues[id]&&rnd(floor(x*330),floor(z*617))<[.45,.29,.69,.97][season]){
 let [u,v,w]=flues[id];chimneys.push({x:x+k*(u*cos(angle)+w*sin(angle)),y:y+k*v,z:z+k*(w*cos(angle)-u*sin(angle))})}
 imprint(id,x,z,k,angle);let m=new T.Matrix4().makeRotationY(angle);if(id.startsWith('Bois35')||['Birch','Oak','Sapin-01','Sapin-02','Sapin-03'].includes(id)){
 const a=rnd(floor(x*231),floor(z*371)),b=rnd(floor(z*101),floor(x*183))
 m.scale(new T.Vector3(k*(.81+.39*a),k,k*(.86+.32*b)))
 m.multiply(new T.Matrix4().makeRotationZ((a-b)*.14))
 }else m.scale(new T.Vector3(k,k,k))
 m.setPosition(x,y,z);if(unfold)m.unfold=unfold;(instances[id]??=[]).push(m)}
let submeshes=[]
function flush(){
 if(p.length){
  let g=geometry(p,c,true)
  if(submeshes.some(t=>t.roads.length||t.square310||t.waterUV?.length)){
   const uv=new Float32Array(p.length/3*2)
   for(let bank of submeshes){
    // UV négatifs réservés aux eaux intérieures. Même lot que le terrain.
    if(bank.waterUV){
     const data=bank.waterUV
     for(let i=0;i<data.length;i+=3){
      uv[data[i]]=data[i+1];uv[data[i]+1]=data[i+2]
     }
     bank.waterUV=null
    }
    for(let street of bank.roads)for(let k=street.start;k<street.end;k+=3){
     const n=k/3
     uv[2*n]=1;uv[2*n+1]=[-1,1,1,-1,1,-1][(k-street.start)/3%6]
    }
    if(bank.square310)for(let k=bank.square310[0];k<bank.square310[1];k+=3)uv[k/3*2]=2
   }
   g.setAttribute('uv',new T.BufferAttribute(uv,2))
  }
  if(submeshes.some(t=>t.cliff))weatherRock(g,submeshes)
  for(let a of submeshes)a.geo=g
  submeshes=[]
  mesh(g)
 }
p=[];c=[];for(let [id,list] of Object.entries(instances)){let o=new T.InstancedMesh(lib[id],/^Culture36/.test(id)?straw:/Touffe39|Corolles39|Ajonc37|BruyereRose37|BruyereViolette37|Oyat37|Massette37|Bouquet|Bois35|Sakura|Pommier|Peuplier|Saule|Couronne|Sapin|Meleze|Oak|Birch|Honey|Rust|Snow|Roseaux|Fleurs|Boutons/.test(id)?foliage:solid,list.length);list.forEach((v,i)=>{
  o.setMatrixAt(i,v)
  if(v.unfold)(o.userData.unfold??=[]).push(i)
  if(typeof v.unfold==='number')(o.userData.initialSize??=[])[i]=v.unfold
 });o.name=id;if(o.material===straw)bindCrops34(o,list);o.castShadow=o.material!==straw&&!id.startsWith('Bouquet');o.receiveShadow=true;world.add(o)}instances={}}
function rnd(i,j=0){let t=Math.imul(i,374761393)^Math.imul(j,668265263);t=Math.imul(t^(t>>>13),1274126177);return ((t^(t>>>16))>>>0)/4294967296}
function noise(x,z){let a=floor(x),b=floor(z),u=x-a,v=z-b;u*=u*(3-2*u);v*=v*(3-2*v);return ((1-u)*rnd(a,b)+u*rnd(a+1,b))*(1-v)+v*((1-u)*rnd(a,b+1)+u*rnd(a+1,b+1))-.5}
function cell(q,r,f){return {q,r,f,x:D*(q+r/2),z:3*r}}
function margin(x,z){return A-max(abs(x),abs(.5*x+.8660254*z),abs(.5*x-.8660254*z))}
function line(x,z,a,b){let dx=b.x-a.x,dz=b.z-a.z,t=max(0,min(1,((x-a.x)*dx+(z-a.z)*dz)/12));return hypot(x-a.x-t*dx,z-a.z-t*dz)}
const ground=['9ec966 8db960 95c35a','9cb655 b1c25b 90ae4d','a69c50 c1a456 beaa5c','dbe9ed f1f4ef c7dbe8'].map(s=>s.split(' '));
const cid=(x,z)=>Math.round(x*10000)+','+Math.round(z*10000)
function connectDistricts(map){
 let id=0,visited=new Set()
 for(let root of map.values()){
 if(![2,5].includes(root.f)||visited.has(root))continue
 let queue=[root];visited.add(root);id++
 for(let t of queue){
 t.zone=id;t.roads??=[]
 for(let [x,z] of DIRS){
 let a=map.get(key(t.q+x,t.r+z))
 if(!a||a.f!==root.f||visited.has(a))continue
 if(t.f===2){t.roads.push(a);(a.roads??=[]).push(t)}
 visited.add(a);queue.push(a)
 }
 }
 }
 const access=new Set()
 for(let t of map.values())if(t.f===2)for(let [x,z] of DIRS){
 let a=map.get(key(t.q+x,t.r+z));if(a?.f!==5)continue
 let k=t.zone+'-'+a.zone
 if(!access.has(k)){t.roads.push(a);a.roads.push(t);access.add(k)}
 }
}
let shores
const coastCanvas=document.createElement('canvas')
coastCanvas.width=coastCanvas.height=1536
const ctx=coastCanvas.getContext('2d'),depthMap=new T.CanvasTexture(coastCanvas)
depthMap.flipY=false
sea.material.uniforms.depthMap={value:depthMap}
// Suivre la coupe du relief au niveau de la mer, y compris à l’intérieur
// des anses. Le même masque pilote les fonds, l’écume et les récifs.
const coast43={cuts:[],overlays:[]}
function contour43(a,b,c){
 const level=sea.position.y
 if(min(a[1],b[1],c[1])>=level||max(a[1],b[1],c[1])<level)return
 function cross(u,v){
  if((u[1]<level)===(v[1]<level))return
  const k=(level-u[1])/(v[1]-u[1])
  coast43.cuts.push(u[0]+k*(v[0]-u[0]),u[2]+k*(v[2]-u[2]))
 }
 cross(a,b);cross(b,c);cross(c,a)
}
// Garder les cartes d’écume, de lumière et de contact centrées même
// si le joueur prolonge une péninsule très loin du hameau initial.
function islandMaps(){
 let size=32,x=0,z=0
 if(board.free){
  const xs=tileList.map(t=>t.x),zs=tileList.map(t=>t.z)
  x=(min(...xs)+max(...xs))/2;z=(min(...zs)+max(...zs))/2
  size=max(size,max(...xs)-min(...xs)+12,max(...zs)-min(...zs)+12)
 }
 mapUV.value.set(1/size,.5-x/size,.5-z/size)
}
function atlasLayer(b,res,color){
 b.resetTransform();b.fillStyle=color;b.fillRect(0,0,res,res)
 const {x,y,z}=mapUV.value
 b.setTransform(x*32,0,0,x*32,(y-x*16)*res,(z-x*16)*res)
}
function drawDepth(all){
 atlasLayer(ctx,1536,'#000')
 ctx.lineCap='round';ctx.lineJoin='round'
 ctx.beginPath()
 for(let p of all){
 if(p.carved43)continue
 let a=p.after
 ctx.moveTo(768+48*(p.x+p.dx),768+48*(p.z+p.dz))
 ctx.lineTo(768+48*(a.x+a.dx),768+48*(a.z+a.dz))}
 const cuts=coast43.cuts
 for(let i=0;i<cuts.length;i+=4){
  ctx.moveTo(768+48*cuts[i],768+48*cuts[i+1])
  ctx.lineTo(768+48*cuts[i+2],768+48*cuts[i+3])
 }
 for(let i=40;i>0;i--){
 ctx.lineWidth=i*3;let v=Math.round(255*(1-i/41)**1.55)
 ctx.strokeStyle='rgb('+v+',0,0)';ctx.stroke()}
 for(const paint of coast43.overlays)paint()
 cuts.length=coast43.overlays.length=0
 depthMap.needsUpdate=true
}
// Le bord du plateau sert au score. Le bord visible évolue à chaque pose.
// Remonter les cases vides depuis la mer pour exclure les trous intérieurs.
function estuaries35(map){
 const open=waterMap.open
 for(const body of waterMap.bodies){
  if(body.kind!=='river'||body.inlet43)continue
  // L’aval est déjà choisi. Garder la sortie la plus naturelle de sa côte.
  const i=body.chain.length-1
  const t=map.get(body.chain[i]),before=map.get(body.chain[i-1])||
   DIRS.map(([u,v])=>map.get(key(t.q+u,t.r+v))).find(c=>c?.f===0||c?.f===6)||t
  let best=-Infinity,exit
  for(let j=0;j<6;j++){
   const [u,v]=DIRS[j],q=t.q+u,r=t.r+v
   if(!open.has(key(q,r)))continue
   const a=cell(q,r,4),edge=t.border[(5-j+6)%6],p=edge.samples[9]
   const score=((a.x-t.x)*(t.x-before.x)+(a.z-t.z)*(t.z-before.z))/12-p.cliff*.43
   if(score>best){
    best=score
    exit={q,r,x:p.x+p.dx,z:p.z+p.dz,nx:p.nx,nz:p.nz,index:i,edge}
   }
  }
  if(!exit)continue
  const e=t.outlet=body.exit35=exit
  const vx=e.x-t.x,vz=e.z-t.z,L=hypot(vx,vz)
  e.dx=vx/L;e.dz=vz/L
  // Le canal vert du masque de profondeur porte le mélange des eaux.
  coast43.overlays.push(()=>{
  ctx.save()
  ctx.globalCompositeOperation='lighter'
  ctx.translate(768+48*e.x,768+48*e.z);ctx.rotate(Math.atan2(vz,vx))
  ctx.scale(48,48*.84)
  let g=ctx.createRadialGradient(.21,0,.0,.21,0,1.98)
  for(let [n,a] of [[0,1],[.46,1],[.59,.77],[.76,.32],[1,0]])g.addColorStop(n,'rgba(0,255,0,'+a+')')
  ctx.fillStyle=g;ctx.fillRect(-2,-2,4.4,4);ctx.restore()
  })
  const target=new T.Object3D();target.position.set(e.x-.34*e.dx,.025,e.z-.34*e.dz)
  feature('Embouchure',target,4.95,Math.atan2(e.dx,e.dz)-.37)
 }
}
function shoreLevel(t,x,z,h){
 let d=.64,rock=0,coast
 for(let a of localShore(t,x,z)){
 let b=(x-a.x-a.dx)**2+(z-a.z-a.dz)**2
 if(b<d){d=b;rock=a.cliff;coast=a}}
 if(d>=.64)return h
 // Les caps font partie du versant. Le pied des combes rejoint le niveau de la mer.
 if(coast.isCliff39){
  const u=smooth01(sqrt(d)/.8)
  const foot=-.032+coast.bluff41*((coast.cap?.73:.29)+.52*min(h,.88)+.16*noise(x*3,z*3))
  return foot+(h-foot)*u
 }
 let c=max(0,min(1,(rock-.58)*3.3)),w=.44-.46*habitat(x,z)+.69*noise(x*.83,z*.83)+.115*noise(3*x,3*z)
 let u=min(1,sqrt(d)/max(.21,w))
 let beach=-.044+(h+.044)*u*(1.09-.09*u)
 return beach+(h+.095*(1-u)-beach)*c*c*(3-2*c)
}
function outline(map){
 const points=new Map()
 function node(t,k){
 let a=PI/6+k*PI/3,x=t.x+2*cos(a),z=t.z+2*sin(a),id=cid(x,z)
 if(!points.has(id))points.set(id,{x,z})
 return points.get(id)}
 for(let t of map.values()){
 t.edges=[];t.border={}
 for(let k=0;k<6;k++){
 let [u,v]=DIRS[(11-k)%6]
 if(map.has(key(t.q+u,t.r+v)))continue
 let a=node(t,k),b=node(t,k+1);a.next=b;b.prev=a;a.type=t.f;a.cap=t.gorge?gorgeCap(t.f):t.opal?headland(t.f):0;t.edges.push(a);t.border[k]=a
 }}
 for(let a of points.values()){
 let b=a.next
 a.samples=[]
 for(let i=0;i<18;i++){
 let h=i/18,x=a.x+(b.x-a.x)*h,z=a.z+(b.z-a.z)*h
 a.samples.push({x,z,u:x,v:z,cap:a.cap,isCliff39:a.type===0||!!a.cap,cliff:a.cap||(a.type===0?1:a.type===1?.36:0)})}}
 let all=[]
 for(let a of points.values())for(let [i,p] of a.samples.entries()){
 p.before=i?a.samples[i-1]:a.prev.samples[17];p.after=i<17?a.samples[i+1]:a.next.samples[0];all.push(p)}
 for(let n=0;n<86;n++){
 for(const p of all){
  const a=p.before,b=p.after
  p.u2=.4*p.u+.3*(a.u+b.u)
  p.v2=.4*p.v+.3*(a.v+b.v)
  p.cliff2=.4*p.cliff+.3*(a.cliff+b.cliff)
 }
 for(let p of all){p.u=p.u2;p.v=p.v2;p.cliff=p.cliff2}}
 let index=new Map()
 for(let p of all){
 let dx=p.after.u-p.before.u,dz=p.after.v-p.before.v,r=hypot(dx,dz)
 let w=.53*noise(p.x*.96+4,p.z*.96)+.19*noise(p.x*3,p.z*3)+.063*noise(p.x*9,p.z*9)
 p.nx=dz/r;p.nz=-dx/r;p.dx=p.u-p.x+w*p.nx;p.dz=p.v-p.z+w*p.nz
 p.cliff=min(1,max(0,p.cliff+.58*noise(p.x,p.z)))
 if(p.isCliff39){
  let taper=1
  for(let i=1,b=p.before,c=p.after;i<=6;i++,b=b.before,c=c.after){
   if(!b.isCliff39||!c.isCliff39){taper=smooth01((i-1)/6);break}
  }
  const variation=smooth01((noise(p.u*.88+11,p.v*.88)+.25*noise(p.u*2,p.v*2)+.055)/.29)
  p.bluff41=taper*(p.cap?(.6+.4*variation)*(.62*p.cap+.38*p.cliff):variation)
 }
 index.set(cid(p.x,p.z),p)
 }
 for(let t of map.values()){
  t.shore=all.filter(p=>hypot(p.x-t.x,p.z-t.z)<2.95)
  t.coastBins=indexShore(t)
 }
 return index
}
function tide(t,x,z){
 let p=shores.get(cid(x,z))
 if(p)return [p.x+p.dx,p.z+p.dz,1,p.cliff]
 if(!t.shore.length||margin(x-t.x,z-t.z)>.85)return [x,z,0,0]
 let dx=0,dz=0,c=0,w=0,best=.73
 for(let a of localShore(t,x,z)){
 let d=(a.x-x)**2+(a.z-z)**2
 if(d>.73)continue
 best=min(best,d)
 let k=(.73-d)**2/(d+.001)**1.55
 dx+=k*a.dx;dz+=k*a.dz;c+=k*a.cliff;w+=k}
 if(!w)return [x,z,0,0]
 let a=1-sqrt(best/.73);return [x+dx*a/w,z+dz*a/w,a,c/w]
}

// Ridges and spurs are seeded by world coordinates, independent of placement order.
function geology(t){
 const seed=(t.q+12)*251+t.r+10,rand=i=>rnd(i,seed)
 const angle=.31+rand(1)*2.65
 let peak=t.q===0&&t.r===0?2.84:1.88+rand(2)*.94
 if(t.gorge)peak=1.46+.47*rand(2)+.052*(t.gorge-13)
 if(t.wind)peak=1.89+.61*rand(2)
 if(t.opal)peak=1.04+.39*rand(2)
 const shape=floor(4*rand(79))
 let root={x:t.x+(rand(3)-.5)*.51,z:t.z+(rand(4)-.5)*.49}
 let spurs=[]
 for(let i=0;i<5;i++){
 let theta=angle+[0,3.04,1.52,4.41,2.38][i]+rand(31+i)*.44
 let l=i<2?.76+rand(41+i)*.51:1.29+rand(41+i)*.61
 if(shape===1&&i===0)l=1.36
 if(shape===2&&i===1)l=.49
 spurs.push({dx:l*cos(theta),dz:l*sin(theta),l2:l*l,end:peak*(i<2?.65+.26*rand(12+i):.17+.28*rand(12+i)),width:i<2?(shape===3?1.13:.88):.69+.38*rand(50+i)})}
 return {root,peak,spurs,shape}
}
function broadleaf(id,colors,slim,far=false){
 if(!far&&['Oak','Birch'].includes(id))broadleaf(id+'#far',colors,slim,true)
 let pos=[],col=[]
 function piece(g,x,y,z,w,h,d,tint){
 if(g.index)g=g.toNonIndexed()
 let arr=g.attributes.position.array,c=rgb(tint)
 for(let i=0;i<arr.length;i+=3){pos.push(x+w*arr[i],y+h*arr[i+1],z+d*arr[i+2]);col.push(c.r,c.g,c.b)}
 g.dispose()}
 piece(new T.CylinderGeometry(.012,.025,.27,6),0,.122,0,1,1,1,slim?'cabda1':'654632')
 for(let j=0;j<5;j++){
 let a=j*2.39,r=j===4?0:slim?.047:.079,size=j===4?.125:.1+.026*rnd(j,34)
 piece(far?new T.IcosahedronGeometry(1):new T.DodecahedronGeometry(1),cos(a)*r,(slim?.261:.213)+j*.031,sin(a)*r,size*(slim?.72:1),size*(slim?1.54:1.1),size*(slim?.72:1),colors[j])}
 lib[id]=geometry(pos,col)
}
for(let [n,p] of Object.entries({Oak:'43733d 65913f 537e35 699840 85aa4c',Birch:'809c3a 79983d 90b445 9eba4a b1c65b',Rust:'9b442e c05c29 de7528 cd5926 e88a34',Honey:'b87125 d98924 e7ad31 e99229 f1c44b',Snow:'8ea3a0 c1d1cd b0c3c1 e0e9e3 f4faf7'}))broadleaf(n,p.split(' '),n==='Birch'||n==='Honey')
const slate='344858',oak='70422c',ivory='ffdfaa',brick='ad4030',glass='243d45',honey='ffb935'
function model(name,fn){
 let P=[],C=[]
 function put(g,h,x,y,z,rx=0,ry=0,rz=0){
 if(g.index)g=g.toNonIndexed()
 g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
 let color=rgb(h);P.push(...g.attributes.position.array)
 for(let i=0;i<g.attributes.position.count;i++)C.push(color.r,color.g,color.b)
 g.dispose()}
 const box=(h,x,y,z,w,l,d,r=0,a=0)=>put(new T.BoxGeometry(w,l,d),h,x,y,z,0,a,r)
 const cyl=(h,y,r,b,l,n=12,x=0,z=0)=>put(new T.CylinderGeometry(r,b,l,n),h,x,y,z)
 function roof(h,x,y,z,w,d){
 for(let sign of [-1,1])box(h,x+sign*w*.25,y+w*.16,z,w*.64,.025,d,-sign*.59)
 for(let j=0;j<6;j++)box(ivory,x,y+w*.026*j*2,z,w*(.80-.152*j),w*.06,d-.032)}
 fn(box,cyl,roof,put);lib[name]=geometry(P,C)
}
const timber='573525',thatch='b68140',chalk='e9c891',stoneTint='99816c'
let homes=[],wheels=[]
const flues={}
// Couronnes asymétriques et touffes fleuries. Une géométrie partagée par variété.
const petals31=[]
const blossoms=['Sakura','SakuraClair','Pommier','Bois35Prunier','Bois35Poirier']
function gardenTree(name,kind,leaves,far=false){
 if(!far&&!name.endsWith('Or'))gardenTree(name+'#far',kind,leaves,true)
 model(name,(box,cyl,roof,put)=>{
  let tall=kind==='spire',drape=kind==='willow',wide=name.startsWith('SakuraClair')
  cyl('6b4832',.164,.018,.036,.34,7)
  const lobe=(x,y,z,rx,ry,rz,i)=>{
   let g=far?new T.IcosahedronGeometry(1):new T.DodecahedronGeometry(1,0);g.scale(rx,ry,rz)
   put(g,leaves[i%leaves.length],x,y,z,.18*sin(i),i*.71,.14*cos(i))
  }
  for(let i=0;i<7;i++){
   let a=2.4*i,r=tall?.038:drape?.136:.124+.034*sin(14*i)
   let x=r*cos(a)*(wide?1.52:1),z=r*sin(a),h=.32+(wide?.095:.055)*sin(i*1.65)+(tall?i*.038:.0)
   if(!far){let start=new T.Vector3(0,.14+.012*i,0),tip=new T.Vector3(x,h,z)
   const twig=new T.CylinderGeometry(.009,.015,start.distanceTo(tip),5)
   twig.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),tip.clone().sub(start).normalize()))
   let mid=start.lerp(tip,.5);put(twig,'70442b',mid.x,mid.y,mid.z)}
   if(tall)lobe(x,h,z,.089,.167,.087,i)
   else if(drape){
    lobe(x,h+.052,z,.123,.119,.101,i)
    lobe(x*1.45,h-.073,z*1.45,.061,.17+.034*cos(i*9),.062,i+1)
   }else{
    lobe(x,h,z,.127+.024*cos(i),.096+.014*sin(i),.12,i)
    if(blossoms.includes(name))lobe(x*1.23,h+.046,z*1.23,.066,.059,.066,i+2)
   }
  }
  lobe(.013,tall?.626:.424,-.022,tall?.074:.137,tall?.168:.11,tall?.07:.134,2)
 })
}
gardenTree('Sakura','fan',['d05a81','f688a4','ffb1bc','ffcfcc','e77091','ffafb6'])
gardenTree('SakuraClair','fan',['e6969e','ffd2c9','ffe4dc','fff2e3','eaa3a3','ffe4d5'])
gardenTree('Pommier','fan',['acbf62','fff5cc','fff9e2','fedbbd','e7dfad','b1cc78'])
gardenTree('Peuplier','spire',['739338','528039','b6cb4a','85a93c'])
gardenTree('PeuplierOr','spire',['cf6825','ec982e','ffca4f','ce8020'])
gardenTree('Saule','willow',['7eaa43','589445','9abb4a','b0ce56','659c3b'])
gardenTree('SauleOr','willow',['c29538','b27233','dfb14a','d49c30'])
gardenTree('Couronne','fan',['5a8135','61923e','96ad42','b6cb56','74a63c'])
const flowerColours=['fffbea','ffcb21','ff5265','a690ff','689bff']
for(let [n,color] of flowerColours.entries()){
 model('Bouquet'+n,(b,c,r,put)=>{
  for(let j=0;j<5;j++){
   let a=2.4*j,l=.047*sqrt(j),x=l*cos(a),z=l*sin(a),h=.046+.036*rnd(j,n+70)
   c('568f3e',h*.43,.0036,.005,h,3,x,z)
   let flower=new T.CylinderGeometry(.029,.013,.024,6)
   put(flower,j===4&&n!==0?'fff3d4':color,x,h,z,.28*cos(a),a,.25*sin(a))
   if(j<3)c(n===1?'ec8d27':'ffcf46',h+.014,.011,.014,.009,5,x,z)
  }
 })
}
const blossomDust=new T.InstancedMesh(new T.CircleGeometry(1,5),new T.MeshBasicMaterial({side:T.DoubleSide,color:0xffbfd2}),150)
blossomDust.frustumCulled=false;scene.add(blossomDust)
const petalMatrix=new T.Matrix4()
function springBreeze(){
 let count=min(floor(150*profile34.particles),petals31.length*4)
 blossomDust.visible=season===0&&count>0&&breeze.value>.02
 if(!blossomDust.visible)return
 blossomDust.count=count
 for(let i=0;i<count;i++){
  const p=petals31[i%petals31.length],age=(clock*(.26+.09*rnd(i))+rnd(i,74))%1
  const gust=rareSky.blossom*(.63+.37*sin(p.x*1.6-clock*1.19))
  let size=.017*sin(PI*age)*min(1,breeze.value*2+gust)*(1+.59*gust)*riseAt(p.x,p.z,.92)
  petalMatrix.makeRotationFromEuler(turn33.set(clock*2.7+i,clock+i,clock*2+i))
  petalMatrix.scale(axis33.set(size,size*.53,size))
  const flight=age*(.73*breeze.value+gustAt(p.x,p.z,clock-age*3.1))*(1.15+.93*rnd(i,52))
  petalMatrix.setPosition(p.x+.14*cos(i*8)+flight*band58.value.x,p.y+.36*p.k*(1-age)+.03*sin(clock*4+i),p.z+.12*sin(clock*1.4+i)+flight*band58.value.y)
  if(gust>0){
   petalMatrix.elements[13]+=.18*gust*age*sin(i+5*age)
   petalMatrix.elements[14]+=.39*gust*age*cos(i+4*age)
  }
  blossomDust.setMatrixAt(i,petalMatrix)
 }
 blossomDust.instanceMatrix.needsUpdate=true
}
// Plusieurs groupes par prairie, avec des lisières dégagées autour des bâtiments.
model('Haie',(box,cyl,roof,put)=>{
 for(let j=0;j<3;j++){
  const g=new T.IcosahedronGeometry(.079+j*.012,0)
  g.scale(1.13,.91+.19*j,.94)
  put(g,['43632d','719431','558436'][j],.068*(j-1),.057+.013*j,.028*sin(j*4),.2,j,.3)
 }
})
model('Fougere',(box,cyl,roof,put)=>{
 for(let i=0;i<7;i++){
  const a=i*2.39
  let g=new T.OctahedronGeometry(1);g.scale(.018,.012,.08)
  put(g,i%2?'77a636':'a6be55',.045*sin(a),.039,.045*cos(a),-.46-.22*sin(i),a)
 }
})
model('Champignon',(box,cyl,roof,put)=>{
 for(let i=0;i<3;i++){
  let h=.042+.011*i,x=.04*(i-1),z=.031*sin(i*3.8)
  cyl('ffe4bc',h/2,.01,.015,h,5,x,z)
  cyl(i===0?'ec9027':'cb4225',h,.009,.029+.005*i,.031,7,x,z)
 }
})
// Silhouettes par milieu. Même tronc et même ancrage pendant les quatre saisons.
// Hauteur, rayon, forme, printemps (ombre et soleil), été, automne.
const woods35={
 Erable:[.64,.211,'fan','8cba42','c2d960','58863c','d82f1b'],
 Hetre:[.74,.224,'dome','598e3b','9bb84e','366c3a','ad6936'],
 Chataignier:[.68,.255,'fork','749737','c0c955','4a712f','dc881b'],
 Aulne:[.57,.156,'fork','497e40','83b454','286150','799046'],
 Meleze:[.87,.171,'spire','83b54b','bed950','568d4b','eeb336'],
 PinMaritime:[.67,.24,'table','255749','588452','315e46','365d42'],
 Cypres:[.84,.084,'spire','285444','467a42','295a3e','3a623c'],
 Olivier:[.44,.202,'fork','698564','a3b381','788e66','8a935d'],
 Noyer:[.64,.248,'dome','5e8a34','a0c550','43782f','ac8626'],
 Prunier:[.48,.174,'fan','e6bac4','fff4ea','6a9939','d77127'],
 Poirier:[.56,.158,'dome','e6e9a4','fff9e0','86ab36','cf7b24'],
 Ancetre:[.96,.52,'fork','4d7832','9bb039','47722d','b4511e']
}
const evergreen35=/Cedre|PinMaritime|Cypres|Olivier|Bambou/
const larch35=[]
function timber35(put,a,b,ra,rb,color='654632',n=5){
 let start=new T.Vector3(...a),end=new T.Vector3(...b)
 const log=new T.CylinderGeometry(rb,ra,start.distanceTo(end),n,1,true)
 log.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),end.clone().sub(start).normalize()))
 start.lerp(end,.5);put(log,color,start.x,start.y,start.z)
}
for(const [type,[h,r,kind,dark,pale]] of Object.entries(woods35))for(const far of [false,true]){
 const name='Bois35'+type+(far?'#far':''),pine=kind==='table',giant=type==='Ancetre',lean=pine?.137:type==='Olivier'?.07:.021
 model(name,(box,cyl,roof,put)=>{
  const limb=(a,b,u,v)=>timber35(put,a,b,u,v,'654632',far?4:6)
  const base=giant?.094:type==='Olivier'?.046:r*.095+.009
  let fork=h*(pine?.624:giant?.345:.39)
  limb([0,-.013,0],[lean*.75,fork*.62,0],base*1.23,base*.83)
  limb([lean*.75,fork*.62,0],[lean,fork,.01],base*.86,base*.71)
  if(giant||type==='Olivier')for(let j=0;j<6;j++){
   let a=2.4*j
   limb([0,.146,0],[base*2.35*cos(a),.019,base*2.35*sin(a)],base*.65,base*.21)
  }
  if(kind==='spire'){
   limb([lean,fork,.01],[0,h,0],.017,.003)
   if(type==='Meleze'){
    for(let i=0;i<(far?6:15);i++){
     let a=i*2.4,f=i/(far?6:15),y=h*(.34+.57*f),w=(1-f*.67)*r
     limb([lean*(1-f),y,0],[w*cos(a),y+.025,w*sin(a)],.008,.002)
    }
    for(let j=0;j<5;j++){
     let f=j/5,w=r*(1-.82*f),y=h*(.36+.134*j)
     const cap=new T.ConeGeometry(w,.23-.033*f,far?5:8,1)
     cap.rotateY(j*2.4);put(cap,j%2?pale:dark,.016*(1-f),y+.049,0,.068*sin(j),0,.085*cos(j))
    }
   }else for(let i=0;i<4;i++){
    let g=new T.IcosahedronGeometry(1),w=r*(1-i*.167)
    g.scale(w,.175,w*.92);put(g,i%2?dark:pale,lean*(1-i*.33),h*(.355+.159*i),0)
   }
   return
  }
  const n=giant?11:far?5:7
  for(let i=0;i<n;i++){
   let a=2.4*i+(giant?.37:.11),f=i/(n-1),d=r*(i===n-1?0:(.55+.21*sin(i*3.48)))
   let x=lean+d*cos(a),z=d*sin(a)
   let y=h*((pine?.875:.625)+(pine?.05:.10)*sin(2.07*i)+f*(pine?.042:kind==='dome'?.246:.144))
   let w=r*(.54+.12*cos(i*3.7)),ry=pine?w*.48:kind==='dome'?h*.218:w*(kind==='fan'?1.04:.82)
   if(!far||giant||pine){
    let elbow=[lean+(x-lean)*.73,fork+(y-fork)*.43,z*.39]
    limb([lean,fork,.01],elbow,base*.59,base*.36)
    limb(elbow,[x,y,z],base*.38,base*.11)
   }else if(i===0)limb([lean,fork,.01],[lean,y+.049,0],base*.77,.009)
   let g=far?new T.IcosahedronGeometry(1):new T.DodecahedronGeometry(1)
   g.scale(w,ry,w*(.78+.22*sin(i)))
   put(g,i%3===0||i===n-1?pale:dark,x,y,z,.14*sin(i),a,.16*cos(i))
   if(!far&&giant){
    const small=new T.IcosahedronGeometry(1)
    small.scale(w*.73,ry*.76,w*.82)
    put(small,i%2?dark:pale,x*1.29,y-.06,z*1.29)
   }
  }
 })
 if(type==='Meleze'){
  const pos=lib[name].attributes.position
  larch35.push({name,pos,base:pos.array.slice()})
 }
}
// Futaie, clairières et bois mort.
model('Souche35',(box,cyl,roof,put)=>{
 cyl('62412d',.079,.062,.083,.15,8)
 cyl('cf9252',.156,.057,.058,.008,8)
 cyl('ac6b38',.161,.031,.031,.004,7)
 for(let j=0;j<5;j++)timber35(put,[0,.081,0],[.122*cos(j*2.4),.012,.122*sin(j*2.4)],.032,.012)
})
model('Tronc35',(box,cyl,roof,put)=>{
 timber35(put,[-.264,.062,0],[.265,.058,0],.062,.047,'674134',8)
 for(let j of [-1,1])put(new T.CylinderGeometry(.047-j*.007,.047-j*.007,.009,8),'e5b775',.264*j,.059,0,0,0,1.571)
 for(let j=0;j<4;j++){
  const g=new T.IcosahedronGeometry(1);g.scale(.073,.021,.047);put(g,'7a9c3d',.088*j-.19,.113,.011*sin(j*3))
 }
 timber35(put,[.048,.079,0],[.102,.177,-.06],.025,.013)
})
model('Chicot35',(box,cyl,roof,put)=>{
 timber35(put,[0,0,0],[.013,.318,0],.045,.032,'76604d')
 timber35(put,[.01,.31,0],[-.045,.51,.02],.034,.013,'8a7057')
 for(let j=0;j<4;j++)timber35(put,[.01,.15+j*.06,0],[.14*cos(2.4*j),.28+j*.06,.135*sin(2.4*j)],.019,.005,'73604e')
})
model('Bruyere35',(box,cyl,roof,put)=>{
 for(let j=0;j<7;j++){
  let g=new T.OctahedronGeometry(1);g.scale(.026,.07+.026*cos(j),.029)
  put(g,j%3===1?'825084':j%3?'b46694':'657b39',.064*cos(j*2.4),.073,.058*sin(j*2.4),.25,j*2.4)
 }
})
function species35(t,x,z,id,v,w,near,edge){
 if(t.f!==1&&t.f!==3&&t.f!==6&&t.f!==0)return id
 const rock=near.some(a=>a.f===0&&hypot(a.x-x,a.z-z)<4.03)
 const wet=near.some(a=>a.f===4&&hypot(a.x-x,a.z-z)<2.78)
 const farm=near.some(a=>[2,5].includes(a.f)&&hypot(a.x-x,a.z-z)<3.7)
 const sea=edge<.84&&t.shore.some(p=>(p.x+p.dx-x)**2+(p.z+p.dz-z)**2<1.10)
 const zone=noise(x*.43+17,z*.43-5)+.39*noise(x*1.06,z*1.06)
 if(rock&&v<.59)return 'Bois35Meleze'
 if(wet&&v<.66)return 'Bois35Aulne'
 if(sea&&v<.71)return 'Bois35PinMaritime'
 if(t.f===6&&!rock&&v<.66)return v<.4?'Bois35Olivier':'Bois35Cypres'
 if(farm&&v<.48)return 'Bois35'+(v<.14?'Noyer':v<.3?'Prunier':'Poirier')
 if(t.f===1&&v<.61)return 'Bois35'+(zone+w*.17>.19?'Erable':zone+w*.14<-.045?'Hetre':'Chataignier')
 return id
}
function closeup35(title,x,y,z,span,yaw){
 const target=new T.Object3D();target.position.set(x,y,z)
 feature(title,target,span,yaw)
}

// Les cultures sont des variantes de la famille field. Le choix reste stable
// pendant l'année et tient compte des voisins de toute la parcelle.
const crops36={
 ...gorgeCrops,
 ble:['Blé',1,'Semis','Moisson','Chaumes','Repos','cda253'],
 soleil:['Tournesols',2,'Levée','Floraison','Récolte des graines','Repos','ab803d'],
 lavande:['Lavande',1,'Jeunes pousses','Coupe des fleurs','Taille','Repos','ac8458'],
 mais:['Maïs',2,'Semis','Épis verts','Récolte','Repos','ac8041'],
 colza:['Colza',1,'Floraison','Moisson','Chaumes','Repos','b28b4a'],
 vigne:['Vignes',2,'Débourrement','Raisins verts','Vendanges','Cépages au repos','a17849'],
 maraichage:['Jardins irrigués',2,'Plantation','Feuillage','Récolte','Repos','87643e'],
 jardin:['Potager',2,'Plantation','Maturation','Cueillette','Repos','8c5c37'],
 foin:['Prairie de fauche',1,'Herbe tendre','Fenaison','Regain','Repos','97a440']
}
const seasonalClock36=()=>clock-farmRest
let farmAges36=new Map(),yearAt36=0,yearMode36=-1,season36=-1
function farms36(map){
 const now=seasonalClock36()
 if(season36!==season||yearMode36!==mode){
  season36=season;yearMode36=mode;yearAt36=clock;farmAges36.clear()
 }
 const groups=new Map()
 for(const t of map.values())if(t.f===5){
  if(!groups.has(t.zone))groups.set(t.zone,[])
  groups.get(t.zone).push(t)
 }
 for(const fields of groups.values()){
  const near=new Set(),a=fields[0]
  for(const t of fields)for(const [u,v] of DIRS){
   let n=map.get(key(t.q+u,t.r+v))
   if(n&&n.f!==5)near.add(n)
  }
  const has=f=>[...near].some(n=>n.f===f)
  // Les scènes de démonstration peuvent commencer avec une variété donnée.
  let type=fields.map(t=>t.variety36).find(Boolean)
  const local=rnd(a.q+413,a.r+88)
  if(a.gorge)type='safran'
  if(!type)type=has(4)?'maraichage':has(6)?(has(1)?'lavande':'vigne'):has(0)?'foin':
    has(2)&&fields.length===1?'jardin':has(1)?'mais':has(3)?(local<.48?'colza':'soleil'):
    ['soleil','colza','ble','ble'][floor(local*4)]
  const info=crops36[type]
  const furrow=furrows(fields,near,fields.length>1?.39:rnd(230,(a.q+4)*317+53*(a.r+4))*2.8)
  for(const t of fields){
   t.furrow=furrow
   t.crop36=type
   const k=key(t.q,t.r)+'/'+type
   if(!farmAges36.has(k)&&!(ghost&&ghost.q===t.q&&ghost.r===t.r))farmAges36.set(k,now+(seasonSource?3.6:0))
   t.farmStart=farmAges36.get(k)??now
  }
  closeup35(a.wind?windNames[5]+' · '+['Repiquage','Croissance','Moisson','Repos'][season]:info[0]+' · '+info[2+season],a.x,.184,a.z,4.29,.58)
 }
}
function nextSeason36(){
 if(mode===4||!$('year36').checked||seasonFade||ghost||drop||clock-yearAt36<60)return
 $('season').selectedIndex=(season+1)%4;$('season').onchange()
}
$('year36').onchange=()=>{yearAt36=clock;if($('year36').checked){paused=false;pause()}}
// Un tablier court, posé au-dessus d’une rigole et réutilisé entre les parcelles.
model('Passerelle422',(box)=>{
 for(let side of [-1,1])box('633e26',0,.014,side*.075,.32,.022,.021)
 for(let j=-2;j<=2;j++)box(j%2?'bc844e':'d3a66c',j*.062,.037,0,.057,.024,.195+.009*cos(j*4))
})
const cropShapes36=[]
// Une même topologie avec quatre états par sommet. Pendant la transition,
// tiges, boutons, fruits et feuilles évoluent sans recréer les rangs.
for(const type of [...Object.keys(crops36),'bette'])for(const far of [false,true]){
 const name='Culture36'+type+(far?'#far':''),stages=[]
 for(let s=0;s<4;s++){
  model(name,(box,cyl,roof,put)=>{
   const winter=s===3,ripe=s===2,young=s===0
   function head(x,y,z,w,h,d,color,angle=0){
    let g=new T.OctahedronGeometry(1);g.scale(w,h,d)
    put(g,color,x,y,z,0,angle,.12)
   }
   function rod(a,b,w,color){timber35(put,a,b,w,w*.72,color,far?3:4)}
   const green=['7fad39','52792c','99a231','8a7049'][s]
   const leaf=['a0cf42','84ad37','d09d31','ba9663'][s]
   const stem=['79a23b','588530','977138','99734d'][s]
   if(type==='safran')saffron(s,far,head)
   else if(type==='soleil'){
    const h=[.102,.317,.282,.024][s],w=[.004,.063,.052,.0002][s]
    rod([0,0,0],[.021,h,0],.011,stem)
    for(let i=0;i<(far?1:4);i++){
     let a=i*2.39,y=h*(.34+.1*i),l=w+.008
     head(l*.65*cos(a),y,l*.65*sin(a),l,.026*h/.31,l*.51,i%2?leaf:green,-a)
    }
    let tilt=ripe?1.86:1.04
    const disk=(rad,z,c,n)=>put(new T.CylinderGeometry(rad,rad,.016*(w/.063),n),c,.021,h+z*cos(tilt),z*sin(tilt),tilt)
    disk(w,0,ripe?'c78a25':'ffcb14',far?7:12);disk(w*.61,w*.21,ripe?'50351e':'753609',far?5:9)
    if(!far)for(let i=0;i<11;i++){
     let a=i*PI*2/11,r=w*.95
     const g=new T.OctahedronGeometry(1);g.scale(w*.38,w*.127,w*.27);g.rotateY(-a)
     put(g,ripe?'e09a25':i%2?'ffb709':'ffe225',.021+r*cos(a),h-r*sin(a)*sin(tilt),r*sin(a)*cos(tilt),tilt)
    }
   }else if(type==='lavande'){
    const H=[.085,.211,.079,.055][s],w=H*.49
    head(0,.034,0,.088,.058,.081,winter?'78877b':'59885d')
    for(let i=0;i<(far?4:9);i++){
     let a=i*2.4,x=.07*cos(a),z=.066*sin(a),h=H*(.78+.22*rnd(i,82))
     if(!far)rod([x*.46,.02,z*.43],[x,h,z],.005,'63802d')
     head(x,h,z,w*.187,w*.48,w*.187,s===1?['7951bb','bd81eb','8a58d9','ab63d9'][i%4]:green)
    }
   }else if(type==='mais'){
    let h=[.094,.313,.348,.04][s]
    rod([0,0,0],[0,h,0],.013,stem)
    for(let j=0;j<(far?3:6);j++){
     let a=j*2.4,x=h*.14*cos(a),z=h*.14*sin(a)
     let g=new T.OctahedronGeometry(1);g.scale(h*.27,h*.026,h*.079)
     put(g,j%2?leaf:green,x,h*(.42+.084*j),z,0,-a,.68)
    }
    head(.023,h*.70,.01,h*.055,h*.125,h*.056,ripe?'fabc26':'93aa38')
    head(0,h,0,h*.039,h*.137,h*.038,ripe?'ffe69b':'a6be52')
   }else if(type==='vigne'){
    // Les rangs sont alignés sur Z. Les raisins pendent sous la zone feuillée.
    const vine=(a,b,w)=>timber35(put,a,b,w,w*.69,'623d24',far?3:5)
    vine([-.015,-.008,-.04],[.009,.105,.006],.017)
    for(const sign of [-1,1]){
     vine([.009,.101,.006],[-.006,.16,sign*.057],.011)
     vine([-.006,.16,sign*.057],[.002,.163,sign*.094],.008)
     box('554937',0,sign===1?.147:.246,0,.005,.006,.187)
    }
    // Limbe palmé plié autour de la nervure centrale. Deux faces, éclairées indépendamment.
    const w=young?.043:winter?.0001:.064
    for(let i=0;i<(far?4:9);i++){
     const x=.036*sin(i*2.4),z=(i%3-1)*.067,y=.222+.042*sin(i*4.1)+.018*(i>5)
     const color=(i===3||i===7)?green:i%2?['8eb947','46732a','b65729','826543'][s]:leaf
     if(far){head(x,y,z,w,w*.69,w*1.16,color,i*.83);continue}
     const lobes=[[0,-.52],[.6,-.83],[.58,-.38],[1,-.12],[.72,.23],[.41,.22],[.56,.54],[0,1.14],[-.56,.54],[-.41,.22],[-.72,.23],[-1,-.12],[-.58,-.38],[-.6,-.83]]
     const points=lobes.map(([u,v])=>[u*w,w*(-.3*abs(u)-v*v*.26),v*w]),faces=[]
     for(let k=0;k<points.length;k++){
      const a=points[k],b=points[(k+1)%points.length]
      faces.push(0,0,0,...b,...a,0,0,0,...a,...b)
     }
     let g=new T.BufferGeometry()
     g.setAttribute('position',new T.Float32BufferAttribute(faces,3))
     put(g,color,x,y+.015,z,.57+.31*cos(i),i*2.4,.4*sin(i))
    }
    for(const sign of [1,-1]){
     let x=.066*sign,z=.027*sign,r=young||winter?.0001:ripe?.0165:.011
     if(!far)vine([.018*sign,.211,z],[x,.15,z],.005)
     for(let j=0;j<(far?3:9);j++){
      const row=j<4?0:j<7?1:j-5
      const ax=x+sign*(j===3?-.013:j===0||j===6?.006:.013),az=z+(row<2?(j%3-1)*r*1.41:0)
      let shade=ripe?['7a42a2','492061','a366ca'][j%3]:'b2ce47'
      if(far)head(x,.162-.029*j,z,r*(1.9-j*.42),r*1.56,r*(2-j*.43),shade)
      else shape37(put,shade,ax,.164-.021*row,az,r,r*1.16,r)
     }
    }
   }else if(type==='maraichage'||type==='bette'){
    // Deux silhouettes complémentaires, avec le même nombre de sommets à chaque saison.
    const chard=type==='bette',size=[.52,1,1.05,.057][s]
    const tones=chard?['496c29','789b32','a8bc42']:['36735a','589c68','a4c85a']
    for(let i=0;i<(far?3:6);i++){
     const a=i*2.4,r=size*(chard?.036:.052),h=size*(chard?.072:.049)
     const blade=new T.OctahedronGeometry(1)
     blade.scale(.047*size,h,.064*size)
     put(blade,winter?'a68c68':tones[i%3],r*cos(a),h*.81,r*sin(a),0,1.57-a,-.31)
     if(chard&&!far)rod([0,0,0],[r*cos(a),h*1.35,r*sin(a)],.009*size,ripe?'af2641':'c7523b')
    }
    const w=size*(chard?.031:.06)
    head(0,.067*size,0,w,w*1.04,w,chard?(ripe?'a73044':'ca5533'):young?'bbdf70':'c4de89')
   }else if(type==='jardin'){
    for(let j=0;j<(far?3:6);j++){
     const a=j*2.4,w=[.036,.062,.07,.006][s]
     head(.046*cos(a),w*.79,.04*sin(a),w,w*.72,w*.54,j%2?green:'77a439',-a)
    }
    const w=[.001,.032,.06,.0001][s]
    for(let i=0;i<(far?1:5);i++)head(.021*cos(i*2.4),.103,.022*sin(i*2.4),w*.95,w*.84,w*.86,ripe?(i%2?'d6550a':'fd8e17'):'93bf3f')
   }else{
    const rape=type==='colza',hay=type==='foin'
    let h=(rape?[.196,.203,.044,.024]:hay?[.096,.182,.098,.039]:[.076,.204,.044,.025])[s]
    for(let i=0;i<(far?4:7);i++){
     let a=i*2.4,x=.063*cos(a),z=.054*sin(a),y=h*(.72+.29*rnd(i,878))
     let gold=!hay&&s>=1
     const col=gold?(i%2?'cf8c30':'efb74b'):hay&&s===1?'9eae42':i%2?green:leaf
     let g=new T.OctahedronGeometry(1);g.scale(.011,y*.53,.013)
     put(g,col,x*.76,y*.48,z*.78,0,-a,-.12)
     let bloom=rape&&young,r=bloom?.033:.016
     head(x*.84,y,z*.82,r,bloom?.023:y*.197,r,bloom?i%2?'ffd20b':'ffeb38':gold?i%2?'ffc042':'ffe299':hay&&s===1?'ddd273':leaf)
    }
   }
  })
  let g=lib[name];stages.push({p:g.attributes.position.array.slice(),c:g.attributes.color.array.slice()})
  if(s<3)g.dispose()
 }
 const g=lib[name];g.boundingSphere=new T.Sphere(new T.Vector3(0,.16,0),.38)
 cropShapes36.push({g,stages})
}
function cropSnapshot36(){
 return cropShapes36.map(({g})=>({p:g.attributes.position.array.slice(),c:g.attributes.color.array.slice()}))
}
function tintCrop36(prior=null,time=5){
 cropShapes36.forEach(({g,stages},idx)=>{
  const attrs=g.attributes,goal=stages[season],old=prior?.[idx]
  const f=smooth01((time-.30-.27*rnd(idx,99))/2.15)
  for(const [k,attr] of [['p',attrs.position],['c',attrs.color]]){
   const data=attr.array
   if(!old||time>=3.5)data.set(goal[k])
   else for(let j=0;j<data.length;j+=9){
    for(let i=j;i<j+9;i++)data[i]=old[k][i]+(goal[k][i]-old[k][i])*f
   }
   attr.needsUpdate=true
  }
  g.computeVertexNormals()
 })
}
model('Cagette36',(b,c,r,put)=>{
 b('ae7040',0,.038,0,.142,.066,.094)
 for(const s of [-1,1])for(let i=0;i<2;i++)b('e1a755',0,.032+i*.038,s*.05,.15,.018,.01)
 for(let i=0;i<7;i++)put(new T.IcosahedronGeometry(.022,0),i%2?'794878':'96587a',.046*cos(i*2.4),.077,.024*sin(i*2.4))
})
model('Botte36',(b,c,r,put)=>{
 put(new T.CylinderGeometry(.087,.087,.134,12),'dba348',0,.089,0,0,0,PI/2)
 for(let s of [-1,1])put(new T.CylinderGeometry(.089,.089,.009,12),'986b2e',s*.036,.089,0,0,0,PI/2)
})
model('Charrette36',(b,c,roof,put)=>{
 for(let i=0;i<5;i++)b(i%2?'986137':'c68746',0,.092,.043*(i-2),.296,.023,.04)
 for(let j of [-1,1]){
  b('66452d',.085,.068,.071*j,.59,.018,.018)
  for(let i=0;i<2;i++)b('ba8048',0,.115+i*.037,.108*j,.298,.03,.013)
  for(let x of [-.126,.126])b('76452b',x,.138,.108*j,.012,.104,.018)
  let z=.128*j
  put(new T.TorusGeometry(.077,.012,4,11),'493325',-.026,.078,z)
  for(let i=0;i<4;i++)b('9e6637',-.026,.078,z,.152,.012,.014,i*.7854)
  put(new T.CylinderGeometry(.02,.02,.042,6),'dea76b',-.026,.078,z,PI/2)
  b('755032',.139,.053,.073*j,.021,.095,.019)
 }
 for(let i=0;i<3;i++){
  const g=new T.IcosahedronGeometry(1);g.scale(.054,.073,.065)
  put(g,i%2?'ebc37a':'e0aa5d',-.084+i*.088,.147,.029*sin(i*3.8))
  c('8c5a37',.209,.011,.014,.018,6,-.084+i*.088,.029*sin(i*3.8))
 }
})

model('Panier36',(b,c,r,put)=>{
 c('ae7040',.038,.069,.043,.071,10)
 for(let i=0;i<6;i++)put(new T.IcosahedronGeometry(.027,0),i%2?'f6b548':'c8631c',.041*cos(i*2.4),.082,.041*sin(i*2.4))
})

function understory(t,hash,onPath,crop,trees){
 const {x:X,z:Z,f,H}=t
 if(f===5){
  for(let i=0;i<88;i++){
   let a=i*PI/44,d=.53
   while(d<1.78&&crop(X+d*cos(a),Z+d*sin(a)))d+=.05
   let x=X+(d+.074)*cos(a),z=Z+(d+.074)*sin(a)
   if(margin(x-X,z-Z)<.12||noise(x,z)<.06||onPath(x,z)||H(x,z)<.087)continue
   if(t.wind||t.near37?.some(n=>n.f===5&&hypot(n.x-x,n.z-z)<2.06))continue
   if(t.opal||t.gorge){
    if(i%3===0)obj(t.opal?'Muret310Opale':'Muret3102',x,H(x,z)-.017,z,1.08,-a+1.57)
   }else obj('Haie',x,H(x,z)-.028,z,.78+.49*hash(425+i),-a+1.57)
  }
 }
 if(f===1){
  let pieces=0
  for(let i=0;i<38&&pieces<3;i++){
   let x=X+(hash(45000+i)-.5)*2.32,z=Z+(hash(47000+i)-.5)*2.41,a=hash(49100+i)*6.28
   let wide=pieces===0?.282:.14
   if(margin(x-X,z-Z)<.32||trees.some(([u,v])=>hypot(u-x,v-z)<wide)||H(x,z)<.094||H(x,z)>.29)continue
   if([-wide,0,wide].some(k=>onPath(x+k*cos(a),z-k*sin(a))||abs(H(x+k*cos(a),z-k*sin(a))-H(x,z))>.043))continue
   let id=pieces===0?'Tronc35':pieces===1?'Souche35':hash(9850)<.36?'Chicot35':'Champignon'
   if(id!=='Champignon'||season!==3)obj(id,x,H(x,z)-.014,z,.91,a)
   if(!pieces)closeup35('Sous-bois',x,H(x,z)+.121,z,2.52,a+.17)
   pieces++
  }
 }
 if(![1,3,6].includes(f))return
 for(let j=0;j<(f===1?96:47);j++){
  let x=X+(hash(24061+j)-.5)*D,z=Z+(hash(24651+j)-.5)*4
  const shade=noise(x*1.55,z*1.55)
  if(shade<-.09||f===3&&clearing(t,x,z,noise)||margin(x-X,z-Z)<.11||onPath(x,z))continue
  const h=H(x,z)
  if(h<.083||h>.68)continue
  const shrub=shade>.19
  if(trees.some(([i,k])=>hypot(i-x,k-z)<.11))continue
  if(!shrub&&f!==1)continue
  let id=shrub?'Haie':j%5===1?'Champignon':'Fougere'
  if(f===1&&j%13===1)id='Bruyere35'
  if(f===6&&shrub&&j%3===0)id='Bruyere35'
  if(id==='Champignon'&&season===3)continue
  if(t.opal&&shrub)id=j%4?'Bruyere35':'Ajonc37'
  if(t.wind&&shrub)id='Fougere'
  obj(id,x,h-.018,z,.61+.63*hash(5110+j),j*2.4)
 }
}
// Les variations de volume utilisent la même courbe sur les anciennes
// terres et les nouvelles. Hors Souffle, les proportions restent inchangées.
const crownGrowth=[.77,.82,.9,1.09,1.18,1.31,1.45]
const groveGrowth=[.69,.75,.83,.97,1.04,1.16,1.26]
const flowerGrowth=[.45,.56,.7,.87,.96,1.06,1.16]
const cropGrowth=[.82,.88,.95,1.04,1.1,1.19,1.28]
function springGarden(t,hash,onPath,trees,marginAt,center,isCrop){
 const {x:X,z:Z,f,H}=t
 if(f===0||f===4&&t.canyon)return
 const clusters=[0,4,8,11,5,6,6][f]
 const bloom=growth(t,flowerGrowth)
 const side=growth(t,groveGrowth)
 function safe(x,z,pad){
  if(f===3&&clearing(t,x,z,noise)||marginAt(x,z)<pad||onPath(x,z))return false
  const height=H(x,z)
  if(height<.085||height>.30)return false
  if(f===5&&isCrop(x,z)||f===2&&hypot(x-center.x,z-center.z)<.47)return false
  return !trees.some(([u,v])=>hypot(u-x,v-z)<pad)
 }
 if(f===3||f===4||f===5){
  const count=f===3?(t.wind?1:2):f===4?(t.stream?1:2):1
  for(let i=0,placed=0;i<36&&placed<count;i++){
   let a=hash(6190+i)*PI*2,d=.78+.85*hash(6390+i)
   let x=X+d*cos(a),z=Z+d*sin(a)
   if(!safe(x,z,.235))continue
   if(f===4&&(t.water(x,z)>.54||t.stream&&t.water(x,z)<.31))continue
   const id=f===4?(placed===1?'Bois35Aulne':'Saule'):f===5?'Peuplier':
    t.gorge?'Bois35Abricot':t.opal?'Bois35PinMaritimeOpale':t.wind?'Sakura':placed?'Pommier':'Birch'
   obj(id,x,H(x,z)-.024,z,(.79+.41*hash(i+2120))*side.scale,id==='Bois35PinMaritimeOpale'?.27+.29*noise(x,z):a,side.unfold)
   trees.push([x,z]);placed++
  }
 }
 if(season!==0)return
 for(let j=0;j<clusters;j++){
  const u=X+3.45*(hash(7900+j)-.5),v=Z+3.52*(hash(8400+j)-.5)
  const type=t.opal?[1,2,4][j%3]:t.wind?[0,2,3][j%3]:floor(hash(9100+j)*5)
  for(let k=0;k<8;k++){
   let a=hash(12350+j*10+k)*6.28,d=.12*sqrt(k)
   let x=u+cos(a)*d*1.28,z=v+sin(a)*d*.81
   if(!safe(x,z,.079))continue
   obj('Bouquet'+(k===6?(type+1)%5:type),x,H(x,z)-.009,z,(.63+.54*hash(532+j*15+k))*bloom.scale,a,bloom.unfold)
  }
 }
}

// Portes sur rue, contrevents, lucarnes et faîtages. Toutes les faces sont modélisées.
function atelier310(n,b,c,put,w,h,pitch,tiles){
 const idx=['Longere','Colombages','Pecheur','Alpage','Brique','Chalet-01','Chalet-02','Chalet-03','Auberge','Hydro'].indexOf(n)
 const blue=['678358','556a75','338489','568079','76a298','67523d','8c4e33','4c7782','486d62','985132'][idx]
 shutterPaint311[n]=blue
 const pale='ffebbc',coal='37291e',oak='805334',light='cb9660',height=h+w*pitch*.5
 // Assise enterrée, moellons et marches offrant un seuil au niveau du chemin.
 b('756351',0,.012,0,w+.011,.115,.229)
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   b(['b7a283','a89178','d4be98','968675'][(j+idx)%4],s*(w*.5+.007),.066-(j%2)*.012,(j-1.5)*.056,.012,.034,.054)
  }
  for(let x of [-.29,.29]){
   let u=x*w
   b(pale,u,.102,s*.132,.065,.008,.02)
   b('392b22',u,.138,s*.132,.034,.004,.004)
   if(s<0)b(blue,u-x*.113,.138,s*.129,.018,.056,.009)
   if(s<0)b(blue,u+x*.115,.138,s*.129,.018,.056,.009)
  }
  if(h>.218){
   b('f8d69c',0,.207,s*.129,.136,.01,.024)
   for(let x of [-.034,.034])b('603928',x,.239,s*.131,.005,.046,.006)
  }
  // Bardage et colombages sur les côtés.
  for(let z of [-.1,.1])b(timber,s*(w*.5+.002),(h+.083)*.5,z,.014,h-.078,.017)
  if(h>.216){
   b(timber,s*(w*.5+.002),.19,0,.016,.017,.222)
   b(timber,s*(w*.5+.002),h-.015,0,.015,.017,.222)
   b(blue,s*(w*.5+.008),.229,-.027,.012,.061,.085)
   b('f2b363',s*(w*.5+.015),.227,-.026,.006,.039,.037)
   b(oak,s*(w*.5+.02),.227,-.026,.004,.04,.004)
  }
 }
 b('bda587',0,.035,.149,.108,.042,.062)
 b('907e68',0,.018,.187,.134,.034,.036)
 b(coal,0,.116,.13,.076,.133,.019)
 for(let j=-1;j<2;j++)b(j===0?'92603a':'a66a3f',j*.018,.113,.141,.017,.116,.009)
 for(let y of [.071,.145])b('61412d',0,y,.147,.055,.009,.006)
 b('ecc078',.019,.103,.151,.009,.011,.008)
 b(pale,0,.176,.14,.093,.013,.024)
 for(let i=0;i<8;i++){
  const t=(i-3.5)*.041
  b(tiles[i%3],0,height+.035+.002*sin(i),t,.043,.018,.04)
 }
 const shade=tiles[1]
 // Lucarne orientée vers le versant opposé à la cheminée.
 if([1,4,5,6,8].includes(idx)){
  let x=-w*.33,y=h+w*pitch*.213
  b('ead4aa',x+.019,y,.028,.097,.077,.081)
  b(timber,x-.031,y,.028,.012,.067,.067)
  b('f7b252',x-.039,y,.028,.006,.045,.044)
  b(timber,x-.043,y,.028,.005,.049,.006)
  for(let s of [-1,1])put(new T.BoxGeometry(.128,.016,.073),shade,x+.017,y+.051,.028+s*.028,s*.61,0,0)
 }
 if(n==='Pecheur'||n==='Chalet-03'||n==='Longere'){
  for(let s of [-1,1])b(oak,s*.077,.105,.165,.009,.147,.01)
  put(new T.BoxGeometry(.191,.013,.084),tiles[1],0,.187,.154,.29,0,0)
 }
 if(n==='Auberge'||n==='Alpage'){
  b(light,0,.236,.205,w+.047,.01,.018)
  for(let s of [-1,1])b(oak,s*(w*.5+.007),.111,.196,.016,.191,.016)
 }
 if(n==='Auberge'){
  // Chope et mousse peintes sur l'enseigne.
  b('39685b',-.134,.149,.259,.074,.071,.008)
  b('ffb335',-.137,.146,.265,.032,.039,.006)
  b('ffefc2',-.137,.168,.266,.039,.01,.007)
  put(new T.TorusGeometry(.012,.003,4,8),'ffe6ac',-.121,.148,.266)
  b(oak,.15,.197,.224,.015,.016,.17)
  b('513b2b',.15,.151,.269,.032,.063,.029)
  b('ffd267',.15,.153,.269,.038,.041,.035)
 }
 // Le bois est empilé derrière la maison, à l'abri sous le débord de toit.
 if(idx%3!==2){
  for(let j=0;j<7;j++){
   const x=(j%4-1.5+(j>3?.5:0))*.033,y=.042+.028*floor(j/4)
   put(new T.CylinderGeometry(.016,.016,.052,6),j%2?'986435':'714129',x,y,-.149,PI/2)
   put(new T.CylinderGeometry(.012,.012,.005,6),'dbac70',x,y,-.177,PI/2)
  }
 }
}
for(let j=0;j<3;j++)model('Balcon310'+j,(b,c,r,put)=>{
 b('855439',0,0,0,.086,.02,.025)
 for(let i=0;i<8;i++){
  let x=(i-3.5)*.012,y=.013+.008*cos(i*2)
  shape37(put,i%2?'648529':'96aa39',x,y,.004,.016,.015,.016,i)
  if(i!==3)shape37(put,['fb5341','fff1c7','ffab38'][j],x,y+.01,.011,.01,.011,.012,i)
 }
})
model('Treille310',(b,c,r,put)=>{
 for(let j=0;j<17;j++){
  const h=j*.013
  shape37(put,['4f732c','739335','9ca739'][j%3],.005+.016*sin(41*h),h,.008,.019+.01*sin(j*1.6),.024,.021,j)
  if(j%3===2)shape37(put,j%2?'e86250':'ffc596',.006+.021*sin(41*h),h,.026,.012,.013,.016,j)
 }
})
function fleurir310(x,y,z,a,k,w,id,seed){
 const front=(u,v)=>[x+k*(u*cos(a)+v*sin(a)),z+k*(v*cos(a)-u*sin(a))]
 let inn=id==='Auberge'||id==='Alpage'
 if(inn||seed>.36){
  for(let s of [-1,1]){
   let [u,v]=front(w*s*.29,inn?.217:.141)
   obj('Balcon310'+(inn?0:floor(seed*3)),u,y+k*(inn?.195:.097),v,k*(inn?1.39:1),a)
  }
 }
 if(seed>.47||id==='Auberge'){
  const [u,v]=front(w*.5+.004,.115)
  obj('Treille310',u,y+.021,v,k*(inn?1.21:.81),a+.65)
 }
}
const widths310={Bretonne:.3},shutterPaint311={Bretonne:'438294'}
lib.Bretonne=opalShape('bretonHouse').clone().scale(.219,.219,.219)
lib.MenhirOpale=opalShape('menhir')
function cottage(n,wall,tiles,w,h,pitch){
 widths310[n]=w
 flues[n]=[w*.26,h+w*pitch*.6175+.032,-.062]
 model(n,(b,c,r,put)=>{
 const z=.109,rise=w*pitch*.5,len=Math.hypot(w*.5,rise),a=Math.atan(pitch)
 atelier310(n,b,c,put,w,h,pitch,tiles)
 b(stoneTint,0,.048,0,w+.01,.099,.228)
 b(wall,0,(h+.075)/2,0,w,h-.075,.216)
 for(let s of [-1,1]){
 let shape=new T.Shape();shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,rise);shape.closePath()
 put(new T.ShapeGeometry(shape),wall,0,h,s*z)
 for(let k of [-1,1]){
 b(timber,k*(w/2-.009),(h+.07)/2,s*z,.018,h-.063,.014)
 b(timber,k*w/4,h+rise*.5,s*(z+.009),len,.014,.017,-k*a)}
 b(timber,0,h,s*(z+.006),w,.017,.017)
 b(timber,0,h+rise*.48,s*(z+.011),.016,rise,.013)
 for(let j=0;j<5;j++)b(j%2?'b4997c':'887464',(j-2)*w*.19,.055+(j%2)*.012,s*.116,w*.168,.026,.008)
 for(let k of [-1,1]){
 let x=k*w*.29
 b(timber,x,.137,s*.117,.047,.061,.012)
 b('f7b252',x,.138,s*.125,.032,.044,.006)
 b(timber,x,.138,s*.13,.005,.046,.006)
 if(s<0||n==='Hydro')b(n==='Pecheur'?'4a7768':'75432e',x+k*.034,.137,s*.122,.019,.058,.009)}
 if(s===-1){
  b(timber,0,.135,-.117,.051,.056,.012)
  b('f7b252',0,.135,-.126,.034,.039,.006)
  b(timber,0,.135,-.13,.005,.046,.006)
 }
 b('6b4028',s*w*.5,.135,.017,.016,.063,.052)
 b('f2b363',s*(w*.5+.009),.135,.018,.006,.042,.032)
 if(h>.218){
 b(timber,0,.19,s*.116,w,.017,.018)
 for(let k of [-1,1]){
 b(timber,k*w*.31,.239,s*.116,.012,.123,.012,k*.74)
 b(timber,k*.034,.236,s*.116,.044,.056,.013)
 b('edaa58',k*.034,.236,s*.125,.03,.042,.005)}}
 let e=len+.047
 b(timber,s*e*.5*cos(a),h+rise-e*.5*sin(a),0,e+.013,.018,.298,-s*a)
 for(let j=0;j<6;j++){
 let t=(j+.5)/6*e
 for(let q=0;q<7;q++){
   let start=max(0,(q-(j%2)*.5)/6),end=min(1,(q+1-(j%2)*.5)/6)
   if(start>=end)continue
   const shade=tiles[(q*7+j+floor(rnd(q,j)*4))%tiles.length]
   b(shade,s*(t*cos(a)+.008),h+rise-t*sin(a)+.012+.002*rnd(q,j+37),.308*((start+end)*.5-.5),e/6+.005,.022,.308*(end-start)-.001,-s*a)
  }}
 }
 b(tiles[0],0,h+rise+.016,0,.04,.034,.318)
 b('84503a',w*.26,h+rise*.79,-.062,.043,rise*.89+.048,.052)
 b('643d30',w*.26,h+rise*1.235+.021,-.062,.055,.023,.063)
 if(n==='Alpage'||n==='Auberge'){
 b(timber,0,.181,.158,w+.036,.018,.103);b('875134',0,.228,.199,w+.03,.016,.013)
 for(let j=-4;j<=4;j++)b(timber,j*w*.12,.201,.198,.011,.048,.012)}
 if(n==='Auberge'){b(timber,-.134,.197,.193,.018,.018,.168);b('5c3122',-.134,.149,.246,.086,.084,.013)
 b(honey,-.134,.149,.255,.045,.045,.008,.78)}
 })
}
const clay=['af4c31','ce6841','c15737'],shingle=['714831','a76941','8f5a37'],strawRoof=['d19b54','e5b46b','cca453'],grey=['485867','6b7c88','5a6975']
cottage('Longere','dbc89e',strawRoof,.34,.18,.82)
cottage('Colombages','f2d7a1',clay,.248,.29,1.08)
cottage('Pecheur','dbcfab',grey,.225,.181,1.17)
cottage('Alpage','a4673f',shingle,.26,.282,.77)
cottage('Brique','c58459',grey,.244,.234,.94)
cottage('Chalet-01',chalk,clay,.252,.183,1)
cottage('Chalet-02','d8ba8d',shingle,.265,.255,1.03)
cottage('Chalet-03','e5c290',strawRoof,.215,.178,1.2)
cottage('Auberge','f2d6a4',clay,.286,.28,1.03)
model('Ferme',(b,c,r)=>{
 b('ad5937',0,.137,0,.373,.274,.45);r(shingle[0],0,.271,0,.46,.54)
 for(let j=-4;j<=4;j++)b(timber,j*.04,.133,.23,.012,.267,.015)
 b(timber,0,.113,.242,.208,.226,.018)
 for(let k of [-1,1]){b('cf9c64',k*.052,.114,.258,.012,.215,.014,k*.46);b(chalk,k*.11,.12,.258,.016,.238,.015)}
 for(let j=0;j<=4;j++)for(let k of [-1,1]){b(oak,k*.224,.055,.27+j*.102,.019,.124,.019);b(oak,k*.224,.077,.47,.018,.018,.409)}
 b(oak,0,.075,.675,.47,.021,.022)
 for(let j=0;j<3;j++)b('e1af4c',.101,.051,.365+j*.084,.121,.092,.08)
})
model('Jardin',(b,c,r,put)=>{
 b('704427',0,.002,0,.25,.033,.165)
 for(let s of [-1,1]){
  b('926038',0,.015,s*.081,.264,.039,.01)
  b('bc8452',s*.127,.015,0,.01,.039,.164)
 }
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
  const x=(i-2)*.049,z=(j-1)*.05
  if(i===2){b('855333',x,.067,z,.005,.112,.006);shape37(put,'728638',x,.071,z,.023,.042,.026,j)}
  for(let k=0;k<3;k++){
   let a=k*2.09
   shape37(put,i===2?'dc4629':['87a341','9fb23e','598640','8abb47'][i+j&3],x+.012*cos(a),i===2?.077:.035,z+.012*sin(a),.012,.013+.01*rnd(i,j),.016,a,.32)
  }
 }
})
model('Banc310',(b,c,r,put)=>{
 for(let s of [-1,1]){
  b('5c3a2a',s*.076,.024,.021,.015,.069,.014)
  b('5c3a2a',s*.076,.051,-.02,.015,.125,.014)
  b('ad6d39',0,.056,.005+s*.016,.219,.009,.029)
  b('9c643f',0,.093+s*.013,-.016,.218,.019,.009)
 }
 for(let s of [-1,1]){
  c('b45832',.033,.037,.026,.067,7,.145*s,0)
  c('d08750',.063,.041,.039,.015,7,.145*s,0)
  for(let i=0;i<7;i++){
   let x=.145*s+.025*cos(i*2.4),z=.025*sin(i*2.4)
   shape37(put,i%2?'71963c':'638136',x,.083,z,.024,.031,.023,i)
   if(i%2)shape37(put,s===1?'ffa432':'f3a998',x,.11,z,.016,.018,.016)
  }
 }
})
model('Tonneaux310',(b,c,r,put)=>{
 for(let j=0;j<2;j++){
  const x=(j-.5)*.084,h=j?.111:.084
  c('955934',h*.23,.041,.033,.56*h,10,x,0)
  c('b3733b',h*.75,.034,.041,.5*h,10,x,0)
  for(let v of [.18,.81])c('544943',v*h,.04,.04,.009,10,x,0)
  c('cb9255',h,.03,.03,.005,10,x,0)
 }
})
for(let j=0;j<3;j++)model('Muret310'+j,(b,c,r,put)=>{
 for(let i=0;i<5;i++){
  const x=(j===0?-.069:.06)+.019*i*(j===0?1:-1)
  shape37(put,i%2?'91a337':'658033',x,.031+.023*sin(i*1.46),-.035,.039,.043,.039,i)
 }
 if(j===0){
  for(let s of [-1,1])b('8e6439',0,s*.029+.057,0,.249,.016,.012)
  for(let i=-2;i<=2;i++)b(i%2?'b47d44':'c1905d',i*.053,.05,.009,.031,.126+.014*cos(i*3),.015,.04*cos(i*11))
 }else{
  b('7c6b59',0,.024,0,.252,.088,.054)
  for(let i=0;i<5;i++){
   let x=(i-2)*.05,h=.07+.012*sin(i*8+j)
   b(['b7a591','ae9278','d6bf97'][(i+j)%3],x,h*.58,0,.049,h,.063,.05*sin(i))
   b('dfc9a7',x,h+.01,0,.049,.018,.07,.07*cos(i))
   if(j===2)shape37(put,i%2?'6d9035':'50722a',x,h+.017,-.046,.058,.062,.059,i)
  }
 }
})
// Laisser une bande libre devant la porte et vérifier chaque morceau de clôture
// contre le terrain, les voies d'accès et les emprises déjà réservées.
// Des accessoires regroupés par usage, seulement visibles en promenade.
model('ProcheBuches',(b,c,r,put)=>{
 for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)
  put(new T.CylinderGeometry(.017,.016,.137,5),i%2?'986342':'78462e',0,.018+j*.028,(i-1.5+j*.5)*.032,0,0,PI/2)
 b('c49764',0,.098,0,.159,.012,.139)
})
model('ProchePotier',(b,c)=>{
 b('6d432c',0,.054,0,.178,.017,.093)
 for(const i of [-1,1])b('76452b',i*.062,.031,0,.015,.057,.086)
 for(let i=-1;i<=1;i++){
  c(i?'b36841':'357672',.082,.021,.015,.044,6,i*.049,0)
  c('eab074',.108,.014,.021,.012,6,i*.049,0)
 }
})
model('ProcheDegres',b=>{
 for(let i=0;i<3;i++)b(i%2?'a69478':'bca786',0,-.013-i*.013,i*.042,.154,.059,.046)
})
function cours310(t,homesHere,lots,lanes,alleys,center,plaza,hash){
 const {x:X,z:Z,H}=t
 const reserved=[]
 const forbidden=(x,z,r)=>margin(x-X,z-Z)<r+.079||hypot(x-center.x,z-center.z)<plaza+r+.041||
  lanes.some(a=>hypot(a.x-x,a.z-z)<.086+r)||alleys.some(a=>hypot(a.x-x,a.z-z)<.035+r)||
  lots.some(a=>hypot(a.x-x,a.z-z)<a.rad+r-.021)||reserved.some(a=>hypot(a.x-x,a.z-z)<a.rad+r-.009)||
  H(x,z)<.084||H(x,z)>.215
 function add(id,x,z,ang,rad,size=.95){
  let y=H(x,z)
  for(let i=-2;i<=2;i++){
   let d=i*rad/2,u=x+cos(ang)*d,v=z-sin(ang)*d
   if(forbidden(u,v,.034)||abs(H(u,v)-y)>.027)return false
  }
  obj(id,x,y-.008,z,size,ang)
  for(let s of [-.72,0,.72])reserved.push({x:x+s*rad*cos(ang),z:z-s*rad*sin(ang),rad:.044})
  return true
 }
 for(let [i,h] of homesHere.entries()){
  let a=h.angle,seed=hash(27109+i),side=seed<.5?-1:1
  const sideAt=(u,v)=>[h.x+u*cos(a)+v*sin(a),h.z-u*sin(a)+v*cos(a)]
  const rank=t.vital?.level||0
  if(i<2+Math.floor(rank/2)){
   const [u,v]=sideAt(0,-.252*h.size)
   add(rank>=3&&i%2===0?'ProchePotier':'ProcheBuches',u,v,a,.087,.91)
  }
  for(let sign of [side,-side]){
   const [x,z]=sideAt(sign*(widths310[h.house]*h.size*.5+.108),.044)
   if(sign===side&&(seed>.72||h.house.startsWith('Auberge')))add('Tonneaux310',x,z,a+PI*.5,.087,.89)
   for(let j=-1;j<=0;j++){
    const [u,v]=sideAt(sign*(.291+.032*seed),j*.235+.026)
    add('Muret310'+(seed>.63?0:seed>.24?2:1),u,v,a+PI*.5,.119)
   }
   if(seed<.57)break
  }
  for(let s of [-1,1]){
   const [x,z]=sideAt(.123*s,-.317)
   add('Muret310'+(seed>.52?1:0),x,z,a,.119)
  }
 }
 // Un banc, orienté vers le centre de la place, uniquement en bordure libre.
 for(let i=0;i<32;i++){
  const a=i*2.4+.42,x=center.x+(plaza+.137)*sin(a),z=center.z+(plaza+.137)*cos(a)
  if(add('Banc310',x,z,a+PI,.187)){t.seat311={x,z,a:a+PI,y:H(x,z)-.008};break}
 }
 t.sites311={lots:[...lots,...reserved],lanes,alleys,center,plaza,houses:homesHere}
 lots.push(...reserved)
}
// Deux toiles courbes aux liserés découpés. Le vendeur et son client
// disposent des mêmes points d'appui que dans la version précédente.
for(let kind=0;kind<2;kind++)model(kind?'Halle310':'Etal',(b,c,r,put)=>{
 const cloth=kind?'188982':'c74833'
 for(let k of [-1,1])for(let s of [-1,1]){
  b(oak,k*.112,.114,s*.059,.012,.241,.012)
  c('d29552',.241,.009,.013,.028,6,k*.112,s*.059)
 }
 b('774723',0,.056,0,.225,.089,.133)
 for(let j=-4;j<=4;j++)b(j%2?'986135':'b67a46',.025*j,.057,.068,.024,.083,.012)
 b('5a3024',0,.025,.073,.244,.011,.014)
 b('d59a53',0,.102,0,.249,.016,.155)
 b(oak,0,.266,0,.297,.013,.013)
 for(let i=-4;i<=4;i++){
  const color=i%2?'fff0c1':cloth,x=i*.032
  for(let s of [-1,1]){
   for(let j=0;j<3;j++){
    const y=k=>.275-.056*Math.sin(k*.48),z0=j*.036
    put(new T.BoxGeometry(.0322,.008,hypot(.036,y(j)-y(j+1))+.003),color,x,(y(j)+y(j+1))*.5,s*(z0+.018),s*Math.atan2(y(j)-y(j+1),.036))
   }
   b(color,x,.209,.107*s,.032,.024,.008)
   put(new T.CylinderGeometry(.016,.016,.007,8),color,x,.199,.107*s,PI/2)
  }
 }
 for(let i=-1;i<=1;i++){
  let x=i*.076
  b('664329',x,.115,.033,.073,.019,.08)
  b('dea464',x,.125,.076,.073,.021,.006)
  for(let j=0;j<7;j++){
   let red=['e74825','96b940','ffb138'][i+1],color=kind?['8948a3','eaa036','92b943'][i+1]:red
   let y=.136+(j===6?.019:0),u=x+(j===6?0:(j%3-1)*.021),v=.03+(j===6?0:(j%2-.5)*.021)
   shape37(put,color,u,y,v,.013,.014,kind?.022:.014,j)
  }
 }
})
model('Puits',(b,c,r,put)=>{
 c('7a6752',.04,.102,.107,.116,12);c('31454b',.101,.077,.077,.009)
 for(let j=0;j<12;j++){
  const a=j*PI/6
  b(j%2?'dec69e':'c8ac89',.093*sin(a),.105,.093*cos(a),.048,.025,.033,0,a)
 }
 for(let k of [-1,1])b(oak,k*.076,.157,0,.016,.201,.02)
 put(new T.CylinderGeometry(.015,.015,.213,8),'a0663f',0,.188,0,0,0,PI/2)
 b('dbbd82',0,.146,.014,.006,.087,.006)
 r('9c4931',0,.24,0,.213,.171)
})
model('Fontaine',(b,c,r,put)=>{
 c('8c8376',.018,.186,.201,.052,16)
 c('aa9a81',.049,.168,.17,.052,16)
 c('3c979b',.079,.152,.152,.014,32)
 for(let j=0;j<16;j++){
  const a=j*PI/8
  b(['e3ccb1','d3bd9e','c6b294'][j%3],.168*sin(a),.081,.168*cos(a),.063,.041,.039,0,a)
 }
 for(let [y,top,bot,h] of [[.103,.051,.07,.029],[.151,.03,.044,.08],[.201,.048,.03,.036],[.236,.091,.032,.046],[.264,.096,.092,.017],[.29,.018,.036,.047]])
  c('d4c3a3',y,top,bot,h,12)
 c('3994a8',.275,.088,.088,.008,20)
 shape37(put,'ba9346',0,.319,0,.027,.039,.027)
})
// La corde s'abaisse au milieu, au-dessus des passants et de la vasque.
model('Guirlande310',(b,c,r,put)=>{
 const line=x=>.386+.64*x*x
 for(let s of [-1,1]){
  b('734524',s*.363,.241,0,.013,.49,.013)
  shape37(put,'eeb448',s*.363,.492,0,.017,.024,.017)
 }
 for(let j=-6;j<=6;j++){
  const x=j*.055,h=line(x)
  b('795331',x,h,0,.061,.005,.006,Math.atan(1.28*x))
  const g=new T.BufferGeometry(),y=h-.012
  g.setAttribute('position',new T.Float32BufferAttribute([-.021,0,0,.021,0,0,.004,-.051,.004],3))
  put(g,['d74830','ffcb58','fff2bf','2f9686'][(j+8)%4],x,h,0,.21*sin(j),.13*cos(j),Math.atan(1.28*x))
 }
})
const dropGeo310=new T.IcosahedronGeometry(1),dropsMat310=new T.MeshBasicMaterial({transparent:true,opacity:.83,depthWrite:false,color:0xbbf6ff})
function jets310(){
 const fountains=monuments.filter(v=>v.id==='Fontaine')
 if(!fountains.length||season===3)return
 const m=batch33(dropGeo310,dropsMat310,fountains.length*60)
 motion.push(sec=>{
  let i=0
  dropsMat310.color.set(0xb4e9ef).lerp(rgb('578ea9'),night.value)
  for(const a of fountains){
   const f=riseAt(a.x,a.z,1.12)
   for(let j=0;j<6;j++)for(let n=0;n<10;n++){
    const t=(n*.1+sec*2.35+j*.21)%1,r=.075+.058*t,angle=j*PI/3+.23
    const h=.28+.035*t-.23*t*t
    const k=a.k*f*(1.-t*.32)
    stamp33(m,i++,a.x+a.k*r*cos(angle),a.y+a.k*h,a.z+a.k*r*sin(angle),k*.006,k*(.008+.015*t),k*.006,0,0,0)
   }
  }
  m.instanceMatrix.needsUpdate=true
 })
}

model('Lavoir',(b,c,r)=>{
 b(stoneTint,0,.016,0,.32,.095,.46);b('5599a3',0,.067,0,.21,.012,.38)
 for(let k of [-1,1])for(let s of [-1,1])b(timber,k*.14,.16,s*.19,.026,.224,.026)
 r('834729',0,.259,0,.414,.504)
})
model('Roue',(b,c,r,put)=>{
 for(let k of [-1,1])put(new T.TorusGeometry(.164,.015,5,20),'703c20',0,0,k*.041)
 for(let j=0;j<12;j++){let a=j*PI/6;b('995b32',.166*cos(a),.166*sin(a),0,.05,.024,.115,a);if(j<6)b(timber,0,0,0,.328,.016,.022,a)}
})
model('Tour',(b,c)=>{
 c(stoneTint,.276,.161,.205,.59,8);c('736957',.56,.189,.185,.054,8)
 for(let j=0;j<8;j++){let a=j*PI/4;b('b8a588',.158*sin(a),.624,.158*cos(a),.068,.091,.065,0,a);b(glass,.178*sin(a),.414,.178*cos(a),.032,.094,.018,0,a)}
})
model('Ruines',(b)=>{
 for(let j=0;j<6;j++)for(let i=0;i<[5,4,1,1,3,2][j];i++)b((i+j)%2?'8d8571':'aa9a7c',j*.071-.18,i*.063+.025,0,.069,.061,.095)
 for(let j=0;j<5;j++)b('847965',-.17,.04,j*.067,.087,.124,.063)
})
model('Chantier',(b,c,r)=>{
 b('99643d',0,.017,0,.47,.08,.91);r('644536',0,.313,-.173,.501,.56)
 for(let k of [-1,1]){b('80482d',k*.195,.179,-.17,.029,.299,.521);b('5b3524',k*.079,.109,.22,.022,.086,.374)}
 for(let j=-3;j<4;j++)b('d8aa6a',0,.145,.22+j*.054,.18-.008*j*j,.016,.017)
})
cottage('Hydro','dfa76a',shingle,.336,.25,.93)
model('Eglise',(b,c,r,put)=>{
 // Escalier, portail cintré et chaînages en pierre claire.
 for(let i=0;i<3;i++)b(i%2?'b8a689':'ccbda6',0,.024+i*.018,.449-i*.026,.248-i*.036,.046,.069)
 for(let s of [-1,1]){
  b('c5ab86',s*.082,.135,.39,.027,.172,.028)
  b('ffebbf',s*.083,.202,.392,.044,.024,.036)
  for(let i=0;i<7;i++)b(i%2?'bcaa8f':'d9c6a5',s*.117,.062+i*.089,.375,.045,.086,.029)
  b('75412d',s*.03,.139,.392,.058,.168,.012)
  for(let h of [.11,.193])b('482f25',s*.035,h,.403,.043,.009,.012)
  for(let i=-1;i<=1;i++){
   const z=i*.164
   b('dfbe77',s*.205,.243,z,.007,.128,.021)
   b('f7b252',s*.208,.248,z,.009,.012,.049)
   b('af9e87',s*.214,.17,z,.024,.018,.079)
  }
  b('958069',s*.201,.366,0,.043,.028,.589)
  b('e8cfaa',s*.201,.085,0,.043,.047,.589)
 }
 put(new T.CylinderGeometry(.061,.061,.013,16),'77442a',0,.212,.391,PI/2)
 for(let i=0;i<11;i++){
  const a=i*PI/10
  b(i%2?'e2c89e':'bda78a',.085*cos(a),.21+.085*sin(a),.395,.044,.024,.03,a)
 }
 b('aa906e',0,.476,.258,.263,.026,.26)
 put(new T.CylinderGeometry(.065,.065,.016,16),'375668',0,.389,.382,PI/2)
 put(new T.TorusGeometry(.065,.01,5,16),'f1dbb1',0,.389,.397,0)
 for(let j=0;j<8;j++){
  const a=j*PI/4
  b(j%2?'70abc0':'e5a84c',.038*cos(a),.389+.038*sin(a),.398,.036,.014,.006,a)
 }
 b('fff0b5',0,.389,.402,.022,.022,.008,.78)
 for(let k of [-1,1])for(let i=-1;i<=1;i++)b('876752',k*.054,.554+.024*i,.39,.044,.011,.014)
 for(let j=0;j<4;j++){
  const a=j*PI/2
  put(new T.BoxGeometry(.012,.406,.012),'56758a',.106*sin(a),.856,.258+.106*cos(a),-.49,a)
 }

 b('96856e',0,.043,0,.42,.086,.605);b('f2d5a5',0,.207,0,.386,.333,.57);r(slate,0,.375,0,.452,.636)
 for(let k of [-1,1])for(let i=-1;i<=1;i++){b(glass,k*.196,.242,.164*i,.012,.142,.061);b('c2a887',k*.206,.158,.164*i-.074,.053,.31,.043)}
 b('f7e2bb',0,.336,.258,.24,.68,.236)
 b(oak,0,.131,.38,.119,.205,.015)
 for(let k of [-1,1]){b(slate,k*.052,.554,.38,.049,.119,.01);b(slate,k*.122,.554,.259,.009,.108,.061)}
 b(slate,0,.677,.258,.29,.042,.291)
 c('365466',.861,.01,.202,.361,4,0,.258)
 b(honey,0,1.08,.258,.018,.145,.018);b(honey,0,1.104,.258,.092,.017,.017)
})
model('Moulin',(b,c)=>{
 c('efc88e',.27,.138,.222,.56);c('80462e',.54,.173,.173,.066);c(brick,.664,.012,.215,.21)
 b(oak,0,.102,.213,.082,.177,.024);b(glass,.073,.333,.16,.042,.059,.02)
})
model('Ailes',(b,c)=>{
 for(let j=0;j<4;j++){let a=.56+j*PI/2
 b(oak,.21*cos(a),.21*sin(a),0,.446,.024,.021,a)
 b('fff3c8',.294*cos(a)-.043*sin(a),.294*sin(a)+.043*cos(a),.006,.279,.079,.014,a)
 for(let i=0;i<4;i++){let d=.17+i*.085;b('ad7848',d*cos(a)-.04*sin(a),d*sin(a)+.04*cos(a),.018,.009,.091,.012,a)}}
 b(oak,0,0,.01,.082,.082,.095)
})
model('Phare',(b,c)=>{
 c('706a60',.029,.19,.227,.15)
 for(let i=0;i<5;i++)c(i%2?'c73727':'fff1d2',.17+i*.128,.142-i*.012,.154-i*.012,.129)
 c(slate,.765,.166,.146,.05);c('ffd267',.861,.092,.092,.15)
 for(let i=0;i<8;i++){let a=i*PI/4;c(slate,.856,.009,.009,.144,6,.092*cos(a),.092*sin(a))}
 c(brick,.994,0,.141,.135);b(oak,0,.184,.146,.066,.143,.017)
})
model('Port',(b,c,r)=>{
 for(let i=0;i<20;i++)b(i%2?'b87b4a':'cb925c',0,0,i*.056-.15,.275,.04,.055)
 for(let i=0;i<14;i++)b(i%2?'b87b4a':'cb925c',i*.056-.36,.005,.868,.055,.05,.251)
 for(let x of [-.128,.128])for(let i=0;i<5;i++)b(oak,x,-.043,i*.225,.04,.263,.04)
 b('90714e',-.235,.105,.87,.151,.16,.15)
 for(let v of [.058,.158])b('cd9763',-.235,v,.87,.158,.018,.155)
 for(let k of [-1,1])b('cd9763',-.235+k*.066,.104,.95,.018,.124,.013)
 b('9d6336',.285,.085,.88,.12,.12,.12)
 for(let j of [-1,1]){c('735034',.029,.025,.031,.24,7,j*.355,.884);c('f3d9a1',.155,.028,.028,.018,7,j*.355,.884)}
})
model('Tablier',(b,c)=>{
 for(let i=-10;i<=10;i++){let y=.071*(1-(i/10)**2)
 b(i%2?'b57844':'c88c58',0,y,i*.05,.271,.038,.049)
 for(let s of [-1,1]){
 b(oak,s*.128,y+.112,i*.05,.018,.02,.055)
 if(i%5===0)b('65412e',s*.128,y-.063,i*.05,.03,.398,.03)
 }}
})
let monuments=[],rotors=[]
function mark(id,x,y,z,k,a=0){
 const wind=isWind(campaign?.id)
 obj(isGorge(campaign?.id)?gorgeBuilding(id):wind?windBuilding(id):isOpal(campaign?.id)?opalBuilding(id):id,x,y,z,k,a);monuments.push({id,x,y,z,k,a})
 if(id==='Phare')beaconSites.push({x,y:y+.86*k,z});if(id==='Moulin'){
 let m=new T.Mesh(wind?lib.Roue:lib.Ailes,solid);m.position.set(x+sin(a)*.247*k,y+(wind?.126:.492)*k,z+cos(a)*.247*k)
 m.rotation.order='YXZ';m.rotation.y=a;live.add(m);rotors.push(m)}
}
function planSites(map){
 beaconSites=[];monuments=[];rotors=[];homes=[];wheels=[]
 const groups=new Map()
 for(let t of map.values()){
 if(t.dormant)continue
 if(t.f===2||t.f===5){let v=groups.get(t.zone)||[];v.push(t);groups.set(t.zone,v)}
 }
 planHarbour(map,waterMap,outline,groups.values())
 for(let t of map.values()){
 if(t.f!==4||t.inlet||t.landscape||waterMap.get(key(t.q,t.r))?.kind!=='river')continue
 for(let [dq,dr] of DIRS){
 let a=map.get(key(t.q+dq,t.r+dr)),b=map.get(key(t.q-dq,t.r-dr))
 if(a?.f!==2||a.dormant||a.landscape||!b||b.dormant||b.landscape||b.legend||![2,3,5].includes(b.f))continue
 // Éviter qu’un chemin vers le pont débouche dans la cale du port.
 if(t.berths?.some(p=>[a,b].some(v=>v.aprons?.includes(p))))continue
 t.bridge=[a,b];for(let n of [a,b])(n.roads??=[]).push(t);break}
 }
 for(let group of groups.values()){
 let first=group[0]
 if(first.f===5){if(first.gorge?group.length>=2:['ble','mais'].includes(first.crop36)&&(first.roads.length||group.length>1))first.mill=true;continue}
 if(group.length>=2)first.church=true
 if(group.length>1)group[1].market=true
 }
}

// Les éléments 3D sont partagés par toutes les îles. L'axe +Z correspond à l'avant.
function shape37(put,col,x,y,z,w,h,d,yaw=0,tilt=0,detail=false){
 const g=detail?new T.DodecahedronGeometry(1):new T.IcosahedronGeometry(1)
 g.scale(w,h,d);put(g,col,x,y,z,0,yaw,tilt)
}
registerOpal(model,shape37,timber35,T)
model('BoisMort415',(b,c,r,put)=>{
 timber35(put,[-.29,.032,0],[.28,.071,.036],.055,.046,'715539',6)
 timber35(put,[.08,.05,.016],[.18,.154,-.027],.022,.013,'887254',5)
 b('728035',-.07,.087,.003,.21,.019,.05)
})
model('Massette37',(b,c,r,put)=>{
 for(let j=0;j<7;j++){
  const a=j*2.4,x=.07*cos(a),z=.075*sin(a),h=.14+.095*rnd(j,64)
  const g=new T.OctahedronGeometry(1);g.scale(.011,h*.62,.018)
  put(g,j%2?'879e31':'54752b',x,h*.5,z,0,-a,-.27)
  if(j%3===0){
   c('779044',h*.62,.004,.006,h*1.28,4,x,z)
   c('8c4928',h*1.24,.012,.013,.067,5,x,z)
  }
 }
})
model('Nenuphar37',(b,c,r,put)=>{
 for(let j=0;j<5;j++){
  let a=j*2.4,d=j===0?0:.067
  const g=new T.CylinderGeometry(.038+.014*rnd(j,55),.038,.004,8,1,false,.36,5.75)
  put(g,j%2?'699e4f':'538843',d*cos(a),.004+.001*j,d*sin(a),0,a)
 }
 for(let j=0;j<7;j++)shape37(put,j%2?'fff1eb':'ffbbcd',.019*cos(j*2.4),.021,.019*sin(j*2.4),.02,.022,.011,-j*2.4,-.54)
 c('ffb84c',.037,.012,.012,.014,6)
})
model('Oyat37',(b,c,r,put)=>{
 for(let i=0;i<8;i++){
  const a=2.4*i,h=.046+.082*rnd(i,45),g=new T.OctahedronGeometry(1)
  g.scale(.009,h*.61,.011)
  put(g,['d5be60','99a446','b1aa4f'][i%3],.043*cos(a),h*.49,.043*sin(a),0,-a,-.44)
 }
})
for(const [id,pal] of [['BruyereRose37',['b15391','cb69a1','de8dad']],['BruyereViolette37',['8155ae','9456b2','ba7fce']],['Ajonc37',['f2ad1e','ffce31','ffd466']]]){
 model(id,(b,c,r,put)=>{
  shape37(put,id==='Ajonc37'?'6a7c33':'657036',0,.046,0,.131,.083,.115)
  for(let j=0;j<7;j++){
   let a=2.4*j,x=.088*cos(a),z=.076*sin(a),y=.095+.046*rnd(j,197)
   let g=new T.OctahedronGeometry(1);g.scale(.037,.046+.024*rnd(j,63),.038)
   put(g,pal[j%3],x,y,z,0,-a,-.31)
  }
 })
}
model('Conque37',(b,c,r,put)=>{
 for(let j=0;j<6;j++){
  const a=(j-2.5)*.37
  shape37(put,j%2?'ffe6ca':'e5a984',.024*sin(a),.011,.023*cos(a),.011,.014,.026,a)
 }
})
model('Etoile37',(b,c,r,put)=>{
 for(let j=0;j<5;j++){
  let a=j*PI*.4;shape37(put,'de723c',.029*sin(a),.014,.029*cos(a),.016,.013,.042,a)
 }
})
model('BoisFlotte37',(b,c,r,put)=>{
 timber35(put,[-.175,.028,0],[.22,.034,.014],.048,.019,'baa180',6)
 timber35(put,[-.061,.026,0],[.081,.058,-.104],.027,.007,'c3ac89')
})
model('Menhir37',(b,c,r,put)=>{
 const g=new T.DodecahedronGeometry(1);g.scale(.157,.402,.138)
 put(g,'878679',0,.272,0,.03,.49,.09)
 shape37(put,'a2a27b',-.028,.598,0,.086,.062,.088)
 shape37(put,'666a4a',-.063,.062,.095,.154,.087,.11)
})
model('Ruche37',(b,c,r,put)=>{
 for(let s of [-1,1])b('76452a',s*.06,.047,0,.022,.105,.106)
 for(let i=0;i<3;i++)b(i===1?'f8cd51':'d8a047',0,.116+i*.054,0,.182,.049,.142)
 b('463324',0,.116,.073,.064,.017,.007)
 b('e9b86c',0,.102,.091,.143,.014,.065)
 for(let s of [-1,1])b('466c72',.052*s,.295,0,.131,.026,.197,-s*.44)
})
model('Fruits37',(b,c,r,put)=>{
 for(let j=0;j<17;j++){
  let a=j*2.4,y=.28+.13*rnd(j,34),d=.208+.023*sin(j*4)
  shape37(put,['bd3029','ea4932','f6b337'][j%3],d*cos(a),y,d*sin(a),.022,.025,.022)
 }
})
model('Pommes37',(b,c,r,put)=>{
 b('704127',0,.045,0,.191,.077,.14)
 for(let s of [-1,1])for(let i=0;i<2;i++)b('d69b59',0,.034+i*.044,s*.074,.216,.031,.009)
 for(let j=0;j<13;j++)shape37(put,['c0321e','ef5c2d','efad2d'][j%3],.077*cos(2.4*j),.091+.014*sin(j),.052*sin(2.4*j),.027,.027,.027)
})
model('AbreuvoirPierre',(b,c)=>{
 c('897666',.038,.116,.099,.085,8)
 c('658e90',.082,.085,.085,.007,8)
 for(let i=0;i<8;i++){
  const a=i*PI/4
  b(i%2?'a69482':'99866e',.096*sin(a),.089,.096*cos(a),.077,.018,.028,0,a)
 }
})
model('Abreuvoir37',(b,c)=>{
 b('8b7b68',0,.04,0,.26,.08,.134)
 b('579aa0',0,.082,0,.227,.006,.098)
 for(let s of [-1,1])b('b7a58d',0,.082,s*.061,.266,.017,.017)
})
model('Bergerie37',(b,c,r,put)=>{
 b('aa906a',0,.056,0,.612,.112,.406)
 b('e1cea0',0,.175,0,.56,.206,.37)
 for(let j=0;j<7;j++)b('b17c42',0,.273+.021*j,0,.55-j*.076,.026,.364)
 for(let s of [-1,1]){
  b('635653',s*.165,.328,0,.395,.035,.471,-s*.48)
  for(let i=0;i<4;i++)b('83736b',s*(.071+.073*i),.411-.038*i,0,.08,.02,.473,-s*.48)
  b('6c442a',s*.225,.169,.192,.022,.214,.022)
  b('483937',s*.168,.183,.192,.072,.077,.023)
 }
 b('4e3827',0,.138,.19,.175,.202,.013)
 for(let j=0;j<4;j++)b('916238',-.06+.04*j,.129,.2,.033,.18,.015)
 b('57321e',0,.215,.209,.204,.031,.025)
})
// Galerie en retrait, voûte composée de blocs irréguliers et front rocheux.
model('Grotte37',(b,c,r,put)=>{
 b('302b27',0,.029,0,.83,.056,.68)
 shape37(put,'211f22',0,.172,-.119,.379,.319,.192,0,0,true)
 shape37(put,'13191e',0,.135,.003,.302,.276,.106)
 for(let i=0;i<10;i++){
  const a=i/9*PI,x=.393*cos(a),y=.06+.435*sin(a)
  const col=['77766f','8c897e','a39985','6c6d63'][i%4]
  shape37(put,col,x,y,.129,.175,.151,.25,i,.4-a,true)
  shape37(put,'5f6157',x,y,-.132,.19,.183,.19,i,a)
  if(i>2&&i<7)shape37(put,'819038',x,y+.127,.106,.151,.064,.169,i)
 }
 for(const s of [-1,1])for(let j=0;j<3;j++)
  shape37(put,j%2?'888477':'63675b',s*(.485+.091*j),.116,.121-.104*j,.194,.295-j*.044,.234,j,.24*s)
 for(let i=0;i<5;i++)shape37(put,'aa9782',.389*cos(i*4.2),.049,.366+.065*sin(i),.053,.033,.037,i)
})
for(let k=0;k<3;k++)model('Ecueil37'+k,(b,c,r,put)=>{
 let tilt=.09+.21*rnd(218,k),w=.161+.064*rnd(k,88)
 shape37(put,['756b62','77756b','817563'][k],0,.052,0,w,.187,w*.79,k,tilt,true)
 shape37(put,'a09785',-.02,.151,.01,w*.76,.092,w*.67,k,tilt)
 shape37(put,'5c6643',w*.42,.023,w*.36,.122,.069,.081)
})
// Coupe exclusivement côté mer. Le premier point est le dernier sommet du sol.
function wall39(a){
 const [x,h,z]=a.land41
 const scale=smooth01((h+.03)/.41),fault=noise(x*4,z*4)
 function bed(k,w){
  const r=scale*(w*(1+.64*fault)+.05*k*noise(7*x,7*z))
  return [x+a.nx*r,h-(h+.092)*k,z+a.nz*r]
 }
 return [[x,h,z],bed(.24,.044),bed(.32,.083),bed(.61,.091),bed(.72,.15),bed(.82,.138),bed(1,.21)]
}
function cliff41(a,b,seed,hash,opal,gorge){
 const u=opal?cliffProfile(a,noise):wall39(a),v=opal?cliffProfile(b,noise):wall39(b),[x,h,z]=u[0]
 if(max(h,v[0][1])>-.032){
  const palette=gorge?gorgeCliff:opal?cliffColors(x,z,noise):['8c8071','a3957e','827970','716a62','605b56','514e48']
  for(let j=0;j<palette.length;j++){
   quad(u[j],v[j],v[j+1],u[j+1],palette[j])
   const k=.96+.22*noise(4*x,4*z)+.09*(hash(seed+j)-.5)
   for(let i=c.length-18;i<c.length;i++)c[i]*=k
  }
 }
 if(opal){
  if(h>.11&&hash(seed+712)<.18+.16*a.bluff41){
   const d=.12+.34*hash(seed+15),size=.28+hash(seed+21)*(.24+.54*h)
   const x1=x+a.nx*d,z1=z+a.nz*d
   obj('Bloc39Opale'+seed%3,x1,-.093*size,z1,size,seed*.67)
   if(h>.39&&hash(712+seed)<.13){
    const scale=.62+h*.69
    obj('Bloc39Opale'+(seed+2)%3,x+a.nx*.083,-.065,z+a.nz*.083,scale,.17+seed*.39)
   }
   if(size>.52)reef37(x1,z1,.32*size)
  }
  return
 }
 const mass=(a.bluff41||0)*.42+noise(x*1.6,z*1.6)+.14
 if(hash(seed+712)>mass)return
 for(let j=0;j<1+floor(2.42*hash(seed+81));j++){
  const d=.12+.19*j+.19*hash(seed+7*j),size=(.33+.79*hash(seed+101+j))*(1-.64*d)
  const side=.26*(hash(seed+319+j)-.5),u=x+a.nx*d+a.nz*side,v=z+a.nz*d-a.nx*side
  obj(gorge?'Bloc39Gres':'Bloc39'+(seed+j)%4,u,-.042*size,v,size,seed+j*2.39)
  if(size>.52&&j)reef37(u,v,.17*size)
 }
}
for(let j=0;j<4;j++)model('Bloc39'+j,(b,c,r,put)=>{
 const g=new T.DodecahedronGeometry(1),pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  pos.setXYZ(i,.19*x+.046*y,.15*y*(1+.25*x)+.053*x-.03*z,.145*z+.041*x)
 }
 put(g,['938573','6f6b62','b9ab91','7b7869'][j],0,.052,0,.135*j,j*.285,.26-j*.14)
})
// Éperons en mer, avec un côté rongé par l'eau et des pans inclinés.
for(let k=0;k<3;k++)model('Aiguille39'+k,(b,c,r,put)=>{
 const n=8
 const h=[-.18,.16,.29,.34,.68,.83,1],w=[1.29,1,.75,.93,.72,.52,.21]
 function node(i,j){
  let a=PI*2*(j%n)/n,x=cos(a),z=sin(a),v=h[i],d=.37*w[i]*(.66+.48*rnd(j%n+1,k))
  return [d*x+v*(.14+.06*k),v+.12*v*x+.11*v*z+.068*noise(x*8,z*8),.8*d*z-.14*v]
 }
 for(let i=1;i<h.length;i++){
  let arr=[]
  for(let j=0;j<n;j++){
   let a=node(i-1,j),b=node(i-1,j+1),c=node(i,j),d=node(i,j+1)
   arr.push(...a,...c,...b,...c,...d,...b)
   if(i===6)arr.push(...c,.14+.06*k,1.076,-.14,...d)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3))
  put(g,['645849','897863','bfa080','c2ac8f','a79478','d4c6a9'][i-1],0,0,0)
 }
})
registerHomes(model)
registerBirds(model)
const reefs37=[]
buildOpal({model,shape:shape37,timber:timber35,T,lib,widths:widths310,shutters:shutterPaint311,flues})
registerGorge({model,T,widths:widths310,shutters:shutterPaint311,flues})
registerWind({model,shape:shape37,T,widths:widths310,shutters:shutterPaint311})
function ecology37(map){
 reefs37.length=0
 for(const t of map.values()){
  const near=DIRS.map(([u,v])=>map.get(key(t.q+u,t.r+v))).filter(Boolean)
  const find=f=>near.find(v=>v.f===f)
  t.near37=near
  if(t.f===9){
   t.lagoon37=near.find(a=>a.f===4&&waterMap.get(key(a.q,a.r))?.kind!=='river')
   if(t.lagoon37)t.lagoon37.bay37=t
  }
  if(t.f===7)t.inlet37=find(4)
  if(t.f===4||t.f===7){
   t.channels415=near.filter(a=>a.f===7||t.f===7&&a.f===4)
   if(t.f===7)t.tidalMouths=t.channels415.filter(a=>a.inlet)
  }
  // La rive de galets partage le limon de l’étang voisin avec son bassin.
  if(t.f===4||t.f===7||t.lagoon37)t.fens415=[t,...near].filter(a=>a.f===7)
  if(t.f===8)t.stones37=find(0)||find(6)
  if(t.f===10)t.hive37=find(3)||find(11)||find(5)
  if(t.f===11)t.shed37=find(2)||find(6)
  if(t.f===0){
   t.cliff37=t.edges.length>0
   t.cavern37=near.filter(a=>a.f===1).sort((a,b)=>b.z-a.z)[0]
   if(t.cavern37){
    const dx=(t.cavern37.x-t.x)/D,dz=(t.cavern37.z-t.z)/D
    t.portal37={x:t.x+dx*1.35,z:t.z+dz*1.35,dx,dz}
    ;(t.cavern37.clear37??=[]).push(t.portal37)
   }
  }
 }
}
// Prolonger la forme du relief jusque dans les cases voisines. Un relief
// commun en coordonnées monde évite de répéter six frontières par case.
function mixLand37(t,x,z){
 let w=0
 for(const a of t.near37)if(a.f!==t.f){
  const u=(x-t.x)*(a.x-t.x)/D+(z-t.z)*(a.z-t.z)/D
  w=max(w,smooth01((u-.92+.26*noise(x*1.7,z*1.7))/.69))
 }
 return 1-w
}
// Un seul tracé entre deux centres, identique quel que soit le côté évalué.
function reeds415(t,x,z){
 let d=10
 for(const a of t.channels415){
  const u=t.x<a.x?t:a,v=u===t?a:t
  const dx=(v.x-u.x)/D,dz=(v.z-u.z)/D
  const along=((x-u.x)*dx+(z-u.z)*dz)/D
  const cross=(x-u.x)*dz-(z-u.z)*dx
  const bend=sin(PI*along)*(.29*sin(5.1*along+u.z)+.17*noise(x*1.6,z*1.6))
  const width=.205+.095*noise(x*1.5,z*1.5)+.058*sin(3*x+z)
  d=min(d,hypot(cross-bend,D*max(0,-along,along-1))-width)
 }
 return d
}
function fen37(t,x,z){
 const u=x+.19*sin(z*2.7),v=z+.145*sin(x*3.1)
 const beds=noise(u*1.18,v*1.18)+.31*noise(u*2.9,v*2.9)
 const cove=hypot(u-t.x+.16,v-t.z-.12)-.49+.18*noise(u*3,v*3)
 const bank=.26*(1-mixLand37(t,x,z))
 return min(.74*cove+bank,.56*beds+.141+bank,reeds415(t,x,z))
}
// Le vert du masque sert à la fois au mélange des reflets, au niveau
// de la surface et à la disparition de l’écume entre les roseaux.
function brackish415(t,water){
 const mouths=t.tidalMouths||[]
 if(!t.edges.length&&!mouths.length)return
 ctx.save();ctx.globalCompositeOperation='lighter'
 for(const a of mouths){
  // La passe traverse le milieu du bord commun. Prolonger la marée
  // dans son axe sans teinter les mares isolées de part et d’autre.
  ctx.save()
  ctx.translate(768+24*(t.x+a.x),768+24*(t.z+a.z))
  ctx.rotate(Math.atan2(t.z-a.z,t.x-a.x))
  ctx.scale(48*1.72,48*.94)
  const tide=ctx.createRadialGradient(0,0,0,0,0,1)
  tide.addColorStop(0,'#00ff00')
  tide.addColorStop(.44,'#00ff00')
  tide.addColorStop(.74,'rgba(0,255,0,.49)')
  tide.addColorStop(1,'rgba(0,255,0,0)')
  ctx.fillStyle=tide;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 ctx.beginPath()
 let open=false
 for(const edge of t.edges)for(const a of edge.samples){
  const b=a.after,x=a.x+a.dx,z=a.z+a.dz
  if(water(x,z)>.09)continue
  open=true
  ctx.moveTo(768+48*x,768+48*z)
  ctx.lineTo(768+48*(b.x+b.dx),768+48*(b.z+b.dz))
 }
 if(open)for(let i=9;i>0;i--){
  ctx.lineWidth=t.f===7?12*i+8:i*8
  ctx.strokeStyle='rgba(0,255,0,.135)';ctx.stroke()
 }
 ctx.restore()
}
function bay37(t,x,z){
 const water=t.lagoon37
 const dx=(water.x-t.x)/D,dz=(water.z-t.z)/D
 let d=line(x,z,t,water)-.67+.12*sin(x*3+z*2)
 d=min(d,hypot(x-t.x-.23*dx,z-t.z-.23*dz)-.926)
 return d+.21*noise(x*2.2,z*2.2)
}
function grade37(t,x,z,h){
 if(t.f===0){
  if(t.portal37){
   const a=t.portal37,dx=x-a.x,dz=z-a.z,v=dx*a.dx+dz*a.dz,u=abs(dx*a.dz-dz*a.dx)
   h+=(.115+.014*noise(3*x,3*z)-h)*smooth01((.89-u)/.44)*smooth01((v+.55)/.49)
  }
  return h
 }
 if(t.f<7||t.f===9)return h
 let w=mixLand37(t,x,z)
 if(t.f===7){
  const d=fen37(t,x,z)
  return min(h+.042*w,-.105+.269*smooth01((d+.114)/.275))
 }
 if(t.f===8){
  return h+w*(.101+.132*noise(x*1.18,z*1.18)+.039*sin(x*2+z*2.7))
 }
 if(t.f===11)h+=(t.opal?.082:.039)*w*(1+sin(x*1.23+z*1.17))
 return h
}
const soil37=[
 ['79934f','879e4d','999047','b6cbcc'],['889746','919248','a17646','c4d2d2'],
 ['e9c987','f5d399','e7bf81','deceac'],['93c850','8ba942','c29d4b','d6e5ec'],
 ['9ccc57','9bbc4b','bcab52','d6e3e3']]
function shadeLand37(t,a,d,b,season,f=t.f){
 const color=rgb((t.gorge?gorgeSoils:t.wind?windSoils:t.opal?opalSoils:soil37)[f-7][season]),pale=rgb(season===3?'d8e6e5':t.gorge?'f1cf9e':t.wind?'c2c5bd':t.opal?'fff0d2':'ffdfa3')
 const moss=rgb(season===3?'bed5d7':f===7?'637e45':f===9?'bd994d':'7b9239')
 for(let [i,v] of [a,d,b].entries()){
  const [x,y,z]=v
  const w=f===9?v[5]*smooth01((.62-y)/.26):mixLand37(t,x,z)
  if(!w)continue
  const local=noise(x*1.36,z*1.36),patch=.5+.5*sin(x*1.96+z*2.47+3*local)
  let k=f===9?.19*(1-patch):.26*patch
  for(let n=0;n<3;n++){
   const j=c.length-9+i*3+n,channel='rgb'[n]
   const sand=f===9?.3+.57*smooth01((.18-y)/.179):0
   const goal=(color[channel]*(1-k)+moss[channel]*k)*(1-sand)+pale[channel]*sand
   c[j]+=(goal*(1+.133*local+.048*noise(x*8,z*8))-c[j])*w
  }
 }
}
function reef37(x,z,r){
 reefs37.push({x,z,r})
 coast43.overlays.push(()=>{
 ctx.save();ctx.globalCompositeOperation='lighter'
 ctx.translate(768+48*x,768+48*z);ctx.scale(48*r,48*r)
 let g=ctx.createRadialGradient(0,0,.03,0,0,1.75)
 g.addColorStop(0,'rgba(0,0,255,1)');g.addColorStop(.31,'rgba(0,0,255,.55)');g.addColorStop(1,'rgba(0,0,255,0)')
 ctx.fillStyle=g;ctx.fillRect(-2,-2,4,4);ctx.restore()
 })
}
function rocks37(t,map,hash){
 if(t.portal37){
  const a=t.portal37,rot=Math.atan2(a.dx,a.dz)
  obj('Grotte37',a.x,.068,a.z,1.15,rot)
  closeup35('Entrée de la grotte',a.x,.39,a.z,3.55,rot+.17)
 }
 if(!t.cliff37)return
 let hasBeach=t.near37.some(v=>v.f===9),step=0
 let best=[...t.edges].sort((a,b)=>b.samples[9].nz-a.samples[9].nz)[0]
 const pt=best.samples[9],x=pt.x+pt.dx,z=pt.z+pt.dz,angle=Math.atan2(pt.nx,pt.nz)
 closeup35(t.opal?'Falaises de granit rose':'Falaises calcaires',x,t.opal?.58:.33,z,5.25,angle+.51)
 if(!hasBeach&&!t.near37.some(v=>v.f===8))return
 for(let i=0;i<13;i++){
  const d=.87+1.49*hash(540+i),side=(i-6)*.356+.32*hash(i+245)
  let u=x+pt.nx*d+pt.nz*side,v=z+pt.nz*d-pt.nx*side
  const size=i===6?1.52:.41+.68*hash(616+i)
  if(tileList.some(a=>margin(u-a.x,v-a.z)>-.49)||tileList.some(a=>a.outlet&&hypot(a.outlet.x-u,a.outlet.z-v)<1.9))continue
  obj('Ecueil37'+(i%3),u,-.069,v,size,i*2.49)
  reef37(u,v,.24*size+.161)
  if(i===6||i===7){
   if(t.opal)obj('Bloc39Opale'+i%3,u,-.065,v,i===6?1.68:.93,i)
   else obj('Aiguille39'+(i%3),u,-.062,v,i===6?1.13:.66,i)
   for(let j=0;j<6;j++)obj('Bloc39'+j%4,u+.28*cos(j*2.4),-.099,v+.29*sin(j*2.4),.6+hash(i*11+j),j)
  }
  closeup35('Récifs',x+pt.nx*1.09,.088,z+pt.nz*1.09,5.12,angle-.44)
 }
}
function fence37(t,map,hash){
 const {x:X,z:Z,H}=t
 for(let j=0;j<6;j++){
  const [u,v]=DIRS[j],other=map.get(key(t.q+u,t.r+v))
  if(other?.f===11)continue
  const a=-j*PI/3,dx=cos(a),dz=sin(a)
  let last
  for(let i=0;i<=6;i++){
   const b=(i/6-.5)*1.57,dist=1.31+.143*sin(j*2.7+X-Z)+.13*b*cos(j+Z)+.25*noise(X+dx*1.2-dz*b,Z+dz*1.2+dx*b)
   const x=X+dx*dist-dz*b,z=Z+dz*dist+dx*b,y=H(x,z)
   if(y<.066||y>.52||other?.f===2&&i===3||!other&&j===floor(hash(804)*6)&&i>1&&i<5){last=null;continue}
   obj('Piquet37',x,y-.012,z,1,i)
   if(last){
    const len=hypot(last.x-x,last.z-z),a=Math.atan2(last.z-z,last.x-x)
    const m=new T.Matrix4().makeRotationY(-a)
    m.multiply(new T.Matrix4().makeRotationZ(Math.atan2(last.y-y,len)));m.scale(new T.Vector3(hypot(len,last.y-y),1,1))
    m.setPosition((last.x+x)*.5,(last.y+y)*.5,(last.z+z)*.5)
    ;(instances.Traverse37??=[]).push(m)
   }
   last={x,y,z}
  }
 }
}
model('Pieu37',(b,c)=>{
 c('835837',.158,.013,.017,.333,5)
 c('e6be84',.327,.013,.013,.013,5)
})
model('Piquet37',(b)=>b('844f2a',0,.085,0,.034,.185,.034))
model('Traverse37',(b)=>{for(let y of [.054,.124])b('b37d43',0,y,0,1.02,.022,.018)})
model('ProcheFilet',(b,c,r,put)=>{
 for(const side of [-1,1]){
  c('58402c',.049,.011,.014,.134,6,side*.094,0)
  c('d9b677',.117,.012,.013,.012,6,side*.094,0)
 }
 for(let i=0;i<8;i++){
  const u=i/8,v=u+.125
  const sag=(a,y)=>[.188*a-.094,y-.034*sin(PI*a),.031*sin(PI*a)]
  for(let j=0;j<3;j++)timber35(put,sag(u,.098-.027*j),sag(v,.098-.027*j),.003,.003,j?'436553':'cdac6d',3)
  timber35(put,sag(u,.098),sag(v,.036),.002,.002,'54684f',3)
 }
})
model('ProcheRacines',(b,c,r,put)=>{
 for(let i=-1;i<=1;i++){
  const joint=[i*.058,.033,.077+.017*i]
  timber35(put,[0,.02,0],joint,.024,.016,'735139',5)
  timber35(put,joint,[i*.13,-.077,.18+.024*i],.016,.005,'4d3726',4)
 }
})
// Une cuvette irrégulière bordée de galets. La lèvre reste au ras du sable.
model('ProcheVasque',(b,c,r,put)=>{
 c('44716d',-.004,.149,.154,.034,9)
 c('57a39b',.014,.125,.124,.006,9)
 for(let i=0;i<9;i++){
  const a=2*PI*i/9,d=.15+.014*sin(3*a)
  const g=new T.DodecahedronGeometry(1,0)
  g.scale(.078+.014*cos(3*a),.046+.018*sin(2*a),.066)
  put(g,['76685b','83735e','615852'][i%3],d*sin(a),.005,d*cos(a),.13*i,a)
 }
 b('94c6b6',.018,.018,.062,.059,.002,.013,0,.4)
})
model('ProcheVarech',(b,c,r,put)=>{
 for(let i=-2;i<=2;i++)
  b(i%2?'526849':'748043',i*.018,.007,.012*sin(i*5),.016,.012,.073+.022*cos(i*4),-.11*i,.33*i)
})
model('Ponton37',(b)=>{
 for(let i=0;i<13;i++)b(i%2?'b67a46':'c89462',sin(i*4)*.009,.019,.106*i,.354+.032*sin(3.38*i),.043,.099)
 for(let s of [-1,1])for(let i=0;i<=3;i++)b('73502f',s*.165,-.053,.416*i,.041,.396,.041)
})

// Les bouquets se répartissent par taches de sol, indépendamment de la saison.
for(let j=0;j<4;j++)model('Touffe39'+j,(b,c,r,put)=>{
 for(let i=0;i<14;i++){
  const a=i*2.39,x=.064*cos(a)*rnd(i,18),z=.073*sin(a)*rnd(i,7)
  const w=.009+.006*rnd(i,j),h=.044+.089*rnd(i,71),dx=.041*cos(a),dz=.046*sin(a)
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([x-w,0,z-w*.42,x+w,0,z+w*.42,x+dx,h,z+dz],3))
  put(g,[['9bbe44','6a8c28','c2ce52'],['566930','789131','adc349'],['c68d34','8d7532','e9c14c'],['a5ad63','c3a953','d4c17e']][j][i%3],0,0,0)
 }
})
for(let j=0;j<2;j++)model('Corolles39'+j,(b,c,r,put)=>{
 for(let i=0;i<5;i++){
  const x=.075*cos(i*9),z=.083*sin(i*7),h=.044+rnd(19,i)*.07
  b('788d28',x,h*.5,z,.006,h,.006)
  put(new T.IcosahedronGeometry(.019,0).scale(1,.57,1),j?['edba25','fff6cb','ffe283'][i%3]:['fff0cb','fffcef','ed6447'][i%3],x,h,z)
 }
})
function meadow39(t,hash,onPath){
 const {x:X,z:Z,f,H}=t
 if(f===5||f===4||f===9&&t.wind)return
 const alpine=f===0,beach=f===9
 const moist=t.near37?.some(n=>n.f===4||n.f===7)
 const samples=beach?52:alpine?126:f===11?94:f===3&&t.wind?55:172
 for(let i=0;i<samples;i++){
  const a=42000+i*5,x=X+D*(hash(a)-.5),z=Z+4*(hash(a+1)-.5)
  if(margin(x-X,z-Z)<.03||onPath(x,z))continue
  if(beach&&strand(x,z,noise)<.08)continue
  if((f===11||f===3)&&clearing(t,x,z,noise))continue
  let patch=noise(1.86*x+3,1.86*z)+.46*noise(4*x,4*z)
  let r=hash(a+2),k=hash(a+3),d=hash(a+4)
  if(patch<.26*r-.13&&d>.087)continue
  const y=H(x,z)
  if(y<.006||y>1.26)continue
  if(beach||alpine&&y>.31||y<.064||r<.094){
    if(!alpine&&r>.46)continue
    for(let n=0;n<3;n++){
     let u=x+n*.043*cos(i*n),v=z+n*.048*sin(i+n),size=(.13+.24*k)*(alpine?1.54:.85)*(1-.29*n)
     obj('Bloc39'+(i+n)%4,u,H(u,v)-size*.062,v,size,i*.38+n)
    }
    continue
  }
  if(y>.64||f===11&&hypot(x-X,z-Z)<.45)continue
  if(season===3){
   // Quelques brins secs sur les bosses balayées par le vent.
   if(patch>.13&&d<.105&&y>.08)obj('Touffe393',x,y-.021,z,.37+.22*k,i)
   continue
  }
  const size=(.32+.54*k+.37*patch)*(f===11?.69:f===1?1.28:1)
  let j=season===2?2:season===1&&patch<.06&&!moist?3:(f===1||d<.38)?1:0
  if(f===3&&patch>.067&&!t.dry&&y<.32){
   const reed=moist||patch>.17
   obj(reed?'Touffe39HautesHerbes':'Corolles39'+(season===0?0:1),x,y-.012,z,size*(reed?.94:1.26),i)
   continue
  }
  obj('Touffe39'+j,x,y-.016,z,size,i)
  if(f===3&&!t.dry&&!t.ruin&&r>.19&&r<.52&&patch>.045&&board.closedRegions?.has('meadow:'+key(t.q,t.r))){
   // Les corolles restent rattachées à la prairie lors de la relecture.
   obj('Corolles39Ouvertes'+(season===0?0:1),x,y-.012,z,1.08+size*.7,i)
  }
  if(season<2&&k>.54&&r>.43&&patch>.087&&f!==1)
    obj('Corolles39'+(season===1||noise(x,z)<0?1:0),x,y-.012,z,size*1.16,i+.79)
 }
}
const motes39=new T.MeshBasicMaterial({map:glowTex,color:0xfff3a5,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
const sprite39=new T.PlaneGeometry(1,1)
function flecks39(){
 if(season===3)return
 const seeds=[]
 for(let i=0;i<46;i++)for(let t of tileList){
  if(t.f===0||t.f===4||t.f===9||i>16&&t.f!==7&&t.f!==1)continue
  const k=t.q*347+t.r*187
  const x=t.x+(rnd(i+50,k)-.5)*3.2,z=t.z+(rnd(i+90,k)-.5)*3
  const y=t.H(x,z)
  if(y<-.09||y>.6)continue
  seeds.push({x,y,z,phi:rnd(i+237,k)*6.28,marsh:t.f===7||t.f===1})
 }
 if(!seeds.length)return
 const m=batch33(sprite39,motes39,seeds.length)
 motion.push(sec=>{
  const n=smooth01((night.value-.04)/.77),bright=1.-weatherNow.rain
  const count=Math.ceil(profile34.particles*seeds.length)
  m.count=0
  motes39.opacity=bright*(.51+.48*n)
  motes39.color.setRGB(1,.74+.21*n,.36-.28*n)
  for(let j=0;j<count;j++){
   const i=floor(j*seeds.length/count)
   const {x,y,z,phi,marsh}=seeds[i]
   if(cam34&&!inView34(x,y+.4,z,1.3))continue
   const s=sec*(.48+.38*rnd(i,82))+phi*7
   const blink=(.53+.47*sin(s*3.1))**2
   const day=(.024+.048*rnd(i,3))*(.49+.51*sin(s))*(season===0?1:.72)
   const size=riseAt(x,z,1.1)*((1.-n)*day+n*(marsh?.122:.053)*(blink*.93+.07))
   const h=y+.27+.16*sin(s*.87)+.28*rnd(i,72)
   stamp33(m,m.count++,x+.34*cos(s)+.083*sin(s*2.9),h,z+.34*sin(s*.74),size,size,size,-angle,yaw)
  }
  m.instanceMatrix.needsUpdate=true
 })
}
function habitat37(t,map,hash,onPath,trees,win,cover,obj){
 const {x:X,z:Z,f,H}=t
 const life=t.vital?.level||0
 const bloom=growth(t,flowerGrowth),groveSize=growth(t,groveGrowth)
 const place=(id,x,z,k,r=0,offset=-.01,unfold=false)=>obj(id,x,H(x,z)+offset,z,k,r,unfold)
 const sample=i=>[X+(hash(i*7+1057)-.5)*D,Z+(hash(i*7+3125)-.5)*4]
 if(t.gorge)gorgeHabitat(t,{hash,sample,margin,onPath,place,closeup:closeup35,season,noise,cover})
 else if(t.wind)windHabitat(t,{hash,sample,margin,onPath,place,trees,closeup:closeup35,season,noise,cover})
 else if(f===0)rocks37(t,map,hash)
 if(t.wind&&f===9)return
 if(t.opal&&[0,3,6,8,9].includes(f)&&!t.ruin){
  if(f===0){
   const {root,spurs}=t.geo
   const dir=Math.atan2(spurs[0].dz,spurs[0].dx)
   for(let i=-3;i<=3;i++){
    const x=root.x+.32*i*cos(dir)+.26*(hash(620+i)-.5),z=root.z+.32*i*sin(dir)+.35*(hash(711+i)-.5)
    const k=(1.01+.54*hash(i+377))*(1-.16*abs(i))
    if(H(x,z)>.42&&!onPath(x,z))place('Bloc39Opale'+(i+3)%3,x,z,k,-dir+hash(59+i)*.44,-k*.199)
   }
  }
  let stones=0
  for(let i=0;i<(f===0?175:87);i++){
   const [x,z]=sample(i)
   const h=H(x,z)
   if(h<.085||h>(f===0?.97:.56)||margin(x-X,z-Z)<.19||onPath(x,z)||noise(x*.92,z*.92)<.02)continue
   if(f===3&&clearing(t,x,z,noise)||f===9&&strand(x,z,noise)<.08)continue
   if((f===3||f===8)&&stones===0&&hypot(x-X,z-Z)>1.02){
    place('MenhirOpale',x,z,.37+.12*hash(i+8),i,-.043);stones++
   }else if(f===9){
    if(i%5===0)place('Bloc39Opale'+i%3,x,z,.29+.36*hash(i+4),i,-.091)
    else if(!win&&h>.19)place('ArmerieOpale',x,z,.78+.54*hash(i+4),i)
   }else if(!win)place(i%5===0?'Ajonc37':i%3?'BruyereViolette37':'ArmerieOpale',x,z,(.72+.52*hash(i+4))*bloom.scale,i,-.024,bloom.unfold)
  }
 }
 if(f<7)return
 if(f===7){
  let lilies=0,logs=0,saline
  if(t.opal&&campaign?.id===5&&t.near37.some(v=>v.f===9)&&t.near37.some(v=>v.f===4)){
   for(let i=0;i<100;i++){
    const [x,z]=sample(i)
    if(H(x,z)<.085||margin(x-X,z-Z)<.38||t.water(x,z)<.17||onPath(x,z)||hypot(x-X,z-Z)<.74)continue
    place('SalineOpale',x,z,1.08,.41)
    if(t.localScenery){
     closeup35(t.localScenery.title,x,H(x,z),z,2.97,.38)
     const u=x+.266,v=z-.12
     if(!onPath(u,v)&&H(u,v)>.076&&t.water(u,v)>.09)place('Panier36',u,v,.88,.13)
    }
    closeup35('Saline',x,H(x,z),z,2.52,.38)
    saline={x,z}
    break
   }
  }
  const wood=t.near37.some(v=>v.f===1)
  for(let i=0;i<510;i++){
   const [x,z]=sample(i)
   if(margin(x-X,z-Z)<.051)continue
   const y=H(x,z),d=t.water(x,z),v=hash(1620+i)
   if(saline&&hypot(saline.x-x,saline.z-z)<.36)continue
   if(!win&&d<-.074&&y<-.049&&i<250&&(lilies===0||noise(x*1.12,z*1.12)>.087)&&lilies<12){
    obj(t.wind?'Nenuphar37Lotus':'Nenuphar37',x,-.004,z,.58+.59*v,i)
    if(!lilies++)closeup35(t.wind?'Lotus en fleurs':'Nénuphars',x,0,z,2.52,.38)
   }
   if(d<.005||d>.46||y<.004||y>.215)continue
   const patch=noise(2.14*x,2.14*z)+.27*noise(x*5,z*5)
   if(!win&&i<405&&d>.049&&patch>-.19){
    if(t.opal&&d<.23&&patch>.015)place('SalicorneOpale',x,z,.54+.65*v,i)
    else place('Touffe39'+(season===2?2:patch<.08?0:1),x,z,.88+1.23*v,i,-.009)
   }
   if(!logs&&i<185&&y<.059&&margin(x-X,z-Z)>.36&&v>.66){
    place('BoisMort415',x,z,.58+.35*v,5*v,-.014);logs++
   }
   if(d>.32||patch<-.07)continue
   if(i<(wood?122:84)&&v>.63&&y>.081&&margin(x-X,z-Z)>.36&&trees.every(([u,b])=>hypot(u-x,b-z)>.46)){
    place(i%2?'Saule':'Bois35Aulne',x,z,(.65+.34*v)*groveSize.scale,i,-.026,groveSize.unfold);trees.push([x,z])
   }else if(!win&&i<325&&d<.215)place(i%3?'Roseaux':'Massette37',x,z,(.42+.62*v)*groveSize.scale,i,-.016,groveSize.unfold)
   else if(v>.72)place('Roc-01',x,z,.254,i,-.031)
  }
  const ham=t.near37.find(a=>a.f===2)
  if(ham){
   const dx=(ham.x-X)/D,dz=(ham.z-Z)/D
   t.pier38={x:X+.15*dx,z:Z+.15*dz,dx,dz};obj('Ponton37',X+.15*dx,.157,Z+.15*dz,1.08,Math.atan2(dx,dz))
   closeup35('Ponton du marais',X+.6*dx,.129,Z+.6*dz,3.98,Math.atan2(-dx,-dz)+.54)
  }
  closeup35(t.wind?windNames[7]:'Marais',X,.11,Z,4.87,.36)
 }
 if(f===8){
  for(let i=0;i<266;i++){
   const [x,z]=sample(i)
   if(margin(x-X,z-Z)<.062||H(x,z)<.06||H(x,z)>.62)continue
   const patch=noise(x*1.47+.31,z*1.47)+.13*sin(z*3+2*x)
   const size=.66+.81*hash(700+i)
   if(patch<-.113){if(i%3===0)place('Oyat37',x,z,size,i);continue}
   if(!win)place(patch>.314?'Ajonc37':patch>.102?'BruyereViolette37':'BruyereRose37',x,z,size*bloom.scale,i,-.016,bloom.unfold)
   if(i%18===0)place('Roc-0'+(i%3+1),x,z,.43*size,i,-.033)
  }
  if(t.stones37){
   for(let j=0;j<4;j++){
    const x=X-.39+j*.24,z=Z+.32*sin(j*2.7)
    place('Menhir37',x,z,[.64,1.33,.79,.51][j],.58*j,-.036)
   }
   closeup35('Pierres levées',X,.46,Z,3.65,.53)
  }
  closeup35('Lande en fleurs',X,.31,Z,4.71,.19)
 }
 if(f===9){
  let basin=false
  for(let i=0;i<164;i++){
   const [x,z]=sample(i)
   if(margin(x-X,z-Z)<.06||onPath(x,z)||strand(x,z,noise)<-.015)continue
   const w=cover(x,z),y=H(x,z,w)
   if(w<.18||y<.019||y>.47)continue
   if(!basin&&!win&&y<.064&&w>.54&&hash(783+i)<.11&&margin(x-X,z-Z)>.24&&
      abs(H(x+.14,z)-H(x-.14,z))+abs(H(x,z+.14)-H(x,z-.14))<.035){
    place('ProcheVasque',x,z,.88,i,-.003)
    basin={x,z};continue
   }
   if(basin&&hypot(basin.x-x,basin.z-z)<.22)continue
   if(y<.055&&hash(676+i)<.21)place('ProcheVarech',x,z,.88+hash(824+i),i,.004)
   if(y>.118&&noise(x*1.23,z*1.23)>.017)place('Oyat37',x,z,.58+hash(744+i),i)
   else if(w>.45&&y<.103&&i<76)place(i%6?'Conque37':'Etoile37',x,z,.69+.42*hash(i+55),i,.002)
   if(w>.45&&y<.121&&i%57===0)place('BoisFlotte37',x,z,.73+.38*hash(i+12),i)
   if(y>.143&&t.near37.some(v=>v.f===1)&&i<21&&trees.every(([u,v])=>hypot(x-u,z-v)>.51)){
    place(t.gorge?'Bois35Cedre':t.opal?'Bois35PinMaritimeOpale':'Bois35PinMaritime',x,z,.87+.51*hash(740+i),.34+.31*sin(i),-.029);trees.push([x,z])
   }
  }
  if(t.lagoon37)closeup35('Lagon',X,.035,Z,5.08,.41)
  closeup35('Dunes',X,.124,Z,4.49,.21)
 }
 if(f===10){
  // Rangées sur une trame mondiale légèrement irrégulière.
  for(let i=Math.round(X/.66)-4;i<=Math.round(X/.66)+4;i++)for(let j=Math.round(Z/.684)-4;j<=Math.round(Z/.684)+4;j++){
   let x=i*.66+.126*sin(j*.58)+.089*(rnd(i,j+13)-.5),z=j*.684+.077*cos(i*.64)+.081*(rnd(j+23,i)-.5)
   // Les poches de lumière et les âges suivent le vallon sur les deux terres.
   const patch=noise(.77*x+6,.77*z-4)
   if(t.wind){
    x+=.24*sin(1.43*z)+.185*(rnd(i,j+19)-.5)
    z+=.21*cos(1.16*x)+.174*(rnd(j+15,i)-.5)
    if(patch<-.16&&rnd(i,j+41)<.81)continue
   }
   if(margin(x-X,z-Z)<.009||H(x,z)<.088||H(x,z)>.41||onPath(x,z))continue
   if(t.hive37&&hypot(x-X,z-Z)<.66)continue
   let k=.66+.62*rnd(i,j+27)+.2*patch,r=2.14*i+j+1.35*rnd(i+5,j)
   const id=t.gorge?'Bois35Abricot':t.wind?(rnd(i+44,j)+.52*patch>.58?'SakuraClair':'Sakura'):(i+18)%3===0?'Bois35Poirier':(i+18)%3===1?'Pommier':'Bois35Prunier'
   const {scale,unfold}=groveSize
   k*=scale
   place(id,x,z,k,r,-.024,unfold);trees.push([x,z]);(t.orchard38??=[]).push({x,z,k,r,id})
   if(!t.wind&&!win&&season>0)place('Fruits37',x,z,k*(id==='Pommier'?1:.86),r,-.025,unfold)
   if(!win&&i%2===0)place('Bouquet'+(abs(j)%5),x+.18,z,.83,i)
  }
  if(t.hive37){
   if(life>=3)t.apiary={x:X,y:H(X,Z),z:Z}
   for(let i=-1;i<=1;i++)place('Ruche37',X+i*.325,Z-.094,.87,.24)
   if(!win)for(let i=0;i<25;i++){
    let x=X+.55*sin(i*2.4),z=Z+.55*cos(i*2.4)
    place('Bouquet'+(i%5),x,z,.91,i)
   }
   closeup35('Rucher',X,.267,Z,2.68,.37)
  }
  if(!t.wind&&!t.gorge&&season===2)for(let j=0;j<3;j++)place('Pommes37',X+.208*(j-1),Z+.29+.041*sin(j),.92,j*.23)
  closeup35(t.gorge?gorgeNames[10]:t.wind?windNames[10]:'Verger',X,.297,Z,4.11,.61)
 }
 if(f===11){
  if(t.opal)bocage(t,hash,onPath,place,win)
  else fence37(t,map,hash)
  if(!win)for(let i=0;i<65;i++){
   let [x,z]=sample(i)
   if(clearing(t,x,z,noise)||margin(x-X,z-Z)<.22||onPath(x,z)||H(x,z)<.08)continue
   place(i%7?'Oyat37':'Boutons-or',x,z,.36+hash(256+i)*.32,i)
  }
  const newByre=!t.shed37&&life>=5
  if(newByre)t.shed37=true
  if(t.shed37){
   const x=X-.57,z=Z-.59
   place(t.gorge?'Bergerie37Gorge':t.wind?'Bergerie37Vent':t.opal?'Bergerie37Opale':'Bergerie37',x,z,life>=5?1.25:1.02,.16,-.034,life>=5&&t.vital.fresh&&t.vital.from<5&&(newByre||1.02/1.25));trees.push([x,z])
   place(t.opal||t.gorge?'AbreuvoirPierre':'Abreuvoir37',X+.256,Z-.78,.97+.21*hash(562),.46*hash(678))
   if(!win)for(let i=0;i<3;i++)place('Botte36',x-.151+i*.16,z+.365,.94,0)
   closeup35('Bergerie',x+.31,H(x,z)+.254,z+.4,3.25,.25)
  }
  for(let i=0;i<(life>=3?6:5);i++){
   const x=X+[-.78,-.32,.19,.63,.41,.81][i],z=Z+[.09,.45,.06,.36,-.383,.17][i]
   ;(t.animals??=[]).push({species:'sheep',index:i,x,z})
  }
  closeup35(t.opal?'Pâturages du bocage':'Pâturages',X,.253,Z,4.16,.33)
 }
}

// Un col commun par paire de sommets. La courbure et la cote sont
// définies dans le repère de l’île pour les deux côtés du raccord.
function ridges41(map){
 const peaks=[...map.values()].filter(t=>t.f===0)
 for(const t of peaks)t.geo=geology(t)
 const ridges=[]
 for(const a of peaks)for(const b of peaks){
  if(a.x>=b.x||hypot(a.x-b.x,a.z-b.z)>3.5)continue
  const p=a.geo.root,q=b.geo.root,dx=q.x-p.x,dz=q.z-p.z,len=hypot(dx,dz)
  ridges.push({a,b,p,dx:dx/len,dz:dz/len,len,bend:.72*noise(p.x+.3,q.z+.7),
   saddle:min(a.geo.peak,b.geo.peak)*((a.wind?.415:a.opal?.58:.67)+.205*noise(p.z+7,q.x))})
 }
 return ridges
}
// Un lagon creusé dans une plage prolonge la surface du plan d’eau qui l’alimente.
function marineSurface(t){
 return t.inlet||t.lagoon37?.inlet
}
const dryGround=groundCache()
function terrain(t,map){
 if(t.f!==0)return buildTile(t,map,obj)
 const grove=mountainGrove(t,lib,obj)
 const onPath=buildTile(t,map,grove.place)
 grove.finish(p,onPath)
}
function buildTile(t,map,obj){
 const {x:X,z:Z,f,q,r}=t,win=season===3,seed=(q+4)*317+53*(r+4),hash=(i)=>rnd(i,seed);
 let adj=DIRS.map(([u,v])=>map.get(key(q+u,r+v))),near=[t,...adj.filter(Boolean)],mount=near.filter(a=>a.f===0),wet=near.filter(a=>a.f===4),forest=near.filter(a=>a.f===1);
 const beaches=near.filter(a=>a.f===9)
 const cover=(x,z)=>beaches.length?beachCover(beaches,x,z,noise):0
 const links=map.ridges41.filter(link=>mount.includes(link.a)&&mount.includes(link.b))
 const hills=tileList.filter(a=>a.f===6&&hypot(a.x-X,a.z-Z)<5.2)
 let body=waterMap.get(key(q,r)),river=body?.kind==='river'&&!t.inlet
 let ends=wet.filter(a=>a!==t)
 if(f===4&&!river)for(let a of near)if(a.lagoon37===t)ends.push(a)
 if(t.springPoint)ends.push(t.springPoint)
 // Les bras passent par les milieux réels des bords déformés, sans seuil.
 const fjord=t.inlet?.name==='Fjord'
 const walls=fjord?mount.map(a=>[t,a]):f===0?adj.filter(a=>a?.inlet?.name==='Fjord').map(a=>[a,t]):[]
 const mouths=t.inlet?.sides.map(j=>{
  const edge=t.border[5-j],m=edge.samples[9]
  const x=m.x+m.dx,z=m.z+m.dz
  const reach=hypot(x-X,z-Z)
  return {x,z,dx:(x-X)/reach,dz:(z-Z)/reach,reach}
 })
 function inletBed(x,z){
  const {name,width}=t.inlet
  const u=x+.38*noise(x*.93+7,z)+.17*sin(1.63*z),v=z+.39*noise(x,z*.84)+.18*sin(1.61*x)
  let d=hypot(u-X,v-Z)-width-(name==='Crique'?.15:.04)
  for(const a of ends){
   const w=a.inlet?width:a.f===4?.36:.7
   d=min(d,line(u,v,t,a)-w)
  }
  if(name==='Baie')for(const a of ends)for(const b of ends){
   if(a.x<b.x&&hypot(a.x-b.x,a.z-b.z)<3.5)
    d=min(d,hypot(u-(X+a.x+b.x)/3,v-(Z+a.z+b.z)/3)-1.12)
  }
  for(const m of mouths){
   const h=(x-X)*m.dx+(z-Z)*m.dz
   const f=smooth01(h/m.reach)
   const side=(z-Z)*m.dx-(x-X)*m.dz+.12*sin(PI*f)*sin(X+Z)
   d=min(d,hypot(side,min(0,h))-width*(.69+.23*f)+.10*sin(f*PI))
  }
  if(t.channels415.length)d=min(d,reeds415(t,x,z))
  return d+.08*noise(4*x,4*z)
 }
 function water(x,z){
 const d=naturalWater(x,z)
 return t.berths?harbourBed(t.berths,x,z,d):d
 }
 function naturalWater(x,z){
 if(river){
  const d=t.stream.distance(x,z)
  return t.channels415.length?min(d,reeds415(t,x,z)-.15*smooth01(margin(x-X,z-Z)/.94)):d
 }
 if(t.inlet)return inletBed(x,z)
 if(f===7)return fen37(t,x,z)
 if(f===9&&t.lagoon37)return bay37(t,x,z)
 if(f!==4)return 10
 let u=x+.45*noise(.92*x,.92*z)+.19*sin(z*1.72),v=z+.45*noise(x*.92+5,z*.92)+.21*sin(x*1.6)
 const pool=body.fedBy?1.04:body.kind==='pond'?.99:1.17
 let d=hypot(u-X,v-Z)-pool
 for(let a of ends){let dx=a.x-X,dz=a.z-Z,m=max(0,min(1,((u-X)*dx+(v-Z)*dz)/(dx*dx+dz*dz)))
 if(a.waterKind==='river'){
  // La bouche du bras est commune aux deux lits, jusqu’à sa largeur au joint.
  const along=((x-X)*dx+(z-Z)*dz)/D
  const side=((x-X)*dz-(z-Z)*dx)/D
  const rim=streamWidth(x,z,noise)+.29
  const channel=hypot(side,min(0,along))-rim-.21*smooth01((1.69-along)/.87)
  d=min(d,channel-.104*noise(4*x,4*z))
 }else{
  const neck=a.spring?.46:.87+.17*noise(x*.83,z*.83)
  d=min(d,hypot(u-X-m*dx,v-Z-m*dz)-neck)
 }}
 if(ends.length){
 for(let a of ends)for(let b of ends)if(!a.spring&&!b.spring&&a.x<b.x&&hypot(a.x-b.x,a.z-b.z)<3.5)
 d=min(d,hypot(x-(X+a.x+b.x)/3,z-(Z+a.z+b.z)/3)-.97)}
 if(t.channels415.length){
  const seam=reeds415(t,x,z)
  d=min(d,seam-.15*smooth01(margin(x-X,z-Z)/.94))
 }
 return min(d+.104*noise(4*x,4*z),hypot(x-X,z-Z)-.24)}
 const marine=marineSurface(t)
 const mouths35=near.filter(a=>a.outlet).map(a=>a.outlet)
 // À l'embouchure, le bord extérieur du plateau traverse le chenal.
 // Suivre les deux rives réellement émergées pour les hauts-fonds.
 if(marine||t.outlet)for(const a of t.edges)for(const point of a.samples)point.carved43=true
 if(marine){
  coast43.overlays.push(()=>{
   // Les hauts-fonds abrités amortissent les vagues vers le fond de la baie.
   const x=768+48*X,z=768+48*Z,r=48*2.35
   const gradient=ctx.createRadialGradient(x,z,0,x,z,r)
   gradient.addColorStop(0,'rgba(0,255,0,'+(marine.steps?.66:.43)+')')
   gradient.addColorStop(1,'rgba(0,255,0,0)')
   ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=gradient
   ctx.fillRect(x-r,z-r,2*r,2*r);ctx.restore()
  })
 }else if(f===7||f===4&&!river||t.lagoon37)coast43.overlays.push(()=>brackish415(t,water))
 t.H=H
 const fields=near.filter(a=>a.f===5),merged=f===5&&fields.length>1
 const rot=t.furrow?.angle??0,ca=cos(rot),sa=sin(rot)
 function crop(x,z){
 if(t.wind&&f===5){
  const u=(x-X)*ca+(z-Z)*sa,v=(z-Z)*ca-(x-X)*sa
  return abs(u)<1.55&&abs(v)<1.35
 }
 if(merged){
 let u=x+.21*noise(x*1.6,z*1.6),v=z+.23*noise(z,x)
 let width=1.24+.52*noise(x*.66,z*.66)+.17*sin(1.86*x+z)
 if(fields.some(a=>hypot(a.x-u,a.z-v)<width))return true
 for(let a of fields)for(let b of fields)if(a.x<b.x&&hypot(a.x-b.x,a.z-b.z)<3.5&&line(u,v,a,b)<width-.085)return true
 return false}
 const u=t.furrow.column(x,z)*.174,v=t.furrow.along(x,z)
 const phase=.7*X-.48*Z
 return (abs(u+.16*sin(v*2+phase)+.12*v)/1.31)**3+(abs(v+.14*sin(2*u-phase))/(1.07+.085*cos(phase)))**3+.42*noise(x*1.52,z*1.52)<1}
 
 function H(x,z,w=cover(x,z)){
 let h=.12+.09*noise(x*1.6,z*1.6);
 if(f===3||f===8||f===11||f===6)h+=.041*noise(x*4.12,z*4.12)*smooth01(margin(x-X,z-Z)/.37)
 if(hills.length){
  let swell=0
  for(let a of hills){
   let d=hypot(x-a.x+.32*noise(x,z),z-a.z+.29*noise(z,x))
   swell+=smooth01(1-d/2.95)*(.47+.11*noise(x*.92,z*.92))
  }
  h+=min(.64,swell)*(f===2||f===5||f===4?smooth01(1-margin(x-X,z-Z)*1.24):1)
 }
 if(t.gorge&&mount.length)h=mesas(mount,links,x,z,h,noise)
 else if(t.wind&&mount.length)h=karst(mount,x,z,h,noise,links)
 else if(t.opal&&mount.length)h=graniteRelief(mount,links,x,z,h,noise)
 else if(mount.length){
 let u=x+.27*noise(x*1.35,z*1.35),v=z+.29*noise(x+3,z)
 for(let a of mount){
 let {root,peak,spurs}=a.geo,dx=u-root.x,dz=v-root.z
 let envelope=smooth01((2.68-hypot(u-a.x,v-a.z))/1.26)
 for(let s of spurs){
 let m=max(0,min(1,(dx*s.dx+dz*s.dz)/s.l2)),dist=hypot(dx-m*s.dx,dz-m*s.dz)
 let level=peak+(s.end-peak)*m-(a.geo.shape===1?.37:.16)*sin(PI*m)
 if(a.geo.shape===3)dist=max(0,dist-.17*(1-m))
 h=max(h,level*max(0,1-dist/s.width)**1.17*envelope)}
 const radius=hypot(dx,dz)
 const foot=.12*noise(.91*u+3,.91*v)+.075*noise(u*3,v*3)
 h=max(h,peak*.63*max(0,1-radius/2.62+foot)*envelope)}
 for(let {a,b,p,dx,dz,len,bend,saddle} of links){
  const f=max(0,min(1,((u-p.x)*dx+(v-p.z)*dz)/len)),arch=sin(PI*f)
  const d=hypot(u-p.x-f*dx*len+dz*bend*arch,v-p.z-f*dz*len-dx*bend*arch)
  const height=saddle+((1-f)*a.geo.peak+f*b.geo.peak-saddle)*(1-arch)
  h=max(h,(height+.16*noise(2*u,2*v))*max(0,1-d/(1.25+.51*arch))**1.12)}
 h+=min(1,max(0,(h-.16)*3))*(.21*noise(x*3,z*3)+.14*noise(x*6,z*6)+.052*sin(13*x+5*z))}
  if(t.gorge&&(f===2||f===3&&!t.legend&&!t.ruin))h=gorgeGrade(t,x,z,h,margin,noise)
  if(t.wind&&f===5)h=riceHeight((x-X)*ca+(z-Z)*sa,(z-Z)*ca-(x-X)*sa,h,t)
  else if(t.gorge&&f===5){
   const ledge=t.furrow.column(x,z)*.174
   h+=.026*(1.55+sin(ledge*1.97)+.53*Math.tanh(5*sin(ledge*7.7)))*smooth01(margin(x-X,z-Z)/.39)
  }
  else if(f===5&&t.crop36==='vigne')h+=.133*smooth01(margin(x-X,z-Z))*(1+.64*sin(x*.93+z*.51))
  // Un même éperon des deux côtés de la jointure montagne / fjord.
  for(const [inlet,peak] of walls){
   const dx=(peak.x-inlet.x)/D,dz=(peak.z-inlet.z)/D
   const u=x-inlet.x,v=z-inlet.z,along=u*dx+v*dz
   const edge=abs(v*dx-u*dz+.13*noise(x*2,z*2))
   const ridge=smooth01((1.05-edge)/.62)*smooth01((along-.43)/.66)*smooth01((3.45-along)/1.62)
   h=max(h,ridge*(.93+.49*noise(x*2,z*2)+.18*noise(x*6,z*6)))
  }
  if(t.dryPass)h=dryCut(t.dryPass,x,z,h,noise)
  if(t.canyon)h=incision(t,x,z,h,margin,noise)
  h=grade37(t,x,z,h)
  // Même empreinte pour les dunes et le sable. Creuser ensuite les passes
  // et le lagon pour ne jamais élever un seuil dans le lit de l'eau.
  if(w&&h>0&&h<.62){
   const sand=t.opal?.08+.27*smooth01(.37+.47*sin(4.63*x+1.85*z+2.35*noise(x,z))+.36*noise(x*2,z*2)):.072+.029*noise(x*2,z*2)+.133*smooth01(.46+.44*sin(3.42*x+1.94*z+1.49*noise(x,z))+.36*noise(x*2,z*2))
   h+=(sand-h)*w*smooth01(h/.08)*smooth01((.62-h)/.26)
  }
  if(t.lagoon37)h=min(h,-.141+.29*smooth01((bay37(t,x,z)+.146)/.4))
  h=shoreLevel(t,x,z,h)
  if(t.aprons||t.berths)for(const a of t.aprons||t.berths)h=min(h,.038+.56*max(0,slipway(a,x,z)))
  if(t.landscape&&f!==4){
   const natural=wet.length?min(h,-.16+max(0,water(x,z)+.23)*.81):h
   return natural+(.14-natural)*smooth01((1.64-hypot(x-X,z-Z))/.49)
  }
  // Laisser intact le raccord à la côte et aplanir uniquement le seuil.
  if(t.legend){
   const natural=wet.length?min(h,-.16+max(0,water(x,z)+.23)*.81):h
   return natural+(.175-natural)*smooth01((1.48-hypot(x-X,z-Z))/.53)
  }
  if(river&&t.canyon){
   const d=water(x,z),g=t.stream.gorge(x,z)
   return min(h,-.16+max(0,d+.23)*.81+g*(.95*smooth01((d-.04)/.49)-.032))
  }
  if(fjord)return min(h,-.16+max(0,water(x,z)+.075)*2.65)
  return wet.length?min(h,-.16+max(0,water(x,z)+.23)*.81):h
 }
 if(f===4)t.bed36=[]
 const geoInfo=t.bank={start:p.length,geo:null,roads:[],waterUV:[]}
 function surface415(a,d,b){
  // La bathymétrie et les mélanges sont évalués à la pose, puis interpolés par le GPU.
  const start=p.length/3
  const at=v=>[v[0],-.008,v[2]]
  tri(at(a),at(d),at(b),win?'addef0':'359eaf')
  let j=start
  for(const v of [a,d,b]){
   const [x,h,z]=v
   if(v.silt415===undefined){
    let silt=0
    for(const m of t.fens415||[]){
     const r=hypot(x-m.x,z-m.z)+.24*noise(x*1.52,z*1.52)
     silt=max(silt,smooth01((2.61-r)/1.52))
    }
    v.silt415=-1-silt
    // Même profondeur optique sur les deux rives du raccord.
    // En montagne, le limon assombrit progressivement l’eau claire.
    const clarity=t.wind&&!marine?.72+.28*silt:1
    v.depth415=smooth01((.032-h)/.20)*clarity
   }
   geoInfo.waterUV.push(2*j++,t.flood43?-3:t.pool?-1+.42*t.stream.basin(x,z):v.silt415,river?-1-v.depth415:v.depth415)
  }
 }
 submeshes.push(geoInfo)
 geoInfo.cliff=!!(t.canyon||t.dryPass||f===0&&t.wind)
 const n=18
 // L’eau, les parois et les routes intercalées changent la numérotation
 // des sommets. Les triangles du sol gardent le même ordre de pose en pose.
 if(f===0||hasShoals())geoInfo.faces=f===4?t.bed36:[]
 else if(f===4)geoInfo.bed=t.bed36
 // La tuile posée n'existait pas lors du cliché de la saison précédente.
 // Calculer les deux palettes sur les mêmes sommets, sans reconstruire le plateau.
 const affected=seasonSource?.placed
 const outgoing=seasonSource&&(t.rim||affected&&near.some(n=>n.q===affected.q&&n.r===affected.r))?[]:null
 const patches=near.filter(a=>a.dry)
 const grassFor=s=>(t.gorge?gorgeGrass:t.wind?windGrass:t.opal?opalGrass:ground)[s]
 const grassNow=grassFor(season),grassThen=outgoing&&grassFor(seasonSource.season)
 function paintFace(a,b,d,season,grass){
 const win=season===3
 let x=(a[0]+b[0]+d[0])/3,y=(a[1]+b[1]+d[1])/3,z=(a[2]+b[2]+d[2])/3,j=rnd(floor(x*70),floor(z*70)),h=grass[floor(j*3)];
 if(!t.wind&&f===5&&!win&&crop(x,z)){
   const soil=crops36[t.crop36][6]
   h=season===0?'99603a':soil
   if(t.crop36==='foin')h=season===2?'9aae47':'92b741'
   if(t.crop36==='vigne')h='98903f'
 }
 if(y<.075)h=win?'adc4d6':'d9c487';
 if(y>.34)h=win?'afbdc8':season===2?'9a753d':'768341';
 if(y>.56+.22*noise(x*2,z*2))h=['85858a','91918e','757880','999487'][floor(j*4)];
 let slope=max(abs(a[1]-b[1]),abs(a[1]-d[1]),abs(b[1]-d[1]))
 if(y>.56)h=['756d69','8a827d','a29c8f','686871'][min(3,floor(1.62+1.15*sin(16*y+3*x-1.6*z)+j*.72))]
 if(y>.52&&slope<.22&&y>[1.28,1.61,1.42,.67][season]+.53*noise(x*1.83,z*1.83)+.115*sin(5*x+2*z)+1.62*(slope-.106))h=['f9f8f2','d9e7f2','eef3ff'][floor(j*3)];
 if((a[3]+d[3]+b[3])>1.55&&y<.067+noise(x*2,z*2)*.07)h=y<-.006?'d8c28e':j<.5?'ebce91':'f6db9d';else if((a[3]+d[3]+b[3])>2.42&&a[4]>.65&&y<.39)h=a[4]>.49?'988b7a':win?'cddfdc':j<.5?'e4c78c':'edcf93'
 if(hills.length&&y>.21&&y<.84&&slope<.15)h=grass[floor(j*3)]
 let local=habitat(x,z)
 if((a[3]+d[3]+b[3])>1.18&&y<.078&&a[4]<.62&&!(f===4&&water(x,z)<.06)){
 if(local>.136)h=['88887b','9e9989','aaa799','847e75'][floor(j*4)]
 else if(local>-.095)h=y<-.007?'878857':(season===2?'9e853c':j<.5?'779948':'88a950')
 if(win&&y>.008)h='d5e0df'
 }
 if(mount.length&&y>.038&&y<.85&&(!win||y<.49)){
  const grade=(u,v)=>abs(u[1]-v[1])/max(.001,hypot(u[0]-v[0],u[2]-v[2]))
  if(max(grade(a,b),grade(b,d),grade(d,a))>.81+.27*noise(x,z))
   h=['807a71','968b7e','787574','8f8577'][floor(j*4)]
 }
 if(t.gorge)h=gorgeSurface(x,y,z,slope,j,season,h,noise)
 if(t.wind)h=windSurface(x,y,z,slope,j,season,h,noise)
 if(t.opal)h=opalSurface(x,y,z,slope,j,season,h,noise)
 if((t.canyon||t.dryPass)&&y>.19&&slope>.089+.037*noise(x,z)&&y<1.46)h=strata(t,x,y,z,noise)
 // Les prairies fraîches restent vertes par endroits, sans frontières entre cases.
 let col=rgb(h)
 if(win&&grass.includes(h))col=col.clone().lerp(rgb("dce7ed"),.71)
 if(season===2&&(grass.includes(h)||h==='9a753d')){
  const fresh=smooth01(.43+1.85*noise(.51*x+13,.51*z-9)+.52*noise(1.7*x,1.7*z))
  if(fresh>0)col=col.clone().lerp(rgb(t.wind?'74974e':t.opal?'82924f':'809948'),fresh*.87)
 }
 // Le bas des parois garde la couleur du grès sous les plaques de neige.
 if(t.gorge&&win&&y>.22&&(h==='dee9e8'||h==='cedfe2')){
  const rock=rgb('b18e7c')
  for(const [u,v,w] of [a,d,b]){
   const k=.62*smooth01((v-.22)/.23)*smooth01((slope+.014-.032*noise(u*3,w*3))/.093)
   c.push(col.r+(rock.r-col.r)*k,col.g+(rock.g-col.g)*k,col.b+(rock.b-col.b)*k)
  }
 }else if(season===1&&patches.length&&grass.includes(h)){
  const straw=rgb(['c7aa66','ceb270','c5b362'][floor(j*3)])
  for(const v of [a,d,b]){
   const w=v.dryCover??=dryCover(patches,v[0],v[2],noise)
   c.push(col.r+(straw.r-col.r)*w,col.g+(straw.g-col.g)*w,col.b+(straw.b-col.b)*w)
  }
 }else for(let i=0;i<3;i++)c.push(col.r,col.g,col.b)
 if(f>=7&&f!==9&&y<.63)shadeLand37(t,a,d,b,season)
 if(!t.wind&&f===5&&!win&&y>.078&&y<.495){
  const garden=t.crop36==='maraichage',hay=t.crop36==='foin'
  const soil=rgb(garden?(season===0?'735337':season===2?'997447':'795237'):hay?(season===2?'9aae47':'92b741'):t.crop36==='vigne'?'98903f':season===0?'99603a':crops36[t.crop36][6])
  for(let i=p.length-9;i<p.length;i+=3){
   const u=p[i],v=p[i+2],x0=u+.019*sin(8*v+u),z0=v+.014*sin(7*u)
   const pad=.061
   let f=(2*crop(x0,z0)+crop(x0+pad,z0)+crop(x0-pad,z0)+crop(x0,z0+pad)+crop(x0,z0-pad))/6
   if(!f&&!crop(x,z))continue
   if(garden){
    // Alignement commun aux parcelles qui se touchent. La terre reste visible entre les rangs.
    const col=t.furrow.column(u,v)
    const verge=abs(col-6*Math.round(col/6))
    f*=(.73+.26*noise(u*1.6,v*1.6))*smooth01((verge-.3)/.93)
   }
   const grass36=rgb(grass[1]),m=1+.09*noise(u*6,v*6)
   for(let j=0;j<3;j++){
    const k='rgb'[j];c[i+j]=m*(grass36[k]*(1-f)+soil[k]*f)
   }
  }
 }
 if(fjord&&y<.85&&(slope>.095||y>.23)){
  const stone=rgb(win&&slope<.13?'cad9e2':j<.4?'766e65':j<.77?'898179':'625f5b')
  for(let i=p.length-9;i<p.length;i+=3){c[i]=stone.r;c[i+1]=stone.g;c[i+2]=stone.b}
 }else if(f===4&&y<.178&&water(x,z)<.39){
  // Dégradé par sommet entre la terre humide, le sable et l'herbe.
  const grass36=rgb(win?'d5e0df':t.wind?windGrass[season][1]:season===2?'ad943e':'8eb44d'),silt=rgb(win?'a2bdcf':t.wind?'88907b':'a49463'),pale=rgb(win?'dfeaed':t.wind?'bcc3a9':'dcc182')
  for(let i=p.length-9;i<p.length;i+=3){
   const h=p[i+1]+.025*noise(p[i]*4.1,p[i+2]*4.1)
   const f=smooth01((h-.018)/.083),g=smooth01((h+.03)/.079)
   const dark=t.canyon&&!win?.37*t.stream.gorge(p[i],p[i+2])*smooth01((.2-h)/.17):0
   for(let j=0;j<3;j++){
    let base=silt['rgb'[j]]*(1-g)+pale['rgb'[j]]*g
    c[i+j]=(base*(1-f)+grass36['rgb'[j]]*f)*(1-dark)
   }
  }
 }
 if(a[5]||d[5]||b[5])shadeLand37(t,a,d,b,season,9)
 // Les deux rives peuvent appartenir à des terres voisines. Un seul
 // dégradé en coordonnées du monde, jusque dans le sable au bord de mer.
 if(mouths35.length&&min(a[1],b[1],d[1])<.17){
  for(const e of mouths35)for(let i=p.length-9;i<p.length;i+=3){
   const u=p[i],v=p[i+2],dist=(u-e.x)**2+(v-e.z)**2
   if(dist>3.61)continue
   const h=p[i+1]+.021*noise(u*4.1,v*4.1)
   const k=smooth01((3.61-dist)/2.3)*smooth01((.155-h)/.066)
   if(!k)continue
   const clay=rgb(win?'9fb4c5':t.wind?'898b71':'9e8d68')
   const sand=rgb(win?'d5e0df':t.wind?'c2b891':'dac392')
   const green=rgb(win?'e4e9ec':grass[1])
   const wet=smooth01((h+.036)/.086),grassMix=smooth01((h-.024)/.085)
   for(let j=0;j<3;j++){
    const ch='rgb'[j],silt=clay[ch]+wet*(sand[ch]-clay[ch])
    c[i+j]+=k*(silt+grassMix*(green[ch]-silt)-c[i+j])
   }
  }
 }
 if(t.dormant&&y>.06&&!win){
  const k=(firstSpring===0?.89:.46)*smooth01((y-.06)/.067)*
   smooth01((1.84-hypot(x-X,z-Z)+.33*noise(x*1.6,z*1.6))/.72)
  const stone=rgb(noise(x*1.72,z*1.72)+.13*j>.07?'ab9678':'928574')
  for(let i=c.length-9;i<c.length;i+=3){
   c[i]+=(stone.r-c[i])*k;c[i+1]+=(stone.g-c[i+1])*k;c[i+2]+=(stone.b-c[i+2])*k
  }
 }
 return (f===4||f===7||t.lagoon37)&&min(a[1],b[1],d[1])<-.007?water(x,z):10
 }
 const cached=dryGround.get(t,adj,hills,season,board.get(q,r)?.dry,outgoing,campaign&&!onMap&&!foyer,body,map.joints,!!geoInfo.faces)
 const reuse=cached?.ready
 function land(a,b,d){
 if(geoInfo.faces)geoInfo.faces.push(p.length)
 else if(f===4)t.bed36.push(p.length)
 // Prolonger la couleur des petits fonds dans les passes du marais.
 if(marine||t.outlet||t.tidalMouths?.length)contour43(a,b,d)
 p.push(a[0],a[1],a[2],d[0],d[1],d[2],b[0],b[1],b[2])
 if(outgoing){
  paintFace(a,b,d,seasonSource.season,grassThen)
  for(let j=c.length-9;j<c.length;j++)outgoing[j-geoInfo.start]=c[j]
  c.length-=9
 }
 const waterDistance=paintFace(a,b,d,season,grassNow)
 // Pendant le retrait, conserver une surface sous les anciennes berges.
 // La terre qui remonte la masque naturellement au fil de la transition.
 const before=t.oldBed
 let retreat=false
 if(before&&waterDistance>=.18){
  const i=before.bed36[t.bed36.length-1],pos=before.bank.geo.attributes.position.array
  retreat=min(pos[i+1],pos[i+4],pos[i+7])<-.007
 }
 if((waterDistance<.18||retreat)&&(!marine||t.flood43))surface415(a,d,b)
 }
 const seamIds=cached&&!reuse?new Set():null
 if(reuse)for(const [id,x,y,z] of cached.seams)map.joints.set(id,[x,y,z])
 for(let k=0;k<6;k++){
 let edgeRow
 if(reuse){
  const block=cached.sectors[k]
  reuseSector(block,p,c,geoInfo,coast43.cuts)
  edgeRow=block.rim
 }else{
 const base=p.length,first=(geoInfo.faces||geoInfo.bed)?.length,uv=geoInfo.waterUV.length,cut=coast43.cuts.length
 let a=PI/6+k*PI/3,b=a+PI/3,L=[];
 for(let i=0;i<=n;i++){L[i]=[];for(let j=0;j<=n-i;j++){
 let x=X+2*(i*cos(a)+j*cos(b))/n,z=Z+2*(i*sin(a)+j*sin(b))/n;
 if(i*j&&i+j<n){const jitter=f===4?.036:.09;x+=jitter*(hash(712*k+51*i+j)-.5);z+=jitter*(hash(73*k+90*i+j)-.5)}
 let [u,v,e,rock]=tide(t,x,z),sand=cover(u,v),height=H(u,v,sand)
 if(i+j===n){
  const id=cid(x,z)
  const shared=map.joints.has(id)
  if(shared)[u,height,v]=map.joints.get(id)
  else map.joints.set(id,[u,height,v])
  if(seamIds&&!seamIds.has(id)){seamIds.add(id);cached.seams.push([id,u,height,v,shared])}
 }
 
 L[i][j]=[u,height,v,e,rock,sand]}}
 for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
 land(L[i][j],L[i+1][j],L[i][j+1])
 if(i+j<n-1)land(L[i+1][j],L[i+1][j+1],L[i][j+1])}
 edgeRow=L.map((row,i)=>row[n-i]).reverse()
 if(cached)storeSector(cached,p,c,geoInfo,coast43.cuts,base,first,uv,cut,edgeRow)
 }
 if(t.rim)for(let i=0;i<n;i++)t.rim.push(edgeRow[i])
 if(!adj[(5-k+6)%6])for(let i=0;i<n;i++){
 let u=edgeRow[i],v=edgeRow[i+1],low=(a,h)=>[a[0],h,a[2]];
 let edge=t.border[k],left=edge.samples[i],right=left.after
 if(left.isCliff39){
  left.land41=u;right.land41=v
  cliff41(left,right,k*91+i,hash,t.opal,t.gorge)
  continue
 }
 let cliff=(left.cliff+right.cliff)*.5
 if(max(u[1],v[1])>-.035){
 quad(u,v,low(v,-.055),low(u,-.055),cliff>.55?(i%3?'81796b':'958777'):'cdb382')}
 let place=habitat(u[0],u[2]),rand=hash(k*91+i+602)
 if(cliff<.53&&f!==4&&f!==9&&place>.124&&rand>.26){
 for(let q=0;q<3;q++){
 let d=.23*hash(i*21+q)-.045,px=u[0]-left.nx*d,pz=u[2]-left.nz*d
 obj('Roc-0'+(q+1),px,max(-.052,H(px,pz)-.024),pz,.14+.32*hash(i*41+q),i+q)}}
 if(!t.dormant&&cliff<.53&&place>-.085&&place<.124&&rand>.42&&!win&&f!==4&&f!==9){
 let px=u[0]-left.nx*.105,pz=u[2]-left.nz*.105
 obj('Roseaux',px,H(px,pz)-.017,pz,.53+.76*rand,i)}
 if(cliff>.53&&(!t.inlet||water(u[0],u[2])>.06)&&(!t.outlet||t.stream.distance(u[0],u[2])>.19)&&hash(90*k+i)>.58)obj('Roc-0'+(i%3+1),u[0]+left.nx*.095,-.038,u[2]+left.nz*.095,.34+hash(55*i)*.71,i)
 }}
 if(t.inlet){
  // Des pointes rocheuses sur les bords, hors de la passe navigable.
  for(const [j,m] of mouths.entries()){
   const side=hash(619+j)<.5?-1:1
   const x=m.x-side*m.dz*.86,z=m.z+side*m.dx*.86
   if(H(x,z)>.06||water(x,z)<-.21)continue
   reef37(x,z,.23)
   for(let i=0;i<3;i++)obj('WetRoc-0'+(1+i),x+i*m.dx*.14,-.066,z+i*m.dz*.14,.79-.19*i,hash(771+j+i)*6)
  }
 }
 delete t.oldBed
 dryGround.finish(cached)
 geoInfo.end=p.length
 if(outgoing&&seasonSource.ground.get(key(q,r))?.length!==geoInfo.end-geoInfo.start){
  // Conserver les rochers et la surface de l’eau, dont le gel a son propre fondu.
  const prior=new Float32Array(geoInfo.end-geoInfo.start)
  for(let i=0;i<prior.length;i++)prior[i]=outgoing[i]??c[geoInfo.start+i]
  seasonSource.ground.set(key(q,r),prior)
 }
 if(t.landscape&&!t.ravine?.seed){
  // Conserver les fonds et leurs raccords, sans superposer l'ancien décor.
  t.trunks=[];t.water=water;t.animals=[];t.lots=[{x:X,z:Z,rad:1.04}]
  t.center38={x:X,z:Z};t.port=null;t.hive37=false
  return
 }
 const paths=t.roads||[],lanes=[],lots=[],dust=win?'dcd4c6':t.gorge?'ca8a5b':t.wind?'b6af95':t.opal?'ddb49a':'d5b57e'
 const hub=a=>({x:a.x+.48*(rnd(a.q+16,a.r+27)-.5),z:a.z+.52*(rnd(a.r+72,a.q+63)-.5)})
 const center=countryBend(t,hub(t),rnd);t.center38=center
 if(t.dormant){
  t.trunks=[];t.water=water
  if(!q&&!r&&f===2)t.grove=grove(campaign.id)
  if(t.ruin||t.grove){
   const u=X+.25,v=Z+.25
   mark('Ruines',u,H(u,v)-.028,v,1.35,.36)
   stain310(u,v,.64,.48,.36,false)
  }
  for(let i=0;i<56;i++){
   const x=X+3.26*(hash(974+i)-.5),z=Z+3.26*(hash(781+i)-.5),y=H(x,z)
   if(y<.08||margin(x-X,z-Z)<.21||hypot(x-X,z-Z)<.59||t.grove&&hypot(x-t.grove.x,z-t.grove.z)<.43)continue
   if(firstSpring===1&&i%2)obj('Boutons-or',x,y-.012,z,.48,i)
   else if(i%3===0)obj('Roc-0'+(1+i%7%3),x,y-.025,z,.18+hash(447+i)*.45,i)
   else if(i%11===0)obj('BoisMort415',x,y-.016,z,.68,i)
  }
  return
 }
 function road(nodes,width,colour,rise=.013){
 const origin=p.length
 if(nodes.length>1)trace310(nodes,width,f===2&&(t.market||t.church)&&width>.045)
 if(nodes.length>1){let route=paths28.length;paths28.push(nodes.map(a=>({x:a.x,z:a.z,y:H(a.x,a.z)+rise,route})))}
 let prev
 for(let i=0;i<nodes.length;i++){
 let {x,z}=nodes[i],a=nodes[max(0,i-1)],b=nodes[min(nodes.length-1,i+1)],dx=b.x-a.x,dz=b.z-a.z
 let w=width*(1+.32*noise(x*5,z*5)+.12*noise(x*13,z*13))/max(.001,hypot(dx,dz))
 let at=s=>[x+s*dz*w,H(x+s*dz*w,z-s*dx*w)+rise,z-s*dx*w],pair=[at(-1),at(1)]
 if(prev)quad(prev[0],prev[1],pair[1],pair[0],colour)
 prev=pair
 }
 if(p.length>origin)geoInfo.roads.push({start:origin,end:p.length,first:nodes[0],last:nodes.at(-1)})
 }
 function lane(end,index,main){
 const dx=end.x-center.x,dz=end.z-center.z,l=hypot(dx,dz),v=(hash(302+index)-.5)*.51
 let nodes=[]
 for(let j=0;j<=22;j++){
 if(f===5&&main&&!t.mill&&j<9)continue
 let a=j/22,b=sin(PI*a)*(v+.049*sin(PI*a*2))
 let reach=main&&j===22?1.019:a,x=center.x+dx*reach+b*dz,z=center.z+dz*reach-b*dx
 if(!main&&(H(x,z)<.075||margin(x-X,z-Z)<.32))break
 nodes.push({x,z})}
 if(nodes.length<5)return
 if(f===5&&main&&!t.mill&&index!==97&&!t.cart36){
  const a=nodes[0],x=a.x,z=a.z
  if(H(x,z)>.085&&margin(x-X,z-Z)>.38){
   if(!paths.some(a=>a.f===2))obj('Charrette36',x,H(x,z)-.009,z,.95,-Math.atan2(dz,dx))
   t.cart36=true;lots.push({x,z,rad:.215})
  }
 }
 lanes.push(...nodes)
 let width=main?.082:.045
 road(nodes,width,dust,.017)
 }
 for(let [i,a] of paths.entries()){
 let k=rnd(q+a.q+21,r+a.r+74)-.5
 let end={x:(a.x+X)*.5+k*abs(a.z-Z)*.13,z:(a.z+Z)*.5-k*(a.z===Z?Math.sign(a.x-X):Math.sign(a.z-Z))*(a.x-X)*.13}
 const firstRoute=paths28.length
 if(t.trails?.has(a)||t.f===2&&a.f===2){
  const nodes=trailNodes(t,a,center,rnd)
  lanes.push(...nodes)
  road(nodes,t.f===2&&a.f===2?.073:.059,win?'dcd4c6':'c49a65',.015)
 }else lane(a.f===4?{x:(a.x+X)/2,z:(a.z+Z)/2}:end,20+i,true)
 if(paths28.length>firstRoute)(t.lanes38??=new Map()).set(a,paths28.at(-1))
 }
 // L’arbre partage le premier hameau sans changer la file ni le score.
 if(campaign&&q===0&&r===0&&f===2&&!foyer?.story){
  t.grove=grove(campaign.id)
  lots.push(t.grove)
  stain310(t.grove.x,t.grove.z,.52,.45,.28,false)
 }
 if(campaign?.run?.house)t.lots=lots
 let onPath=(x,z)=>t.berths?.some(a=>slipway(a,x,z)<.06)||lanes.some(a=>(a.x-x)**2+(a.z-z)**2<.018)||lots.some(a=>(a.x-x)**2+(a.z-z)**2<(a.rad+.09)**2)
 if(t.bridge){
 const [a,b]=t.bridge,dx=(a.x-X)/D,dz=(a.z-Z)/D
 let point=(s)=>({x:X+s*dx,z:Z+s*dz})
 function bank(sign){
 let d=.12
 for(;d<1.53;d+=.038){let u=point(sign*d);if(H(u.x,u.z)>.089&&water(u.x,u.z)>.095)break}
 return d}
 let al=bank(1),bl=bank(-1)
 if(al<1.53&&bl<1.53){
 let u=point((al-bl)*.5),ang=Math.atan2(dx,dz)
 paths28.push(Array.from({length:25},(_,i)=>{let p=point(-bl+(al+bl)*i/24);return {...p,y:.137+.071*(1-(i/12-1)**2),route:paths28.length}}))
 let m=new T.Matrix4().makeRotationY(ang);m.scale(new T.Vector3(1,1,(al+bl)/1.05));m.setPosition(u.x,.117,u.z)
 ;(instances[t.gorge?'TablierGorge':'Tablier']??=[]).push(m);monuments.push({id:'Pont',x:u.x,z:u.z})
 if(t.gorge)closeup35('Le pont de grès',u.x,.205,u.z,3.8,ang+.91)
 for(let sign of [1,-1]){
 let d=sign>0?al:bl,track=Array.from({length:18},(_,i)=>point(sign*(d+(A-d)*i/17)))
 lanes.push(...track);road(track,.094,'d5b17d',.015)}
 }}
 if(t.port){
 let a=t.port,x=a.x+a.dx,z=a.z+a.dz,angle=Math.atan2(a.nx,a.nz)
 lane({x:x-.12*a.nx,z:z-.12*a.nz},84,true)
 t.quayPath=paths28.at(-1)
 mark('Port',x,.057,z,1,angle)
 obj('ProcheFilet',x+.31*a.nx+.115*a.nz,.079,z+.31*a.nz-.115*a.nx,1.15,angle+PI/2)
 obj('ProcheDegres',x-.08*a.nx,.112,z-.08*a.nz,1.21,angle)
 lots.push({x,z,rad:.32})
 let l=t.beacon,px=l.x+l.dx-.25*l.nx,pz=l.z+l.dz-.25*l.nz
 mark('Phare',px,H(px,pz)-.02,pz,.9,angle)
 lots.push({x:px,z:pz,rad:.33})
 }
 if(t.mill){
 for(let j=0;j<20;j++){
 let a=j*2.4+.68,x=X+.73*cos(a),z=Z+.73*sin(a)
 if(H(x,z)<.094||onPath(x,z))continue
 if(paths.length)lane({x,z},74,true);mark('Moulin',x,H(x,z)-.014,z,1,-.28)
 if(t.harvest)closeup35(t.harvest,x,H(x,z)+.3,z,3.8,.31)
 lots.push({x,z,rad:.27});break}}

 if(t.marketDock){
 let a=t.marketDock,x=a.x+a.dx,z=a.z+a.dz
 mark('Chantier',x,H(x,z)+.065,z,.96,Math.atan2(a.nx,a.nz));lots.push({x,z,rad:.48})
 }
 if(t.mill||f===5&&['foin','jardin','vigne','safran'].includes(t.crop36)&&adj.some(a=>a?.f===2)){
 for(let i=0;i<18;i++){
 let ang=i*2.39+(t.mill?1.26:hash(491)*6.28),x=X+cos(ang)*.909,z=Z+sin(ang)*.909
 if(H(x,z)<.094||onPath(x,z)||lots.some(a=>hypot(a.x-x,a.z-z)<1)||lanes.some(a=>hypot(a.x-x,a.z-z)<.46))continue
 t.farm=true;mark('Ferme',x,H(x,z)-.021,z,.87,ang+PI/2);lots.push({x,z,rad:.41})
 lane({x:x-.45*cos(ang),z:z-.45*sin(ang)},97,true)
 break
 }}
 if(t.ruin){
  mark('Ruines',X,H(X,Z)-.028,Z,1.44,.36);lots.push({x:X,z:Z,rad:.48})
 }
 if(f===0||f===1&&!tileList.some(a=>a.ruin)&&adj.some(a=>a?.f===2)){
 let id=f===0?'Tour':'Ruines'
 if(!monuments.some(a=>a.id===id))for(let i=0;i<28;i++){
 let ang=i*2.39+.74,x=X+cos(ang)*1.21,z=Z+sin(ang)*1.21,y=H(x,z)
 if(y<.09||y>.31||lanes.some(a=>hypot(a.x-x,a.z-z)<.44)||abs(H(x+.14,z)-H(x-.14,z))>.087||abs(H(x,z+.14)-H(x,z-.14))>.087)continue
 mark(id,x,y-.044,z,.86,ang);lots.push({x,z,rad:.33});break
 }}
 if(river&&!t.canyon&&adj.some(a=>a?.f===2)&&!monuments.some(a=>a.id==='Hydro')){
 let dir=wet.find(a=>a!==t)
 if(dir){
 let dx=(dir.x-X)/D,dz=(dir.z-Z)/D
 for(let side of [-1,1]){
 let nx=-dz*side,nz=dx*side
 for(let dist of [.89,-.88,1.08,-1.07,.59,-.57]){
 let u=X+dx*dist,v=Z+dz*dist
 if(water(u,v)>.05)continue
 let d=0;while(d<1.17&&water(u+nx*d,v+nz*d)<.144)d+=.036
 let x=u+nx*d,z=v+nz*d
 if(t.berths?.some(a=>slipway(a,x,z)<.4)||margin(x-X,z-Z)<.34||d>=1.17||H(x,z)<.079||lanes.some(a=>hypot(a.x-x,a.z-z)<.39)||lots.some(a=>hypot(a.x-x,a.z-z)<.6))continue
 let angle=Math.atan2(-nx,-nz)
 if(side===-1){
 mark('Hydro',x,H(x,z)-.036,z,1.23,angle)
 let m=new T.Mesh(lib.Roue,solid);m.position.set(x-nx*.221,.143,z-nz*.221)
 m.rotation.order='YXZ';m.rotation.y=angle;live.add(m);wheels.push(m)
 }else mark('Lavoir',x-nx*.077,.026,z-nz*.077,.84,angle)
 lots.push({x,z,rad:.38});break
 }
 }}
 }

 if(f===2){
 const town=t.vital?.level||0
 const fair=town>=5&&!t.church&&!t.market&&!t.discovery
 let angles=paths.map(a=>Math.atan2(a.z-Z,a.x-X))
 // La forme suit la rive ou le versant. Les sites de récit gardent leur parvis.
 const form=t.discovery?'cour':t.port||t.marketDock?'quai':mount.length?'terrasse':
  t.church?'cour':t.market?'bourg':hash(421)<.68?'rue':'cour'
 const quay=t.port||t.marketDock
 const uphill=mount.find(a=>a.f===0)
 const axis=quay?Math.atan2(quay.nz,quay.nx)+PI/2:
  uphill?Math.atan2(uphill.z-Z,uphill.x-X)+PI/2:angles[0]??hash(312)*PI
 const street=form!=='cour'
 if(street)for(const side of [-1,1]){
  const x=center.x+1.49*side*cos(axis),z=center.z+1.49*side*sin(axis)
  if(!angles.some(u=>cos(u-axis)*side>.955)){
   lane({x,z},side+160,false);angles.push(axis+(side<0?PI:0))
  }
 }
 const target=street?2:3+floor(hash(614)*2)
 while(angles.length<target){
 let best=-1,theta=0
 for(let i=0;i<18;i++){
 let b=hash(307+angles.length*31+i)*2*PI,score=min(2,...angles.map(a=>1-cos(a-b)))
 if(score>best){best=score;theta=b}}
 angles.push(theta)
 let l=1.02+.46*hash(701+angles.length)
 lane({x:X+l*cos(theta),z:Z+l*sin(theta)},angles.length,false)
 }
 const plaza=t.discovery?.645:t.church?.49:t.market?.517:.327+.094*hash(445)
 const stones=win?['dbd4cc','dbd4cc']:t.gorge?['d19769','dbab81']:t.wind?['b7b7a5','c0c0af']:t.opal?['d5a998','deb6a3']:['cfaf80','d6b886']
 stain310(center.x,center.z,plaza*1.85,plaza*1.49,0,true)
 const plazaStart=p.length
 function paving(i){
 const a=i*PI/9,d=plaza*(.97+.08*hash(710+i%18))
 const u=d*cos(a)*(street?1.13:1),v=d*sin(a)*(street?.69:t.wind?.76:t.opal?.97:.86)
 const x=center.x+(street?u*cos(axis)-v*sin(axis):u),z=center.z+(street?u*sin(axis)+v*cos(axis):v)
 return [x,H(x,z)+.018,z]}
 for(let i=0;i<18;i++)tri([center.x,H(center.x,center.z)+.018,center.z],paving(i+1),paving(i),stones[i%3?0:1])
 geoInfo.square310=[plazaStart,p.length]
 if(t.discovery){
  const model={cider:'Cidrerie',observatory:'Observatoire',castle:'Chateau'}[t.discovery]
  mark(model,center.x,H(center.x,center.z)+.019,center.z,1,-.35)
 }else if(t.church)mark('Eglise',center.x,H(center.x,center.z)-.024,center.z,.91,-.36);else {
 mark(t.market?'Fontaine':'Puits',center.x,H(center.x,center.z)+.007,center.z,t.market?.74:.93)
 if(t.market||fair)obj('Guirlande310',center.x,H(center.x,center.z),center.z-.078,1,0,fair&&t.vital.fresh&&t.vital.from<5)
 if(fair){
  const x=center.x+.24,z=center.z-.042,y=H(x,z)+.007
  obj(t.gorge?'EtalGorge':t.wind?'EtalVent':t.opal?'EtalOpale':'Etal',x,y,z,.71,-.41,t.vital.fresh&&t.vital.from<5)
  monuments.push({id:'Etal',x,y,z,k:.71,a:-.41})
 }
 if(t.market)for(let k of [-1,1]){
 let x=center.x+k*.277,z=center.z-.061
 if(k<0)mark('Etal',x,H(x,z)+.007,z,.94,-k*.42)
 else{
  obj(t.gorge?'EtalGorge':t.wind?'Halle310Vent':t.opal?'Halle310Opale':'Halle310',x,H(x,z)+.007,z,.94,-k*.42)
  monuments.push({id:'Etal',x,y:H(x,z)+.007,z,k:.94,a:-k*.42})
 }
 }}
 const firstHome310=homes.length,alleys310=[]
 const rebuilding=!q&&!r&&firstSpring!==null&&firstSpring<4
 // D’abord les façades autour du puits, puis la seconde rangée le long des chemins.
 const startAngle=angles[0]+.37
 // Les parcelles initiales sont conservées. Les suivantes complètent
 // les rues aux rangs 2, 3, 5 et 6, avec l'auberge en dernier.
 const expansion=t.vital?[2,3,3,5,6,6]:[]
 const ordinary=(t.vital?7:11)+floor(hash(829)*4)
 const count=ordinary+expansion.filter(n=>n<=town).length
 for(let i=0;i<380&&lots.length<count;i++){
 if(rebuilding&&homes.length-firstHome310>=3*(firstSpring-1))break
 let x=X+(hash(3000+i*5)-.5)*3.2,z=Z+(hash(3001+i*5)-.5)*3.2
 if(street&&i<56){
  const u=(i%7-3)*(form==='bourg'?.405:.438)+.056*(hash(897+i)-.5)
  const side=floor(i/7)%2?1:-1
  const v=side*(.357+.41*(floor(i/14)%2)+.079*hash(715+i))+(form==='terrasse'?.155*sin(u*3.1):0)
  x=center.x+u*cos(axis)-v*sin(axis)
  z=center.z+u*sin(axis)+v*cos(axis)
 }else if(i<32){
  const a=startAngle+i*2.39996323,radius=plaza+.30+.13*hash(3000+i*5)
  x=center.x+radius*cos(a)
  z=center.z+radius*sin(a)
 }
 let type=1+floor(hash(3002+i*5)*3),size=.75+.31*hash(3003+i*5),rad=[0,.19,.235,.17][type]*size
 if(form==='bourg')size*=.9
 if(street&&i<56)rad=max(.173,rad*.96)
 if(margin(x-X,z-Z)<rad+.104||hypot(x-center.x,z-center.z)<plaza+rad||hypot(x-X,z-Z-.98)<.29||lots.some(a=>hypot(a.x-x,a.z-z)<rad+a.rad+.049))continue
 let nearest,dist=.64
 if(!street&&i<32){
  // Laisser passer les rues entre les façades. Un chemin court rejoint la place.
  if(lanes.some(a=>hypot(a.x-x,a.z-z)<rad+.074))continue
  const k=.74*plaza/hypot(x-center.x,z-center.z)
  nearest={x:center.x+(x-center.x)*k,z:center.z+(z-center.z)*k}
  dist=hypot(nearest.x-x,nearest.z-z)
 }else for(let a of lanes){let d=hypot(a.x-x,a.z-z);if(d<dist){dist=d;nearest=a}}
 if(!nearest||dist<rad+.067||H(x,z)<.083||H(x,z)>(t.gorge?.53:form==='terrasse'?.35:.21))continue
 if(form==='terrasse'&&hypot(H(x+.14,z)-H(x-.14,z),H(x,z+.14)-H(x,z-.14))>.092)continue
 let angle=Math.atan2(nearest.x-x,nearest.z-z)
 let track=Array.from({length:9},(_,j)=>({x:x+(nearest.x-x)*j/8,z:z+(nearest.z-z)*j/8}))
 if(track.some(b=>lots.some(a=>hypot(b.x-a.x,b.z-a.z)<a.rad+.028)))continue
 const extension=expansion[lots.length-ordinary]||0
 alleys310.push(...track);lots.push({x,z,rad});road(track,.032,dust,.012)
 paths28.at(-1)[0].porch=true
 let style=hash(i+2609),house=mount.length&&style<.66?'Alpage':t.port&&style<.49?'Pecheur':style<.24?'Longere':style<.46?'Colombages':style<.64?'Brique':'Chalet-0'+type
 if(t.gorge)house='MaisonGorge'+floor(style*3)
 if(t.wind)house='MaisonVent'+floor(style*3)
 if(t.opal)house=localHome(campaign.id,style)
 if(lots.length===ordinary+5&&extension===6)house=t.gorge?'AubergeGorge':t.wind?'AubergeVent':t.opal?'AubergeOpale':'Auberge'
 if(t.market&&!homes.some(v=>v.house.startsWith('Auberge'))){house=t.gorge?'AubergeGorge':t.wind?'AubergeVent':t.opal?'AubergeOpale':'Auberge';monuments.push({id:'Auberge',x,z})}
 stain310(x,z,.44*size,.385*size,angle)
 homes.push({x,z,angle,house,y:H(x,z)-.024,size:size*(house==='Longere'?.84:1)})
 if(house==='Alpage'&&!monuments.some(a=>a.id==='Chalets'))monuments.push({id:'Chalets',x,z})
 obj(house,x,H(x,z)-.024,z,size*(house==='Longere'?.84:1),angle,extension>0&&t.vital?.fresh&&t.vital.from<extension)
 if(form==='terrasse'&&H(x,z)>H(nearest.x,nearest.z)+.037)
  obj('ProcheDegres',x+.152*sin(angle),H(x,z)+.009,z+.152*cos(angle),1,angle)
 if(!win&&!t.gorge&&!t.opal&&!t.wind)fleurir310(x,H(x,z)-.024,z,angle,homes.at(-1).size,widths310[house],house,hash(i+672))
 let bx=x-sin(angle)*(rad+.065),bz=z-cos(angle)*(rad+.065)
 if(hash(800+i)>.53&&margin(bx-X,bz-Z)>.24&&!lanes.some(a=>hypot(a.x-bx,a.z-bz)<.18)&&!lots.some(a=>hypot(a.x-bx,a.z-bz)<a.rad+.05)&&H(bx,bz)>.075){
 if(!win)obj('Jardin',bx,H(bx,bz)-.008,bz,town>=3?.99:.83,angle)
 if(!win&&town>=4)obj('Corolles390',bx+.094*cos(angle),H(bx,bz),bz-.094*sin(angle),.78,angle,t.vital.fresh&&t.vital.from<4)
 lots.push({x:bx,z:bz,rad:.146})
 }else if(hash(800+i)>.52&&!lanes.some(a=>hypot(a.x-bx,a.z-bz)<.18)&&!lots.some(a=>hypot(a.x-bx,a.z-bz)<a.rad+.03)&&margin(bx-X,bz-Z)>.24)obj('Cloture',bx,H(bx,bz)-.02,bz,.66,angle)
 }
 cours310(t,homes.slice(firstHome310),lots,lanes,alleys310,center,plaza,hash)
 for(let i=0;i<140;i++){
 let x=X+(hash(7300+i)-.5)*3,z=Z+(hash(8050+i)-.5)*3
 if(margin(x-X,z-Z)<.28||onPath(x,z)||H(x,z)<.076||hypot(x-center.x,z-center.z)<plaza+.1||hypot(x-X,z-Z-.98)<.25)continue
 if(i<30){obj(t.gorge?(i%3?'Bois35Cedre':'Bois35Abricot'):i%3!==0?(i%2?'Sakura':'Pommier'):i%2?'Oak':'Birch',x,H(x,z)-.025,z,.38+.39*hash(i+89),i);lots.push({x,z,rad:.105})}
 else if(!win)obj(i%2?'Fleurs':'Boutons-or',x,H(x,z)-.01,z,.65,i)
 }
 }
 if(t.localScenery)localScenery(t,{obj,view:closeup35,margin,onPath,lots,hash,season,water})
 if(t.honey||t.harvest||t.valley)paintSite(t,{obj,view:closeup35,margin,onPath,lots,hash,season})
 if(!t.wind)workRow33(t,rot,crop,onPath)
 const ix=merged?Math.round(t.furrow.column(X,Z)):0,iz=merged?Math.round(t.furrow.along(X,Z)/.103):0
 const grain=f===5?growth(t,cropGrowth):null
 if(f===5&&t.wind)rice(t,{quad,season,obj:(id,x,y,z,k,a)=>obj(id,x,y,z,k*grain.scale,a,grain.unfold),onPath,ca,sa,water(){
  for(let k=0;k<6;k++)geoInfo.waterUV.push(2*(p.length/3+k),0,3)
 }})
 else if(f===5)for(let i=ix-13;i<=ix+13;i++)for(let j=iz-21;j<=iz+21;j++){
 const {x,z}=t.furrow.point(i,j)
 if(margin(x-X,z-Z)<0||!crop(x,z)||onPath(x,z)||H(x,z)<.078)continue
 const type=t.crop36,wide=['safran','vigne','lavande','jardin','maraichage'].includes(type)
 if(type==='maraichage'&&i%6===0){
   // La rigole suit le sol. Les deux talus et le filet d'eau sont intégrés
   // à la géométrie du terrain, sans couche d'eau sur toute la parcelle.
   const cross=(v)=>{
    const u=.022*sin((j+v)*.46+i)
    const center=t.furrow.point(i,j+v)
    const width=.9+.14*sin((j+v)*.83+i)
    return [-.091,-.042,.042,.091].map((offset,n)=>{
     const w=offset*width
     const px=center.x+ca*(u+w),pz=center.z+sa*(u+w)
     return [px,H(px,pz)+(n===0||n===3?.007:.018),pz]
    })
   }
   const a=cross(-.5),b=cross(.5)
   const colors=['778848','458f89','99a54d']
   for(let n=0;n<3;n++){
    // UV.y vaut 2 sur le talus, 3 sur l'eau. Le dégel suit celui des rivières.
    for(let k=0;k<6;k++)geoInfo.waterUV.push(2*(p.length/3+k),0,n===1?3:2)
    quad(a[n],b[n],b[n+1],a[n+1],colors[n])
   }
   t.channels422=(t.channels422??0)+1
   const score=hypot(x-X,z-Z)+.25*abs(sin(i+j))
   if(score<(t.deck422?.score??Infinity)&&margin(x-X,z-Z)>.36&&H(x,z)>.096&&
     [-1,1].every(d=>crop(x+ca*d*.165,z+sa*d*.165)&&!onPath(x+ca*d*.165,z+sa*d*.165))){
     t.deck422={x,z,score}
   }
  }
 if(wide&&i%2===0||['soleil','jardin','maraichage','vigne','mais'].includes(type)&&j%2)continue
 if(type==='vigne'&&j%6===0)obj('Pieu37',x,H(x,z)-.021,z,1.05,-rot)
 if(type==='vigne'&&(season===1||season===2)){
   const d=hypot(x-X-.54*ca+.68*sa,z-Z-.54*sa-.68*ca)
   if(d<(t.vineDist37??Infinity)){
    t.vineDist37=d
    if(!views.some(v=>v.title==='Grappes de raisin')){
     closeup35('Grappes de raisin',x,H(x,z)+.202,z,1.52,PI/2-rot-.51)
     t.vineEye37=views.at(-1).target
    }
    t.vineEye37?.position.set(x,H(x,z)+.202,z)
   }
 }
 const cropId='Culture36'+(type==='maraichage'&&Math.abs(i)%6===3?'bette':type)
 const rotation=type==='soleil'?.28*(hash(i*51+j)-.5):type==='vigne'?-rot:rot*.14+.22*(hash(178*i+j)-.5)
 const scale=type==='vigne'?1.075+.165*hash(81*i+j):type==='jardin'?1.25:type==='maraichage'?1.27:type==='lavande'||type==='safran'?1.29:.81+.21*hash(81*i+j)
 const stand=.77+.24*sin(.84*floor(i/3)+X+season*.73)+.16*noise(x*.51,z*.51)
 const variation=type==='vigne'?1:(.9+.195*hash(781+i*143+j)+.19*noise(x*1.9,z*1.9))*min(1.06,stand+.14)
 obj(cropId,x,H(x,z)-.009,z,scale*variation*grain.scale,rotation+(type==='vigne'||type==='soleil'?0:.266*(hash(i*136+j)-.5)),grain.unfold)
 registerCrop34(t,i,j,cropId)
 if((season===1&&(type==='soleil'||type==='lavande')||season===2&&type==='safran')&&hash(i*171+j)>.94)nectar.push({x,y:H(x,z)+.205,z})
 }
 if(t.deck422){
  const {x,z}=t.deck422
  obj('Passerelle422',x,H(x,z)-.003,z,1,-rot)
 }
 let trees=[];t.trunks=trees;t.water=water
 if(t.legend){
  meadow39(t,hash,(x,z)=>hypot(x-X,z-Z)<.78)
  stain310(X,Z,.61,.48,-.33,false)
  if(campaign.id===1){t.chimney=new T.Vector3(X,.66,Z);chimneys.push(t.chimney)}
  for(let i=0;i<15;i++){
   const a=2*PI*i/15,x=X+1.17*cos(a),z=Z+1.17*sin(a),h=H(x,z)
   if(h>.06&&!win)obj(i%2?'Boutons-or':'Fleurs',x,h-.014,z,.86,i)
  }
  return
 }
 habitat37(t,map,hash,onPath,trees,win,cover,obj)
 if(river&&t.ravine&&!t.opal){
  const limit=t.vital?.level>=4?3:2
  for(let i=0;i<94&&trees.length<limit;i++){
   const a=i*2.4,r=.86+hash(i+913)*.71,x=X+r*cos(a),z=Z+r*sin(a),h=H(x,z)
   if(h<.27||h>1.06||water(x,z)<.51||onPath(x,z)||trees.some(([u,v])=>hypot(x-u,z-v)<.57))continue
   if(max(...[[-.11,0],[.11,0],[0,.11],[0,-.11]].map(([u,v])=>abs(h-H(x+u,z+v))))>.092)continue
   const base=footing(p,t.bed36,x,z)
   if(!base||base.slope>.74)continue
   obj(t.gorge?'Bois35Cedre':t.wind?'Bois35PinMaritime':'Sapin-01',x,base.y-.017,z,.38+.16*hash(143+i),a)
   trees.push([x,z])
  }
 }
 if(river)bankside(t,hash,noise,margin,onPath,(id,x,z,k,r,dy)=>{
  if(t.canyon&&(!id.startsWith('Roc')||water(x,z)<.06))return
  if(id.startsWith('Bois35')||id==='Saule'){
   if(t.canyon||t.bankTree||t.berths?.length||t.bridge||t.near37.some(n=>n.f===2&&hypot(n.x-x,n.z-z)<3.05))return
   t.bankTree=true;trees.push([x,z])
  }
  obj(id,x,H(x,z)+dy,z,k,r)
 },win)
 if(f===4&&!river&&!t.inlet){
  const village=adj.find(a=>a?.f===2&&!a.dormant)
  if(village&&!t.berths&&!village.port&&!village.lakePier){
   const dx=(village.x-X)/D,dz=(village.z-Z)/D
   for(let r=1.48;r>.7;r-=.055){
    const x=X+r*dx,z=Z+r*dz,y=H(x,z)
    if(y<.075||y>.16||H(x-.28*dx,z-.28*dz)>.01||water(x-.73*dx,z-.73*dz)>-.14)continue
    const heading=Math.atan2(-dx,-dz)
    obj('Ponton37',x,y-.012,z,.72,heading)
    obj('ProcheFilet',x-.086*dz-.51*dx,y+.016,z+.086*dx-.51*dz,.91,heading+PI/2)
    village.lakePier=true;lots.push({x,z,rad:.32});break
   }
  }
  for(let i=0;i<36;i++){
   const a=i*2.4,r=.78+.75*hash(i+2283),x=X+r*cos(a),z=Z+r*sin(a),h=H(x,z)
   if(h<.013||h>.131||water(x,z)>.16||onPath(x,z)||noise(x*1.12,z*1.12)<.02)continue
   if(win||i%3===0)obj('Roc-02',x,h-.02,z,.23+hash(i+114)*.25,a)
   else obj(i%2?'Roseaux':'Massette37',x,h-.017,z,.59+hash(i+154)*.41,a)
  }
 }
 meadow39(t,hash,(x,z)=>onPath(x,z)||f===2&&hypot(x-center.x,z-center.z)<(t.market||t.church?.505:.325))
 if(t.vital&&f>=7)cultivate(t,{hash,onPath,crop,season,obj,view:closeup35})
 if(t.refuge&&f>=7)dressRefuge(t,{hash,onPath,crop,season,obj,view:closeup35})
 if(f>=7)return
 // Une silhouette dominante sur le bord de la clairière, loin des
 // chemins et des ruines. Le pied du grand arbre reste libre.
 let crown
 const life=t.vital?.level||0
 const ancient=t.sanctuary||hash(843)<.64||!q&&!r
 if(f===1&&(ancient||life>=5)){
  for(let i=0;i<7;i++){
   const a=hash(2710)*PI*2+i*2.4,r=.78+.22*hash(2700+i)
   const x=X+r*cos(a),z=Z+r*sin(a),h=H(x,z)
   if(h<.093||h>.3||t.clear37?.length||onPath(x,z)||lots.some(p=>hypot(p.x-x,p.z-z)<p.rad+.49))continue
   if([1,-1].some(v=>onPath(x+v*.22,z)||onPath(x,z+v*.22)||abs(h-H(x+v*.18,z))>.048||abs(h-H(x,z+v*.18))>.048))continue
   const id=t.gorge?'Bois35Cedre':t.wind?'Bois35Erable':t.opal?'Bois35PinMaritimeOpale':'Bois35Ancetre'
   const scale=(t.gorge?1.58:t.wind?1.67:t.opal?1.52:1.04)+hash(2770)*.16+(t.sanctuary?.16:0)
   const {scale:after,unfold}=growth(t,crownGrowth)
   obj(id,x,h-.029,z,scale*after,t.opal?.22+.24*noise(x,z):a,unfold&&(!ancient&&t.vital.from<5||unfold))
   trees.push([x,z]);crown={x,z}
   if(t.sanctuary)closeup35(t.sanctuary,x,h+.59,z,4.2,.53)
   closeup35(t.gorge?'Cèdre des corniches':t.wind?'Érable des cimes':t.opal?'Grand pin du vent':'Chêne centenaire',x,h+.411,z,3.65,.42)
   break
  }
 }
 const groveSize=growth(t,groveGrowth),bloom=growth(t,flowerGrowth)
 const leaders=growth(t,crownGrowth)
 for(let i=0;i<(f===1?372:f===5?120:238);i++){
 let x=X+(hash(i*9)-.5)*D,z=Z+(hash(i*9+1)-.5)*4,edge=margin(x-X,z-Z);
 if(crown&&hypot(x-crown.x,z-crown.z)<.57||f===3&&clearing(t,x,z,noise))continue
 if([1,2,3,4,6].includes(f)&&hypot(x-X,z-Z)<(f===1?.59:.49)+.26*noise(x*3,z*3))continue;
 if(edge<0||onPath(x,z))continue
 if(t.clear37?.some(p=>{const u=x-p.x,v=z-p.z;return abs(u*p.dz-v*p.dx)<.76&&u*p.dx+v*p.dz<2.61}))continue
 if(edge<.32&&!adj.some(a=>a&&a.f===f&&margin(x-a.x,z-a.z)>-.33))continue;
 let y=H(x,z),v=hash(i*9+2),w=hash(i*9+3);
 if(y<.08){if(y>0&&!win&&i<120)obj('Roseaux',x,y-.025,z,1.25,w*6);continue}
 if(t.opal&&y>.31&&y<1.26&&i<64&&noise(x*2,z*2)>.067)obj('Bloc39Opale'+i%3,x,y-.131,z,.49+.67*v,w*6)
 if(!t.gorge&&!t.wind&&!t.opal&&y>.33&&y<1.38&&i<184&&(f!==6||noise(x*1.9,z*1.9)>.19))obj('Roc-0'+(1+i%3),x,y-.048,z,.32+.44*v,w*6)
 if(y>.68)continue;
 if(f===0&&t.dryPass&&y<.39&&i>8)continue
 if(f===0&&hypot(H(x+.054,z)-H(x-.054,z),H(x,z+.054)-H(x,z-.054))>.084)continue
 let dense=f===1||forest.some(a=>hypot(x-a.x,z-a.z)<2.21+.4*noise(x,z));
 if(y<.3&&i<54&&f!==5&&!win&&f!==2&&noise(x*1.64,z*1.64)>.035)
  obj(t.opal?'ArmerieOpale':i%2?'Fleurs':'Boutons-or',x,y-.016,z,(.42+.41*v)*bloom.scale,w*6,bloom.unfold)
 if(f===6&&!dense&&i>33||f===5||f===4||f===2&&edge>.53||!dense&&f===3&&noise(x*.83,z*.83)<.29)continue;
 // Le ponton peut être bâti après le village. Réserver son accès côté terre
 // dès que le lac est connu, indépendamment de l’ordre de dessin.
 if(f===2&&!t.port&&adj.some(a=>a?.f===4&&!a.inlet&&!a.berths&&
   (x-X)*(a.x-X)+(z-Z)*(a.z-Z)>0&&abs((x-X)*(a.z-Z)-(z-Z)*(a.x-X))<.69*D))continue
 const spacing=t.gorge?(f===1?.51:.41):f===1?(t.opal?.439:t.wind?.31:.348):t.opal?.35:dense?.265:.305
 if(f===1&&noise(x*.79+32,z*.79+19)<-.194&&hash(i+993)>.13)continue
 if(i>(dense?372:207)||noise(x*1.48,z*1.48)<(dense?-.225:.05)||trees.some(([u,b])=>hypot(u-x,b-z)<spacing))continue
 trees.push([x,z]);let id='Sapin-0'+(1+i%3);
 let patch=noise(x*.81,z*.81)+.38*noise(x*2,z*2)
 let leaf=dense&&y<.49&&w+patch>.59
 if(leaf)id=hash(i+1260)<.24?(v>.39?'Sakura':'Pommier'):(v>.45?'Oak':'Birch')
 if(f===1&&hash(i+2391)<.083)id='Peuplier'
 id=f===0&&y>.28?'Sapin-0'+(1+i%3):species35(t,x,z,id,hash(i+3266),w,near,edge)
 let scale=((dense?.65:.52)+v*.58+.16*patch)*(blossoms.includes(id)?.87:1)
 if(t.wind){
  if(f===1)id=v>.07?'Bois35Bambou':'Bois35Erable'
  else if(f===0)id='Bois35PinMaritime'
  else if(id.startsWith('Sapin-')||id==='Bois35Olivier')id='Bois35Bambou'
 }
 if(t.gorge)id=f===0||f===1&&v>.16?'Bois35Cedre':v<.35?'Bois35Abricot':v>.71?'Bois35Olivier':'Bois35Cypres'
 if(t.opal&&(f===0||f===1&&v>.19||id==='Bois35PinMaritime'||id.startsWith('Sapin-')))id='Bois35PinMaritimeOpale'
 if(f===1){
  const light=min(1,max(0,.56+.92*patch+.51*(edge-.46)))
  const age=hash(8610+i)
  scale*=age<.22?.54+.32*light:age>.89?1.12+.32*light:.84+.29*light
  if(edge<.4&&hash(i+881)<.41&&!adj.some(a=>a?.f===1&&margin(x-a.x,z-a.z)>-.45))scale*=.68
 }
 if(id==='Bois35PinMaritimeOpale')scale*=.87+.22*w
 let rot35=id==='Bois35PinMaritimeOpale'?.23+.64*noise(x,z)+.51*(v-.5):id.startsWith('Bois35PinMaritime')?.27+.44*noise(x,z):w*6
 const size=f===1&&v>.52?leaders:groveSize
 obj(id,x,y-.032,z,scale*size.scale,rot35,size.unfold)
 if(f!==0&&scale>.96&&id==='Bois35Meleze')closeup35('Mélèzes',x,y+.32,z,3.54,.48)
 if(f!==0&&scale>.85&&id.startsWith('Bois35PinMaritime'))closeup35(t.opal?'Pins du vent':'Pins du rivage',x,y+.24,z,3.45,Math.atan2(x-X,z-Z)+.42)
 if(scale>.86&&id==='Bois35Erable')closeup35('Érables',x,y+.29,z,3.45,.42)
 if(!t.gorge&&!t.wind&&!t.opal&&dense&&hash(i+739)<.11)obj('Oak',x+.08,y-.035,z-.063,.27+.13*v,w*4)
 }
 understory(t,hash,onPath,crop,trees)
 springGarden(t,hash,onPath,trees,(x,z)=>margin(x-X,z-Z),center,crop)
 if(t.vital)cultivate(t,{hash,onPath,crop,season,obj,view:closeup35})
 if(t.refuge)dressRefuge(t,{hash,onPath,crop,season,obj,view:closeup35})
 return onPath
}
import {evaluate} from './game/fauna.js'
import {KIND_LABEL} from './game/water.js'
const habitats={sheep:['Mouton','Dans les pâturages'],cow:['Vache','Deux prairies ou pâturages reliés en bordure de lande'],frog:['Grenouille','Marais au bord de l’eau'],horse:['Cheval','Deux collines reliées au bord d’une prairie'],rabbit:['Lapin','3 prairies reliées'],moose:['Élan','5 forêts reliées'],bear:['Ours','3 forêts reliées au pied d’une montagne'],owl:['Hibou','Forêt voisine d’un hameau'],chicken:['Poule','Hameau bordé par 2 champs'],duck:['Canard','3 eaux reliées non gelées'],penguin:['Manchot','4 eaux reliées gelées en hiver']}
let fauna=[],waterMap,clock=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,drop=null,live=new T.Group(),grainTime={value:0}
scene.add(live)
const prints=snowTracks(groundAt)
const contact=new T.CircleGeometry(1,20),shade=new T.MeshBasicMaterial({transparent:true,opacity:.23,color:0x372721,depthWrite:false,side:T.DoubleSide})
const stone=new T.IcosahedronGeometry(1,0),round=new T.DodecahedronGeometry(1,0),tones={}
function part(parent,x,y,z,w,h,d,color,shape=round){
 let mat=tones[color]??=new T.MeshStandardMaterial({color:'#'+color,flatShading:true})
 let m=new T.Mesh(shape,mat);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=false;parent.add(m);return m
}
// Les animaux des habitats continuent de compter pour le score pendant
// leur repos. Les moutons et les autres figurines sans fiche restent libres.
const calendars=new Map(fieldSpecies.map(sp=>[sp.id,sp]))
function onSchedule(id){
 const sp=calendars.get(id)
 return !sp||!campaign||!!foyer||inSeasonAndTime(sp,season,solar)
}
function showWildlife(){
 for(const a of fauna){
  const visible=onSchedule(a.s)
  a.body.visible=visible
  a.footprint.visible=visible&&a.shadow
 }
}
function spawn(a,t){
 let s=a.species,sheep=s==='sheep',cow=s==='cow',frog=s==='frog',horse=s==='horse',bird=['duck','chicken','owl','penguin'].includes(s),owl=s==='owl',hare=s==='rabbit',bear=s==='bear',elk=s==='moose',duck=s==='duck',hen=s==='chicken',peng=s==='penguin'
 let body=new T.Group(),head=new T.Group(),legs=[],fur=sheep?(t.vital?.level===6&&a.index===2?'90715c':'fff8dc'):cow?'f9eacc':frog?'83ac39':horse?'a3552a':hare?'ead2ac':bear?'61382a':elk?'955130':duck?'a58360':owl?'704426':hen?'fff1ce':'243340',dark='30201e',cream='fff1cc',gold='ff9e22'
 let k=sheep?(a.index===5?.041:a.index===3?.048:.069):cow?.104:frog?.036:horse?.102:elk?.118:bear?.111:hare?.055:owl?.065:.067
 const footprint=new T.Mesh(contact,shade);footprint.rotation.x=-PI/2;footprint.scale.set(1.15*k,.67*k,1);live.add(footprint)
 live.add(body);body.scale.setScalar(k);body.add(head)
 let y=sheep?.97:cow?1.05:frog?.46:horse?1.27:elk?1.12:duck?.32:bird?.74:.72
 part(body,0,y,0,bird&&!duck?.63:1,bird&&!duck?.84:.62,.61,fur)
 head.position.set(owl||peng?.08:hen?.53:.84,y+(horse?1.02:elk?.79:duck?.61:bird?.74:.36),0)
 part(head,0,0,0,.57,.55,.55,sheep?'574439':cow?'5c4030':duck?'145647':elk?'68402a':fur)
 if(sheep){
  for(let i=0;i<6;i++)part(body,.62*cos(2.4*i),y+.235,.322*sin(i*2.4),.52,.53,.446,i%2?'f5ecd0':'fff9e6')
  part(head,.36,-.17,0,.314,.28,.35,'4a3c36')
  for(let sign of [-1,1])part(head,-.08,.24,.46*sign,.14,.12,.258,'473331')
 }else if(cow){
  for(let i=0;i<5;i++)part(body,.54*cos(i*2.4),y+.133,.384*sin(2.4*i),.36,.428,.284,i%2?'392c25':'8a4c32')
  part(head,.39,-.18,0,.34,.251,.361,'f0a999')
  for(let sign of [-1,1])part(head,0,.53,.282*sign,.073,.237,.088,'f3cb90',stone).rotation.x=.64*sign
  part(body,-.976,y-.212,0,.09,.63,.084,'5b432f')
 }else if(frog){
  for(let sign of [-1,1]){
   part(body,-.39,.31,.52*sign,.52,.288,.34,'5d852e')
   part(head,.15,.354,.31*sign,.23,.245,.21,cream)
   part(head,.22,.46,.39*sign,.14,.14,.15,dark)
  }
 }else if(!bird){
 part(head,.4,-.14,0,elk?.56:.35,.31,.37,bear?'cf9d6c':hare?cream:'78482c')
 part(head,elk?.88:.71,-.11,0,.115,.115,.17,dark)
 part(body,-.91,y+.19,0,.25,.23,.26,hare?cream:fur)
 if(horse){
  part(body,.65,y+.53,0,.39,.87,.40,fur).rotation.z=-.34
  part(body,.41,y+.79,0,.20,.75,.30,dark).rotation.z=-.34
  part(body,-1.06,y-.16,0,.21,.77,.23,dark).rotation.z=-.27
  part(head,.45,-.26,0,.49,.33,.36,'754331').rotation.z=-.34
  part(head,.56,.14,0,.094,.28,.14,cream)
 }
 if(elk)part(body,.63,y+.43,0,.45,.67,.46,'68402a')
 }else{
 part(head,.57,-.09,0,duck?.39:.22,.12,.19,gold,stone)
 if(peng||owl)part(body,.32,y,0,.38,.67,.47,cream)
 if(hen){part(head,0,.53,0,.31,.22,.11,'d83725');part(body,-.63,y+.21,0,.31,.56,.4,'754132').rotation.z=.5}
 }
 for(let sign of [-1,1]){
 if(owl)part(head,.36,.07,.29*sign,.2,.29,.26,cream)
 part(head,owl?.545:.34,.09,sign*(owl?.26:.406),.096,.105,.094,'171316')
 if((!bird||owl)&&!sheep&&!frog){
 part(head,-.16,hare?.85:.43,.32*sign,.17,hare?.68:.24,.17,fur,stone).rotation.x=.22*sign
 if(hare)part(head,-.044,.86,.33*sign,.065,.51,.09,'d88a78').rotation.x=.22*sign
 if(elk){part(head,-.2,.72,.69*sign,.25,.24,.64,'e5bd80').rotation.x=-sign*.51
 for(let j=0;j<3;j++)part(head,-.2,.95+j*.12,(.57+j*.24)*sign,.07,.29,.09,'efd299',stone)}
 }else if(bird)part(body,-.12,y,.52*sign,.55,.36,.16,duck?'715445':fur)
 if(!duck)for(let x of bird?[.05]:[-.56,.56]){
 let l=part(body,x,y*.51,sign*.31,.149,y*.55,.148,bird?gold:elk||cow||sheep?dark:fur);legs.push(l)}
 }
 let x=t.x+(bear?-.46:elk?.43:0),z=t.z+(owl?-.72:hen?.98:0)
 if(sheep){x=a.x;z=a.z}
 if(owl)part(live,x,.36,z,.072,.32,.07,'67442e')
 let px=x,pz=z,tx=x,tz=z,dir=-1.38,wait=rnd(floor(x*101),floor(z*93))*2,seedWalk=3+(a.index||0)*13,walk=0,rest=0
 let rand=()=>rnd(seedWalk++,floor(t.x*93+t.z*33+k*3200))
 function valid(u,w){
 let ground=groundAt(u,w)
 if(!ground)return false
 if(frog)return ground.f===7&&ground.H(u,w)>.008&&ground.H(u,w)<.132
 if(sheep||cow){
   if(sheep?ground.f!==11:![3,11].includes(ground.f))return false
   if(ground.f===11&&margin(u-ground.x,w-ground.z)<.62){
    let next=ground.near37.find(a=>a.f===11&&margin(u-a.x,w-a.z)>-.68)
    if(!next)return false
   }
   if(ground.buds?.some(b=>b.r>.12&&hypot(b.x-u,b.z-w)<b.r+.062))return false
   if(ground.shed37&&hypot(u-ground.x+.57,w-ground.z+.59)<.54)return false
   if(ground.shed37&&hypot(u-ground.x-.256,w-ground.z+.78)<.29)return false
   return ground.H(u,w)>.069&&ground.H(u,w)<.49
 }
 if(duck||peng)return ground.f===4&&ground.water(u,w)<-.115
 if(ground!==t&&!(horse||hare?[3,6]:hen?[2,3]:[1,3]).includes(ground.f))return false
 let h=ground.H(u,w)
 return h>.068&&h<(horse||hare?.79:.29)&&!homes.some(h=>hypot(h.x-u,h.z-w)<.23)&&!ground.trunks.some(([i,j])=>hypot(i-u,j-w)<k*1.25)
 }
 if(!owl&&!valid(x,z))for(let j=0;j<60;j++){let u=t.x+(rand()-.5)*1.5,w=t.z+(rand()-.5)*1.5;if(valid(u,w)){tx=px=u;tz=pz=w;break}}
 const old=previousFauna.find(v=>v.s===s&&v.q===t.q&&v.r===t.r&&v.index===a.index)
 if(old&&(owl||valid(old.px,old.pz))){
  px=tx=old.px;pz=tz=old.pz;dir=old.dir;wait=old.wait;walk=old.walk;seedWalk=old.seedWalk;rest=old.rest
  if(!owl&&[.25,.5,.75,1].every(f=>valid(px+f*(old.tx-px),pz+f*(old.tz-pz)))){tx=old.tx;tz=old.tz}
 }
 let hiding=false,cover=null
 const caution=patience(rnd((a.index||0)+t.q,t.r+88),old?.dryUntil)
 fauna.push({s,x,z,body,footprint,shadow:true,k,q:t.q,r:t.r,snapshot:()=>({dryUntil:caution.until,s,index:a.index,q:t.q,r:t.r,px,pz,tx,tz,dir,wait,walk,seedWalk,rest}),update(v,dt=0){
 if(this.dive38)return
 const storm=weatherNow.storm
 const rainHere=rainAtSite(px,pz)
 const flee=!owl&&!duck&&!peng&&!frog&&caution.check(v,rainHere,weatherNow.snow,storm)
 if(flee!==hiding){
  hiding=flee
  cover=null
  if(flee){
   // La bergerie reste prioritaire. Sinon, suivre les abris locaux.
   if((sheep||cow)&&t.shed37)cover=wildlifeGoal38(t,s,a.index,v,px,pz,true)
   else cover=findCover(t,homes,px,pz,a.index||0,valid)
   if(cover){tx=px;tz=pz;wait=0}
  }
 }
 const objective=cover||wildlifeGoal38(t,s,a.index,v,px,pz)
 const gap=objective?hypot(objective.x-px,objective.z-pz):Infinity
 let d=hypot(tx-px,tz-pz)
 if(objective&&gap<.16){wait=.31;tx=px;tz=pz;d=0}
 if(objective&&gap>.49)wait=min(.12,wait)
 if(wait>0)wait-=dt
 else if(d<.003){
 rest=rand()
 let a=rand()*6.28
 if(owl){dir=-1.6+sin(a)*1.4;wait=1.6+rand()*4}
 else{
 wait=objective?.11+.35*rand():.55+rand()**2*5.2
 for(let j=0;j<22;j++){
 const directed=objective&&j<15
 let theta=directed?Math.atan2(objective.z-pz,objective.x-px)+(j%2?1:-1)*.142*j:a+j*2.39
 let l=directed?min(gap,.55)/(1+.19*j):.22+rand()*(j<5?(horse?3.55:duck?2.45:1.98):.83),dx=cos(theta)*l,dz=sin(theta)*l,ok=true
 for(let q=1,n=Math.ceil(l/.071);q<=n;q++)if(!valid(px+dx*q/n,pz+dz*q/n)){ok=false;break}
 if(ok){tx=px+dx;tz=pz+dz;break}
 }}}
 let moving=!owl&&wait<=0&&d>.003
 if(moving){
 let dx=tx-px,dz=tz-pz
 dir=Math.atan2(-dz,dx)
 let l=min(d,dt*(1+(cover?max(storm,rainHere*.61)*.97:0))*(sheep?.254:horse?.39:hare?.53:peng?.105:duck?.22:.155)*(.65+.7*rest))
 px+=dx*l/d;pz+=dz*l/d;walk+=l
 }
 let hop=frog&&moving?.042*abs(sin(walk*21)):hare&&moving?.072*abs(sin(walk*11)):0
 const frolic=sheep&&!paused&&!reducedHouse.matches&&drop?.flock?.has(key(t.q,t.r))&&night.value<.65
 if(frolic){
  const age=clock-drop.start-1.08-.17*(a.index%4)
  if(age>0&&age<.52)hop+=.14*Math.sin(Math.PI*age/.52)*Math.min(1,responseLevel())
 }
 const rest38=sheep&&!moving?smooth01(night.value*1.35):0
 if(objective?.drink&&gap<.17)dir=PI/2
 this.x=px;this.z=pz
 body.position.set(px,owl?.668:duck?-.007+.009*sin(3*v):peng?-.006:(groundAt(px,pz)||t).H(px,pz)-.005+hop-rest38*.036,pz)
 body.rotation.y+=Math.atan2(sin(dir-body.rotation.y),cos(dir-body.rotation.y))*(dt?min(1,dt*6):1)
 if(dt&&moving&&!duck&&!peng&&!frog&&onSchedule(s))prints.follow(body,s,px,body.position.y-hop+.005,pz)
 footprint.position.set(px,owl?t.H(px,pz)+.012:duck?.001:body.position.y-hop+.012,pz)
 footprint.rotation.z=body.rotation.y
 head.rotation.z=(!moving&&(sheep||cow||rest>.44)&&!owl?(cow||sheep?-1.07:-.65)*max(0,sin(v*2.8+seedWalk)):0)+.064*sin(v*2.1+x)
 head.rotation.y=(moving?.12:.52)*sin(v*1.48+z+rest*5)
 if(passing&&!hiding&&!moving&&!reducedHouse.matches&&tier34!=='lean'&&cv.width/span>55&&(sheep||cow||elk||owl||hare||duck)){
  const u=glance(passing,rnd(floor(x*141),floor(z*239)))
  head.rotation.z+=(.43-head.rotation.z)*u
  head.rotation.y+=.32*u*sin(passing.age*1.6)
 }
 if(!reducedHouse.matches&&tier34!=='lean'&&!moving){
  if(hiding)head.rotation.z-=.23*rainHere
  else if(duck||frog)head.rotation.z+=.32*rainHere*sin(3.13*v+z)
  else if(v-caution.until<.87)head.rotation.y+=.36*sin(28*v)*sin(PI*(v-caution.until)/.87)
 }
 if(frolic)head.rotation.z+=min(.64,hop*4.4)
 if(objective?.drink&&gap<.17)head.rotation.z=-1.24+.12*sin(5*v)
 legs.forEach((l,i)=>l.rotation.z=moving?.39*sin(walk*27+(i===0||i===3?0:PI)):rest38*1.32)
 }})
}
function populate(){
 petals31.length=0
 previousFauna=fauna.map(v=>v.snapshot());previousSteps=tracks.map(f=>f());tracks=[]
 paths28=[];chimneys=[];walkers=[];live.clear();fauna=[];let b=new Board(board.free?tileList.map(t=>key(t.q,t.r)):board.mask)
 for(let t of tileList){b.place(t.q,t.r,board.get(t.q,t.r)||spec(t.f)).dry=!!board.get(t.q,t.r)?.dry;if(t.f===4&&season===3)b.get(t.q,t.r).frozen=true}
 prints.bind(live,board,season===3)
 waterMap=watershed(b)
 const coastal=waterMap.coastal
 for(const t of tileList){
  const id=key(t.q,t.r)
  t.dry=!!board.get(t.q,t.r)?.dry
  if(t.f===4)t.waterKind=waterMap.get(id)?.kind
  if(!coastal.has(id))continue
  t.inlet=coastal.get(id)
  waterMap.get(id).inlet43=t.inlet.name
  b.get(t.q,t.r).frozen=false
 }
 for(let a of evaluate(b,SEASONS[season]).values()){
 let t=tileList.find(t=>t.q===a.q&&t.r===a.r)
 if(a.species==='duck'&&t?.waterKind==='river'){
  const group=waterMap.get(key(t.q,t.r))
  const pools=tileList.filter(v=>!v.inlet&&waterMap.get(key(v.q,v.r))?.fedBy===group.id)
  if(pools.length)t=pools.sort((u,v)=>hypot(u.x-t.x,u.z-t.z)-hypot(v.x-t.x,v.z-t.z))[0]
 }
 if(!t.legend&&!t.dormant)(t.animals??=[]).push(a)
 }
}
$('animals').onclick=()=>{
 let box=$('list');box.replaceChildren()
 for(const v of visitors45){
  if(!v.target.visible)continue
  const row=document.createElement('div'),b=document.createElement('button')
  row.innerHTML='<b>'+v.title+'</b><br>'+v.hint
  b.textContent='Suivre'
  b.setAttribute('aria-label','Suivre · '+v.title)
  b.onclick=()=>{
   $('book').close()
   follow=v;yaw=v.yaw;span=v.size*max(1,cv.clientWidth/cv.clientHeight/1.6)
   shown=grid.visible=false;ui();paint()
  }
  row.prepend(b);box.append(row)
 }
 for(let [s,[name,hint]] of Object.entries(habitats)){
 if(!onSchedule(s))continue
 let row=document.createElement('div'),arr=fauna.filter(a=>a.s===s&&a.body.visible)
 row.innerHTML='<b>'+name+'</b><br>'+hint
 arr.forEach((a,i)=>{let b=document.createElement('button');b.textContent='Voir'+(arr.length>1?' '+(i+1):'');b.onclick=()=>{follow=null;cx=a.x;cz=a.z;span=max(3.1,3.8*cv.clientWidth/cv.clientHeight);$('book').close();paint()};row.prepend(b)})
 box.append(row)
 }
 $('book').showModal()
}
let photoTools,photoStill=false,photoFocus=false,focusPass
let stamp=0,cameraDirty34=false,graphicsLost=false,reading=false
const pages45=['photoAlbum','impressions','saves','installInfo','confirmReset','emptyCollection','wonderBook','naturalist','notebook','tale','guide','residents','islandMenu','account','logbook','devPanel','cyclePanel','journal33','lockPanel','treasure']
function resetTiming45(){
 stamp=performance.now()
 budget34.reset()
 perfMeter?.interrupt()
}
document.addEventListener('visibilitychange',resetTiming45)
const reading45=new MutationObserver(()=>{
 const next=pages45.some(id=>$(id)?.open&&!$(id).classList.contains('visiting'))
 if(next!==reading){reading=next;resetTiming45()}
})
for(const id of pages45)if($(id))reading45.observe($(id),{attributes:true,attributeFilter:['open','class']})
function animate(now){
 requestAnimationFrame(animate)
 if(graphicsLost||reading){stamp=now;return}
 if(onMap){
  if(!document.hidden){chapterUI.atlas.tick(now);mix31()}
  stamp=now;return
 }

 if(paused||photoStill||document.hidden){stamp=now;if((cameraDirty34||nature?.moving)&&!document.hidden)paint();return}
 adapt34(now)
 if(now-stamp<profile34.interval){if(cameraDirty34)paint();return}
 let dt=min(.085,(now-stamp)*.001);clock+=dt;
 if(tour44){
  moveTour((now-stamp)*.001)
  if(!tour44)return
  light(dt)
 }else if(autoSun||dawn415||fieldTime||front){
  const before=solar
  if(!onMap)timeOfDay415(min(.25,(now-stamp)*.001))
  if(wanderer&&solar!==before)wanderer.advance(solar,clock)
  if(!onMap||front)light(dt)
 }
 climate(dt)
 if(night.value>.7||weatherNow.rain>.7)farmRest+=dt
 moveLife(dt);stamp=now;grainTime.value=clock
 for(let m of wheels)m.rotation.z=-clock*.63;for(let m of rotors)m.rotation.z=clock*.83;for(let a of fauna)a.update(clock,dt)
 if(frost?.frame)framePose(frost,clock-frost.start-frost.duration)
 if(drop)tickPose()
 if(landing)moveLanding()
 if(balcony?.active&&!fingers.size&&!document.querySelector('dialog[open]')){
  placeCamera(balcony.advance(dt))
 }
 moveBanks36();if(seasonFade)moveSeason();nextSeason36()
 paint()
}
function pause(){budget34.reset();perfMeter?.interrupt(paused); if(paused)quietSky();if(paused&&frost){finishFrost();paint()}if(paused&&wave.active){wave.stop();paint()}if(paused)relicBirths.clear();if(paused&&banks36.length){moveBanks36(true);paint()}mixAt=-1;mix31();if(paused&&front){light();mixAt=-1;mix31();paint()}if(paused&&seasonFade){finishSeason();paint()} $('pause').classList.toggle('stopped',paused);$('pause').textContent=paused?'Animer':'Pause';if(paused&&drop){finishPose();paint();if(showEnd)finishChapter()}
 if(paused&&hasShoals())paint()
 $('again').hidden=paused||!lastTurn||!!ghost||!!campaign?.game?.ended
}
// La réduction des animations au démarrage ne coupe pas le son du lieu.
let stillStart=paused
$('pause').onclick=()=>{stillStart=false;paused=!paused;pause()}
Object.assign(sea.material.uniforms,{time:grainTime,detail39,vista39,contactMap:{value:shadowField}})
// Même palette linéaire pour la rivière et sa chute.
const freshWater42=`
 vec3 freshWater(float depth,float silt){
   vec3 shallow=mix(vec3(.146,.427,.349),vec3(.212,.314,.129),silt);
   vec3 abyss=mix(vec3(.012,.188,.207),vec3(.031,.135,.098),silt);
   return mix(shallow,abyss,depth);
 }`
const sapUniforms={sapWave:{value:new T.Vector4(0,0,-10,1)},sapMap:{value:null}}
const houseLight={value:new T.Vector4()}
const travelTint={value:new T.Vector3()}
const sprout={value:new T.Vector4(0,0,1,1)}
for(const j of [0,1])lib['Corolles39Ouvertes'+j]=lib['Corolles39'+j]
registerRefuges(model,T)
registerLand(model,T)
const resonance=seedResonance(T)
const lee=shelter(T),celebrateHomes=festivities(T,scene)
solid.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,lee.uniforms,celebrateHomes.uniforms)
 Object.assign(shader.uniforms,sapUniforms)
 shader.uniforms.terrainRegion=seaRegion
 shader.uniforms.sprout=sprout
 shader.uniforms.mapUV=mapUV
 shader.uniforms.repair496=emergence.repair496
 shader.uniforms.houseLight=houseLight
 shader.uniforms.travelTint=travelTint
 Object.assign(shader.uniforms,{band58,strike433:lightning433.field,nightMix:night,lampMix:lamps,sunPower:direct,cloudMix:cloud,mistMix:haze,lightField:{value:lanternMap}})
 shader.uniforms.ice415=thaw;shader.uniforms.deposits=deposits;shader.uniforms.arrival=construction;shader.uniforms.streamPulse=streamPulse;shader.uniforms.seconds=grainTime;shader.uniforms.dusk=blush;shader.uniforms.warmTint=tint
 shader.uniforms.town310={value:town310};shader.uniforms.vista39=vista39;shader.uniforms.detail39=detail39;shader.uniforms.contactMap={value:shadowField};shader.uniforms.occlusion=contactPower;shader.uniforms.matter=texturePower
 shader.vertexShader='varying vec3 cliffNormal;varying vec2 id39;varying float groundFace;varying vec3 world29;varying float houseSeed;uniform float seconds;varying vec3 site;\n'+shader.vertexShader.replace('#include <project_vertex>', 'cliffNormal=normal;site=transformed;id39=uv;\n#ifdef USE_INSTANCING\ngroundFace=0.;world29=(instanceMatrix*vec4(transformed,1.)).xyz;houseSeed=(distance(color.rgb,vec3(.930,.445,.084))<.009||distance(color.rgb,vec3(.888,.451,.125))<.009||distance(color.rgb,vec3(.847,.402,.098))<.009)?fract(sin(dot(instanceMatrix[3].xz,vec2(23.,17.)))*1983.):-1.;\n#else\ngroundFace=1.;world29=transformed;houseSeed=-1.;\n#endif\n#include <project_vertex>')
 shader.fragmentShader='uniform float rainSun;varying vec3 cliffNormal;uniform vec3 festivalSite,festivalGlow;uniform float terrainRegion;uniform vec4 lakeRipple;\n'+shelterCode+cloudCode+freshWater42+sapGLSL+'uniform sampler2D sapMap;uniform vec3 repair496;uniform vec4 houseLight;uniform vec3 travelTint;uniform float ice415;uniform vec4 deposits;varying vec2 id39;varying float groundFace;uniform sampler2D lightField;varying vec3 world29;varying float houseSeed;uniform vec3 streamPulse,arrival;uniform float dusk;uniform vec3 warmTint;uniform sampler2D contactMap;uniform sampler2D town310;uniform float matter;uniform float occlusion;uniform float seconds;varying vec3 site;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 if(groundFace>.5&&id39.x<-.5){
   vec2 q=site.xz;
   float silt=id39.x< -2.5?0.:clamp(-1.-id39.x,0.,1.);
   float deep=id39.y<-.5?-1.-id39.y:id39.y;
   float draft=shelterAt(q,seconds)*ice415*shelterFlow.y;
   float moving=1.-.6*silt+.27*draft;
   vec4 drift=texture2D(detail39,q*.19+seconds*vec2(.014,.004));
   vec4 surf=texture2D(detail39,q*vec2(.34,.75)+.09*drift.rg+seconds*vec2(-.011,.008));
   float patch415=(drift.r-.5)*.49+(surf.g-.5)*.16;
   float depth=smoothstep(.03,1.09,deep+.08*sin(q.x*1.7+q.y*2.6)+patch415);
   vec3 pool=freshWater(depth,silt);
   vec2 dir=normalize(cameraPosition.xz-q+.0001);
   vec2 uv=(q+.074*(surf.rg-.5)+.11*(drift.rg-.5)-dir*.29)*mapUV.x+mapUV.yz;
   vec3 nearBank=texture2D(contactMap,uv).rgb;
   float occlusion415=nearBank.r;
   float wave=sin(q.y*32.+q.x*6.+4.*surf.r+seconds*1.69+
    1.65*draft*sin(q.x*4.+q.y*2.-seconds*2.9));
   float glint=smoothstep(.671-.059*draft,.96,surf.b+.147*wave)*smoothstep(.34,.71,drift.g);
   pool*=mix(.5,1.,occlusion415)*(.96+.77*patch415+.047*moving*wave);
   if(vista39<.82){
    float slope=clamp(length(cameraPosition.xz-q)/max(1.,cameraPosition.y),.24,2.1);
    vec2 wobble=(.06+.16*deposits.z)*(surf.rg-.5)+.055*wave*dir;
    vec3 mirrored=.28*nearBank+.44*texture2D(contactMap,uv+mapUV.x*(wobble-dir*.48*slope)).rgb
     +.28*texture2D(contactMap,uv+mapUV.x*(wobble-dir*1.03*slope)).rgb;
    vec2 bankShade=max(vec2(0.),mirrored.gb-mirrored.rr);
    vec3 foliage=mix(vec3(.015,.104,.065),vec3(.236,.114,.072),bankShade.y/(.01+bankShade.x+bankShade.y));
    float shelter=(1.-mirrored.r)*(.89-.38*deposits.z)*(1.-smoothstep(.41,.82,vista39));
    pool=mix(pool,foliage,shelter*(.55+.45*drift.g));
   }
   float basin=clamp((id39.x+1.)*2.38,0.,1.);
   if(basin>.001){
    float facing=texture2D(contactMap,uv-dir*.58*mapUV.x+.002*(surf.rg-.5)).r;
    vec3 reflection=mix(vec3(.021,.101,.117),vec3(.043,.58,.54),smoothstep(.15,.83,deep));
    pool=mix(pool,reflection*(.68+.26*facing+.15*drift.g),.84*basin);
   }
   pool+=vec3(.014,.096,.081)*smoothstep(.39,.75,drift.r+.2*surf.g-.11)*(1.-silt);
   pool+=vec3(.031,.185,.14)*(1.-silt)*(1.-depth)*(1.-smoothstep(.0,.074,abs(.55*surf.g+.45*drift.g-.5)));
   pool+=vec3(.33,.51,.51)*glint*moving*(1.-cloudMix)*(.75-.71*dusk);
   pool=mix(pool,warmTint,dusk*(.09+.21*glint+.07*surf.r));
   if(deposits.z>.01&&vista39<.8){
    vec2 cell=floor(q*3.3);
    vec2 center=fract(q*3.3)-.5;
    float phase=fract(seconds*1.47+fract(sin(dot(cell,vec2(4.71,7.36)))*137.));
    float circle=1.-smoothstep(.012,.065,abs(length(center)-.44*phase));
    pool+=vec3(.081,.123,.14)*circle*(1.-phase)*deposits.z*frontRain(q,seconds);
   }
   if(seedBreeze.w==3.&&draft>0.){
    float ripples=sin(q.x*8.+q.y*5.+surf.g*3.-shelterFlow.z*4.);
    pool+=draft*vec3(.11,.18,.17)*smoothstep(.59,.99,ripples);
   }
   if(lakeRipple.w>0.&&draft>0.&&shelterFlow.x>0.){
    float age=clamp((shelterFlow.z-.69)/1.94,0.,1.);
    float d=distance(q,lakeRipple.xy)+.072*(surf.g-.5);
    float crest=d-lakeRipple.z*age*(1.32-.32*age);
    float swell=exp(-6.*crest*crest)*cos(crest*11.);
    pool+=draft*vec3(.21,.32,.32)*(swell+.38*exp(-19.*pow(abs(crest+.62),2.)))*(.7+.4*drift.r);
   }
   float surge=streamPulse.z*exp(-dot(q-streamPulse.xy,q-streamPulse.xy)*.91);
   pool+=vec3(.19,.42,.49)*surge;
   if(ice415<.999){
    // Givre fixé au monde, indépendant des textures de courant qui défilent.
    vec4 frost=texture2D(detail39,q*.28);
    vec4 grit=texture2D(detail39,q*.83+.03*frost.rg);
    // Le dégel gagne la glace depuis les eaux profondes. Les anses à
    // l'ombre restent prises en dernier, à la même adresse malgré la caméra.
    float shadeIce=1.-texture2D(contactMap,q*mapUV.x+mapUV.yz).r;
    float edgeIce=deep+.35*(frost.r-.5)+.09*(grit.b-.5)-.28*shadeIce;
    float shelf=1.-smoothstep(.15,.83,edgeIce);
    float meltIce=ice415*(1.-ice415);
    float localThaw=clamp(ice415+meltIce*(1.72*edgeIce-.8),0.,1.);
    float veil=.49*frost.r+.24*frost.g+.19*grit.r+.08*grit.b;
    vec3 glass=mix(pool,vec3(.39,.64,.74),clamp(.24+.78*veil+.22*shelf,.28,.91));
    glass*=.65+.54*veil+.16*(grit.g-.5);
    // Fissures fines et discontinues. Leur contraste baisse avec le zoom.
    vec2 stress=q*vec2(1.7,1.3)+.19*frost.rg+.028*grit.rg;
    float fault=abs(fract(stress.x+.69*stress.y+.32*abs(fract(stress.y*1.6)-.5))-.5);
    float branch=abs(fract(stress.y-.41*stress.x+.069*grit.g)-.5);
    fault=min(fault,branch+.13*smoothstep(.03,.24,fault));
    float crack=(1.-smoothstep(.004,.035,fault))*smoothstep(.21,.56,frost.g)*(1.-.71*vista39);
    float snow=smoothstep(.555,.74,veil+.101*shelf+.068*(grit.a-.5));
    glass=mix(glass,vec3(.78,.89,.92),min(1.,.79*crack+.74*snow));
    float openWater=id39.y<-.5?smoothstep(.74,.99,deep)*smoothstep(.42,.69,1.-veil+.11*grit.g):0.;
    pool=mix(glass,pool,localThaw+(1.-localThaw)*.74*openWater);
   }
   diffuseColor.rgb=pool;
 }else if(groundFace>.5){
 float ao=texture2D(contactMap,site.xz*mapUV.x+mapUV.yz).r;
 vec2 dist31=abs(site.xz-arrival.xy);
 float cover31=1.-smoothstep(1.69,1.81,max(dist31.x,dist31.y*.866+dist31.x*.5));
 float ready31=smoothstep(.35,1.03,arrival.z-.15*length(dist31));
 ao=mix(ao,1.,cover31*(1.-ready31));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.18,.22,.29),occlusion*(1.-ao)*(1.+.12*ao*(1.-vista39)));
 vec2 q=site.xz;
 vec4 grain=texture2D(detail39,q*.233);
 vec4 mottled=texture2D(detail39,q*.67+.086*grain.rg);
 float patch39=(grain.r-.5)*1.25+(mottled.r-.5)*.8+(grain.g-.5)*.48;
 float country=.5+.5*sin(dot(q,vec2(.55,.38))+3.8*mottled.g+1.3*grain.g);
 patch39+=.26*(country-.5);
 float flecks=(grain.b-.5)*.18+(mottled.b-.5)*.13+(grain.a-.5)*.12;
 vec3 rockN=normalize(cross(dFdx(site),dFdy(site)));
 float slope39=1.-abs(mix(rockN,normalize(cliffNormal),smoothstep(.10,.31,site.y)).y);
 float green39=smoothstep(-.105,.075,vColor.g-vColor.r)*smoothstep(0.,.08,vColor.r-vColor.b);
 vec3 palette=mix(vec3(.58,.8,.91),vec3(1.17,1.08,.67),smoothstep(-.4,.42,patch39));
 vec3 base39=diffuseColor.rgb;
 if(green39>0.){
   base39*=mix(vec3(1.,.98,.93),palette,green39)*(1.+flecks+patch39*.12);
   base39+=green39*vec3(.118,.108,.023)*smoothstep(.59,.87,mottled.g+.16*grain.g)*max(0.,patch39+.38);
 }else if(site.y>.36||slope39>.38){
   vec4 stone=texture2D(detail39,vec2(q.x*.62+q.y*.38,site.y*.91+.154*q.x+.091*q.y));
   float seam=abs(fract(site.y*7.9+q.x*.47+q.y*.38+stone.r*.82+stone.g*.27)-.5);
   float crack=1.-smoothstep(.0,.075,abs(stone.r+.12*stone.g-.59));
   float rock39=smoothstep(.11,.51,slope39)*(1.-smoothstep(.62,.85,vColor.b));
   base39*=1.+.21*patch39+flecks+rock39*(.53*(stone.g-.5)-.38*(1.-smoothstep(0.,.145,seam))-.42*crack+.29*(stone.b-.5));
   float moss=rock39*smoothstep(.52,.75,stone.g+.24*patch39)*(1.-smoothstep(.42,1.13,site.y));
   base39=mix(base39,vec3(.118,.184,.058),moss*.52);
 }else if(site.y>-.07&&vColor.r>vColor.b){
   float runup=.5+.5*sin(seconds*1.72+q.x*.96+q.y*1.27+1.6*mottled.g);
   float wet=1.-smoothstep(-.008,.061,site.y-.018*runup+.029*(grain.g-.5));
   float fringe=1.-smoothstep(.0,.009,abs(site.y-.004-.016*runup+.007*(grain.g-.5)));
   base39+=vec3(.29,.33,.31)*fringe*runup*(.28+.55*mottled.r);
   base39*=vec3(1.,.98,.93)*(1.+flecks+.14*patch39-.41*wet);
   base39+=vec3(.07,.094,.1)*wet*mottled.g;
 }else base39*=1.+flecks*.67+.1*patch39;
 // Les rangs de pierres suivent les mêmes coordonnées à travers les raccords.
 vec3 wear=texture2D(town310,q*mapUV.x+mapUV.yz).rgb;
 float road=step(.5,id39.x);
 float edge310=max(wear.r,wear.g)*(1.-cover31*(1.-ready31));
 if((edge310>.012||road>.5)&&site.y>.032&&site.y<.56){
   vec4 grit=texture2D(detail39,q*1.77);
   float erosion=clamp(edge310+.32*(grain.g-.51)+.38*(mottled.g-.45)+.25*(grit.g-.5),0.,1.);
   float rim=abs(id39.y);
   float snow310=smoothstep(.43,.71,vColor.b);
   float packed310=mix(smoothstep(.17,.95,erosion)*.79,1.,road);
   vec3 path=mix(vec3(.44,.248,.111),vec3(.725,.52,.288),clamp(.65*grit.r+.32*grain.g+.23*patch39,0.,1.));
   path*=1.+.38*(grit.b-.5)+.19*(grit.a-.5);
   float stoneZone=smoothstep(.24,.91,wear.g+.29*(grain.g-.5)+.24*(mottled.r-.5));
   if(id39.x>1.5)stoneZone=max(stoneZone,.8);
   if(road<.5)stoneZone*=smoothstep(.38,.84,wear.g);
   float rut310=exp(-116.*pow(abs(rim-.52+.093*(grain.r-.5)),2.));
   path*=1.-.145*rut310*road;
   if(stoneZone>.02){
    vec2 uv310=vec2(.86*q.x+.51*q.y,-.51*q.x+.86*q.y)*vec2(17.,25.)+.146*grain.gb+.138*grit.rg;
    float lod=1.-smoothstep(.31,1.3,length(fwidth(uv310)));
    uv310.x+=.51*mod(floor(uv310.y),2.);
    vec2 block=abs(fract(uv310)-.5);
    float v=fract(52.982*fract(dot(floor(uv310),vec2(.06711,.005837))));
    float joint=smoothstep(.36,.51,max(block.x,block.y)+.35*min(block.x,block.y)*min(block.x,block.y));
    float lip=(1.-joint)*smoothstep(.21,.43,block.y)*step(fract(uv310.y),.5);
    vec3 paving=mix(vec3(.356,.287,.219),vec3(.69,.585,.438),mix(.53,v,lod));
    paving*=.93+lod*(.07-.38*joint+.18*lip)+.22*(grit.b-.5);
    path=mix(path,paving,stoneZone);
   }
   if(road>.5)path=mix(path,vColor.rgb,.37*(1.-snow310));
   path=mix(path,vec3(.64,.613,.561)*(.8+.34*grain.r)+.19*path,snow310*.92);
   path*=mix(vec3(1.),vec3(.22,.26,.33),occlusion*(1.-ao)*(1.+.12*ao*(1.-vista39)));
   base39=mix(base39,path,packed310);
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,base39,matter);
 if(travelTint.x+travelTint.y+travelTint.z>0.){
  float meadow=green39*(1.-max(road,edge310));
  diffuseColor.rgb*=mix(vec3(1.),vec3(.93,1.,.75),meadow*travelTint.x);
  float relief=(.8+.24*grain.g+patch39*.12)*(1.-.56*(1.-ao));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.39,.066)*relief,travelTint.y*meadow);
  float snowCover=travelTint.z*smoothstep(-.02,.08,site.y)*(1.-smoothstep(.21,.85,slope39));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.80,.85)*relief,snowCover*(1.-.4*road));
 }
 }else{
 diffuseColor.rgb*=1.-occlusion*.27*(1.-smoothstep(.0,.18,site.y));
 vec4 tint39=texture2D(detail39,(world29.xz+world29.y*vec2(.45,.71))*.41);
 if(id39.x>.8&&id39.x<1.2){
   vec3 surf=normalize(cross(dFdx(site),dFdy(site)));
   vec2 st=vec2(site.x+site.z,site.y);
   vec4 plaster=texture2D(detail39,st*2.62+houseSeed*.41);
   float roof39=smoothstep(.23,.66,abs(surf.y))*smoothstep(.28,.48,id39.y);
   vec2 brick=st*vec2(16.,32.);
   brick.x+=floor(brick.y)*.5;
   vec2 edge39=smoothstep(vec2(.26),vec2(.49),abs(fract(brick)-.5));
   float line39=max(edge39.x,edge39.y);
   float detailFade=1.-smoothstep(.36,1.3,length(fwidth(brick)));
   float moss=smoothstep(.53,.83,.57*plaster.r+.43*tint39.g+.13*(1.-id39.y));
   vec3 weathered=diffuseColor.rgb*(.97+.39*(plaster.r-.5)+.28*(plaster.g-.5)+.24*(plaster.b-.5)-(.12+.37*roof39)*line39*detailFade);
   weathered*=mix(vec3(.63,.61,.58),vec3(1.),smoothstep(.02,.23,id39.y));
   weathered=mix(weathered,vec3(.12,.154,.039),moss*.52);
   diffuseColor.rgb=mix(diffuseColor.rgb,weathered,matter);
   diffuseColor.rgb*=1.11+.17*id39.y;
 }else if(id39.x>1.5){
   float tree39=step(2.5,id39.x);
   diffuseColor.rgb*=1.+matter*((tint39.r-.5)*.41+.38*(tint39.g-.5)+.33*(tint39.b-.5)+.51*tree39*(id39.y-.56));
   diffuseColor.rgb+=matter*tree39*vec3(.064,.061,.008)*smoothstep(.55,.93,tint39.g)*id39.y;
 }
 }
 if(site.y<-.163&&site.y>-.188&&vColor.g>vColor.r){
 float w=sin(site.x*8.+site.z*5.+seconds*2.4+sin(site.z*7.));
 diffuseColor.rgb*=.91+.08*w;
 diffuseColor.rgb+=vec3(.27)*smoothstep(.76,1.,w)*smoothstep(-.183,-.166,site.y);}
 if(groundFace>.5&&id39.y>1.5){
   if(id39.y>2.5){
    float gleam=sin(site.x*8.+sin(site.z*29.)+seconds)*cos(site.z*47.-seconds*1.4);
    float mirror=texture2D(detail39,site.xz*vec2(.31,.67)+vec2(.002*seconds,.012*gleam)).g;
    diffuseColor.rgb*=.78+.36*mirror;
    diffuseColor.rgb+=vec3(.067,.126,.133)*smoothstep(.32,.68,mirror)+vec3(.17)*smoothstep(.81,1.,gleam);
    diffuseColor.rgb=mix(diffuseColor.rgb,warmTint,dusk*.21);
    diffuseColor.rgb=mix(vec3(.51,.68,.75),diffuseColor.rgb,ice415);
   }else diffuseColor.rgb=mix(vec3(.73,.82,.86),diffuseColor.rgb,ice415);
 }
`)
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 if(world29.y>.007&&deposits.x>.001){
   vec2 p32=world29.xz;
   vec3 norm32=normalize(cross(dFdx(world29),dFdy(world29)));
   float up32=smoothstep(.57,.98,norm32.y);
   float hollow=sin(p32.x*5.+sin(p32.y*7.))*cos(p32.y*6.+.8*sin(p32.x*4.));
   float pattern32=sin(14.*p32.x+sin(25.*p32.y))*cos(17.*p32.y+sin(11.*p32.x));
   float lowland=groundFace*(1.-smoothstep(.15,.26,world29.y));
   if(ice415<.999||deposits.y>.001){
     vec2 wetGrain=texture2D(detail39,mat2(.103,-.063,.073,.12)*p32).rg;
     hollow=3.*(wetGrain.r-.5);
     pattern32=2.*(wetGrain.g-.5);
   }
   float humidity=deposits.x*mix(1.,frontWet(p32,seconds),deposits.z);
   // Les dépressions restent miroitantes quand les points hauts sèchent.
   float pocket=smoothstep(.57,1.1,hollow+.23*pattern32)*up32*lowland;
   float wetness=clamp(humidity*(1.55+pocket-.64*norm32.y)-.14*(1.-humidity),0.,1.);
   float film=smoothstep(.99,1.3,hollow+.23*pattern32+.21*humidity)*up32*lowland*humidity;
   float sheen=wetness*up32*(.45+.32*pattern32);
   outgoingLight*=1.-wetness*(.06+.135*up32);
   outgoingLight+=vec3(.014,.021,.022)*sheen*(1.-.8*nightMix);
   outgoingLight=mix(outgoingLight,vec3(.19,.26,.27)*(1.-.83*nightMix),film*.46);
   if(vista39<.8&&wetness>.01&&norm32.y>.16){
     // Les tuiles luisent en lumière rasante, sans matériau supplémentaire.
     vec3 toSun=normalize(vec3(rainSun,.94-.58*abs(rainSun),.39));
     vec3 halfSun=normalize(normalize(cameraPosition-world29)+toSun);
     float gloss=pow(max(0.,dot(halfSun,norm32)),36.)*(.54+.34*pattern32);
     outgoingLight+=mix(vec3(.132,.14,.15),warmTint*.18,dusk)*gloss*wetness*(1.-nightMix)*(1.-.66*cloudMix);
   }
 }
 ${snowLight}
 if(groundFace>.5&&world29.y>.39){
   float stoneMask=1.-smoothstep(.045,.15,abs(vColor.r-vColor.g)+abs(vColor.g-vColor.b));
   float stratum=world29.y*17.+world29.x*3.1-world29.z*1.63+sin(world29.x*5.+world29.z);
   float strata=sin(stratum)+.52*cos(2.6*stratum+world29.z*4.);
   float seam=smoothstep(.86,1.,sin(stratum*1.53+.8*sin(world29.z*3.)));
   outgoingLight*=1.+matter*stoneMask*(.11*strata-.13*seam);
   outgoingLight+=vec3(.039,.042,.006)*stoneMask*matter*smoothstep(.14,.37,sin(world29.x*11.)*cos(world29.z*8.))*(1.-smoothstep(.54,1.04,world29.y))*(1.-nightMix);
 }
 if(groundFace<.5&&vColor.r>vColor.g*1.14&&vColor.r>vColor.b*1.4){
   float grain=sin(site.x*239.+site.z*97.+sin(46.*site.y))*cos(site.y*310.+site.x*14.);
   outgoingLight*=1.+matter*(.07*grain-.086*cos(69.*site.z+sin(site.x*37.)));
 }
 if(groundFace>.5&&id39.x<-.5){
   outgoingLight=mix(outgoingLight,outgoingLight*vec3(.19,.28,.39),nightMix);
 }
 // Reflets sur le sol et les feuillages proches, sans peindre la tuile.
 if(houseLight.w>.0){
   vec3 rel=world29-houseLight.xyz;
   float d2=dot(rel,rel);
   if(d2<4.){
     float d=sqrt(d2);
     float tide=.5+.5*sin(5.*rel.x+3.*rel.z+seconds*1.42+sin(7.*rel.z-seconds));
     vec3 dawn=mix(vec3(.02,.84,.74),vec3(.95,.12,.52),tide);
     vec3 magic=mix(vec3(1.,.51,.075),dawn,smoothstep(.22,.91,d));
     float power=(1.-smoothstep(.21,1.92,d))*(.21+.055*tide);
     outgoingLight=mix(outgoingLight,magic,power*(1.-.6*nightMix))+magic*power*(.35+.59*nightMix);
   }
 }
 #ifndef USE_INSTANCING
 if(sapWave.z>0.){
   vec2 uv=world29.xz*mapUV.x+mapUV.yz;
   float vein=texture2D(sapMap,uv).r;
   float glow=sapLight(world29.xz);
   float heart=1.-smoothstep(.28,.99,distance(world29.xz,sapWave.xy));
   outgoingLight+=vec3(.88,.47,.088)*glow*(.018+.26*heart+.40*vein);
 }
 #endif
 // Un film d’eau reste au ras de la terre le temps que l’écume se retire.
 if(groundFace>.5&&repair496.z<1.56&&id39.x>-.5){
   vec2 r=abs(site.xz-repair496.xy);
   float near496=1.-smoothstep(1.72,1.98,max(r.x,r.x*.5+r.y*.866));
   float film496=near496*smoothstep(.22,.49,repair496.z)*(1.-smoothstep(1.04,1.56,repair496.z));
   float fringe=1.-smoothstep(-.032,.044,site.y);
   float gleam=texture2D(detail39,site.xz*.78+seconds*.045).g;
   outgoingLight=mix(outgoingLight,vec3(.08,.47,.42),film496*(.12+.26*fringe)*(1.-.72*nightMix));
   outgoingLight+=vec3(.59,.71,.67)*film496*fringe*(.29+gleam)*(1.-.75*nightMix);
 }
 float lit=texture2D(lightField,world29.xz*mapUV.x+mapUV.yz).r;
 // Le reflet d'un ponton suit le clapot de la rivière.
 if(nightMix>.03&&groundFace>.5&&id39.x<-.5){
   vec2 ripple=.048*vec2(sin(seconds*2.+site.z*21.),cos(site.x*32.+seconds*1.7));
   float amber=texture2D(lightField,(world29.xz+ripple)*mapUV.x+mapUV.yz).r;
   outgoingLight+=vec3(.29,.133,.035)*amber*nightMix*lampMix*ice415;
 }
 vec2 sky29=weather29(world29.xz,seconds);
 float air=shelterAt(world29.xz,seconds);
 outgoingLight*=sky29.x;
 if(mistMix>.035&&world29.y<.51&&id39.x>-.5){
   float bank=1.-smoothstep(.085,.51,world29.y);
   float valley=bank*mistMix*(.055+.064*sky29.y)*(.46+.54*dusk);
   outgoingLight=mix(outgoingLight,mix(vec3(.64,.74,.75),vec3(.126,.184,.26),nightMix),valley);
 }
 if(air>0.){
   if(seedBreeze.w>0.){
    float luminance=dot(outgoingLight,vec3(.21,.72,.07));
    outgoingLight=max(vec3(0.),mix(vec3(luminance),outgoingLight,1.+.21*air));
    outgoingLight+=air*mix(vec3(.045,.037,.021),vec3(.011,.019,.027),nightMix);
   }
   float opening=air*(1.-.76*cloudMix)*(1.-.43*deposits.y);
   outgoingLight*=1.+opening*mix(vec3(.32,.265,.163),vec3(.11,.23,.35),nightMix);
 }
 if(strike433.z>.001){
  float fall=length(world29.xz-strike433.xy)/max(1.,strike433.w);
  outgoingLight+=strike433.z*vec3(.39,.54,.91)*(.17+.85*exp(-5.*fall))*(.36+diffuseColor.rgb);
 }
 if(dot(festivalGlow,vec3(1.))>.001){
  vec2 rel=world29.xz-festivalSite.xy;
  float flare=exp(-.108*dot(rel,rel)*festivalSite.z);
  outgoingLight+=.088*festivalGlow*flare*(.21+diffuseColor.rgb);
 }
 // La lune révèle les tons moyens du terrain sans relever les hauts-fonds.
 if(groundFace<.5||id39.x>-.5)
  outgoingLight+=nightMix*vec3(.022,.035,.059)*diffuseColor.rgb;
 if(groundFace<.5&&id39.x>.8&&id39.x<1.2)outgoingLight+=diffuseColor.rgb*vec3(.102,.103,.096)*(1.-nightMix);
 outgoingLight+=nightMix*lampMix*lit*vec3(.395,.181,.052)*max(0.,1.-world29.y*1.8);
 if(distance(vColor.rgb,vec3(1.,.644,.135))<.009)outgoingLight+=vec3(1.7,1.12,.42)*nightMix*lampMix;
 if(houseSeed>=0.){
 float power=smoothstep(.02+houseSeed*.6,.38+houseSeed*.6,nightMix);
 outgoingLight+=vec3(1.39,.68,.18)*(power+air*.22*(1.-.68*power))*lampMix;}
 outgoingLight=mix(outgoingLight,mix(vec3(.69,.76,.82),vec3(.127,.175,.273),nightMix),sky29.y*clamp(1.-world29.y*.6,0.,1.)*(.63+.2*vista39));
 #include <opaque_fragment>`)
 Object.assign(shader.uniforms,{depthMap:{value:depthMap},beacons:{value:beaconRays},sideSun:sunSide,rainSun:sunSide})
 shader.vertexShader='uniform vec4 sprout;uniform vec3 mapUV;uniform float sideSun;uniform sampler2D depthMap;\n'+shader.vertexShader.replace('#include <project_vertex>',`
 if(sprout.w<1.){
   vec2 root=world29.xz;
   #ifdef USE_INSTANCING
   root=instanceMatrix[3].xz;
   #endif
   float r=length(root-sprout.xy)/sprout.z+.027*sin(root.x*1.7+root.y);
   float radius=clamp(r,0.,1.);
   #ifdef USE_INSTANCING
   // Les bâtiments (uv.x = 1) suivent la végétation, même au centre de l’île.
   float village=1.-step(.1,abs(id39.x-1.));
   float start=mix(.19+.45*radius,.52+.21*radius,village);
   float bud=smoothstep(start,start+.25,sprout.w);
   transformed*=bud;
   transformed.y-=(1.-bud)*(instanceMatrix[3].y+.45)/max(.001,length(instanceMatrix[1].xyz));
   #else
   float age=sprout.w-.45*radius;
   transformed.y=mix(-.35,transformed.y,smoothstep(.0,.23,age));
   #endif
 }
 #ifndef USE_INSTANCING
 if(id39.x<-.5){
   float sea35=texture2D(depthMap,site.xz*mapUV.x+mapUV.yz).g;
   transformed.y-=.027*smoothstep(.04,.96,sea35);
 }
 #endif
 #include <project_vertex>`)
 shader.fragmentShader=shader.fragmentShader.replace('void main() {',seaCode35()+'\nvoid main() {').replace('#include <colorspace_fragment>',`
 #include <colorspace_fragment>
 #ifndef USE_INSTANCING
 if(id39.x<-.5){
   float current=texture2D(depthMap,site.xz*mapUV.x+mapUV.yz).g;
   if(id39.x< -2.5){
    float delay=.31+min(.88,length(site.xz-arrival.xy)*.093);
    current=smoothstep(delay,delay+.78,arrival.z);
   }
   // Une seule surface au débouché, y compris pendant une pose.
   // Le fond marin et les reflets restent ainsi continus sous le courant.
   if(current>=.98)discard;
   if(current>.001){
    float blend=smoothstep(.02,.94,current+.055*sin(site.z*9.+site.x*6.-seconds*1.3));
    if(id39.y<-.5){
     vec4 sand=texture2D(detail39,site.xz*.6);
     float bar=4.*blend*(1.-blend)*smoothstep(.34,.75,sand.r+.18*sand.g);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.45,.81,.72)*(1.-.85*nightMix),.46*bar);
    }
    gl_FragColor.rgb=mix(gl_FragColor.rgb,seaSurface35(site,seconds),blend);
   }
 }
 #endif`)
}
Object.assign(sea.material.uniforms,{band58,strike433:lightning433.field,nightMix:night,lampMix:lamps,sunPower:direct,cloudMix:cloud,mistMix:haze,lightField:{value:lanternMap}})
sea.material.uniforms.beacons={value:beaconRays};sea.material.uniforms.dusk=blush;sea.material.uniforms.warmTint=tint;sea.material.uniforms.sideSun=sunSide
const seeds444=sowing(scene)
const banks=shallows(),reflections=waterPreview(scene,lib,detail39,night)
let showBanks=true
const seaRegion={value:0}
const seaCode35=(shelf=false)=>`
 ${shelf?'uniform float seaRegion;uniform vec3 festivalSite,festivalGlow;':''}
 uniform vec4 beacons[4];uniform float sideSun;uniform sampler2D depthMap;
 vec3 seaSurface35(vec3 p,float time){
 vec2 v=p.xz+vec2(time*.061,time*.019);
 // Filtrer les rides plus fines qu'un pixel et casser la répétition du
 // clapot au large. Le fondu dépend de la projection réelle de chaque vue.
 vec2 footprint=fwidth(p.xz);
 float farWater=smoothstep(.018,.075,max(footprint.x,footprint.y));
 float farRipples=max(vista39,farWater);
 vec2 basin=texture2D(detail39,mat2(.0091,-.0027,.0027,.0091)*v+.61).rg-.5;
 vec2 seaUV=v+basin*.81;
 vec4 distant=texture2D(detail39,mat2(.081,.072,-.072,.081)*v+.15*basin);
 vec4 wakes39=texture2D(detail39,seaUV*vec2(.34,.75)+vec2(.007*time,0.)+.08*distant.rg);
 vec2 chopUV=v+.29*(distant.rg-.5);
 float w=sin(chopUV.x*8.+sin(chopUV.y*72.)+5.*wakes39.r)*sin(chopUV.y*110.+sin(chopUV.x*4.)+wakes39.g*6.);
 w=mix(w,(distant.g-.5)*.8+(wakes39.r-.5)*.42,farRipples);
 float undulation=.073*sin(v.x*1.1+sin(v.y*1.8)+5.*basin.x)+.045*sin(v.y*2.+v.x+7.*basin.y);
 float t=clamp(.54+mix(undulation,.25*basin.x+.105*basin.y+.078*(distant.r-.5),farRipples)+.024*v.y-.012*v.x+.02*w,0.,1.);
 vec3 depth35=texture2D(depthMap,p.xz*mapUV.x+mapUV.yz).rgb;
 ${shelf?blendDepth+`if(sprout.w<1.)depth35*=smoothstep(.0,.2,sprout.w-length(p.xz-sprout.xy)*.45/sprout.z);`:''}
 float d=depth35.r;
 float shelter=smoothstep(.04,.7,depth35.g);
 w*=1.-.52*shelter;
 vec2 swell=p.xz+.54*(distant.rg-.5)+.78*basin;
 float wave=sin(swell.x*7.+swell.y*4.+time*1.6)+sin(swell.y*13.-time*2.+wakes39.r*3.);
 wave=mix(wave,(distant.r-.5)*2.8+1.49*(distant.g-.5),farRipples);
 wave*=1.-.52*shelter;
 float depth=smoothstep(.12,.91,d+.037*wave);
 vec3 water=mix(vec3(.085,.325,.45),vec3(.27,.63,.69),t);
 water=mix(water,vec3(.34,.77,.73),depth*.60);
 float band=exp(-.105*pow(abs(p.x-sideSun*4.+p.z*.37+wave*.21),2.));
 water=mix(water,vec3(.28,.225,.36)+warmTint*.09,dusk*.77);
 water+=sunPower*(1.-cloudMix*.54)*dusk*(.17+.38*band)*warmTint*(.57+.16*wave+.82*smoothstep(.45,1.,w));
 vec4 drift=texture2D(detail39,(p.xz+farWater*basin)*.19-vec2(time*.013,.005*time));
 vec4 surf=texture2D(detail39,(p.xz+farWater*basin.yx)*.47+.07*drift.rg+vec2(time*.015,-.008*time));
 float chop=(drift.r-.5)*.24+.14*(drift.g-.5)+.086*(surf.g-.5);
 float shoal=clamp(d+.47*chop+.066*wave,0.,1.);
 float reef=depth35.b;
 float shallows=smoothstep(.02,.86,shoal+.78*reef);
 float roll=cos(14.5*(d+.61*chop)-time*2.35+drift.r*2.35+.32*wave);
 float crest=smoothstep(.68,.995,roll);
 float tide39=smoothstep(.12,.81,d);
 float foamy=smoothstep(.24,.79,surf.r+.64*(surf.g-.43)+.28*(surf.b-.5));
 float foam=(.11+.89*foamy)*(.51*crest*tide39+.61*smoothstep(.78,.97,d+chop+.056*roll));
 foam+=.79*smoothstep(.21,.72,reef+.86*chop)*foamy*(.62+.38*sin(time*2.41+4.*reef+wave+4.*surf.r));
 ${shelf?`if(seedBreeze.w>=2.&&shelterArea.w>0.&&d>.19){
  float wash=shelterAt(p.xz,time)*shelterFlow.y;
  float runup=d-.26-.62*smoothstep(.22,2.1,shelterFlow.z)+.094*wave+.15*chop;
  foam+=.47*wash*foamy*exp(-68.*runup*runup);
 }`:''}
 foam=clamp(foam,0.,.92)*(1.-smoothstep(.05,.81,depth35.g));
 vec2 shoreDir=normalize(cameraPosition.xz-p.xz+.0001);
 vec2 warped=p.xz+.065*vec2(wave,roll)+.106*(surf.rg-.5);
 vec3 reflected=.56*texture2D(contactMap,(warped-shoreDir*.26)*mapUV.x+mapUV.yz).rgb+.29*texture2D(contactMap,(warped-shoreDir*.51)*mapUV.x+mapUV.yz).rgb+.15*texture2D(contactMap,(warped-shoreDir*.84)*mapUV.x+mapUV.yz).rgb;
 float reflection=1.-reflected.r;
 float caustic=1.-smoothstep(.005,.062,abs(.44*surf.g+.56*drift.g-.5));
 vec3 bay=mix(vec3(.045,.296,.414),vec3(.118,.579,.615),t+.56*chop*(1.-.52*vista39));
 bay=mix(bay,vec3(.233,.761,.683),shallows*.86);
 bay=mix(bay,vec3(.65,.781,.637),smoothstep(.78,.97,shoal)*.72);
 bay+=vec3(.033,.087,.07)*(caustic*shallows+chop+.3*roll*tide39+(.26-.16*farWater)*wave);
 // Au large, une nuance de bleu, de nacre ou de jade selon la région.
 // L’écume et les reflets restent communs au voyage et à l’île.
 float archipelago=${shelf?'seaRegion':'terrainRegion'};
 vec3 localSea=archipelago<.5?vec3(-.003,-.006,.014):
   archipelago<1.5?vec3(.058,.034,.027):archipelago<2.5?vec3(.011,.047,-.044):vec3(-.011,.036,.048);
 bay+=localSea*(1.-.68*shallows)*(1.-dusk);
 water+=((bay-mix(mix(vec3(.085,.325,.45),vec3(.27,.63,.69),t),vec3(.34,.77,.73),depth*.60))*(1.-dusk*.82));
 ${shelf?'float bankRelief496=0.;'+shelfShader:''}
 ${shelf?'reflection*=smoothstep(.2,.8,sprout.w);':''}
 water*=1.-.51*reflection;
 ${shelf?`water+=reflection*(1.-dusk)*(.18+.21*surf.g)*(
  (reflected.g-reflected.r)*vec3(.019,.094,-.08)+(reflected.b-reflected.r)*vec3(.17,.043,-.055));`:''}
 float sparkle=mix(smoothstep(.75,.99,w+.19*chop),.66*smoothstep(.75,.92,.6*wakes39.g+.4*surf.g),farRipples);
 water+=vec3(.36,.51,.51)*sunPower*sparkle*(.05+.76*smoothstep(.41,.78,wakes39.r))*(1.-cloudMix)*(.75-.71*dusk);
 water+=vec3(.014,.047,.034)*depth35.g*(.70+.14*wave);
 water=mix(water,vec3(.025,.079,.173)+vec3(.05,.184,.21)*depth+vec3(.18,.26,.39)*band*(.19+.51*smoothstep(.5,1.,w))*(1.-cloudMix*.59),nightMix);
 ${shelf?shelfNight:''}
 ${shelf?`if(passage.w>0.){
  float openWater=1.-.94*smoothstep(.04,.77,depth35.r+.64*depth35.g+.32*bankRelief496);
  water+=skyLight(drift.rg-.5,surf.rg-.5)*openWater;
 }`:''}
 vec2 sky29=weather29(p.xz,time);
 water*=sky29.x;
 ${shelf?`if(sapWave.z>0.){
  float vein=texture2D(sapMap,p.xz*mapUV.x+mapUV.yz).r;
  water+=vec3(.53,.32,.064)*vein*sapLight(p.xz)*(.42+.23*surf.g);
 }`:''}
 if(strike433.z>.001){
  vec2 rel=(p.xz-strike433.xy)/max(1.,strike433.w);
  float along=dot(rel,shoreDir);
  float across=dot(rel,vec2(-shoreDir.y,shoreDir.x))+.053*chop+.022*wave;
  float shaft=exp(-abs(across)*24.-abs(along)*3.)*smoothstep(-.03,.12,along);
  water+=vec3(.46,.65,1.)*strike433.z*(.14+.72*exp(-6.*length(rel))+shaft*(.8+.7*w+.34*surf.r))*(.77+.53*sky29.y);
 }
 for(int j=0;j<4;j++){
  vec4 b=beacons[j];
  vec2 rel=p.xz-b.xy;
  float reach=dot(rel,b.zw);
  if(reach>0. && reach<8.){
   float side=dot(rel,vec2(b.w,-b.z))+.045*wave;
   float spread=side/(.26+.19*reach);
   float path=smoothstep(.35,2.4,reach)*(1.-smoothstep(2.4,8.,reach))*exp(-1.85*spread*spread);
   water+=vec3(.98,.77,.42)*nightMix*lampMix*path*(.16+.065*wave+.39*smoothstep(.40,1.,w));
  }
 }
 if(nightMix>.015){
  float warmth=texture2D(lightField,warped*mapUV.x+mapUV.yz).r;
  float shaft=texture2D(lightField,(warped-.29*shoreDir)*mapUV.x+mapUV.yz).r;
  water+=(warmth*.76+shaft*(.29+.48*surf.r))*nightMix*lampMix*vec3(.59,.274,.068);
 }
 ${shelf?`if(dot(festivalGlow,vec3(1.))>.001){
  vec2 rel=warped-festivalSite.xy;
  float across=dot(rel,vec2(shoreDir.y,-shoreDir.x))+.33*wave+.2*roll;
  float lit=exp(-(.27*across*across+.025*dot(rel,rel))*festivalSite.z);
  water+=festivalGlow*lit*nightMix*(.041+.26*smoothstep(.57,.92,.6*w+.4*surf.g));
 }`:''}
 water=mix(water,mix(vec3(.76,.82,.86),vec3(.18,.24,.34),nightMix),sky29.y);
 return mix(water,vec3(.92,.99,.90),foam*(1.-nightMix*.81))+(.064-.047*nightMix)*smoothstep(.88,1.,w);
 }`
Object.assign(sea.material.uniforms,lee.uniforms,celebrateHomes.uniforms,sapUniforms,surfUniforms,banks.uniforms,reflections.uniforms,emergence,{mapUV,sprout,seaRegion})
sea.material.fragmentShader=shelterCode+cloudCode+skyGLSL+wakeUniforms+sapGLSL+`uniform vec4 sprout;uniform sampler2D sapMap;uniform sampler2D banks496;uniform vec2 tide496;uniform sampler2D contactMap;uniform float time;uniform sampler2D lightField;uniform float dusk;uniform vec3 warmTint;varying vec3 p;
 `+seaCode35(true)+surfShader+`void main(){gl_FragColor=vec4(crossing419(seaSurface35(p,time)),1.);}`
// Au premier plan, dégager la vue juste autour du perron en suivi rapproché.
const houseSight={value:new T.Vector4()}
const aisle38={value:new T.Vector4(0,0,0,0)}
const straw=solid.clone(),foliage=solid.clone()
for(let mat of [straw,foliage]){
 mat.customProgramCacheKey=()=>mat===straw?'crops':'trees'
 mat.onBeforeCompile=shader=>{
 solid.onBeforeCompile(shader);shader.uniforms.gust=breeze;shader.uniforms.squall=squall;shader.uniforms.loomGust=loomGust;shader.uniforms.aisle38=aisle38;shader.uniforms.houseSight=houseSight
 shader.fragmentShader=shader.fragmentShader.replace('if(groundFace<.5&&vColor.r>','if(false&&vColor.r>')
 if(mat===straw)shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>','vColor.xyz=color.xyz;')
 shader.vertexShader=shelterCode+'uniform vec4 aisle38,houseSight;\n'+windCode+shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
 #ifdef USE_INSTANCING_COLOR
 if(instanceColor.g<.5){
   float a36=atan(1.67*sideSun);
   transformed.xz=mat2(cos(a36),-sin(a36),sin(a36),cos(a36))*transformed.xz;
 }
 if(instanceColor.b>.5){
   transformed.y*=instanceColor.r;
   vec2 rel38=instanceMatrix[3].xz-aisle38.xy;
   float front38=dot(aisle38.zw,rel38);
   float path38=abs(dot(vec2(aisle38.w,-aisle38.z),rel38));
   float part38=(1.-smoothstep(.043,.165,path38))*smoothstep(-.16,.03,front38)*(1.-smoothstep(.25,.55,front38))*length(aisle38.zw);
   transformed.xz+=vec2(aisle38.w,-aisle38.z)*sign(dot(vec2(aisle38.w,-aisle38.z),rel38))*part38*min(.13,transformed.y*.54);
 }
 else if(color.b>color.g&&color.b>color.r)transformed=vec3(.07,.135,0.)+(transformed-vec3(.07,.135,0.))*smoothstep(.2,.8,instanceColor.r);
 #endif
 if(houseSight.w>.0){
   vec3 rel=instanceMatrix[3].xyz-houseSight.xyz;
   vec2 axis=normalize(cameraPosition.xz-houseSight.xz);
   float depth=dot(axis,rel.xz);
   float lateral=abs(dot(vec2(axis.y,-axis.x),rel.xz));
   float nearHouse=(1.-smoothstep(.38,.76,lateral))*smoothstep(-.19,.18,depth)*(1.-smoothstep(1.65,2.4,depth));
   transformed*=1.-nearHouse*.96;
 }
 float gustNow=windAt(instanceMatrix[3].xz,seconds);
 if(shelterArea.w>0.){
   vec2 trunk=instanceMatrix[3].xz;
   float wind=shelterAt(trunk,seconds)*shelterFlow.y;
   gustNow+=wind*(.73+.26*sin(seconds*2.6-trunk.x*.82-trunk.y*.39))*min(1.,gust*1.5);
 }
 // Courbure au sommet et pied fixe. Le vent est fourni dans le
 // repère de l’île, même quand les arbres ont chacun leur rotation.
 float stem=max(position.y,0.);
 float bend=${mat===straw?'1.16':'.18+.52*(1.-smoothstep(.07,.37,stem))'};
 float sway=min(.33*stem,pow(stem,1.73)*gustNow*bend);
 vec2 direction=normalize(band58.xy);
 vec2 right=instanceMatrix[0].xz,forward=instanceMatrix[2].xz;
 if(seedBreeze.z>0.&&shelterArea.w>0.){
  vec2 delta=seedBreeze.xy-instanceMatrix[3].xz;
  direction=mix(direction,delta/max(.1,length(delta)),min(1.,shelterAt(instanceMatrix[3].xz,seconds)*1.6)*shelterFlow.y);
 }
 vec2 axis=vec2(dot(right,direction),dot(forward,direction));
 axis/=max(.001,length(axis));
 transformed.xz+=sway*axis;
 transformed.y-=.26*sway*sway/max(.12,stem);`)
 }}
function ears(id,palette,spring){
 model(id,(box,cyl,roof,put)=>{
  for(let n=0;n<6;n++){
   const x=(n%3-1)*.049+.015*sin(n*14),z=(n%2-.5)*.064+.008*cos(n*13)
   const h=(spring?.112:.206)*(.79+.32*rnd(n,201))
   cyl(palette[0],h*.39,.006,.009,h*.78,3,x,z)
   const ear=new T.OctahedronGeometry(1,0)
   ear.scale(.018,spring?.038:.056,.017)
   put(ear,palette[1+n%3],x,h*.82,z,.09,n,.04+.18*sin(n*5))
   if(n%2===0)box(palette[2],x-.012,h*.43,z,.009,h*.52,.012,.42)
  }
 })
}
ears('Wheat',['bf7f29','ffce57','f4aa35','ffe899'],false)
ears('Semis',['557230','a5be3f','81a832','d6da66'],true)
ears('Moisson',['996421','cc7725','ed9736','ffc353'],false)
// Géométries partagées des petites plantes à distance. Le nombre d'emplacements,
// les couleurs, la position des épis et le décalage du vent restent inchangés.
function meadow34(name,colors,grain=false){
 let points=[],colors34=[]
 function face(a,b,c,h){
  points.push(...a,...b,...c)
  const {r,g,b:blue}=rgb(h)
  for(let i=0;i<3;i++)colors34.push(r,g,blue)
 }
 for(let n=0;n<(grain?6:5);n++){
  let a=n*2.4,r=.047*sqrt(n)
  let x=grain?(n%3-1)*.049+.015*sin(n*14):r*cos(a)
  let z=grain?(n%2-.5)*.064+.008*cos(n*13):r*sin(a)
  let h=grain?(name==='Semis'?.112:.206)*(.79+.32*rnd(n,201)):.046+.036*rnd(n,+name.at(-1)+70)
  let w=grain?.016:.029,top=[x,h,z],tip=[x,h+(grain?.01:.014),z]
  let dx=.009*cos(a),dz=.009*sin(a)
  face([x-dx,.001,z-dz],[x+dx,.001,z+dz],top,colors[0])
  if(grain){
   let base=[x,.56*h,z]
   for(let q=0;q<2;q++){
    let t=a+q*PI*.5,d=w*cos(t),e=w*sin(t)
    let p=[x-d,.83*h,z-e],v=[x+d,.83*h,z+e]
    face(base,p,tip,colors[1+n%3]);face(v,base,tip,colors[1+n%3])
   }
  }else{
   let ring=j=>[x+w*cos(j*PI*.4),h+.006*sin(j*PI*.4),z+w*sin(j*PI*.4)]
   for(let i=0;i<5;i++)face(tip,ring(i+1),ring(i),n===4?'fff3d4':colors[1])
  }
 }
 lib[name+'#far']=geometry(points,colors34)
}
for(let [n,color] of flowerColours.entries())meadow34('Bouquet'+n,['568f3e',color])
meadow34('Wheat',['bf7f29','ffce57','f4aa35','ffe899'],true)
meadow34('Semis',['557230','a5be3f','81a832','d6da66'],true)
meadow34('Moisson',['996421','cc7725','ed9736','ffc353'],true)

// Modèles lointains. Même emprise, mêmes emplacements et lots d’instances.
// Les détails plus fins qu’un pixel reviennent en rapprochant la caméra.
for(const [id,color] of [['Boutons-or','ffc342'],['Fleurs','e798bc'],['Corolles390','fffce7'],['Corolles391','ecd076']])
 meadow34(id,['789436',color])
for(const id of ['Roseaux','Massette37','Fougere','Oyat37']){
 model(id+'#far',(box,c,r,put)=>{
  const tall=id==='Massette37'||id==='Roseaux'
  for(let i=0;i<5;i++){
   const h=(tall?.177:.094)*(.76+.63*rnd(i,78))
   const blade=new T.ConeGeometry(.026,h,3,1,true)
   put(blade,i%2?'91a944':'668138',.062*sin(i*2.39),h*.44,.062*cos(i*2.39),.39*sin(i),i,.32*cos(i))
  }
  if(id==='Massette37')box('92522c',0,.22,0,.022,.069,.021)
 })
}
for(let i=0;i<4;i++)model('Bloc39'+i+'#far',(b,c,r,put)=>{
 const g=new T.OctahedronGeometry(1);g.scale(.213,.18,.179)
 put(g,['938573','6f6b62','b9ab91','7b7869'][i],0,.052,0,.135*i,i*.285,.26-i*.14)
})
model('Jardin#far',box=>{
 box('795637',0,.007,0,.25,.033,.165)
 for(let i=-1;i<=1;i++)box(i?'8ca742':'69783d',.079*i,.037,0,.056,.042,.14)
})
coastalModels(lib,geometry,rgb,flowerColours,woods35)
// Conserver les grandes faces et les fenêtres éclairées, toujours visibles de nuit.
// Le petit index réutilise les attributs du modèle original, y compris les UV.
function facade415(id){
 const g=lib[id]
 if(!g||g.index||!g.attributes.uv)return
 const {position:p,color:c}=g.attributes,indices=[]
 const a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3()
 for(let i=0;i<p.count;i+=3){
  a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);d.fromBufferAttribute(p,i+2)
  if(b.sub(a).cross(d.sub(a)).lengthSq()>.0000012||c.getX(i)>.77&&c.getY(i)>.35&&c.getZ(i)<.18)indices.push(i,i+1,i+2)
 }
 if(!indices.length)return
 const mesh=new T.BufferGeometry()
 for(const [key,attr] of Object.entries(g.attributes))mesh.setAttribute(key,attr)
 mesh.setIndex(indices);lib[id+'#far']=mesh
}
const mask=[];for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++)if(abs(q+r)<=3)mask.push(key(q,r));
const presets=[[[0,0,0]],[[0,0,0],[1,0,0],[0,1,0]],[[0,0,0],[1,0,1],[0,1,2]],[[0,0,0],[-1,0,0],[0,-1,0],[1,-1,1],[1,0,1],[0,1,2],[-1,1,3],[-2,1,1],[-1,2,4],[0,2,5],[1,1,2],[2,0,5],[2,-1,3]],[[0,0,0]]];
presets.push([[-2,0,0],[-1,0,4],[0,0,4],[1,0,4],[1,1,4],[1,2,4],[-1,-1,1],[0,-1,1],[1,-1,1],[2,-1,1],[2,0,1],[2,1,3],[0,1,2],[-1,1,5],[0,2,5],[-2,1,3],[-2,2,3],[-1,2,3]],[[0,0,1],[-1,0,1],[1,0,1],[-1,1,1],[0,1,1],[0,-1,0],[1,1,2]],[[0,0,5]],[[0,0,0],[1,0,4]])
presets.push([[-1,0,5],[0,0,5],[1,0,5],[0,1,5],[1,-1,1],[0,-1,1],[-1,-1,1],[-1,1,2],[-2,1,2]])
presets.push([[0,0,2]],[[0,0,2],[1,0,2],[0,1,2],[-1,1,5],[1,-1,1]])
presets.push([[0,1,2],[-1,1,2],[1,1,5],[0,0,4],[-1,0,4],[1,0,4],[-2,0,0],[0,-1,2],[1,-1,1]],[[0,0,2],[1,0,2],[0,-1,0],[1,-1,5]],[[0,0,4],[-1,0,0],[1,0,4],[0,-1,2],[0,1,3]])
presets.push([[-1,0,0],[0,0,4],[1,0,4],[3,0,4],[0,-1,1],[1,-1,1],[2,-1,2],[3,-1,2],[0,1,3],[1,1,5],[2,1,5]],[[0,0,2],[1,0,5],[1,-1,5],[0,-1,0],[-1,0,1],[-1,1,1]])
presets.push([[0,0,3],[-1,0,1],[0,-1,2],[1,-1,2],[1,0,4],[-1,1,3]],[[0,0,2],[0,-1,1],[-1,0,3],[1,-1,3]],[[0,0,2],[-1,0,1],[1,-1,5],[1,0,3]],[[0,0,1],[1,0,1],[0,1,1],[-1,1,1],[-1,0,1],[0,-1,1],[1,-1,1],[-2,0,3],[-2,1,3],[-2,2,2],[-1,2,5],[0,2,5],[1,1,3],[2,0,3],[2,-1,3],[2,-2,3],[1,-2,3],[0,-2,3]])
presets.push([[0,-1,0],[1,-1,0],[-1,0,1],[0,0,4],[0,1,4],[0,2,4],[0,3,4],[1,0,3],[1,1,2],[-1,1,1],[-1,2,3],[-1,3,5],[1,2,3],[-1,-1,1],[0,-2,0],[1,-2,1]],
 [[0,0,6],[1,0,6],[1,-1,6],[-1,0,3],[0,-1,1],[0,1,3],[-1,1,3],[1,1,5],[2,0,2],[2,-1,0],[0,-2,0],[1,-2,1]])
presets.push([[0,0,2],[1,0,2],[-1,0,3],[0,-1,1],[1,-1,5],[2,-1,5],[-1,-1,6],[1,-2,0],[2,-2,1]],
 [[0,0,5],[1,0,5],[0,-1,2],[1,-1,2],[2,-1,1],[-1,0,3],[-1,1,6],[0,1,3],[1,1,1]],
 [[0,0,3],[-1,0,1],[1,0,3],[0,-1,2],[1,-1,1],[-1,1,3],[0,1,4]])
presets.push(
 [[-2,0,0],[-1,0,4],[0,0,4],[1,0,4],[-1,-1,1],[0,-1,1],[1,-1,1],[2,-1,1],[-2,1,1],[-1,1,3],[0,1,2],[0,2,2],[-1,2,5],[1,-2,6]],
 [[0,0,1],[1,0,1],[-1,0,1],[1,-1,1],[0,-1,1],[-1,1,1],[0,1,3],[1,1,2],[2,-1,6],[-2,1,3],[-1,2,5],[0,-2,0]],
 [[0,0,6],[-1,0,1],[1,0,1],[0,1,1],[-1,1,3],[0,-1,6],[1,-1,2],[2,-1,2],[2,0,5]],
 [[0,0,1],[-1,0,0],[0,-1,0],[1,-1,0],[1,0,1],[0,1,1],[-1,1,1],[1,1,2],[0,2,3],[2,0,6]])
presets.push(
 [[0,0,2],[0,-1,2],[-1,0,5,'soleil'],[-1,1,3],[0,1,5,'lavande'],[1,0,3],[1,-1,5,'ble'],[1,-2,5,'ble'],[0,-2,1],[-1,-1,6],[-2,0,3],[-2,1,1],[1,1,6],[2,-1,1],[2,0,3],[-2,2,5,'colza'],[0,2,1]],
 [[0,0,2],[0,-1,2],[-1,0,5,'vigne'],[-1,-1,5,'vigne'],[-1,1,6],[0,1,3],[1,0,5,'jardin'],[1,-1,6],[2,-1,1],[0,-2,0],[1,-2,1],[-2,1,3],[1,1,3],[-2,0,1],[0,2,5,'mais']],
 [[-2,0,0],[-1,0,4],[0,0,4],[1,0,4],[0,1,5,'maraichage'],[-1,1,5,'maraichage'],[-2,1,1],[-1,-1,1],[0,-1,5,'foin'],[1,-1,3],[1,1,2],[0,2,2],[-1,2,3],[1,-2,6],[2,-1,3]],
 [[0,0,5],[-1,0,3],[0,-1,3],[-1,1,3]])
presets.push(
 [[0,0,9],[-1,0,0],[-1,-1,0],[0,-1,8],[1,-1,1],[1,0,9],[2,-1,8],[2,-2,6],[1,-2,1],[0,-2,3],[-1,-2,1],[-2,0,8],[-2,1,9]],
 [[0,0,7],[1,0,7],[0,-1,2],[-1,0,4],[-1,-1,4],[-1,1,8],[1,-1,1],[2,-1,1],[0,1,3],[1,1,8],[-2,1,1],[-2,0,3]],
 [[0,0,8],[-1,0,8],[1,0,8],[0,-1,6],[-1,-1,1],[1,-1,0],[2,-1,0],[-1,1,3],[0,1,9],[1,1,9]],
 [[0,0,10],[-1,0,10],[0,-1,2],[1,-1,2],[1,0,3],[0,1,3],[-1,1,5],[1,-2,1],[0,-2,6],[-1,-1,1],[2,-1,5],[1,1,8]],
 [[0,0,11],[1,0,11],[0,-1,2],[1,-1,6],[0,1,8],[-1,0,6],[-1,1,3],[1,1,3],[2,-1,0],[1,-2,0],[0,-2,1],[-1,-1,1]],
 [[0,0,0],[0,1,1],[-1,0,0],[1,0,8],[1,-1,0],[0,-1,0],[-1,1,1],[1,1,3],[-1,2,3],[0,2,3]],
 [[0,0,4],[-1,0,1],[0,-1,2],[1,-1,8],[1,0,3],[-1,1,8],[-1,-1,6],[0,-2,0],[1,-2,1]])
presets.push(
 [[0,0,2],[0,-1,2],[-1,0,5,'vigne'],[-1,1,6],[1,0,10],[0,1,3],[1,-1,11],[1,-2,8],[0,-2,1],[-1,-1,1],[2,-1,3],[2,-2,1],[-2,1,5,'vigne'],[-2,0,1]],
 [[0,0,2],[1,0,2],[0,-1,1],[-1,0,5,'lavande'],[-1,1,3],[1,-1,5,'ble'],[2,-1,3],[0,-2,6],[-1,-1,1],[1,-2,1]],
 [[0,0,11],[1,0,11],[0,-1,2],[1,-1,6],[0,1,8],[-1,0,6],[-1,1,3],[1,1,3],[2,-1,0],[1,-2,0],[0,-2,1],[-1,-1,1],[-2,1,1],[-2,2,7],[-1,2,4],[0,2,7],[-2,0,1]])
const demos={40:[0,1,9],15:[2,0,4],16:[0,1,1],17:[0,1,3],18:[1,0,2],19:[0,1,5],20:[-1,-1,3]}
$('sites').onclick=()=>{
 $('visit').disabled=!homes.length;let box=$('indexSites');box.replaceChildren()
 for(let [id,label,rule] of [['Eglise','Église','Deux hameaux reliés'],['Port','Port','Bourg avec deux côtés ouverts sur la mer'],['Phare','Phare','À proximité du port'],['Moulin','Moulin','Champs reliés ou desservis'],['Pont','Pont','Rivière entre un hameau et une rive accessible'],['Chalets','Chalets','Hameau en montagne'],['Ferme','Grange et enclos','Près des cultures'],['Etal','Marché','Bourg'],['Fontaine','Fontaine','Place du marché'],['Puits','Puits','Petit hameau'],['Auberge','Auberge','À proximité du marché'],['Hydro','Moulin à eau','Sur une rive près des maisons'],['Lavoir','Lavoir','Berge accessible'],['Tour','Tour de guet','Replat en montagne'],['Ruines','Ruines','Bois près du village'],['Chantier','Chantier naval','Seconde rive du bourg portuaire']]){
 let row=document.createElement('p');row.innerHTML='<b>'+label+'</b><br>'+rule
 for(let a of monuments.filter(x=>x.id===id)){let b=document.createElement('button');b.textContent='Voir';b.style.float='right';b.onclick=()=>{follow=null;cx=a.x;cz=a.z;span=max(3.1,3.8*cv.clientWidth/cv.clientHeight);$('atlas').close();paint()};row.prepend(b)}
 box.append(row)}
 $('atlas').showModal()
}
let homeNo=0
$('visit').onclick=()=>{
 if(!homes.length)return
 follow=null;let a=homes[homeNo++%homes.length];cx=a.x;cz=a.z;cy=.19;yaw=a.angle+.51;span=max(1.38,1.18*cv.clientWidth/cv.clientHeight);$('atlas').close();paint()
}
let mode=2,board,history=[],score,choice=0,ghost=null,shown=true,hand,selected=0,best=0;
// Réutiliser la projection de la traversée. Le repère du terrain et la
// largeur du plan visé restent identiques quand la perspective s’ouvre.
const dome=seaDome(grainTime,detail39)
dome.visible=false
scene.add(dome)
let viewDepth=0,viewSlope=0
function clearHorizon(){
 if(!dome.visible)return
 dome.visible=false
 viewDepth=viewSlope=0
 scene.fog.near=1e5;scene.fog.far=2e5
 surfUniforms.bow419.value.w=0
}
// Appelé uniquement à la demande du cadrage Horizon. Les matrices sources
// restent complètes même si la vue Relief affiche un sous-ensemble des blocs.
function foregroundRocks({cx,cy,cz}){
 const result=[],matrix=new T.Matrix4(),bounds=new T.Box3()
 for(const batch of world.children){
  if(!batch.isInstancedMesh||!batch.visible||!(/^(Bloc39|Roc-|Menhir|WetRoc|Galet)/).test(batch.name))continue
  const geo=lib[batch.name]||batch.geometry
  if(!geo.boundingBox)geo.computeBoundingBox()
  for(let i=0;i<batch.count;i++){
   batch.getMatrixAt(i,matrix)
   const e=matrix.elements
   if(abs(e[12]-cx)>15||abs(e[14]-cz)>15)continue
   bounds.copy(geo.boundingBox).applyMatrix4(matrix)
   const {min:a,max:b}=bounds
   if(b.y<cy-.12)continue
   const r=.5*max(b.x-a.x,b.z-a.z)
   if(r>.075)result.push({x:(a.x+b.x)*.5,z:(a.z+b.z)*.5,r,h:b.y})
  }
 }
 return result
}
function landscapeCamera(tx,ty,tz,pitch,a,k){
 // Un col au premier plan relève le regard. Le cadrage suit le relief
 // pendant la rotation et le zoom sans traverser le sol.
 const distance=span/max(.12,min(1.34,.9*a))
 const depth=distance/max(.018,k)
 const dx=sin(yaw),dz=cos(yaw)
 let height=ty
 const ground=(x,z)=>max(0,groundAt(x,z)?.H(x,z)??0)
 height=max(height,ground(tx,tz)+.19)
 let lift=0
 const length=min(16,depth*cos(pitch))
 for(let i=1;i<=24;i++){
  const d=length*i/24
  const gap=ground(tx+dx*d,tz+dz*d)+.18-height-d*Math.tan(pitch)
  lift=max(lift,gap*smooth01(i/6))
 }
 ty+=(height-ty+lift)*smooth01(k*2)
 viewDepth=depth;viewSlope=k/depth
 camera.position.set(tx+dx*cos(pitch)*depth,ty+depth*sin(pitch),tz+dz*cos(pitch)*depth)
 camera.lookAt(tx,ty,tz);camera.updateMatrixWorld()
 camera.far=max(160,depth+145)
 focusLens(camera,span,a,depth,k,camera.far)
 dome.visible=true;dome.position.copy(camera.position)
 const color=surfUniforms.horizon419.value.set(.745,.797,.807)
 color.lerp(sunsetLine,blush.value*.82).lerp(nightLine,night.value)
 dome.material.uniforms.atmosphere.value.copy(color)
 dome.material.uniforms.dark.value=night.value
 dome.material.uniforms.overcast.value=min(1,weatherNow.cloud*.7+weatherNow.rain*.48)
 const fog=scene.fog
 fog.color.setRGB(color.x,color.y,color.z,T.SRGBColorSpace)
 fog.near=depth+max(3,span*1.15);fog.far=depth+max(21,span*3.4)
 surfUniforms.bow419.value.w=-1
 surfUniforms.course419.value.set(0,0,fog.near,fog.far)
}
const sunsetLine=new T.Vector3(.94,.703,.57),nightLine=new T.Vector3(.12,.19,.31)
let constructionPitch=null
let overviewSpan=0,yaw=0,angle=.756,span=10,cx=0,cz=0,cy=.46;
const noClosures=[]
let expectedClosures=noClosures
const satisfaction=$('satisfaction')
if(satisfaction){
 satisfaction.value=read('satisfaction','1')
 satisfaction.onchange=()=>save('satisfaction',satisfaction.value)
}
function responseLevel(){return reducedHouse.matches?0:Number(satisfaction?.value||1)}

const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),.029),point=new T.Vector3();
const shafts=sunShafts(T,scene,band58,mapUV,detail39,grainTime)
let preparing=false
function paint(){
 if(preparing||graphicsLost)return
 climateBand(seaRegion.value,weatherNow.storm,reducedHouse.matches,band58.value)
 shafts(!onMap&&!foyer&&!sailing419&&!reducedHouse.matches&&tier34!=='lean',
  weatherNow,night.value,sun,yaw,span)
 const renderStart=perfMeter?performance.now():0
 const still=paused||reducedHouse.matches
 const preview=ghost&&grid.visible&&!seasonMode&&!onMap
 const echo=!preview&&!drop?.closed&&drop?.pulse
 const current=preview?expectedClosures:drop?.closed||echo?.groups
 const occupied=drop&&(clock-drop.start<.96||current?.length&&clock-drop.start<2.8)
 const matching=resonance.frame({
  allowed:campaign&&shown&&grid.visible&&!onMap&&!tour44&&!foyer&&!sailing419&&!departure&&
   !seasonMode&&!choosingHouse&&!treeVisit&&!lens.active&&!nature?.watching&&!campaign.game.ended,
  wait:!preview&&occupied,now:clock,still,level:still?.76:min(1.18,.4+.6*responseLevel()),lee,
  batch:batch33,stamp:stamp33,leaf:leaf33,paint:leafPaint,lean:tier34==='lean',season
 })
 if(!matching)lee.frame(current||noClosures,preview?null:clock-(drop?.start||0),still?(preview?.52:0):responseLevel()*(preview?1:echo?.strength??drop?.festival?.strength??1),still)
 const party=tour44?.village||drop?.village
 celebrateHomes(party,tour44?tour44.elapsed-15.46:clock-(drop?.start||0)-.91,
  still||onMap||preview?0:responseLevel(),!!tour44,
  party&&{yaw:party.heading,width:party.width,aspect:cv.clientWidth/cv.clientHeight,lean:tier34==='lean',soft:$('softFlashes').checked})
 if(onMap){mapView();return}
 const shoresVisible=hasShoals()&&(campaign.pending||departure?.sweeping||grid.visible&&!campaign.game.ended)
 reflections.tick(clock,shoresVisible,paused||reducedHouse.matches)
 banks.tick(clock,shoresVisible&&showBanks,paused)
 cameraDirty34=false
 tick33()
 if(paused&&stillStart)mixAt=-1
 mix31()
 let a=cv.clientWidth/cv.clientHeight;
 // Un battement unique emprunte le véritable réseau de racines, sans
 // lancer le survol de fin ni intervenir sur la progression de l’arbre.
 if(drop?.pulse?.n===6&&islandTree&&!tour44&&!still&&responseLevel()>=.9){
  const roots=islandTree.roots,age=3.16+1.81*(clock-drop.start-1.11)
  if(sapVisible(age))roots.pulse.z=roots.sapWave.value.z=age
 }
 islandTree?.roots.frame(span/max(1,a),tideLight(lightning433.event,lightning433.age,
  reducedHouse.matches||$('softFlashes').checked))
 const sap=islandTree?.roots.sapWave.value
 const active=sap&&sapVisible(sap.z)&&islandTree.roots.texture
 if(active)sapUniforms.sapWave.value.copy(sap)
 else sapUniforms.sapWave.value.z=-10
 sapUniforms.sapMap.value=active||null
 camera.left=-span/2;camera.right=span/2;camera.top=span/(2*a);camera.bottom=-camera.top;
 if(departure){
  const offset=departure.shift*span
  camera.top+=offset;camera.bottom+=offset
 }
 if(reviewFrame){
  const shift=span/cv.clientWidth
  camera.left+=reviewFrame.x*shift;camera.right+=reviewFrame.x*shift
  camera.top+=reviewFrame.y*shift;camera.bottom+=reviewFrame.y*shift
 }
 // La visite ne change jamais le cadrage du plateau ni celui d’un geste en cours.
 let tx=cx,ty=cy,tz=cz
 let pitch=follow?.pitch??(follow?.title==='Grappes de raisin'?.358:angle);
 if(treeVisit){
  const age=(performance.now()-treeVisit.start)/1000
  const k=smooth01(age/1.65)*(1-smooth01((age-5.8)/1.9))
  treeVisit.zoom=k
  document.body.classList.toggle('meetingTree',k>.04)
  const {x,y,z}=treeVisit.at
  tx+=(x-tx)*k;ty+=(y-ty)*k;tz+=(z-tz)*k
  pitch+=(.51-pitch)*k
  const width=span+(min(span,max(3.55,a*4.5))-span)*k
  camera.left=-width/2;camera.right=width/2;camera.top=width/(2*a);camera.bottom=-camera.top
 }
 const distance=board?.free?max(55,span*1.6*max(1,1/a)):55
 camera.far=max(140,distance*2.5)
 sea.scale.setScalar(board?.free?max(2,distance/30):1)
 const perspective=balcony?.active?smooth01((.69-pitch)/.42)*smooth01((23-span/max(1,a))/13):0
 if(perspective>.013)landscapeCamera(tx,ty,tz,pitch,a,perspective)
 else{
  clearHorizon()
  camera.position.set(tx+sin(yaw)*cos(pitch)*distance,ty+distance*sin(pitch),tz+cos(yaw)*cos(pitch)*distance)
  camera.lookAt(tx,ty,tz);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }
 for(const o of relicViews)if(o.parent&&!sailing419){
  if(balcony?.active&&o.parent.visible){o.parent.visible=false;o.userData.hiddenOnWalk=true}
  else if(!balcony?.active&&o.userData.hiddenOnWalk){o.parent.visible=true;delete o.userData.hiddenOnWalk}
 }
 driftMist?.(clock,haze.value+.49*rareSky.cloud,deposits.value.x*(1-weatherNow.rain),tier34,shown||span>16,reducedHouse.matches,!departure&&!sailing419&&!foyer)
 travelModels.face(camera,span/cv.clientWidth,clock,balcony?.active)
 seeds444.tick(clock,camera,cv,yaw,paused||reducedHouse.matches,drop)
 if(campaignRoot&&shown&&!drop&&!ghost&&!trackingHouse&&!fingers.size)observationHint(campaign,nature,camera)
 hud419?.track(span<overviewSpan*.68);atmosphere();prepare34();vista39.value=smooth01((span/max(1,cv.width)-.021)/.021);ren.render(scene,camera)
 perfMeter?.frame(ren.info,profile34.title,paused,undefined,performance.now()-renderStart,requested34==='auto')
 if(campaign&&ghost&&!$('cycleHint').hidden){
  const pt=new T.Vector3(ghost.x,.32,ghost.z).project(camera)
  positionClue(pt)
 }
 wave.render(camera,clock)
 if(photoFocus&&photoTools?.active)(focusPass??=portraitLens(ren)).expose(scene,camera,span)
 if(frost)drawFrost()
 if(drop)drawEffects()
 lens.frame(campaign&&!onMap&&(!drop||ghost)&&!tour44&&!departure&&!nature?.watching&&!sailing419&&!foyer&&!balcony?.active)

}
// Le gain et la lecture du terrain priment. Le détail de pose conserve
// toujours l’indice, même quand aucune place ne reste entre les commandes.
function positionClue(pt){
 const hint=$('cycleHint'),w=hint.offsetWidth,h=hint.offsetHeight
 if(!w||!h)return
 const box=cv.getBoundingClientRect(),x=(pt.x+1)*box.width/2,y=(1-pt.y)*box.height/2
 const dx=max(w/2+6,min(box.width-w/2-6,x))
 const panels=['explainPose','advice','info','reserve','tray','stats','seasonTitle','fieldQuill','wishes','storyButton','giftsBar','vitalToggle','discover','pocket']
  .map(id=>$(id)?.getBoundingClientRect()).filter(r=>r?.width)
 const step=1.6*box.width/span
 const bottom=[y-step,y+step+h].find(b=>b-h>8&&b<box.height-8&&
  !panels.some(r=>dx+w/2+box.left>r.left-5&&dx-w/2+box.left<r.right+5&&
   b+box.top>r.top-5&&b-h+box.top<r.bottom+5))
 hint.style.visibility=bottom===undefined?'hidden':''
 if(bottom!==undefined){hint.style.left=dx+'px';hint.style.top=bottom+'px'}
}
function fit(glide=false){
 const from=glide?[cx,cy,cz,span]:null
 if(frost&&!glide)finishFrost()
 if(drop)drop.frame=null
 if(trackingHouse)unfollowHouse()
 follow=null
 if(campaign&&!onMap){
  const w=cv.clientWidth,h=cv.clientHeight,playing=shown&&!campaign.game.ended
  const guided=playing&&!!campaign.target
  // Tous les points permis restent accessibles. Le guide peut ignorer les
  // rivages encore interdits, même quand ils dépassent de part et d’autre.
  const spots=playing||choosingHouse?targets.map(t=>t.userData):[]
  angle=playing&&constructionPitch!==null?constructionPitch:buildPitch(w,h)
  ;({cx,cy,cz,span}=frameIsland(tileList,spots,reviewFrame?.w||w,reviewFrame?.h||h,yaw,angle,
   {guided,playing,review:!!reviewFrame}))
 }else{
  let X=[],Y=[];for(let t of tileList){X.push(t.x*cos(yaw)-t.z*sin(yaw));let y=-(t.x*sin(yaw)+t.z*cos(yaw))*sin(angle);Y.push(y-1.6,y+(t.f===0?2.36:1.55))}
  let x0=min(...X),x1=max(...X),a=(x0+x1)/2,b=-(min(...Y)+max(...Y))/2/sin(angle)
  cx=a*cos(yaw)+b*sin(yaw);cz=-a*sin(yaw)+b*cos(yaw);cy=0
  span=max(8,x1-x0+6.6,(max(...Y)-min(...Y)+3)*cv.clientWidth/cv.clientHeight)
 }
 overviewSpan=span
 if(glide&&(drop||frost)){
  const motion=drop||frost
  motion.frame={from,to:[cx,cy,cz,span]}
  framePose(motion,min(0,clock-motion.start))
 }
 paint()
}
// Les scénarios de référence du laboratoire gardent le rendu sur bois.
// Une partie classique reprise dans la campagne profite aussi des reflets.
function hasShoals(){
 return !!campaign&&!onMap&&(board?.free||!campaign.developer)
}
let seasonMode=null,frost=null
function finishFrost(){
 if(!frost)return
 framePose(frost,1)
 frost.dispose();frost=null
}
function drawFrost(){
 const t=clock-frost.start
 if(t<frost.duration)frost.render(t/frost.duration)
 if(t>=frost.duration&&(!frost.frame||t>=frost.duration+.8))finishFrost()
}
function seasonChoice(action){
 if(onMap||choosingHouse||campaign.game.ended)return
 if(trackingHouse)unfollowHouse()
 finishPose();finishSeason();hideTreeNotice()
 chapterUI.clearNews()
 seasonMode=null;ghost=null;shown=true
 if(action==='keep'||action==='release'||action?.startsWith('pick')){
  if(action.startsWith('pick'))campaign.act('pick',+action.at(-1))
  else campaign.act(action)
  choice=visualTile(campaign.game.current)
 }else if(action){
  seasonMode=targetsFor(campaign,action)
  if(!seasonMode.spots.length){seasonMode=null;refreshPreview();return}
 }
 guides();ui()
 if(autoFrame)fit();else paint()
}
if($('cycleCancel'))$('cycleCancel').onclick=()=>seasonChoice(null)
function seasonTap(t,same){
 const {kind,from,source}=seasonMode
 if(source){
  seasonMode=targetsFor(campaign,'move',board.get(t.q,t.r))
  ghost=null;refreshPreview();return
 }
 if(!same){ghost=t;refreshPreview();return}
 // act() déplace l’objet du plateau en place. Conserver son ancien
 // relief et la vue avant que draw() ne libère les lots du terrain.
 const origin=from&&tileList.find(v=>v.q===from.q&&v.r===from.r)
 const priorLife=vitality(campaign.game)
 if(!campaign.act(kind,t.q,t.r,...(from?[from.q,from.r]:[]))){
  seasonChoice(null);return
 }
 seasonMode=null
 if(kind==='tide'){submitCampaign(campaign.game.cycle.edits.at(-1));return}
 if(origin||paused||reducedHouse.matches)playSound('shoal',.13)
 let flight
 if(origin&&!paused&&!reducedHouse.matches){
  grid.visible=false
  try{
   paint()
   flight=frostFlight(ren,camera,origin,t,world,sun,sky)
  }finally{grid.visible=true}
 }
 // Les dons et Éclosion ajoutent un terrain sans avancer la file.
 // Le Grand gel, lui, transporte la terre existante avec son propre vol.
 syncCampaign(false,true,null,origin?null:t,priorLife)
 if(flight){frost=flight;frost.start=clock}
 if(autoFrame)fit(!!(flight||drop))
 else paint()
}
function seasonTargets(){
 const {spots,source,kind,from}=seasonMode
 if(from){
  const pos=atCell(from)
  const halo=new T.Mesh(new T.RingGeometry(1.48,1.56,64),new T.MeshBasicMaterial({color:0xbcecff,transparent:true,opacity:.83,depthTest:false,depthWrite:false}))
  halo.rotation.x=-PI/2;halo.position.set(pos.x,.19,pos.z);halo.renderOrder=97;grid.add(halo)
 }
 for(const {q,r,bridge} of spots){
  const t=cell(q,r,0),selected=ghost&&ghost.q===q&&ghost.r===r
  const face=new T.Mesh(new T.CircleGeometry(1.91,6,PI/6),new T.MeshBasicMaterial({visible:false,side:T.DoubleSide}))
  face.rotation.x=-PI/2;face.position.set(t.x,source?.15:0,t.z)
  face.userData=t;targets.push(face);grid.add(face)
  if(selected){
   preview42(t)
   if(kind==='tide'){
    const a=cell(...bridge,0)
    gridMarks('Banc de sable',availableDot,[a],0xffdb87,1)
    const points=Array.from({length:6},(_,i)=>new T.Vector3(a.x+(t.x-a.x)*i/7,.04,a.z+(t.z-a.z)*i/7))
    grid.add(new T.Points(new T.BufferGeometry().setFromPoints(points),new T.PointsMaterial({color:0xffe6ae,size:3,depthTest:false,transparent:true})))
   }
  }else{
   const ring=new T.Mesh(new T.RingGeometry(.24,.34,24),new T.MeshBasicMaterial({color:0xffdc83,depthTest:false,transparent:true,opacity:.94}))
   ring.rotation.x=-PI/2;ring.position.set(t.x,source?.36:.02,t.z)
   ring.renderOrder=98;grid.add(ring)
  }
 }
}
function preview42(t){
 const choice=visualTile(seasonMode?.tile||campaign.game.current)
 const family=(isGorge(campaign.id)?'gorge:':isWind(campaign.id)?'wind:':isOpal(campaign.id)?'opal:':'')+(choice===11?'pasture':keys[choice])
 const estimate=!seasonMode&&campaign.game.preview(t.q,t.r)
 // Dès le Souffle, les marques suivent les affinités durables des voisins.
 // Les points saisonniers restent dans le détail du score.
 const local=estimate?.vitality?.after.cells.get(key(t.q,t.r))
 const edges=local?local.links.filter(l=>l.pts).map(({tile,pts})=>({q:tile.q,r:tile.r,pts})):estimate?.edges||[]
 if(hasShoals()){
  reflections.select(t,family,edges.map(edge=>{
   const other=atCell(edge)
   return {angle:Math.atan2(other.z-t.z,other.x-t.x),pts:edge.pts}
  }),clock)
  return
 }
 const mesh=makeToken(family,lib)
 mesh.position.set(t.x,0,t.z)
 mesh.userData=t
 grid.add(mesh);targets.push(mesh)
 for(const edge of edges){
  const other=atCell(edge),angle=Math.atan2(other.z-t.z,other.x-t.x)
  const mark=new T.Mesh(new T.BoxGeometry(.083,.048,1.51),new T.MeshBasicMaterial({color:edge.pts>0?0x75ffb2:0xff7666}))
  mark.position.set(t.x+1.485*cos(angle),.184,t.z+1.485*sin(angle))
  mark.rotation.y=-angle;grid.add(mark)
 }
}
// Un toucher de la graine rejoue la brise. Le glisser vers la réserve
// conserve la capture du doigt et ne doit pas produire un second geste.
function recallSeed(){
 if(!campaign||!shown||onMap||seasonMode||choosingHouse||campaign.game.ended||campaign.target)return
 if(ghost){ghost=null;refreshPreview()}
 if(resonance.replay()){
  if(lens.active)$('vitalToggle').click()
  paint()
 }
}
function refreshPreview(){
 if(campaign){guides();ui();paint()}
 else draw()
}
// Les repères utilisent des géométries partagées. Seuls les disques de
// sélection et la miniature sont inscrits dans les cibles du toucher.
const futureRim=new T.RingGeometry(1.85,1.91,6,1,PI/6).rotateX(-PI/2)
const futureFill=new T.CircleGeometry(1.85,6,PI/6).rotateX(-PI/2)
const availableRim=new T.RingGeometry(1.82,1.91,6,1,PI/6).rotateX(-PI/2)
const dotShadow=new T.RingGeometry(.117,.165,16).rotateX(-PI/2)
const availableDot=new T.CircleGeometry(.125,16).rotateX(-PI/2)
function gridMarks(name,shape,cells,color,opacity){
 if(!cells.length)return
 const material=new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false})
 const batch=new T.InstancedMesh(shape,material,cells.length)
 batch.name=name
 const matrix=new T.Matrix4()
 cells.forEach(({x,z},i)=>batch.setMatrixAt(i,matrix.makeTranslation(x,-.018,z)))
 batch.renderOrder=1
 grid.add(batch)
 return batch
}
function guides(origin){
 resonance.prepare(campaign?.game,tileList,ghost,campaign&&!onMap&&!campaign.game.ended&&!seasonMode&&!choosingHouse&&!campaign.target)
 expectedClosures=[]
 clear(grid);targets=[];grid.visible=shown;
 if(!ghost)reflections.release(clock,!!origin)
 if(campaign&&(onMap||campaign.game.ended&&!choosingHouse)){
  if(!origin&&hasShoals()&&campaign.pending)banks.refresh(board.legalCells().map(t=>cell(t.q,t.r,0)),clock,false,tileList)
  return
 }
 if(seasonMode){seasonTargets();return}
 const guided=!!campaign?.target||choosingHouse,h=campaign?.run?.house
 const free=[],later=[],shoals=[],wet=hasShoals()
 for(const k of board.mask){
  const [q,r]=parse(k)
  if(!board.isEmpty(q,r)||h&&h.q===q&&h.r===r)continue
  const t=cell(q,r,0)
  const playable=!campaign||campaign.allowed(q,r)
  if(wet&&(choosingHouse?board.canPlace(q,r):playable||campaign.target&&board.canPlace(q,r)))shoals.push(t)
  if(choosingHouse?!campaign.houseSite(q,r):!playable){
   if(!board.free)later.push(t)
   continue
  }
  if(!campaign&&!board.canPlace(q,r))continue
  const active=ghost&&ghost.q===q&&ghost.r===r
  const opacity=active||wet&&showBanks?0:guided?.63:campaign?.16:.19
  const face=new T.Mesh(new T.CircleGeometry(1.91,6,PI/6),new T.MeshBasicMaterial({
   transparent:true,depthWrite:false,opacity,color:guided?0xffcf54:0xffffff,side:T.DoubleSide
  }))
  face.rotation.x=-PI/2;face.position.set(t.x,-.029,t.z)
  face.userData=t;grid.add(face);targets.push(face)
  if(active&&campaign){preview42(t);continue}
  if(campaign&&!guided){free.push(t);continue}
  if(guided){
   const gold=wet
   if(gold)gridMarks('Point du guide',availableDot,[t],0xffc539,1)
   const ring=new T.Mesh(new T.RingGeometry(.39,.46,32),new T.MeshBasicMaterial({color:gold?0xffd351:0xfff9d1,transparent:true,opacity:gold?1:.80}))
   ring.rotation.x=-PI/2;ring.position.set(t.x,.015,t.z);grid.add(ring)
   if(gold&&showBanks)continue
  }
  const pts=[]
  for(let i=0;i<6;i++)pts.push(new T.Vector3(t.x+1.91*cos(PI/6+i*PI/3),active?.18:-.023,t.z+1.91*sin(PI/6+i*PI/3)))
  grid.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({
   color:active||guided?0xffde69:0xe9ffff,transparent:true,opacity:active?1:guided?.58:.76
  })))
 }
 gridMarks('Cases futures',futureFill,later,0x166071,.06)
 gridMarks('Contours futurs',futureRim,later,0xe2ffff,.28)
 if(wet)banks.refresh(shoals,clock,!paused&&!reducedHouse.matches,tileList,origin)
 const drawDots=cells=>{
  const batch=gridMarks('Points de pose',availableDot,cells,0xfffdf1,.82)
  resonance.markers(batch,cells)
  return batch
 }
 if(!wet||!showBanks){
  gridMarks('Contours jouables',availableRim,free,0xf6fff9,.64)
  drawDots(free)
 }else{
  // Les nouveaux points suivent le sable. Leur surface tactile reste active.
  banks.markers(free,cells=>[
   gridMarks('Ombre des points de pose',dotShadow,cells,0x125257,.37),
   drawDots(cells)
  ])
 }
}
// Le ruban suit la chaîne hydrologique du jeu. Sa coordonnée longitudinale
// mesure la distance parcourue depuis la source, y compris dans les coudes.
const rapids=new T.Group(),thaw={value:1}
scene.add(rapids)
// Conserver l’ordre du plateau sur les bords partagés. Une recherche de
// hauteur pour une patte ou un animal ne parcourt que les hexagones proches.
const terrainCells=new Map()
function indexTerrain(){
 terrainCells.clear()
 for(const t of tileList){
  for(let i=floor(t.x-A-.0001);i<=t.x+A+.0001;i++)for(let j=floor(t.z-2.0001);j<=t.z+2.0001;j++){
   const k=i*1024+j
   if(!terrainCells.has(k))terrainCells.set(k,[])
   terrainCells.get(k).push(t)
  }
 }
}
function groundAt(x,z){
 const nearby=terrainCells.get(floor(x)*1024+floor(z))
 if(nearby)for(const t of nearby)if(margin(x-t.x,z-t.z)>=-.00001)return t
}
// Couleur humide et mousse sur la face haute des galets au bord des rapides.
for(const id of ['Roc-01','Roc-02','Roc-03']){
 const g=lib[id].clone(),{color,normal,position}=g.attributes
 for(let i=0;i<color.count;i++){
  const moss=normal.getY(i)>.57&&noise(position.getX(i)*13,position.getZ(i)*13)>.04
  const c=new T.Color().fromBufferAttribute(color,i).multiplyScalar(.59)
  if(moss)c.lerp(rgb('597237'),.75)
  color.setXYZ(i,c.r,c.g,c.b)
 }
 lib['Wet'+id]=g
}
const rainAtSite=(x,z)=>typeof localRain==='function'?localRain(x,z):weatherNow.rain
const runoff=catchment()
function riverRoute(map){
 const catchmentAt=runoff(board)
 clear(rapids)
 for(const body of waterMap.bodies){
  if(body.inlet43||!body.spring)continue
  const cells=body.chain.map(id=>map.get(id)),first=map.get(body.spring),m=first.source
  if(!m)continue
  const path=[]
  function append(x,y,z,r,fall){
   const b=path.at(-1)
   path.push({x,y,z,r,fall,len:b?b.len+hypot(x-b.x,y-b.y,z-b.z):0})
  }
  const {path:descent,height,dx,dz}=springBed(m,first,first.springPoint)
  if(!descent.length)continue
  const head=descent.at(-1)
  // Les pierres prennent appui sur la berge, jamais sur le niveau du jet.
  for(let i=3;i<descent.length;i+=3){
   const {x,y,z,radius}=descent[i]
   const side=rnd(i,16)>.5?1:-1,r=side*(radius+.068)
   const u=x+r*dz,v=z-r*dx,h=height(u,v)
   if(h==null||h<-.03||abs(h-y)>.13)continue
   const size=.49+.47*rnd(i,side)
   obj(m.gorge?'Bloc39Gres':'WetRoc-02',u,h-.068*size,v,size,i*2.4)
   if(i%4===0&&h>.05&&abs(h-y)<.065)obj('Fougere',u,h-.017,v,.85,i)
  }
  for(const a of descent.reverse())append(a.x,a.y,a.z,a.radius,smooth01(hypot(a.x-first.springPoint.x,a.z-first.springPoint.z)/.31))
  first.fallPath=path.slice()
  // L'écume suit le premier ressaut réel de la paroi.
  if(head.y>.32&&body.kind==='river'&&(m.refuge||first.ravine||first.vital?.level>=5)){
   const lip=path.find((p,i)=>i>1&&p.y>.07&&path[i-2].y-p.y>.11&&path[i+1]&&p.y-path[i+1].y<.036)
   if(lip){
    if(m.refuge)m.refuge.falls=lip
    springs.push(lip)
   }
  }
  // Deux blocs ancrés dans le talus masquent la naissance du filet.
  const source=path[0],basin=path.at(-1)
  for(const sign of [-1,1]){
   const offset=sign*(source.r+.048)
   const x=source.x+offset*dz,z=source.z-offset*dx
   const y=height(x,z)
   if(source.y>.11&&y!=null&&abs(source.y-y)<.19)obj(m.gorge?'Bloc39Gres':'WetRoc-02',x,y-.087,z,sign>0?1.21:1.06,sign*1.27)
   const u=basin.x+.29*sign*dz,v=basin.z-.29*sign*dx
   const h=groundAt(u,v)?.H(u,v)
   if(h!=null&&h>-.09&&h<.085)obj('WetRoc-03',u,h-.046,v,.73,sign)
  }
  for(const node of path)node.r*=1+.34*(1-smooth01(node.len/.32))+.23*smooth01(1-(basin.len-node.len)/.46)
  const pool=basin.len; springs.push(basin)
  const exit=body.exit35
  const estuary=cells.at(-1)
  if(exit&&estuary?.ocean){
   closeup35(estuary.ocean,exit.x-.76*exit.dx,.13,exit.z-.76*exit.dz,4.87,Math.atan2(exit.dx,exit.dz)+.21)
  }
  // La chute continue dans la vasque, puis son écume se dissipe sur place.
  if(!cells.length)append(first.x,-.012,first.z,.19,0)
  for(let i=0;i<=(exit?.index??cells.length-1);i++){
   const t=cells[i],arms=t.stream.arms
   const incoming=arms.find(a=>i?a.to===cells[i-1]:a.to.spring)
   const next=t.outlet||cells[i+1]
   const outgoing=arms.find(a=>a.to===next)
   if(t.ravine&&outgoing){
    const p=incoming.points[0]
    closeup35('Le torrent',p.x,.28,p.z,4.27,Math.atan2(outgoing.nx,outgoing.nz)+.08)
   }
   for(let j=incoming.points.length-2;j>=0;j--){
    const {x,z}=incoming.points[j]
    append(x,-.004,z,.52*t.stream.width(x,z),0)
   }
   if(!outgoing)break
   for(let j=1;j<outgoing.points.length;j++){
    const {x,z}=outgoing.points[j],f=j/(outgoing.points.length-1)
    if(t.outlet)append(x,-.004-.027*smooth01((f-.16)/.65),z,.52*t.stream.width(x,z)+.14*f*f,0)
    else append(x,-.004,z,.52*t.stream.width(x,z),0)
   }
  }
  // Un seuil rocheux de temps en temps, hors des ponts et de l'estuaire.
  // Le ruban du courant épouse le haut des pierres puis retombe dans la vasque.
  let nextDrop=pool+1.18+.42*sin(first.x*3+first.z)
  for(let i=descent.length;i<path.length-4;i++){
   const a=path[i]
   if(a.len<nextDrop||path.at(-1).len-a.len<1.6)continue
   const tile=groundAt(a.x,a.z)
   if(!tile?.stream||tile.bridge||tile.berths||tile.channels415.length||margin(a.x-tile.x,a.z-tile.z)<.57)continue
   if(tile.pool&&tile.stream.basin(a.x,a.z)>.08)continue
   if(!tile.ravine&&a.r>.151&&a.len-nextDrop<1.15)continue
   const dx=path[i+1].x-path[i-1].x,dz=path[i+1].z-path[i-1].z,L=hypot(dx,dz)
   if(L<.001)continue
   const phase=sin(a.x*4.2-a.z*1.31)
   const height=.109+.055*phase+(tile.vital?.level>=3?.025:0)
   for(const side of [-1,1]){
    for(let j=0;j<3;j++){
     const sideway=side*(.092+j*.089+.023*phase)
     const along=.105*sin(i*3+j*4+side)+side*.077*phase
     const x=a.x+(dz*sideway+dx*along)/L,z=a.z+(dz*along-dx*sideway)/L
     obj('WetRoc-0'+(1+(j+i)%3),x,-.062,z,.45+.14*j+.21*sin(i+j*3+side),i+side*j)
    }
   }
   for(let j=max(descent.length,i-5);j<=i+6&&j<path.length;j++){
    const p=path[j],s=p.len-a.len
    const lift=smooth01((s+.46)/.4)*(1-smooth01((s+.045)/.23))
    p.y+=height*lift
    p.rapid=smooth01((s+.49)/.38)*(1-smooth01((s-.12)/.5))
    p.r*=1+.34*p.rapid
   }
   nextDrop=a.len+(tile.ravine?1.32+.28*phase:(estuary?.ocean?3.81:4.9)+1.67*phase)
  }
  body.streamPath=path.slice(descent.length-1)
  if(cells.length&&season===2)body.drift415=path.filter(v=>!v.fall&&v.y>-.011)
  let P=[],uv=[],indices=[],flowTime=0
  for(let [i,a] of path.entries()){
   let prev=path[max(0,i-1)],next=path[min(path.length-1,i+1)]
   let vx=next.x-prev.x,vz=next.z-prev.z,k=a.r/max(.01,hypot(vx,vz))
   const segment=a.len-prev.len,grade=max(0,(prev.y-a.y)/max(.001,segment))
   const bed=!a.fall&&groundAt(a.x,a.z)
   if(bed?.stream&&bed.canyon){
    a.rapid=max(a.rapid||0,(.37+.17*sin(7*a.len))*bed.stream.gorge(a.x,a.z)*(1-bed.stream.basin(a.x,a.z)))
   }
   flowTime+=segment/(.48+.38*a.fall+1.6*grade+.45*(a.rapid||0))
   // Le centre reste posé sur le lit lorsque les deux rives sont en dévers.
   for(let side=-1;side<=1;side++){
    const width=k*side*(1+a.fall*(.12*sin(a.len*14+side*2)+.066*cos(a.len*8)))
    const x=a.x+vz*width,z=a.z-vx*width
    P.push(x,side&&a.fall?edgeHeight(height,x,z,a.y):a.y,z)
    uv.push(side,a.len,a.rapid?-a.rapid:a.fall*(1+(m.gorge?.81:.37)*grade),flowTime)
   }
   if(i)for(let n=3*i;n<=3*i+1;n++)indices.push(n-3,n-2,n,n-2,n+1,n)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(P,3))
  geom.setAttribute('flow',new T.Float32BufferAttribute(uv,4));geom.setIndex(indices)
  const freshet=catchmentAt(body.spring,clock)
  motion.push(now=>freshet.tick(now,rainAtSite(m.x,m.z)))
  const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,
   uniforms:{flow:freshet.flow,advance:freshet.advance,sec:grainTime,day:night,melt:thaw,detail39,dusk:blush,warmTint:tint,cloudMix:cloud,pool:{value:pool},reach35:{value:path.at(-1).len},growth:construction},
   vertexShader:`attribute vec4 flow;varying vec4 stream;varying vec2 location;
    void main(){location=position.xz;stream=flow;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:freshWater42+`
    varying vec4 stream;varying vec2 location;
    uniform sampler2D detail39;
    uniform float sec,day,melt,pool,reach35,dusk,cloudMix,flow,advance;uniform vec3 growth,warmTint;
    void main(){
     float x=stream.x,d=stream.y,rapid=max(0.,-stream.z),f=clamp(stream.z,0.,1.),plunge=max(0.,stream.z-1.);
     // Deux échelles de remous entraînées par le courant, plus rapides sur les pentes.
     float run=stream.w-sec-advance;
     vec4 swash=texture2D(detail39,vec2(.18*x,.31*run)+.033*location);
     vec4 mist=texture2D(detail39,vec2(.33*x,.54*run)+.21*swash.rg+.09*location);
     float lane=x+.23*(swash.r-.5)+.095*(mist.g-.5);
     float eddy=.57*swash.r+.43*mist.g;
     float impact=exp(-19.*(d-pool)*(d-pool));
     float curl=sin(19.*run+6.*mist.r+3.1*lane+sin(7.*lane+8.*d));
     float crest=smoothstep(.42,.82,swash.g+.19*curl)*smoothstep(.41,.69,mist.b);
     float foam=smoothstep(.54,.79,eddy+.14*impact)*(.34+.66*mist.b)+.66*crest*f+plunge*(.31+.25*curl+.26*eddy);
     foam+=flow*(.12+.31*crest)*(.37+f+.83*rapid+.54*impact);
     float glint=smoothstep(.68,.95,mist.r)*(.23+.77*swash.g);
     vec3 tone=freshWater(.37+.39*(swash.g-.5),0.);
     tone*=.84+.55*(eddy-.5)+.095*curl*f;
     tone=mix(tone,warmTint,dusk*.16);
     foam+=rapid*(.39+.38*eddy+.27*curl+.48*crest);
     tone=mix(tone,vec3(.78,.89,.83),min(.91,foam*(.54+.64*impact)+.29*glint+.12*impact));
     tone*=1.-.33*cloudMix;
     tone=mix(tone,vec3(.004,.016,.034)+tone*vec3(.047,.094,.145),day);
     float opacity=mix(.105*foam+.041*glint+impact*(.12+.53*foam),.69+.21*foam,f);
     opacity=mix(opacity,.86+.13*crest,rapid);
     float winter=max(.46*f,max(.77*rapid,.55*impact));
     opacity=mix(max(opacity*winter,.19*impact),opacity,melt);
     vec2 offset=abs(location-growth.xy);
     float placed=smoothstep(1.65,1.8,max(offset.x,offset.x*.5+offset.y*.866));
     float alpha=opacity*(1.-smoothstep(.69+.14*flow,.92+.08*flow,abs(lane)))*smoothstep(0.,.16,d)*smoothstep(0.,.75,reach35-d);
     gl_FragColor=vec4(tone,alpha*max(placed,smoothstep(.55,1.2,growth.z)));
     #include <colorspace_fragment>
    }`})
  rapids.add(new T.Mesh(geom,material))
 }
}

// Les triangles du fond ont un ordre constant, même quand les faces d’eau
// changent de nombre. Seuls les tronçons touchés sont interpolés.
let banks36=[],bankStart36=0,bankMode36=-1
function beginBanks36(previous,action){
 const pending=banks36
 banks36=[]
 if(!paused&&!preparing&&bankMode36===mode){
  for(const t of tileList){
   if(!t.bed36||action?.tile===t)continue
   const old=previous.find(v=>v.q===t.q&&v.r===t.r&&v.bed36)
   if(!old)continue
   const a=old.outlet,b=t.outlet
   if(!t.flood43&&t.waterKind===old.waterKind&&t.stream?.signature===old.stream?.signature&&
      t.inlet?.name===old.inlet?.name&&a?.q===b?.q&&a?.r===b?.r&&
      t.near37.filter(n=>n.f===4).length===old.near37.filter(n=>n.f===4).length&&
      t.source?.x===old.source?.x&&t.source?.z===old.source?.z&&!pending.some(x=>x.t===old))continue
   const from=old.bank.geo.attributes,to=t.bank.geo.attributes
   let points=[]
   const origin=action?.tile||t
   for(let j=0;j<t.bed36.length;j++){
    const u=t.bed36[j],v=old.bed36[j]
    for(let k=0;k<9;k+=3){
     const idx=u+k,prev=v+k,src=from.position.array,dest=to.position.array
     const x=dest[idx],z=dest[idx+2],h=dest[idx+1],dist=hypot(x-origin.x,z-origin.z)
     const depth=src[prev+1]-h
     if(abs(depth)<.002||max(h,src[prev+1])>.35)continue
     const edge=margin(x-t.x,z-t.z)
     const w=edge>.16||t.near37.some(n=>n.f===4&&n!==origin&&margin(x-n.x,z-n.z)>-.19)?1:smooth01(edge/.16)
     if(!w)continue
     const wait=.24+min(.66,.049*dist)+(depth>0?0:.05)
     points.push({idx,start:h+depth*w,h,wait,old:from.color.array.slice(prev,prev+3),goal:to.color.array.slice(idx,idx+3)})
    }
   }
   if(points.length)banks36.push({t,to,points,tint:!seasonSource})
  }
 }
 bankMode36=mode;bankStart36=clock
 if(banks36.length)moveBanks36()
}
function moveBanks36(finish=false){
 if(!banks36.length)return
 const dt=finish?3:clock-bankStart36
 for(const {to,points,tint} of banks36){
  for(const {idx,start,h,wait,old,goal} of points){
   const f=smooth01((dt-wait)/.76)
   to.position.array[idx+1]=start+(h-start)*f
   if(tint)for(let c=0;c<3;c++)to.color.array[idx+c]=old[c]+(goal[c]-old[c])*f
  }
  to.position.needsUpdate=to.color.needsUpdate=true
 }
 ren.shadowMap.needsUpdate=true
 if(dt>1.71)banks36=[]
}

// Le plateau conserve le hameau fondateur et ses affinités. Seule sa
// représentation évolue, y compris à la reprise et pendant l’approche.
let islandTree,firstSpring=null,travelTools,nature
const travelModels=travellerScene()
function draw(arrival=false,deferPaint=false,plot=null){
 nature?.invalidate()
 finishFrost()
 hideTreeNotice()
 const prev36=tileList||[]
 if(drop)finishPose()
 if(seasonFade)finishSeason()
 let action=queued;queued=null
 if(action&&hasShoals()&&!paused&&!reducedHouse.matches&&!action.coast){
  action.previousSites=islandTree?.sites
  action.coast=rememberCoast(atCell(action),prev36,world,coastCanvas,mapUV.value,action.bridge&&atCell(action.bridge))
 }
 clear(world);season=$('season').selectedIndex;

 seaRegion.value=isGorge(campaign?.id)?3:isWind(campaign?.id)?2:isOpal(campaign?.id)?1:0
 tileList=[...board.tiles.values()].map(t=>({...cell(t.q,t.r,visualTile(t)),family:t.family,ruin:t.family==='ruins',discovery:t.discovery}));
 const scenery=foyer?foyer.scenery:!onMap&&travelTools
 if(scenery)travelModels.prepare(campaign,tileList,scenery)
 firstSpring=campaign?.game?.queue&&!foyer?.story&&!campaign.game.ended?campaign.game.placements:null
 if(firstSpring===0||firstSpring===1)for(const t of tileList){
  t.dormant=!t.discovery&&((!t.q&&!t.r)||(firstSpring===0&&campaign.game.def.start.some(s=>s.q===t.q&&s.r===t.r)))
 }
 // Étendre le terrain rendu, sans modifier le plateau qui certifie la partie.
 const legend=(!onMap||foyer)&&campaign?.legend
 const garden=legend||plot
 if(garden)tileList.push({...cell(garden.q,garden.r,3),legend:true,chime:campaign.volume.cover==='chime'})
 if(ghost&&!campaign)tileList.push(cell(ghost.q,ghost.r,choice));
 if(isOpal(campaign?.id))for(const t of tileList)t.opal=true
 if(isGorge(campaign?.id))for(const t of tileList)t.gorge=campaign.id
 if(isWind(campaign?.id))for(const t of tileList)t.wind=campaign.id
 islandMaps();resetPlan310();atlasLayer(ink,1536,'#fff')
 indexTerrain()
 for(const [q,r,f,v] of presets[mode]||[])if(v&&f===5)tileList.find(t=>t.q===q&&t.r===r).variety36=v
 if(mode===24||mode===19)for(const t of tileList)if(t.f===5)t.variety36='ble'
 previousFleet=fleet.filter(b=>b.board===board)
 reset33();rows33.length=fleet.length=pollinators.length=hands33.length=birds33.length=0;
 populate();ren.shadowMap.needsUpdate=true;let map=new Map(tileList.map(t=>[key(t.q,t.r),t]));
 dryGround.retain(map)
 map.joints=new Map();connectDistricts(map);farms36(map);shores=outline(map);estuaries35(map);ecology37(map);planSites(map);linkVillages(map);map.ridges41=ridges41(map)
 if(campaign?.game?.board===board&&!onMap&&!foyer)planLandscapes(campaign.game,map,waterMap)
 // Une pousse peut se produire avant le premier tour ou entre deux tours.
 const last=action&&!paused?map.get(key(action.q,action.r)):null
 if(campaign&&firstSpring!==0)prepareRefuges(board,map,last&&!action.offered?action.result.closes:[])
 const life=campaign?.game?.board===board&&!onMap?vitality(campaign.game):null
 if(life){
  const before=last&&(action.result?.vitality?.before||action.priorLife)
  for(const [k,t] of map){
   const now=life.cells.get(k)
   if(!now||t.legend||t.dormant||t.landscape)continue
   const from=before?before.cells.get(k)?.level||0:now.level
   t.vital={...now,priorVigour:before?vigour(before.cells.get(k)):undefined,from,fresh:!!before&&from<now.level,placed:last?{q:last.q,r:last.r}:null}
  }
 }
 const bridge=last&&action.bridge?map.get(key(action.bridge.q,action.bridge.r)):null
 if(!paused&&!preparing&&bankMode36===mode){
  for(const t of tileList)if(t.f===4||t.lagoon37){
   const old=prev36.find(v=>v.q===t.q&&v.r===t.r)
   if(!old)continue
   if(last&&marineSurface(t)&&(old.f===4||old.lagoon37)&&!marineSurface(old))t.flood43=true
   if(t.f===4&&old.bed36&&(!marineSurface(t)||t.flood43))t.oldBed=old
  }
 }
 // Réserver la cascade avant de planter les versants, même si sa tuile
 // d’eau est dessinée après la montagne pendant une pose.
 for(const body of waterMap.bodies)if(body.spring&&!body.inlet43){
  const first=map.get(body.spring),source=map.get(body.peak)
  if(!first||!source||first.inlet)continue
  first.source=source
  first.springPoint={x:first.x+.32*(source.x-first.x),z:first.z+.32*(source.z-first.z),spring:true}
 }
 dryPasses(map.ridges41)
 planRavines(tileList)
 for(const body of waterMap.bodies)if(body.kind==='river'&&!body.inlet43){
  const cells=body.chain.map(id=>map.get(id))
  for(const t of cells){
   const ends=t.near37.filter(n=>n.f===4)
   if(t.springPoint)ends.push(t.springPoint)
   t.stream=streamBed(t,ends,noise)
  }
  carveValleys(cells,tileList)
 }
 for(let t of tileList)if(t!==last&&t!==bridge)terrain(t,map)
 if(last){
  flush()
  const i=world.children.length,aux=live.children.length
  // La plage et la graine de Marée basse partagent le même maillage animé.
  if(bridge){bridge.rim=[];terrain(bridge,map)}
  last.rim=[];terrain(last,map);flush()
  action.tile=last;action.sand=bridge;action.meshes=world.children.slice(i);action.extras=live.children.slice(aux)
 }
 drawDepth(shores.values())
 for(let t of tileList)for(let a of t.animals||[])spawn(a,t)
 for(let m of wheels)m.rotation.z=-clock*.63;for(let m of rotors)m.rotation.z=clock*.83;for(let a of fauna)a.update(clock)
 if(!campaign)$('animals').textContent='Faune · '+fauna.length
 $('water').textContent=[...new Set(waterMap.bodies.map(b=>b.inlet43||KIND_LABEL[b.kind]+(b.kind==='river'&&b.exit35?' → mer':'')))].join(' · ')
 
 flush();riverRoute(map);flush();shadowField.needsUpdate=true;light();buildLife();gather33()
 islandTree?.dispose()
 islandTree=campaign&&memoryTree({campaign,onSchedule,tiles:tileList,mapUV:mapUV.value,detail:detail39,clock,season,night,reduced:reducedHouse.matches,action:last&&!action.offered?action:null})
 if(islandTree){
  theatre.add(islandTree.root)
  motion.push(time=>islandTree.move(time,season,paused,tour44?.ritual?tour44.ritual.age+tour44.elapsed:undefined,rareSky.sap))
  const {x,y,z}=islandTree.origin
  closeup35('Arbre du Souvenir',x,y,z,2.77,.32)
  views.at(-1).pitch=.49
 }
 driftMist=campaign&&!onMap&&!foyer?gatherMist(tileList,theatre):null
 wishViews=campaign&&!onMap?celebrate({theatre,figure,part,block:block38,stone,tiles:tileList,night,breeze,motion,groundAt,rise:riseAt},campaign.wishes):[]
 relicViews=campaign&&!onMap?placeRelics(campaign.markers,{theatre,cell,motion,riseAt,groundAt,wind:gustAt,born:relicBirths,view:()=>({yaw,span,width:cv.clientWidth})}):[]
 lanterns()
 if(campaign&&!onMap&&!foyer&&campaign.game?.queue&&firstSpring!==0){
  const env={tiles:tileList,season,night,weather:weatherNow,figure,person:person38,offset:offset38,part,
   block:block38,job:job38,basket:basket38,path:path38,motion,light:workLight38,rise:riseAt,smooth:smooth01,
   hour:()=>solar,heronAwake:()=>onSchedule('heron'),dusk:sets415[season],working:seasonalClock36,groundAt,stone,lib,batch:batch33,stamp:stamp33,
   painted,fires,widths:widths310,detail:()=>cv.width/span,lean:()=>tier34==='lean',event:()=>passing,
   progress:islandTree?.ratio||0,wishes:campaign.wishes.filter(w=>w.done).length,
   glow(x,y,z,k){
    const glow=new T.Sprite(glowMaterials[0])
    glow.position.set(x,y,z);glow.scale.setScalar(k);theatre.add(glow)
    return glow
   }}
  neighbours(env)
  riverside(env)
  migration(env)
 }
 if(scenery)travelModels.populate(campaign,tileList,scenery,season,theatre,night,cloud,reducedHouse.matches)
 if(legend?.placed)bringHouse(legend,arrival===true)
 else wanderer=null
 if(campaign)$('rover').hidden=!wanderer
 if(last&&!action.offered&&campaign?.game?.cycle?.bud===campaign?.game?.placements)islandTree?.touch(clock)
 if(campaign?.game?.cycle&&!onMap)bloomArt({wishes:wishViews,tiles:tileList,events:campaign.game.cycle.events,theatre,figure,part,block:block38,stone,night,motion,rise:riseAt,clock,season,lib,detail:detail39,reduced:paused||reducedHouse.matches,tree:islandTree,turn:last&&!action.offered?campaign.game.placements:-1,person:person38,feature,weather:weatherNow})
 poolActors34();showWildlife();moveLife(0);guides(action?.tile)
 beginBanks36(prev36,action)
 if(last){beginPose(action,prev36);moveLife(0)}
 if(seasonSource)startSeason();else {tintCrop36();tintLeaves();thaw.value=season===3?0:1}
 mixAt=-1;mix31()
 ui();if(!deferPaint)paint()
}
function read(k,d){try{return JSON.parse(localStorage.getItem('cent-saisons-2.lab.'+k))??d}catch{return d}}
function save(k,d){if(document.body.classList.contains('testing'))return;try{localStorage.setItem('cent-saisons-2.lab.'+k,JSON.stringify(d))}catch{}}
const spec=f=>({family:keys[f],variant:f===11?3:1});
function replay(){
 board=new Board(mask);score=0;lastTurn=null;ledger=[];hand=[1,4,2];
 for(let [q,r,f] of presets[mode])board.place(q,r,spec(f));
 for(let [i,[q,r,f,s,j]] of history.entries()){
 if(!board.canPlace(q,r)||!keys[f])throw Error('Pose invalide');
 const final=i===history.length-1,previous=final?animalsOn(board,s):null
 const result=apply(board,q,r,spec(f),SEASONS[s])
 let turn={q,r,f,s,result,previous,seasonEvents:[],to:null,extra:0}
 score+=result.total
 if(mode===4&&(i+1)%9===0&&i<35){
  turn.to=s+1;turn.seasonEvents=settleSeason(s)
  turn.extra=turn.seasonEvents.reduce((sum,e)=>sum+(e.pts||0),0)
  score+=turn.extra
 }
 ledger.push(turn)
 if(final){lastTurn=turn;if(animatePose)queued=turn}
 if(mode===4){let other=hand.filter((_,k)=>k!==j),v=floor(rnd(i+1,331)*6);while(other.includes(v))v=(v+1)%6;hand[j]=v}}
 if(mode===4){$('season').selectedIndex=min(3,floor(history.length/9));choice=hand[selected]}
 if(board.tiles.size===37&&mode===4){best=max(best,score);save('best3',best)}
 animatePose=false;save(mode,history);ghost=null;draw()
}
function signed(n){return n>0?'+'+n:String(n)}
function ui(){
 document.body.classList.toggle('snowContrast',season===3)
 if(campaign){
  if(onMap)return
  if(departure){
   $('advice').hidden=$('explainPose').hidden=true
   showScore()
   $('reserve').textContent='Île terminée'
   $('label').textContent=campaign.game.placements+' poses'
   return
  }
  if(ghost||!shown||choosingHouse)clearGesture()
  showScore();$('again').hidden=!lastTurn||!!ghost||paused||campaign.game.ended
  $('shoals').hidden=!hasShoals()||campaign.game.ended
  $('shoals').textContent=showBanks?'Masquer les fonds immergés':'Afficher les fonds immergés'
  $('shoals').setAttribute('aria-pressed',String(showBanks))
  const estimate=chapterUI.hud(seasonMode?null:ghost,shown,choosingHouse)
  seasonHUD(campaign,ghost,seasonMode,seasonChoice,choosingHouse)
  const current=$('tray').querySelector('.current')
  if(current&&shown&&!campaign.target&&!seasonMode&&!choosingHouse){
   current.setAttribute('role','button')
   current.tabIndex=0
   current.setAttribute('aria-label',current.title+' · Retrouver les régions de cette graine')
   current.onclick=recallSeed
   current.onkeydown=e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();recallSeed()}
   }
  }
  nature?.updateQuill()
  expectedClosures=!seasonMode&&ghost?estimate?.closes||[]:[]
  lens.update(campaign,estimate,(!campaign.game.ended||campaign.memory)&&!choosingHouse&&!seasonMode,ghost)
  teach(campaign,ghost,shown,choosingHouse,seasonMode,estimate,()=>{ghost=null;refreshPreview()})
  lens.forecast()
  if(campaign.memory)chapterUI.seasonButtons(season)
  travelTools?.hud()
  nature?.hint()
  if(shown&&!ghost&&!choosingHouse&&!dawn415&&!trackingHouse&&!$('dawn415').hidden)firstGesture(campaign,'night')
  return
 }
 const done=board.tiles.size===37,challenge=mode===4;
 $('year36').disabled=challenge;if(challenge)$('year36').checked=false;$('season').disabled=challenge;showScore();$('again').hidden=!lastTurn||!!ghost||paused;
 $('undo').disabled=!history.length;$('place').disabled=!ghost&&!done;$('place').textContent=done?'Rejouer':'Poser';
 $('grid').textContent=shown?'Masquer les cases':'Afficher les cases';
 $('tray').replaceChildren();
 for(let [i,f] of (challenge?hand:keys.map((_,i)=>i)).entries()){
 let b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 46 34">'+icons[f]+'</svg>'+names[f];
 b.className=choice===f?'on':'';b.disabled=done;b.setAttribute('aria-pressed',String(choice===f));
 b.onclick=()=>{if(!shown&&span<6)fit();choice=f;selected=i;shown=true;grid.visible=true;if(ghost)draw();else {ui();paint()}};$('tray').append(b)}
 $('label').textContent=done?'Île terminée · '+score+' pts'+(challenge?' · Record '+best:''):ghost?'Aperçu · '+names[choice]:challenge?'Défi · '+(9-history.length%9)+' poses avant '+(history.length>=27?'la fin':'la saison suivante'):'Atelier libre · '+board.tiles.size+'/37';
 let info=done?'Partie terminée':!shown?'Vue libre':names[choice]+' · Touche une case claire';
 if(ghost){let res=preview(board,ghost.q,ghost.r,spec(choice),SEASONS[season]);info=names[choice]+' · '+signed(res.total)+' pts'+(res.closes.length?' · Région close':'')}
 $('info').textContent=info
}
let preferredSeason=0
function start(reset=false){
 yearMode36=-1
 if(!shown&&mode!==$('preset').selectedIndex)shown=true
 if(mode!==4)preferredSeason=$('season').selectedIndex
 else if($('preset').selectedIndex!==4)$('season').selectedIndex=preferredSeason
 finishPose();preparing=true;fauna=[];tracks=[];mode=$('preset').selectedIndex;save('preset',mode);history=reset?[]:read(mode,[]);best=read('best3',0);selected=0;choice=mode>=10?2:mode===0?0:mode===8?4:(mode===7||mode===9)?5:1;shown=true;yaw=0;
 try{replay()}catch(e){if(!history.length)throw e;history=[];replay()}
 if(demos[mode]&&!history.length){const [q,r,f]=demos[mode];choice=f;ghost={q,r};draw()}
 preparing=false;fit()
}
import {transition} from './game/seasons.js'
import {computeLinks} from './game/paths.js'
import {BALANCE} from './data/balance.js'


const seasonNames=['Printemps','Été','Automne','Hiver']
const reasons={pond:'Étang',veillee:'Veillée',fauna:'Faune',path:'Sentier',freeze:'Gel',green:'Regain',dry:'Prairie sèche'}
let ledger=[],lastTurn=null,queued=null
function animalsOn(b,s){
 if(s===3)for(let t of b.tiles.values())if(t.family==='water')t.frozen=true
 return [...evaluate(b,SEASONS[s]).values()]
}
function settleSeason(s){
 const animals=animalsOn(board,s)
 let events=transition(board,SEASONS[s+1])
 for(let l of computeLinks(board).links){
  let [q,r]=l.cells[floor(l.cells.length/2)].split(',').map(Number)
  events.push({type:'path',pts:BALANCE.points.pathSeason,q,r})
 }
 for(let a of animals)if(!a.noBonus)events.push({type:'fauna',q:a.q,r:a.r,pts:BALANCE.points.faunaSeason})
 return events
}
const lens=vitalityLens(cv,camera,groundAt,()=>{cameraDirty34=true})
function showScore(){
 const value=drop?drop.display:score
 if(campaign&&!onMap){
  const n=campaign.game.thresholds.filter(v=>v<=value).length
  const first=campaign.id===1&&!campaign.memory&&!campaign.data.plays[1]&&!guideHidden(campaign)&&(!campaign.developer||campaign.tutorialTrial)
  const turns=campaign.game.placements
  const stats=$('stats')
  // Garder le centre de la cible pendant le vol des premiers points.
  stats.classList.toggle('beforeScore',first&&(!turns||turns===1&&!value&&!!drop))
  const medals=!first||turns>=2
  stats.textContent=value+' pts'+(medals?'  '+('★'.repeat(n)+'☆'.repeat(3-n)):'')
  stats.setAttribute('aria-label',value+' points'+(medals?' · '+n+' étoiles sur 3':'')+' · Voir le détail')
  return
 }
 $('stats').textContent=value+' pts · '+board.tiles.size+'/37'
}
$('stats').onclick=()=>{
 $('balance').replaceChildren()
 const line=(name,pts,strong=false)=>{
  let p=document.createElement('div'),b=document.createElement('b')
  p.textContent=name;b.textContent=pts;p.append(b)
  if(strong)p.className='subtotal'
  $('balance').append(p)
 }
 if(campaign)lens.report($('balance'),line)
 if(lastTurn){
  let {s,f,result,seasonEvents,to}=lastTurn
  line('Dernière pose · '+names[f],seasonNames[s],true)
  for(let e of result.edges)line(e.label||'Voisinage',signed(e.pts))
  for(let e of result.base)line(e.label,signed(e.pts))
  for(let c of result.closes)line('Région close · '+names[keys.indexOf(c.family)],signed(c.bonus))
  if(to!==null){
   line('Arrivée de la saison',seasonNames[to],true)
   for(let e of seasonEvents)if(e.pts)line(reasons[e.type]||e.type,signed(e.pts))
  }
  line('Total du tour',signed(result.total+lastTurn.extra),true)
 }
 line('Bilan de l’île',score+' pts',true)
 line('Poses et régions',ledger.reduce((v,t)=>v+t.result.total,0))
 if(mode===4||campaign)for(let t of ledger)if(t.to!==null)line('Passage en '+seasonNames[t.to].toLowerCase(),signed(t.extra))
 if(campaign){
  for(const r of campaign.discoveries)if(r.built)line(r.name,signed(r.bonus))
  const next=campaign.game.thresholds.find(value=>value>score)
  if(next)line('Prochaine étoile · facultative','Encore '+(next-score)+' pts',true)
  line('Seuils des étoiles',campaign.game.thresholds.join(' · '),true)
  line('Étoile d’or',campaign.game.goldThreshold)
  line('Record',campaign.data.best[campaign.id]||'—')
  if(campaign.game.cycle&&!campaign.knows('harmony')){
   const h=landscapeGoal(campaign.game)
   line(h.title,h.done?'✓':h.progress+' / '+h.target,true)
   const tip=document.createElement('p')
   tip.textContent='Défi facultatif · '+h.rule
   $('balance').append(tip)
  }
 }
 $('account').showModal();$('account').scrollTop=0
}
let soundEnabled=read('audio3',true),audioCtx,bank={},sources=new Set()
let prepared=false,ambiences,audioBus
let localFoley,airSpace
function hearGesture(id,x,z){
 if(!audioCtx||!soundEnabled||!hasGesture||audioCtx.state!=='running'||document.hidden||
    paused||onMap||foyer||sailing419||tour44||drop||$('memoryFilm')?.open||$('chronicle')?.open)return
 const width=span/max(1,.85*cv.clientWidth/max(1,cv.clientHeight))
 if(width>=7||abs(x-cx)>3||abs(z-cz)>3)return
 localFoley??=closeFoley(audioCtx,audioOutput(),bank,clips)
 localFoley.play(id,x,z,{cx,cz,width,yaw,volume:+$('ambience').value/100})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)localFoley?.stop()})
$('sound').addEventListener('change',()=>{if(!$('sound').checked)localFoley?.stop()})
$('ambience').addEventListener('input',()=>{if(!+$('ambience').value)localFoley?.stop()})
function audioOutput(){
 if(!audioBus){
  audioBus=audioCtx.createDynamicsCompressor()
  audioBus.threshold.value=-5
  audioBus.knee.value=6
  audioBus.ratio.value=8
  audioBus.connect(audioCtx.destination)
 }
 return audioBus
}
// Android peut suspendre le contexte pendant une interruption ou le
// retour au premier plan. Garder les sources et leur position de lecture.
function resumeAudio(){
 if(!hasGesture||document.hidden||!audioCtx)return
 if(audioCtx.state==='suspended'||audioCtx.state==='interrupted')audioCtx.resume().catch(()=>{})
}
function createAudio(){
 const ctx=new AudioContext()
 ctx.addEventListener('statechange',()=>{
  if(document.hidden)return
  if(ctx.state==='running'){mixAt=-1;mix31()}
  else resumeAudio()
 })
 return ctx
}
function unlockSound(){
 if(!soundEnabled||prepared||!window.AudioContext)return
 try{
  audioCtx??=createAudio();prepared=true
  for(let [name,s] of Object.entries(clips)){
   fetch(asset('audio/'+s.file)).then(r=>r.arrayBuffer()).then(buf=>audioCtx.decodeAudioData(buf))
    .then(b=>bank[name]=b).catch(()=>console.warn('Son indisponible',name))
  }
 }catch{}
}
const themes=SEASONS
const musicOrder=rotation(read('music47',[]),state=>save('music47',state))
let scoreMusic,flightScore,seaScore,regionScore,activeTune,seasonLabel,lastMusicSeason=0
const tuneButtons=document.querySelectorAll('[data-tune]')
const playRegions=$('playRegions')
if(playRegions){
 playRegions.checked=read('regionTunes',false)
 playRegions.onchange=()=>{
  save('regionTunes',playRegions.checked)
  if(!playRegions.checked)regionScore?.stop()
 }
 for(const button of tuneButtons)button.onclick=()=>{
  unlock31()
  regionScore?.preview(button.dataset.tune)
 }
 $('settings').addEventListener('close',()=>regionScore?.endPreview())
 $('regionTunes').ontoggle=()=>{if(!$('regionTunes').open)regionScore?.endPreview()}
 $('soundSettings').ontoggle=()=>{if(!$('soundSettings').open)regionScore?.endPreview()}
}
function showTune(track){
 activeTune=track
 opening.preview?.(!!track?.preview)
 for(const button of tuneButtons)button.setAttribute('aria-pressed',String(track?.area===button.dataset.tune))
 if(!track){if(seasonLabel)showMusic(...seasonLabel);return}
 $('trackTitle').textContent=track.area==='gorges'?'Le chant du défilé':track.area==='wind'?'Carte des cimes':track.area==='north'?'Le vent dans les haubans':'Par-delà les brumes'
 $('trackSeason').textContent=track.preview?'Écoute · Région':'Thème régional'
 $('nextMusic').disabled=false
}
function showMusic(title,index,available){
 seasonLabel=[title,index,available]
 if(activeTune||!$('trackTitle'))return
 if(foyer)return opening.titleLabel?.()
 $('trackTitle').textContent=title
 $('trackSeason').textContent=seasonNames[index]
 $('nextMusic').disabled=!available
}
if($('nextMusic'))$('nextMusic').onclick=()=>activeTune?regionScore.stop():scoreMusic?.next()
let mixAt=-1,hasGesture=false
import {sliders as mixControls,identify,volumes,presets as audioPresets} from './campaign/sound-profiles.js'
const profileMenu=$('soundProfile'),mixValues=()=>mixControls.map(id=>+$(id).value)
let settingMix=false
for(const [i,id] of mixControls.entries()){
 const val=audioPresets.balanced[i]
 const slider=$(id)
 const key=id==='music'?'vol31music':'vol33'+id
 slider.value=read(key,id==='ambience'?min(val,read('vol31ambience',val)):val)
 function volume(){ $(id+'Text').textContent=slider.value+' %' }
 volume()
 slider.oninput=()=>{
  volume();save(key,+slider.value)
  if(!settingMix){
   profileMenu.value='custom'
   save('soundProfile','custom')
   save('personalMix',mixValues())
  }
  if(id==='thunderVolume')adjustThunder();if(id==='effectsVolume'&&+slider.value===0)for(let source of sources)source.stop();mixAt=-1;mix31()}
}
profileMenu.value=identify(mixValues(),read('soundProfile',''))
profileMenu.onchange=()=>{
 const values=mixValues()
 if(read('soundProfile','')==='custom'||!read('personalMix',null))save('personalMix',values)
 const next=volumes(profileMenu.value,values,read('personalMix',values))
 settingMix=true
 try{
  mixControls.forEach((id,i)=>{$(id).value=next[i]})
  for(const id of mixControls)$(id).oninput()
  save('soundProfile',profileMenu.value)
 }finally{settingMix=false}
}
const thunderNotes=new Set(),storms=new Map()
$('softFlashes').checked=read('softFlashes',false)
$('softFlashes').onchange=()=>{
 save('softFlashes',$('softFlashes').checked)
 quietSky()
}
function adjustThunder(){
 for(const n of thunderNotes)n.gain.gain.setTargetAtTime(n.level*+$('thunderVolume').value/100,audioCtx.currentTime,.065)
}
function hushThunder(){
 for(const n of thunderNotes){
  n.gain.gain.setTargetAtTime(0,audioCtx.currentTime,.09)
  n.source.stop(audioCtx.currentTime+.43)
 }
 thunderNotes.clear()
}
function quietSky(){
 lightning433.reset()
 hushThunder()
}
function stormClip(name){
 if(!storms.has(name))storms.set(name,fetch(asset('audio/storm/'+name+'.ogg')).then(r=>r.arrayBuffer())
  .then(bytes=>audioCtx.decodeAudioData(bytes)).catch(()=>{storms.delete(name);return null}))
 return storms.get(name)
}
async function thunder(name,hit){
 if(!audioCtx||!hasGesture||!+$('thunderVolume').value)return
 const sceneAtStrike=campaign?.game,when=audioCtx.currentTime
 const buffer=await stormClip(name)
 if(!buffer||audioCtx.currentTime-when>.65||sceneAtStrike!==campaign?.game||
  paused||onMap||document.hidden||tour44||weatherType!=='storm')return
 const source=audioCtx.createBufferSource(),gain=audioCtx.createGain()
 const direction=locate(audioCtx,audioOutput())
 if(hit)direction.aim(Math.tanh(3*((hit.x-cx)*cos(yaw)-(hit.z-cz)*sin(yaw))/span))
 source.buffer=buffer;source.connect(gain);gain.connect(direction.input)
 const level=({near1:.64,near2:.72,mid1:.28,mid2:.38,far1:.16,far2:.21})[name]
 const n={source,gain,level}
 gain.gain.value=level*+$('thunderVolume').value/100
 source.onended=()=>{source.disconnect();gain.disconnect();direction.release();thunderNotes.delete(n)}
 thunderNotes.add(n)
 source.start()
}
function unlock31(){
 hasGesture=true
 if(!audioCtx&&window.AudioContext){
  try{audioCtx=createAudio()}catch{}
 }
 unlockSound()
 resumeAudio()
 mixAt=-1;mix31()
}
document.addEventListener('pointerdown',unlock31)
document.addEventListener('keydown',unlock31)
document.addEventListener('click',()=>{if(!hasGesture||audioCtx?.state!=='running')unlock31()})
window.addEventListener('pageshow',resumeAudio)
window.addEventListener('focus',resumeAudio)
document.addEventListener('visibilitychange',()=>{
 stamp=performance.now()
 if(document.hidden){quietSky();wave.stop();storeHour();ambiences?.pause();flightScore?.update(tour44,0);seaScore?.update(null,0);regionScore?.stop(true);scoreMusic?.update(lastMusicSeason,0,true);for(let src of sources)src.stop()}
 else{resumeAudio();mixAt=-1;mix31()}
})
// Courtes fenêtres espacées, légèrement différentes à chaque passage.
// Les pistes déjà ouvertes restent muettes entre deux fenêtres puis se mettent en pause.
function interval33(time,period,duration,offset,id){
 const cycle=floor((time+offset)/period),phase=(time+offset)-cycle*period
 const local=phase-(cycle===0?0:3*rnd(cycle,id))
 return smooth01(local/1.45)*smooth01((duration-local)/1.95)
}
let ringing=null
function mixLevels(seconds=clock){
 const listeningWidth=span/max(1,.85*cv.clientWidth/max(1,cv.clientHeight))
 const ear=smooth01((10-listeningWidth)/6)
 const wet=weatherNow.rain+(localRain(cx,cz)-weatherNow.rain)*ear,n=night.value,win=season===3
 const volume=paused&&!(stillStart&&campaign)?0:+$('ambience').value/100
 // La vue d’ensemble appartient à toute l’île. Déplacer la caméra ne
 // change ni la brise ni les passages des oiseaux et des grillons.
 if($('memoryFilm')?.open||$('chronicle')?.open)return {sea:0,wind:0,birds:0,[themes[season]]:0}
 if(firstSpring===0&&!onMap&&!sailing419&&!foyer)return {sea:volume*.15,wind:volume*.043,rain:volume*.22*wet,[themes[season]]:+$('music').value/100}
 if(foyer)return {sea:volume*.12,wind:volume*.036,birds:win?0:volume*.10*(1-n)*interval33(seconds,28,8,2,1),[themes[season]]:0}
 if(onMap||sailing419)return {sea:volume*(chapterUI.atlas.travelling?.26:.13),wind:volume*.045,[themes[season]]:+$('music').value/100*.65}
 const gate=(period,duration,offset,k)=>interval33(seconds,period,duration,offset,k)
 const rest=.84+.10*sin(.117*seconds)+.06*cos(.193*seconds)
 const bed=volume*rest
 let green=0
 for(const t of tileList)if([1,3,5,7,10,11].includes(t.f))green++
 const cover=min(1,green*3/max(1,tileList.length))
 const life=win?0:bed*cover*(1-wet)
 const targets={
  birds:life*.14*(1-n)*max(dawn415?.71:0,gate(29,8,2,1)),
  crickets:life*.19*n*max(dawn415?.68:0,gate(34,9,3,2)),
  wind:win?0:bed*max(.058,.17*breeze.value+.08*weatherNow.storm)*(1-.7*wet),
  rain:bed*.22*wet,
  winter_air:win?bed*.13:0,
  stream:0
 }
 // Une seule respiration du vent existant pour tout le massif.
 if(drop?.closed?.some(g=>g.family==='rock')&&!reducedHouse.matches){
  const u=min(1,max(0,(clock-drop.start-.48)/2.34))
  targets[win?'winter_air':'wind']+=bed*.092*sin(PI*u)**2*breeze.value*(1-wet)*min(1,responseLevel())
 }
 const width=listeningWidth
 const music=closeMix({
  tiles:tileList,animals:fauna,springs,cx,cz,width:onMap?Infinity:width,night:n,rain:wet,wind:breeze.value,
  mist:haze.value,ringing:!!ringing,
  winter:win,thaw:thaw.value,center:groundAt(cx,cz)
 },volume,targets)
 const rustle=regionalEar(targets,tileList,{cx,cz,width,night:n,rain:wet,season,time:seconds,
  breeze:breeze.value,centre:groundAt(cx,cz),volume,ringing:!!ringing})
 if(rustle)hearGesture(rustle,cx,cz)
 targets[themes[season]]=+$('music').value/100*(1-.28*n-.14*wet)*music*(1-.26*weatherNow.storm)
 return targets
}
function mix31(){
 if(sailing419&&!onMap)return
 if(!hasGesture||!audioCtx||document.hidden||(!waterMap&&!onMap)||audioCtx.currentTime-mixAt<.09)return
 mixAt=audioCtx.currentTime
 const levels=mixLevels()
 const output=audioOutput()
 airSpace??=acousticSpace(audioCtx,output)
 const outside=onMap||foyer||sailing419||tour44
 const width=span/max(1,.85*cv.clientWidth/max(1,cv.clientHeight))
 const heard=Object.entries(levels).filter(([id])=>id!==themes[season]).map(([,level])=>level)
 const rainWeight=(levels.rain||0)/max(.001,...heard)
 airSpace.update(acoustics(tileList,{x:cx,z:cz,width:outside?Infinity:width,
  season:outside?1:season,snow:outside?0:deposits.value.y,rain:rainWeight*localRain(cx,cz)}))
 if(!outside&&width<6&&rainWeight>.25&&localRain(cx,cz)>.46){
  const spot=groundAt(cx,cz)
  const tick=clock+.9*sin(clock*.37)
  if(spot?.f===2&&tick%9.4<.35)hearGesture('eaves',spot.x,spot.z)
  if((spot?.f===1||spot?.f===10)&&tick%12.3<.35)hearGesture('wetLeaf',spot.x,spot.z)
 }
 ambiences??=ambiencePlayer(audioCtx,airSpace.input,id=>asset('audio/soundtrack/'+id+'.mp3'))
 flightScore??=flightMusic(audioCtx,output,asset('audio/soundtrack/survol.mp3'))
 seaScore??=flightMusic(audioCtx,flightScore.seasons,asset('audio/soundtrack/large.mp3'))
 regionScore??=regionalMusic(audioCtx,seaScore.seasons,
  area=>asset('audio/soundtrack/'+(area==='gorges'?'G0':area==='wind'?'cimes':area==='north'?'nord':'opale')+'.mp3'),showTune)
 scoreMusic??=seasonalMusic(audioCtx,regionScore.seasons,{
  url:id=>asset('audio/soundtrack/'+id+'.mp3'),order:musicOrder,display:showMusic
 })
 const volume=+$('music').value/100
 if(volume&&!onMap&&campaign?.game?.queue.remaining<=1)flightScore.prepare()
 flightScore.update(tour44?.ritual?.age<awakeningTime?null:tour44,volume)
 const area=$('memoryFilm')?.open||$('chronicle')?.open?null:onMap?chapterUI.atlas.region:undefined
 if(onMap&&volume&&area)seaScore.prepare(asset('audio/soundtrack/'+(area==='gorges'?'G0':area==='wind'?'voiles':'large')+'.mp3'))
 seaScore.update(onMap||sailing419?chapterUI.atlas.crossing:null,volume)
 for(const button of tuneButtons)if(button.disabled!==!volume)button.disabled=!volume
 regionScore.update(area,volume*.78,!!(onMap&&chapterUI.atlas.crossing),playRegions?.checked)
 // La rotation des titres ne suit pas les changements de plan du survol.
 if(!onMap&&!tour44)lastMusicSeason=season+(isGorge(campaign?.id)?8:isWind(campaign?.id)?4:0)
 scoreMusic.update(lastMusicSeason,levels[themes[season]])
 delete levels[themes[season]]
 ambiences.update(levels,!onMap&&!foyer?reliefMix(tileList,fauna,springs,cx,cz,span/max(1,cv.clientWidth/cv.clientHeight),yaw,groundAt,birds33):undefined)
}

// Une prise absente reste silencieuse. Les variantes sont des passages de
// terrain distincts du même fichier, tous lus à la vitesse du micro.
const lastTake=new Map(),sowingSounds=new Set()
const sowingClips=new Set(['seed_drop','seed_leaf','rise'])
let lastChime=-1,lastRipple=-1
function playSound(name,volume,delay=0){
 if(!audioCtx||!soundEnabled||document.hidden||audioCtx.state==='closed')return
 const buf=bank[name],clip=clips[name]
 if(!buf||!clip)return
 const effects=+$('effectsVolume').value/100
 volume*=2*effects/(1+effects)
 if(name==='harmonie')volume*=Math.min(1,+$('music').value/45)
 const story=name.startsWith('brinde_')
 const sowing=sowingClips.has(name)
 // Les phases d’une pose se recouvrent brièvement. Garder la place pour
 // le bilan du coup, même si le terrain se lève en même temps.
 if(volume<.001)return
 const active=sources.size-storySounds.size
 if(!story&&name!=='harmonie'&&(active>=5||(sowing?sowingSounds.size>=3:active-sowingSounds.size>=3)))return
 if(name==='shoal'){
  if(audioCtx.currentTime-lastRipple<.19)return
  lastRipple=audioCtx.currentTime
 }
 if(name.startsWith('point')){
  if(audioCtx.currentTime-lastChime<.24)return
  lastChime=audioCtx.currentTime
 }
 const g=audioCtx.createGain(),node=audioCtx.createBufferSource()
 node.buffer=buf
 g.gain.value=volume
 g.connect(audioOutput());node.connect(g)
 if(sowing)sowingSounds.add(node)
 if(story)storySounds.set(node,g)
 if(name==='brinde_chime')ringing=node
 sources.add(node)
 node.onended=()=>{
  // En mode animations réduites, aucune image suivante ne relance le mix.
  if(ringing===node){ringing=null;mixAt=-1;mix31()}
  sources.delete(node);storySounds.delete(node);sowingSounds.delete(node);node.disconnect();g.disconnect()
 }
 const when=audioCtx.currentTime+delay
 if(clip.variants>1){
  const n=clip.variants,last=lastTake.get(name)
  const index=last===undefined?floor(Math.random()*n):(last+1+floor(Math.random()*(n-1)))%n
  lastTake.set(name,index)
  const length=clip.duration/n
  node.start(when,index*length,length)
 }else node.start(when)
}
$('sound').checked=soundEnabled
$('sound').onchange=()=>{
 soundEnabled=$('sound').checked;save('audio3',soundEnabled)
 if(soundEnabled){unlockSound();playSound('point_1',.3)}
 else for(let node of sources)node.stop()
}
$('vibrate').checked=read('vibrate3',false)
$('vibrate').onchange=()=>save('vibrate3',$('vibrate').checked)
if(!navigator.vibrate)$('vibrate').parentNode.hidden=true

const overlay=$('effects'),paintFX=overlay.getContext('2d')
const streamPulse={value:new T.Vector3(0,0,0)},construction={value:new T.Vector3(0,0,4)}
// Les géométries restent partagées. Seules les couleurs des facettes changent.
const canopies=new Map()
const bark=['583f30','654632','cabda1','6b4832','70442b'].map(rgb)
for(const [id,g] of Object.entries(lib)){
 if(!/^(Bois35|Sakura|Pommier|Peuplier|Saule|Sapin-|Birch|Oak|Haie|Fougere)/.test(id))continue
 const attr=g.attributes.color,base=attr.array,normal=g.attributes.normal
 const tones=[base.slice(),base.slice(),base.slice(),base.slice()]
 const delay=new Float32Array(attr.count)
 const species=id.split('#')[0],pine=evergreen35.test(id)||species==='Sapin-01'||species==='Sapin-02',gold=/Birch|Saule|Peuplier|03/.test(id)
 for(let i=0;i<attr.count;i+=3){
  let c=new T.Color().fromArray(base,3*i)
  if(bark.some(b=>abs(b.r-c.r)+abs(b.g-c.g)+abs(b.b-c.b)<.00001))continue
  let ny=normal.getY(i),l=.48+.68*sqrt(c.g)+.12*ny
  let bright=gold||species==='Pommier'
  let summer=pine?c.clone().multiplyScalar(.92):rgb(bright?'82a338':species==='Oak'?'4b8338':'609641').clone().multiplyScalar(l)
  let autumn=pine?c.clone().multiplyScalar(.85):rgb(gold?'dbb53b':species==='Sakura'?'b64032':species==='Oak'?'ba692d':'c59343').clone().multiplyScalar(l)
  let wood=woods35[species.slice(6)]
  if(wood){
   summer=rgb(wood[5]).clone().multiplyScalar(l*(.64+.62*c.g))
   autumn=rgb(wood[6]).clone().multiplyScalar(l*(.60+.62*c.g))

  }
  const snow=species==='Bois35PinMaritimeOpale'?.04+.82*smooth01((ny-.36)*1.9):.09+.87*smooth01((ny+.32)*.92)
  let winter=(pine?c.clone():rgb('607471').clone()).lerp(rgb('edf6ff'),snow)
  for(let j=i;j<i+3;j++){
   summer.toArray(tones[1],3*j);autumn.toArray(tones[2],3*j);winter.toArray(tones[3],3*j)
   delay[j]=.53-.31*ny+.19*rnd(i,62)
  }
 }
 canopies.set(id,{attr,tones,delay})
}
function tintLeaves(prior=null,time=4){
 for(const l of larch35){
  let target=season===3?0:1,from=prior?.needles??target
  let size=from+(target-from)*smooth01((time-.54)/2.29)
  if(size===l.size)continue
  l.size=size
  const colors=canopies.get(l.name).tones[0],arr=l.pos.array,base=l.base
  for(let i=0;i<arr.length;i+=3){
   if(colors[i+1]<.28)continue
   arr[i]=base[i]*size;arr[i+2]=base[i+2]*size
  }
  l.pos.needsUpdate=true
 }
 for(const [id,{attr,tones,delay}] of canopies){
  let next=tones[season],old=prior?.get(id),data=attr.array
  if(!old||time>=3.5)data.set(next)
  else for(let j=0;j<delay.length;j+=3){
   let u=smooth01((time-delay[j])/2.16)
   for(let i=j*3;i<j*3+9;i++)data[i]=old[i]+(next[i]-old[i])*u
  }
  attr.needsUpdate=true
 }
}
let seasonSource=null,seasonFade=null
const seasonalName=/^(Lessive91|Lichen87|Gerbe87|Cagette36|Ruche37|Balcon310|Treille310|Touffe39|Corolles39|Nenuphar37|Fruits37|Pommes37|BruyereRose37|BruyereViolette37|Ajonc37|Massette37|Wheat|Moisson|Semis|Fleurs|Boutons|Bouquet|Roseaux|Jardin|Champignon)/
function lightSnapshot(){
 return {light:sun.color.clone(),sky:sky.color.clone(),pos:sun.position.clone(),strength:sun.intensity,
  night:night.value,skyStrength:sky.intensity,side:sunSide.value,tint:tint.value.clone(),blush:blush.value,
  groundLight:sky.groundColor.clone()}
}
function takeSeasonSnapshot(){
 moveBanks36(true)
 finishPose()
 const cuts=new Map()
 for(const m of world.children)if(m.material===straw){
  let positions=m.instanceMatrix.array
  for(let i=0;i<m.count;i++)cuts.set(cid(positions[i*16+12],positions[i*16+14]),m.instanceColor.getX(i))
 }
 const cropStates=cropSnapshot36();let waterState=thaw.value,sourceLight=lightSnapshot();let leaves=new Map([...canopies].map(([id,m])=>[id,m.attr.array.slice()]))
 leaves.needles=larch35[0].size
 let ground=new Map(),old=[]
 for(let t of tileList){
  let b=t.bank
  if(b?.geo)ground.set(key(t.q,t.r),b.geo.attributes.color.array.slice(b.start,b.end))
 }
 for(let m of world.children)if(m.isInstancedMesh&&seasonalName.test(m.name))
  old.push({name:m.name,geometry:m.geometry,material:m.material,grain:m.instanceColor?.array.slice(),array:m.instanceMatrix.array.slice()})
 finishSeason()
 seasonSource={season,cuts,cropStates,waterState,leaves,ground,old,...sourceLight}
}
function startSeason(){
 const source=seasonSource;seasonSource=null
 let fade=seasonFade={source,start:clock,ground:[],flora:[],cut:[]}
 for(const m of world.children)if(m.material===straw){
  const pos=m.instanceMatrix.array
  for(let i=0;i<m.count;i++){
   const val=source.cuts.get(cid(pos[i*16+12],pos[i*16+14]))
   if(val<.999)fade.cut.push({attr:m.instanceColor,i,val})
  }
 }
 // Les couleurs changent sur chaque triangle du sol, sans image figée.
 for(let t of tileList){
  let b=t.bank,prior=source.ground.get(key(t.q,t.r))
  if(!prior||prior.length!==b.end-b.start)continue
  const attr=b.geo.attributes.color,xyz=b.geo.attributes.position.array
  let target=attr.array.slice(b.start,b.end),delay=new Float32Array(target.length/9)
  for(let i=0;i<delay.length;i++)delay[i]=max(t===drop?.tile ? .92 : 0,frontAt(xyz[b.start+i*9],xyz[b.start+i*9+2]))
  fade.ground.push({prior,target,attr,start:b.start,delay})
 }
 let known=new Set(),tiles=new Set(drop?.objects||[])
 let signature=(id,arr,i)=>id+'@'+Math.round(arr[i+12]*900)+','+Math.round(arr[i+14]*900)
 for(let entry of source.old)for(let i=0;i<entry.array.length;i+=16)known.add(signature(entry.name,entry.array,i))
 const retained=new Set()
 for(let m of world.children)if(m.isInstancedMesh&&seasonalName.test(m.name)){
  const src=m.instanceMatrix.array.slice(),delays=new Float32Array(m.count)
  for(let i=0;i<m.count;i++){
   let k=signature(m.name,src,i*16);retained.add(k)
   const x=src[i*16+12],z=src[i*16+14]
   delays[i]=known.has(k)?-2:frontAt(x,z)
   if(delays[i]>=0&&source.season===3&&season===0&&/^(Bouquet|Corolles39|Fleurs|Boutons)/.test(m.name))
    delays[i]+=.31+.23*noise(x,z)
  }
  if(!tiles.has(m))fade.flora.push({m,src,delays,old:false})
 }
 for(let entry of source.old){
  const keep=[]
  for(let i=0;i<entry.array.length;i+=16){
   let x=entry.array[i+12],z=entry.array[i+14]
   if(!retained.has(signature(entry.name,entry.array,i))&&(!drop||margin(x-drop.center.x,z-drop.center.z)<0))keep.push(i)
  }
  if(!keep.length)continue
  const m=new T.InstancedMesh(entry.geometry,entry.material,keep.length)
  m.receiveShadow=true;m.frustumCulled=false;m.castShadow=!entry.name.startsWith('Bouquet')
  if(entry.grain){
   const scales=new Float32Array(keep.length*3).fill(1)
   keep.forEach((v,i)=>scales[3*i]=entry.grain[3*v/16])
   m.instanceColor=new T.InstancedBufferAttribute(scales,3)
  }
  const src=new Float32Array(16*keep.length),delays=new Float32Array(keep.length)
  keep.forEach((v,i)=>{
   src.set(entry.array.subarray(v,v+16),i*16)
   delays[i]=frontAt(src[i*16+12],src[i*16+14])
  })
  scene.add(m);fade.flora.push({m,src,delays,old:true})
 }
 fade.goal=lightSnapshot()
 moveSeason()
}
function frontAt(x,z){
 const delay=.046*x+.054*z
 return .91+(hasShoals()?max(-.66,min(.66,delay)):delay)+.19*sin(.85*x-.78*z)+.045*cos(6*x+z)
}
function blendSky(a,b,f) {
  sunSide.value=a.side+(b.side-a.side)*f
  blush.value=a.blush+(b.blush-a.blush)*f
  tint.value.lerpColors(a.tint,b.tint,f)
  sky.groundColor.lerpColors(a.groundLight,b.groundLight,f)
  sun.color.lerpColors(a.light,b.light,f);sky.color.lerpColors(a.sky,b.sky,f)
  sun.position.lerpVectors(a.pos,b.pos,f);sun.intensity=a.strength+f*(b.strength-a.strength)
  sky.intensity=a.skyStrength+f*(b.skyStrength-a.skyStrength)
  night.value=a.night+f*(b.night-a.night);lampPower.value=night.value*lamps.value
 }
function moveSeason(done=false){
 let fade=seasonFade,t=done?5:clock-fade.start
 for(const {attr,i,val} of fade.cut){
  const v=smooth01((t-.52)/2.13)
  attr.setX(i,val+(1-val)*v);attr.needsUpdate=true
 }
 tintLeaves(fade.source.leaves,t);tintCrop36(fade.source.cropStates,t)
 thaw.value=fade.source.waterState+((season===3?0:1)-fade.source.waterState)*smooth01(t/2.5)
 if(fade.source.season===3&&season===0)deposits.value.y=min(deposits.value.y,1-thaw.value)
 for(let {target,prior,attr,start,delay} of fade.ground){
  for(let j=0;j<delay.length;j++){
   let f=smooth01((t-delay[j]+.44)/1.52)
   for(let i=j*9;i<j*9+9;i++)attr.array[i+start]=prior[i]+(target[i]-prior[i])*f
  }
  attr.needsUpdate=true
 }
 for(let {m,src,delays,old} of fade.flora){
  let dest=m.instanceMatrix.array
  for(let i=0;i<m.count;i++){
   let h=smooth01((t-delays[i]+(old?.35:.08))/.99)
   let g=max(.0001,old?1-h:h)
   for(let j=0;j<16;j++)dest[16*i+j]=src[16*i+j]*(j<12?g:1)
  }
  m.instanceMatrix.needsUpdate=true
 }
 blendSky(fade.source,fade.goal,smooth01(t/2.5))
 ren.shadowMap.needsUpdate=true
 if(t>=3.55){
  for(let {m,old,src} of fade.flora){
   if(old){scene.remove(m);m.dispose()}
   else{m.instanceMatrix.array.set(src);m.instanceMatrix.needsUpdate=true}
  }
  seasonFade=null;shadowTime=-1;light()
 }
}
function finishSeason(){wave.stop();if(seasonFade)moveSeason(true)}
function planGrowth(a,previous){
 let {tile:t,center}=a
 function record(b,i,delay,duration,y0,color=null){
  let attr=b.geo.attributes
  const pos=attr.position.array,colors=attr.color.array
  a.ground.push({attr,i,delay,duration,y0,y:pos[i+1],color,target:color?colors.slice(i,i+3):null})
 }
 if(!reducedHouse.matches&&(firstSpring===1||firstSpring===2)){
  // La teinte revient depuis les racines sur les mêmes triangles.
  for(const old of previous){
   if(!old.dormant||!old.grove||!old.bank?.faces)continue
   const next=tileList.find(v=>v.grove)
   if(!next?.bank.faces||next.bank.faces.length!==old.bank.faces.length)continue
   const b=next.bank,xyz=b.geo.attributes.position.array
   const before=old.bank.geo.attributes.color.array
   for(let j=0;j<b.faces.length;j++){
    const start=b.faces[j],prev=old.bank.faces[j]
    const x=xyz[start],z=xyz[start+2]
    if(xyz[start+1]<.058||margin(x,z)<.06)continue
    const delay=.09+.26*hypot(x-old.grove.x,z-old.grove.z)
    for(let k=0;k<9;k+=3)record(b,start+k,delay,.68,xyz[start+k+1],before.subarray(prev+k,prev+k+3))
   }
  }
 }
 if(t.f===0){
  const neighbors=previous.filter(m=>m.f===0&&hypot(m.x-t.x,m.z-t.z)<3.5&&(m.q!==t.q||m.r!==t.r))
  for(const m of tileList){
   if(m!==t&&!neighbors.some(n=>m.q===n.q&&m.r===n.r))continue
   const b=m.bank,xyz=b.geo.attributes.position.array
   for(let i=b.start;i<b.end;i+=3){
    const x=xyz[i],y=xyz[i+1],z=xyz[i+2],d=hypot(x-t.x,z-t.z)
    if(y<=.12||d>2.65)continue
    let base=.12
    for(const n of neighbors){
     if(hypot(x-n.x,z-n.z)<2.13)base=max(base,n.H(x,z))
    }
    const change=smooth01((2.65-d)/.63)
    if(y>base+.005)record(b,i,.245+.16*smooth01(d/2),.53,y-(y-base)*change)
   }
  }
 }
 if(t.f===4){
  const b=t.bank,xyz=b.geo.attributes.position.array
  const stream=waterMap.get(key(t.q,t.r)),idx=stream.chain.indexOf(key(t.q,t.r))
  const previous=idx>0?atCell(stream.cells[idx-1]):null,next=idx>=0&&idx<stream.cells.length-1?atCell(stream.cells[idx+1]):null
  let nearRock=tileList.find(v=>v.f===0&&hypot(v.x-t.x,v.z-t.z)<3.5)
  let src=previous||nearRock||tileList.find(v=>v!==t&&v.f===4&&hypot(v.x-t.x,v.z-t.z)<3.5)
  let dx=(next?.x??t.x)-(src?.x??t.x),dz=(next?.z??t.z)-(src?.z??t.z),len=hypot(dx,dz)||1
  let green=rgb(ground[seasonSource?.season??season][1])
  for(let i=b.start;i<b.end;i+=3){
   let x=xyz[i],y=xyz[i+1],z=xyz[i+2]
   if(y>.125||abs(y+.008)<.00001||t.water(x,z)>.14)continue
   let f=(src||next) ? .5+((x-t.x)*dx+(z-t.z)*dz)/(3.56*len):hypot(x-t.x,z-t.z)*.74
   let station=max(0,min(1,f+.055*noise(x*5,z*5)))
   let delay=.19+1.14*station
   if(next)delay=min(delay,.19+31*(1-station)**2)
   if(t.water(x,z)>-.17)delay+=.075
   let initial=max(y,shoreLevel(t,x,z,.12+.09*noise(x*1.6,z*1.6)))
   if(initial>y+.001)record(b,i,delay,.41,initial,[green.r,green.g,green.b])
  }
 }
 // On révèle le tronçon depuis son raccord. Les voies déjà là sont conservées.
 for(let other of tileList){
  if(other!==t&&!other.roads?.includes(t))continue
  const b=other.bank,arr=b.geo.attributes.position.array
  for(let road of b.roads){
   let linked=other!==t
   if(linked&&hypot(road.last.x-t.x,road.last.z-t.z)>2.1)continue
   let fromEdge=!linked&&hypot(road.last.x-t.x,road.last.z-t.z)>1.38
   let count=(road.end-road.start)/18
   for(let i=road.start;i<road.end;i+=18){
    let u=(i-road.start)/18/count
    for(let j=0;j<6;j++){
     let f=u+(j===2||j===4||j===5?1/count:0)
     let delay=linked?.88+.29*f:fromEdge?1.12+.36*(1-f):1.17+.42*f
     record(b,i+3*j,delay,.155,arr[i+3*j+1]-.075)
    }
   }
  }
 }
}
function moveGround(a,time){
 let changed=new Set()
 for(let v of a.ground){
  if(v.done)continue
  let {attr,i,delay,duration,y0,y,color,target}=v,f=smooth01((time-delay)/duration)
  attr.position.array[i+1]=y0+(y-y0)*f
  if(color)for(let j=0;j<3;j++)attr.color.array[i+j]=color[j]+(target[j]-color[j])*f
  if(f===1)v.done=true
  changed.add(attr)
 }
 for(let attr of changed){attr.position.needsUpdate=true;attr.color.needsUpdate=true}
}

const atCell=t=>({x:D*(t.q+t.r/2),z:3*t.r})
const gold='#ffdc87',ice='#a4eaff',good='#a9f3c7',bad='#ffab99'

function beginPose(action,prior){
 perfMeter?.animation()
 let {q,r,f,tile,result,meshes,seasonEvents,to,extra,previous}=action
 const center=atCell(action),wet=f===4
 const a=drop={start:clock,tile,center,wet,objects:meshes,extras:action.extras,
  sand:action.sand,display:action.offered?score:score-result.total-extra,items:[],sounds:[],flights:[],growing:[],duration:2.08,
  ground:[],spawned:[],wave:[],paid:0,impact:false}
 if(action.piece){
  a.piece=action.piece;delete action.piece
  scene.add(a.piece)
 }
 if(hasShoals()&&!reducedHouse.matches){
  a.surge=raiseCoast(tile,tileList,action.coast,world,!!seasonSource,a.sand)
  if(a.surge){
   if(!action.offered&&campaign.id===1&&firstSpring===1&&campaign.target&&!campaign.data.plays[1]){
    a.firstSeed=true
   }
   if(!tile.legend){
    a.launch=clock
    a.start+=a.firstSeed?firstDrift:.21
    if(departure?.fromPose)departure.start=a.start
    a.hand=action.seedOrigin??handPosition()
    seeds444.plant(center,f,clock,a.hand)
   }
   banks.launch(a.start,tile,a.surge,tile.legend?0:touchWater)
   a.roots=anchoring(tile,islandTree,night,detail39)
   if(a.roots)world.add(a.roots.mesh)
  }
 }
 planGrowth(a,prior)
 function item(kind,position,start,life,props={}){
  a.items.push({kind,...position,start,life,...props});a.duration=max(a.duration,start+life)
 }
 function sound(name,time,vol){a.sounds.push({name,time,vol})}
 function label(pos,text,color,start,y=0,big=false,life=1.04){
  item('text',pos,start,life,{text,color,y,big})
 }
 function flight(pos,pts,start,color){
  if(!pts)return
  a.flights.push({...pos,pts,start,color,paid:false})
  a.duration=max(a.duration,start+.91)
 }
 // Instance matrices are restored byte for byte, including on interruption.
 // Les bâtiments reviennent depuis l’arbre. Ils poussent à leur place,
 // sans suivre le soulèvement de la nouvelle terre.
 const returning=firstSpring===2&&islandTree&&!reducedHouse.matches&&prior.some(v=>v.grove&&v.dormant)
 const sprouting=returning?world.children.filter(m=>m.isInstancedMesh&&!meshes.includes(m)):[]
 for(let m of [...meshes,...sprouting])if(m.isInstancedMesh){
  const original=m.instanceMatrix.array.slice(),delays=[],restored=sprouting.includes(m)
  const crop=/^Culture36/.test(m.name)
  const tree=/Oak|Bois35|Sakura|Pommier|Peuplier|Saule|Sapin|Meleze|Rust|Birch|Snow|Honey|Couronne/.test(m.name)
  const flower=m.name.startsWith('Bouquet')||m.name.startsWith('Corolles39Ouvertes')
  for(let i=0;i<m.count;i++){
   let x=original[i*16+12],z=original[i*16+14]
   let distance=hypot(x-center.x,z-center.z)
   const wave=(x-center.x)*.83+(z-center.z)*.54+.12*sin(x*5+z*2)
   let wait=m.name==='Tablier'?1.17:crop?.64+.69*smooth01((wave+1.65)/3.3):tree?.76+min(1,distance/2)*.34+.16*rnd(i,9):flower?.88+distance*.21:.79+.12*min(2,distance)+.095*rnd(i,9)
   // Garder les fleurs sous la neige jusqu'au passage du dégel local.
   if(seasonSource?.season===3&&seasonalName.test(m.name))
    wait=max(wait,min(1.48,.46+frontAt(x,z)))
   if(a.surge)wait=max(wait,.64+.63*a.surge.along(x,z)+.06*rnd(i,17))
   if(restored){
    const d=hypot(x-islandTree.origin.x,z-islandTree.origin.z)
    wait=margin(x,z)>-.04&&!/^Roc-|^WetRoc/.test(m.name)?.19+.28*d:-2
   }
   delays.push(wait)
  }
  m.frustumCulled=false;a.growing.push({m,original,delays,crop,tree,flower})
 }
 // Temporary bank along the real tile silhouette, removed at impact.
 const rim=tile.rim,verts=[],colors=[]
 for(let i=0;i<rim.length;i++){
  const p=rim[i],q=rim[(i+1)%rim.length]
  for(let v of [p,q,[q[0],-.9,q[2]],p,[q[0],-.9,q[2]],[p[0],-.9,p[2]]]){
   verts.push(v[0],f===0?min(.12,v[1]):v[1],v[2]);let c=rgb(v[1]<-.6?'654637':i%3?'a8875c':'ad9164')
   colors.push(c.r,c.g,c.b)
  }
 }
 a.rim=new T.Mesh(geometry(verts,colors),solid);world.add(a.rim)
 for(let m of a.extras)m.visible=false
 if(!a.surge&&!result?.closes?.length){
  item('dust',center,.22,.85,{color:wet?ice:season===3?'#effbff':'#f6deb1'})
  item('ring',center,.22,.75,{color:wet?ice:'#fff1c7',radius:1.75})
 }
 const terrain=f===11?'pasture':keys[f]
 const [impact,weight]=landingSound(terrain,season)
 if(tile.legend){
  sound('rise',.18,.09)
 }else if(a.surge){
  sound('seed_drop',touchWater-.055,.22)
  sound('seed_leaf',touchWater+.17,.115)
  sound('rise',touchWater+.2,.105)
  sound(impact,.67,weight)
 }else{
  sound(impact,.205,weight)
  if(impact!=='tile_bounce')sound(wet?'rise':'tile_bounce',.305,wet?.105:.13)
 }
 if(!reducedHouse.matches){
  for(const m of world.children){
   const indices=m.userData.unfold
   if(!indices||a.objects.includes(m)||a.growing.some(g=>g.m===m))continue
   const original=m.instanceMatrix.array.slice(),delays=new Float32Array(m.count).fill(-2)
   for(const i of indices){
    const x=original[i*16+12],z=original[i*16+14]
    delays[i]=.79+.33*rnd(i,84)+.14*sin(x+.6*z)
   }
   m.frustumCulled=false
   a.growing.push({m,original,delays,unfold:indices})
  }
 }
 // Une terre offerte ne rejoue ni le décompte ni les récompenses du dernier tour.
 if(action.offered){tickPose();return}
 a.pulse=response(result.vitality,action)
 if(a.pulse){
  const n=a.pulse.n
  a.duration=max(a.duration,n===6?3.5:n>=3?3.13:2.79)
  if(!reducedHouse.matches){
   if(n>=5)islandTree?.touch(clock+.91)
   if(!result.closes.length)a.gust=lifeGust({pulse:a.pulse,tiles:tileList,season,
    batch:batch33,leaf:leaf33,paint:leafPaint,stamp:stamp33,color:rgb,lean:tier34==='lean'})
  }
 }
 if(!a.pulse&&!result.closes.length&&result.total>0)item('stars',center,a.surge?1.08:.26,.9,{count:7,color:gold})
 if(result.total<0)sound('point_bad',.39,.4)
 // La réponse des rives prend le relais du bois. Ne jamais superposer
 // deux cadences de fin, même pour plusieurs régions sur une seule pose.
 const links=result.edges.filter(e=>e.pts>0).length
 const level=Number(satisfaction?.value||1)
 const chorus=result.closes.length>0
 if(a.pulse?.n===6){
  if(!action.replay)sound('harmonie',1.14,.28*min(1,level))
 }else if(a.pulse&&!chorus&&!action.discovery){
  const n=a.pulse.n
  const reply=n===2?'bois':n>=4?'rives':growthAnswer(result.vitality,action,terrain,season)
  sound(reply,1.07,(.075+.027*n)*level)
 }else if(!chorus&&!action.discovery&&result.total>=3){
  if(links>1)sound('bois',a.surge?.94:.64,.32*level)
  else if(links)sound(growthAnswer(null,action,terrain,season),1.07,.116*level)
 }
 let delay=a.surge?1.32:1.02
 for(let e of result.edges){
  let other=atCell(e),p={x:(center.x+other.x)/2,z:(center.z+other.z)/2}
  label(p,signed(e.pts),e.pts<0?bad:good,delay,-4,false,.79)
  delay+=links>1?.165:.09
 }
 let line=0
 for(let b of result.base){
  label(center,signed(b.pts)+' '+b.label,ice,delay,22+line++*23)
  delay+=.09
 }
 let totalAt=max(1.47,delay+.04)
 if(result.total){
  label(center,signed(result.total),result.total>0?gold:bad,totalAt,-36,true,1.08)
  flight(center,result.total,totalAt+.47,result.total>0?gold:bad)
 }
 let special=0
 if(chorus){
  if(!reducedHouse.matches&&result.closes.some(g=>g.family==='meadow')){
   const fresh=new Set(result.closes.filter(g=>g.family==='meadow').flatMap(g=>g.cells.map(t=>key(t.q,t.r))))
   for(const m of world.children){
    if(!m.name.startsWith('Corolles39Ouvertes')||a.objects.includes(m))continue
    const original=m.instanceMatrix.array.slice(),delays=[]
    for(let i=0;i<m.count;i++){
     const x=original[16*i+12],z=original[16*i+14],spot=groundAt(x,z)
     delays.push(spot&&fresh.has(key(spot.q,spot.r))?.8+.49*rnd(i,52)+.22*sin(x+z):-2)
    }
    m.frustumCulled=false
    a.growing.push({m,original,delays,flower:true})
   }
  }
  a.closed=result.closes
  if(result.vitality&&!reducedHouse.matches){
   a.festival=celebration({groups:a.closed,tiles:tileList,water:waterMap,season,dark:night.value>.53,
    storm:weatherNow.storm>.46,awake:onSchedule,lean:tier34==='lean',
    batch:batch33,leaf:leaf33,paint:leafPaint,stamp:stamp33,color:rgb})
   if(a.festival.stream?.length)a.wave=a.festival.stream
   a.duration=max(a.duration,3.63)
  }
  const village=result.closes.find(g=>g.family==='hamlet')
  if(village&&(!a.festival||night.value>.53)){
   a.village={...heart(village.cells),heading:yaw,width:span}
   a.duration=max(a.duration,3.06)
  }
  a.flock=new Set(result.closes.filter(g=>g.family==='meadow').flatMap(g=>g.cells.filter(t=>t.variant===3).map(t=>key(t.q,t.r))))
  a.duration=max(a.duration,2.85)
 }
 for(const reg of result.closes){
  const p=heart(reg.cells),time=1.03+special*.23
  if(!special)label(p,(result.closes.length===1?'Région close':result.closes.length+' régions closes')+'  '+signed(result.closes.reduce((n,g)=>n+g.bonus,0)),ice,time+.31,-28,false,1.16)
  if(!action.discovery&&special===0&&a.pulse?.n!==6){
   const large=result.closes.some(r=>r.size>=5)||result.closes.length>1
   const cue=closure(result.closes,season)
   if(cue)sound(cue,cue==='rives'?max(1.58,totalAt)+.15:1.32,(large?.22:.16)*level)
  }
  special++
 }
 let river=waterMap.get(key(q,r))
 if(f===0)river=waterMap.bodies.find(b=>b.kind==='river'&&b.cells.some(c=>hypot(c.q-q+(c.r-r)*.5,(c.r-r)*.866)<1.02))
 if(!chorus&&river?.kind==='river'&&!river.inlet43){
  // La lumière suit les mêmes courbes que le courant, y compris au dégel.
  a.wave=river.streamPath||river.cells.map(atCell)
  let end=a.wave.at(-1)
  if(river.exit35)item('ring',end,1.21,.82,{color:ice,radius:1.55})
 }
 const before=previous.filter(a=>onSchedule(a.species))
 for(let animal of fauna){
  if(!onSchedule(animal.s))continue
  if(animal.s==='sheep'&&(tile.q!==animal.q||tile.r!==animal.r))continue
  let i=before.findIndex(v=>v.species===animal.s&&v.q===animal.q&&v.r===animal.r)
  if(i<0)i=before.findIndex(v=>v.species===animal.s)
  if(i>=0){before.splice(i,1);continue}
  let p={x:animal.x,z:animal.z},t=1.43+a.spawned.length*.14
  a.spawned.push({animal,t})
  if(!chorus&&!a.pulse)item('stars',p,t,.86,{count:9,color:'#fff6da'})
  if(animal.s!=='sheep'||a.spawned.filter(v=>v.animal.s==='sheep').length===1)label(p,habitats[animal.s][0],good,t+.09,-18,false,1.15)
  if(!chorus&&!a.pulse&&!action.discovery&&a.spawned.length===1)sound('fauna_arrive',t,.35)
 }
 if(before.length){sound('fauna_leave',.94,.26);label(atCell(before[0]),habitats[before[0].species]?.[0]+' · départ','#fff5dc',.98,-20)}
 if(to!==null){
  item('banner',center,1.47,2.1,{text:seasonNames[to]+(extra?'   '+signed(extra)+' pts':''),color:gold})
  sound('season_sweep',1.31,.27)
  let scored=seasonEvents.filter(e=>e.pts)
  let posCounts=new Map()
  scored.forEach((e,i)=>{
   let k=key(e.q,e.r),line=posCounts.get(k)||0;posCounts.set(k,line+1)
   let p=atCell(e),when=1.68+i*min(.13,1.7/scored.length)
   if(!chorus)item('ring',p,when,.68,{color:ice,radius:.94})
   if(line<2)label(p,(reasons[e.type]||e.type)+' '+signed(e.pts),ice,when,-6-line*24,false,.93)
   flight(p,e.pts,when+.39,ice)
   if(!chorus&&!action.discovery&&i===0)sound('point_2',when+.99,.20)
  })
 }
 tickPose()
}
function restorePose(a){
 perfMeter?.settled()
 a.roots?.dispose()
 a.surge?.finish()

 emergence.repair496.value.z=4
 moveGround(a,9)
 for(let m of a.objects)m.position.y=0
 for(let {m,original} of a.growing){
  m.instanceMatrix.array.set(original);m.instanceMatrix.needsUpdate=true;m.frustumCulled=true
 }
 for(let {animal} of a.spawned){animal.body.scale.setScalar(animal.k);animal.shadow=true}
 for(let m of a.extras)m.visible=true
 streamPulse.value.z=0;construction.value.z=4;ren.shadowMap.needsUpdate=true
}
function removePiece(a){
 if(!a.piece)return
 scene.remove(a.piece);a.piece.geometry.dispose();a.piece.material.dispose();a.piece=null
}
function framePose(a,t){
 if(!a.frame)return
 if(!autoFrame||follow||trackingHouse){a.frame=null;return}
 // Le gros plan est porté par le même mouvement que le recul du plateau.
 // Un geste de caméra reprend la main au cadrage courant.
 const {from,to}=a.frame
 if(a.firstSeed&&t<1.53){
  const u=smooth01((t+firstDrift)/.77),v=smooth01((t-.36)/1.17)
  const {x,z}=a.center
  const close=[x,.27,z,min(from[3],max(5.3,4.2*cv.clientWidth/cv.clientHeight))]
  ;[cx,cy,cz,span]=from.map((n,i)=>(n+(close[i]-n)*u)*(1-v)+to[i]*v)
  return
 }
 const u=smooth01((t-.05)/.75)
 ;[cx,cy,cz,span]=from.map((v,i)=>v+(to[i]-v)*u)
 if(u>=1)a.frame=null
}
function finishPose(){
 finishFrost()
 if(!drop)return
 framePose(drop,2)
 seeds444.reset()
 document.body.classList.remove('sowing')
 drop.festival?.move?.(0,0)
 drop.gust?.(0,0)
 removePiece(drop)
 world.remove(drop.rim);drop.rim.geometry.dispose();restorePose(drop);drop=null;moveLife(0);showScore()
 overlay.hidden=true
 paintFX.resetTransform();paintFX.clearRect(0,0,overlay.width,overlay.height)
}
function tickPose(){
 const a=drop,t=clock-a.start
 if(a.hand&&t<touchWater){
  document.body.classList.add('sowing')
  $('tray').style.setProperty('--handOpacity',smooth01((clock-a.launch-.09)/.14))
 }else if(a.surge)document.body.classList.remove('sowing')
 const shoreAge=a.hand?shoreTime(t,touchWater):t
 if(a.roots){a.roots.age.value=shoreAge;a.roots.mesh.visible=shoreAge>=0&&t<1.97}
 if(departure)lastWave(t)
 framePose(a,t)
 construction.value.set(a.center.x,a.center.z,t)
 if(t>=a.duration){finishPose();if(showEnd)finishChapter();return}
 if(t<1.98){
  a.surge?.restore()
  moveGround(a,t)
  if(a.surge){
   emergence.repair496.value.set(a.center.x,a.center.z,shoreAge)
   a.surge.lift(shoreAge)
  }
  const fall=min(1,t/.225),u=max(0,t-.225)
  if(a.piece){
   a.piece.sink.value=a.surge?1.38*t:t
   a.piece.position.y=-.19*smooth01((t-.09)/.34)
   a.piece.scale.y=1-.36*smooth01((t-.18)/.23)
   if(t>=.42)removePiece(a)
  }
  const lift=a.surge?0:campaign?-.48*(1-smooth01((t-.12)/.38))+.024*sin(u*13)*Math.exp(-u*6):.86*(1-fall*fall)+.088*abs(sin(u*20))*Math.exp(-u*9)
  a.rim.visible=lift>.002;a.rim.position.y=lift
  for(let m of a.objects)m.position.y=lift
  for(let {m,original,delays,crop,tree,flower,unfold} of a.growing){
   if(unfold){
    const arr=m.instanceMatrix.array
    for(const i of unfold){
     const start=m.userData.initialSize?.[i]||0
     const k=max(.001,start+(1-start)*smooth01((t-delays[i])/.68))
     for(const j of [0,1,2,4,5,6,8,9,10])arr[16*i+j]=original[16*i+j]*k
    }
    m.instanceMatrix.needsUpdate=true
    continue
   }
   const arr=m.instanceMatrix.array
   for(let i=0;i<m.count;i++){
    let f=min(1,max(0,(t-delays[i])/(tree?.67:crop?.51:flower?.44:.37))),g=max(.001,crop?smooth01(f):1+2.35*(f-1)**3+1.35*(f-1)**2)
    for(let c of [0,1,2,4,5,6,8,9,10])arr[16*i+c]=original[16*i+c]*(c===5&&tree?max(.001,smooth01(f)*(1+.08*sin(f*PI))):g)
   }
   m.instanceMatrix.needsUpdate=true
  }
  for(let m of a.extras)m.visible=t>(a.surge?1.35:1.05)
  ren.shadowMap.needsUpdate=true
 }else if(!a.settled){
  a.surge?.finish()
  a.settled=true;a.rim.visible=false
  for(let m of a.objects)m.position.y=0
  for(let {m,original} of a.growing){m.instanceMatrix.array.set(original);m.instanceMatrix.needsUpdate=true;m.frustumCulled=true}
  ren.shadowMap.needsUpdate=true
 }
 a.festival?.move?.(t,responseLevel())
 a.gust?.(t,responseLevel())
 if(a.wave.length){
  let f=min(1,max(0,(t-.23)/1.50)),idx=f*(a.wave.length-1)
  let l=a.wave[floor(idx)],r=a.wave[Math.ceil(idx)],w=idx-floor(idx)
  streamPulse.value.set(l.x+(r.x-l.x)*w,l.z+(r.z-l.z)*w,sin(PI*f))
 }
 for(let {animal,t:start} of a.spawned){
  let g=smooth01((t-start)/.34)
  animal.body.scale.setScalar(animal.k*g);animal.shadow=g>.55
 }
 if(!a.impact&&t>=(a.surge?.74:.21)){
  a.impact=true
  if(!a.tile.legend&&$('vibrate').checked&&navigator.vibrate)navigator.vibrate(12)
 }
 for(let e of a.sounds)if(!e.done&&t>=e.time){e.done=true;playSound(e.name,e.vol)}
 for(let e of a.flights)if(!e.paid&&t>=e.start+.64){
  e.paid=true;a.display+=e.pts;showScore()
  if(!a.closed&&(!a.lastBump||t-a.lastBump>.11)){
   a.lastBump=t
   $('stats').animate?.([{transform:'scale(1)',color:'#ffdf9a'},{transform:'scale(1.13)',color:'#ffce62',offset:.38},{transform:'scale(1)'}],{duration:280})
  }
 }
}
$('again').onclick=()=>{
 if(!lastTurn||ghost||paused||seasonMode)return
 finishPose();unlockSound();queued={...lastTurn,replay:true};draw()
}
const projected=new T.Vector3()
function drawEffects(){
 overlay.hidden=false
 const a=drop,t=clock-a.start,R=cv.getBoundingClientRect(),DPR=min(2,devicePixelRatio)
 if(overlay.width!==Math.round(innerWidth*DPR)||overlay.height!==Math.round(innerHeight*DPR)){
  overlay.width=Math.round(innerWidth*DPR);overlay.height=Math.round(innerHeight*DPR)
 }
 paintFX.setTransform(DPR,0,0,DPR,0,0)
 paintFX.clearRect(0,0,innerWidth,innerHeight)
 // La tuile d’origine reste sous la graine le temps qu’elle se détache.
 if(a.hand?.img?.naturalWidth&&clock-a.launch<.19){
  const {img,x,y,w,h}=a.hand,fade=smooth01((clock-a.launch-.035)/.155)
  paintFX.save()
  paintFX.translate(R.left+(1+x)*R.width/2,R.top+(1-y)*R.height/2)
  paintFX.globalAlpha=1-fade
  paintFX.scale(1-.15*fade,1-.15*fade)
  paintFX.drawImage(img,-w/2,-h/2,w,h)
  paintFX.restore()
 }
 const px=R.width/span
 function screen(p){
  projected.set(p.x,.17,p.z).project(camera)
  return [R.left+(1+projected.x)*R.width/2,R.top+(1-projected.y)*R.height/2]
 }
 function star(x,y,r,angle,col){
  paintFX.save();paintFX.translate(x,y);paintFX.rotate(angle);paintFX.beginPath()
  for(let i=0;i<8;i++){
   let l=i%2?r*.29:r
   paintFX.lineTo(l*cos(PI*i/4),l*sin(PI*i/4))
  }
  paintFX.fillStyle=col;paintFX.fill();paintFX.restore()
 }
 let boxes=[]
 function badge(x,y,text,color,size,alpha){
  paintFX.save()
  paintFX.font='700 '+size+'px system-ui';paintFX.textAlign='center';paintFX.textBaseline='middle'
  let compact=!text.includes(" ")&&size<=14&&text.length<=3
  let w=paintFX.measureText(text).width+(compact?11:16),h=size+(compact?6:9)
  x=min(R.right-w/2-3,max(R.left+w/2+3,x))
  y=max(R.top+39,min(R.bottom-18,y))
  for(let j=0;j<6&&boxes.some(b=>abs(b.x-x)<(b.w+w)/2+1&&abs(b.y-y)<(b.h+h)/2+1);j++)y-=h+2
  if(y<R.top+10)y=R.top+20
  boxes.push({x,y,w,h})
  paintFX.globalAlpha=alpha
  paintFX.fillStyle=compact?'rgba(13,44,43,.77)':'rgba(13,44,43,.93)';paintFX.beginPath();paintFX.roundRect(x-w/2,y-h/2,w,h,h/2);paintFX.fill()
  paintFX.strokeStyle=color+'77';paintFX.lineWidth=1;paintFX.stroke()
  paintFX.fillStyle=color;paintFX.fillText(text,x,y-.5)
  paintFX.restore()
 }
 paintFX.save();paintFX.beginPath();paintFX.rect(R.left,R.top,R.width,R.height);paintFX.clip()
 for(let e of a.items){
  let f=(t-e.start)/e.life
  if(f<0||f>1)continue
  let [x,y]=screen(e),out=1-smooth01((f-.62)/.38),alpha=smooth01(f/.10)*out
  paintFX.save()
  if(e.kind==='ring'){
   let r=e.radius*px*(1-(1-f)**3)
   paintFX.lineWidth=1.3+1.6*(1-f);paintFX.strokeStyle=e.color;paintFX.globalAlpha=.76*(1-f)**1.4
   paintFX.beginPath();paintFX.ellipse(x,y,r,r*sin(angle),0,0,2*PI);paintFX.stroke()
  }else if(e.kind==='dust'){
   for(let i=0;i<12;i++){
    let rad=(.58+.97*(1-(1-f)**3))*px*(.86+.25*rnd(i,63)),theta=i*2.4
    let u=x+cos(theta)*rad,v=y+sin(theta)*rad*sin(angle)-f*px*.48
    let size=max(3,px*(.16+.38*f)*(.81+.22*rnd(i,44)))
    let g=paintFX.createRadialGradient(u,v,0,u,v,size)
    g.addColorStop(0,e.color);g.addColorStop(1,e.color+'00')
    paintFX.fillStyle=g;paintFX.globalAlpha=.55*(1-f)**1.5
    paintFX.fillRect(u-size,v-size,2*size,2*size)
   }
  }else if(e.kind==='stars'){
   paintFX.globalAlpha=out
   for(let i=0;i<e.count;i++){
    let theta=i*2.4,rad=(.15+f*(1.15+.81*rnd(i,42)))*px
    star(x+cos(theta)*rad,y+sin(theta)*rad*.6-px*(1.62*f-1.34*f*f),(.28+.75*rnd(i,51))*(1-f)*8,theta+f*2.8,e.color)
   }
  }
  paintFX.restore()
 }
 for(let e of a.items)if(e.kind==='text'||e.kind==='banner'){
  let f=(t-e.start)/e.life
  if(f<0||f>1)continue
  let [x,y]=screen(e),alpha=smooth01(f/.10)*(1-smooth01((f-.67)/.33))
  if(e.kind==='banner')badge(R.left+R.width*.5,R.top+80,e.text,e.color,17,alpha)
  else badge(x,y+e.y-24*f,e.text,e.color,e.big?21:R.width<480?12:14,alpha)
 }
 paintFX.restore()
 if(a.closed||!a.flights.length)return
 const target=$('stats').getBoundingClientRect()
 const ex=target.left+target.width*.25,ey=target.top+target.height*.5
 for(let e of a.flights){
  let f=(t-e.start)/.64
  if(f<0||f>1.31)continue
  let [x,y]=screen(e)
  for(let j=10;j>=0;j--){
   let u=f-j*.027
   if(u<0||u>1)continue
   let v=smooth01(u)
   let X=x+(ex-x)*v+sin(PI*v)*min(74,R.width*.12),Y=y-29+(ey-y+29)*v-sin(PI*v)*37
   paintFX.globalAlpha=(1-j/11)**1.4
   star(X,Y,j===0?8:4.7-j*.34,v*5,e.color)
  }
  paintFX.globalAlpha=1
 }
}

// Les animations sont liées à l'horloge du plateau. Les modèles et matériaux
// sont partagés entre les scènes, les groupes temporaires sont vidés au recalcul.
const theatre=new T.Group(), motion=[], views=[],springs=[],trees33=[],nectar=[]
const bench=new T.BoxGeometry(1,1,1),painted=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86})
const gatherMist=valleyMist(detail39,night,blush)
let driftMist=null
const mist33=plumeMat.clone()
mist33.fragmentShader=plumeMat.fragmentShader.replace('vec3(.96,.92,.84)','vec3(.88,.97,1.)').replace('vec3(.92,.66,.54)','vec3(.05,.09,.16)').replace('dusk),fade','min(1.,dusk*1.85)),fade')
// L'irisation se limite aux gouttelettes déjà en suspension.
mist33.uniforms.iris={value:0}
mist33.fragmentShader='uniform float iris;'+mist33.fragmentShader.replace('fade*a);',`fade*a);
 if(iris>0.){
  float shift=coord.y+.55*coord.x;
  vec3 tint=vec3(1.,.925,.84)-vec3(.034,.12,.17)*sin(shift*10.+vec3(.2,2.,4.));
  gl_FragColor.rgb=mix(gl_FragColor.rgb,tint,iris);
  gl_FragColor.a*=1.+1.8*iris;
 }`)
scene.add(theatre)
let follow=null
function figure(parent=theatre,x=0,y=0,z=0){
 let g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
}
function cast33(parent,id){
 let m=new T.Mesh(lib[id],painted);parent.add(m);return m
}
function batch33(geo,mat,n){
 let m=new T.InstancedMesh(geo,mat,n)
 m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);theatre.add(m);return m
}
function reset33(){
 travelModels.clear()
 theatre.traverse(m=>{if(m.isSkinnedMesh)m.skeleton.dispose();if(m.isInstancedMesh)m.dispose();if(m.userData.fabric311)m.geometry.dispose()})
 workers38.length=0;theatre.clear();motion.length=views.length=springs.length=trees33.length=nectar.length=0
 follow=null
}
function feature(title,target,size,yaw=0){
 if(!views.some(v=>v.title===title))views.push({title,target,size,yaw})
}
const oarShadow=new T.MeshBasicMaterial({transparent:true,opacity:.37,color:0x15404d,depthWrite:false})
const froth=new T.MeshBasicMaterial({transparent:true,opacity:.76,color:0xe9ffff,depthWrite:false})
const floater=new T.Matrix4(),axis33=new T.Vector3(),turn33=new T.Euler()
function stamp33(m,i,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 floater.makeRotationFromEuler(turn33.set(rx,ry,rz,'YXZ')).scale(axis33.set(w,h,d)).setPosition(x,y,z)
 m.setMatrixAt(i,floater)
}
// Les visiteurs du large sont décoratifs. Ils ne modifient ni habitats ni score.
const visitors45=[]
let littleBoat,coastalBoat
const swimmers45=painted.clone(),swimTime45={value:0}
swimmers45.onBeforeCompile=shader=>{
 shader.uniforms.swimTime=swimTime45
 shader.vertexShader='uniform float swimTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  float tail=max(0.,-.052-position.z);
  transformed.y+=tail*.18*sin(swimTime*5.+position.z*6.+modelMatrix[3].x);
 `)
}
function launch45(){
 const cells=foyer?tileList:tileList.concat(board.legalCells().filter(p=>campaign.allowed(p.q,p.r)).map(p=>cell(p.q,p.r,1)))
 const lane=seaLane(cells,reefs37)
 const specs=[
  ['Baleine','Elle souffle et replonge.',3.1,.04],
  ['Dauphins','Trois nageurs bondissent au large.',3.35,.37],
  ['Voilier','Son fanion rouge longe les côtes.',2.94,.7]
 ]
 for(const [title,hint,size,phase] of specs){
  if(title!=='Voilier'&&!lib[title]){
   const [coords,parts]=marineModels[title==='Dauphins'?'Dauphin':title]
   const positions=[],colors=[]
   for(const [hex,indices] of Object.entries(parts)){
    const c=rgb(hex)
    for(const i of indices){
     positions.push(coords[i*3]/1000,coords[i*3+1]/1000,coords[i*3+2]/1000)
     colors.push(c.r,c.g,c.b)
    }
   }
   lib[title]=geometry(positions,colors)
  }
  const boat=title==='Voilier',pod=title==='Dauphins'
  const members=Array.from({length:pod?3:1},(_,i)=>{
   if(boat){
    const group=figure()
    group.add(littleBoat??=sailboat(true),coastalBoat??=sailboat())
    const trail=figure()
    const foam=waterline(trail,1.9)
    group.userData.trail=(time,p)=>{
     trail.position.set(p.x,sea.position.y+.003,p.z)
     trail.rotation.y=p.yaw
     foam(time,.72,night.value,rareSky.plankton)
    }
    return group
   }
   const body=cast33(theatre,title)
   body.material=swimmers45
   if(i===2)body.scale.setScalar(.81)
   return body
  })
  const target=figure()
  const species=boat?null:pod?'dolphin':'whale'
  const view={title,hint,size,target,pitch:.52,members,species}
  visitors45.push(view)
  motion.push(sec=>{
   target.visible=onSchedule(species)
   for(const body of members)body.visible=target.visible
   if(!target.visible)return
   swimTime45.value=sec
   const center=lane.at(sec,phase)
   target.position.set(center.x,boat?.32:.126,center.z)
   // Observer de profil, toujours depuis le large.
   view.yaw=center.yaw-Math.PI/2
   if(follow===view)yaw=view.yaw
   for(const [i,body] of members.entries()){
    const p=i===0?center:lane.at(sec-i*.34,phase,i===1?.49:-.45)
    let pitch=0,roll=0,h=0
    if(boat){
     const gale=weatherNow.storm
     // Garder le petit modèle à distance, avec une marge pour éviter les bascules au zoom.
     const [distant,close]=body.children
     close.visible=follow===view||cv.width/span>(close.visible?70:85)
     distant.visible=!close.visible
     const model=close.visible?close:distant
     model.userData.wave(sec,gale,night.value)
     body.userData.trail(sec,p)
     h=.009*sin(sec*2.39)+gale*.045*sin(sec*3.1)
     pitch=.043*cos(sec*1.83)+gale*.114*cos(sec*3.1)
     roll=.107+.063*sin(sec*2.67)+gale*.17*sin(sec*2.22)
    }else if(pod){
     const u=((sec+1.48-i*.39)%2.27-1.11)/.66
     h=max(-.134,.326-.418*u*u)
     pitch=h>-.134?Math.atan(1.3*u):.09*sin(sec*4)
    }else{
     const t=(sec+2)%10
     h=.024+.016*sin(sec*2.7)-.38*(1-smooth01(t/1.82)+smooth01((t-5.22)/2.12))
     pitch=-.39*sin(PI*min(1,t/1.82))+.78*sin(PI*min(1,max(0,t-5.04)/2.59))
    }
    body.position.set(p.x,sea.position.y+h,p.z)
    body.rotation.set(pitch,p.yaw,roll,'YXZ')
   }
  })
 }
 // La petite nage en retrait, côté large. Sa remontée suit celle de sa mère.
 const calf=cast33(theatre,'Baleine')
 visitors45[0].calf=calf
 calf.name='Baleineau'
 calf.material=swimmers45
 calf.visible=false
 motion.push(sec=>{
  const e=passing
  calf.visible=visitors45[0].target.visible&&e?.name==='calf'&&e.opacity>.015
  if(!calf.visible)return
  const p=lane.at(sec-.76,.04,.65+.12*sin(sec*1.6))
  const t=(sec+1.24)%10
  const dive=1-smooth01(t/1.82)+smooth01((t-5.22)/2.12)
  calf.scale.setScalar(.54)
  calf.position.set(p.x,sea.position.y+.021+.018*sin(sec*3.3)-.26*dive-.32*(1-e.opacity),p.z)
  calf.rotation.set(-.42*sin(PI*min(1,t/1.82))+.79*sin(PI*smooth01((t-5)/2.63)),p.yaw,.08*sin(sec*3),'YXZ')
 })
 // Un seul lot pour la brume du souffle, les éclaboussures et le sillage.
 const spray=batch33(stone,froth,104)
 motion.push(sec=>{
  const [whale,pod]=visitors45
  let count=0
  const t=(sec+2)%10
  if(calf.visible&&calf.position.y>-.064){
   for(let j=0;j<8;j++){
    const u=(sec+j*.125)%1,p=lane.at(sec-.77-u*.38,.04,.65+.12*sin(sec*1.6)+(j%2?1:-1)*(.08+.17*u))
    stamp33(spray,count++,p.x,-.027,p.z,.019*sin(PI*u),.005,.047,0,p.yaw)
   }
  }
  if(whale.target.visible&&t>2.42&&t<4.17){
   for(let j=0;j<30;j++){
    const u=(t-2.42-j*.023)/1.04
    if(u<0||u>1)continue
    const a=j*2.4,r=.012+(.17+.16*sin(j))*u*u,w=.027*sin(PI*u)
    const p=lane.at(sec+.13-u*.31,.04)
    stamp33(spray,count++,p.x+r*cos(a),.089+2.55*u*(1-u),p.z+r*sin(a),w,w*1.73,w)
   }
  }
  for(const [group,phase,width] of [[pod,.37,.056],[whale,.04,.16]]){
   for(const [i,body] of group.members.entries()){
    if(!body.visible||body.position.y<-.17)continue
    const splash=group===pod
    if(splash&&body.position.y>.094)continue
    for(let j=0;j<(splash?8:20);j++){
     const side=j%2?1:-1,u=(sec*1.14+j*.137)%1
     const w=(splash?.024:.036)*sin(PI*u)
     const p=lane.at(sec-i*.34-u*(splash?.34:.95),phase,
       (i===1?.49:i===2?-.45:0)+side*width*(.72+u*1.83))
     stamp33(spray,count++,p.x,-.028+(splash?.118*sin(PI*u):.004),p.z,w,splash?w:.009,w*2,0,p.yaw+side*.33)
    }
   }
  }
  spray.count=count;spray.visible=count>0;spray.instanceMatrix.needsUpdate=true
 })
}
const fleet=[]
let previousFleet=[]
function launch33(t){
 let a=t.port,ox=a.x+a.dx,oz=a.z+a.dz,dir=Math.atan2(a.nx,a.nz)
 for(let sign of [1,-1]){
  const k=sign>0?0:1
  let length=3.65-.67*k
  function route(u){
   let p=2*PI*u
   let x=sign*(.64+(.19+.22*(1-cos(p)))*sin(p)),z=1.34+.5*length*(1-cos(p))
   return {x:ox+x*a.nz+z*a.nx,z:oz+z*a.nz-x*a.nx}
  }
  // En rade étroite, raccourcir la sortie avant de risquer un passage à terre.
  const safe=p=>tileList.every(g=>margin(p.x-g.x,p.z-g.z)<-.38||g.inlet&&g.water(p.x,p.z)<-.39)&&reefs37.every(g=>hypot(g.x-p.x,g.z-p.z)>g.r+.41)
  while(length>.69&&!Array.from({length:72},(_,i)=>route(i/72)).every(safe))length-=.32
  if(length<=.69)continue
  const hull=figure(),boat=figure(hull)
  const region=t.wind?'wind':t.gorge?'gorges':t.opal?'opal':'north'
  const animateBoat=smallCraft(boat,k?2:1,region)
  const spray=waterline(hull)
  const shadow=new T.Mesh(contact,oarShadow);shadow.rotation.x=-PI/2;shadow.scale.set(.115,.268,1);hull.add(shadow)
  const period=harbourPeriod(region,k),travel=period-5
  const pathAt=sec=>route(smooth01(((sec+period*10)%period-1.6)/travel))
  const previous=previousFleet.find(b=>b.k===k&&b.t.q===t.q&&b.t.r===t.r)
  const caution=patience(.6+.31*k,previous?.caution.until)
  const sail=crossing(period,clock+(k?12.6:0),previous?.time)
  const boatState={hull,route,safe,period,pathAt,k,t,region,berth:route(0),boat,board,caution}
  fleet.push(boatState);feature('Sortie de pêche',hull,3.8,dir+.67)
  const update=sec=>{
   const retreat=caution.check(sec,rainAtSite(ox,oz),weatherNow.snow,weatherNow.storm)
   const time=boatState.time=sail(sec+(k?12.6:0),retreat)
   let p=pathAt(time),next=pathAt(time+.05),prev=pathAt(time-.05)
   let dx=next.x-prev.x,dz=next.z-prev.z,speed=hypot(dx,dz)*10
   let u=smooth01(((time%period)-1.6)/travel)
   let b=route(u-.0005),c=route(u+.0005)
   hull.position.set(p.x,-.032,p.z);hull.rotation.y=Math.atan2(c.x-b.x,c.z-b.z)
   const gale=weatherNow.storm,phase=sec*3.72-p.x*.69-p.z*.44
   hull.scale.setScalar(riseAt(ox,oz,.93));boat.position.y=.008*sin(sec*2.7+k)+gale*.023*sin(phase)
   boat.rotation.z=.048*sin(sec*2.6+k)+.02*sin(sec*4)+gale*.21*cos(phase*.73)
   boat.rotation.x=.034*sin(sec*2.1)+gale*.135*cos(phase)
   const near=cv.width/span>(tier34==='lean'?125:65)
   const wind=gustAt(p.x,p.z,sec)
   boat.rotation.x+=.018*sin(phase-.73)+.01*wind
   boat.rotation.z+=.021*cos(phase*.54+k)
   if(near&&u>.012&&u<.029&&speed>.027)hearGesture('moor',p.x,p.z)
   animateBoat(sec,wind,night.value,near)
   spray(sec,min(1,speed*2.7),near?night.value:0,rareSky.plankton)
  }
  motion.push(update)
 }
}
// Les oiseaux se posent sur deux cimes réelles. En vol, une arche franchit
// les obstacles, avec battements en montée et phases de vol plané.
model('Hirondelle',(b,c,r,put)=>{
 let g=new T.DodecahedronGeometry(1);g.scale(.026,.026,.067);put(g,'20324b',0,0,0)
 b('fff5de',0,-.013,.018,.036,.023,.067)
 b('bc5031',0,.005,.046,.039,.028,.031)
 b('283a51',0,.021,.047,.044,.034,.044)
 b('edaa45',0,.017,.077,.014,.009,.023)
 for(let s of [-1,1])b('1b2b45',s*.021,0,-.071,.015,.008,.087,0,-s*.32)
})
model('Aile33',(b,c,r,put)=>{
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,.032,.074,.015,.039,.069,.004,-.043,0,0,.032,.069,.004,-.043,0,0,-.035],3))
 put(g,'384f69',0,0,0)
 g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([.074,.015,.039,.155,-.008,-.064,.069,.004,-.043],3));put(g,'16263d',0,0,0)
})
const birds33=[]
function birdsOver33(){
 let crowns=trees33.filter(a=>a.k>.68&&a.y<1.38)
 if(crowns.length<2)return
 for(let i=0;i<min(6,1+floor(tileList.length/3));i++){
  let a=crowns[floor((.27+i*.217)%1*crowns.length)]
  let b=crowns.filter(v=>hypot(a.x-v.x,a.z-v.z)>1.65).sort((p,q)=>abs(hypot(a.x-p.x,a.z-p.z)-4)-abs(hypot(a.x-q.x,a.z-q.z)-4))[i%3]
  if(i%2===0&&homes.length){
   const h=homes[(i*3+2)%homes.length],g=lib[h.house]
   if(!g.boundingBox)g.computeBoundingBox()
   if(hypot(h.x-a.x,h.z-a.z)>1.38)b={x:h.x,y:h.y+g.boundingBox.max.y*h.size+.008,z:h.z,roof:true}
  }
  if(!b)continue
  const dx=b.x-a.x,dz=b.z-a.z,dist=hypot(dx,dz)
  let arch=1.08+dist*.09
  for(let j=1;j<25;j++){
   let f=j/25,u=a.x+dx*f,v=a.z+dz*f,g=groundAt(u,v)
   if(g)arch=max(arch,(g.H(u,v)+.19-a.y-(b.y-a.y)*f)/sin(f*PI))
  }
  let root=figure(),body=cast33(root,'Hirondelle'),wings=[cast33(root,'Aile33'),cast33(root,'Aile33')]
  let duration=3.3+dist*.46,leg=duration+2.7+i*.43
  birds33.push({root,a,b,duration,leg})
  feature('Vol des hirondelles',root,3.8,.24);if(b.roof)feature('Hirondelles sur les toits',root,2.52,.58)
  motion.push(sec=>{
   let phase=(sec+i*4.391)%(2*leg),back=phase>=leg,f=smooth01((phase%leg-.7)/duration)
   const hide=smooth01((max(weatherNow.storm,.66*rainAtSite(a.x,a.z))-.075*i)/.52)
   const u=(back?1-f:f)*(1-hide),air=sin(PI*u),spread=smooth01(air*11)
   let x=a.x+dx*u,z=a.z+dz*u,h=a.y+(b.y-a.y)*u+arch*air
   root.position.set(x,h,z);root.rotation.order='YXZ'
   root.rotation.y=Math.atan2(dx,dz)+(back?PI:0)+PI*smooth01(((phase%leg)-duration-.9)/1.58)+(!back?PI*hide:0)
   root.rotation.x=-.37*cos(f*PI)*spread
   root.scale.setScalar(.60*riseAt(x,z,1.05)*(1-smooth01((hide-.75)*4)))
   root.visible=hide<1&&onSchedule('swallow')
   let flap=sin(sec*27+i)*(.9-.79*smooth01((f-.28)*6)*smooth01((.89-f)*10))
   for(let [j,m] of wings.entries()){
    let s=j?1:-1;m.scale.x=s*(.52+.48*spread)
    m.rotation.order='YXZ';m.rotation.y=s*1.32*(1-spread);m.rotation.z=s*(-.31*(1-spread)+(.17+flap)*spread)
   }
  })
 }
}
// Chercher un bloc de rangs contigus dans la partie cultivable. Les quatre
// coins et chaque point de demi-tour restent sur la parcelle, hors des voies.
const rows33=[],hands33=[]
let farmRest=0
function workRow33(t,rot,crop,onPath){
 if(t.f!==5||rows33.length>=12||season!==crops36[t.crop36][1]&&!(season===0&&t.crop36==='maraichage'))return
 const {point,column,along}=t.furrow
 const ix=Math.round(column(t.x,t.z)),iz=Math.round(along(t.x,t.z)/.103)
 const width=15,height=29,heights=new Int8Array(width)
 let best=0,block
 for(let j=iz-14;j<=iz+14;j++){
  for(let col=0;col<width;col++){
   let i=ix-7+col,{x,z}=point(i,j)
   heights[col]=margin(x-t.x,z-t.z)>.19&&crop(x,z)&&!onPath(x,z)&&t.H(x,z)>.085?heights[col]+1:0
   let length=height
   for(let left=col;left>=0;left--){
    length=min(length,heights[left])
    if(length<6)break
    let n=col-left+1
    if(n<2||n%2)continue
    let score=n*length
    if(score>best){block={left:ix-7+left,n,low:j-length+1,high:j};best=score}
   }
  }
 }
 if(!block)return
 let id=rows33.length,lanes=[]
 const sign=rnd(t.q+71,t.r+47)<.5?-1:1
 for(let n=0;n<block.n;n++){
  let column=block.left+(sign>0?n:block.n-1-n)
  let a=point(column,n%2?block.high:block.low),b=point(column,n%2?block.low:block.high)
  lanes.push({a,b,column,plants:[]})
 }
 let row={t,rot,id,lanes,sign,block};rows33.push(row);t.row=row
}
// Le canal rouge, propre à chaque instance d'épi, contient la hauteur résiduelle.
// Les matrices de pose et les palettes de couleurs restent indépendantes.
function registerCrop34(t,i,j,model){
 const row=t.row
 if(!row)return
 let {left,n,high,low}=row.block
 if(i<left||i>=left+n||j<low||j>high){
  const remainder={delay:rnd(i*5,j)*2.65}
  ;(row.rest??=[]).push(remainder);instances[model].at(-1).plant=remainder;return
 }
 const k=row.sign===1?i-left:left+n-1-i
 const plant={u:(k%2?high-j:j-low)/(high-low),delay:.13*rnd(i,j)}
 row.lanes[k].plants.push(plant)
 instances[model].at(-1).plant=plant
}
function bindCrops34(mesh,list){
 const attr=mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(list.length*3).fill(1),3)
 attr.setUsage(T.DynamicDrawUsage)
 for(let i=0;i<list.length;i++){
  if(mesh.name==='Culture36soleil')attr.setY(i,0)
  if(mesh.name==='Culture36vigne')attr.setZ(i,0)
 }
 for(let i=0;i<list.length;i++)if(list[i].plant){
  list[i].plant.attr=attr;list[i].plant.index=i
 }
}
const coats39=['25667a','934235','587744','534273','b17533']
for(let j=0;j<coats39.length;j++)model('Ouvrier'+j,(b,c,r,put)=>{
 c(coats39[j],.038,.023,.032,.072,7)
 c('e9c491',.073,.022,.023,.018,7)
 c(['d49667','bb754c','ebad76','9e603f','e2a577'][j],.093,.022,.022,.034,8)
 c('71482c',.11,.025,.024,.016,8)
 c('cb913d',.117,.049,.052,.009,11)
 c('f3c874',.132,.022,.029,.026,10)
 c(['a83829','395c58','74351c','946133','873327'][j],.125,.029,.029,.009,10)
 for(let s of [-1,1])b('482f23',s*.009,.094,.021,.004,.006,.003)
 b('cda15c',0,.015,.026,.012,.009,.004)
 b('fff0c1',.007,.065,.022,.012,.024,.007,.41)
 b('7c4930',0,.015,0,.056,.012,.05)
})
model('Faux',(b,c)=>{
 b('704026',0,0,.078,.008,.01,.218)
 b('af7838',0,.012,.087,.063,.01,.009)
 for(let j=0;j<6;j++)b('dddccc',-.014*j,-.003,.178+.0015*j*j,.019-.001*j,.005,.014,0,.17*j)
})
model('Gerbe',(b,c)=>{
 c('e5a839',.066,.054,.041,.134,8)
 c('865527',.068,.048,.045,.014,8)
 for(let j=0;j<9;j++)b('ffcf65',.036*cos(j*2.4),.132,.037*sin(j*2.4),.017,.043,.018,.12*sin(j))
})
// Métiers. Tous les décors restent interactifs, la caméra suit le repère du personnage.
const workers38=[]
const tasks38={safran:'La cueillette du safran',vigne:'Vendanges à la hotte',lavande:'Bouquets de lavande',jardin:'Au potager',ble:'Moisson du blé',foin:'Fenaison',maraichage:'Plantation des légumes',soleil:'Graines de tournesol',mais:'Cueillette du maïs',colza:'Coupe du colza'}
function job38(title,target,size,yaw,pitch=.50,farm=false){
 workers38.push({title,target})
 if(views.some(v=>v.title===title))return
 views.push({title,target,size,yaw,pitch,role38:farm?2:1})
}
function block38(g,x,y,z,w,h,d,c){return part(g,x,y,z,w,h,d,c,bench)}
function stick38(parent,start,end,width,col){
 const delta=new T.Vector3().subVectors(end,start),m=block38(parent,0,0,0,width,delta.length(),width,col)
 m.position.copy(start).lerp(end,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return m
}
function cord38(m,a,b){
 const axis=new T.Vector3().subVectors(b,a)
 m.scale.y=axis.length();m.position.copy(a).lerp(b,.5)
 if(m.scale.y>.00001)m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize())
}
const V38=(x,y,z)=>new T.Vector3(x,y,z)
function basket38(p,x,y,z,k=1){
 const g=figure(p,x,y,z)
 for(let i=0;i<5;i++)part(g,0,.012*i,0,.038+i*.003,.019,.032+i*.002,i%2?'ac642e':'d79b53')
 part(g,0,.058,0,.042,.008,.032,'593321')
 g.scale.setScalar(k);return g
}
function grapes38(p){
 const g=figure(p)
 for(let i=0;i<8;i++)part(g,.012*cos(i*2.39),-.006*i,.011*sin(i*2.39),.012,.013,.012,['8d51c1','532865','af69cf'][i%3],stone)
 return g
}
function bouquet38(p){
 const g=figure(p)
 for(let j=0;j<7;j++){
  const a=j*2.4,x=.035*cos(a),z=.034*sin(a),h=.105+.016*sin(j)
  stick38(g,V38(0,0,0),V38(x,h,z),.004,'627c30')
  part(g,x,h,z,.01,.03,.01,j%2?'bf89e6':'8852bb',stone)
 }
 return g
}
function limbs38(root,torso,col){
 const legs=[],arms=[]
 for(const s of [-1,1]){
  let leg=figure(root,s*.014,.059,0)
  block38(leg,0,-.026,0,.021,.054,.023,'494359')
  block38(leg,0,-.054,.006,.024,.014,.032,'4d3323')
  legs.push(leg)
  let arm=figure(torso,s*.032,.053,0)
  part(arm,0,-.021,0,.013,.034,.013,col)
  part(arm,0,-.055,0,.012,.014,.012,'db946a')
  arms.push(arm)
 }
 return {legs,arms}
}
function labour38(root,torso,holder,type,coat){
 const {legs,arms}=limbs38(root,torso,coat),[L,R]=arms
 const scythe=['ble','foin','colza'].includes(type),vine=type==='vigne',lav=type==='lavande'||type==='safran',veg=type==='jardin'||type==='maraichage'
 let tool,item,fruit=[]
 if(scythe){tool=cast33(holder,'Faux');tool.position.set(0,-.034,.015)}
 if(vine){
  const g=basket38(torso,0,.006,-.055,1.22)
  for(let i=0;i<12;i++)fruit.push(part(g,.031*sin(i*2.4),.065+.002*i,.023*cos(i*2.4),.012,.014,.012,i%2?'572569':'9f61b0',stone))
  item=grapes38(R);item.position.y=-.062
  stick38(L,V38(0,-.05,0),V38(0,-.09,.006),.008,'d2dfdb')
 }else if(lav){
  if(type==='safran')basket38(torso,-.061,-.018,-.015,.82)
  item=bouquet38(L);item.position.y=-.057;item.rotation.x=2.24
  block38(R,0,-.08,0,.011,.085,.011,'bb7a3a')
  block38(R,0,-.119,.013,.068,.011,.029,'c7cdbc')
 }else if(veg){
  block38(R,0,-.11,0,.012,.19,.012,'88552c')
  block38(R,0,-.201,.014,.076,.011,.036,'666c72')
  basket38(torso,-.061,-.018,-.015,.82)
 }else if(!scythe){
  item=figure(R,0,-.066,0)
  part(item,0,-.016,0,.022,.035,.02,type==='mais'?'ffcf39':'a36318',stone)
  basket38(torso,0,0,-.05)
 }
 return {legs,arms,item,fruit,animate(sec,pace,blend,sign,done,heading){
  const phase=sec+.076*sin(sec*1.52)+.052*sin(sec*2.52),u=(phase*.73)%1,w=sin(phase*5.2),reach=sin(PI*u)**2
  torso.rotation.set(.08+blend*(scythe?.15+.1*w:vine?.08+.17*reach:veg?.54+.23*w:lav?.46+.15*w:.25+.2*w),blend*(scythe?.47*w:sign*(vine?1.27+.29*w:.78+.29*w)),0,'YXZ')
  legs.forEach((g,i)=>g.rotation.x=sin(sec*8+i*PI)*pace*.39)
  for(let [i,g] of arms.entries())g.rotation.set((i?1:-1)*.31*sin(sec*8)*(1-blend)-blend*(.94+.49*w),0,0)
  if(scythe){holder.rotation.y=blend*1.03*sin(phase*5.2-.46);tool.rotation.x=.06+blend*(.32+.13*w);L.rotation.x=R.rotation.x=-1.52*blend}
  if(vine){
   const toss=smooth01((u-.48)/.25)*(1-smooth01((u-.78)/.21))
   R.rotation.x=-blend*(1.15+1.02*reach+2.01*toss)
   R.rotation.z=.38*toss
   L.rotation.x=-blend*(1.1+1.05*reach)
   item.scale.setScalar(blend*smooth01((u-.31)/.08)*(1-smooth01((u-.7)/.09)))
   fruit.forEach((m,i)=>m.visible=i<done*12)
  }
  if(lav){L.rotation.x=-blend*(1.46+.47*w);item.scale.setScalar(.24+.78*smooth01(u));R.rotation.x=-blend*(.92+.84*w)}
  if(veg){R.rotation.x=blend*(-1.75+.42*w);L.rotation.x=R.rotation.x-.26}
  if(item&&!lav&&!vine)item.scale.setScalar(blend*reach)
 }}
}

function farmer33(row){
 let {t,lanes,rot,id}=row,{a,b}=lanes[0],root=figure(),torso=figure(root,0,.059,0),arms=figure(torso,0,.046,.026)
 const j=floor(rnd(t.q+25,t.r+12)*coats39.length)
 cast33(torso,'Ouvrier'+j)
 const type=t.crop36,handPick=['safran','vigne','jardin','maraichage','soleil','mais'].includes(type)
 const rig=labour38(root,torso,arms,type,coats39[j])
 const legs=rig.legs
 let foot=new T.Mesh(contact,shade);foot.rotation.x=-PI/2;foot.scale.set(.067,.041,1);theatre.add(foot)
 const count=lanes.length
 const speed=.209+.049*rnd(t.q+61,t.r+39),duration=hypot(a.x-b.x,a.z-b.z)/speed
 const turn=lanes.length>1&&abs(lanes[1].column-lanes[0].column)===2?1.42:1.08,leg=duration+turn,harvestTime=count*leg-turn
 const walkBack=hypot(lanes.at(-1).b.x-a.x,lanes.at(-1).b.z-a.z)/.27,period=harvestTime+walkBack+3.4
 const worker={row,root,duration,leg,period,harvestTime,lane:0}
 hands33.push(worker)
 const bundles=[]
 // Le dernier rang terminé, ramener la récolte au départ de la parcelle.
 const load=season!==0&&!handPick?cast33(root,t.crop36==='foin'?'Botte36':'Gerbe'):null
 if(load){
  load.position.set(-.064,.091,-.041)
  load.rotation.z=.87
  load.name='Retour de la moisson'
 }
 if(season!==0)for(let k=0;k<count;k+=2){
  let lane=lanes[k],f=.66+.25*rnd(k,93+id),bundle=cast33(theatre,t.crop36==='vigne'?'Cagette36':handPick?'Panier36':t.crop36==='foin'?'Botte36':'Gerbe')
  const point=t.furrow.follow(lane.a,lane.b,f)
  const x=point.x-.042*row.sign*cos(rot),z=point.z-.042*row.sign*sin(rot)
  bundle.position.set(x,t.H(x,z)-.014,z);bundle.rotation.y=rot+k
  bundles.push({bundle,appear:k*leg+duration*f+.38})
 }
 feature('Travail des champs',root,2.98,1.04-rot)
 const sow=type==='maraichage'&&season===0
 const title=type==='maraichage'&&!sow?'Récolte des légumes':tasks38[type]
 if(title)job38(title,root,type==='vigne'?1.21:1.38,PI-rot-.048,.54,true)
 worker.rig=rig
 motion.push(sec=>{
  const elapsed36=max(0,sec-farmRest-t.farmStart-id*1.14)
  const time=min(elapsed36,period)
  worker.finished=elapsed36>=period
  if(worker.finished&&worker.settled&&sec>=worker.lastSec)return
  worker.lastSec=sec
  worker.settled=worker.finished
  const k=min(count-1,floor(time/leg)),local=time-k*leg,lane=lanes[k]
  worker.lane=k
  // Vitesse stable à mi-rang. L'ouvrier ralentit avant le virage puis
  // se décale pendant que ses épaules pivotent vers le rang suivant.
  let progress=min(1,local/duration),u=.78*progress+.22*smooth01(progress)
  let {x,z}=t.furrow.follow(lane.a,lane.b,u)
  let heading=-rot+(k%2?PI:0),swingBlend=smooth01(local/.3)*smooth01((duration-local)/.32)
  let pace=1
  if(local>duration&&k+1<count){
   let v=smooth01((local-duration)/turn),next=lanes[k+1].a
   x+=(next.x-x)*v;z+=(next.z-z)*v;heading+=row.sign*(k%2?-1:1)*PI*v
  }else if(time>harvestTime){
   const elapsed=time-harvestTime,back=smooth01((elapsed-.83)/walkBack)
   x+=(a.x-x)*back;z+=(a.z-z)*back
   heading=-rot+row.sign*(PI+.5*PI*(smooth01(elapsed/.83)+smooth01((elapsed-walkBack-.83)/.8)))
   pace=sin(PI*back)
  }
  const active=riseAt(x,z,1.16),size=active*(1-smooth01((elapsed36-period+1.12)/.98))*(1-smooth01(night.value*1.35))*(1-smooth01(weatherNow.rain*1.3))
  const swing=sec*4.9+id
  const shift=type==='vigne'?.129:type==='maraichage'?.067:type==='jardin'?.088:type==='lavande'||type==='safran'?.081:0
  x-=shift*cos(rot);z-=shift*sin(rot)
  root.position.set(x,t.H(x,z)+.005,z);root.scale.setScalar(size);root.rotation.y=heading
  rig.animate(elapsed36,pace,swingBlend,k%2?-1:1,min(1,time/harvestTime),heading)
  foot.position.set(x,root.position.y+.003,z);foot.visible=size>.45
  if(!bundles.length&&!sow)return
  if(time>=harvestTime||sow&&!worker.seeds){
   worker.seeds=true;let changed=null
   for(const p of row.rest||[]){
    const f=smooth01((time-harvestTime-p.delay)/.64),s=sow?.07+.93*f:1-.82*f
    if(abs(p.attr.getX(p.index)-s)<.0008)continue
    p.attr.setX(p.index,s);changed=p.attr
   }
   if(changed)changed.needsUpdate=true
  }
  for(let n=0;n<count;n++){
   const rank=lanes[n],done=n<k?1:n===k?u:0
   const regrow=0
   if(rank.done===done&&rank.regrow===regrow)continue
   rank.done=done;rank.regrow=regrow
   let updated=null
   for(let p of rank.plants){
    let target=1-.82*(1-regrow)*smooth01(done/.065)*smooth01((done-p.u+.13-p.delay*.26)/.095)
    if(sow)target=.07+.93*(1-target)/.82
    if(abs(p.attr.getX(p.index)-target)<.0008)continue
    p.attr.setX(p.index,target);updated=p.attr
   }
   if(updated)updated.needsUpdate=true
  }
  const lift=load?smooth01((time-harvestTime)/.8):0
  if(load){
   load.visible=lift>.01
   load.scale.setScalar(.66*lift)
   if(lift)rig.arms[0].rotation.x=-1.24*lift
  }
  for(const b of bundles)b.bundle.scale.setScalar(active*smooth01((time-b.appear)/.53)*(b===bundles.at(-1)?1-lift:1))
 })
}
// Pollinisation entre plusieurs fleurs existantes.
model('Bourdon',(b,c,r,put)=>{
 let g=new T.IcosahedronGeometry(1);g.scale(.011,.011,.022);put(g,'43221a',0,0,0)
 b('ffb90a',0,0,.006,.022,.021,.008);b('ffba07',0,0,-.009,.02,.019,.006)
})
for(let [n,color] of ['ff8831','61c8ff','ffed9d','e5fbef'].entries())model('AilePapillon'+n,(b,c,r,put)=>{
 let bee=n===3
 for(let j=0;j<(bee?1:2);j++){
  let g=new T.IcosahedronGeometry(1)
  g.scale(bee?.014:.026-j*.007,.003,bee?.008:.022-j*.005)
  put(g,color,bee?.012:.024-j*.008,0,.012-j*.028,0,j?-.55:.39)
 }
 if(!bee){b('321f39',.039,.002,.023,.012,.004,.013,.0,.4);b('ffedbd',.029,.003,.026,.008,.004,.007)}
})
const pollinators=[]
function insects33(){
 if(season>1||nectar.length<4)return
 const garden=tileList.find(t=>t.apiary)?.apiary
 const pockets=tileList.filter(t=>t.refuge?.bloom||t.meadowBloom).sort((a,b)=>(b.vital?.level||0)-(a.vital?.level||0)).map(t=>t.meadowBloom||t.refuge.bloom).slice(0,3)
 let groups=min(7,max(Math.ceil(nectar.length/44),pockets.length+1))
 for(let i=0;i<groups;i++){
  let a=nectar[floor((.4+i*.618)%1*nectar.length)]
  if(i===0)a=nectar.find(p=>hypot(p.x,p.z)<1.36&&trees33.every(c=>hypot(c.x-p.x,c.z-p.z)>.54)&&nectar.filter(n=>hypot(n.x-p.x,n.z-p.z)<.55).length>5)||a
  if(i===0&&garden)a=nectar.find(p=>hypot(garden.x-p.x,garden.z-p.z)<.56)||a
  if(pockets[i-1])a=pockets[i-1]
  let near=nectar.filter(b=>{let d=hypot(b.x-a.x,b.z-a.z);return d>.16&&d<.59&&abs(b.y-a.y)<.16})
  if(!near.length)continue
  for(let j=0;j<2;j++){
   let bee=j===1,body=figure(),wings=[]
   if(bee)cast33(body,'Bourdon')
   else part(body,0,0,0,.005,.006,.024,'372634')
   for(let s of [-1,1]){
    let m=cast33(body,'AilePapillon'+(bee?3:i%3));m.scale.x=s;wings.push(m)
   }
   let stops=[a,...[0,1,2].map(n=>near[floor(rnd(i*77+j*16+n,933)*near.length)])]
   pollinators.push({a,body,bee})
   feature('Papillons et abeilles',body,1.85,.15)
   motion.push(sec=>{
    body.visible=onSchedule(bee?'bee':'butterfly')
    let phase=sec*(bee?.64:.42)+i*.47+j*.33,n=floor(phase),t=smooth01((phase-n-.19)/.81)
    let p=stops[n%4],q=stops[(n+1)%4],lift=sin(t*PI)
    let x=p.x+(q.x-p.x)*t+.06*lift*sin(sec*5+i),z=p.z+(q.z-p.z)*t+.065*lift*cos(sec*5+j)
    let y=p.y+(q.y-p.y)*t+.094+lift*((bee?.09:.18)+.035*sin(sec*9+i))
    body.position.set(x,y,z);body.rotation.y=Math.atan2(q.x-p.x,q.z-p.z)+.36*sin(sec*4)
    body.scale.setScalar((1-night.value)*(1-rainAtSite(x,z))*(1-weatherNow.snow)*riseAt(x,z,1.15))
    wings.forEach((m,k)=>m.rotation.z=(k?1:-1)*(.49+.69*sin(sec*(bee?43:23)+i)))
   })
  }
 }
}
const leaf33=new T.OctahedronGeometry(1),leafPaint=new T.MeshStandardMaterial({roughness:1})
function leafStorm33(){
 const sources=trees33.filter(c=>c.shed)
 if(season!==2||!sources.length)return
 const count=min(480,sources.length*7),leaves=batch33(leaf33,leafPaint,count)
 const falling=Array.from({length:count},(_,i)=>{
  let p=sources[i%sources.length]
  leaves.setColorAt(i,rgb(['f5a526','e68517','bc3419','ffe05e','d15225'][i%5]))
  return {p,offset:rnd(i,45),rate:.22+.18*rnd(i,94)}
 })
 const p=sources[floor(sources.length*.4)]
 feature('Feuilles au vent',{position:new T.Vector3(p.x+.32,p.y*.65,p.z)},3.5,.18)
 motion.push(sec=>{
  const budget=Math.ceil(count*profile34.particles)
  leaves.count=0
  for(let i=0;i<budget;i++){
   const {p,offset,rate}=falling[i]
   if(cam34&&!inView34(p.x,p.y*.5,p.z,2.1))continue
   let a=(sec*rate+offset)%1,g=gustAt(p.x,p.z,sec-a),w=breeze.value*(1+.85*lee.air(p.x,p.z))
   let x=p.x+.13*sin(i)+a*(.36*w+.47*g)+.13*sin(9*a+i),z=p.z+.17*cos(i)+.29*a*w+.11*sin(13*a+i)
   let h=(groundAt(x,z)?.H(x,z)??-.03)+.022
   let y=max(h,p.y-.09-(p.y-h)*a**1.25+.064*sin(i+12*a))
   let k=(.022+.012*rnd(i,29))*min(1,w*3)*smooth01(a*8)*smooth01((1-a)*7)*riseAt(p.x,p.z,.98)
   stamp33(leaves,leaves.count++,x,y,z,k,.003*k/.026,.58*k,sec*4+i,sec*2.4+i,sec*3.1)
  }
  leaves.instanceMatrix.needsUpdate=true
 })
}
// Gouttes balistiques et fines particules en suspension au pied des chutes.
function spray33(p){
 let splash=batch33(stone,froth,32),cloudlet=batch33(plumeGeo,mist33,6)
 feature('Au pied de la cascade',{position:new T.Vector3(p.x,p.y+.39,p.z-.41)},4.12,-.16)
 motion.push(sec=>{
  if(cam34&&!inView34(p.x,p.y,p.z,1.45)){splash.count=cloudlet.count=0;return}
  let strength=thaw.value*riseAt(p.x,p.z,.8)*(1-night.value*.76)
  splash.count=Math.ceil(32*profile34.particles)
  for(let j=0;j<splash.count;j++){
   let a=(sec*(1.12+rnd(j,9))+rnd(j,2))%1,d=.04+a*.29*rnd(j,83),k=.010*sin(a*PI)*strength
   stamp33(splash,j,p.x+d*cos(j*2.4),p.y+.031+a*(1-a)*(.44+.49*rnd(j,5)),p.z+d*sin(j*2.4),k,k*1.32,k)
  }
  cloudlet.count=Math.ceil(6*profile34.particles)
  for(let j=0;j<cloudlet.count;j++){
   let a=(sec*.62+j/cloudlet.count)%1,w=(.17+.22*a)*(1+.61*rareSky.spray)
   stamp33(cloudlet,j,p.x+.118*cos(j)+a*.16*breeze.value,p.y+.035+.21*a,p.z+.105*sin(j),w,strength*.068*sin(PI*a),1)
  }
  splash.instanceMatrix.needsUpdate=cloudlet.instanceMatrix.needsUpdate=true
 })
}
// Un seul lot pour la faune de détail et les feuilles sur l’eau.
// Les trajets sûrs sont choisis à la pose, sans chercher de rive à chaque image.
function pondLife415(){
 if(season===3)return
 const shoals=[],wings=[]
 const trails=waterMap.bodies.map(b=>b.drift415).filter(p=>p?.length>6).slice(0,3)
 const calm=t=>t.f===4&&!t.inlet&&!t.stream
 for(const t of tileList.slice().sort((a,b)=>Number(calm(b))-Number(calm(a))||Number(b.vital?.level>=3)-Number(a.vital?.level>=3)||Number(!!b.refuge)-Number(!!a.refuge))){
  if((t.f===7||calm(t)&&t.vital?.level>=4)&&season<2&&wings.length<4)wings.push(t)
  if(t.f!==4||t.bridge||shoals.length>=4)continue
  const phi=t.q*3.71+t.r*5.2
  for(let j=0;j<9;j++){
   const a=phi+j*2.39,dx=.53*cos(a),dz=.53*sin(a)
   if(![-1,-.5,0,.5,1].every(f=>t.water(t.x+dx*f,t.z+dz*f)<-.16))continue
   shoals.push({t,dx,dz,phi,a});break
  }
 }
 if(!shoals.length&&!wings.length&&!trails.length)return
 const group=batch33(leaf33,leafPaint,shoals.length*6+wings.length*5+trails.length*3)
 let n=0
 const tint=h=>group.setColorAt(n++,rgb(h))
 for(const s of shoals)for(let k=0;k<6;k++)tint(k%2?'27636a':'1c5259')
 for(const w of wings){tint('148491');for(let k=0;k<4;k++)tint('a1dbcc')}
 for(const p of trails)for(let k=0;k<3;k++)tint(k===1?'bb5124':'da9435')
 motion.push(sec=>{
  const fade=smooth01((cv.width/span-45)/56)*(1-night.value)*(1-weatherNow.rain)
  group.visible=fade>.01
  if(!group.visible)return
  let i=0
  for(const {t,dx,dz,phi,a} of shoals){
   const f=(sec*.085+phi+100)%1,side=.06*sin(12*f+phi)
   const size=fade*riseAt(t.x,t.z,1.58)*smooth01(min(f,.74-f)*6)
   for(let j=0;j<3;j++){
    const u=f*2.46-.91+j*.08,v=side+(j-1)*.135
    const x=t.x+dx*u+dz*v,z=t.z+dz*u-dx*v
    stamp33(group,i++,x,-.004,z,.053*size,.002,.013*size,0,-a)
    stamp33(group,i++,x-.092*dx,-.004,z-.092*dz,.022*size,.002,.013*size,0,-a+.62*sin(13*sec+j))
   }
  }
  for(const t of wings){
   const f=sec*.91+t.z*2+t.x,x=t.x+.43*sin(f)+.084*cos(f*3),z=t.z+.31*sin(f*1.52)
   const h=.25+.065*sin(f*4),a=Math.atan2(-.47*cos(1.52*f),.39*cos(f)-.23*sin(f*3))
   const size=fade*riseAt(t.x,t.z,1.45)
   stamp33(group,i++,x,h,z,.047*size,.007*size,.007*size,0,a)
   for(let k of [-1,1])for(let sign of [-1,1]){
    const u=.027*sign,v=.009*k
    stamp33(group,i++,x+sin(a)*u+cos(a)*v,h+.008,z+cos(a)*u-sin(a)*v,.009*size,.003*size,.032*size,.51*sin(sec*39)*sign,a+.24*k*sign)
   }
  }
  for(const path of trails)for(let k=0;k<3;k++){
   const f=(sec*.061+.37*k)%1,u=f*(path.length-1)
   const j=floor(u),a=path[j],b=path[j+1]||a
   const x=a.x+(b.x-a.x)*(u-j),z=a.z+(b.z-a.z)*(u-j)
   const size=fade*riseAt(x,z,1.45)*smooth01(min(f,1-f)*10)
   stamp33(group,i++,x,.002,z,.034*size,.005*size,.017*size,0,k+sec*.74)
  }
  group.instanceMatrix.needsUpdate=true
 })
}
const cliffStarts=new Map()
let cliffVisitors=[]
function gather33(){
 cliffVisitors=[]
 visitors45.length=0
 if(firstSpring===0){
  breakers({tiles:tileList,reefs:reefs37,batch:batch33,stamp:stamp33,motion,stone,froth,weather:weatherNow,rise:riseAt})
  return
 }
 if(campaign&&(!onMap||foyer))launch45()
 moorBoats(tileList,{figure,skiff:(h,t)=>smallCraft(h,0,t.wind?'wind':t.gorge?'gorges':t.opal?'opal':'north'),near:()=>cv.width/span>85,night,motion,view:closeup35,reefs:reefs37,margin,rise:riseAt})
 pondLife415()
 for(let t of tileList)if(t.port)launch33(t)
 for(let r of rows33){
   r.lanes=r.lanes.filter(l=>l.plants.length)
   r.lanes.forEach((lane,i)=>{
    const forward=(lane.b.z-lane.a.z)*cos(r.rot)-(lane.b.x-lane.a.x)*sin(r.rot)>0
    if(forward!==(i%2===0)){
     const start=lane.a;lane.a=lane.b;lane.b=start
     for(const p of lane.plants)p.u=1-p.u
    }
   })
   if(r.lanes.length>1)farmer33(r)
  }
 for(let p of springs)spray33(p)
 breakers({tiles:tileList,reefs:reefs37,batch:batch33,stamp:stamp33,motion,stone,froth,weather:weatherNow,rise:riseAt})
 birdsOver33();insects33();leafStorm33();village38();flecks39();jets310()
 if(campaign&&!foyer&&!onMap)cliffVisitors=highLife({
  tiles:tileList,theatre,motion,weather:weatherNow,season,clock,starts:cliffStarts,night,wind:breeze,
  detail:()=>cv.width/span,lean:()=>tier34==='lean',reduced:reducedHouse.matches,response:responseLevel,
  feature,stamp:stamp33,batch:batch33,mist:mist33,plume:plumeGeo,stone,froth
 })
 if(campaign&&!foyer&&!onMap)cliffVisitors.push(...shoreLife({
  tiles:tileList,theatre,motion,weather:weatherNow,season,night,cast:cast33,
  detail:()=>cv.width/span,lean:()=>tier34==='lean',reduced:reducedHouse.matches
 }))
 if(tileList[0]?.wind)windLife({tiles:tileList,homes,lib,batch:batch33,stamp:stamp33,motion,rise:riseAt,
  gust:gustAt,feature,figure,part,bench,stone,painted,night,weather:weatherNow,mist:mist33,plume:plumeGeo})
 villageLife({theatre,homes,monuments,tiles:tileList,paths:paths28,season,night,breeze,light:workLight38,
   figure,part,block:block38,person:person38,job:job38,basket:basket38,stick:stick38,offset:offset38,groundAt,
   batch:batch33,stamp:stamp33,motion,rise:riseAt,smooth:smooth01,rnd,wind:gustAt,widths:widths310,stone,bench,
   shutters:shutterPaint311})
 if(homes.length){
  let a=homes.filter(h=>['Colombages','Longere','Auberge','Pecheur'].includes(h.house)).sort((a,b)=>a.z-b.z).at(-1)||homes[0]
  for(let [id,label,w,y,rot] of [['Fontaine','Place du marché',1.73,.21,-.57],['Eglise','Parvis de l’église',2.76,.46,.12],['Puits','Place du puits',1.9,.215,.41]]){
   const b=monuments.find(v=>v.id===id)
   if(b){closeup35(tileList[0]?.wind&&id==='Eglise'?'Parvis du sanctuaire':label,b.x,y,b.z,w,rot);views.at(-1).pitch=.57}
  }
  let inn=homes.find(v=>v.house.startsWith('Auberge'))
  if(inn){
   closeup35('À l’auberge',inn.x,inn.y+.185,inn.z,1.29,inn.angle+.29)
   views.at(-1).pitch=.416
  }
  feature('Façades et toitures',{position:new T.Vector3(a.x,.24,a.z)},1.67,a.angle+.51)
 }
}
function tick33(){
 showWildlife()
 passing=encounters.tick(clock,season,night.value,weatherNow,
  !campaign||firstSpring===0||!!(foyer||onMap||sailing419||tour44||departure||campaign.target),reducedHouse.matches,onSchedule('whale'))
 if(campaign&&!foyer&&!onMap&&!sailing419&&!tour44&&!departure&&!reading&&!document.hidden&&firstSpring!==0)
  observeSky(campaign,season,solar,passing,weatherNow,lightning433.field.value.z>.01,!shown&&!reviewFrame&&!$('final').open)
 magicSky.tick(clock,campaign?.id||0,season,night.value,weatherNow,deposits.value.x,{
  roots:islandTree?.ratio===1&&islandTree.sites?.length,flies:flies.length,boats:fleet.length||visitors45.some(v=>v.title==='Voilier'),
  blossom:petals31.length,springs:springs.length,valley:!!driftMist
 },!campaign||!!(foyer||onMap||sailing419||tour44||departure||campaign.target||reducedHouse.matches||firstSpring===0),passing)
 dome.material.uniforms.halo.value=rareSky.halo
 mist33.uniforms.iris.value=rareSky.spray
 skyReflection(passing,span,cv.clientWidth/max(1,cv.clientHeight))

 squall.value=weatherNow.storm
 froth.color.set(0xe9ffff).lerp(rgb('203654'),night.value)
 mist33.uniforms.dusk.value=night.value
 for(let fn of motion)fn(clock)
 if(housePreview){
  const k=drop?.tile.legend?smooth01((clock-drop.start-.91)/.54):1
  housePreview.root.visible=k>0
  housePreview.root.scale.setScalar(k)
  housePreview.move(clock)
 }
 if(trackingHouse&&follow)unfollowHouse()
 // Garder la même projection des deux côtés de la vague saisonnière.
 if(wanderer&&!tour44&&!wave.active&&(trackingHouse||visitingHouse)){
  const p=wanderer.pose
  cx=p.x;cy=p.y+.32;cz=p.z
  const moving=!p.stationary
  const k=moving?.73:.51
  const view=moving?(p.airborne?3.16:2.34):1.48
  const aspect=cv.clientWidth/cv.clientHeight
  const a=paused?1:trackingHouse?.17:.15
  const goal=view*max(1,(reviewFrame?1.13:.93)*aspect)
  span+=a*(goal-span);angle+=a*(k-angle)
 }
 nature?.tick(clock,span<9,!!campaign?.game&&!onMap&&!foyer&&!sailing419&&!tour44&&!departure&&!travelTools.preview)
 if(follow&&(follow.target.visible===false||follow.role38&&follow.target.scale.x<.01))follow=null
 if(follow){
  let p=follow.target.position
  cx=p.x;cy=p.y+(follow.role38===2?.099:follow.role38===1?.061:0);cz=p.z
 }
}
// Ne relancer que la parcelle choisie. Le plateau et les points restent inchangés.
function replayJob38(w){
 const t=w.row.t
 t.farmStart=seasonalClock36()-w.row.id*1.14
 farmAges36.set(key(t.q,t.r)+'/'+t.crop36,t.farmStart)
 w.finished=w.settled=w.seeds=false
 for(const rank of w.row.lanes)rank.done=null
 for(const p of w.row.rest||[]){
  p.attr.setX(p.index,season===0?.07:1);p.attr.needsUpdate=true
 }
 tick33()
}
function journal38(active){
 const box=$('discover33'),nightOff=night.value>.68,rainOff=weatherNow.rain>.7
 box.replaceChildren()
 $('activity38').setAttribute('aria-pressed',String(active))
 $('land38').setAttribute('aria-pressed',String(!active))
 $('rest38').hidden=!active||!(nightOff||rainOff||paused)
 $('rest38').textContent=nightOff?'Les travailleurs sont rentrés. Règle l’heure dans « Son et image ».':rainOff?'Les travaux reprendront après la pluie.':'Le jeu est en pause. Touche Animer pour reprendre.'
 for(const v of [...views].sort((a,b)=>(b.role38||0)-(a.role38||0))){
  if(Boolean(v.role38)!==active||v.target.visible===false&&!v.role38)continue
  const w=v.role38===2?hands33.find(h=>h.root===v.target):null
  const replay=w&&w.finished&&!nightOff&&!rainOff
  if(v.role38&&!replay&&(!v.target.visible||v.target.scale.x<.05))continue
  if(v.title.startsWith('Travail')&&(nightOff||rainOff||hands33.some(w=>w.root===v.target&&w.finished)))continue
  if(v.title.startsWith('Papillons')&&(night.value>.9||max(weatherNow.snow,weatherNow.rain)>.9))continue
  const b=document.createElement('button');b.textContent=replay?'Revoir · '+v.title:v.title
  if(v.role38===2)b.style.background='#965627'
  b.onclick=()=>{
   $('journal33').close()
   if(w?.finished&&!nightOff&&!rainOff)replayJob38(w)
   follow=v;yaw=v.yaw;span=v.size*max(1,cv.clientWidth/cv.clientHeight/1.6)
   shown=false;grid.visible=false;ui();paint()
  }
  box.append(b)
 }
 if(!box.children.length)box.textContent=active?'Aucune activité visible pour le moment. Observe les cultures et le village en journée.':'Ajoute un champ, des arbres ou un village pour observer la vie de l’île.'
 $('journal33').scrollTop=0
}
$('activity38').onclick=()=>journal38(true)
$('land38').onclick=()=>journal38(false)
$('life33').onclick=()=>{
 const activities=views.some(v=>v.role38)
 journal38(activities)
 if(activities&&!$('discover33').childElementCount&&views.some(v=>!v.role38))journal38(false)
 $('journal33').showModal()
 $('journal33').scrollTop=0
}

// Budget de rendu. Le mode auto observe des fenêtres de plusieurs secondes
// et exige un rétablissement durable avant de remonter en qualité.
const profiles34={
 rich:{title:'Détaillé',ratio:2,shadow:1536,delay:0,particles:1,far:0,interval:15},
 normal:{title:'Équilibré',ratio:1.55,shadow:1024,delay:.077,particles:.84,far:78,interval:15},
 lean:{title:'Léger',ratio:1,shadow:768,delay:.21,particles:.52,far:118,interval:31}
}
let requested34=read('quality34','auto'),tier34='normal',lastShadow34=-10
let perfMeter,overview34=false
const touch34=matchMedia('(pointer:coarse)')
const budget34=qualityWindow()
let profile34=profiles34.normal,lastChange34=0
function quality34(id){
 tier34=id;profile34=profiles34[id]
 // Le HUD reste en pixels CSS natifs. Seul le tampon WebGL est plafonné.
 const dpr=min(devicePixelRatio,profile34.ratio,requested34==='auto'&&matchMedia('(pointer:coarse)').matches?1.32:2)
 if(ren.getPixelRatio()!==dpr)ren.setPixelRatio(dpr)
 let size=profile34.shadow
 if(sun.shadow.mapSize.x!==size){
  sun.shadow.map?.dispose();sun.shadow.map=null
  sun.shadow.mapSize.set(size,size)
 }
 ren.shadowMap.needsUpdate=true
 budget34.reset()
 $('level34').textContent=profile34.title
}
function configure34(){
 let select=$('quality34')
 if(!profiles34[requested34])requested34='auto'
 select.value=requested34
 quality34(requested34==='auto'?'normal':requested34)
 select.onchange=()=>{
  requested34=select.value;save('quality34',requested34)
  lastChange34=performance.now();quality34(requested34==='auto'?'normal':requested34)
  paint()
 }
}
function adapt34(now){
 const next=budget34.sample(now,tier34,!wave.active&&requested34==='auto'&&!paused&&!document.hidden&&now-lastChange34>=3000)
 if(next){quality34(next);lastChange34=now}
}
// Réunir les pièces opaques des personnages et animaux. Le graphe d'animation
// continue à calculer les mouvements articulés, les lots envoient les poses au GPU.
const actorMaterial34=new T.MeshStandardMaterial({flatShading:true,roughness:1})
// Même brume que le sol pour éviter que les passants se détachent à l’aube.
actorMaterial34.onBeforeCompile=shader=>{
 Object.assign(shader.uniforms,{band58,detail39,mistMix:haze,cloudMix:cloud,nightMix:night,seconds:grainTime})
 shader.vertexShader='varying vec3 actor415;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  actor415=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  #include <project_vertex>`)
 shader.fragmentShader=cloudCode+'varying vec3 actor415;uniform float seconds;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec2 sky29=weather29(actor415.xz,seconds);
  outgoingLight*=sky29.x;
  outgoingLight=mix(outgoingLight,mix(vec3(.69,.76,.82),vec3(.127,.175,.273),nightMix),sky29.y*clamp(1.-actor415.y*.6,0.,1.)*.68);
  #include <opaque_fragment>`)
}
let actorBatches34=[]
function poolActors34(){
 actorBatches34=[]
 const groups=new Map()
 for(const parent of [live,theatre])parent.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||![stone,round,bench].includes(o.geometry)||o.material.emissive?.getHex()!==0)return
  let list=groups.get(o.geometry)
  if(!list)groups.set(o.geometry,list=[])
  o.layers.disable(0);list.push(o)
 })
 for(const [shape,list] of groups){
  let batch=batch33(shape,actorMaterial34,list.length)
  batch.instanceColor=new T.InstancedBufferAttribute(new Float32Array(list.length*3),3).setUsage(T.DynamicDrawUsage)
  actorBatches34.push({batch,list})
 }
}
function updateActors34(){
 live.updateMatrixWorld();theatre.updateMatrixWorld()
 for(let {batch,list} of actorBatches34){
  let count=0
  for(let o of list){
   let parent=o
   while(parent&&parent.visible)parent=parent.parent
   if(parent)continue
   const e=o.matrixWorld.elements
   if(!inView34(e[12],e[13],e[14],.27))continue
   batch.setMatrixAt(count,o.matrixWorld);batch.setColorAt(count,o.material.color);count++
  }
  batch.count=count;batch.visible=count>0
  batch.instanceMatrix.needsUpdate=true;batch.instanceColor.needsUpdate=true
 }
}
let cam34
function inView34(x,y,z,margin){
 if(sailing419)return true
 const e=cam34
 const scale=viewSlope?max(0,1-viewSlope*(x*e[2]+y*e[6]+z*e[10]+e[14]+viewDepth)):1
 return abs(x*e[0]+y*e[4]+z*e[8]+e[12])<camera.right*scale+margin&&abs(x*e[1]+y*e[5]+z*e[9]+e[13])<camera.top*scale+margin
}
// Un exemplaire compact est réservé aux gros plans. La carte intégrale reste
// disponible pour la carte d'ombres, les animations de pose et les sauvegardes.
function compactBatch(m,geometry){
 const out=new T.InstancedMesh(geometry,m.material,m.count)
 out.frustumCulled=out.castShadow=false;out.receiveShadow=true
 out.instanceMatrix.setUsage(T.DynamicDrawUsage)
 if(m.instanceColor)out.instanceColor=new T.InstancedBufferAttribute(new Float32Array(m.count*3),3).setUsage(T.DynamicDrawUsage)
 m.add(out)
 return out
}
function subset34(m){
 const view=m.userData.view34??=compactBatch(m,m.geometry)
 const small=m.userData.distance.mid||lib[m.name+'#far']
 const split=viewSlope>.015&&small&&m.geometry===lib[m.name]&&tier34!=='rich'
 const far=split?(m.userData.far34??=compactBatch(m,small)):null
 if(!split&&m.userData.far34)m.userData.far34.visible=false
 view.geometry=m.geometry
 const state=view.userData
 if(state.cx!==cx||state.cy!==cy||state.cz!==cz||state.yaw!==yaw||state.angle!==angle||
    state.span!==span||state.top!==camera.top||state.matrix!==m.instanceMatrix.version||state.tint!==m.instanceColor?.version||
    state.far!==far||state.pixels!==cv.width||state.tier!==tier34||state.slope!==viewSlope||state.height!==cam34[14]){
  Object.assign(state,{cx,cy,cz,yaw,angle,span,top:camera.top,matrix:m.instanceMatrix.version,tint:m.instanceColor?.version,
   far,pixels:cv.width,tier:tier34,slope:viewSlope,height:cam34[14]})
  const src=m.instanceMatrix.array,e=cam34
  const cutoff=cv.width/span/(tier34==='lean'?95:65)
  const flags=far?(state.flags??=new Uint8Array(m.count)):null
  view.count=0
  if(far)far.count=0
  for(let i=0;i<m.count;i++){
   const start=i*16,x=src[start+12],y=src[start+13],z=src[start+14]
   if(!inView34(x,y,z,.98))continue
   let batch=view
   if(far){
    const scale=1-viewSlope*(x*e[2]+y*e[6]+z*e[10]+e[14]+viewDepth)
    flags[i]=scale>max(1.23,cutoff)*(flags[i]?.93:1.07)?1:0
    if(flags[i])batch=far
   }
   const n=batch.count++,dst=batch.instanceMatrix.array
   for(let k=0;k<16;k++)dst[n*16+k]=src[start+k]
   if(batch.instanceColor)for(let k=0;k<3;k++)batch.instanceColor.array[3*n+k]=m.instanceColor.array[3*i+k]
  }
  for(const out of [view,far])if(out){
   out.instanceMatrix.needsUpdate=true
   if(out.instanceColor)out.instanceColor.needsUpdate=true
  }
 }
 m.layers.disable(0);view.visible=view.count>0
 if(far)far.visible=far.count>0
}
function prepare34(){
 prints.view(cv.width/span,1-thaw.value)
 const glow=wanderer?.pose
 if(glow&&(!onMap||sailing419||foyer))houseLight.value.set(glow.x,glow.y,glow.z,1)
 else houseLight.value.w=0
 houseSight.value.set(cx,cy,cz,(trackingHouse||visitingHouse)&&wanderer&&!tour44?1:0)
 if(follow?.role38===2)aisle38.value.set(cx,cz,sin(yaw),cos(yaw));else aisle38.value.set(0,0,0,0)
 cam34=camera.matrixWorldInverse.elements
 const refresh=ren.shadowMap.needsUpdate
 // Les détails sous le pixel reviennent au rapprochement et en photo.
 // Deux seuils évitent de permuter les modèles au moindre geste.
 overview34=tier34==='rich'&&touch34.matches&&tileList.length>30&&!photoTools?.active&&
  !foyer&&!sailing419&&!tour44&&cv.clientWidth/span<(overview34?38:32)
 const pixels=(overview34?min(cv.width,cv.clientWidth*1.35):cv.width)/span
 const far=overview34?profiles34.normal.far:profile34.far
 const level=overview34?'normal':tier34
 for(let m of world.children)if(m.isInstancedMesh){
  if(m.name.startsWith('Proche')){
   m.visible=pixels>(tier34==='lean'?103:53)
   m.castShadow=false
   continue
  }
  const home=/^(MaisonGorge|MaisonVent|MaisonEncre|MaisonSel|MaisonCap|Bretonne|Chalet|Longere|Alpage|Colombages|Brique|Pecheur|Auberge)/.test(m.name)
  if(home&&!lib[m.name+'#far']&&pixels<55&&far)facade415(m.name)
  const small=lib[m.name+'#far']
  const previous=m.userData.distance?.level
  const coast=distanceModel(m,lib,pixels,level)
  if(coast)m.geometry=coast
  else if(small){
   const cutoff=(home?min(48,far):far)*(m.material===straw||m.name.startsWith('Bouquet')?1.32:1)
   if(pixels<cutoff*(previous?1:.92))m.geometry=small
   else if(previous||pixels>cutoff*1.08)m.geometry=lib[m.name]
  }else if(previous)m.geometry=lib[m.name]
  if(m.userData.detailShadow===undefined)m.userData.detailShadow=/^(Corolles39|Bouquet|Boutons-or|Fleurs|Touffe39|Roseaux|Oyat37|Fougere|Bloc39|Jardin|Massette37|GaletsVent|MousseVent|Champignon|Nenuphar37|ArmerieOpale|SalicorneOpale)/.test(m.name)
  if(m.userData.detailShadow)m.castShadow=!far||pixels>far*.87
  if(!sailing419&&span<9.5&&!refresh&&m.count>=10&&!drop&&!seasonFade)subset34(m)
  else{
   m.layers.enable(0)
   if(m.userData.view34)m.userData.view34.visible=false
   if(m.userData.far34)m.userData.far34.visible=false
  }
 }
 if(refresh)lastShadow34=clock
 updateActors34()
}

let animatePose=false;ren.shadowMap.autoUpdate=false;
$('place').onclick=()=>{
 if(!ghost){if(board.tiles.size===37)start(true);return}
 unlockSound();finishPose();animatePose=!paused
 if(mode===4&&history.length%9===8&&history.length<35&&!paused)takeSeasonSnapshot()
 history.push([ghost.q,ghost.r,choice,season,selected]);replay()
 if(paused)playSound('tile_place_1',.44)
};
if($('undo'))$('undo').onclick=()=>{finishPose();history.pop();replay();fit()};
$('reset').onclick=()=>{if(!history.length||confirm('Effacer les poses de cette scène ?'))start(true)};
$('preset').onchange=()=>{const i=$('preset').selectedIndex;if([31,41,42,43].includes(i)){preferredSeason=i===42?1:i===43?0:2;$('season').selectedIndex=preferredSeason}start()};$('season').onchange=()=>{if(!paused)takeSeasonSnapshot();draw()};
$('rotate').onclick=()=>{follow=null;yaw+=PI/3;fit()};$('fit').onclick=fit;
let balcony=null
function cameraView(){return {cx,cy,cz,span,yaw,angle,aspect:cv.clientWidth/cv.clientHeight,autoFrame}}
function placeCamera(view){
 if(view)({cx,cy,cz,span,yaw,angle}=view)
}
function endLookout(){
 photoTools?.close()
 const previous=balcony?.close()
 if(!previous)return
 shown=grid.visible=!campaign.game.ended
 autoFrame=previous.autoFrame
 placeCamera(previous)
 ui()
 if(autoFrame&&abs(previous.aspect-cv.clientWidth/cv.clientHeight)>.001)fit()
 else paint()
}
$('grid').onclick=()=>{
 if(!campaign){
  if(!shown&&span<6)fit()
  shown=grid.visible=!shown
  if(ghost){ghost=null;draw()}else{ui();paint()}
  return
 }
 if(balcony.active){endLookout();return}
 if(!shown&&!campaign.game.ended){shown=grid.visible=true;autoFrame=true;ui();fit();return}
 if(tour44||departure||onMap||seasonMode||choosingHouse||campaign.pending)return
 finishPose();finishLanding();hideTreeNotice()
 if(trackingHouse)unfollowHouse()
 follow=null;ghost=null;shown=grid.visible=false
 refreshPreview()
 const view=cameraView(),sites=viewpoints(tileList,islandTree?.origin,homes,monuments)
 const scenery=tileList.filter(t=>t.f!==2)
 const land=scenery.length?viewpoints(scenery,islandTree?.origin,[],[]):sites
 const life=[]
 for(const {target,size} of views){
  if(life.length>=8||!target?.visible||!target.parent||!target.position||!workers38.some(w=>w.target===target))continue
  const p=target.getWorldPosition(new T.Vector3())
  if(hypot(p.x,p.z)<.02||life.some(v=>hypot(v.x-p.x,v.z-p.z)<1.9))continue
  life.push({x:p.x,y:p.y+.15,z:p.z,width:max(2.4,size)})
 }
 if(!life.length&&homes.length)life.push(...viewpoints([],null,homes,[]))
 placeCamera(balcony.start(view,cameraView,sites,view.aspect,paused||reducedHouse.matches,campaign.game.ended,{land,life}))
 hud419.wake()
 paint()
}
$('photo').onclick=()=>balcony?.active&&!nature?.watching?photoTools.capture():shootPhoto()
function shootPhoto(format='full',hd=false){
 const ratio=ren.getPixelRatio(),before=grid.visible
 const big=hd&&max(cv.width,cv.height)<2048
 try{
  if(big)ren.setPixelRatio(2048/max(cv.clientWidth,cv.clientHeight))
  grid.visible=false;paint()
  let sheet=cv
  if(format==='card'){
   sheet=postcard(cv,campaign.story.name,campaign.game.score,campaign.earned)
  }else{
   if(format!=='full'){
    const {x,y,w,h}=photoCrop(cv.width,cv.height,format)
    sheet=document.createElement('canvas');sheet.width=Math.round(w);sheet.height=Math.round(h)
    sheet.getContext('2d').drawImage(cv,x,y,w,h,0,0,sheet.width,sheet.height)
   }
   const link=document.createElement('a')
   link.download='Cent-Saisons-'+SEASONS[season]+'.png';link.href=sheet.toDataURL();link.click()
  }
  const portrait=nature?.photo(cv)
  if(campaign?.game&&(!campaign.developer||!portrait)){
   const c=campaign,{id,data}=c
   keepPhoto(sheet,c.story.name+' · '+seasonNames[season],portrait,()=>{
    if(portrait&&c.discoverWonders&&c.data===data)c.save({photo:id})
   })
  }
 }finally{
  if(big)ren.setPixelRatio(ratio)
  grid.visible=before;paint()
 }
}
function zoom(k,queue=false){nature?.stop(false);if(campaignRoot&&!onMap&&!balcony?.active&&!ghost)firstGesture(campaign,'zoom');balcony?.stop();finishLanding();if(trackingHouse)unfollowHouse();autoFrame=false;mixAt=-1
 const oldSpan=span
 span=min(board.free?max(65,overviewSpan*1.4):65,max(1.15,span*k))
 if(span<oldSpan&&campaign&&tileList.length>30&&Number.isFinite(ghost?.x)&&Number.isFinite(ghost.z)){
  const weight=1-(span/oldSpan)**1.5
  cx+=(ghost.x-cx)*weight;cz+=(ghost.z-cz)*weight
 }
 if(queue)cameraDirty34=true;else paint()}
$('plus').onclick=()=>zoom(.79);$('minus').onclick=()=>zoom(1.26);
let treeTimer
let treeVisit=null
function hideTreeNotice(){
 if(treeVisit)document.body.classList.remove('meetingTree')
 treeVisit=null
 clearTimeout(treeTimer)
 if(campaignRoot)$('treeNotice').hidden=true
}
function listenToTree(arrival=false){
 const el=$('treeNotice')
 el.classList.toggle('firstTree',islandTree.ratio===0)
 el.querySelector('b').textContent=islandTree.title
 el.querySelector('span').textContent=arrival&&!islandTree.ratio?
  'Voici l’Arbre du Souvenir. Chaque île a le sien. Sous la mer, ses racines respirent encore. Sème tes graines et elles soulèveront Brindelune.':islandTree.line
 el.hidden=false
 islandTree.touch(clock)
 clearTimeout(treeTimer)
 treeTimer=setTimeout(hideTreeNotice,islandTree.ratio===0?8200:5200)
 playSound('seed_leaf',.14)
}
function canObserve(){
 return nature&&!onMap&&!tour44&&!departure&&!drop&&!seasonMode&&!choosingHouse&&!trackingHouse&&
  !travelTools?.active&&!nature.watching&&!$('final').open
}
function tap(x,y,pressed,waking=false){
 if(onMap||tour44)return
 if(nature?.watching){$('fieldReturn').click();return}
 balcony?.stop()
 if(frost){frost.frame=null;finishFrost();paint()}
 if(cameraDirty34)paint()
 const r=cv.getBoundingClientRect()
 const cursor=new T.Vector2((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2)
 if(viewSlope){
  // La matrice intermédiaire n’est ni une caméra perspective standard
  // ni celle du plateau. Utiliser deux points du rayon réellement affiché.
  const start=new T.Vector3(cursor.x,cursor.y,-1).unproject(camera)
  ray.set(start,new T.Vector3(cursor.x,cursor.y,1).unproject(camera).sub(start).normalize())
 }else ray.setFromCamera(cursor,camera)
 if(!balcony?.active&&travelTools?.active&&travelTools.tap(travelModels.pick(camera,x-r.left,y-r.top,r.width,r.height)))return
 if(visitingHouse&&knockHouse(x,y,r))return
 if($('final').open&&chapterUI.dismissReview(x,y))return
 const plot=shown&&ray.intersectObjects(targets,false)[0]?.object.userData
 if(!plot&&!waking&&!balcony?.active&&canObserve()&&lens.select(x,y))return
 const hit=canObserve()&&(pressed||nature.pick(camera,x-r.left,y-r.top,r.width,r.height))
 // Ne jamais détourner la confirmation d’une graine ou le point doré du guide.
 const reserved=plot&&(campaign?.target||ghost&&ghost.q===plot.q&&ghost.r===plot.r)
 if(hit&&!hit.trace&&!reserved){
  let precise=hit.direct
  if(plot){
   const p=new T.Vector3(plot.x,.015,plot.z).project(camera)
   const dot=hypot(x-r.left-(1+p.x)*r.width/2,y-r.top-(1-p.y)*r.height/2)
   precise=dot>8&&(hit.direct||hit.dist+3<dot)
  }
  if(precise&&nature.observe(hit))return
 }
 if(waking)return
 if(!seasonMode&&wanderer&&!choosingHouse&&!plot&&knockHouse(x,y,r))return
 if(!balcony?.active&&!seasonMode&&!choosingHouse&&relicViews.length){
  // Laisser la priorité aux cases à poser. En vue libre, élargir le toucher.
  const hit=ray.intersectObjects(relicViews,false)[0]
  const found=hit?.object||relicViews.find(o=>{
   const p=o.position.clone().project(camera)
   return o.scale.x>0&&hypot(x-r.left-(p.x+1)*r.width/2,y-r.top-(1-p.y)*r.height/2)<20
  })
  if(found&&!plot){
   collectRelic(found.userData.item.id)
   return
  }
 }
 // De près, le tronc masque parfois un banc de sable derrière le hameau.
 if(!seasonMode&&islandTree&&!choosingHouse&&!ghost&&!drop&&(!plot||span<=7)&&
    islandTree.hit(camera,x-r.left,y-r.top,r.width,r.height,span)){
  listenToTree()
  return
 }
 if(hit&&!plot&&!ghost&&!campaign?.target&&nature.observe(hit))return
 hideTreeNotice()
 if(!shown)return
 let t=plot||undefined
 // Au centre d’un hexagone, les six triangles partagent un sommet.
 // Si le rayon passe entre eux par arrondi, vérifier la case sur son plan.
 if(!t&&ray.ray.intersectPlane(plane,point)){
  t=targets.find(({userData:a})=>margin(point.x-a.x,point.z-a.z)>=A-1.91*cos(PI/6))?.userData
 }
 if(!t){if(ghost){ghost=null;refreshPreview()}return}
 if(choosingHouse){inspectHousePlot(t);return}
 const same=ghost&&ghost.q===t.q&&ghost.r===t.r
 if(seasonMode){seasonTap(t,same);return}
 if(campaign&&same){submitCampaign();return}
 ghost=same?null:t
 if(hasShoals()&&ghost)playSound('shoal',.13)
 refreshPreview()
}
let tilt=null,tiltStart,fingers=new Map(),moved=false,origin,swipe=false,pressedAnimal
cv.onpointerdown=e=>{
 if(treeVisit){
  const close=treeVisit.zoom>.04
  hideTreeNotice();paint()
  if(close)return
 }
 finishLanding()
 follow=null;cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)
 moved=fingers.size>1;origin=e
 if(fingers.size===2)tiltStart={span,yaw,cx,cz,autoFrame}
 const building=campaign&&shown&&!campaign.game.ended&&!onMap&&!tour44&&!sailing419&&!departure&&!foyer&&!balcony?.active
 tilt=(building||balcony?.active)&&fingers.size===2?tiltGesture([...fingers.values()],angle,cv.clientHeight,!!building):null
 pressedAnimal=null
 if(!moved&&canObserve()){
  const r=cv.getBoundingClientRect()
  pressedAnimal=nature.pick(camera,e.clientX-r.left,e.clientY-r.top,r.width,r.height)
 }
 lens.cancel()
 if(!moved&&canObserve()&&!balcony?.active&&!campaign?.target&&!treeVisit)
  lens.press(e,()=>fingers.size===1&&fingers.has(e.pointerId)&&!moved&&canObserve())
 swipe=!balcony?.active&&!moved&&e.pointerType==='touch'&&campaign?.memory&&!onMap&&!tour44&&
  (span>=overviewSpan*.94||$('final').open&&!$('houseVisit').hidden)
}
const distance=([a,b])=>hypot(a.clientX-b.clientX,a.clientY-b.clientY)
const bearing=([a,b])=>Math.atan2(b.clientY-a.clientY,b.clientX-a.clientX)
cv.onpointermove=e=>{
 let old=fingers.get(e.pointerId)
 if(!old)return
 if(distance([origin,e])>7)lens.cancel()
 const prev=[...fingers.values()]
 fingers.set(e.pointerId,e)
 if(fingers.size>1){
  hud419?.move()
  if(trackingHouse)unfollowHouse()
  const next=[...fingers.values()],l=distance(next)
  if(l>12&&distance(prev)>12){
   const pitch=tilt?.(next)
   if(pitch!==undefined){
    // Les événements des deux doigts arrivent séparément. Éliminer la
    // petite rotation provisoire produite par le premier des deux.
    span=tiltStart.span;yaw=tiltStart.yaw
    cx=tiltStart.cx;cz=tiltStart.cz
    if(balcony?.active)balcony.tilt()
    else{constructionPitch=pitch;autoFrame=tiltStart.autoFrame}
    angle=pitch;cameraDirty34=true
    return
   }
   yaw+=bearing(next)-bearing(prev)
   zoom(distance(prev)/l,true)
  }
  return
 }
 if(swipe){
  const x=abs(e.clientX-origin.clientX),y=abs(e.clientY-origin.clientY)
  if(e.timeStamp-origin.timeStamp<650&&(y<12||x>1.55*y))return
  swipe=false
  // Rattraper le déplacement lorsque le doigt s’écarte de l’horizontale.
  old=origin
 }
 if(hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>7)moved=true
 if(!moved)return
 nature?.stop(false)
 balcony?.stop()
 hud419?.move()
 if(trackingHouse)unfollowHouse()
 autoFrame=false
 const k=span/cv.clientWidth,x=(old.clientX-e.clientX)*k,z=(old.clientY-e.clientY)*k/max(.34,sin(angle))
 cx+=x*cos(yaw)+z*sin(yaw);cz+=-x*sin(yaw)+z*cos(yaw);cameraDirty34=true
}
cv.onpointerup=e=>{
 if(!fingers.delete(e.pointerId))return
 const hit=pressedAnimal;pressedAnimal=null
 if(lens.cancel()){swipe=false;return}
 if(swipe){
  swipe=false
  const dx=e.clientX-origin.clientX,dy=e.clientY-origin.clientY
  if(abs(dx)>=min(80,cv.clientWidth*.17)&&abs(dx)>1.55*abs(dy)&&e.timeStamp-origin.timeStamp<650){
   chapterUI.changeSeason(dx<0?1:-1)
   return
  }
 }
 const waking=hud419?.consumed(e)
 if((!waking||hit&&!hit.trace)&&!moved&&!fingers.size&&e.button===0&&distance([origin,e])<=7)
  tap(hit?origin.clientX:e.clientX,hit?origin.clientY:e.clientY,hit,waking)
}
cv.onlostpointercapture=()=>lens.cancel()
cv.onpointercancel=e=>{lens.cancel();pressedAnimal=null;fingers.delete(e.pointerId);moved=true;swipe=false}
cv.onwheel=e=>{lens.cancel();if(treeVisit)hideTreeNotice();e.preventDefault();hud419?.move();zoom(e.deltaY<0?.89:1.12,true)}
// Réserver les deux lisières du bilan sans rogner l’île ni bloquer les gestes.
let reviewFrame=null,landing=null
function finishLanding(){
 if(!landing)return
 const target=landing.to
 ;({cx,cy,cz,span,angle,reviewFrame}=target)
 landing=null
}
function moveLanding(){
 const {from,to,started}=landing,t=smooth01((clock-started)/1.2)
 const ease=k=>from[k]+(to[k]-from[k])*t
 cx=ease('cx');cy=ease('cy');cz=ease('cz');angle=ease('angle');span=ease('span')
 reviewFrame={...to.reviewFrame,x:to.reviewFrame.x*t,y:to.reviewFrame.y*t}
 if(t>=1)finishLanding()
}
function frameReview(){
 wave.stop()
 finishLanding()
 const panel=$('final')
 reviewFrame=null
 ren.setSize(cv.clientWidth,cv.clientHeight,false)
 if(panel.open){
  const head=panel.querySelector('.horizon').getBoundingClientRect()
  const foot=$('shore').getBoundingClientRect()
  const w=cv.clientWidth,h=cv.clientHeight
  const side=matchMedia('(min-aspect-ratio:6/5) and (min-width:600px)').matches
  const right=side?foot.left:w,bottom=side?h:foot.top
  reviewFrame={x:(w-right)/2,y:(bottom+head.bottom-h)/2,w:right,h:max(100,bottom-head.bottom)}
 }
 fit()
}
function viewSeason(direction=1,target){
 finishLanding()
 if(!campaign.memory||tour44||onMap)return
 cancelDawn415()
 const next=target??(season+direction+4)%4
 if(!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  // Conserver exactement ce qui est visible, même au milieu d’une autre vague.
  // Une saison en avant correspond à un doigt allant de droite à gauche.
  wave.begin(-direction,next,camera,tileList,profile34.particles)
 }else wave.stop()
 $('season').selectedIndex=next
 draw()
 if(wave.active&&bank.season_sweep)playSound('season_sweep',.23)
}
function resize(){if(balcony?.active){ren.setSize(cv.clientWidth,cv.clientHeight,false);balcony.stop();paint();return}if(reviewFrame){chapterUI.reframe();return}ren.setSize(cv.clientWidth,cv.clientHeight,false);if(tileList){if(tour44){moveTour(0);paint()}else if(departure)paint();else if(onMap)mapView();else if(reframeHouse)reframeHouse();else fit()}}
const campaignRoot=$('voyage')
let wishViews=[],relicViews=[]
const relicBirths=new Map()
let housePreview=null,choosingHouse=false,reframeHouse=null
const storyLevels={chest:.235,bell:.25,chime:.31,house:.31,page:.125,find:.20,reveal:.24,shelve:.09}
let lastFind=-1
const storySounds=new Map()
function storySound(id,delay=0){
 if(!soundEnabled||document.hidden||!audioCtx)return
 if(/^tone[012]$/.test(id)){
  playSound('brinde_'+id,.23,delay)
  return
 }
 // Un ramassage immédiat laisse finir le premier signal, sans le doubler.
 if(id==='reveal'&&audioCtx.currentTime-lastFind<.30)return
 if(id==='find')lastFind=audioCtx.currentTime
 const name='brinde_'+id
 // Éteindre la résonance précédente avant une nouvelle découverte.
 if(['find','reveal','shelve','chest','bell','chime'].includes(id))for(const [node,gain] of storySounds){
  gain.gain.setTargetAtTime(0,audioCtx.currentTime,.032)
  node.stop(audioCtx.currentTime+.14)
 }
 playSound(name,storyLevels[id],delay)
}
function coffer(id,after,slot=campaign.chestIndex(id),fromIsland=false){
 if($('lockPanel').open)return
 let woven=false,origin
 const local=campaign.id===id&&!onMap
 const chest=locks[id]?.chests
 if(chest){
  if(!campaign.takeChest(id,slot)){
   if(campaign.failed)$('welcome').textContent='Impossible de ranger ce coffre. Libère de la place et réessaie.'
   return
  }
  const o=local&&relicViews.find(node=>node.userData.item.slot===slot)
  if(o){
   if(fromIsland){
    const p=o.position.clone().project(camera),rect=cv.getBoundingClientRect()
    origin={x:rect.left+rect.width*(1+p.x)/2,y:rect.top+rect.height*(1-p.y)/2,size:max(14,2*o.scale.x*rect.width/span)}
   }
   o.parent.visible=false
   relicViews=relicViews.filter(node=>node!==o)
   relicBirths.delete(o.userData.item.id)
   ui();paint()
  }
  storySound('chest')
 }
 chapterUI.tales.clear()
 inspectLock(campaign,id,storySound,({solved,closed})=>{
  if(solved&&local){
   woven=locks[id].loom||locks[id].echo
   if(woven){
    for(const node of relicViews)node.parent.visible=false
    relicViews=[]
   }
   if(!campaign.memory)ui()
   paint()
  }
  if(closed&&woven&&!paused&&!onMap&&tileList.length){
   const xs=tileList.map(t=>t.x)
   loomGust.value.set(clock,min(...xs)-4,max(...xs)+4)
  }
  if(closed)after?.()
 },slot,origin)
}
function collectRelic(id){
 if(locks[campaign.id]?.chests){
  const slot=campaign.volume.objects.findIndex(o=>o.id===id)
  coffer(campaign.id,null,slot,true)
  return
 }
 if(id==='casket'||locks[campaign.id]?.loom||locks[campaign.id]?.echo){
  if(campaign.puzzleReady)coffer(campaign.id)
  else chapterUI.tales.machine(campaign.id)
  return
 }
 const o=relicViews.find(node=>node.userData.item.id===id)
 if(!o||!campaign.collect(id))return
 chapterUI.tales.clear()
 const p=o.position.clone().project(camera),rect=cv.getBoundingClientRect()
 const x=rect.left+rect.width*(1+p.x)/2,y=rect.top+rect.height*(1-p.y)/2
 const clamp=(n,lo,hi)=>max(lo,min(hi,n))
 const origin={x:clamp(x,rect.left+10,rect.right-10),y:clamp(y,rect.top+10,rect.bottom-10),size:max(14,2*o.scale.x*rect.width/span)}
 o.parent.visible=false
 relicViews=relicViews.filter(node=>node!==o)
 ui();paint()
 treasure(campaign.volume.objects.find(v=>v.id===id),origin,campaign.book.items.length,storySound,campaign.volume.action)
}
let announceTimer,priorRelics=[]
function storyProgress(found,first=false){
 clearTimeout(announceTimer)
 if(campaign.game.ended)return
 const game=campaign.game
 announceTimer=setTimeout(()=>{
  if(onMap||game!==campaign.game||document.hidden)return
  const active=found.filter(o=>campaign.markers.some(item=>item.id===o.id))
  if(first&&islandTree&&campaign.id===1&&!campaign.memory&&!campaign.data.plays[1]&&!campaign.data.treeMet&&
     !ghost&&!document.querySelector('dialog[open]')){
   listenToTree(true)
   if(!paused&&!reducedHouse.matches&&autoFrame&&shown&&!fingers.size&&!guideHidden(campaign))
    treeVisit={start:performance.now(),at:islandTree.origin}
   campaign.data.treeMet=true
   campaign.save()
   // Laisser le guide jouable. Une pose ou un départ annule ce rappel.
   announceTimer=setTimeout(()=>{
    if(!onMap&&game===campaign.game&&!document.hidden&&!ghost&&$('treeNotice').hidden&&!document.querySelector('dialog[open]'))chapterUI.tales.announce([],true)
   },8400)
   return
  }
  if(!ghost)chapterUI.tales.announce(active,first)
  if(active.length&&!document.querySelector('dialog[open]'))storySound('find')
 },first?390:paused?120:760)
}
let campaign,chapterUI,bookUI,onMap=false,showEnd=false,tour44=null
const visualTile=t=>t.family==='ruins'?3:t.family==='meadow'&&t.variant===3?11:keys.indexOf(t.family)
function offeredPose({q,r},f){
 return paused||reducedHouse.matches?null:{q,r,f,offered:true}
}
function syncCampaign(placed,reframe=false,seedOrigin=null,bonus=null,priorLife=null){
 if(!placed)loomGust.value.x=-100
 const g=campaign.game
 board=g.board;score=g.score;choice=g.current?visualTile(g.current):0
 ledger=campaign.turns
 for(const t of ledger)t.f=visualTile(t.tile)
 // Les animations de pose ajoutent leurs objets 3D à une copie du tour.
 lastTurn=ledger.length?{...ledger.at(-1)}:null
 // Le gel a pu déplacer la dernière terre. Garder le journal historique intact.
 if(lastTurn&&g.cycle?.edits.some(e=>e.n===g.placements&&e.from===key(lastTurn.q,lastTurn.r)))lastTurn=null
 history=ledger.map(t=>[t.q,t.r,t.f,t.s])
 $('season').selectedIndex=SEASONS.indexOf(g.season)
 ghost=null;shown=!g.ended
 queued=placed&&!paused?lastTurn:null
 if(bonus){
  if(placed){if(queued)queued.bridge={q:bonus.q,r:bonus.r}}
  else queued=offeredPose(bonus,visualTile(board.get(bonus.q,bonus.r)))
 }
 if(queued){
  if(priorLife)queued.priorLife=priorLife
  queued.seedOrigin=seedOrigin
  const piece=grid.getObjectByName('Miniature')
  if(piece){grid.remove(piece);queued.piece=piece}
 }
 bookUI.refresh()
 const items=locks[campaign.id]?campaign.book.items.map(id=>({id})):campaign.waitingItems
 const found=placed?items.filter(o=>!priorRelics.includes(o.id)):[]
 // Une découverte garde la priorité sonore sur les récompenses de cette pose.
 if(queued&&found.length&&!g.ended)queued.discovery=true
 priorRelics=items.map(o=>o.id)
 for(const o of found)if(!paused)relicBirths.set(o.id,clock+.48)
 showEnd=placed&&g.ended
 if(showEnd&&campaign.pending)document.querySelector('footer').style.minHeight=document.querySelector('footer').offsetHeight+'px'
 if(showEnd&&!campaign.pending)beginDeparture(true)
 draw(false,reframe)
 if(placed&&!g.ended){
  chapterUI.progress()
  storyProgress(found)
 }
 if(showEnd&&!drop)finishChapter()
}
// Garder le centre optique du plateau quand la mer passe sous les barres.
let departure=null
function beginDeparture(fromPose){
 if(!lastTurn||paused||reducedHouse.matches||departure)return
 const rect=cv.getBoundingClientRect(),{x,z}=atCell(lastTurn)
 const shift=(rect.top+rect.height/2-innerHeight/2)/rect.width
 const reach=max(...tileList.map(t=>hypot(t.x-x,t.z-z)))+9
 departure={x,z,reach,shift,offset:shift,sweeping:true,fromPose,start:clock,birds:[]}
 document.body.classList.add('departing')
 document.querySelector('main').inert=true
 ren.setSize(cv.clientWidth,cv.clientHeight,false)
 lastWave(fromPose?0:.9)
}
function lastWave(age){
 const d=departure,t=max(0,(age-1)/2.12)
 d.sweeping=t<1
 banks.uniforms.farewell.value.set(d.x,d.z,d.reach,t<1?t:-1)
 const style=document.body.style
 style.setProperty('--hud',1-smooth01((age-1.72)/1.53))
 style.setProperty('--controls',1-smooth01((age-.16)/1.08))
 style.setProperty('--points',1-smooth01((age-2.52)/.74))
}
function clearDeparture(){
 document.querySelector('footer').style.minHeight=''
 if(!departure)return
 for(const bird of departure.birds)bird.root.removeFromParent()
 departure=null
 banks.uniforms.farewell.value.w=-1
 document.body.classList.remove('departing')
 for(const name of ['--hud','--controls','--points','--titles'])document.body.style.removeProperty(name)
 document.querySelector('main').inert=!!tour44
}
function takeOff(trip,shot){
 const d=departure,t=trip.elapsed,u=smooth01(t/takeoffTime),old=trip.saved
 if(!trip.ritual&&t<=3.5){
  lastWave(d.lead+t)
  document.body.style.setProperty('--titles',smooth01((t-.52)/.98))
  if(d.lead+t>=3.25)document.body.classList.add('flying')
 }
 d.shift=d.offset*(1-u)
 if(trip.ritual&&t<takeoffTime){
  const frame=awakeningFrame(awakeningTime+t,old,trip.ritual.origin,cv.clientWidth/cv.clientHeight,shot)
  ;({cx,cy,cz,angle,span,yaw}=frame)
 }else if(u<1){
  // À fort zoom, ne parcourir la distance qu’à mesure que la vue s’élargit.
  const width=old.span*(span/old.span)**u
  const pan=u*min(1,width/span)
  cx=old.cx+(cx-old.cx)*pan;cz=old.cz+(cz-old.cz)*pan;cy=old.cy+(cy-old.cy)*u
  span=width
  angle=old.angle+(angle-old.angle)*u
 }
 for(const [i,{root,wings}] of d.birds.entries()){
  const a=t-.12-i*.105
  if(a<0){root.visible=false;continue}
  if(a>=2.95){root.removeFromParent();continue}
  root.visible=true
  const side=(i-1.5)*(.42+a*.84)+.35*sin(3*a+i)
  const forward=-a*(1.15+.24*i)
  const dx=sin(old.yaw)*forward+cos(old.yaw)*side,dz=cos(old.yaw)*forward-sin(old.yaw)*side
  root.position.set(d.x+dx,.52+2.9*a+.19*sin(4*a+i),d.z+dz)
  root.rotation.y=Math.atan2(dx,dz)
  root.scale.setScalar(min(3.2,span*.128)*smooth01(a/.29)*(1-smooth01((a-2.1)/.85)))
  for(const [j,w] of wings.entries()){
   w.scale.x=j?1:-1
   w.rotation.z=w.scale.x*(.17+.77*sin(22*a+i))
  }
 }
 if(t>=3.5){
  document.body.classList.add('flying','airborne')
  clearDeparture()
 }
}
function recapPlan(){
 return voyage(board,waterMap,campaign.story.name,yaw)
}
function finishChapter(){
 showEnd=false
 const other=document.querySelector('dialog[open]')
 if(other){
  if(other.id==='notebook'&&campaign.pending)return
  const ended=campaign.game
  if(other.id!=='final')other.addEventListener('close',()=>{
   if(!onMap&&ended===campaign.game&&ended.ended&&!tour44)finishChapter()
  },{once:true})
  return
 }
 if(campaign.pending)return
 if(paused||reducedHouse.matches){clearDeparture();ui();openResult()}
 else launchTour()
}
let recapWonders
function openResult(){
 recapWonders()
 stampResult(campaign,playSound)
 unfollowHouse()
 chapterUI.end()
 const box=$('highlights')
 box.replaceChildren()
 function row(title,value){
  const line=document.createElement('div'),b=document.createElement('b')
  line.textContent=title;b.textContent=value;line.append(b);box.append(line)
 }
 if(campaign.game.cycle&&!campaign.knows('harmony')){
  const h=landscapeGoal(campaign.game)
  row(h.title,h.done?'✓ Réussi':h.progress+' / '+h.target)
 }
 const plan=recapPlan()
 for(const stop of plan.stops)if(stop!==plan.all)row(stop.title,tileCount(stop.count))
 for(const r of campaign.discoveries)if(r.built)row(r.name,signed(r.bonus)+' pts')
 const move=campaign.game.result.bestMove
 if(move)row('Meilleure pose · '+names[keys.indexOf(move.family)],signed(move.pts)+' pts')
}
function tileCount(n){return n+' tuile'+(n>1?'s':'')}
function launchTour(){
 unfollowHouse()
 if(tour44||!campaign.game.ended||onMap)return
 finishLanding()
 const replay=$('final').open
 if(replay)$('final').close()
 reviewFrame=null
 document.body.classList.remove('review')
 finishPose();finishSeason();cancelDawn415();moveBanks36(true)
 follow=null;fingers.clear()
 const ritual=islandTree&&!reducedHouse.matches?{age:0,origin:islandTree.origin}:null
 if(ritual&&!departure){
  // Relecture ou scénario développeur, sans rejouer la dernière pose.
  departure={shift:0,offset:0,birds:[],replay:true}
  document.body.classList.add('departing','flying')
 }
 if(departure){
  departure.sky=lightSnapshot();departure.haze=haze.value
  departure.lead=departure.fromPose?clock-departure.start:.9
  for(let i=0;i<4;i++){
   const root=figure(scene)
   cast33(root,'Hirondelle')
   root.visible=false
   departure.birds.push({root,wings:[cast33(root,'Aile33'),cast33(root,'Aile33')]})
  }
 }
 tour44={plan:recapPlan(),ritual,takeoff:!!departure,replay,elapsed:0,focus:null,marks:0,
  saved:{yaw,angle,cx,cy,cz,span,solar,season,paused,weather:$('weather').value,
   weatherNow:{...weatherNow},weatherType,front,deposit:deposits.value.clone()}}
 // Le survol part toujours du printemps, même après une visite hivernale.
 if(season!==0){
  $('season').selectedIndex=0
  preparing=true
  try{draw()}finally{preparing=false}
 }
 paused=false
 $('weather').value='clear'
 $('flyName').textContent=campaign.story.name
 $('flight').hidden=false
 const houses=board.regions('hamlet').sort((a,b)=>b.cells.length-a.cells.length)[0]
 if(houses){
  const shot=tour44.plan.frame(17.65,cv.clientWidth/cv.clientHeight,tour44.takeoff)
  const v=heart(houses.cells)
  tour44.village={...v,show:finaleFor(campaign.run.harmony),heading:shot.yaw,width:shot.width,y:max(.42,(groundAt(v.x,v.z)?.H(v.x,v.z)??0)+.28)}
 }
 tour44.gift=transmission(campaign,!ritual)
 if(!departure)document.body.classList.add('flying')
 document.querySelector('main').inert=true
 $('leaveFlight').focus({preventScroll:true})
 ren.setSize(cv.clientWidth,cv.clientHeight,false)
 moveTour(0)
 light();paint()
 stamp=performance.now()
}
function travelPalette(trip,palette,elapsed,start){
 if(palette!==season){
  // Le récit et le survol conservent la géométrie
  // et on interpole les palettes en mémoire, sans régénérer le terrain.
  const leaves=new Map([...canopies].map(([id,m])=>[id,m.tones[season]]))
  leaves.needles=larch35[0].size
  trip.fade={leaves,crops:cropShapes36.map(({stages})=>stages[season]),start,light:lightSnapshot()}
  season=palette
 }
 if(trip.fade){
  const age=elapsed-trip.fade.start
  tintLeaves(trip.fade.leaves,age);tintCrop36(trip.fade.crops,age)
  if(age>=3.5)trip.fade=null
 }
}
function awakenTree(trip,dt){
 const r=trip.ritual,d=departure,before=r.age
 r.age=min(awakeningTime,before+dt)
 const aspect=cv.clientWidth/cv.clientHeight
 const frame=awakeningFrame(r.age,trip.saved,r.origin,aspect,trip.plan.frame(0,aspect,true))
 ;({cx,cy,cz,angle,span,yaw}=frame)
 solar=8.35
 d.shift=d.offset*(1-smooth01(r.age/1.6))
 if(!d.replay)lastWave(d.lead+r.age)
 if(d.lead+r.age>=3.25)document.body.classList.add('flying')
 document.body.style.setProperty('--titles',smooth01((r.age-.42)/.88))
 if(!before){
  $('flySpot').textContent=islandTree.title
  $('flySeason').textContent=$('flySize').textContent=''
  $('flyResult').hidden=true
 }
 if(trip.gift)trip.gift.move(r.age)
 $('flyFocus').style.opacity=trip.gift?0:smooth01((r.age-1.6)/.7)*(1-smooth01((r.age-3.64)/.85))
 if(before<2.1&&r.age>=2.1)playSound('brinde_seed',.16)
 if(r.age===awakeningTime){
  d.x=r.origin.x;d.z=r.origin.z;d.offset=0
  mixAt=-1
 }
 return Math.max(0,dt-(r.age-before))
}
function moveTour(dt){
 const trip=tour44
 const intro=trip.ritual?awakeningTime:0
 if(trip.ritual&&trip.ritual.age<intro){
  dt=awakenTree(trip,dt)
  if(trip.ritual.age<intro){
   $('flyTime').style.transform='scaleX('+trip.ritual.age/(intro+trip.plan.duration)+')'
   return
  }
 }
 trip.elapsed+=dt
 const shot=trip.plan.frame(trip.elapsed,cv.clientWidth/cv.clientHeight,trip.takeoff)
 if(shot.done){endTour(true);return}
 solar=shot.solar
 const palette=trip.saved.season===0&&trip.elapsed>=19.75?0:shot.season
 travelPalette(trip,palette,trip.elapsed,palette===0&&shot.season===3?19.75:shot.start)
 const {summer,fall,frost}=shot
 // La neige fond au dernier lever du jour avant la visite du printemps.
 const morning=trip.saved.season===0?smooth01((trip.elapsed-19.75)/3.2):0
 travelTint.value.set(summer-fall,fall-frost,frost*(1-morning))
 thaw.value=1-frost*(1-morning)
 deposits.value.y=trip.saved.deposit.y*(1-summer+morning)+.36*frost*(1-morning)
 yaw=shot.yaw;angle=shot.pitch;span=shot.width;cx=shot.x;cz=shot.z;cy=.27
 if(departure)takeOff(trip,shot)
 if(trip.focus!==shot.stop||trip.index!==palette){
  trip.focus=shot.stop;trip.index=palette
  $('flySeason').textContent=seasonNames[season]
  $('flySpot').textContent=shot.stop.title
  $('flySize').textContent=tileCount(shot.stop.count)
 }
 $('flyTime').style.transform='scaleX('+(intro+trip.elapsed)/(intro+trip.plan.duration)+')'
 const t=intro+trip.elapsed
 trip.gift?.move(t)
 $('flyFocus').style.opacity=trip.gift&&t<6.58?0:shot.opacity
 $('flyResult').hidden=trip.elapsed<19.85
 if(!$('flyResult').hidden){
  $('flyResult').style.opacity=smooth01((trip.elapsed-19.85)/.48)
  const current=Math.round(score*shot.scoreProgress)
  $('flyScore').textContent=current+' pts'
  const n=campaign.game.thresholds.filter(s=>s<=current).length
  $('flyStars').textContent='★'.repeat(n)+'☆'.repeat(3-n)
  if(n>trip.marks){playSound('point_'+n,.14);trip.marks=n}
 }
}
function endTour(complete=false){
 if(!tour44)return
 const old=tour44.saved
 const dawn=complete&&!tour44.replay
 const from=dawn?{cx,cy,cz,span,angle}:null
 tour44=null
 finishSeason()
 $('flight').hidden=true
 $('bequest').hidden=true
 clearDeparture()
 document.body.classList.remove('flying','airborne')
 document.querySelector('main').inert=false
 paused=old.paused;solar=dawn?9.85:old.solar
 $('weather').value=old.weather
 Object.assign(weatherNow,old.weatherNow)
 weatherType=old.weatherType;front=old.front
 cloud.value=weatherNow.cloud;deposits.value.copy(old.deposit)
 season=old.season
 $('season').selectedIndex=season
 travelTint.value.set(0,0,0);thaw.value=season===3?0:1
 if(season!==0){
  preparing=true
  try{draw()}finally{preparing=false}
 }else{tintLeaves();tintCrop36()}
 yaw=old.yaw;angle=old.angle;span=old.span;cx=old.cx;cy=old.cy;cz=old.cz
 ren.setSize(cv.clientWidth,cv.clientHeight,false)
 shadowTime=-1;light();pause();ui()
 preparing=true
 try{openResult()}finally{preparing=false}
 if(from&&!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  landing={from,to:{cx,cy,cz,span,angle,reviewFrame},started:clock}
  moveLanding()
 }
 paint()
 stamp=performance.now()
}
function sendCard(){
 wave.stop()
 finishLanding()
 if(!campaign.game.ended||onMap||tour44)return
 const old={cx,cy,cz,angle,span,follow,solar,reviewFrame}
 const {all}=recapPlan()
 // Réserver la hauteur de la légende même en orientation paysage.
 try{
  reviewFrame=null;follow=null;cx=all.x;cz=all.z;cy=.42;angle=.84
  span=(2*all.radius+2)*max(1.13,cv.clientWidth/cv.clientHeight*.87)
  solar=rises415[season]+3.3
  light();paint()
  const card=postcard(cv,campaign.story.name,score,campaign.game.result.stars,cardEdition())
  keepPhoto(card,campaign.story.name+' · '+score+' pts')
 }finally{
  ;({cx,cy,cz,angle,span,follow,solar,reviewFrame}=old)
  light();paint()
 }
}
function clearIsland(){
 constructionPitch=null
 resonance.reset()
 lee.frame(noClosures,0,0,true)
 lens.reset()
 cliffStarts.clear()
 prints.reset()
 nature?.clear()
 travelTools?.reset()
 travelModels.clear()
 clearGesture()
 dryGround.clear()
 photoTools?.close();balcony?.close()
 clearHorizon()
 encounters.reset(clock)
 passing=null
 skyReflection(null)

 seasonMode=null;$('cyclePanel').close()
 perfMeter?.interrupt()
 quietSky()
 hideTreeNotice()
 clearDeparture()
 banks.reset();reflections.reset();seeds444.reset()
 $('mailNotice').hidden=true
 unfollowHouse();wanderer=null;visitingHouse=false
 choosingHouse=false;document.body.classList.remove('choosingHouse')
 clearTimeout(announceTimer);relicBirths.clear();priorRelics=[]
 chapterUI.clearNews()
 showEnd=false;cancelDawn415()
 finishPose();finishSeason();seasonSource=null;follow=null;ghost=null
 fauna=[];tracks=[];queued=null;farmAges36.clear();bankMode36=-1
}
// Le modèle de campagne est reconstruit une seule fois. L’atlas conserve
// l’horloge de la traversée et le bouton Passer jusqu’au dernier plan.
const hud419=campaignRoot&&immersion(cv,()=>!photoTools?.active&&balcony?.active||!balcony?.active&&!lens.active&&!nature?.watching&&!onMap&&!ghost&&!seasonMode&&!choosingHouse&&!campaign.target&&
 !campaign.pending&&!campaign.game.ended&&!tour44&&!fingers.size&&$('playHouse').hidden&&!$('advice').classList.contains('teaching'))
const stage419=crossingStage(scene,sea)
let aspect419,marks419,light419
let sailing419=false,last419=0
function prepare419(id,options){
 leaveTitle()
 if(!campaign.open(id,options))return false
 clearIsland()
 if(options.original)travelTools.visit(true)
 $('hour').value=solar=campaign.run.hour??8
 preparing=true;mode=-1;angle=.84;yaw=0
 const atlas=onMap
 sailing419=atlas
 try{
  onMap=false
  syncCampaign(false)
  fit()
 }finally{onMap=atlas;preparing=false}
 sailing419=true;last419=0
 aspect419=cv.clientWidth/cv.clientHeight
 light419=lightSnapshot()
 marks419=grid.children.map(o=>[o.material,o.material.opacity])
 for(const o of relicViews)o.parent.visible=false
 return true
}
function approach419(kit,area,port,id,time,t){
 if(aspect419!==area.aspect){
  aspect419=area.aspect
  preparing=true;onMap=false
  try{fit()}finally{onMap=true;preparing=false}
 }
 const dt=last419?max(0,min(.1,time-last419)):0
 last419=time
 clock+=dt;grainTime.value=clock
 // Retrouver la lumière de la sauvegarde en quittant les eaux régionales.
 const dawn=smooth01((t-handover)/.181)
 night.value=light419.night*dawn
 blush.value=light419.blush*dawn
 sun.color.lerpColors(kit.sun.color,light419.light,dawn)
 sun.position.lerpVectors(kit.sun.position,light419.pos,dawn)
 sky.color.lerpColors(kit.air.color,light419.sky,dawn)
 sun.intensity=kit.sun.intensity+(light419.strength-kit.sun.intensity)*dawn
 sky.intensity=kit.air.intensity+(light419.skyStrength-kit.air.intensity)*dawn
 if(!paused){climate(dt);moveLife(dt);for(const a of fauna)a.update(clock,dt)}
 tick33();atmosphere();prepare34()
 const tide=smooth01((t-.895)/.095)
 grid.visible=shown&&tide>0
 for(const [m,opacity] of marks419)m.opacity=opacity*tide
 banks.tick(clock,(shown||campaign.pending)&&showBanks,true)
 banks.uniforms.tide496.value.x*=tide
 reflections.tick(clock,false,true)
 vista39.value=smooth01((span/max(1,cv.width)-.021)/.021)*smooth01((t-.58)/.36)
 stage419.draw(ren,kit,tileList,area,port,id,time,t,{cx,cy,cz,width:span,pitch:angle,free:board.free},night.value,blush.value)
}
// Dessiner le vrai plan depuis le pont avant le départ. Une petite
// fenêtre suffit pour transférer les modèles et calculer les ombres.
// Le rendu régional recouvre cette passe dans la même image.
function prime419(kit,area,port,id,time){
 const viewport=ren.getViewport(new T.Vector4())
 const scissor=ren.getScissor(new T.Vector4()),clipped=ren.getScissorTest()
 try{
  ren.setViewport(0,0,16,16);ren.setScissor(0,0,16,16);ren.setScissorTest(true)
  approach419(kit,area,port,id,time,.53)
 }finally{
  ren.setViewport(viewport);ren.setScissor(scissor);ren.setScissorTest(clipped)
  stage419.end()
  last419=0
 }
}
function release419(){
 stage419.end();sailing419=false
 blendSky(light419,light419,1)
 for(const [m,opacity] of marks419)m.opacity=opacity
 marks419=null
 for(const o of relicViews)o.parent.visible=true
 grid.visible=shown
}
function openIsland(id,options={}){
 if(id>=4)navigator.serviceWorker?.controller?.postMessage({type:'ALBUMS',area:id<8?'opal':id<13?'wind':'gorges'})
 if(!options.prepared){
  if(!prepare419(id,options))return
  release419()
 }
 stamp=performance.now()
 onMap=false;chapterUI.atlas.hide();document.body.classList.remove('atlas','quiet')
 $('voyage').hidden=true
 unlockSound();resize();hud419.wake()
 if(options.grow)travelTools.show()
 if(options.arrival)document.body.classList.add('landed419')
 else document.body.classList.remove('landed419')
 if(!campaign.game.placements&&(campaign.atlasTrial||!(campaign.developer&&board.free)))storyProgress([],true)
}
function mapView(){chapterUI.atlas.resize()}
function showMap(title=false,trial){
 perfMeter?.interrupt()
 leaveTitle()
 document.body.classList.remove('landed419','quiet','looking')
 if(!trial)storeHour()
 onMap=true;clearIsland();solar=9;mode=42
 $('voyage').hidden=false;document.body.classList.add('atlas')
 season=$('season').selectedIndex=1
 lastTurn=null;ledger=[];history=[];score=0;shown=false
 tileList=[];board=new Board(mask)
 chapterUI.atlas.home(title===true,trial)
 if(trial)chapterUI.cards()
 resize()
 if(!trial)chapterUI.cards()
 if(trial?.scene==='crossing')chapterUI.atlas.sail(trial.id)
}
// L’inspection est réversible. Même une miniature en attente reste sélectionnée.
function focusSite({q,r},built,view){
 finishLanding()
 const saved={yaw,angle,cx,cy,cz,span}
 const t=cell(q,r,2)
 follow=null;grid.visible=false
 cx=t.x;cz=t.z;cy=.34;angle=built?.47:.79;yaw=.14
 span=max(built?3.2:8.4,(built?3:6)*cv.clientWidth/cv.clientHeight)
 if(view){
  cx=view.x;cy=view.y;cz=view.z;yaw=view.yaw;angle=view.pitch
  span=view.span*max(1,(view.aspectScale??.82)*cv.clientWidth/cv.clientHeight)
 }
 paint()
 return (repaint=true)=>{
  ;({yaw,angle,cx,cy,cz,span}=saved)
  grid.visible=shown
  if(repaint)paint()
 }
}
let wanderer=null,trackingHouse=false,visitingHouse=false
const reducedHouse=matchMedia('(prefers-reduced-motion: reduce)')
function northLandmark(tile){
 return monument({kind:campaign.volume.cover,tile,night,lamps,glowTex,beamGeo,beamMat,mist:()=>haze.value,rain:()=>weatherNow.rain})
}
function bringHouse(legend,arrival){
 const tile=tileList.find(t=>t.legend)
 if(campaign.id!==1){
  wanderer=null
  const model=northLandmark(tile)
  theatre.add(model.root)
  motion.push(model.move)
  return
 }
 const dawn=rises415[season]
 const journey=roaming({house:campaign.run.house,tiles:tileList,meshes:world.children,
  props:[...posts.map(o=>({...o.position,r:.05})),...fires.map(o=>({...o.glow.position,r:.18}))],groundAt,rise:dawn,set:sets415[season],
  hour:solar,time:clock,arrival:arrival&&!paused&&!reducedHouse.matches,
  settle(record,hour){
   if(foyer)return
   const count=campaign.data.book.mail?.length||0
   campaign.settleHouse(record,hour)
   if(!campaign.failed&&(trackingHouse||visitingHouse)&&campaign.data.book.mail?.length>count)showLetter()
   if(campaign.failed)ui()
   if(visitingHouse)morningReport(journey)
   if(!paused&&(visitingHouse||trackingHouse))playSound('brinde_shutter',.12)
  }})
 wanderer=journey
 const {pose}=journey
 const model=blueHouse({site:legend,tile,night,lamps,glowTex,season,pose})
 theatre.add(model.root)
 // Les pièces de Nila rejoignent les lots d’habitants avant poolActors34.
 const neighbors=journey.neighbors
 const visitors=companions({neighbors,night,pose,figure,part,block:block38,stone,lib,groundAt,person:person38,dawn})
 theatre.add(visitors.root)
 journey.hit=visitors.hit
 const spells=enchantment({tiles:tileList,night,season,glowTex,pose,riseAt})
 theatre.add(spells.root)
 let address=journey.address
 motion.push(time=>{
  journey.update(time,solar,weatherNow.rain,reducedHouse.matches)
  if(address!==journey.address){
   address=journey.address
   neighbors.splice(0,neighbors.length,...journey.neighbors)
  }
  pose.focus=trackingHouse||visitingHouse
  model.move(time)
  tile.chimney.copy(model.chimney)
  spells.move(time);visitors.move(time)
 })
}
function showLetter(){
 const note=$('mailNotice')
 note.textContent=campaign.data.book.ends.length?'✦ Du courrier dans l’épilogue':'✦ Du courrier pour l’épilogue'
 note.getAnimations().forEach(animation=>animation.currentTime=0)
 note.hidden=false
 clearTimeout(mailTimer)
 mailTimer=setTimeout(()=>{note.hidden=true},3100)
}
let mailTimer
function knockHouse(x,y,r){
 const p=wanderer.pose
 const id=(p.focus||span<4)&&wanderer.hit(camera,x-r.left,y-r.top,r.width,r.height)
 if(id){
  if(clock-p[id]>.86||paused){
   p[id]=clock-(paused?.63:0)
   unlockSound()
   playSound(id==='bird'?'brinde_bird':'brinde_page',.19)
   if(campaign.houseSecret(id)){
    if(campaign.failed)ui()
    else showLetter()
   }
   paint()
  }
  return true
 }
 const center=new T.Vector3(p.x,p.y+.29,p.z).project(camera)
 const radius=max(16,.34*r.width/span)
 if(hypot(x-r.left-(1+center.x)*r.width/2,y-r.top-(1-center.y)*r.height/2)>radius)return false
 if(clock-p.tap>.65||paused){
  p.tap=clock-(paused?.29:0)
  unlockSound();playSound('brinde_sneeze',.16)
  paint()
 }
 return true
}
function unfollowHouse(){
 if(!trackingHouse)return
 trackingHouse=false
 $('rover').textContent='✦ Maison'
 $('rover').setAttribute('aria-pressed','false')
 document.body.classList.remove('trackingHouse')
 refreshClock()
}
function trackHouse(){
 if(!wanderer)return
 finishPose();finishSeason();chapterUI.clearNews()
 follow=null;ghost=null;shown=grid.visible=false
 trackingHouse=true
 document.body.classList.add('trackingHouse')
 refreshClock()
 $('rover').textContent='‹ Toute l’île'
 $('rover').setAttribute('aria-pressed','true')
 yaw=.27;angle=.44;span=1.55*max(1,cv.clientWidth/cv.clientHeight)
 refreshPreview()
}
function watchNight(){
 if(!wanderer)return
 if(dawn415?.walk){cancelDawn415();refreshClock();return}
 cancelDawn415()
 $('houseNight').textContent='Arrêter'
 if(visitingHouse)$('houseLine').textContent='Où la retrouvera-t-on demain matin ?'
 const start=sets415[season]
 solar=start
 const walk=wanderer.followNight()
 light()
 // Même horloge que « Jusqu’à l’aube ». Le cycle reprend son rythme au réveil.
 dawn415={start:start-24,...walk,age:0,season,resumePause:paused,walk:true}
 paused=false;pause();refreshClock();paint()
}

function morningReport(journey){
 const count=campaign.run.house.rest?.visits?.length
 $('houseProgress').textContent=count?'✦ '+count+' / '+tileList.length+' lieux visités ✦':'✦ Tuile légendaire ✦'
 if(campaign.run.house.rest)$('houseLine').textContent=journey.trip?'Nila suit les étoiles que la maison sème en chemin.':'Ce matin, Nila l’a retrouvée '+journey.location+'.'
}
function visitHouse(site){
 finishSeason()
 const tile=tileList.find(t=>t.legend)
 if(!site.placed){
  housePreview=campaign.id===1?blueHouse({site,tile,night,lamps,glowTex,season}):northLandmark(tile)
  scene.add(housePreview.root)
  housePreview.move(clock)
 }
 visitingHouse=campaign.id===1&&!!site.placed
 if(visitingHouse&&!$('houseVisit').hidden)morningReport(wanderer)
 const view={x:tile.x,y:site.placed?.495:.25,z:tile.z,yaw:.27,pitch:site.placed?.42:.72,span:site.placed?1.55:4.45,aspectScale:reviewFrame?1.06:.93}
 const restore=focusSite(site,true,view)
 return (repaint=true)=>{
  visitingHouse=false
  if(housePreview){
   scene.remove(housePreview.root);housePreview.dispose()
   housePreview=null
  }
  restore(repaint)
 }
}
function chooseHouse(active){
 seasonMode=null
 finishPose();finishSeason();chapterUI.clearNews()
 ghost=null;choosingHouse=active;shown=active||!campaign.game.ended
 document.body.classList.toggle('choosingHouse',active)
 ui();ren.setSize(cv.clientWidth,cv.clientHeight,false);fit();refreshPreview()
}
function inspectHousePlot({q,r}){
 const site=campaign.houseSite(q,r)
 if(!site)return
 const panel=$('housePlay'),cancel=$('houseCancel'),place=$('housePlace')
 $('houseTitle').textContent=campaign.volume.monument
 // Le premier toucher ne modifie que la scène. La côte reste réversible
 // jusqu’à la sauvegarde du jardin, même si on interrompt son émergence.
 queued=offeredPose(site,3)
 draw(false,true,site)
 let restore=visitHouse(site)
 reframeHouse=()=>{
  restore(false)
  fit()
  restore=visitHouse(campaign.legend||site)
 }
 $('gardenLine').textContent=(campaign.id===1?gardens[site.garden].name:'Nouvelle terre')+' · Pose définitive sans dépenser de graine.'
 cancel.textContent='Autre rive'
 place.hidden=false
 panel.showModal()
 function back(){
  reframeHouse=null;panel.close()
  restore(false)
  if(choosingHouse)draw()
  else paint()
 }
 cancel.onclick=back
 panel.oncancel=e=>{e.preventDefault();back()}
 place.onclick=()=>{
  campaign.run.hour=solar
  if(!campaign.placeHouse(q,r)){
   $('gardenLine').textContent='Impossible d’enregistrer la pose. Libère de la place puis réessaie.'
   return
  }
  restore(false)
  choosingHouse=false;shown=!campaign.game.ended
  document.body.classList.remove('choosingHouse')
  ui();ren.setSize(cv.clientWidth,cv.clientHeight,false)
  preparing=true
  try{draw(true)}finally{preparing=false}
  storySound(campaign.volume.cover==='chime'?'chime':'house')
  restore=visitHouse(campaign.legend)
  $('gardenLine').textContent=campaign.volume.effect||'La nuit, elle quitte son jardin sur ses quatre pattes. Touche « Maison » pour la suivre.'
  place.hidden=true;cancel.textContent='Continuer'
  cancel.focus({preventScroll:true})
 }
}
function handPosition(){
 const img=$('tray').querySelector('.current img')
 const tile=img?.getBoundingClientRect(),view=cv.getBoundingClientRect()
 if(!tile?.width||!view.width||!view.height)return {x:0,y:-.88}
 return {x:(2*(tile.left-view.left)+tile.width)/view.width-1,
  y:1-(2*(tile.top-view.top)+tile.height)/view.height,img,w:tile.width,h:tile.height}
}
function submitCampaign(bridge=null){
 if(seasonMode)return
 if(choosingHouse){chooseHouse(false);return}
 if(campaign.pending){showEnd=false;finishPose();finishSeason();bookUI.list();return}
 if(campaign.game.ended){showEnd=false;finishPose();finishSeason();openResult();return}
 if(!shown){shown=grid.visible=true;ui();fit();return}
 if(!ghost||!campaign.allowed(ghost.q,ghost.r))return
 unlockSound();finishPose()
 // Mesurer la tuile jouée avant que la file avance, même au dernier tour.
 const seedOrigin=handPosition()
 const g=campaign.game
 perfMeter?.pose()
 if(g.inSeason+1===g.seasonLength&&!paused){
  takeSeasonSnapshot()
  seasonSource.placed={q:ghost.q,r:ghost.r}
 }
 campaign.run.hour=solar
 const vista=promisedSite(g,ghost)
 confirmHarmonyLesson(campaign)
 campaign.place(ghost.q,ghost.r)
 const reframe=!g.ended&&autoFrame
 syncCampaign(true,reframe,seedOrigin,bridge)
 if(vista&&drop&&!reducedHouse.matches&&responseLevel()>.6){
  const at=atCell(vista),start=drop.closed?2.45:1.88
  drop.items.push({kind:'text',x:at.x,z:at.z,text:'✧ '+vista.title,start,life:1.35,color:gold,y:17})
  drop.duration=max(drop.duration,start+1.35)
 }
 if(paused)playSound('tile_place_1',.44)
 if(reframe)fit(board.free&&!reducedHouse.matches)
}
// Un seul plateau et un seul rendu du relief pour toute l'ouverture.
// Seuls les uniformes, la lumière, la caméra et les habitants évoluent.
let foyer=null
function leaveTitle(){
 if(!foyer)return
 for(const layer of [live,theatre,rapids]){
  layer.position.y=0;layer.visible=true
 }
 sprout.value.w=1
 travelTint.value.set(0,0,0);thaw.value=1
 const weather=foyer.weather
 Object.assign(weatherNow,weather.now)
 weatherType=weather.type;front=weather.front
 cloud.value=weatherNow.cloud;deposits.value.copy(weather.deposit);sheet.intensity=weather.flash
 $('titleScreen').classList.remove('meteor','rainbow')
 wanderer=null;foyer=null
 tileList=[];board=new Board(mask);mode=42
 solar=9;season=$('season').selectedIndex=1
 mixAt=-1
}
function drawTitle(elapsed){
 const film=elapsed!==undefined
 const now=performance.now(),a=cv.clientWidth/cv.clientHeight,wide=a>1
 if(!a||!Number.isFinite(a))return
 if(!foyer){
  foyer=film?rememberedIsland():titleIsland(campaign.data)
  foyer.weather={now:{...weatherNow},type:weatherType,front,deposit:deposits.value.clone(),flash:sheet.intensity}
  deposits.value.set(0,0,0,0)
  front=null
  const surprise=Math.random()
  const skyEvent=foyer.walk?'meteor':foyer.season!==3&&surprise<.13?'rainbow':''
  if(!film&&skyEvent&&!reducedHouse.matches)$('titleScreen').classList.add(skyEvent)
  const real=campaign
  // Les fonctions de construction lisent la région et les monuments sur la campagne.
  try{
   campaign=foyer.demo
   preparing=true;board=campaign.game.board;mode=-1;shown=false
   banks.refresh([],clock,false,[])
   banks.tick(clock,false,true);reflections.tick(clock,false,true)
   solar=foyer.hour;season=$('season').selectedIndex=foyer.season
   updateWeather(0,rises415[season],true)
   draw()
  }finally{campaign=real;preparing=false}
  const middle=axis=>{
   const values=tileList.map(t=>t[axis])
   return (min(...values)+max(...values))*.5
  }
  cx=middle('x');cz=middle('z');cy=.42
  foyer.radius=max(...tileList.map(t=>Math.hypot(t.x-cx,t.z-cz)))+2
  foyer.last=performance.now();foyer.elapsed=0;foyer.origin={x:cx,z:cz}
 }
 const still=reducedHouse.matches
 if(!film&&foyer.size===cv.width+','+cv.height){
  if(still||opening.phase==='studio')return
  if(tier34==='lean'&&now-foyer.last<profile34.interval)return
 }
 foyer.size=cv.width+','+cv.height
 const dt=max(0,min(.1,(now-foyer.last)*.001))
 foyer.last=now
 if(opening.phase==='menu')foyer.elapsed+=dt
 const t=still?islandSeconds+approachSeconds:opening.age
 const shot=film?memoryFrame(elapsed,a,still):null
 const {growth,life,approach}=shot||titleProgress(t),join=film?1:smooth01(approach)
 sprout.value.set(foyer.origin.x,foyer.origin.z,foyer.radius,growth)
 for(const layer of [live,theatre,rapids]){
  layer.visible=life>0
  layer.position.y=-3.2*(1-smooth01(life))
 }
 clock+=dt;grainTime.value=clock
 if(shot){
  foyer.frame=shot
  solar=shot.hour
  const {summer,fall,ice,thaw:melt}=shot
  const frost=ice*(1-melt)
  travelTint.value.set(summer-fall+melt,fall-ice,frost)
  thaw.value=1-frost
  deposits.value.y=.64*frost
  travelPalette(foyer,shot.season,elapsed,shot.start)
 }else if(foyer.walk){
  solar=(foyer.hour+(t+foyer.elapsed)*.13)%24
  wanderer?.advance(solar,clock)
 }else solar=foyer.hour-1.6*(1-smooth01(t/7))
 light(dt)
 if(shot&&foyer.fade)blendSky(foyer.fade.light,lightSnapshot(),smooth01((elapsed-shot.start)/1.6))
 climate(dt);moveLife(dt)
 for(const m of wheels)m.rotation.z=-clock*.63
 for(const m of rotors)m.rotation.z=clock*.83
 for(const animal of fauna)animal.update(clock,dt)
 tick33()
 const diameter=foyer.radius*2
 span=diameter*(wide?max(1.82,a*1.03):max(1.12,a*2.28))*(1.17-.17*join)
 angle=.76+.08*(1-join);yaw=.08+.29*t/(islandSeconds+approachSeconds)+.017*foyer.elapsed
 if(shot){
  cx=shot.cx;cz=shot.cz;angle=shot.pitch;span=shot.span;yaw=shot.yaw
 }
 const dx=wide&&!film?-.19*span:0,dy=film?-.045*span/a:wide?0:-.08*span/a
 camera.left=dx-span/2;camera.right=dx+span/2
 camera.top=dy+span/(2*a);camera.bottom=dy-span/(2*a)
 const distance=max(55,span*1.6*max(1,1/a))
 camera.far=max(140,distance*2.5);sea.scale.setScalar(max(2,distance/30))
 camera.position.set(cx+sin(yaw)*cos(angle)*distance,cy+distance*sin(angle),cz+cos(yaw)*cos(angle)*distance)
 camera.lookAt(cx,cy,cz);camera.updateProjectionMatrix();camera.updateMatrixWorld()
 atmosphere();prepare34();vista39.value=.48
 ren.render(scene,camera)
}
let autoFrame=true
if(campaignRoot){
 campaign=new Campaign(undefined,true,true)
 recapWonders=wonderBook(campaign,chapter,()=>!(onMap||foyer||!shown||paused||!$('lessonName').hidden||$('prologue')||document.hidden||sailing419||tour44||departure||drop||ghost||
  fingers.size||seasonMode||choosingHouse||travelTools?.active||document.querySelector('dialog:modal,.inField,.sowing,.quiet,#gestureHint,#taleNews:not([hidden]),#wishNews:not([hidden]),#treeNotice:not([hidden]),#fieldNote:not([hidden])')))
 bindAlbum()
 travelTools=travellerUI(campaign,{
  draw(){unfollowHouse();hideTreeNotice();wave.stop();draw()},
  markers(){unfollowHouse();hideTreeNotice();travelModels.markers(tileList,travelTools,theatre);paint()},
  open:openIsland,sound:()=>playSound('seed_leaf',.16)
 })
 nature=naturalist(campaign,scene,{
  snowStep:prints.follow,
  turn:()=>playSound('brinde_page',.085),
  wait:meetWildlife,cancelWait:endFieldTime,
  name:id=>id<=campaign.limit?chapter[id-1]?.name:null,
  playing:()=>!onMap&&!foyer&&!sailing419&&!!campaign.game,
  animalName:id=>id==='hirondelle95'?'Hirondelle de l’Arbre':visitorNames[id]||shoreNames[id]||habitats[id]?.[0],
  prefer:()=>preferThread(campaign),
  period:()=>season*24+floor(dialMinute(solar)/60),
  state:()=>({tiles:tileList,old:fauna.concat(cliffVisitors,islandTree?.visitor?[islandTree.visitor]:[],visitors45.slice(0,2).flatMap(v=>[...v.members,...(v.calf?[v.calf]:[])].map(body=>({s:v.species,body,marine:true})))),season,hour:solar,sites:travelTools.visible(),preview:travelTools.preview}),
  hints:()=>!onMap&&(shown||campaign.memory)&&!ghost&&!seasonMode&&!choosingHouse&&!departure&&!campaign.pending&&!travelTools.active,
  refresh(){ui();paint()},
  sound(type){
   playSound(type==='trace'?'seed_leaf':'plume',.14)
   if(['owl','kingfisher','gull','swallow','crane','heron'].includes(type))playSound('brinde_bird',.065,.27)
  },
  start(){
   clearGesture()
   endFieldTime()
   finishPose();finishLanding();hideTreeNotice()
   if(ghost){ghost=null;guides()}
   if(trackingHouse)unfollowHouse()
   if(balcony.active)endLookout()
   follow=null
   const previous={...cameraView(),shown}
   shown=grid.visible=false;autoFrame=false
   hud419.wake()
   return previous
  },
  track(v,p,age,type){
   const f=reducedHouse.matches?1:smooth01(min(1,age/900))
   const scale=(type==='whale'?3.55:['gull','eagle','vulture','swallow','kite87','hirondelle95','tern87','crag87'].includes(type)?2.7:1.88)*max(1,v.aspect)
   span=v.span+(scale-v.span)*f;angle=v.angle+((type?.66:.97)-v.angle)*f
   cx=v.cx+(p.x-v.cx)*f;cy=v.cy+(p.y+(type?.087:0)-v.cy)*f;cz=v.cz+(p.z-v.cz)*f
  },
  end(v,restore){
   shown=grid.visible=v.shown
   if(restore){placeCamera(v);autoFrame=v.autoFrame}
   if(!restore&&!onMap&&campaign.game&&!preparing)ui()
  }
 })
 reading45.observe($('naturalist'),{attributes:true,attributeFilter:['open']})
 document.addEventListener('click',e=>{
  if(nature.watching&&e.target.closest('button')&&!e.target.closest('#fieldNote,#fieldReturn,#photo,#pause,#naturalist,#photoAlbum')){nature.stop();ui();paint()}
 },true)
 balcony=lookout($('toolbar'),$('grid'),reducedHouse,view=>{placeCamera(view);paint()},
  (x,z)=>max(0,groundAt(x,z)?.H(x,z)??0),foregroundRocks)
 photoTools=darkroom(shootPhoto,v=>{photoStill=v;resetTiming45()},()=>balcony.stop(),v=>{
  photoFocus=v
  if(!v)focusPass?.release()
  cameraDirty34=true
 })
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&balcony.active&&!document.querySelector('dialog[open]')&&!photoTools.close())endLookout()
 })
 const updateSky=skyControls()
 $('leaveFlight').onclick=()=>endTour()
 $('replayFlight').onclick=launchTour
 $('saveCard').onclick=sendCard
 document.addEventListener('keydown',e=>{if(tour44&&e.key==='Escape'){e.preventDefault();endTour()}})
 const icon=miniatures(ren,lib)
 const tileNames=new Proxy(names,{get:(base,key)=>isGorge(campaign.id)?gorgeNames[key]??base[key]:isWind(campaign.id)?windNames[key]??base[key]:base[key]})
 chapterUI=campaignUI(campaign,{
  refreshThread:()=>{preferThread(campaign);ui();paint()},
  renderer:ren,atlasKit:{title:drawTitle,leaveTitle,context:()=>{unlock31();return audioCtx},keys,icon:f=>icon(isGorge(campaign.id)?'gorge:'+f:isWind(campaign.id)?'wind:'+f:f),prepare:prepare419,prime:prime419,approach:approach419,release:release419,lib,detail39,cloudCode,seaCode:seaCode35(),noise,
   ink:()=>{if(bank.plume)playSound('plume',.49)}},
  onSail:()=>playSound('sail',.19),
  sound:storySound,collect:collectRelic,coffer,
  frame:frameReview,viewSeason,visitHouse,
  visit(w,object=false){
   finishPose();finishSeason()
   if(object)return focusSite(w,false)
   return focusSite(w.site,true,wishViews.find(v=>v.id===w.id))
  },
  open:(...args)=>{autoFrame=true;openIsland(...args)},home:showMap,
  skip:()=>{campaign.setLessons(false);ghost=null;draw();fit()},
  icons,index:visualTile,names:tileNames,bookNames:id=>isGorge(id)?gorgeNames:isWind(id)?windNames:names,seasons:Object.fromEntries(SEASONS.map((s,index)=>[s,{name:seasonNames[index],index}]))
 })
 bookUI=notebook(campaign,{
  focus:focusSite,coffers:()=>chapterUI.tales.machine(campaign.id),
  build(){
   showEnd=false;finishPose();finishSeason()
   score=campaign.game.score
   // L’inspection recadre juste après la reconstruction. Une seule image suffit.
   preparing=true
   try{draw()}finally{preparing=false}
   bookUI.refresh();playSound('tile_place_1',.44)
  },
  settle(){
   showEnd=false;finishPose();finishSeason()
   for(const node of relicViews)node.parent.visible=false
   relicViews=[];bookUI.refresh()
   beginDeparture(false)
   ui();paint();finishChapter()
  }
 })
 developer(campaign,{
  measure:meter=>{perfMeter=meter},
  leave:()=>window.location.reload(),
  location:()=>({
   free:campaign.free,showBanks,region:onMap?chapterUI.atlas.region:null,id:onMap?null:campaign.id,turn:campaign.game?.placements,memory:campaign.memory,
   scene:$('final').open?'result':'turn',weather:$('weather').value,hour:solar,season
  }),
  launch(trial,view){
   if(balcony.active)endLookout()
   if(paused){paused=false;pause()}
   leaveTitle()
   if($('final').open)chapterUI.leave()
   // Les modules du Livre et des vœux partagent cet objet. Remplacer aussi
   // le stockage avant le moindre appel à open, save ou storeHour.
   Object.assign(campaign,{failed:false,blocked:false,atlasTrial:false,discoverWonders:false,
    id:undefined,run:undefined,game:undefined,turns:[],memory:false,tutorialTrial:false},trial)
   document.body.classList.add('testing')
   $('devEnd').hidden=false
   $('devMap').textContent='DEV · Scénarios'
   $('devMenu').textContent='DEV · Scénarios et repère'
   $('backup').hidden=true
   $('resetFromMenu').hidden=true
   $('weather').value=view.weather
   updateSky()
   // La partie libre retrouve le cycle habituel. Les scènes gardent l’heure choisie.
   autoSun=$('cycle').checked=view.scene==='play'&&read('cycle42',true)
   deposits.value.set(0,0,0,0)
   autoFrame=true
   showBanks=view.showBanks??true
   if(trial.atlasTrial&&!trial.game){showMap(false,view);return}
   if(!trial.memory)campaign.run.hour=view.hour
   openIsland(trial.id,{memory:trial.memory})
   if(trial.memory&&view.season!==undefined&&view.season!==season){
    $('season').selectedIndex=view.season
    draw()
   }
   updateWeather(0,rises415[season],true)
   light();moveLife(0);paint()
   if(view.passage){
    encounters.preview(view.passage,clock)
    if(view.passage==='calf'){
     follow=visitors45[0];yaw=follow.yaw;span=4.2
    }
    shown=grid.visible=false
    ui();paint()
    stamp=performance.now()
   }
   else if(view.scene==='evening'){
    const view=views.find(v=>v.title==='La veillée des histoires')
    if(view){follow=view;span=view.size;yaw=view.yaw;shown=grid.visible=false;ui();paint()}
   }
   else if(view.scene?.startsWith('casket'))coffer(campaign.id,null,Number(view.scene.slice(6)))
   else if(view.scene==='lastShard')coffer(campaign.id,null,2)
   else if(view.scene==='storm'||view.scene==='tide'){
    lightning433.reset(view.scene==='tide'?'tide':true)
    stamp=performance.now()
   }
   else if(view.scene==='season'){
    $('season').selectedIndex=(season+1)%4
    takeSeasonSnapshot();draw()
   }
   else if(view.scene==='horizon'){
    $('grid').click()
    document.querySelectorAll('#views3d button')[2].click()
   }
   else if(view.scene==='rooting'){
    const target=board.legalCells().find(v=>campaign.allowed(v.q,v.r))
    if(target){
     autoFrame=false
     const p=atCell(target),base=islandTree.origin
     yaw=Math.atan2(p.x-base.x,p.z-base.z)+.49;angle=.87
     cx=p.x;cy=0;cz=p.z;span=5.9*max(1,cv.clientWidth/cv.clientHeight)
     ghost=target;submitCampaign()
     stamp=performance.now()
    }
   }
   else if(view.scene==='tree'&&islandTree){
    const p=islandTree.origin
    cx=p.x;cy=p.y;cz=p.z;span=2.86*max(1,cv.clientWidth/cv.clientHeight);angle=.49;yaw=.32
    listenToTree();paint()
   }
   else if(view.scene==='nightWalk'){trackHouse();watchNight()}
   else if(view.scene==='flight')launchTour()
   else if(view.scene==='seeds')travelTools.show()
   else if(view.scene==='nature'){
    $('hour').value=solar=view.hour
    light();paint();nature.open()
   }
   else if(trial.memory&&view.scene!=='turn'){
    openResult()
    if(['garden','built'].includes(view.scene))$('legend').click()
   }else if(!trial.game.ended){
    if(trial.game.placements)storyProgress(campaign.waitingItems)
    paint()
   }
  }
 })
 $('shoals').onclick=()=>{
  showBanks=!showBanks
  refreshPreview()
  $('islandMenu').close()
 }
 $('rover').onclick=()=>{
  if(trackingHouse){
   unfollowHouse();angle=.84;yaw=0
   shown=grid.visible=!campaign.game.ended
   ui();fit()
  }else trackHouse()
 }
 $('houseNight').onclick=watchNight
 $('playHouse').onclick=()=>{if(campaign.puzzleReady)coffer(campaign.id);else if(campaign.canBuildHouse)chooseHouse(true)}
 $('place').onclick=()=>submitCampaign()
 $('cycle').checked=autoSun=read('cycle42',true)
 $('dayLength').value=dayLength
 $('dayLength').onchange=e=>{
  dayLength=+e.target.value;save('dayLength',dayLength)
  $('cycle').checked=true;$('cycle').onchange()
 }
 window.addEventListener('pagehide',storeHour)
 $('nightMode415').value=nightMode415
 $('nightMode415').onchange=e=>{
  cancelDawn415()
  nightMode415=e.target.value;save('nightMode415',nightMode415)
  if(nightMode415==='auto'){
   autoSun=true;$('cycle').checked=true;save('cycle42',true)
   if(paused){paused=false;pause()}
   if(canDawn415()&&!onMap)startDawn415()
  }
  refreshClock()
 }
 bindDawn($('dawn415'))
 $('clock').onclick=$('lighting').onclick=e=>{
  clearGesture()
  if(e?.currentTarget===$('clock'))$('timeSettings').open=true
  const settings=$('settings')
  settings.showModal()
  guidePanel(campaign,settings)
 }
 $('settings').addEventListener('close',()=>{
  $('settings').querySelectorAll('.lessonChoice').forEach(el=>el.classList.remove('lessonChoice'))
  $('soundSettings').open=true
  for(const body of $('settings').querySelectorAll('.adjust'))body.scrollTop=0
 })
 const menu=$('islandMenu')
 $('satchel').onclick=()=>chapterUI.tales.machine(campaign.id)
 document.addEventListener('pointerdown',e=>{
  if(treeVisit&&e.target!==cv){hideTreeNotice();paint()}
 },true)
 $('resumeGuide').onclick=()=>{
  resumeGuide(campaign)
  ghost=null;refreshPreview()
 }
 $('help').onclick=()=>{
  $('resumeGuide').hidden=!canTeach(campaign)||teaching(campaign)
  $('undoSeed').hidden=!campaign.mayUndo||!!seasonMode||choosingHouse
  menu.showModal();menu.scrollTop=0;guidePanel(campaign,menu)
 }
 $('undoSeed').onclick=()=>{
  if(!campaign.mayUndo||seasonMode||choosingHouse)return
  finishPose();finishSeason()
  if(!campaign.undoSeed())return
  clearTimeout(announceTimer);chapterUI.clearNews();relicBirths.clear()
  syncCampaign(false,autoFrame)
  if(autoFrame)fit()
 }
 menu.addEventListener('click',e=>{if(e.target.closest('.tools42 button'))menu.close()},true)
 $('howTo').onclick=()=>{
  manual(campaign,()=>{ghost=null;refreshPreview()})
  $('guide').showModal()
  $('guide').scrollTop=0
 }
 $('fit').onclick=()=>{constructionPitch=null;autoFrame=true;fit()}
 $('season').onchange=$('preset').onchange=null
 await reportLoad('Premier regard sur l’archipel')
 configure34();window.onresize=resize;showMap(true);pause()
 let lastSize=cv.clientWidth+'/'+cv.clientHeight
 new ResizeObserver(()=>{
  const size=cv.clientWidth+'/'+cv.clientHeight
  if(size===lastSize)return
  lastSize=size
  ren.setSize(cv.clientWidth,cv.clientHeight,false)
  if(onMap)mapView();else paint()
 }).observe(cv)
}else{
let welcome310=read('preset',null)===null
configure34();$('preset').selectedIndex=read('preset',42);if([24,30,32,34,42].includes($('preset').selectedIndex))$('season').selectedIndex=1;if([31,41].includes($('preset').selectedIndex))$('season').selectedIndex=2;window.onresize=resize;resize();start();pause()
if(welcome310&&mode===42&&!history.length){
 const square=monuments.find(v=>v.id==='Fontaine')
 if(square){
  shown=false;grid.visible=false;cx=square.x;cy=.217;cz=square.z
  span=max(2.12,2.38*cv.clientWidth/cv.clientHeight);yaw=-.99;angle=.676
  ui();paint()
 }
}

}
// Un acteur partage les mêmes primitives instanciées que les habitants et la faune.
function person38(title,x,y,z,yaw,coat,hat='ce8d39',size=1.36,look=.68,pitch=.46){
 const root=figure(),torso=figure(root,0,.059,0),head=figure(torso,0,.087,.002)
 const {arms:[L,R],legs}=limbs38(root,torso,coat)
 part(torso,0,.029,0,.037,.05,.031,coat)
 part(torso,0,.004,0,.036,.009,.031,'5c3c28')
 part(torso,0,.063,.003,.032,.011,.029,'ffe1a0')
 const look39=floor(rnd(floor(x*193),floor(z*337))*4)
 part(head,0,0,0,.027,.029,.026,['f2b887','b97049','d89053','eac494'][look39])
 part(head,0,.009,-.008,.029,.028,.026,'71432e')
 part(head,0,.025,0,look39===1?.034:.048,.008,look39===1?.035:.047,hat)
 part(head,0,.031,0,.031,.006,.032,coat)
 if(look39===3)part(head,0,-.013,-.024,.018,.023,.021,'71432e')
 part(head,0,.036,0,.03,.021,.029,hat)
 for(let s of [-1,1])part(head,.011*s,0,.024,.003,.004,.003,'39291f')
 const shadow=new T.Mesh(contact,shade);shadow.rotation.x=-PI/2;shadow.scale.set(.068,.048,1);theatre.add(shadow)
 root.position.set(x,y,z);root.rotation.y=yaw
 if(title)job38(title,root,size,look,pitch)
 function move(a,b,c,rot,step=0,walk=0,light=1){
  const k=riseAt(a,c,1.15)*light
  root.visible=k>.01;root.scale.setScalar(k);root.rotation.y=rot
  root.position.set(a,b+.003+abs(sin(step))*.005*walk,c)
  if(k>.5&&walk)prints.follow(root,"boot",a,b,c)
  shadow.visible=k>.43;shadow.position.set(a,b+.005,c)
  legs[0].rotation.x=walk*.5*sin(step);legs[1].rotation.x=-legs[0].rotation.x
  L.rotation.x=-legs[0].rotation.x;R.rotation.x=legs[0].rotation.x
  head.rotation.y=.19*sin(clock*1.41+x)+.13*sin(clock*.81+z);head.rotation.x=.055*sin(clock*2.1+x)-.03*walk
 }
 return {root,head,torso,L,R,legs,move,shadow}
}
function workLight38(){
 return (1-smooth01(night.value*1.51))*(1-smooth01((weatherNow.rain-.39)/.38))
}
function offset38(x,z,yaw,u,v){return [x+cos(yaw)*u+sin(yaw)*v,z-sin(yaw)*u+cos(yaw)*v]}
function orchardWork38(t){
 const {x:X,z:Z,H}=t
 if(t.hive37&&season!==3){
  let x=X+.078,z=Z+.121
  const p=person38('Inspection des ruches',x,H(x,z),z,-2.81,'ebe2c6','f9eacf',1.28,1.14)
  block38(p.head,0,-.002,.026,.057,.048,.008,'4e5453')
  for(let i=-1;i<=1;i++)block38(p.head,.016*i,0,.031,.003,.046,.003,'c9c4a4')
  const frame=figure(p.R,0,-.057,0)
  block38(frame,0,0,0,.103,.015,.076,'964e1e')
  block38(frame,0,-.009,0,.089,.009,.061,'ffc949')
  for(let j=0;j<6;j++)part(frame,.032*cos(j*2.39),-.016,.02*sin(j*2.39),.006,.005,.006,'b56a14',stone)
  const bees=Array.from({length:7},()=>figure())
  for(let g of bees){part(g,0,0,0,.008,.007,.012,'df8d14',stone);part(g,0,.006,0,.014,.003,.006,'fff4ce',stone)}
  motion.push(sec=>{
   const time=sec-farmRest,step=time/6.4,j=floor(step)%4,k=step%1,positions=[0,-1,0,1,0]
   let f=smooth01((k-.68)/.31),u=positions[j]+(positions[j+1]-positions[j])*f,a=sin(PI*f)
   const check=sin(PI*min(1,k/.68))**2
   x=X+.055+.325*u
   p.move(x,H(x,z),z,-2.86-a*(positions[j+1]-positions[j])*1.2,time*9,a,workLight38())
   p.torso.rotation.x=.65-.57*check-.5*a
   p.R.rotation.x=p.L.rotation.x=-1.52-1.11*check+a*1.46
   frame.rotation.x=1.5+check*.6;frame.scale.setScalar(smooth01(check*5))
   for(let [i,g] of bees.entries()){
    g.position.set(X+.41*sin(sec*1.6+i*3.4),H(X,Z)+.28+.133*cos(sec*3+i),Z+.295*cos(sec*2.3+i))
    g.scale.setScalar(workLight38()*riseAt(X,Z,1.35))
   }
  })
 }
 if(season!==2||!t.orchard38?.length)return
 const trees=t.orchard38.filter(a=>a.id==='Pommier'&&a.z>Z+.13).sort((a,b)=>b.z-a.z)
 const a=trees.find(v=>margin(v.x-X,v.z-Z)>.57)||trees[0]||t.orchard38[0]
 const dir=a.z-Z>1.17?1.52:.29
 const [x,z]=offset38(a.x,a.z,dir,0,.346)
 const y=H(x,z),ladder=figure(theatre,x,y,z)
 ladder.rotation.order='YXZ';ladder.rotation.y=dir;ladder.rotation.x=-.38
 for(let s of [-1,1])block38(ladder,.058*s,.189,0,.014,.39,.015,'b66a31')
 for(let j=1;j<=6;j++)block38(ladder,0,.055*j,0,.115,.013,.022,'edd294')
 const p=person38('Cueillette des pommes',x,y,z,dir+PI,'b9432b','d99839',1.3,dir+1.12,.33)
 const bin=basket38(p.torso,-.061,.012,-.011,.86),apple=part(p.R,0,-.074,0,.021,.022,.021,'e03b1f')
 const fruits=Array.from({length:5},(_,i)=>part(bin,.023*cos(i*2.4),.072,.022*sin(i*2.4),.017,.017,.017,i%2?'f77d27':'ac281e'))
 motion.push(sec=>{
  const time=(sec-farmRest)%15.6,h=smooth01(time/2.5)*(1-smooth01((time-12)/2.51))
  const u=max(0,time-2.5)/2.32,reach=sin(PI*(u%1))**2
  const [a,b]=offset38(x,z,dir,0,.047-h*.077)
  ladder.scale.setScalar(riseAt(x,z,1.06))
  p.move(a,y+.17*h,b,dir+PI,time*6,.89*sin(PI*h),workLight38())
  p.torso.rotation.x=.29-.22*reach
  p.torso.rotation.y=h*(.34-.72*reach)
  p.L.rotation.x=-1.86;p.R.rotation.x=-1.13-1.74*reach
  apple.visible=u<4&&u%1>.45&&u%1<.92
  fruits.forEach((v,i)=>v.visible=i<floor(u))
 })
}
function angler38(x,y,z,yaw){
 const man=person38('Pêche à la ligne',x,y,z,yaw,'355c79','b9492e',1.62,yaw+1.12,.38)
 const rod=figure(man.root,.033,.095,.044)
 block38(rod,0,0,.223,.009,.009,.469,'a95b25')
 const line=block38(theatre,0,0,0,.002,1,.002,'dad8bd'),bob=figure()
 part(bob,0,0,0,.012,.021,.012,'e04325');part(bob,0,-.013,0,.013,.014,.013,'fcf1d0')
 const fish=figure(bob)
 part(fish,0,-.06,0,.021,.052,.022,'79a8b2',stone);part(fish,0,-.109,0,.03,.018,.01,'428493',stone)
 motion.push(sec=>{
  const u=(sec-farmRest)%8.4,k=smooth01((u-3.1)/.79)*(1-smooth01((u-5.8)/.76)),pull=sin(PI*u/8.4)
  const power=workDay().port
  man.move(x,y,z,yaw,0,0,power)
  man.torso.rotation.x=.19-.42*k;man.R.rotation.x=man.L.rotation.x=-1.54-.68*k
  rod.rotation.x=-.31-.95*k-.04*sin(sec*2)
  const [bx,bz]=offset38(x,z,yaw,.03+.026*sin(sec*2),.55-.31*k)
  const [tx,tz]=offset38(x,z,yaw,.033,.044+.451*cos(rod.rotation.x))
  bob.position.set(bx,.006+.009*sin(7*sec)+k*.38,bz)
  fish.visible=k>.06&&u<5.72&&sin(floor((sec-farmRest)/8.4)*7.3+x)>.08;fish.rotation.z=.51*sin(sec*18)
  cord38(line,V38(tx,y+.098-.451*sin(rod.rotation.x),tz),bob.position)
  line.visible=bob.visible=power>.68&&riseAt(x,z,1.16)>.95
  if(line.visible&&u>6.49&&u<6.73)hearGesture('line',bx,bz)
 })
}
// Le caboteur part après le chargement, revient avec sa pêche et
// retrouve le même chemin. Un seul quai animé, sur une vraie route du village.
function workDay(t){
 return activity(solar,rises415[season],sets415[season],weatherNow.storm,t?rainAtSite(t.x,t.z):weatherNow.rain,season,t?.vital?.level)
}
function tideMarket(){
 if(reducedHouse.matches)return
 const docks=fleet.filter(b=>!b.k&&b.t.quayPath?.length>5)
 for(const boat of docks.slice(0,tier34==='lean'?1:2))unload(boat)
}
function unload(boat){
 const {t,period}=boat,route=path38(t.quayPath),a=t.port
 const x=a.x+a.dx,z=a.z+a.dz,angle=Math.atan2(a.nx,a.nz)
 const cloth={north:'366862',opal:'306189',wind:'854765',gorges:'a04e34'}[boat.region]
 const porter=person38('Le retour des pêcheurs',x,.083,z,angle,cloth,t.opal?'edb354':'ae512b')
 const sailor=person38('',x,.083,z,angle,cloth,'e3b564')
 const box=basket38(boat.boat,0,.068,-.114,.74)
 const dockside=figure()
 dockside.position.set(x+.77*a.nx+.17*a.nz,.091,z+.77*a.nz-.17*a.nx)
 basket38(dockside,0,0,0,.92)
 const goods=figure(porter.torso,0,.001,.074)
 basket38(goods,0,0,0,.89)
 for(let i=0;i<3;i++)part(goods,(i-1)*.025,.058,.01,.014,.017,.05,i===1?'78a5a3':'b1ccd1',stone)
 motion.push(sec=>{
  const u=boat.time??(sec+period)%period
  const outbound=smooth01((u-period+10.5)/6.7),home=smooth01((u-1.42)/7.6)
  const fraction=u<min(10,period-10.5)?1-home:outbound
  const close=cv.width/span>(tier34==='lean'?114:52)&&(!cam34||inView34(x,.1,z,3.8))
  const shift=workDay(t),signal=watchAt(u,period)
  const day=shift.port*smooth01(fraction*6)
  const p=boat.hull.position
  const near=close||cv.width/span>94&&(!cam34||inView34(p.x,.1,p.z,1))
  const occupied=near?shift.port:0
  sailor.move(p.x,.044+boat.boat.position.y,p.z,boat.hull.rotation.y,0,0,occupied)
  sailor.shadow.visible=false
  sailor.R.rotation.x=-.81-1.24*signal.depart+.34*signal.wave
  sailor.torso.rotation.x=.45*signal.dock+.12*sin(2*sec)
  box.visible=occupied>.25&&u>period*.57&&signal.load<.5
  dockside.visible=close&&day>.24&&signal.load>.48&&u<period-1.1
  if(dockside.visible&&signal.load<.76)hearGesture('basket',x,z)
  if(!close||day<.01){porter.root.visible=porter.shadow.visible=false;return}
  const walk=(route.len+.94)*fraction
  const pos=route.at(walk)
  if(walk>route.len){
   const f=(walk-route.len)/.94
   pos.x=x+(.83*f-.12)*a.nx+.109*f*a.nz
   pos.z=z+(.83*f-.12)*a.nz-.109*f*a.nx
   pos.y+=smooth01(f*5)*(.085-pos.y)
   pos.yaw=angle+.67*smooth01((f-.72)/.28)
  }
  const load=signal.load
  goods.visible=u<10||u>period-1.1
  const speed=min(1,(1-fraction)*9)
  porter.move(pos.x,pos.y,pos.z,pos.yaw+(u<10?PI*smooth01((u-.92)/.7):0),walk*29,speed,day)
  porter.torso.rotation.x=.69*sin(PI*load)
  if(goods.visible)porter.L.rotation.x=porter.R.rotation.x=-1.18
 })
}
function village38(){
 tideMarket()
 const has=title=>workers38.some(v=>v.title===title)
 let n=0
 const ordered=tileList.slice().sort((a,b)=>(b.vital?.level||0)-(a.vital?.level||0))
 for(const t of ordered.filter(t=>t.host).slice(0,tier34==='lean'?1:2)){
  const {x,y,z,yaw,title}=t.host
  const p=person38(title,x,y,z,yaw,t.f===2?'86698c':'998047')
  basket38(p.torso,-.061,.014,.017,.89)
  motion.push(sec=>{
   p.move(x,y,z,yaw,0,0,workLight38())
   const wave=.5+.5*sin(sec*1.41+x)
   p.L.rotation.x=-1.24
   p.R.rotation.x=-.83-.59*wave
   p.torso.rotation.x=t.f===2?.07*wave:.18+.54*wave
  })
 }
 for(const t of ordered){
  if(t.f===10&&n++<2)orchardWork38(t)
  if(t.pier38&&!has('Pêche à la ligne')&&season!==3){
   let a=t.pier38,yaw=Math.atan2(a.dx,a.dz)
   const [x,z]=offset38(a.x,a.z,yaw,0,.042)
   angler38(x,.202,z,yaw+PI)
  }
  if(t.f===1&&!has('Coupe du bois')&&t.near37.some(v=>v.f===2)&&t.trunks.length){
   const a=t.trunks.filter(([x,z])=>t.H(x,z)>.12&&margin(x-t.x,z-t.z)>.39).sort((a,b)=>b[1]-a[1])[0]
   if(!a)continue
   const x=a[0]+.118,z=a[1]+.163
   const p=person38('Coupe du bois',x,t.H(x,z),z,-2.53,'ac3324','4d6745',1.5,1.29)
   block38(p.R,0,-.103,0,.012,.178,.012,'93532a')
   block38(p.R,0,-.192,.007,.026,.046,.064,'97a4ad')
   const chips=Array.from({length:5},()=>part(theatre,0,0,0,.008,.005,.011,'ffcc84',stone))
   motion.push(sec=>{
    const f=(sec-farmRest)%2.8/2.8,s=smooth01(f/.45)*(1-smooth01((f-.52)/.12))
    p.move(x,t.H(x,z),z,-2.53,0,0,workLight38());p.torso.rotation.x=.47-.66*s;p.torso.rotation.y=.28*s
    p.R.rotation.x=-1.58-1.64*s;p.L.rotation.x=p.R.rotation.x+.24
    let u=(f-.62)/.25
    for(let [i,g] of chips.entries()){g.visible=p.root.visible&&u>0&&u<1;g.position.set(a[0]+.04+.18*u*cos(i),t.H(x,z)+.02+u*(1-u)*.61,a[1]+.06+.14*u*sin(i))}
   })
  }
 }
 for(const a of monuments){
  if(a.id==='Port'&&!has('Pêche à la ligne')&&season!==3){
   const [x,z]=offset38(a.x,a.z,a.a,0,.889);angler38(x,.088,z,a.a)
  }
  if(a.id==='Etal'&&!has('Jour de marché')){
   const [x,z]=offset38(a.x,a.z,a.a,0,-.115),[u,v]=offset38(a.x,a.z,a.a,.034,.166)
   const vendor=person38('Jour de marché',x,a.y,z,a.a,'2c765c','b23a27',1.58,a.a+1.13,.53)
   const buyer=person38('',u,a.y,v,a.a+PI,'bb7725','386378')
   basket38(buyer.torso,.055,.007,0,.9)
   let pear=part(vendor.R,0,-.073,0,.016,.018,.016,'ffb117')
   motion.push(sec=>{
    const s=sin(sec*2.23),w=workDay().market
    vendor.move(x,a.y,z,a.a,0,0,w);buyer.move(u,a.y,v,a.a+PI,0,0,w)
    vendor.R.rotation.x=-1.92-.55*s;vendor.torso.rotation.x=.23+.17*s
    buyer.L.rotation.x=-1.06-.81*sin(sec*2.23-.67);buyer.head.rotation.x=.21*sin(sec*4);pear.visible=s>-.52
   })
  }
  if(a.id==='Lavoir'){
   const [x,z]=offset38(a.x,a.z,a.a,0,-.218)
   const g=groundAt(x,z),y=max(.06,g?.H(x,z)??.094)
   const p=person38('Au lavoir',x,y,z,a.a,'557f9b','f7e3d4',1.44,a.a+1.07)
   const rag=block38(p.R,0,-.075,0,.085,.014,.085,'f0f3e8')
   basket38(p.root,-.092,.014,-.04,1.19)
   motion.push(sec=>{
    p.move(x,y,z,a.a,0,0,workLight38())
    const s=sin(sec*5)
    p.torso.rotation.x=.68+.24*s;p.L.rotation.x=p.R.rotation.x=-1.61-.49*s;rag.rotation.x=.89+.24*s
   })
  }
 }
 routes38();wild38()
}


// Courbes des chemins générés par la pose. L'abscisse est en unités de terrain.
function path38(points){
 const lens=[0]
 for(let i=1;i<points.length;i++)lens.push(lens[i-1]+hypot(points[i].x-points[i-1].x,points[i].z-points[i-1].z))
 const len=lens.at(-1)
 function point(d){
  d=max(.00001,min(len,d))
  let i=1;while(i<points.length-1&&lens[i]<d)i++
  const a=points[i-1],b=points[i],u=(d-lens[i-1])/max(.00001,lens[i]-lens[i-1])
  return V38(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,a.z+(b.z-a.z)*u)
 }
 return {len,at(d){
  const a=point(d-.115),b=point(d+.115),p=point(d)
  p.yaw=Math.atan2(b.x-a.x,b.z-a.z)
  p.slope=-Math.atan2(b.y-a.y,hypot(b.x-a.x,b.z-a.z))
  return p
 }}
}
function cart38(route,idx){
 const group=figure(),wheels=[],goods=figure(group)
 for(let s of [-1,1]){
  block38(group,s*.065,.088,-.106,.013,.013,.409,'794120')
  for(let i=0;i<2;i++)block38(group,s*.083,.108+.028*i,0,.013,.024,.218,'ba7945')
  const wheel=figure(group,.104*s,.067,0);wheels.push(wheel)
  for(let i=0;i<10;i++){
   let a=i*PI/5
   block38(wheel,0,.062*cos(a),.062*sin(a),.02,.015,.043,'583826').rotation.x=a
   if(i<5)block38(wheel,0,0,0,.011,.124,.009,'98613a').rotation.x=a
  }
  block38(group,0,.107,.11*s,.164,.052,.014,'ac6534')
 }
 block38(group,0,.082,0,.167,.019,.217,'804626')
 for(let j=0;j<20;j++)part(goods,.051*cos(j*2.39),.142+.022*sin(j*3),.076*sin(j*2.39),.026,.028,.026,season===2?(j%2?'842e53':'6b366e'):(j%2?'eab035':'d58728'),stone)
 const driver=person38('',0,0,0,0,'bc5930','488178')
 job38('Livraison à la charrette',group,1.52,.52,.45)
 const shadow=new T.Mesh(contact,shade);shadow.rotation.x=-PI/2;shadow.scale.set(.16,.19,1);theatre.add(shadow)
 motion.push(sec=>{
  const len=route.len-.61,travel=len/.225,leg=travel+3.1,time=(sec-farmRest+idx*3.1+travel*.22)%(leg*2)
  const back=time>=leg,phase=time%leg,f=min(1,phase/travel),d=.36+len*(back?1-f:f)
  const p=route.at(d),turn=smooth01((phase-travel-.96)/1.8),angle=p.yaw+PI*((back?1:0)+turn)
  const k=workDay().harvest,w=.206
  const [x,z]=offset38(p.x,p.z,angle,0,-w),t=groundAt(x,z)
  driver.move(x,t?t.H(x,z)+.018:p.y,z,angle,d*33,phase<travel?1:sin(turn*PI),k)
  driver.R.rotation.x=driver.L.rotation.x=-1.24;driver.torso.rotation.x=.24
  group.position.copy(p);group.rotation.set(p.slope*cos(angle-p.yaw),angle,0,'YXZ')
  group.scale.setScalar(k*riseAt(p.x,p.z,1.04));group.visible=k>.01
  goods.scale.setScalar(back?smooth01((phase-travel)/.88):1-smooth01((phase-travel)/.88))
  if(group.scale.x>.35){
   if(phase>.74&&phase<1.01)hearGesture('axle',p.x,p.z)
   if(phase>travel+.59&&phase<travel+.84)hearGesture('load',p.x,p.z)
  }
  shadow.position.set(p.x,p.y+.004,p.z);shadow.visible=group.scale.x>.42
  for(let m of wheels)m.rotation.x=(back?2*len-d:d)/.067
 })
}
function pet38(route,cat){
 const root=figure(),head=figure(root,0,.068,.059),tail=figure(root,0,.054,-.057)
 const fur=cat?'cd7534':'f7e8d0',dark=cat?'873b23':'93421e'
 part(root,0,.049,0,.03,.032,.066,fur)
 part(root,.009,.06,-.022,.025,.026,.027,dark)
 part(head,0,0,0,.032,.034,.031,fur)
 part(head,0,-.01,.028,.019,.016,cat?.01:.022,'fbefd3')
 part(head,0,-.009,cat?.038:.049,.007,.006,.007,'3a2729')
 const legs=[]
 for(let s of [-1,1]){
  part(head,.015*s,.005,.027,.005,.005,.005,'34251a')
  part(head,.025*s,cat?.027:-.004,0,.012,cat?.018:.032,.014,dark,stone)
  for(let a of [-1,1])legs.push(part(root,.016*s,.026,.036*a,.009,.029,.009,fur))
 }
 part(tail,0,.02,-.029,.009,.012,.044,dark).rotation.x=.64
 job38(cat?'Le chat du bourg':'Le chien de ferme',root,1.32,-.59,.48)
 motion.push(sec=>{
  const leg=route.len/(cat?.174:.326)+3.6,time=(sec+(cat?4:1))%(2*leg),back=time>=leg,u=time%leg
  const f=min(1,u/(leg-3.6)),p=route.at(route.len*(back?1-f:f)),step=f*route.len*46
  root.position.set(p.x,p.y+.003,p.z)
  root.rotation.y=p.yaw+PI*((back?1:0)+smooth01((u-leg+1.65)/1.51))
  root.scale.setScalar((cat?.7:.84)*riseAt(p.x,p.z,1.1)*(1-.9*weatherNow.rain)*(1-.9*night.value))
  legs.forEach((g,i)=>g.rotation.x=f===1?0:.49*sin(step+(i%3?0:PI)))
  tail.rotation.y=sin(sec*(cat?3:12))*.88;tail.rotation.x=cat?.72:.1
  head.rotation.x=(cat?.31:.58)*max(0,sin(sec*2.51));head.rotation.y=.27*sin(sec*3.1)
 })
}
function routes38(){
 let carts=0,cat=false,dog=false
 for(const t of tileList)if(t.f===2){
  for(const [a,road] of t.lanes38||[]){
   if(a.f!==5||carts>=2)continue
   const other=a.lanes38?.get(t)
   if(!other||hypot(road.at(-1).x-other.at(-1).x,road.at(-1).z-other.at(-1).z)>.18)continue
   const route=path38([...other,...road.slice().reverse()])
   if(route.len<1.17)continue
   cart38(route,carts++)
   if(!dog){pet38(path38(road.slice(4)),false);dog=true}
   const actor=person38('Trajet du village aux champs',0,0,0,0,'315c81','dfb14a',1.64,.88)
   basket38(actor.torso,0,.007,-.048)
   motion.push(sec=>{
    const dawn=rises415[season],dusk=sets415[season]
    const am=smooth01((solar-dawn)/1.95),pm=smooth01((solar-dusk+1.93)/1.95)
    const escape=smooth01((weatherNow.storm-.06)/.83)
    const f=(am-pm)*(1-escape),d=.19+(route.len-.64)*(1-f),p=route.at(d)
    const step=sin(PI*f),atWork=f>.98,away=solar>dusk||solar<dawn
    const light=away?0:smooth01(f*12)*(1-smooth01(weatherNow.rain*(1-smooth01(weatherNow.storm*4))))
    actor.move(p.x,p.y,p.z,p.yaw+PI*(1-smooth01((solar-dawn-1.82)/.45))*(1-smooth01(escape*8)),d*33,step,light)
    actor.torso.rotation.x=atWork?.26+.18*sin(sec*3):.08
    if(atWork)actor.R.rotation.x=-1.38-.63*sin(sec*4)
   })
  }
  if(!cat){
   const lane=paths28.find(r=>r.length>14&&hypot(r[0].x-t.center38.x,r[0].z-t.center38.z)<.06)
   if(lane){pet38(path38(lane.slice(6)),true);cat=true}
  }
 }
}


// Même centre de pâture pour le groupe, écarts individuels et pas décalés.
function lead38(t,time){
 const f=(time*(season===1?.193:.171))%6,j=floor(f),s=smooth01(f-j)
 const trail=[[.62,.63],[-.65,.53],[-.92,-.04],[.18,.05],[.79,-.56],[.74,.22],[.62,.63]]
 const [x,z]=trail[j],next=trail[j+1]
 const gather=max(smooth01((solar-sets415[season]+1.65)/1.34),1-smooth01((solar-rises415[season])/.94),smooth01(rainAtSite(t.x,t.z)))
 return {x:t.x+(x+(next[0]-x)*s)*(1-gather)-.36*gather,z:t.z+(z+(next[1]-z)*s)*(1-gather)+.15*gather}
}
function wildlifeGoal38(t,s,i,sec,x,z,sheltering=false){
 const wet=sheltering||rainAtSite(x,z)>.46||weatherNow.snow>.54,rest=night.value>.68
 if(s==='sheep'||s==='cow'&&t.f===11){
  let j=i??6,k=j*2.39
  if((wet||rest||weatherNow.storm>.18)&&t.shed37)return {x:t.x-.57+.44*cos(k),z:t.z+.124+.11*sin(k),shelter:true}
  if(t.shed37&&(sec+5*j)%33<5.4)return {x:t.x+.256+.145*sin(k),z:t.z-.55,drink:true}
  const a=lead38(t,max(0,sec-1.6-.4*j))
  return {x:a.x+.34*cos(k),z:a.z+.26*sin(k)}
 }
 if(s==='moose'){
  const dusk=[20,21,19,17][season]
  const grass=t.near37.find(a=>a.f===3)
  if(grass&&!wet&&abs(solar-dusk)<1.86)return {x:grass.x,z:grass.z}
 }
 if(wet&&['cow','moose','horse','rabbit','chicken'].includes(s)){
  const trees=t.trunks
  if(!trees.length)return null
  let near=trees[0],best=Infinity
  for(const a of trees){
   const d=hypot(a[0]-x,a[1]-z)
   if(d<best){best=d;near=a}
  }
  return {x:near[0],z:near[1],shelter:true}
 }
 return null
}
function frog38(animal,t){
 // Choisir une vraie berge sur la surface, même sur une mare irrégulière.
 let spots=[]
 for(let i=0;i<350;i++){
  const x=t.x+(rnd(i+61,72)-.5)*2.6,z=t.z+(rnd(i+39,19)-.5)*2.6
  if(t.H(x,z)<.017||t.H(x,z)>.085)continue
  for(let j=0;j<8;j++){
   const a=j*PI/4,u=x+.28*cos(a),v=z+.28*sin(a)
   if(t.H(u,v)<-.04&&t.water(u,v)<-.047&&margin(u-t.x,v-t.z)>.1){
    spots.push({x,z,u,v,a});break
   }
  }
  if(spots.length>8)break
 }
 if(!spots.length||season===3)return
 const p=spots[0],body=animal.body,ring=figure()
 for(let i=0;i<16;i++){
  const a=i*PI/8
  block38(ring,.109*cos(a),0,.109*sin(a),.008,.005,.043,'94dfd2').rotation.y=-a
 }
 const eye=figure();eye.position.set((p.x+p.u)/2,.049,(p.z+p.v)/2)
 job38('Plongeon dans la mare',eye,1.08,-p.a+.42,.67)
 animal.dive38=true
 motion.push(sec=>{
  const time=sec%9.3,d=smooth01((time-2.37)/.61)-smooth01((time-6.74)/.72)
  const x=p.x+(p.u-p.x)*d,z=p.z+(p.v-p.z)*d
  const h=t.H(p.x,p.z)*(1-d)-.036*d+.149*sin(PI*d)
  body.position.set(x,h,z);animal.x=x;animal.z=z
  body.rotation.y=-p.a+PI*(smooth01((time-5.8)/.71)-smooth01((time-8.09)/1.07))
  body.rotation.z=.51*sin(2*PI*d)*(time>5?-1:1)
  animal.shadow=d<.02;eye.visible=body.visible;animal.footprint.position.set(x,h+.007,z)
  const r=(time-2.84)/1.52
  ring.position.set(p.u,.006,p.v);ring.visible=body.visible&&r>0&&r<1;ring.scale.set(.4+1.6*r,1-smooth01(r),.4+1.6*r)
 })
}
function wild38(){
 deer38()
 const flock=tileList.find(t=>t.f===11&&t.vital?.level>=4)||tileList.find(t=>t.f===11&&t.shed37)||tileList.find(t=>t.f===11)
 if(flock){
  const p=person38('Le berger et son troupeau',flock.x,.22,flock.z,0,'985026','6b4d2e',2.52,.23,.55)
  block38(p.R,0,-.045,.022,.012,.272,.012,'63371f').rotation.x=1.11
  motion.push(sec=>{
   const a=lead38(flock,sec),b=lead38(flock,sec+.27)
   const evening=workDay(flock).dusk
   const theta=hypot(b.x-a.x,b.z-a.z)<.001?1.95:Math.atan2(b.x-a.x,b.z-a.z)
   const speed=min(1,hypot(b.x-a.x,b.z-a.z)*16)
   p.move(a.x,flock.H(a.x,a.z),a.z,theta,sec*6.8,speed,workLight38())
   p.R.rotation.x=-1.11;p.torso.rotation.y=.27*sin(sec*.92)
   if(!speed)p.L.rotation.x=-.96-.44*sin(3*sec)
   if(evening>.06)p.L.rotation.x=-evening*(1.68+.46*sin(4*sec))
  })
 }
 for(const v of fauna){
  if(v.s==='frog')frog38(v,tileList.find(t=>t.q===v.q&&t.r===v.r))
  if(v.s==='moose')job38('À la lisière du bois',v.body,1.77,.57,.45)
 }
}
// Passage du chevreuil au crépuscule. La piste va du couvert forestier à la prairie.
function deer38(){
 let trail,top38=-Infinity
 for(const t of tileList)if(t.f===1)for(const m of t.near37)if(m.f===3){
  const dx=(m.x-t.x)/D,dz=(m.z-t.z)/D
  for(let i=0;i<17;i++){
   const shift=(i%2?1:-1)*.117*floor((i+1)/2),points=[]
   for(let j=0;j<=36;j++){
    const d=1.31+.058*j,u=shift+.053*sin(j*.36)
    const x=t.x+dx*d-dz*u,z=t.z+dz*d+dx*u
    const a=groundAt(x,z)
    if(!a||![3,1].includes(a.f)||a.H(x,z)<.063||a.trunks.some(([x0,z0])=>hypot(x-x0,z-z0)<.096))break
    points.push({x,y:a.H(x,z),z})
   }
   if(points.length>=15){
    const end=points.at(-1),d=min(1,...m.trunks.map(([x,z])=>hypot(x-end.x,z-end.z)))
    const score=d+.018*points.length+(t.vital?.level>=5?.42:0)
    if(score>top38){trail=path38(points);top38=score}
   }
  }
 }
 if(!trail)return
 const g=figure(),neck=figure(g,0,.104,.061),legs=[]
 part(g,0,.097,0,.041,.045,.089,'aa6434')
 part(g,0,.11,-.077,.026,.027,.02,'f7e5cd')
 part(neck,0,.035,.017,.024,.059,.026,'a55928').rotation.x=.33
 part(neck,0,.081,.042,.026,.032,.036,'bd7341')
 part(neck,0,.079,.075,.014,.013,.012,'35281d')
 for(let s of [-1,1]){
  part(neck,s*.024,.107,.026,.013,.028,.012,'69402b',stone).rotation.z=-.6*s
  part(neck,s*.022,.088,.054,.005,.006,.005,'242013')
  for(let a of [-1,1]){
   const l=figure(g,s*.022,.083,a*.058)
   part(l,0,-.041,0,.009,.047,.01,'65412c')
   legs.push(l)
  }
 }
 const dropShadow=new T.Mesh(contact,shade);dropShadow.rotation.x=-PI/2;dropShadow.scale.set(.108,.076,1);theatre.add(dropShadow)
 const end=trail.at(trail.len),trees=tileList.flatMap(t=>t.trunks)
 let best=-1,view=.75
 for(let j=0;j<20;j++){
  const a=j*PI/10
  let score=2-abs(cos(a-end.yaw))*.51
  for(const [x,z] of trees){
   const f=(x-end.x)*sin(a)+(z-end.z)*cos(a),side=abs((x-end.x)*cos(a)-(z-end.z)*sin(a))
   if(f>0&&f<1.38&&side<.46)score-=(.49-side)*(1.55-f)*2
  }
  if(score>best){best=score;view=a}
 }
 job38('Chevreuil au crépuscule',g,1.36,view,.69)
 motion.push(sec=>{
  const dusk=[20,21,19,17][season]
  const u=Math.max(0,1-abs(solar-dusk+.51)/1.57),f=smooth01(u*1.67)
  const p=trail.at(f*trail.len)
  g.position.set(p.x,p.y+.006,p.z)
  g.rotation.y=p.yaw+PI*smooth01((solar-dusk+.28)*3)
  g.scale.setScalar(smooth01(u*6)*(1-weatherNow.rain)*riseAt(p.x,p.z,1.22))
  g.visible=g.scale.x>.01
  neck.rotation.x=.21+1.85*max(0,sin(sec*.88))*f
  legs.forEach((v,i)=>v.rotation.x=sin(f*trail.len*44+PI*(i%3?1:0))*.44*sin(PI*f))
  if(g.scale.x>.43)prints.follow(g,"deer",p.x,p.y,p.z)
  dropShadow.visible=g.scale.x>.43;dropShadow.position.set(p.x,p.y+.009,p.z)
 })
}

protectGraphics(cv,{
 freeze(){graphicsLost=true;resetTiming45()},
 save(){
  if(!campaign||campaign.developer||onMap||!campaign.game)return true
  storeHour()
  campaign.save()
  return !campaign.failed&&!campaign.blocked
 },
 backup:()=>campaign.export(),
 restore(){
  graphicsLost=false
  resetTiming45()
  wave.stop()
  if(requested34==='auto')quality34('lean')
  ren.shadowMap.enabled=true
  ren.shadowMap.type=T.PCFSoftShadowMap
  ren.shadowMap.needsUpdate=true
  if(foyer)foyer.size=''
  ren.setSize(cv.clientWidth,cv.clientHeight,false)
  paint()
  if(ren.getContext().isContextLost())throw Error('Contexte graphique indisponible')
 }
})
// Démarrer seulement une fois la scène initiale prête.
requestAnimationFrame(animate)
