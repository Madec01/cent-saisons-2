"""Le cap et les ports sur écran tactile étroit."""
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
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(120000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>skipLogo.click())""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.snap)'+call)
  if source=='main':body+="""
import {prepare as atlasSetup} from './campaign/scenarios.js'
window.regionTest=(id,scene='region')=>{let trial=atlasSetup({id,scene});Object.assign(campaign,trial); showMap(false,{id,scene});return campaign.limit}
window.paintTest=()=>{window.snap=true;chapterUI.atlas.resize();window.snap=false}
window.resumeTest=id=>{campaign.open(id);chapterUI.cards();chapterUI.atlas.resize()}
"""
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.regionTest!==undefined')
 def shot(name,w=320,h=568):
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_timeout(200)
  if os.getenv('RENDER'):
   if p.is_hidden('#chart'):p.evaluate('paintTest()')
   p.screenshot(path='captures/cap-'+name+'.png')
  print(name,p.inner_text('#nextPort'),flush=True)
  if p.is_hidden('#chart'):
   collisions=p.evaluate("""()=> {
    const boxes=[...document.querySelectorAll('.islandPlate,.islandStars,.mistLock,.atlasTitle,#mapFoot')]
     .map(node=>node.getBoundingClientRect())
    return boxes.flatMap((a,i)=>boxes.slice(i+1).filter(b=>!(
     a.left>=b.right||a.right<=b.left||a.top>=b.bottom||a.bottom<=b.top)).map(b=>[a,b]))
   }""")
   assert not collisions,(name,collisions)
 assert p.evaluate('regionTest(1)')==1
 p.tap('#mapScale')
 shot('debut')
 assert p.locator('[data-seal]').count()==1
 assert p.get_attribute('#north','data-seal')=='Première escale'
 assert 'Explorer l’Archipel du Nord' in p.inner_text('#nextPort')
 p.tap('#nextPort')
 shot('nord')
 assert p.locator('.mistLock').count()==2
 assert p.get_attribute('#portCourse','d').startswith('M')
 assert 'Brindelune' not in p.inner_text('#archipelago')
 p.tap('#nextPort')
 assert p.is_visible('#opening') and p.inner_text('#startName')=='Terres inconnues'
 p.evaluate('opening.close();regionTest(2)')
 shot('suite')
 p.tap('[data-island="1"] .islandPlate b')
 assert p.is_visible('#visitOriginal') and p.is_hidden('#visitGarden')
 p.tap('#visitPlay')
 assert p.is_visible('#opening')
 p.evaluate('opening.close();resumeTest(2)')
 shot('reprise')
 assert 'Reprendre Rocambre' in p.inner_text('#nextPort')
 p.evaluate("regionTest(1,'ports')")
 assert 'Découvrir les Brumes d’Opale' in p.inner_text('#nextPort')
 p.tap('#nextPort')
 assert p.get_attribute('#voyage','data-sea')=='opal'
 shot('opale')
 p.evaluate('regionTest(18)')
 shot('gorges')
 assert p.locator('.memory').count()==5
 p.tap('[data-island="13"]')
 assert p.is_visible('#visitMode') and p.is_visible('#visitGarden')
 assert p.inner_text('#visitName')=='Rochebrune'
 p.tap('#visitMode form button')
 p.tap('#mapBook')
 assert p.is_visible('#mapProgress') and 'récits' in p.inner_text('#mapProgress')
 p.tap('#taleClose')
 shot('large',568,320)
 p.tap('#mapScale')
 shot('monde',390,844)
 assert p.locator('[data-seal]').count()==1 and p.locator('.charted').count()==3
 assert not errors,errors
 b.close()
srv.shutdown()
