"""Livres, collecte et monuments des îles du Nord et des Brumes d’Opale sur écran tactile."""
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
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.northStatus=()=>[campaign.volume.cover,campaign.book.items,relicViews.map(o=>o.userData.item.id),campaign.legend];window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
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
  p.screenshot(path='captures/'+name+'414.png')
  print(name,flush=True)
 p.goto(url)
 p.wait_for_function('window.snapshot!==undefined')
 tap('#titleOptions');tap('#devMap')

 for id,first,model,title in [('2','horn','beacon','Rocambre'),('3','whistle','mill','Plumepré'),('4','nacre','chime','Portécume'),('5','saltCup','crabTower','Selbrune'),('6','skyCompass','signal','Hautvent'),('7','inkpot','orrery','Encremer')]:
  p.select_option('#devRegion','opal' if int(id)>=4 else 'north')
  p.select_option('#devIsland',id)
  p.select_option('#devScene',first)
  tap('#devRun')
  assert p.evaluate('northStatus()')[2]==([first] if int(id)<4 else ['casket']) and p.evaluate('northStatus()')[0]==model
  tap('#storyButton')
  assert title in p.text_content('.taleCover')
  frame('livre'+id)
  p.locator('.taleRow').first.tap()
  assert p.locator('.reading mark').count()==1
  tap('#contents')
  tap('.taleTabs button:nth-child(2)')
  if int(id)<4:
   p.locator('.taleRow').first.tap()
   p.wait_for_selector('#treasure')
   frame('relique'+id)
   tap('#shelve')
  else:
   frame('sceaux'+id)
   assert 'Coffret' in p.inner_text('.taleTabs')
   tap('.openCoffer')
   p.wait_for_selector('#lockPanel')
   assert p.is_hidden('#lockKeys')
   tap('#lockClose')
   tap('#taleClose')
  assert p.evaluate('northStatus()')[1]==[first]
  tap('#help');tap('#devMenu')
  p.select_option('#devScene','monument')
  tap('#devRun')
  assert p.is_visible('#playHouse')
  tap('#playHouse')
  assert p.locator('body.choosingHouse').count()==1
  tap('#place')
  tap('#help');tap('#devMenu')
  p.select_option('#devScene','built')
  p.select_option('#devHour','23' if id=='2' else '9')
  tap('#devRun')
  p.wait_for_selector('#houseVisit')
  assert p.evaluate('northStatus()')[3]['placed']
  assert p.is_hidden('#houseNight')
  frame('legende'+id,True)
  tap('#houseBack')
  frame('bilanNord'+id,True)
  tap('#readEnding')
  assert 'Dénouement' in p.text_content('.reading')
  tap('.reading .primary')
  assert 'Épilogue secret' in p.text_content('.reading')
  tap('#taleClose')
  tap('#devEnd')
 with p.expect_navigation(wait_until='domcontentloaded'):
  tap('#devExit')
 p.wait_for_selector('#campaignStart')
 check()
 print('Six livres, collectes, monuments, détails et épilogues OK')
 b.close()
server.shutdown()
