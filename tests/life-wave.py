"""Pose à six liens réels, croissance antérieure et lumière des racines."""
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


window.flow=()=>{
 const trial=prepare({id:4,scene:'turn',turn:0})
 for(const [q,r] of [[1,0],[-1,1],[1,1],[2,0],[3,0],[3,1],[-2,1],[-2,2],[-1,2],[2,2],[1,2]])trial.place(q,r)
 Object.assign(campaign,trial)
 openIsland(4)
 chapterUI.clearNews()
 solar=11;autoSun=false;paused=false;light();finishPose();hideTreeNotice()
 shown=grid.visible=true
 ghost=cell(2,1,0);refreshPreview();submitCampaign()
 const now=drop.start
 const state=[drop.pulse.n,drop.sounds.filter(e=>e.name==='harmonie').length,
  tileList.filter(t=>t.vital?.fresh&&t.vital.from>0).length]
 for(const age of [.12,.92,1.95,2.4]){
  clock=now+age;tickPose();tick33();paint()
 }
 state.push(!!sapUniforms.sapMap.value)
 finishPose()
 return state
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.evaluate('window.takeShot='+('true' if os.getenv('RENDER') else 'false'))

 p.wait_for_function('window.flow!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 result=p.evaluate('flow()')
 print(result,flush=True)
 assert result[:2]==[6,1] and result[2]>0 and result[3]
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
