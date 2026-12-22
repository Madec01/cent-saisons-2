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
folder=Path('captures')/sys.argv[1]
folder.mkdir(exist_ok=True,parents=True)
base=Path(sys.argv[2]) if len(sys.argv)>2 else root
script=Path('tools/water-scenes.js').read_text()
os.chdir(base)
with sync_playwright() as a:
 b=a.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 bench=os.getenv('BENCH')
 size={'width':393,'height':852} if bench else {'width':736,'height':660}
 p=b.new_page(viewport=size,reduced_motion='reduce',service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: print(e.stack,flush=True))
 p.on('pageerror',lambda e: errors.append(str(e)[:175]))
 p.on('console',lambda m:errors.append(m.text[:330]) if m.type=='error' else None)
 p.add_init_script('window.requestAnimationFrame=fn=>{window.frame=fn;return 1}')
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=Path('src/main.js').read_text()+'\n'+script))
 p.goto("http://127.0.0.1:%s/"%server.server_port,timeout=120000)
 p.wait_for_function('window.capture415!==undefined',polling=80,timeout=120000)
 if bench:
  print(p.evaluate('benchmark415()'),flush=True)
  assert not errors,errors[:2]
 for i,count in enumerate([] if bench else [24,24,24,24,100]):
  if i==4 and len(sys.argv)>2:break
  if os.getenv('TAKES') and str(i) not in os.environ['TAKES']:continue
  for n in range(1 if os.getenv('STILL') else count):
   img=p.evaluate('([i,n,m])=>capture415(i,n,m)',[i,n,count])
   assert not errors,errors[:2]
   (root/folder/f'{i}-{n:02}.jpg').write_bytes(base64.b64decode(img.split(',')[1]))
   if n%10==0:print(i,n,flush=True)
 b.close()
server.shutdown()
