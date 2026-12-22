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
url="http://127.0.0.1:%s/"%server.server_port
args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']
failed=[]
with sync_playwright() as a:
 b=a.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=args)
 for f in sorted(Path('tests').glob('check-*.js')):
  name=f.stem[6:]
  if len(sys.argv)>1 and name not in sys.argv[1:]: continue
  p=b.new_page(viewport={'width':640,'height':732},reduced_motion='reduce')
  errors=[]
  p.on('pageerror',lambda e: (errors.append(str(e)[:175]),print(str(e)[:175],flush=True)))
  p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
  p.add_init_script('window.requestAnimationFrame=fn=>{window.frame=fn;return 1}')
  script=Path('src/main.js').read_text()
  if name!='rendu':script=script.replace('ren.render(scene,camera)','void 0')
  p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script+'\n'+f.read_text()))
  try:
   if name!='campaign':p.route(url,lambda r:r.fulfill(content_type='text/html',body=Path('tests/lab.fixture').read_text()))
   p.goto(url,timeout=140000)
   p.wait_for_function('window.check!==undefined',polling=80,timeout=120000)
   result=p.evaluate('check()')
   if name=='eau':print('Eau',result,flush=True)
   assert not errors,errors[:3]
   print(name,'OK',flush=True)
  except Exception as e:
   failed.append(name);print(name,'ERREUR',str(e)[:350],errors[:2],flush=True)
  finally:p.close()
 b.close()
server.shutdown()
if failed:sys.exit('Échecs : '+', '.join(failed))
