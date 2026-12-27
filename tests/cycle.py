"""Pouvoirs, réserve et gestes sur un écran tactile simulé."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path('captures').mkdir(exist_ok=True)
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
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''
import {stage} from './campaign/learning.js'
window.land=()=>{campaign.data.learned=stage.harmony;openIsland(1);hideTreeNotice();chapterUI.clearNews()}
window.completePose=()=>{finishPose();finishSeason()}
window.state=()=>[campaign.game.placements,campaign.game.season,campaign.game.cycle.used,seasonMode?.kind,!!ghost,span,board.placed]
window.emergence=()=>{
 const a=drop
 if(!a?.surge)return false
 const {tile,sand}=a
 function height(t){
  const b=t.bank,xyz=b.geo.attributes.position.array
  let d=99,y=0
  for(const i of b.faces){
   const dist=Math.hypot(xyz[i]-t.x,xyz[i+2]-t.z)
   if(dist<d){d=dist;y=xyz[i+1]}
  }
  return y
 }
 const lands=sand?[sand,tile]:[tile]
 const submerged=lands.every(t=>height(t)<0)
 clock=a.start+1.6;tickPose()
 return [tile.family,submerged,lands.every(t=>height(t)>0),sand?.family,
  !sand||sand.bank.geo===tile.bank.geo,!!a.growing.length,
  a.flights.length===0&&a.display===score]
}
window.advance=n=>{
 window.completePose()
 while(campaign.game.placements<n){
  const t=board.legalCells().find(v=>campaign.allowed(v.q,v.r))
  campaign.place(t.q,t.r)
 }
 syncCampaign(false);fit();chapterUI.clearNews()
}
window.shot=()=>{clock+=.8;window.takeShot=true;paint();window.takeShot=false}
window.frozen=t=>{
 if(!frost)return false
 clock=frost.start+t*frost.duration
 framePose(frost,clock-frost.start-frost.duration)
 window.takeShot=!!window.capture
 paint()
 window.takeShot=false
 return !!frost
}
window.plot=()=>{
 const spots=targets.map(o=>o.userData).map(t=>new T.Vector3(t.x,seasonMode?.source?.15:0,t.z).project(camera)).sort((a,b)=>a.length()-b.length())
 const p=spots.find(p=>Math.abs(p.x)<.92&&Math.abs(p.y)<.42)||spots[0]
 return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')
 def snap(name,render=False):
  if render and os.getenv('RENDER'):p.evaluate('shot()')
  p.screenshot(path='captures/cycle-'+name+'.png')
 def action(name):
  p.tap('.seasonLine')
  p.wait_for_selector('#cyclePanel[open]')
  if name=='tide':snap('summer')
  p.tap('[data-do="'+name+'"]')
  if name in ['forest','move','tide']:
   assert p.is_hidden('#grid') and p.is_visible('#cycleCancel')
   assert not p.locator('#tray img').count()
 def touch():
  p.touchscreen.tap(*p.evaluate('plot()'))
  print(p.evaluate('state()'),flush=True)
 def drag(dest):
  def center(selector):
   r=p.locator(selector).bounding_box()
   return {k:r[k]+r[d]/2 for k,d in [('x','width'),('y','height')]}
  src,end=center('#tray .current'),center(dest)
  mid={k:(src[k]+end[k])/2 for k in src}
  session=p.context.new_cdp_session(p)
  for kind,points in [('touchStart',[src]),('touchMove',[mid]),('touchMove',[end]),('touchEnd',[])]:
   session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
  session.detach()
  assert not p.locator('#dragTile').count()
 def branch(count,ready):
  # Les poses simulées sans geste ne réveillent pas automatiquement le bandeau.
  p.evaluate("document.dispatchEvent(new Event('pointermove'))")
  assert p.locator('#pips i').count()==6
  assert p.locator('#pips .filled').count()==count
  assert p.evaluate("getComputedStyle(pips,'::after').content!=='none'")==ready
  if ready:assert p.evaluate("getComputedStyle(pips,'::after').borderRadius==='50%'")
 branch(0,False)
 snap('start',True)
 assert p.is_hidden('#pocket')
 assert p.is_hidden('#branchTip')
 touch()
 assert 'racines' in p.inner_text('#cycleHint')
 assert p.locator('#cycleHint').bounding_box()['x']>=0
 touch()
 # Le test a suspendu la boucle de rendu. Terminer le vol avant de toucher le guide.
 p.evaluate('completePose()')
 p.tap('#skip')
 assert p.is_visible('#branchTip')
 assert p.is_visible('#quickPower')
 p.tap('.seasonLine')
 assert p.is_visible('#cyclePanel')
 p.touchscreen.tap(3,3)
 assert p.is_hidden('#cyclePanel')
 p.tap('#quickPower')
 assert p.is_visible('#powerOptions')
 snap('options')
 before=p.evaluate('state()')
 touch()
 assert p.is_hidden('#powerOptions') and p.evaluate('state()')==before
 p.tap('#quickPower')
 p.tap('#powerOptions button:last-child')
 branch(1,True)
 drag('#reserve')
 assert p.is_hidden('#pocket img')
 drag('#pocket')
 assert p.evaluate('state()[0]')==1
 assert p.get_attribute('#pocket','aria-disabled')=='true'
 p.tap('#pocket',force=True)
 assert 'Forêt' in p.inner_text('#pocket')
 assert p.is_visible('#pocket img')
 action('forest')
 p.tap('#cycleCancel')
 assert p.is_visible('#pocket') and p.is_hidden('#branchTip')
 p.tap('#quickPower')
 p.tap('#powerOptions [data-do=forest]')
 touch()
 touch()
 assert p.evaluate('state().at(-1)')==3
 assert p.evaluate('emergence()')==['forest',True,True,None,True,True,True]
 assert not p.locator('.seasonLine.powerReady').count()
 branch(1,False)
 p.evaluate('advance(5)')
 branch(5,False)
 snap('five')
 assert p.evaluate('''()=>{
  advance(6)
  return pips.lastElementChild.getAnimations().length===1
 }''')
 branch(0,True)
 p.wait_for_function("!pips.lastElementChild.getAnimations().length")
 assert p.evaluate("getComputedStyle(pips.firstElementChild).backgroundColor===getComputedStyle(pips.lastElementChild).backgroundColor")
 snap('summer-start')
 assert p.locator('.seasonLine.powerReady').count()
 assert p.locator('#pocket.ripe').count()
 p.tap('#pocket')
 assert p.is_hidden('#pocket img')
 p.tap('#quickPower')
 assert p.is_visible('#cycleCancel') and p.is_hidden('#giftsBar')
 touch()
 snap('tide',True)
 touch()
 assert p.evaluate('state().slice(0,3)')==[7,'summer',True]
 tide=p.evaluate('emergence()')
 assert tide[1:5]==[True,True,'sand',True],tide
 p.tap('#pocket')
 assert p.is_visible('#pocket img')
 p.evaluate('advance(8)')
 p.tap('#pocket')
 assert p.is_hidden('#pocket img')
 p.evaluate('advance(11)')
 branch(5,False)
 p.emulate_media(reduced_motion='reduce')
 p.evaluate('advance(12)')
 branch(0,True)
 assert p.evaluate("!pips.lastElementChild.getAnimations().length")
 p.emulate_media(reduced_motion='no-preference')
 p.tap('#quickPower')
 assert not p.evaluate('state()[2]')
 p.tap('#powerOptions [data-do=pick1]')
 assert p.evaluate('state()[2]')
 p.evaluate('advance(18)')
 assert 'Grand gel' in p.inner_text('#quickPower')
 p.tap('#quickPower')
 touch()
 p.tap('#cycleCancel')
 assert not p.evaluate('state()[2]||frozen(0)')
 p.tap('#quickPower')
 touch()
 touch()
 snap('choix',True)
 p.evaluate('window.takeShot=window.capture='+('true' if os.getenv('RENDER') else 'false'))
 touch()
 for i in [0,.23,.5,.81,1.01]:
  assert p.evaluate('t=>frozen(t)',i)
  if os.getenv('RENDER'):snap('gel'+str(i))
 assert not p.evaluate('frozen(2)')
 assert p.is_hidden('#quickPower')
 assert p.evaluate('state().slice(0,3)')==[18,'winter',True]
 assert not errors,errors[:2]
 print('Accès direct, choix, annulation et trajet du gel OK')
 b.close()
srv.shutdown()
