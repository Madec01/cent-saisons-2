"""Contrôle du retour à la copie locale dans un profil de test."""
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
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(160000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{document.getElementById('skipLogo')?.click();document.getElementById('skipLogo')?.click()})""")
 body=Path('src/main.js').read_text().replace('ren.render(scene,camera)','void 0').replace('requestAnimationFrame(animate)','void 0')
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=body))

 p.goto(url+'manifest.webmanifest')
 p.evaluate('''async()=>{
  const {Campaign}=await import('./src/campaign/chapter.js')
  const a=new Campaign()
  a.open(1);a.place(1,0)
  const b=new Campaign()
  b.open(1);b.place(2,0)
 }''')
 def turns():
  return p.evaluate("JSON.parse(localStorage.getItem('cent-saisons-2.campaign.v1')).runs[1].moves.length")
 assert turns()==2
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.tap('#titleOptions')
 p.tap('#backup')
 assert p.is_visible('#recoverLocal')
 assert p.evaluate('saves.scrollWidth<=saves.clientWidth')
 p.once('dialog',lambda msg:msg.dismiss())
 p.tap('#recoverLocal')
 assert turns()==2
 p.once('dialog',lambda msg:msg.accept())
 p.tap('#recoverLocal')
 assert turns()==1
 assert 'restaurée' in p.inner_text('#saveResult')
 assert not errors,errors
 print('Copie locale · refus, confirmation et restauration sur 320 × 568 OK')
 b.close()
srv.shutdown()
