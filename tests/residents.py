"""Vœux dans le jeu sur écran tactile. WISH_RENDER=1 active les captures WebGL."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
Path('captures').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(120000)
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 const {moves}=await import('../tests/route.mjs')
 window.prepareWishes=(n,restart=false)=>{
  if(restart)openIsland(1,{restart:true})
  paused=true;autoSun=false
  for(const [q,r] of moves.slice(campaign.game.placements,n)){
   if(!campaign.place(q,r))throw Error('Pose impossible')
  }
  syncCampaign(false);fit()
 }
 window.previewWish=(q,r)=>{hud419.wake();ghost=cell(q,r,choice);refreshPreview()}
 window.wishPoint=()=>{
  grid.updateMatrixWorld(true)
  const v=new T.Vector3(ghost.x,-.029,ghost.z).project(camera)
  return [cv.clientWidth*(1+v.x)/2,cv.clientHeight*(1-v.y)/2]
 }
 window.wishState=()=>[wishViews.map(v=>v.id),ghost?.q,campaign.game.placements]
 window.shot=()=>{window.takeShot=true;paint();window.takeShot=false}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 def capture(name):
  assert not errors,errors[:2]
  if os.environ.get('WISH_RENDER') and name.startswith('village'):p.evaluate('shot()')
  p.screenshot(path='captures/'+name+'.png')
  print(name,p.evaluate('wishState()'),flush=True)
 def layout():
  dims=p.evaluate("""() => ['html','nav','#residents'].map(s=>{const e=document.querySelector(s);return [s,e.scrollWidth,e.clientWidth]})""")
  assert all(w<=v for _,w,v in dims),dims
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 p.wait_for_function('!!window.prepareWishes')
 p.tap('[data-island="1"]')
 p.tap('#begin')
 p.tap('#wishes')
 assert p.locator('.wish').count()==3
 capture('voeux')
 for w,h in [(320,568),(390,844),(393,852),(768,360),(360,740)]:
  p.set_viewport_size(dict(width=w,height=h))
  layout()
 p.tap('#leaveWishes')
 p.evaluate('prepareWishes(2);previewWish(-1,0)')
 assert all(name in p.inner_text('#tip') for name in ['Lison','Basile'])
 p.touchscreen.tap(*p.evaluate('wishPoint()'))
 assert 'Lison' in p.inner_text('#wishNews')
 p.evaluate('prepareWishes(7)')
 assert 'Alba' in p.inner_text('#tip')
 p.evaluate('previewWish(0,-1)')
 assert 'fleurs' in p.inner_text('#tip')
 p.tap('#wishes')
 if p.is_visible('#wishCards details:not([open]) summary'):p.tap('#wishCards summary')
 p.tap('[data-reward="simple"]')
 p.tap('#leaveVisit')
 assert p.evaluate('wishState()')==[['simple'],0,7]
 p.touchscreen.tap(*p.evaluate('wishPoint()'))
 p.tap('#wishes')
 if p.is_visible('#wishCards details:not([open]) summary'):p.tap('#wishCards summary')
 p.tap('[data-reward="story"]')
 assert 'fleurs' in p.inner_text('#wishPlace')
 capture('village-fleurs')
 p.tap('#leaveVisit')
 p.evaluate('prepareWishes(14,true)')
 assert p.evaluate('wishState()')[0]==['simple','season','story']
 p.tap('#wishes')
 capture('voeux-remplis')
 for id in ['story','simple','season']:
  if p.is_visible('#wishCards details:not([open]) summary'):p.tap('#wishCards summary')
  p.tap('[data-reward="'+id+'"]')
  if id=='story':assert 'lampions' in p.inner_text('#wishPlace')
  capture('village-'+id)
  p.tap('#backWishes')
 p.tap('#closeWishes')
 p.evaluate('prepareWishes(27)')
 p.tap('#place')
 p.tap('#settle')
 assert '3 / 3' in p.inner_text('#wishSummary')
 p.tap('#inspectIsland')
 p.tap('#home')
 p.wait_for_selector('#escale[open]')
 assert p.inner_text('#escaleTitle')=='Les chemins du souvenir'
 p.tap('#escaleNext')
 p.wait_for_selector('#chronicle[open]')
 p.tap('#leaveChapter')
 p.wait_for_selector('#chronicle',state='hidden')
 p.tap('#north')
 p.tap('.memory')
 p.tap('#visitOriginal')
 p.tap('#wishes')
 assert p.locator('[data-reward]').count()==3
 assert not errors,errors
 print('Vœux, aperçus, visites tactiles, bilan et souvenir OK')
 b.close()
server.shutdown()
