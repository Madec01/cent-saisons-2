"""Accueil, raccourcis et suite de la campagne en tactile."""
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
 p.set_default_timeout(100000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>skipLogo.click())""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.snap)'+call)
  if source=='main':body+="""
window.titleTest=()=>[foyer?.demo?.id,foyer?.demo?.game?.board?.tiles.size,!!campaign.blocked]
window.viewTest=()=>{window.snap=true;foyer.size=null;drawTitle();window.snap=false}
window.testStay=n=>{campaign.data.ink=n?{1:1}:{};campaign.save();showMap(true)}
"""
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 def home():
  print('Démarrage',flush=True)
  p.goto(url)
  p.wait_for_selector('#prologue',state='detached')
  p.wait_for_function('window.titleTest!==undefined&&titleTest()[0]===1')
  print(p.evaluate('titleTest()'),flush=True)
  assert not errors,errors
 home()
 assert p.evaluate('titleTest()')==[1,20,False],p.evaluate('titleTest()')
 assert p.is_hidden('#continueGame') and p.is_visible('#collectionHint')
 for w,h in [(320,568),(740,360)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_timeout(200)
  if os.getenv('RENDER'):p.evaluate('viewTest()')
  p.screenshot(path='captures/accueil-'+str(w)+'.png')
  assert p.locator('#titleOptions').bounding_box()['y']<h-36
 p.tap('#titleFull')
 p.wait_for_function('!!document.fullscreenElement')
 p.evaluate('document.exitFullscreen()')
 p.tap('#titleOptions')
 p.tap('#replayStudio')
 p.wait_for_function('dawn.currentTime>0')
 p.tap('#skipLogo')
 p.wait_for_selector('#prologue',state='detached')
 assert p.is_hidden('#continueGame') and not p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")
 p.tap('#collections')
 assert p.is_hidden('#collectionHint')
 p.evaluate("""async()=>{
  const {prepare}=await import('./src/campaign/scenarios.js')
  const c=prepare({id:1,scene:'result'})
  c.data.ink={1:1}
  localStorage.setItem('cent-saisons-2.campaign.v1',c.export())
 }""")
 home()
 assert p.is_hidden('#collectionHint')
 assert p.evaluate('titleTest()[1]>20&&!titleTest()[2]')
 p.tap('#continueGame')
 assert p.is_visible('#archipelago [data-island="2"]') and p.is_hidden('#chart')
 p.evaluate('testStay(false)')
 p.tap('#continueGame')
 assert p.is_visible('#chart')
 p.wait_for_selector('#escale[open]')
 assert p.inner_text('#escaleTitle')=='Les chemins du souvenir'
 p.tap('#escaleNext')
 p.wait_for_selector('#chronicle[open]')
 p.keyboard.press('Escape')
 p.wait_for_selector('#chronicle',state='hidden')
 p.tap('#mapMenu')
 assert p.is_hidden('#replayStudio')
 print('Accueil, plein écran, sommaire, prochaine escale et relevé en attente OK')
 assert not errors,errors
 b.close()
