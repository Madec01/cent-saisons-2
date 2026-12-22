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
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'), args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 t=b.new_page(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,reduced_motion="reduce")
 errors=[]
 t.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.on('console',lambda m:errors.append(m.text[:550]) if m.type=='error' else None)
 t.set_default_timeout(120000)
 t.add_init_script('''window.els=[];const create=AudioContext.prototype.createMediaElementSource;AudioContext.prototype.createMediaElementSource=function(el){els.push(el);return create.call(this,el)}
 window.requestAnimationFrame=fn=>{window.frame=fn;return 1}
 window.e=id=>document.getElementById(id)''')
 t.goto(url)
 t.wait_for_function("window.frame && document.querySelectorAll('#tray button').length===12",polling=80)
 print('Ouverture',t.title(),t.inner_text('#label'),t.inner_text('#info'))
 dims=t.evaluate('''()=>[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight,innerHeight,document.querySelector("canvas").height,document.querySelectorAll('#tray button').length]''')
 print(dims)
 assert dims[0]==dims[1] and dims[2]==dims[3] and dims[5]==12
 rect=t.locator('#pause').bounding_box()
 t.touchscreen.tap(rect['x']+rect['width']/2,rect['y']+rect['height']/2)
 t.evaluate('window.frame(1000)')
 t.wait_for_timeout(1450)
 print('volume',t.evaluate("""['music','ambience','effectsVolume'].map(id=>+e(id).value)"""))
 print('pistes',t.evaluate('els.map(el=>[el.currentTime,el.duration,el.error?.message])'))
 assert t.evaluate('els.some(el=>el.currentTime>0&&!el.paused)')
 Path('captures').mkdir(exist_ok=True)
 t.screenshot(path='captures/mobile.png')
 t.evaluate('''()=>{e('life33').click();e('activity38').click();[...e('discover33').children].find(b=>b.textContent==='Jeu de ballon').click();window.frame(1075);e('clock').click()}''')
 t.screenshot(path='captures/settings.png')
 for quality in ['rich','lean']:
  t.select_option('#quality34',quality)
  t.evaluate("window.frame(1200)")
  assert t.input_value('#quality34')==quality
 t.evaluate("""()=>{for(const id of ['music','ambience','effectsVolume']){e(id).value=0;e(id).oninput()}e('settings').close()}""")
 t.wait_for_timeout(5700)
 assert t.evaluate('els.every(el=>el.paused)')
 t.reload()
 t.wait_for_function("window.frame && document.querySelectorAll('#tray button').length===12",polling=80)
 assert t.evaluate("""['music','ambience','effectsVolume'].every(id=>+e(id).value===0)""")
 assert t.input_value('#quality34')=='lean'
 t.evaluate('''()=>{let canvas=document.querySelector('canvas');canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:-100}));window.frame(1900)}''')
 print('muted, preferences OK',errors)
 assert not errors
 b.close()

server.shutdown()
