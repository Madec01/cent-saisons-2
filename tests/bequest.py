"""Transmission des cinq capacités au réveil des arbres, survol et rejeu."""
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
 p.set_default_timeout(180000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''
window.land=()=>openIsland(1)
window.present=id=>{
 if(!$('devPanel').open)$('devMenu').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'))}
 choose('devRegion',id<=3?'north':id<=7?'opal':'wind');choose('devIsland',id);choose('devScene','bequest')
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
}
window.step=t=>{
 const dt=t-(tour44.ritual?.age||0)-tour44.elapsed
 clock+=dt;moveTour(dt);moveLife(0);light()
 window.takeShot=window.renderIt&&t===3.55&&[2,4,10].includes(campaign.id);paint();window.takeShot=false
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')
 p.evaluate('window.renderIt='+('true' if os.getenv('RENDER') else 'false'))
 for id,title in [(2,'La réserve'),(4,'Éclosion'),(8,'Marée basse'),(9,'Abondance'),(10,'Grand gel')]:
  if id==10:p.set_viewport_size(dict(width=740,height=360))
  p.evaluate('id=>present(id)',id)
  assert p.is_hidden('#final')
  p.evaluate('step(3.55)')
  assert p.is_visible('#bequest') and p.inner_text('#bequest b')==title
  assert p.evaluate('bequest.getBoundingClientRect().bottom<=innerHeight+1')
  if id in (2,4,10):p.screenshot(path='captures/arbre-'+str(id)+'.png')
  p.evaluate('step(7.5)')
  assert p.is_hidden('#bequest')
  p.tap('#leaveFlight')
  assert p.is_visible('#final') and p.is_hidden('#bequest')
  assert title in p.locator('#memory').text_content()
  print(title,'OK')
  if id==2:
   p.tap('#replayFlight')
   p.evaluate('step(3)')
   assert p.is_visible('#bequest')
   p.tap('#leaveFlight')
   assert p.is_hidden('#bequest')
  if id==9:p.emulate_media(reduced_motion='reduce')
 assert not errors,errors[:2]
 b.close()
srv.shutdown()
