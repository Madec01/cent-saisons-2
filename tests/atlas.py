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
  if t.is_visible('#skipFilm'):t.tap('#skipFilm')
  t.wait_for_selector('#north')
  t.wait_for_timeout(1100)
 boot()
 t.wait_for_function("document.getElementById('offlineStatus').textContent.startsWith('Prêt')")
 t.wait_for_function('!!navigator.serviceWorker.controller')
 t.context.set_offline(True)
 boot()
 assert t.locator('#chartPaper #portolan').count()==1
 assert t.evaluate("getComputedStyle(document.getElementById('portolan')).pointerEvents==='none'")
 assert t.locator('.gilding').count()==0 and t.is_visible('#north.newRoute')
 assert '0/3 découvertes' in t.text_content('#regionCounts')
 assert 'Nouvelle escale' in t.get_attribute('#north','aria-label')
 # L’endroit touché reste sous le doigt, y compris loin du centre.
 def point():
  return t.evaluate('''()=>{const r=document.getElementById("chartPaper").getBoundingClientRect()
   return [(61-r.left)/r.width,(481-r.top)/r.height]}''')
 scale='new DOMMatrix(getComputedStyle(document.getElementById("chartPaper")).transform).a'
 t.wait_for_function("document.elementFromPoint(61,481)?.id==='survey'")
 initial=point()
 t.touchscreen.tap(61,481)
 t.wait_for_function(scale+'>1.64')
 assert max(abs(a-b) for a,b in zip(initial,point()))<.005
 t.tap('#zoomOutMap')
 t.wait_for_function(scale+'<1.002')
 cdp=t.context.new_cdp_session(t)
 def gesture(kind,xs):
  cdp.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[{'x':x,'y':245,'id':i} for i,x in enumerate(xs)]))
 gesture('Start',[148,212])
 gesture('Move',[115,245])
 gesture('Move',[94,266])
 gesture('End',[])
 t.wait_for_function(scale+'>2')
 assert t.is_visible('#chart')
 t.tap('#zoomOutMap')
 t.wait_for_function(scale+'<1.7')
 assert 1<t.evaluate(scale)<2
 t.tap('#north')
 t.wait_for_selector('#chart',state='hidden')
 assert t.locator('.island:visible').count()==1
 assert t.locator('.portRing').count()==1 and t.is_visible('.uncharted .portRing')
 assert t.is_hidden('[data-island="2"]') and t.is_hidden('[data-island="3"]')
 assert 'Terres inconnues' in t.inner_text('#archipelago')
 assert 'Brindelune' not in t.inner_text('#voyage')
 t.tap('#mapScale')
 t.wait_for_selector('#north')
 t.wait_for_function("document.getElementById('chart').getAnimations().length===0")
 t.evaluate('''()=>{
 const el=document.getElementById('chart'),animate=el.animate.bind(el)
 el.animate=(frames,opts)=>{window.zoomOrigin=frames[0].transformOrigin;return animate(frames,opts)}
 }''')
 t.touchscreen.tap(109,186)
 t.wait_for_function('!!window.zoomOrigin')
 assert all(abs(n-ref)<2 for n,ref in zip(map(float,t.evaluate('zoomOrigin').replace('px','').split()),[109,186]))
 t.wait_for_selector('#chart',state='hidden')
 assert t.locator('.coastTransfer').count()==0
 print('Atlas hors connexion, monde, région et îles verrouillées OK')
 t.tap('[data-island="1"]')
 assert t.inner_text('#startName')=='Terres inconnues'
 t.tap('#departureInfo summary')
 assert 'Brindelune' not in t.inner_text('#opening') and t.is_hidden('#intro')
 t.tap('#begin')
 t.wait_for_selector('#sailing')
 assert t.locator('.departureView').count()==0
 assert t.text_content('#courseName')==''
 t.wait_for_function("document.getElementById('courseName').textContent==='Brindelune'")
 assert t.is_visible('#sailing')
 t.wait_for_selector('#voyage',state='hidden')
 t.wait_for_selector('#seaMist',state='hidden')
 t.tap('#home')
 assert t.evaluate("JSON.parse(localStorage.getItem('cent-saisons-2.campaign.v1')).port") == 1
 assert t.evaluate('crossings===1')
 assert t.evaluate("!JSON.parse(localStorage.getItem('cent-saisons-2.campaign.v1')).ink")
 t.wait_for_selector("#fragments")
 assert t.get_attribute("#survey","aria-label") == "Archipel du Nord"
 assert t.locator('#portolan').count()==1
 assert not t.is_visible('#north.newRoute')
 assert '1/3 découvertes' in t.text_content('#regionCounts')
 assert '0/3 restaurées' in t.text_content('#regionCounts')
 t.tap("#fragments")
 assert t.locator("#leaves h3").count()==1 and t.is_hidden('#redrawMap')
 t.tap('#logbook form button:last-child')
 t.tap("#north",position={"x":96,"y":108})
 t.wait_for_selector("#chart",state="hidden")
 assert 'Brindelune' in t.inner_text('.underway')
 t.tap('#mapMenu')
 t.wait_for_selector('#atlasMenu')
 assert not errors,errors
 print('Traversée automatique hors connexion et retour au menu OK')
 b.close()
server.shutdown()
