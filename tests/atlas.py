from pathlib import Path
import os,threading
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
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'), args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 t=b.new_page(viewport={'width':360,'height':740},has_touch=True,is_mobile=True,reduced_motion='no-preference')
 errors=[]
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.set_default_timeout(90000)
 t.add_init_script('''window.crossings=0
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...args){
  if(Math.abs(this.buffer?.duration-12)<.02)crossings++
  return start.apply(this,args)
 }''')
 def boot():
  t.goto(url)
  t.evaluate("document.getElementById('skipLogo')?.click()")
  t.wait_for_selector('#prologue',state='detached')
  t.wait_for_selector('#campaignStart')
  assert t.is_hidden('#chart') and t.is_hidden('#archipelago')
  t.tap('#campaignStart')
  t.wait_for_selector('#north')
  t.wait_for_timeout(1100)
 boot()
 t.wait_for_function("document.getElementById('offlineStatus').textContent.startsWith('Prêt')")
 t.wait_for_function('!!navigator.serviceWorker.controller')
 t.context.set_offline(True)
 boot()
 cdp=t.context.new_cdp_session(t)
 def gesture(kind,xs):
  cdp.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[{'x':x,'y':245,'id':i} for i,x in enumerate(xs)]))
 gesture('Start',[148,212])
 gesture('Move',[115,245])
 gesture('Move',[94,266])
 gesture('End',[])
 scale='new DOMMatrix(getComputedStyle(document.getElementById("chartPaper")).transform).a'
 t.wait_for_function(scale+'>2')
 assert t.is_visible('#chart')
 t.tap('#zoomOutMap')
 t.wait_for_timeout(570)
 assert 1<t.evaluate(scale)<2
 t.tap('#north')
 t.wait_for_selector('#chart',state='hidden')
 assert t.is_disabled('.locked .island') and t.is_disabled('.unknown .island')
 assert 'Île inconnue' in t.inner_text('.unknown')
 t.tap('#mapScale')
 t.wait_for_selector('#north')
 t.tap('#north')
 t.wait_for_selector('#chart',state='hidden')
 print('Atlas hors connexion, monde, région et îles verrouillées OK')
 t.tap('[data-island="1"]')
 t.tap('#begin')
 t.wait_for_selector('#sailing')
 assert t.inner_text('#courseName')=='Brindelune'
 t.wait_for_selector('#voyage',state='hidden')
 t.wait_for_selector('#seaMist',state='hidden')
 t.tap('#home')
 assert t.evaluate("JSON.parse(localStorage.getItem('cent-saisons-2.campaign.v1')).port") == 1
 assert t.evaluate('crossings===1')
 t.wait_for_function("JSON.parse(localStorage.getItem('cent-saisons-2.campaign.v1')).ink?.[1]===0")
 t.wait_for_selector("#fragments")
 assert t.get_attribute("#survey","aria-label") == "Brindelune"
 t.tap("#fragments")
 assert t.locator("#leaves h3").count()==1
 t.tap("#redrawMap")
 t.wait_for_selector("#logbook",state="hidden")
 t.tap("#north")
 t.wait_for_selector("#chart",state="hidden")
 t.tap('#mapMenu')
 t.wait_for_selector('#atlasMenu')
 assert not errors,errors
 print('Traversée automatique hors connexion et retour au menu OK')
 b.close()
server.shutdown()
