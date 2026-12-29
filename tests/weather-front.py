"""Passage météo à Miralys, photo rapprochée et vue d’ensemble."""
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
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 p.set_default_timeout(180000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare as weatherTrial} from './campaign/scenarios.js'
window.weatherInit=()=>{
 Object.assign(campaign,weatherTrial({id:10,scene:'turn',turn:22}))
 openIsland(10);finishPose();hideTreeNotice()
 shown=grid.visible=false;autoSun=false
 ren.setPixelRatio(1);ren.setSize(360,530,false)
}
window.weatherThaw=()=>{
 takeSeasonSnapshot()
 $('weather').value='clear'
 $('season').selectedIndex=0
 updateWeather(0,6,true)
 draw(false,true)
 const result=[]
 for(const t of [0,1.25,2.5]){
  clock=seasonFade.start+t
  moveSeason()
  grainTime.value=clock
  window.takeShot=true;paint();window.takeShot=false
  result.push([thaw.value,deposits.value.y,ren.getContext().getError(),cv.toDataURL('image/jpeg',.963)])
 }
 return result
}
window.weatherShot=([kind,s,h,t,width])=>{
 $('weather').value=kind
 $('season').selectedIndex=s
 solar=h
 clock=t
 draw(false,true)
 paused=false;autoFrame=false
 updateWeather(0,6,true)
 deposits.value.set(0,0,0,0)
 climate(7)
 light();moveBanks36(true)
 const aim=tileList.find(t=>t.f===2)||tileList[0]
 cx=aim.x;cz=aim.z;cy=.31;span=width;angle=.66;yaw=.42
 grainTime.value=clock
 tick33();moveLife(0)
 window.takeShot=true;paint();window.takeShot=false
 const exposure=tileList.map(t=>localRain(t.x,t.z))
 return [ren.info.render.triangles,ren.getContext().getError(),Math.min(...exposure),Math.max(...exposure),rainGeo.drawRange.count,snowGeo.drawRange.count,cv.toDataURL('image/jpeg',.963)]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')

 import base64
 p.wait_for_function('window.weatherInit!==undefined')
 p.evaluate('weatherInit()')
 melting=os.getenv('WEATHER_THAW')
 scenes=[['snow',3,10,19,10]] if melting else [['rain',1,14,9,20],['snow',3,10,19,10],['clouds',0,8,7,10],['storm',2,18,18,15]]
 for args in scenes:
  info=p.evaluate('weatherShot',args)
  print(args,info[:-1],flush=True)
  assert info[0] and not info[1] and not errors,errors[:2]
  if args[0]=='rain':assert info[3]-info[2]>.5 and info[4]>0
  if args[0]=='snow':assert info[5]>0
  name=os.getenv('WEATHER_TAG','meteo')
  Path('captures/'+name+'-'+args[0]+'.jpg').write_bytes(base64.b64decode(info[-1].split(',')[1]))
 if melting:
  thaw=p.evaluate('weatherThaw()')
  for ice,snow,code,photo in thaw:
   print('dégel',ice,snow,code,flush=True)
   assert not code and not errors and snow<=1-ice,errors[:2]
   Path('captures/'+name+'-thaw'+str(ice)+'.jpg').write_bytes(base64.b64decode(photo.split(',')[1]))
  assert [i[0] for i in thaw]==[0,.5,1]
 b.close()
srv.shutdown()
