"""WebGL réel, suivi en vue mobile et reprise de la caméra après un glissement."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':390,'height':740},service_workers='block',reduced_motion='reduce')
 p.set_default_timeout(180000)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 # Réserver les passes WebGL aux trois gros plans. Le reste de la scène,
 # sa caméra et les clics suivent le même chemin que dans la campagne.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+"""
 window.watch=(sec,hour,shot=false)=>{
  window.takeShot=shot
  clock=sec; solar=hour; light(); paint()
  window.takeShot=false
  for(const v of visitors45)for(const {position:p} of v.members){
   if(tileList.some(g=>Math.hypot(p.x-g.x,p.z-g.z)<2.78)||
     reefs37.some(g=>Math.hypot(p.x-g.x,p.z-g.z)<g.r+.78))throw Error('Collision')
  }
  return follow&&[follow.title,cx,cz]
 }
 window.reshape=()=>{ghost=targets[0].userData;submitCampaign()}
 """
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto('http://127.0.0.1:%s/'%server.server_port,timeout=240000,wait_until="domcontentloaded")
 p.click('#campaignStart');p.click('#north')
 p.wait_for_function('window.watch!==undefined',timeout=180000,polling=100)
 print('Scène prête',flush=True)
 p.click('[data-island="1"]')
 p.click('#begin')
 for i,title in enumerate(['Baleine','Dauphins','Voilier']):
  p.click('#animals')
  p.click('[aria-label="Suivre · '+title+'"]')
  first=p.evaluate('watch('+('0' if i==1 else '1.05')+',11,true)')
  assert first[0]==title
  if os.environ.get('MARINE_CAPTURE'):
   p.screenshot(path=os.environ['MARINE_CAPTURE']+'/'+title+'.png')
  after=p.evaluate('watch(5.2,23)')
  assert first!=after and after[0]==title
  p.mouse.move(160,338);p.mouse.down();p.mouse.move(215,355);p.mouse.up()
  assert not p.evaluate('watch(7,12)')
  if i==0:
   p.click('#grid')
   p.evaluate('reshape()')
   p.evaluate('watch(2,9)')
  print(title,'OK',flush=True)
 assert not errors,errors[:3]
 b.close()
server.shutdown()
