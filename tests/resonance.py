"""Résonance de deux vergers sur Séliane, gestes tactiles et double toucher."""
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
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(150000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare} from './campaign/scenarios.js'

window.startOrchard=()=>{
 const trial=prepare({id:8,scene:'turn',turn:11})
 if(!trial.place(1,2)||!trial.place(2,-2))throw Error('Sentier des deux vergers')
 Object.assign(campaign,trial)
 openIsland(8)
 finishLanding();finishPose();finishSeason();chapterUI.clearNews();hideTreeNotice()
 autoSun=false;solar=11;light();hud419.wake()
 cx=2.3;cz=3;span=17;angle=1.01;autoFrame=false
 ui();paint()
 if(campaign.game.current.family!=='orchard')throw Error('Cerisiers absents')
 return campaign.export()
}
window.state514=(dt=0,shot=false)=>{
 window.takeShot=shot
 clock+=dt;grainTime.value=clock
 hud419.wake();paint();grid.updateMatrixWorld(true)
 const point=new T.Vector3(3.464,-.018,6).project(camera)
 const xy=[(1+point.x)*innerWidth/2,(1-point.y)*innerHeight/2]
 const scales=[]
 for(const m of grid.children)if(m.name==='Points de pose'){
  for(let i=0;i<m.count;i++)scales.push(m.instanceMatrix.array[i*16])
 }
 const seed=lee.uniforms.seedBreeze.value
 return {...cameraView(),placed:campaign.game.placements,xy,peak:Math.max(...scales),air:lee.size,
  goal:seed.z,preview:!!ghost,tree:campaign.game.current.family,held:campaign.game.queue.held?.family}
}
window.same514=()=>campaign.export()
window.fit514=()=>{$('fit').click();return state514()}
window.end514=()=>{finishPose();finishSeason();hideTreeNotice();chapterUI.clearNews()}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))

 p.goto(url)
 p.wait_for_function('window.startOrchard!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 before=p.evaluate('startOrchard()')
 def read(dt=0):
  return p.evaluate('state514('+str(dt)+')')
 def snap(name):
  if os.getenv('RENDER'):
   p.evaluate('state514(0,true)')
   p.screenshot(path='captures/'+name+'.png')
   p.evaluate('window.takeShot=false')
  assert not errors,errors[:1]
 active=read(.92)
 print('Deux vergers',active)
 assert active['peak']>1.7 and active['air']==2 and active['placed']==13
 snap('séliane-repere')
 assert read(.31)['peak']<1.4
 assert read(.29)['peak']>1.7
 assert read(1.3)['peak']==1
 p.tap('#tray .current')
 assert read(.92)['peak']>1.7
 assert p.evaluate('same514()')==before
 p.touchscreen.tap(*active['xy'])
 preview=read(1)
 print('Aperçu de la réunion',preview)
 assert preview['preview'] and preview['goal']==1 and preview['air']==2
 assert p.evaluate('same514()')==before
 snap('séliane-reunion')
 p.touchscreen.tap(*active['xy'])
 assert read()['placed']==14
 p.evaluate('end514()')
 touch=p.context.new_cdp_session(p)
 def gesture(kind,*points):
  touch.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[dict(id=k,x=x,y=y) for k,(x,y) in enumerate(points)]))
 def tilt(dy):
  gesture('Start',(110,340),(245,340))
  gesture('Move',(110,340+dy),(245,340+dy))
  gesture('End')
  return read()
 view=read()
 lower=tilt(-235)
 assert abs(lower['angle']-2*3.14159265/9)<1e-6 and lower['span']==view['span'] and lower['yaw']==view['yaw'],lower
 assert lower['placed']==14
 snap('séliane-relief')
 upper=tilt(310)
 assert abs(upper['angle']-4*3.14159265/9)<1e-6,upper
 assert p.evaluate('fit514().angle')==1.01
 print('Inclinaison 40–80°, sans pose ni rotation. Recentrage OK')
 if p.is_visible('#pocket') and p.is_visible('#tray .canKeep'):
  def pos(el):
   r=p.locator(el).bounding_box()
   return r['x']+r['width']/2,r['y']+r['height']/2
  a,z=pos('#tray .current'),pos('#pocket')
  gesture('Start',a)
  gesture('Move',z)
  gesture('End')
  after=read(.9)
  assert after['held']==view['tree'] and after['placed']==14,after
  print('Glisser en réserve OK')
 touch.detach()
 assert not errors,errors[:2]
 b.close()
srv.shutdown()
