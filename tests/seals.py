"""Bilan, carte postale et fête du village sur petit écran tactile."""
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
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(145000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare} from './campaign/scenarios.js'
window.evening=()=>{
 launchTour()
 if(tour44.ritual)tour44.ritual.age=awakeningTime
 moveTour(17.79);light();window.takeShot=true;paint();window.takeShot=false
 return !!tour44.village
}
window.visit=id=>{
 const trial=prepare({id,scene:'result'})
 Object.assign(campaign,trial)
 openIsland(id,{memory:true})
 chapterUI.clearNews()
 autoSun=false;solar=11;light()
 window.takeShot=true;openResult();paint();window.takeShot=false
 return campaign.data.impressions[id]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.visit!==undefined')
 print(p.evaluate('visit(3)'))
 p.wait_for_function('!saveCard.disabled && document.querySelectorAll("#islandInk canvas").length===3')
 p.wait_for_timeout(2400)
 p.screenshot(path='captures/stamps.png')
 assert p.evaluate('islandInk.getBoundingClientRect().right<=innerWidth')
 with p.expect_download() as save:
  p.evaluate('window.takeShot=true;saveCard.click();window.takeShot=false')
 save.value.save_as('captures/stamps.jpg')
 p.locator('#islandInk').click()
 p.screenshot(path='captures/stampsInfo.png')
 assert p.locator('#sealDetails').is_visible()
 assert p.evaluate('evening()')
 p.screenshot(path='captures/fete.png')
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
