"""Rendu déterministe de la signature dans le jeu, sans modifier l'application."""
from pathlib import Path
import base64,os,sys,threading,time
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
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
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
W=int(sys.argv[2])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-accelerated-2d-canvas','--disable-gpu-rasterization'])
 p=b.new_page(viewport={'width':360,'height':600},service_workers='block',has_touch=True,is_mobile=True)
 p.set_default_timeout(120000)
 p.on('pageerror',lambda e: print(e.stack,flush=True))
 p.on('console',lambda m:print(m.text[:650],flush=True) if m.type=='error' else None)
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>skipLogo.click())")
 js=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','void 0')
 js+='\n'+Path('tools/studio-shot.js').read_text()
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=js))
 p.goto(f'http://127.0.0.1:{srv.server_port}/',wait_until='domcontentloaded')
 p.wait_for_selector('#prologue',state='detached')
 print(p.evaluate('w=>studioSet(w,w*5/3)',W),flush=True)
 start=time.time()
 for n in map(int,sys.argv[3:]):
  frame=p.evaluate('t=>studioFrame(t)',n/60)
  (out/('%03d.jpg'%n)).write_bytes(base64.b64decode(frame))
  print(n,round(time.time()-start,2),flush=True)
 b.close()
srv.shutdown()
