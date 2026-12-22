from pathlib import Path
import os,base64,threading,sys
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
os.chdir(root)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def copyfile(self,source,outputfile):
  # Les navigateurs annulent les transferts audio en fermant une scène.
  try:super().copyfile(source,outputfile)
  except (BrokenPipeError,ConnectionResetError):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
still='--still' in sys.argv
folder=Path('captures/frames' if not still else 'captures/photos')
folder.mkdir(exist_ok=True,parents=True)
with sync_playwright() as a:
 b=a.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':896,'height':752},reduced_motion="reduce")
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)[:175]))
 p.on('console',lambda m:errors.append(m.text[:330]) if m.type=='error' else None)
 p.add_init_script('window.requestAnimationFrame=fn=>{window.frame=fn;return 1}')
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=Path('src/main.js').read_text()+'\n'+Path('tools/scenes.js').read_text()))
 p.route('http://127.0.0.1:%s/'%server.server_port,lambda r:r.fulfill(content_type='text/html',body=Path('tests/lab.fixture').read_text()))
 p.goto("http://127.0.0.1:%s/"%server.server_port,timeout=120000)
 p.wait_for_function('window.shoot!==undefined',polling=80,timeout=120000)
 plans=p.evaluate("plans")
 print('plans',plans,'errors',errors)
 count=0
 for i,length in enumerate([36,46,32,42,38,48,46,33]):
  if os.getenv('TAKES') and str(i) not in os.environ['TAKES'].split(','):count+=length;continue
  for n in range(1 if still else length):
   img=p.evaluate('([i,n,m])=>shoot(i,n,m)',[i,n,length])
   assert not errors,errors[:2]
   (folder/('%03d.jpg'%(i if still else count+n))).write_bytes(base64.b64decode(img.split(',')[1]))
   if n%10==0:print(i,count+n)
  count+=length
 b.close()
server.shutdown()
