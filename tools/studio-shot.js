// Plan hors ligne, injecté uniquement dans la copie de main.js du navigateur de rendu.
import {FreeBoard as StudioBoard} from './campaign/free-island.js'
window.studioSet=(width,height)=>{
 leaveTitle()
 foyer=titleIsland({memories:{}})
 campaign=foyer.demo
 board=campaign.game.board=new StudioBoard(1)
 board.place(0,0,{family:'meadow',variant:1})
 mode=-1;shown=false;preparing=true;paused=false
 solar=10.4;season=$('season').selectedIndex=0
 $('weather').value='clear'
 deposits.value.set(0,0,0,0)
 updateWeather(0,rises415[0],true)
 draw(false,true)
 const site=tileList[0]
 site.grove={x:0,z:-.05,rad:.48}
 const oak=memoryTree({campaign,tiles:tileList,mapUV:mapUV.value,detail:detail39,clock:0,season,night,reduced:false})
 const trunk=oak.root.children[0]
 scene.add(oak.root)
 for(const o of [live,theatre,rapids,grid])o.visible=false
 ren.setPixelRatio(1);ren.setSize(width,height,false)
 sun.shadow.mapSize.set(768,768)
 Object.assign(sun.shadow.camera,{left:-3,right:3,bottom:-3,top:3})
 sun.shadow.camera.updateProjectionMatrix()
 const water=sea.material,age={value:0}
 water.uniforms.studio=age
 water.fragmentShader='uniform float studio;\n'+water.fragmentShader.replace('gl_FragColor=vec4(crossing419(seaSurface35(p,time)),1.);',`
  float r=length(p.xz),t=studio-.97;
  float front=r-2.65*t+.015*sin(p.x*7.+p.z*8.)+.009*cos(p.z*17.);
  float ring=cos(11.*front)*exp(-4.3*front*front)*smoothstep(0.,.17,t)*(1.-smoothstep(.42,2.1,t));
  vec3 q=p+vec3(p.x,0.,p.z)/max(.01,r)*.062*ring;
  vec3 col=crossing419(seaSurface35(q,time));
  gl_FragColor=vec4(mix(col,vec3(.87,.98,.89),.24*max(0.,ring)*(.82+.18*cos(p.z*28.+p.x*19.)))+.026*ring,1.);
 `)
 water.needsUpdate=true
 const bead=new T.Mesh(new T.SphereGeometry(1,36,24),new T.MeshPhongMaterial({color:0x74c9c4,shininess:85,specular:0xfff9cd}))
 const pos=bead.geometry.attributes.position
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i),rad=1-.5*y
  pos.setXYZ(i,pos.getX(i)*rad,y+.37*Math.max(0,y)**3,pos.getZ(i)*rad)
 }
 bead.geometry.computeVertexNormals()
 scene.add(bead)
 const spray=Array.from({length:13},(_,i)=>{
  const m=bead.clone()
  scene.add(m)
  return m
 })
 for(const obj of world.children)if(/Bois35PinMaritime|Haie|Birch|Pommier/.test(obj.name))obj.visible=false
 const ease=(a,b,x)=>smooth01((x-a)/(b-a))
 const times=[0,3.54,4.78,6.11,7.48]
 const info=world.children.map(m=>m.name+':'+m.count)
 window.studioFrame=(t)=>{
  clock=grainTime.value=age.value=t
  const idx=times.findLastIndex(i=>t>=i),k=idx%4,start=times[idx]
  const u=ease(start,start+1.01,t)
  const ice=ease(6.11,7.12,t)-ease(7.48,8.85,t)
  solar=10.4+1.1*sin(.57*t)-1.1*ease(7.45,9,t)
  if(k!==season)oak.move(start,k)
  travelPalette(foyer,k,t,start)
  travelTint.value.set(ease(3.54,4.73,t)-ease(4.78,6.05,t),ease(4.78,6.05,t)-ease(6.11,7.18,t),ice)
  deposits.value.y=.83*ice;thaw.value=1-ice
  light(1/30)
  if(foyer.fade)blendSky(foyer.fade.light,lightSnapshot(),u)
  sprout.value.set(0,0,2.1,ease(1.05,2.96,t))
  const grow=ease(1.72,3.83,t)
  oak.move(t,k)
  trunk.scale.multiplyScalar(1.72*grow)
  trunk.visible=grow>0
  const fall=Math.min(1,t/.97)
  bead.visible=t<.97
  bead.position.y=2.98*(1-fall*fall)
  bead.scale.set(.079,.106+.065*fall,.079)
  spray.forEach((m,i)=>{
   const a=i*2.4,dt=t-.97-.012*(i%4),r=(1.1+.36*cos(i*7))*dt
   m.position.set(r*cos(a),dt*(2.15+.93*sin(i*3.94)-6.3*dt),r*sin(a))
   m.visible=dt>0&&m.position.y>0
   m.scale.setScalar(.012+.008*(1+sin(i)))
  })
  angle=.50+.27*ease(6.7,9,t)
  yaw=-.28+.57*ease(1.12,8.9,t)
  span=3.25+2.37*ease(.62,3.83,t)+1.62*ease(7.1,9,t)
  cy=-.14+.33*grow
  camera.left=-span/2;camera.right=span/2
  camera.top=span*height/width/2;camera.bottom=-camera.top
  camera.position.set(sin(yaw)*cos(angle)*55,cy+55*sin(angle),cos(yaw)*cos(angle)*55)
  camera.lookAt(0,cy,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
  ren.shadowMap.needsUpdate=true
  atmosphere();prepare34();vista39.value=.48
  ren.render(scene,camera)
  return cv.toDataURL('image/jpeg',.98).split(',')[1]
 }
 return info
}
