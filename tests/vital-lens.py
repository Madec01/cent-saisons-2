"""Le rameau de l’harmonie et la lecture tactile, en portrait et paysage."""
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

window.intoLens=()=>{
 const trial=prepare({id:4,scene:'turn',turn:12})
 Object.assign(campaign,trial)
 openIsland(4)
 chapterUI.clearNews()
 solar=11;autoSun=false;light();finishPose();hideTreeNotice()
 shown=grid.visible=true
 ui();paint()
 return campaign.export()
}
window.oldGuide=()=>{
 campaign.developer=false
 campaign.storage={setItem(){}}
 campaign.data.guideOff=true
 delete campaign.data.harmonyExplained
 ui()
}
window.currentSave=()=>campaign.export()
window.lensFrame=()=>{paint()}
window.lensCase=()=>{
 const t=tileList.find(t=>!t.ruin&&t.f!==0&&t.q!==0&&t.r!==0)
 cx=t.x;cy=.11;cz=t.z;span=13;paint()
 const p=new T.Vector3(t.x,.12,t.z).project(camera)
 return [(1+p.x)*cv.clientWidth/2,(1-p.y)*cv.clientHeight/2]
}
window.lensForecast=()=>{
 const {q,r}=campaign.game.board.legalCells().sort((a,b)=>campaign.game.preview(b.q,b.r).total-campaign.game.preview(a.q,a.r).total)[0]
 ghost=cell(q,r,0);refreshPreview()
 return campaign.game.preview(q,r).total
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.evaluate('window.takeShot='+('true' if os.getenv('RENDER') else 'false'))
 p.wait_for_function('window.intoLens!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 before=p.evaluate('intoLens()')
 for w,h in [(320,568),(568,320)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.evaluate('lensFrame()')
  assert p.is_visible('#vitalToggle')
  if os.getenv('RENDER'):p.screenshot(path='captures/top'+str(w)+'.png')
  for el in ['#stats','#vitalToggle','#seasonTitle']:
   box=p.locator(el).bounding_box()
   print(w,el,box)
   assert p.locator(el).evaluate('''n=>{const r=n.getBoundingClientRect();return n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}''')
  p.tap('#stats')
  assert 'Harmonie' in p.inner_text('#balance')
  p.tap('#account form button')
  p.tap('#vitalToggle')
  p.evaluate('lensFrame()')
  assert p.is_visible('#vitalLens')
  if os.getenv('RENDER'):p.screenshot(path='captures/lens'+str(w)+'.png')
  p.tap('#vitalToggle')
  assert p.is_hidden('#vitalLens')
 p.set_viewport_size(dict(width=360,height=740))
 p.wait_for_timeout(200)
 x,y=p.evaluate('lensCase()')
 p.mouse.move(x,y);p.mouse.down();p.wait_for_timeout(550)
 print('Inspection',p.text_content('#vitalNote'))
 assert p.is_visible('#vitalNote')
 p.mouse.up()
 assert p.is_hidden('#vitalNote')
 p.mouse.down();p.mouse.move(x+18,y);p.wait_for_timeout(550)
 assert p.is_hidden('#vitalNote')
 p.mouse.up()
 total=p.evaluate('lensForecast()')
 p.evaluate('lensFrame()')
 assert p.is_visible('#vitalLens')
 assert 'Harmonie' in p.inner_text('.lensDelta')
 assert p.evaluate('currentSave()')==before
 p.tap('#vitalToggle')
 print(total,p.inner_text('#explainPose'))
 assert p.is_visible('.lensDelta')
 p.tap('#explainPose')
 assert 'Harmonie' in p.inner_text('#balance')
 assert p.evaluate('currentSave()')==before
 p.tap('#account form button')
 p.tap('#vitalToggle')
 p.evaluate('oldGuide()')
 p.tap('#explainPose')
 p.get_by_role('button',name='Réactiver les conseils du jeu').tap()
 assert p.is_visible('#vitalToggle.lessonFocus')
 assert 'Harmonie' in p.inner_text('#lessonName')
 assert p.is_hidden('#explainPose')
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
