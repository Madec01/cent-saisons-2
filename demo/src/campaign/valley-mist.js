import * as T from '../../vendor/three.module.min.js'

// Le fond du vallon et les replats reçoivent la brume. Les sommets,
// les maisons et le large ne créent jamais une nappe par eux-mêmes.
export function basins(tiles){
 const candidates=[]
 for(const t of tiles){
  if(t.dormant||t.legend||![3,4,5,7,11].includes(t.f))continue
  const peaks=t.near37.filter(n=>n.f===0)
  const water=t.f===4||t.f===7
  if(!water&&peaks.length<2)continue
  const high=peaks.length>=2
  const phase=Math.sin(t.x*1.72+t.z*2.83)
  const at=t.stream?.arms[0]?.points[0]||t
  candidates.push({x:at.x,z:at.z,base:water?.065:.22,phase,
   reach:high?2.45:1.75,thickness:high?(t.wind?.87:.65):.31,
   rank:phase*.35+peaks.length+(t.ravine?4:water?2:0)})
 }
 const sites=[]
 for(const site of candidates.sort((a,b)=>b.rank-a.rank||a.x-b.x||a.z-b.z)){
  if(sites.some(b=>(b.x-site.x)**2+(b.z-site.z)**2<8))continue
  sites.push(site)
  if(sites.length===14)break
 }
 return sites
}

// Des voiles courbes à plusieurs altitudes, occultés naturellement par le
// relief. Un seul lot instancié, sans passe de profondeur ni cible écran.
export function valleyMist(detail,night,blush){
 const geo=new T.PlaneGeometry(2,2,7,5).rotateX(-Math.PI/2)
 const uniforms={detail,night,blush,clock:{value:0},density:{value:0}}
 const paint=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms,
  vertexShader:`
   varying vec2 uvMist,site;
   uniform float clock;
   void main(){
    uvMist=position.xz;
    vec4 q=instanceMatrix*vec4(position,1.);
    float wave=.7*sin(q.x*1.06+q.z*1.21-.26*clock)+.3*cos(q.z*2.65-.38*clock);
    q.y+=.087*wave;
    site=q.xz;
    gl_Position=projectionMatrix*modelViewMatrix*q;
   }`,
  fragmentShader:`
   varying vec2 uvMist,site;
   uniform sampler2D detail;
   uniform float clock,density,night,blush;
   void main(){
    vec2 p=site-vec2(.119,.04)*clock;
    vec2 broad=texture2D(detail,p*.086).rg-.5;
    vec2 tuft=texture2D(detail,p*.183+broad*.097+vec2(.31,.61)+.003*clock).rg-.5;
    float rim=dot(uvMist,uvMist)+.36*tuft.r;
    float cover=1.-smoothstep(.06,1.,rim);
    float curl=smoothstep(-.31,.28,broad.r+.52*tuft.r+.23*broad.g);
    float opacity=cover*(.18+.82*curl)*density;
    vec3 pearl=mix(vec3(.82,.886,.91),vec3(.99,.81,.65),.74*blush);
    gl_FragColor=vec4(mix(pearl,vec3(.19,.28,.39),night),opacity);
   }`
 })
 return function gather(tiles,group){
  const sites=basins(tiles)
  if(!sites.length)return null
  const mesh=new T.InstancedMesh(geo,paint,sites.length*3)
  mesh.name='Brume de vallée'
  mesh.visible=false
  group.add(mesh)
  const m=new T.Matrix4()
  let id=0
  for(const u of [.43,.08,.82])for(const s of sites){
   const reach=s.reach*(1-.23*u)
   m.makeRotationY(s.phase+.36*u).scale(new T.Vector3(reach,1,reach*.74))
   m.setPosition(s.x+.23*s.phase,s.base+s.thickness*u,s.z+.42*(u-.5))
   mesh.setMatrixAt(id++,m)
  }
  return (time,fog,damp,tier,wide,still,playing)=>{
   const layers=tier==='lean'?1:tier==='rich'&&!wide?3:2
   const density=Math.min(.92,Math.max(0,fog-.085)+.18*damp)
   mesh.visible=playing&&density>.012
   if(!mesh.visible)return
   mesh.count=layers===1?Math.min(5,sites.length):sites.length*layers
   uniforms.clock.value=still?0:time
   uniforms.density.value=density*(wide?.44:1)*(.46/Math.sqrt(layers))
  }
 }
}
