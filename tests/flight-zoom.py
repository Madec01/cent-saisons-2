"""Dernier geste tactile à Hautes-Ronces."""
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

window.endTest=()=>{
 if(!$('devPanel').open)$('devMenu').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'))}
 choose('devRegion','wind');choose('devIsland',9);choose('devScene','result')
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
}

// Reproduire un pincement natif pendant le court intervalle où le canevas
// devient inerte, avant que le survol ne recouvre toute la page.
window.last515=()=>{
 if($('final').open)$('inspectIsland').click()
 span=2.2;autoFrame=false;paint()
 beginDeparture(true)
 return !!departure
}
window.view515=()=>[span,visualViewport.scale,fingers.size]
window.flight515=()=>{launchTour();clock+=7;moveTour(7);paint()}
window.landed515=()=>{clock+=21.2;moveTour(21.2);finishLanding();paint()}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.endTest!==undefined')
 p.evaluate('endTest()')
 p.wait_for_selector('#final[open]')
 assert p.evaluate('last515()')
 session=p.context.new_cdp_session(p)
 def pinch(start,end):
  for i in range(10):
   d=start+(end-start)*i/9
   session.send('Input.dispatchTouchEvent',dict(type='touchMove' if i else 'touchStart',
    touchPoints=[dict(id=k,x=x,y=340) for k,x in enumerate([180-d,180+d])]))
   p.wait_for_timeout(24)
  session.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
  p.wait_for_timeout(160)
  width,scale,fingers=p.evaluate('view515()')
  assert scale==1 and not fingers,(width,scale,fingers)
  return width
 assert pinch(31,157)==2.2
 p.evaluate('flight515()')
 assert p.is_visible('#flight')
 assert pinch(38,134)>10
 p.evaluate('landed515()')
 p.wait_for_selector('#final[open]')
 width=p.evaluate('view515()[0]')
 assert width>10
 assert pinch(130,56)>width
 p.tap('#inspectIsland')
 near=pinch(60,119)
 assert pinch(119,60)>near*1.7
 session.detach()
 assert not errors,errors[:2]
 print('Zoom de page ×1 pendant la dernière pose, le survol, le bilan et la visite OK')
 b.close()
srv.shutdown()
