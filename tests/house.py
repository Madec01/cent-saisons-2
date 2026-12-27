"""Maison aux volets bleus sur écran tactile."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json,os,threading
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
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.state49=()=>campaign.export()
 window.houseState=()=>[!!housePreview,tileList.length,campaign.game.board.placed,!!theatre.getObjectByName('Maison aux volets bleus'),campaign.game.score]
 window.arrival49=()=>wanderer.pose.arrival
 window.hour49=h=>{solar=h;light();paint()}
 window.started49=[]
 const start49=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...args){
  if(bank.brinde_house===this.buffer)started49.push(true)
  return start49.apply(this,args)
 }
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.housePoint=(q,r)=>{
  const box=cv.getBoundingClientRect(),t=cell(q,r,0),p=new T.Vector3(t.x,-.029,t.z).project(camera)
  grid.updateMatrixWorld(true)
  return [box.left+box.width*(1+p.x)/2,box.top+box.height*(1-p.y)/2]
 }
 window.finish49=async()=>{
  const {moves}=await import('./campaign/scenarios.js')
  for(const m of moves.slice(18))if(!campaign.place(...m))throw Error('Pose bloquée')
  syncCampaign(false)
 }
 window.pick49=()=>collectRelic('seed')
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {prepare}=await import('./src/campaign/scenarios.js')
  const {Campaign}=await import('./src/campaign/chapter.js')
  new Campaign().import(prepare({id:1,scene:'seed'}).export())
 }""")
 def tap(selector):
  p.tap(selector,timeout=30000)
 def frame(name):
  assert not errors,errors[:2]
  p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'.png')
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
  print(name,flush=True)
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 tap('[data-island="1"]')
 p.evaluate('hour49(10)')
 assert p.is_hidden('#playHouse')
 p.evaluate('pick49()')
 tap('#shelve')
 saved=p.evaluate('state49()')
 frame('offreMaison')
 tap('#playHouse')
 frame('choixMaison')
 p.touchscreen.tap(*p.evaluate('housePoint(2,1)'))
 assert p.evaluate('houseState()')[:4]==[True,20,20,False]
 frame('avantMaison')
 tap('#houseCancel')
 tap('#place')
 assert json.loads(p.evaluate('state49()'))==json.loads(saved)
 assert p.evaluate('houseState()')[:4]==[False,20,20,False]
 p.emulate_media(reduced_motion='no-preference')
 tap('#pause')
 tap('#playHouse')
 p.touchscreen.tap(*p.evaluate('housePoint(2,1)'))
 tap('#housePlace')
 assert p.evaluate('arrival49()')
 p.wait_for_function('!arrival49()',timeout=30000)
 p.emulate_media(reduced_motion='reduce')
 assert p.evaluate('houseState()')[:4]==[False,21,20,True]
 assert p.evaluate('started49.length')==1
 assert p.is_hidden('#housePlace')
 frame('jourMaison')
 p.evaluate('hour49(23)')
 frame('nuitMaison')
 tap('#houseCancel')
 tap('#pause')
 assert p.is_hidden('#playHouse')
 p.reload()
 p.tap('#campaignStart');p.tap('#north')
 tap('[data-island="1"]')
 assert p.evaluate('houseState()')[:4]==[False,21,20,True]
 p.evaluate('finish49()')
 assert p.evaluate('houseState()')==[False,30,29,True,136]
 tap('#place')
 assert p.is_hidden('#bookHouse')
 tap('#settle')
 p.evaluate('hour49(11)')
 saved=p.evaluate('state49()')
 tap('#legend')
 assert p.is_hidden('#housePlace')
 frame('printempsMaison')
 p.evaluate('hour49(23)')
 frame('etoilesMaison')
 p.evaluate('hour49(11)')
 for _ in range(3):tap('#viewSeason')
 assert 'Hiver' in p.inner_text('#viewSeason')
 frame('neigeMaison')
 p.set_viewport_size({'width':740,'height':360})
 p.wait_for_timeout(280)
 assert p.is_visible('#houseVisit')
 frame('paysageMaison')
 tap('#houseBack')
 assert 'Voir la maison' in p.inner_text('#legend')
 p.set_viewport_size({'width':360,'height':740})
 assert json.loads(p.evaluate('state49()'))==json.loads(saved)
 tap('#inspectIsland')
 assert '30 / 30' in p.inner_text('#label')
 p.reload()
 p.tap('#campaignStart');p.tap('#north')
 # La première ouverture de la carte enregistre le tracé de l’île terminée.
 # Relire ensuite son souvenir ne doit plus rien changer.
 expected=json.loads(saved)
 expected.setdefault('ink',{})['1']=expected['plays']['1']
 assert json.loads(p.evaluate('state49()'))==expected
 tap('.memory')
 tap('#visitOriginal')
 p.wait_for_selector('#voyage',state='hidden',timeout=20000)
 assert p.evaluate('houseState()')==[False,30,29,True,136]
 tap('#place')
 tap('#legend')
 assert p.is_hidden('#housePlace')
 assert json.loads(p.evaluate('state49()'))==expected
 assert not errors,errors
 print('Maison, aperçu, pose, saisons et reprise OK')
 b.close()
server.shutdown()
