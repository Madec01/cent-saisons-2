"""Graine 3D, gros plan de Brindelune et conservation de la pose."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path("captures").mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def copyfile(self,s,o):
  try:super().copyfile(s,o)
  except (ConnectionResetError,BrokenPipeError):pass
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=browser.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='no-preference',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''

 window.sow=()=>{
  openIsland(1);hideTreeNotice();chapterUI.clearNews();finishLanding();paint()
  grid.updateMatrixWorld(true)
  const {x,z}=targets[0].userData
  const p=new T.Vector3(x,-.029,z).project(camera)
  window.base=span
  return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]
 }
 window.checkSeed=(time,render)=>{
  if(drop){
   clock=(drop.launch??drop.start)+time
   tickPose();moveLife(0);light()
  }else clock+=time
  grainTime.value=clock
  window.takeShot=render
  paint();window.takeShot=false
  const view=scene.getObjectByName('Graine du Souvenir'),fall=scene.getObjectByName('Germination')
  const [body,,bud]=fall.children
  const rect=cv.getBoundingClientRect()
  function screen(point){
   const v=point.project(camera)
   return [rect.left+(1+v.x)*rect.width/2,rect.top+(1-v.y)*rect.height/2]
  }
  return {view:!!view?.visible,water:!!reflections.uniforms.visionCount496.value,
   xy:screen(body.getWorldPosition(new T.Vector3())),goal:screen(new T.Vector3(fall.position.x,-.029,fall.position.z)),
   roots:!!drop?.roots?.mesh.visible,fall:fall.visible,bud:bud.visible,y:body.position.y,body:body.visible,
   n:campaign.game.placements,first:!!drop?.firstSeed,wood:!!drop?.roots,span:span/base,
   wake:banks.uniforms.wakes496.value[banks.uniforms.waveCount496.value-1]?.z,
   wave:emergence.repair496.value.z,sounds:drop?.sounds.map(v=>v.name)}
 }
 window.nextSeed=()=>{
  finishPose();finishSeason();paint();grid.updateMatrixWorld(true)
  const {x,z}=targets[0].userData
  const p=new T.Vector3(x,-.029,z).project(camera)
  return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2]
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{for(let i=0;i<2;i++)document.getElementById('skipLogo')?.click()})")

 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.sow!==undefined')
 first=p.evaluate('sow()')
 def snap(time,name):
  render=os.getenv('RENDER')=='1' or name in os.getenv('RENDER','').split(',')
  state=p.evaluate('([t,r])=>checkSeed(t,r)',[time,render])
  print(name,state,flush=True)
  if render:p.screenshot(path='captures/seed-'+name+'.png')
  assert not errors,errors[:2]
  return state
 p.touchscreen.tap(*first)
 a=snap(.54,'preview')
 assert a['water'] and not a['view'] and not a['fall'] and not a['n']
 def origin():
  rect=p.locator('#tray .current img').bounding_box()
  return [rect['x']+rect['width']/2,rect['y']+rect['height']/2]
 def close(a,b):
  assert max(abs(x-y) for x,y in zip(a,b))<.2,(a,b)
 start=origin()
 p.touchscreen.tap(*first)
 close(snap(0,'start')['xy'],start)
 snap(.07,'lift')
 snap(.12,'launch')
 m=snap(.36,'mid')
 assert m['goal'][1]<m['xy'][1]<start[1] and not m['roots'] and m['wave']<0
 b=snap(.58,'hover')
 assert b['first'] and b['wood'] and b['fall'] and b['body'] and b['y']>0 and b['span']<.77
 assert 'seed_drop' in b['sounds'] and 'seed_leaf' in b['sounds']
 assert not b['roots']
 impact=snap(.83,'impact')
 close(impact['xy'],impact['goal'])
 assert abs(impact['wave'])<1e-5 and abs(impact['wake'])<1e-5
 c=snap(.86,'drop')
 assert c['y']<0
 d=snap(1.09,'sprout')
 assert not d['body'] and d['bud'] and 0<d['wave']<1
 e=snap(1.65,'emergence')
 assert not e['fall'] and e['wave']>1
 f=snap(2.16,'land')
 assert f['span']>1 and f['n']==1
 target=p.evaluate('nextSeed()')
 p.touchscreen.tap(*target)
 assert snap(.47,'forest')['water']
 # Simuler un emplacement différent, par exemple à côté de la réserve.
 p.locator('#tray').evaluate("tray=>tray.style.transform='translateX(26px)'")
 start=origin()
 p.touchscreen.tap(*target)
 p.locator('#tray').evaluate("tray=>tray.style.transform=''")
 close(snap(0,'next')['xy'],start)
 g=snap(.18,'second')
 assert not g['first'] and g['n']==2 and g['fall']
 assert not g['roots']
 assert p.evaluate("document.body.classList.contains('sowing')")
 impact=snap(.54,'impact2')
 close(impact['xy'],impact['goal'])
 assert abs(impact['wave'])<1e-5 and abs(impact['wake'])<1e-5
 snap(.65,'after')
 assert p.evaluate("!document.body.classList.contains('sowing')")
 p.emulate_media(reduced_motion='reduce')
 target=p.evaluate('nextSeed()')
 p.touchscreen.tap(*target)
 assert snap(.47,'still')['water']
 p.touchscreen.tap(*target)
 h=snap(.73,'reduced')
 assert not h['fall'] and not h['view'] and not h['wood'] and h['n']==3
 assert not errors,errors[:2]
 browser.close()
server.shutdown()
