"""Vérification de la promenade, du cadre et des téléchargements en petit écran."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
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

window.land=()=>{openIsland(1);hideTreeNotice();chapterUI.clearNews();finishLanding();paint()}
window.advance=dt=>{
 placeCamera(balcony.advance(dt))
 paint()
 return cameraView()
}
window.markers=()=>relicViews.map(o=>o.parent.visible)
window.fixture=()=>{
 relicViews=[true,false].map(visible=>{
  const parent=new T.Group(),item=new T.Object3D()
  parent.add(item);parent.visible=visible
  return item
 })
}
window.testState=()=>[balcony.active,photoStill,window.markers()]
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')
 p.evaluate("window.takeShot=true")

 p.set_viewport_size(dict(width=320,height=568))
 p.evaluate('fixture()')
 p.tap('#grid')
 p.select_option('#walkRoute','land')
 p.evaluate('advance(4)')
 p.get_by_role('button',name='Horizon',exact=True).tap()
 p.evaluate('advance(2)')
 p.tap('#photo')
 assert p.is_visible('#photoBar')
 assert p.locator('#photoBar').bounding_box()['x']>=0
 p.select_option('#photoBar select','square')
 p.tap('#photoBar button:nth-of-type(1)')
 p.tap('#photoBar button:nth-of-type(2)')
 assert p.evaluate("testState()")==[True,True,[False,False]]
 assert p.evaluate("photoFrame.classList.contains('thirds')")
 p.tap('#photoBar button:nth-of-type(4)')
 assert p.evaluate('photoBar.scrollWidth<=photoBar.clientWidth+1')
 p.evaluate('advance(0)')
 assert p.evaluate('testState()')[:2]==[True,True]
 for fmt in ['square','card']:
  p.select_option('#photoBar select',fmt)
  with p.expect_download() as save:
   p.tap('#photo')
  data=save.value.path().read_bytes()
  if fmt=='square':
   w,h=[int.from_bytes(data[i:i+4],'big') for i in [16,20]]
   assert w==h and w>=300
  else:assert data[:2]==bytes((255,216))
 p.tap('#photoBar button:nth-of-type(5)')
 p.tap('#grid')
 assert not p.is_visible('#photoBar')
 p.evaluate('advance(2)')
 assert p.evaluate('testState()')==[False,False,[True,False]]
 assert not errors,errors[:2]
 print('Cadrage tactile, grille, pause, PNG carré et carte postale JPG OK')
 b.close()
srv.shutdown()
