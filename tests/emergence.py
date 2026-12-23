"""Levée du rivage dans le moteur WebGL, par pas de temps reproductibles."""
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
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='no-preference',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(120000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.state496=()=>{
  grid.updateMatrixWorld(true)
  const rect=cv.getBoundingClientRect()
  const at=t=>{
   const v=new T.Vector3(t.x,-.029,t.z).project(camera)
   return [rect.left+rect.width*(1+v.x)/2,rect.top+rect.height*(1-v.y)/2]
  }
  return {shown:grid.visible,banks:banks.uniforms.tide496.value.x,placed:campaign.game.placements,
   size:board.mask.size,free:!!board.free,hud:$('label').textContent,
   later:!!grid.getObjectByName('Cases futures'),targets:targets.map(t=>at(t.userData)),
   first:at(cell(1,0,0)),last:at(cell(campaign.game.placements+1,0,0))}
 }
 window.step496=t=>{
  clock=drop.start+t
  tickPose();moveLife(0);paint()
  const b=drop.tile.bank,v=b.geo.attributes.position.array
  let count=0
  for(let i=b.start+1;i<b.end;i+=3)if(v[i]>sea.position.y)count++
  return {count,edges:drop.surge.adjacent.length,time:emergence.repair496.value.z.toFixed(3),
    hearth:fires.some(f=>f.hearth.visible),surge:!!drop.surge}
 }
 window.swell496=t=>{
  clock=t
  if(drop)tickPose();moveLife(0);paint()
  return banks.uniforms.waveCount496.value
 }
 window.next496=(q,r)=>{
  finishPose();finishSeason()
  if(!campaign.allowed(q,r))throw Error('Pose inaccessible')
  ghost=cell(q,r,choice);submitCampaign()
 }
 window.stop496=()=>{
  finishPose();finishSeason()
  const b=tileList.at(-1).bank
  return {time:emergence.repair496.value.z,points:Array.from(b.geo.attributes.position.array.slice(b.start,b.end))}
 }
 window.frame496=()=>{fit();zoom(.85)}
 window.original=()=>localStorage.getItem('cent-saisons-2.campaign.v1')
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 def capture(name):
  state=p.evaluate('state496()')
  print(name,state['placed'],state['banks'],len(state['targets']),state['hud'],flush=True)
  p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'496c.png')
  assert not errors,errors[:2]
  assert p.evaluate('original()')==saved
  return state
 p.goto(url)
 p.wait_for_function('window.original!==undefined')
 saved=p.evaluate('original()')
 p.tap('#devMap')
 p.select_option('#devScene','free')
 p.tap('#devRun')
 a=capture('debut')
 p.touchscreen.tap(*a['first'])
 p.tap('#place')
 early=p.evaluate('step496(.37)')
 capture('sable')
 mid=p.evaluate('step496(.79)')
 capture('levee')
 p.evaluate('step496(1.33)')
 capture('ascension')
 end=p.evaluate('step496(1.72)')
 capture('prairie')
 assert early['surge'] and mid['edges']==1 and early['count']<mid['count']<end['count']
 assert not mid['hearth'] and end['hearth']
 for t in [2.03,2.38,2.78,3.37]:
  assert p.evaluate('swell496('+str(t)+')')==int(t<3.35)
  capture('houle'+str(round(t*100)))
 landed=p.evaluate('stop496()')
 assert landed['time']==4
 p.tap('#again')
 replay=p.evaluate('step496(.79)')
 assert replay==mid,(replay,mid)
 assert p.evaluate('stop496()')==landed
 # Entre deux côtes puis le même agencement que sur téléphone.
 p.evaluate('next496(0,1)')
 assert p.evaluate('step496(.74)').get('edges')==2
 capture('anse')
 p.evaluate('next496(0,-1)')
 p.evaluate('step496(1.8);stop496();frame496()')
 capture('chenal')
 # La cinquième et la sixième tuiles incluent l’eau et le changement de saison.
 for q,r in [(1,-1),(2,0),(2,-1),(2,-2),(3,-2),(3,-1),(3,0)]:
  p.evaluate(f'next496({q},{r})')
  assert p.evaluate('step496(.78).surge')
  p.evaluate('step496(1.76);stop496()')
 assert not errors,errors
 print('Émersion progressive, jonction, interruption, relecture et passage de saison OK')
 b.close()
server.shutdown()
