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
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='no-preference',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=render=>{window.takeShot=render;paint();window.takeShot=false}
 window.wakeHUD=()=>hud419.wake()
 window.land=()=>{openIsland(1);hideTreeNotice();chapterUI.clearNews();finishLanding();paint()}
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
  window.waveStart=drop.start
  clock=drop.start+t
  tickPose();moveLife(0);paint()
  const b=drop.tile.bank,v=b.geo.attributes.position.array
  let count=0
  for(let i=b.start+1;i<b.end;i+=3)if(v[i]>sea.position.y)count++
  return {count,edges:drop.surge.adjacent.length,time:emergence.repair496.value.z.toFixed(3),
    hearth:fires.some(f=>f.hearth.visible),surge:!!drop.surge}
 }
 window.swell496=t=>{
  clock=window.waveStart+t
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
 window.reflect496=(elapsed=0)=>{
  clock+=elapsed;grainTime.value=clock;paint()
  const {visions496,visionCount496}=reflections.uniforms
  const views=scene.getObjectByName('Reflets des hauts-fonds').children
  return {count:visionCount496.value,wood:!!grid.getObjectByName('Miniature'),
   levels:visions496.value.slice(0,visionCount496.value).map(v=>v.z),
   marks:views.at(-1)?.children.length,drop:!!drop?.piece,sound:lastRipple>=0,
   turn:campaign.game.placements,choices:targets.length}
 }
 window.frame496=()=>{fit();zoom(.85)}
 // Les 19 points du bord est du hameau, relevés avant toute pose.
 window.coast496=()=>{
  const home=tileList.find(t=>!t.q&&!t.r).bank
  const p=home.geo.attributes.position.array
  if(!window.rimIndex){
   const ref=new Set(shores.values())
   const east=[...ref].filter(a=>Math.abs(a.x-Math.sqrt(3))<1e-5)
   const byXZ=new Set(east.map(a=>cid(a.x+a.dx,a.z+a.dz)))
   window.rimIndex=[]
   home.faces.forEach((face,k)=>{
    for(let v=0;v<9;v+=3){
     const i=face+v
     if(byXZ.has(cid(p[i],p[i+2])))rimIndex.push([k,v])
    }
   })
  }
  const points=new Set(),coords=[]
  for(const [k,v] of rimIndex){
   const j=home.faces[k]+v
   const pt=p.slice(j,j+3)
   points.add(pt.join());coords.push(...pt)
  }
  const b=drop?.tile.bank
  if(b)for(const face of b.faces)for(let v=0;v<9;v+=3){
   const i=face+v
   points.delete(b.geo.attributes.position.array.slice(i,i+3).join())
  }
  return {coords,unmatched:points.size,center:state496().first}
 }
 window.original=()=>localStorage.getItem('cent-saisons-2.campaign.v1')
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 def capture(name):
  state=p.evaluate('state496()')
  print(name,state['placed'],state['banks'],len(state['targets']),state['hud'],flush=True)
  render=os.getenv('CAPTURES','1')!='0'
  p.evaluate('render=>snapshot(render)',render)
  if render:p.screenshot(path='captures/'+name+'497.png')
  # Une capture en rendu logiciel peut durer plus que la veille du HUD.
  p.evaluate('wakeHUD()')
  assert not errors,errors[:2]
  assert p.evaluate('JSON.parse(original()).runs[1].moves.length')==state['placed']
  return state
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})")
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.original!==undefined')
 p.evaluate('land()')
 p.tap('#skip')
 assert p.evaluate('JSON.parse(original()).runs[1].free')
 a=capture('debut')
 original=p.evaluate('coast496()')
 assert original['unmatched']==19,original['unmatched']
 p.touchscreen.tap(*a['first'])
 assert p.evaluate('coast496()')==original
 view=p.evaluate('reflect496(.26)')
 assert not view['wood'] and view['count']==1 and view['turn']==0 and view['choices']==6
 assert view['sound'] and 0<view['levels'][0]<1
 capture('onde')
 target=min(a['targets'],key=lambda t:t[0])
 p.touchscreen.tap(*target)
 moved=p.evaluate('reflect496(.18)')
 assert moved['count']==2 and moved['levels'][1]<view['levels'][0]
 p.touchscreen.tap(180,180)
 assert p.evaluate('reflect496(.5).count')==0
 assert p.evaluate('coast496()')==original
 p.touchscreen.tap(*a['first'])
 assert p.evaluate('reflect496(.65).levels')==[1]
 capture('reflet')
 assert p.is_hidden('#place') and p.is_hidden('#undo')
 p.touchscreen.tap(*a['first'])
 placed=p.evaluate('reflect496()')
 assert placed['turn']==1 and placed['levels']==[1] and not placed['drop']
 def check_seam():
  state=p.evaluate('coast496()')
  assert state['unmatched']==0,state['unmatched']
  return state['coords']
 assert p.evaluate('coast496().center')==original['center']
 assert check_seam()==original['coords']
 p.evaluate('step496(.18)')
 assert check_seam()==original['coords']
 p.evaluate('step496(.33)')
 assert check_seam()==original['coords']
 early=p.evaluate('step496(.52)')
 assert 0<p.evaluate('reflect496().levels[0]')<1
 intermediate=check_seam()
 assert intermediate!=original['coords']
 capture('sable')
 mid=p.evaluate('step496(.79)')
 assert p.evaluate('reflect496().count')==0
 capture('levee')
 p.evaluate('step496(1.33)')
 capture('ascension')
 end=p.evaluate('step496(1.72)')
 capture('prairie')
 final=check_seam()
 assert final!=intermediate
 for old,partial,new in zip(original['coords'],intermediate,final):
  assert min(old,new)-1e-6<=partial<=max(old,new)+1e-6
 assert early['surge'] and mid['edges']==1 and early['count']<mid['count']<end['count']
 assert not mid['hearth'] and end['hearth']
 for t in [2.03,2.38,2.78,3.37]:
  assert p.evaluate('swell496('+str(t)+')')==int(t<3.35)
  capture('houle'+str(round(t*100)))
 landed=p.evaluate('stop496()')
 assert landed['time']==4
 p.tap('#again')
 assert check_seam()==original['coords']
 p.evaluate('step496(.52)')
 assert check_seam()==intermediate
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
 print('Aperçu aquatique, changement de case, annulation, son, émersion progressive, jonction, interruption, relecture et passage de saison OK')
 b.close()
server.shutdown()
