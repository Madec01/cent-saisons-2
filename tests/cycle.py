"""Pouvoirs, réserve et gestes sur un écran tactile simulé."""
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
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''
window.land=()=>{openIsland(1);hideTreeNotice();chapterUI.clearNews()}
window.state=()=>[campaign.game.placements,campaign.game.season,campaign.game.cycle.used,seasonMode?.kind,!!ghost,span,board.placed]
window.advance=n=>{
 while(campaign.game.placements<n){
  const t=board.legalCells().find(v=>campaign.allowed(v.q,v.r))
  campaign.place(t.q,t.r)
 }
 syncCampaign(false);fit();chapterUI.clearNews()
}
window.shot=()=>{clock+=.8;window.takeShot=true;paint();window.takeShot=false}
window.plot=()=>{
 const spots=targets.map(o=>o.userData).map(t=>new T.Vector3(t.x,seasonMode?.source?.15:0,t.z).project(camera)).sort((a,b)=>a.length()-b.length())
 const p=spots.find(p=>Math.abs(p.x)<.92&&Math.abs(p.y)<.42)||spots[0]
 return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')
 def snap(name,render=False):
  if render and os.getenv('RENDER'):p.evaluate('shot()')
  p.screenshot(path='captures/cycle-'+name+'.png')
 def action(name):
  p.tap('.seasonLine')
  p.wait_for_selector('#cyclePanel[open]')
  if name=='tide':snap('summer')
  p.tap('[data-do="'+name+'"]')
  if name in ['forest','move','tide']:
   assert p.is_hidden('#grid') and p.is_visible('#cycleCancel')
   assert not p.locator('#tray img').count()
 def touch():
  p.touchscreen.tap(*p.evaluate('plot()'))
  print(p.evaluate('state()'),flush=True)
 def drag(dest):
  def center(selector):
   r=p.locator(selector).bounding_box()
   return {k:r[k]+r[d]/2 for k,d in [('x','width'),('y','height')]}
  src,end=center('#tray .current'),center(dest)
  mid={k:(src[k]+end[k])/2 for k in src}
  session=p.context.new_cdp_session(p)
  for kind,points in [('touchStart',[src]),('touchMove',[mid]),('touchMove',[end]),('touchEnd',[])]:
   session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
  session.detach()
  assert not p.locator('#dragTile').count()
 snap('start',True)
 assert p.is_hidden('#pocket')
 assert p.is_hidden('#branchTip')
 touch()
 assert 'racines' in p.inner_text('#cycleHint')
 assert p.locator('#cycleHint').bounding_box()['x']>=0
 touch()
 p.tap('#skip')
 assert p.is_visible('#branchTip')
 assert p.locator('.seasonLine.powerReady #pips i').count()==6
 drag('#reserve')
 assert p.is_hidden('#pocket img')
 drag('#pocket')
 assert p.evaluate('state()[0]')==1
 assert p.get_attribute('#pocket','aria-disabled')=='true'
 p.tap('#pocket',force=True)
 assert 'Forêt' in p.inner_text('#pocket')
 assert p.is_visible('#pocket img')
 action('forest')
 p.tap('#cycleCancel')
 assert p.is_visible('#pocket') and p.is_hidden('#branchTip')
 action('forest')
 touch()
 touch()
 assert p.evaluate('state().at(-1)')==3
 assert not p.locator('.seasonLine.powerReady').count()
 p.evaluate('advance(6)')
 assert p.locator('.seasonLine.powerReady').count()
 assert p.locator('#pocket.ripe').count()
 p.tap('#pocket')
 assert p.is_hidden('#pocket img')
 action('tide')
 touch()
 snap('tide',True)
 touch()
 assert p.evaluate('state().slice(0,3)')==[7,'summer',True]
 p.tap('#pocket')
 assert p.is_visible('#pocket img')
 p.evaluate('advance(8)')
 p.tap('#pocket')
 assert p.is_hidden('#pocket img')
 p.evaluate('advance(12)')
 action('pick1')
 assert p.evaluate('state()[2]')
 p.evaluate('advance(18)')
 action('move')
 touch()
 touch()
 touch()
 assert p.evaluate('state().slice(0,3)')==[18,'winter',True]
 assert not errors,errors[:2]
 b.close()
srv.shutdown()
