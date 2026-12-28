"""Fermeture de deux régions sur un écran tactile simulé."""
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
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare,moves,sandbox} from './campaign/scenarios.js'

window.doubleClose=(index=14)=>{
 const trial=sandbox(null,true)
 trial.open(1);trial.skip()
 for(const move of moves.slice(0,index))trial.place(...move)
 Object.assign(campaign,trial)
 openIsland(1)
 chapterUI.clearNews()
 solar=11;autoSun=false;light()
 const [q,r]=moves[index]
 ghost=cell(q,r,0)
 const old=campaign.export()
 refreshPreview()
 if(old!==campaign.export())throw Error('Sauvegarde modifiée par aperçu')
 return [campaign.game.preview(q,r).total,$('explainPose').textContent]
}
window.captureClose=t=>{
 window.takeShot=!!window.capture
 if(t===0){
  submitCampaign()
  const cues=drop.sounds.filter(e=>/^(bois|rives|region_|point_)/.test(e.name))
  if(drop.items.some(e=>e.text==="✧ Terre des abeilles"))return "ruches"
  if(cues.map(e=>e.name).join()!=='rives'||drop.items.some(e=>['stars','land','sap'].includes(e.kind)))throw Error('Superposition de cadences')
 }
 if(t!=null){
  clock=drop.start+t;tickPose();moveLife(0)
 }
 paint()
 window.takeShot=false
 return [!lee.active,campaign.game.stats.closed,drop?.display,score]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')


 p.wait_for_function('window.doubleClose!==undefined')
 p.evaluate('window.capture='+('true' if os.getenv('RENDER') else 'false'))
 total,label=p.evaluate('doubleClose()')
 print(total,label)
 assert '2 régions' in label and '+5 pts' in label
 for t in (None,0,1.35,2.1):
  state=p.evaluate('captureClose',t)
  print(t,state)
  assert state[0]==(t==0)
  if t==None:initial=state[-1]
  else:assert state[1]==2 and state[-1]==initial+total
  if os.getenv('RENDER'):p.screenshot(path='captures/close-'+str(t)+'.png')
 total,label=p.evaluate('doubleClose(11)')
 assert 'Terre des abeilles' in label,label
 assert p.evaluate('captureClose',0)=='ruches'
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
