from pathlib import Path
import os,threading,sys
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
folder=Path('captures/chapter')
folder.mkdir(exist_ok=True,parents=True)
with sync_playwright() as a:
 b=a.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':1024,'height':736},reduced_motion="reduce")
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)[:175]))
 p.add_init_script('window.requestAnimationFrame=fn=>{window.frame=fn;return 1}')
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=Path('src/main.js').read_text()+'\n'+Path('tools/campaign-scenes.js').read_text()))
 p.goto("http://127.0.0.1:%s/"%server.server_port,timeout=120000)
 p.wait_for_function('window.direct!==undefined',polling=80,timeout=120000)
 count=0
 for i,length in enumerate([20,22,17,28,16,36,23,21,24,30]):
  if '--islands' in sys.argv and i<6:
   p.evaluate('i=>direct(i,0)',i)
   count+=length
   continue
  print(i,count,flush=True)
  for n in range(length):
   if (i in (0,1,2,4,7) or i==9 and n!=9) and n>0:
    (folder/('%03d.jpg'%(count+n))).write_bytes(img)
    continue
   p.evaluate('([i,n])=>direct(i,n)',[i,n])
   assert not errors,errors[:2]
   img=p.screenshot(type='jpeg',quality=95,timeout=120000)
   (folder/('%03d.jpg'%(count+n))).write_bytes(img)
  count+=length
 b.close()
server.shutdown()
