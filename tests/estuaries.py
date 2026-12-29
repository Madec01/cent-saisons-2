"""Miralys, embouchures, rives de galets et étangs aux lotus."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path('captures').mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,s,o):
  try:super().copyfile(s,o)
  except (ConnectionResetError,BrokenPipeError):pass
ThreadingHTTPServer.request_queue_size=128
srv=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 p.set_default_timeout(180000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''
import {prepare as estuaryTrial} from './campaign/scenarios.js'
import {FreeBoard as EstuaryBoard} from './campaign/free-island.js'
window.estuaries=()=>{
 Object.assign(campaign,estuaryTrial({id:10,scene:'turn',turn:11}))
 openIsland(10);finishPose();hideTreeNotice()
 paused=true
 const marks=[]
 for(const [u,v] of DIRS){
  const b=board=campaign.game.board=new EstuaryBoard(80)
  const lay=(q,r,f)=>b.place(q,r,{family:keys[f],variant:1,rare:false,id:f})
  lay(0,0,4);lay(-u,-v,4);lay(-2*u,-2*v,0)
  for(const [x,z] of DIRS)if(x*v!==u*z)lay(x,z,3)
  $('season').selectedIndex=1
  for(let turn=0;turn<2;turn++){
   draw(false,true)
   const t=tileList.find(t=>t.outlet)
   if(!t||t.outlet.q!==u||t.outlet.r!==v)throw Error('Sortie de rivière inattendue')
   const e=t.outlet
   const uv=mapUV.value
   const sample=(x,z)=>ctx.getImageData(floor(1536*(uv.y+uv.x*x)),floor(1536*(uv.z+uv.x*z)),1,1).data
   const [foam,tide]=sample(e.x,e.z)
   const rim=Math.max(...e.edge.samples.map(a=>sample(a.x+a.dx,a.z+a.dz)[0]))
   marks.push([foam,tide,rim])
  }
  if(v===0){
   // La nouvelle case prolonge le lit. Vérifier aussi les couleurs des
   // rives qui peuvent être réutilisées lors de ce déplacement.
   lay(u,v,4)
   draw(false,true)
   const colors=()=>tileList.map(({bank:b})=>b.geo.attributes.color.array.slice(b.start,b.end))
   const cached=colors()
   if(!tileList.find(t=>t.q===u&&t.r===v)?.outlet)throw Error('Embouchure non déplacée')
   dryGround.clear();draw(false,true)
   if(colors().some((a,i)=>a.length!==cached[i].length||a.some((c,j)=>c!==cached[i][j])))
    throw Error('Berge différente après actualisation du cache')
  }
 }
 return marks
}
// Comparer les attributs du shader aux sommets communs, même après
// ajout de lotus ou changement de saison. Le quai reste en eau douce.
window.lagoonTrial=()=>{
 const b=board=campaign.game.board=new EstuaryBoard(80)
 const lay=(q,r,f)=>b.place(q,r,{family:keys[f],variant:1,rare:false,id:f})
 for(let r=-1;r<=1;r++)for(let q=-1;q<=2;q++){
  lay(q,r,r===0&&q===0?4:r===0&&q===1?9:r===-1&&q===0?2:3)
 }
 const measurements=[]
 for(const stage of ['bassin','lotus','hiver','reprise']){
  if(stage==='lotus'){b.tiles.delete(key(0,1));lay(0,1,7)}
  if(stage==='reprise')dryGround.clear()
  $('season').selectedIndex=stage==='hiver'?3:1
  draw(false,true)
  const basin=tileList.find(t=>t.f===4),sand=tileList.find(t=>t.f===9)
  if(sand.lagoon37!==basin||basin.inlet)throw Error('Lagon intérieur absent')
  function samples(t){
   const {geo,start,end}=t.bank,{position,uv}=geo.attributes,points=new Map()
   for(let i=start/3;i<end/3;i++){
    if(uv.getX(i)>=-.5)continue
    points.set(position.getX(i)+','+position.getZ(i),[uv.getX(i),uv.getY(i)])
   }
   return points
  }
  const water=samples(basin)
  let shared=0
  for(const a of tileList.filter(t=>t.f===9||t.f===7)){
   let count=0
   for(const [id,p] of samples(a)){
    const q=water.get(id)
    if(!q)continue
    if(Math.abs(p[0]-q[0])>1e-5||Math.abs(p[1]-q[1])>1e-5)
     throw Error(stage+' : teinte discontinue sur la rive '+a.f+' '+[p,q])
    count++
   }
   if(count<2)throw Error(stage+' : raccord absent sur la rive '+a.f)
   shared+=count
  }
  measurements.push([stage,shared])
 }
 return measurements
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.estuaries!==undefined')
 marks=p.evaluate('estuaries()')
 print(p.evaluate('lagoonTrial()'))
 print(marks)
 assert len(marks)==12 and marks[::2]==marks[1::2]
 for foam,tide,rim in marks:
  assert foam<175 and tide>245 and rim>foam+25,(foam,tide,rim)
 assert not errors,errors[:2]
 b.close()
srv.shutdown()
