"""Vérification des refuges dans le moteur WebGL."""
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
 p=b.new_page(viewport={'width':395,'height':690},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(145000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare,sandbox,moves} from './campaign/scenarios.js'
window.birth=()=>{
 const trial=sandbox(null,true)
 trial.open(1);trial.skip()
 for(const m of moves.slice(0,15))trial.place(...m)
 Object.assign(campaign,trial);openIsland(1);chapterUI.clearNews()
 autoSun=false;solar=11;paused=false;light()
 const [q,r]=moves[15]
 ghost=cell(q,r,0);refreshPreview();submitCampaign()
 const before=campaign.export(),at=drop.start
 clock=at+2.35;tickPose();tick33();paint()
 const groups=drop.closed.map(e=>e.family),count=drop.growing.filter(b=>b.unfold).length
 const live=()=>cliffVisitors.filter(a=>a.body.visible).map(a=>a.s)
 const day=live()
 solar=0;light();tick33()
 return [groups,day,count,live(),before===campaign.export()]
}
window.visit=(id)=>{
 const trial=prepare({id,scene:'result'})
 Object.assign(campaign,trial)
 openIsland(id,{memory:true})
 chapterUI.clearNews()
 shown=grid.visible=false;autoSun=false;solar=11;paused=false;light()
 document.body.classList.add('quiet')
 return tileList.filter(t=>t.refuge).map(t=>[t.f,t.q,t.r,Object.keys(t.refuge).join(' '),t.refuge.trees])
}
window.peek=([q,r,s,time])=>{
 if(season!==s){$('season').selectedIndex=s;draw()}
 const t=tileList.find(t=>t.q===q&&t.r===r)
 cx=t.x;cz=t.z;cy=1.13;span=4.42;angle=.72;yaw=.35
 clock=time;light();tick33();moveLife(0);window.takeShot=true;paint();window.takeShot=false
 return [t.refuge?.trees,!!t.refuge?.nest,!!t.refuge?.lookout]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.visit!==undefined')
 birth=p.evaluate('birth()')
 print('Brindelune',birth,flush=True)
 assert 'rock' in birth[0] and birth[1] and birth[2] and not birth[3] and birth[4],birth
 for id in (1,3,7,9,17):
  groups=p.evaluate('visit',id)
  print(id,[v for v in groups if v[0]==0],len(groups),flush=True)
  assert len(groups)>0
  if os.getenv('RENDER') and id in (1,3):
   for args in ([(0,-1,0,9),(-2,1,1,19)] if id==1 else [(-2,0,2,33),(0,1,3,1.8)]):
    print(p.evaluate('peek',args))
    p.screenshot(path='captures/refuge'+str(args[2])+'.png')
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
