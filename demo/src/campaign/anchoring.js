import * as T from '../../vendor/three.module.min.js'

// Le bois suit la ligne du rivage qui avance. Les deux bras contournent
// la motte, les radicelles se replient vers elle avant de replonger.
export function anchoring(tile,adjacent,ground){
 const {x,z}=tile
 const {sin,cos,hypot}=Math
 const from=adjacent.filter(a=>a.f!==4)[0]||adjacent[0]
 if(!from)return
 const dir=Math.atan2(z-from.z,x-from.x),dx=cos(dir),dz=sin(dir)
 const positions=[],trace=[],indices=[]
 function branch(path,begin,end,radius){
  const curve=new T.CatmullRomCurve3(path.map(([u,v])=>new T.Vector3(x+dx*u-dz*v,0,z+dz*u+dx*v)))
  const n=path.length*5,base=positions.length/3
  for(let i=0;i<=n;i++){
   const k=i/n,p=curve.getPoint(k),t=curve.getTangent(k)
   const wiggle=.056*sin(k*19+dir+begin*21)+.026*sin(k*38)
   p.x-=wiggle*t.z;p.z+=wiggle*t.x
   const h=ground(p.x,p.z)
   const bank=h?Math.max(-.028,h.H(p.x,p.z)):-.028
   const r=radius*(1-.96*k**1.5)*(.96+.12*sin(24*k+end))
   for(let j=0;j<7;j++){
    const a=2*Math.PI*j/7
    positions.push(p.x-t.z*r*cos(a),bank,p.z+t.x*r*cos(a))
    trace.push(begin+(end-begin)*k,r*sin(a),k,cos(a))
    if(i){
     const u=base+7*i+j,v=base+7*i+(j+1)%7
     indices.push(u-7,u,v,v,v-7,u-7)
    }
   }
  }
 }
 for(const s of [-1,1]){
  const offset=s===1?0:.09
  branch([[-2.25,s*.18],[-1.42,s*.54],[-.83,s*1.41],[.19,s*1.94],[1.22,s*1.79],[1.94,s*.95],[1.7,s*.25]],offset,.94+offset,.146)
  branch([[-.83,s*1.41],[-.26,s*1.1],[.14,s*.52],[.96,s*.36]],.31+offset,.87+offset,.087)
  branch([[.19,s*1.94],[.59,s*2.37],[1.36,s*2.42],[1.83,s*2.04]],.48+offset,1.08+offset,.079)
  branch([[-1.42,s*.54],[-1.25,s*1.37],[-1.62,s*1.88]],.18+offset,.62+offset,.068)
 }
 branch([[-2.31,-.34],[-1.1,.08],[-.65,-.13],[.15,.12],[.73,-.14],[1.76,.41],[2.12,-.08]],.04,.97,.12)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('thread',new T.Float32BufferAttribute(trace,4))
 geo.setIndex(indices)
 const age={value:0}
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{age},vertexShader:`
  uniform float age;
  attribute vec4 thread;
  varying vec4 fiber;
  void main(){
   vec3 p=position;
   float t=age-thread.x;
   float bed=smoothstep(.15,.64,t);
   p.y=mix(-.029,p.y+.012,bed)+max(0.,thread.y)*(.74-.5*bed);
   p.y-=.28*smoothstep(.59,1.03,t);
   fiber=vec4(t,thread.z,thread.w,thread.x);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`,fragmentShader:`
  varying vec4 fiber;
  uniform float age;
  void main(){
   float t=fiber.x;
   float sap=smoothstep(.04,.31,t)*(1.-smoothstep(.34,.67,t));
   float vein=1.-abs(fiber.z);
   float thread=.5+.5*sin(fiber.z*12.+fiber.w*27.);
   vec3 wood=mix(vec3(.21,.105,.055),vec3(.76,.49,.21),.55*vein+.34*thread);
   vec3 light=mix(vec3(.95,.49,.11),vec3(1.,.94,.59),smoothstep(.1,.79,vein));
   float opacity=smoothstep(-.075,.09,t)*(1.-smoothstep(.39,.89,t))*(1.-smoothstep(.84,1.,fiber.y));
   gl_FragColor=vec4(mix(wood,light,sap),opacity*(.57+.39*sap)*(1.-smoothstep(1.59,1.97,age)));
  }`})
 material.forceSinglePass=true
 const mesh=new T.Mesh(geo,material)
 mesh.name='Enracinement'
 mesh.renderOrder=2
 return {mesh,age,dispose(){mesh.removeFromParent();geo.dispose();material.dispose()}}
}
