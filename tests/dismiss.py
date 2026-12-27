"""Fermeture d’une seule fenêtre à la fois sur écran tactile et à la souris."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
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
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',has_touch=True,is_mobile=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e: errors.append(e.stack))
 p.set_default_timeout(30000)
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})")
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','void 0')+'''
 window.snapshot=()=>[campaign.id,campaign.game?.placements,!!ghost,!!campaign.legend?.placed,span,cx,cz]
 window.trial=scene=>{
  $('devMenu').click()
  $('devScene').value=scene
  $('devScene').dispatchEvent(new Event('change'))
  $('devRun').click()
  if($('devPanel').open)throw Error($('devError').textContent)
  chapterUI.clearNews()
 }
 window.inspect=()=>inspectHousePlot({q:2,r:1})
 window.reward=()=>treasure(campaign.volume.objects[0],{x:35,y:190,size:25},3,()=>{},'Poser la maison')
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 def outside(name,mouse=False):
  panel=p.locator('#'+name+'[open]')
  assert panel.count(),name
  r=panel.bounding_box()
  assert r['x']>3 or r['y']>3,(name,r)
  (p.mouse.click if mouse else p.touchscreen.tap)(2,2)
  p.wait_for_selector('#'+name+'[open]',state='detached',timeout=3000)
  assert not errors,errors[:1]
 p.tap('#titleOptions')
 outside('atlasMenu',True)
 p.tap('#titleSettings')
 r=p.locator('#settings').bounding_box()
 p.touchscreen.tap(r['x']+8,r['y']+30)
 assert p.is_visible('#settings')
 # Un glissement vers l’extérieur ou le long du fond ne ferme rien.
 for x in [r['x']+8,2]:
  p.mouse.move(x,135)
  p.mouse.down()
  p.mouse.move(2,340,steps=6)
  p.mouse.up()
  assert p.is_visible('#settings')
 outside('settings')
 print('Fond, bord intérieur et glissements OK')
 p.evaluate("trial('house')")
 before=p.evaluate('snapshot()')
 p.tap('#help')
 p.tap('#restartIsland')
 outside('confirmReset')
 assert p.is_visible('#islandMenu')
 outside('islandMenu')
 assert p.evaluate('snapshot()')==before
 for button,panel in [('#help','islandMenu'),('#stats','account'),('#clock','settings'),('#playSky','skyMenu'),('#wishes','residents'),('#storyButton','tale'),('#discover','notebook')]:
  print(button,flush=True)
  p.tap(button)
  outside(panel)
  assert p.evaluate('snapshot()')==before
 p.tap('#wishes')
 if p.is_visible('#wishCards details:not([open]) summary'):p.tap('#wishCards summary')
 p.tap('[data-reward="simple"]')
 assert p.is_visible('#wishVisit')
 outside('residents')
 assert p.evaluate('snapshot()')==before and p.is_hidden('#wishVisit')
 p.evaluate('reward()')
 p.tap('.rewardArt')
 assert p.is_visible('#treasure')
 p.touchscreen.tap(4,4)
 assert p.is_hidden('#treasure') and not p.locator('.rewardArt canvas').count()
 p.tap('#discover')
 p.locator('#recipes [data-recipe]').first.tap()
 assert p.is_visible('#bookSite')
 outside('notebook')
 assert p.evaluate('snapshot()')==before and p.is_hidden('#bookSite')
 p.tap('#playHouse')
 before=p.evaluate('snapshot()')
 p.evaluate('inspect()')
 outside('housePlay')
 assert p.evaluate('snapshot()')==before
 print('Menus, confirmation, caméra et placement de la maison OK')
 p.evaluate("trial('garden')")
 p.tap('#houseBack')
 p.tap('#moreEnd')
 p.touchscreen.tap(22,245)
 assert p.is_hidden('#endDetails') and p.is_visible('#final')
 p.locator('#wishSummary button').first.tap()
 p.touchscreen.tap(22,245)
 assert p.is_hidden('#endVisit') and p.is_visible('#souvenirs')
 p.tap('#legend')
 p.touchscreen.tap(22,245)
 assert p.is_hidden('#houseVisit') and p.is_visible('#souvenirs')
 p.tap('#reviewSky')
 outside('skyMenu')
 assert p.is_visible('#final')
 assert not errors,errors[:1]
 print('Visites et bilan OK')
 p.set_viewport_size(dict(width=740,height=360))
 p.tap('#reviewSky')
 outside('skyMenu',True)
 assert p.is_visible('#final') and not errors,errors[:1]
 print('Paysage OK')
 b.close()
srv.shutdown()
