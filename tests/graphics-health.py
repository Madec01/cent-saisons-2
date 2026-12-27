"""Perte du contexte WebGL pendant une partie."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path("captures").mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def copyfile(self,s,o):
  try:super().copyfile(s,o)
  except (ConnectionResetError,BrokenPipeError):pass
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=browser.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='no-preference',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.draw45)ren.render(scene,camera)')+'''
 window.runHealth=()=>{
  openIsland(1);hideTreeNotice();finishLanding();chapterUI.clearNews()
  ghost=targets[0].userData;submitCampaign();finishPose();zoom(.77);window.draw45=true;paint()
  window.glLoss=ren.getContext().getExtension('WEBGL_lose_context')
  window.status45=()=>[campaign.game.placements,span,campaign.game.score,ren.info.render.triangles,tier34,reading]
  const before=status45();glLoss.loseContext();return before
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.add_init_script('document.addEventListener("DOMContentLoaded",()=>{skipLogo.click();skipLogo.click()})')
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 before=p.evaluate('runHealth()')
 p.wait_for_selector('#graphicsRecovery[open]')
 assert p.evaluate("JSON.parse(localStorage['cent-saisons-2.campaign.v1']).runs[1].moves.length")==1
 p.evaluate('glLoss.restoreContext()')
 p.wait_for_selector('#graphicsRecovery',state='hidden')
 after=p.evaluate('status45()')
 assert before[:3]==after[:3] and after[3]>0 and after[4]=='lean',(before,after)
 p.tap('#help')
 p.wait_for_function('status45()[5]')
 p.evaluate("document.getElementById('islandMenu').close()")
 p.wait_for_function('!status45()[5]')
 assert not errors,errors[:2]
 print('Contexte restauré, progression, zoom et repos des menus',before,after)
 browser.close()
server.shutdown()
