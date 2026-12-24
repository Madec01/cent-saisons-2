"""Brindelune libre, hauts-fonds et empreinte de la campagne sur écran mobile."""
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
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(120000)
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.state496=()=>{
  grid.updateMatrixWorld(true)
  const rect=cv.getBoundingClientRect()
  const at=t=>{
   const v=new T.Vector3(t.x,-.029,t.z).project(camera)
   return [rect.left+rect.width*(1+v.x)/2,rect.top+rect.height*(1-v.y)/2]
  }
  return {shown:grid.visible,banks:banks.uniforms.tide496.value.x,placed:campaign.game.placements,
   vision:reflections.uniforms.visionCount496.value,wood:!!grid.getObjectByName('Miniature'),
   size:board.mask.size,free:!!board.free,hud:$('label').textContent,
   later:!!grid.getObjectByName('Cases futures'),targets:targets.map(t=>at(t.userData)),
   first:at(cell(1,0,0)),last:at(cell(campaign.game.placements+1,0,0))}
 }
 window.line496=n=>{
  while(campaign.game.placements<n){
   if(!campaign.place(campaign.game.placements+1,0))throw Error('Pose inaccessible')
  }
  syncCampaign(false);fit()
 }
 window.original=()=>localStorage.getItem('cent-saisons-2.campaign.v1')
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 def capture(name):
  state=p.evaluate('state496()')
  print(name,state['placed'],state['banks'],len(state['targets']),state['hud'],flush=True)
  p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'496.png')
  assert not errors,errors[:2]
  assert p.evaluate('original()')==saved
  return state
 p.goto(url)
 p.wait_for_function('window.original!==undefined')
 saved=p.evaluate('original()')
 p.tap('#titleOptions');p.tap('#devMap')
 p.select_option('#devScene','free')
 p.tap('#devRun')
 a=capture('hameau')
 assert a['free'] and not a['later'] and a['size']==7 and a['banks']==1 and len(a['targets'])==6
 p.touchscreen.tap(*a['first'])
 assert p.is_hidden('#place') and p.is_hidden('#undo') and p.locator('body.previewing').count()
 assert p.evaluate('state496().vision===1 && !state496().wood')
 p.touchscreen.tap(180,180)
 assert p.evaluate('state496().size===7 && !state496().vision')
 p.touchscreen.tap(*a['first'])
 p.touchscreen.tap(*a['first'])
 b1=capture('prairie')
 assert b1['placed']==1 and len(b1['targets'])==8
 p.tap('#help')
 p.tap('#shoals')
 assert not capture('contours')['banks']
 p.tap('#help');p.tap('#shoals')
 p.tap('#grid')
 hidden=capture('libre')
 assert not hidden['banks'] and not hidden['shown']
 p.tap('#grid')
 p.tap('#help');p.tap('#devMenu');p.tap('#devMark')
 p.select_option('#devScene','turn')
 p.tap('#devRun')
 assert not p.evaluate('state496().free')
 p.tap('#help');p.tap('#devMenu');p.tap('#devRestore')
 again=capture('repere')
 assert again['free'] and again['placed']==1 and again['banks']
 p.evaluate('line496(9)')
 line=capture('cap')
 assert line['placed']==9 and len(line['targets'])==24
 p.touchscreen.tap(*line['last'])
 assert p.is_hidden('#place') and p.is_hidden('#undo') and p.locator('body.previewing').count()
 p.touchscreen.tap(*line['last'])
 p.evaluate('line496(27)')
 assert not capture('pointe')['banks']
 assert not errors,errors
 print('Six hauts-fonds, choix, comparaison, vue libre, repère et 27 poses OK')
 b.close()
server.shutdown()
