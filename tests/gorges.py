"""Terres des Gorges sur petit écran tactile simulé, sans mesure de performances graphiques."""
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
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True,reduced_motion='reduce',permissions=['clipboard-write','clipboard-read'])
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(150000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')


  if source=='main':body+='''
window.go=(id,scene,n=0)=>{
 $('devMap').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'));if(el.value!=v)throw Error(k+' '+el.value)}
 choose('devRegion','gorges');choose('devIsland',id);choose('devScene',scene)
 if(scene==='tutorial')choose('devTurn',n)
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game?.placements]
}
window.mapTrial=()=>showMap(false)
window.proof=()=>campaign.book.lock.open
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_function('window.go!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 def save(name):
  p.screenshot(path='captures/gorges-'+name+'.png')
  print(name,p.evaluate('[...document.querySelectorAll("dialog[open]")].map(x=>x.id)'),flush=True)
 for id,n,target in [(13,2,'storyButton'),(14,0,'pocket'),(14,13,'branch')]:
  assert p.evaluate(f"go({id},'tutorial',{n})")==[id,n]
  save(f'{id}-{n}')
  print(p.inner_text('#tip'),flush=True)
  assert p.is_visible('#tip')
  assert p.is_visible(('.seasonLine' if target=='branch' else '#'+target)+'.lessonFocus')
  if target=='branch':
   p.tap('.seasonLine')
   assert p.is_visible('[data-guide=ripe].lessonChoice')
   p.evaluate('cyclePanel.close()')
 for id,keys in [(13,'123'),(18,'132123')]:
  print(p.evaluate(f"go({id},'casket')"),flush=True)
  p.wait_for_selector('#lockKeys button')
  save(f'echo-{id}')
  p.tap('#lockHint')
  for key in keys:
   p.tap(f'#lockKeys button:nth-child({key})')
  assert p.evaluate('proof()')
  save(f'gagne-{id}')
  p.tap('#lockClose')
 p.evaluate("go(18,'ports');mapTrial()")
 p.wait_for_selector('#gorges')
 save('carte')
 p.tap('#greatTreeEntry')
 assert p.is_visible('#greatTree')
 assert '6 / 6' in p.inner_text('#treeTally')
 save('arbre')
 p.tap('#greatTree button')
 p.tap('#gorges')
 p.wait_for_selector('#voyage[data-view=region]')
 assert not errors,errors
 b.close()
 print('Tutoriel, pierres, arbre et atlas OK')
