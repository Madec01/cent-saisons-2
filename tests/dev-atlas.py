"""Atlas temporaire, navigation et retour à une partie réelle sur téléphone."""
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
 p.set_default_timeout(240000)
 # Conserver le rendu des scènes maritimes et la logique du plateau.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','void 0')+'''
 window.mapTrial=()=>[campaign.id,campaign.atlasTrial,campaign.data.port,campaign.limit,chapterUI.atlas.region]
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url+'manifest.webmanifest')
 saved=p.evaluate("""async()=>{
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1);c.place(1,0)
  return c.export()
 }""")
 def tap(selector):
  print(selector,flush=True)
  p.tap(selector,timeout=55000)
 def check():
  assert not errors,errors[:2]
  assert p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")==saved

 def scene(name):
  p.select_option('#devScene',name)
  tap('#devRun')
  assert p.is_hidden('#devPanel'),p.text_content('#devError')
  check()
 def frame(name):
  p.screenshot(path='captures/dev-'+name+'4141.png')
  check()
 def state():return p.evaluate('mapTrial()')
 p.goto(url)
 p.wait_for_function('window.mapTrial!==undefined')
 tap('#titleOptions');tap('#devMap')
 assert p.locator('#devRegion option').all_text_contents()==['Archipel du Nord','Les Brumes d’Opale']
 assert p.locator('#devIsland option').all_text_contents()==['Brindelune','Rocambre','Plumepré']
 p.select_option('#devRegion','opal')
 assert p.locator('#devIsland option').all_text_contents()==['Portécume']
 p.select_option('#devScene','ports')
 p.select_option('#devHour','23')
 frame('select')
 scene('ports')
 assert state()==[None,True,4,4,'opal'],state()
 assert p.is_visible('.memory') and 'Portécume' in p.inner_text('.island')
 frame('opal')
 tap('#mapScale')
 assert p.is_visible('#opal') and '5 / 5' in p.inner_text('#fragments')
 tap('#mapMenu');tap('#devMap')
 p.select_option('#devRegion','north')
 p.select_option('#devIsland','2')
 scene('ports')
 assert state()==[None,True,2,4,'north'],state()
 assert p.locator('.memory').count()==3
 frame('north')
 tap('#mapMenu');tap('#devMap')
 p.select_option('#devRegion','opal')
 scene('region')
 assert state()==[None,True,3,4,'opal']
 assert p.locator('.memory').count()==0 and 'Terres inconnues' in p.inner_text('.island')
 tap('#mapMenu');tap('#devMap')
 scene('chart')
 assert p.is_visible('#opal') and '5 / 5' in p.inner_text('#fragments')
 tap('#mapMenu');tap('#devMap')
 p.emulate_media(reduced_motion='no-preference')
 scene('crossing')
 p.wait_for_selector('#sailing')
 assert state()[2:]==[3,4,'opal']
 tap('#skipPassage')
 p.wait_for_selector('#voyage',state='hidden')
 assert state()[:4]==[4,True,4,4],state()
 assert p.inner_text('#islandTitle')=='Portécume'
 tap('#help');tap('#devMenu')
 p.emulate_media(reduced_motion='reduce')
 scene('region')
 assert state()==[None,True,3,4,'opal'],state()
 tap('#mapMenu');tap('#devMap')
 scene('turn')
 assert state()[:2]==[4,False]
 tap('#help');tap('#devMenu')
 with p.expect_navigation(wait_until='domcontentloaded'):
  tap('#devExit')
 p.wait_for_selector('#campaignStart')
 tap('#campaignStart')
 assert p.is_hidden('#opal')
 check()
 print('Atlas DEV, quatre scènes, traversée, retour et campagne intacte OK')
 b.close()
server.shutdown()
