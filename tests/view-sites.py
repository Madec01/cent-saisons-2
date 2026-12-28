"""Cinq paysages dans les souvenirs de Brindelune, Portécume et Hautvent."""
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
 p=b.new_page(viewport={'width':360,'height':530},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''


import {prepare} from './campaign/scenarios.js'
import {landscapes} from './campaign/landscapes.js'
window.readyPlot=id=>{
 let trial=prepare({id,scene:'result'})
 Object.assign(campaign,trial)
 openIsland(id,{memory:true})
 autoSun=false;solar=11;season=$('season').selectedIndex=0;light();draw();light()
 return [landscapes(campaign.game).map(v=>v.title),views.map(v=>v.title)]
}
window.takeSite=title=>{
 let v=views.find(v=>v.title===title)
 if(!v)return false
 const p=v.target.position
 grid.visible=false;shown=false
 cx=p.x;cy=p.y;cz=p.z;span=v.size;angle=.72;yaw=v.yaw;clock+=2;moveLife(.05)
 window.takeShot=true;paint();window.takeShot=false
 return cv.toDataURL()
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.readyPlot!==undefined')
 import base64
 expected={1:{"Terre des abeilles","Terres prospères"},4:{"Escale maritime","Sanctuaire naturel"},6:{"Vallée sauvage"}}
 if os.getenv('LOCAL'):
  expected={4:{"Écho de Portécume","Du sommet à l’océan"},5:{"Salines de Selbrune"},8:{"Courrier des cerisiers"},13:{"Écho des falaises"}}
 for id in expected:
  titles,views=p.evaluate('readyPlot',id)
  print(id,titles,[v for v in views if v in titles],flush=True)
  assert expected[id].issubset(titles) and expected[id].issubset(views)
  for title in expected[id]:
   data=p.evaluate('takeSite',title)
   assert data
   Path('captures/site-'+str(id)+'-'+title+'.png').write_bytes(base64.b64decode(data.split(',')[1]))
  assert not errors,errors[:1]
 b.close()
srv.shutdown()
