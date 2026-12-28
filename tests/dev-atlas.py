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
 window.firstPose=()=>{
  grid.updateMatrixWorld(true)
  const rect=cv.getBoundingClientRect()
  const t=targets[0].userData
  const v=new T.Vector3(t.x,-.029,t.z).project(camera)
  return [rect.left+rect.width*(1+v.x)/2,rect.top+rect.height*(1-v.y)/2]
 }
 window.playTrial=()=>[campaign.id,campaign.game.placements,campaign.game.queue.remaining,autoSun,!!campaign.target]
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
 assert p.input_value('#weather')=='auto'
 assert p.get_attribute('#playSky','aria-label')=='Météo · Selon la saison'
 tap('#titleOptions');tap('#devMap')
 assert p.locator('#devRegion option').all_text_contents()==['Archipel du Nord','Les Brumes d’Opale','Les Hautes-Voiles']
 assert p.locator('#devIsland option').all_text_contents()==['Brindelune','Rocambre','Plumepré']
 p.select_option('#devRegion','wind')
 assert p.locator('#devIsland option').all_text_contents()==['Séliane','Hautes-Ronces','Miralys','Oréane','Célestève']
 p.select_option('#devRegion','opal')
 assert p.locator('#devIsland option').all_text_contents()==['Portécume','Selbrune','Hautvent','Encremer']
 # Jouer directement doit ignorer la scène et l'heure choisies pour l'essai précédent.
 assert p.input_value('#devWeather')=='auto'
 p.select_option('#devWeather','storm')
 p.select_option('#devScene','crossing')
 p.select_option('#devHour','23')
 p.emulate_media(reduced_motion='no-preference')
 frame('direct')
 tap('#devPlay')
 assert p.is_hidden('#voyage') and p.is_hidden('#opening') and p.is_hidden('#final')
 assert p.evaluate('playTrial()')==[4,0,44,True,False]
 assert p.inner_text('#islandTitle')=='Portécume'
 assert p.input_value('#weather')=='auto'
 p.touchscreen.tap(*p.evaluate('firstPose()'))
 p.touchscreen.tap(*p.evaluate('firstPose()'))
 assert p.evaluate('playTrial()')[1]==1
 check()
 p.emulate_media(reduced_motion='reduce')
 tap('#help');tap('#devMenu')
 tap('#devPlay')
 assert p.evaluate('playTrial()')==[4,0,44,True,False]
 check()
 tap('#help');tap('#devMenu')
 for nr,name,tiles in [('5','Selbrune',46),('6','Hautvent',48),('7','Encremer',50)]:
  p.select_option('#devIsland',nr)
  tap('#devPlay')
  assert p.evaluate('playTrial()')==[int(nr),0,tiles,True,False]
  assert p.inner_text('#islandTitle')==name
  check()
  tap('#help');tap('#devMenu')
 p.select_option('#devIsland','4')
 p.select_option('#devScene','ports')
 p.select_option('#devHour','23')
 frame('select')
 scene('ports')
 assert state()==[None,True,4,8,'opal'],state()
 assert p.is_visible('.memory') and 'Portécume' in p.inner_text('.island')
 frame('opal')
 tap('#mapScale')
 assert p.is_visible('#opal') and '8 / 13' in p.inner_text('#fragments')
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
 p.wait_for_selector('#escale[open]')
 assert p.inner_text('#escaleTitle')=='Éclosion'
 p.tap('#escaleNext')
 p.wait_for_selector('#chronicle[open]')
 tap('#advanceChapter')
 assert p.is_visible('#opal') and '5 / 13' in p.inner_text('#fragments')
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
