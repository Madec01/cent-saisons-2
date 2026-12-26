"""Orage sur une île, éclair et tonnerre décalé dans le vrai moteur."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path("captures").mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def copyfile(self,src,dst):
  try:super().copyfile(src,dst)
  except (BrokenPipeError,ConnectionResetError):pass
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='no-preference',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.weatherFrame=step=>{
  for(let i=0;i<step;i++){clock+=.04;climate(.04)}
  light();paint()
  return {network:!!islandTree.roots.mesh.children[0]?.visible,type:weatherType,storm:weatherNow.storm,range:lightning433.event?.kind,level:lightning433.field.value.z,bolt:lightning433.bolt.visible,sounds:thunderNotes.size,age:lightning433.age}
 }
 window.snap=()=>{window.takeShot=true;paint();window.takeShot=false}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{for(let i=0;i<2;i++)document.getElementById('skipLogo')?.click()})")
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.tap('#titleOptions');p.tap('#devMap')
 def trial(value):
  p.select_option('#devScene',value)
  p.locator('#devHour').evaluate('(e)=>e.value=23')
  p.tap('#devRun')
  p.wait_for_selector('#devPanel',state='hidden')
 def frame(n):return p.evaluate('weatherFrame('+str(n)+')')
 def shot(name):
  p.evaluate('snap()')
  p.screenshot(path='captures/'+name+'.png')
 trial('tide')
 print(frame(2),flush=True)
 a=frame(23)
 print(a,flush=True)
 assert a['range']=='near' and a['bolt'] and a['level']>.5
 shot('eclair')
 assert frame(5)['network']
 shot('racines-du-large')
 calm=frame(37)
 print(calm,flush=True)
 assert not calm['bolt'] and not calm['network']
 p.wait_for_function('weatherFrame(0).sounds>0',timeout=9000)
 shot('accalmie')
 p.evaluate("document.getElementById('weather').value='clear';document.getElementById('weather').onchange()")
 assert frame(1)['sounds']==0
 assert not errors,errors[:2]
 b.close()
server.shutdown()
