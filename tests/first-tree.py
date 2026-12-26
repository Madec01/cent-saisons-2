"""Présentation de l’Arbre du Souvenir, première visite et reprise."""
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
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace(call,'void 0')
  if source=='main':body+="\nwindow.testLand=()=>openIsland(1);window.treeTest=()=>[campaign.data.treeMet,campaign.game.placements]"
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.testLand!==undefined')
 p.evaluate('testLand()')
 p.wait_for_selector('#treeNotice.firstTree:not([hidden])')
 assert 'Chaque île a le sien' in p.inner_text('#treeNotice')
 assert 'Arbre du Souvenir' in p.inner_text('#treeNotice')
 assert p.is_hidden('#taleNews') and p.is_visible('#tip')
 assert p.evaluate('treeTest()')==[True,0]
 for w,h in [(360,740),(320,568),(740,360)]:
  p.set_viewport_size({'width':w,'height':h})
  p.wait_for_timeout(200)
  p.screenshot(path='captures/arbre-arrivee-'+str(w)+'.png')
  print(w,p.locator('#treeNotice').bounding_box(),flush=True)
 p.set_viewport_size({'width':360,'height':740})
 p.wait_for_selector('#taleNews:not([hidden])',timeout=12000)
 assert p.is_hidden('#treeNotice')
 p.reload()
 p.wait_for_selector('#prologue',state='detached')
 p.tap('#continueGame')
 p.wait_for_selector('#taleNews:not([hidden])')
 assert p.is_hidden('#treeNotice') and p.evaluate('treeTest()')==[True,0]
 assert not errors,errors[:2]
 b.close()
srv.shutdown()
print('Rencontre, guide, annonce différée et reprise sans répétition OK')
