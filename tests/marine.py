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
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':390,'height':740},service_workers='block',reduced_motion='reduce')
 p.set_default_timeout(60000)
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})")
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
 # Réserver les passes WebGL aux trois gros plans. Le reste de la scène,
 # sa caméra et les clics suivent le même chemin que dans la campagne.
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+"""
 window.watch=(sec,hour,shot=false)=>{
  window.takeShot=shot
  clock=sec; solar=hour; light(); paint()
  window.takeShot=false
  for(const v of visitors45)for(const {position:p,visible} of v.members){
   if(!visible)continue
   if(tileList.some(g=>Math.hypot(p.x-g.x,p.z-g.z)<2.78)||
     reefs37.some(g=>Math.hypot(p.x-g.x,p.z-g.z)<g.r+.78))throw Error('Collision')
  }
  return follow&&[follow.title,cx,cz]
 }
 window.atSea=()=>{
  $('devMap').click()
  function select(id,v){$(id).value=v;$(id).dispatchEvent(new Event('change'))}
  select('devRegion','north');select('devIsland',1);select('devScene','tutorial');select('devTurn',11)
  $('devRun').click()
  if($('devPanel').open)throw Error($('devError').textContent)
  return season
 }
 window.reshape=()=>{ghost=targets[0].userData;submitCampaign()}
 """
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.goto('http://127.0.0.1:%s/'%server.server_port,timeout=240000,wait_until="domcontentloaded")
 p.wait_for_function('window.watch!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 assert p.evaluate('atSea()') in [0,1]
 for i,title in enumerate(['Baleine','Dauphins','Voilier']):
  hour=[9,14,23][i]
  print('Suivi',title,hour,flush=True)
  p.evaluate('h=>watch(1,h)',hour)
  p.evaluate('natureCollection.click()')
  p.get_by_text('Autres animaux et voilier',exact=True).click()
  assert p.locator('[aria-label="Suivre · Baleine"]').count()==(hour==9)
  assert p.locator('[aria-label="Suivre · Dauphins"]').count()==(hour==14)
  p.click('[aria-label="Suivre · '+title+'"]')
  first=p.evaluate('h=>watch(1.05,h,true)',hour)
  assert first[0]==title
  if os.environ.get('MARINE_CAPTURE'):
   p.screenshot(path=os.environ['MARINE_CAPTURE']+'/'+title+'.png')
  after=p.evaluate('h=>watch(5.2,h)',hour)
  assert first!=after and after[0]==title
  if i<2:
   assert not p.evaluate('watch(6,23)')
  else:
   p.mouse.move(160,338);p.mouse.down();p.mouse.move(215,355);p.mouse.up()
   assert not p.evaluate('watch(7,12)')
  if i==0:
   p.evaluate('reshape()')
   p.evaluate('watch(2,9)')
  print(title,'OK',flush=True)
 assert not errors,errors[:3]
 b.close()
server.shutdown()
