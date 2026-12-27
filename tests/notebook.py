"""Trois fusions dans le carnet tactile, reprise et souvenir, avec WebGL."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
Path('captures').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 # Préparer une partie au dernier choix, sans devoir rejouer toutes les animations.
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {moves}=await import('./tests/route.mjs')
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1)
  for(const [q,r] of moves)c.place(q,r)
  if(!c.pending)throw Error('Dernier choix absent')
 }""")
 def tap(selector):
  p.tap(selector)
 def check(name):
  assert not errors,errors[:2]
  assert p.evaluate('''() => [document.documentElement,document.querySelector('#notebook')].every(e=>e.scrollWidth<=e.clientWidth)''')
  p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'.png')
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 tap('[data-island="1"]')
 assert not p.is_visible("#notebook")
 tap("#place")
 check('carnet')
 tap('#closeBook')
 tap('#discover')
 for id in ['observatory','castle','cider']:
  tap('[data-recipe="'+id+'"]')
  assert 'Fusionner' in p.inner_text('#confirmSite')
  tap('#confirmSite')
  check(id)
  tap('#backBook')
  print(id,'OK',flush=True)
 assert '3 / 3' in p.inner_text('#collection')
 p.reload()
 p.tap('#campaignStart');p.tap('#north')
 tap('[data-island="1"]')
 assert not p.is_visible("#notebook")
 tap("#place")
 tap('#settle')
 assert '122 pts' in p.inner_text('#summary')
 tap('#inspectIsland')
 tap('#home')
 p.tap('#north')
 tap('.memory')
 tap('#visitOriginal')
 tap('#discover')
 assert p.is_hidden('#settle')
 assert p.locator('#recipes button').count()==3
 tap('[data-recipe="castle"]')
 assert 'Retour' in p.inner_text('#confirmSite')
 check('souvenir')
 b.close()
server.shutdown()
