"""Gestes, météo et essais temporaires sur un écran tactile."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json,os,threading,time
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
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.testState=()=>[campaign.id,campaign.game.placements,season,campaign.memory,weatherType,campaign.developer===true]
 window.cameraState=()=>[cx,cz,span]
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
 def frame(name,render=False):
  check()
  if render:p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'491.png')
  print(name,flush=True)
 def state():return p.evaluate('testState()')
 def swipe(x,y,end):
  # Balayage de 225 ms, y compris si le rendu logiciel ralentit les appels CDP.
  start=time.time()
  for kind,pos in [('touchStart',x),('touchMove',(x+end)//2),('touchMove',end),('touchEnd',None)]:
   cdp.send('Input.dispatchTouchEvent',{'type':kind,'timestamp':start,'touchPoints':[] if pos is None else [{'x':pos,'y':y}]})
   start+=.075
  p.wait_for_timeout(700)
 cdp=p.context.new_cdp_session(p)
 p.goto(url)
 p.wait_for_function('window.snapshot!==undefined')
 tap('#titleOptions');tap('#devMap')
 frame('dev')
 tap('#devRun')
 assert state()[:4]==[1,27,0,True],state()
 frame('bilanDev',True)
 tap('#viewSeason')
 assert state()[2]==1
 box=p.locator('#viewSeason').bounding_box()
 p.touchscreen.tap(box['x']+16,box['y']+20)
 assert state()[2]==0
 view=p.evaluate('cameraState()')
 swipe(280,300,75)
 assert state()[2]==1 and view==p.evaluate('cameraState()'),state()
 swipe(75,300,280)
 assert state()[2]==0
 box=p.locator('#viewSeason').bounding_box()
 x=int(box['x'])
 swipe(x+19,int(box['y']+20),x+90)
 assert state()[2]==3,state()
 tap('#reviewSky')
 assert p.get_attribute('#skies [value=auto]','aria-pressed')=='true'
 frame('meteo')
 tap('#skies [value=snow]')
 assert state()[4]=='snow'
 tap('#inspectIsland')
 frame('explore',True)
 swipe(270,350,95)
 assert state()[2]==0,state()
 tap('#help');tap('#plus')
 view=p.evaluate('cameraState()')
 swipe(270,350,95)
 assert state()[2]==0 and view!=p.evaluate('cameraState()')
 tap('#playSky');frame('skyPlay');tap('#skies [value=clear]')
 assert state()[4]=='clear'
 p.eval_on_selector('#natural','button=>button.click()')
 assert p.input_value('#weather')=='auto'
 assert p.get_attribute('#reviewSky','aria-label')=='Météo · Selon la saison'
 tap('#help');tap('#devMenu')
 tap('#devMark')
 p.select_option('#devScene','shutter')
 tap('#devRun')
 assert state()[1]==7
 frame('voletDev')
 tap('#help');tap('#devMenu');tap('#devRestore')
 assert state()[:4]==[1,27,0,True],state()
 tap('#place');tap('#devEnd')
 p.select_option('#devIsland','3')
 p.select_option('#devScene','flight')
 tap('#devRun')
 assert p.is_visible('#flight') and state()[0:2]==[3,42]
 tap('#leaveFlight')
 tap('#devEnd')
 tap('#devExit')
 tap('#campaignStart');tap('#north')
 p.wait_for_selector('[data-island="1"]')
 check()
 assert not p.is_enabled('[data-island="2"]')
 tap('[data-island="1"]')
 assert state()[1]==1 and not state()[-1]
 # Le premier trajet réel enregistre le mouillage avant de cloner la partie.
 previous=json.loads(saved)
 saved=p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")
 assert json.loads(saved)==dict(previous,port=1)
 tap('#help');tap('#devMenu');tap('#devClone')
 assert state()[1]==1 and state()[-1]
 check()
 print('Gestes, météo, copie, reprise, survol et sauvegarde isolée OK')
 b.close()
server.shutdown()
