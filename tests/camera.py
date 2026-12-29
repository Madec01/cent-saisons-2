"""La caméra restitue la pose, le cadrage manuel et le bilan sur écran tactile."""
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
 p.set_default_timeout(180000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

window.land=()=>{openIsland(1);hideTreeNotice();chapterUI.clearNews();finishLanding();paint()}
window.advance=dt=>{
 placeCamera(balcony.advance(dt))
 paint()
 return cameraView()
}
// Pendant la balade, la caméra s’éloigne au raccord Relief → Dessus.
// À cadrage identique, le ciel ne doit recouvrir aucun pixel de l’île.
window.testDome=()=>{
 const saved=cameraView()
 const gl=ren.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
 const pixels=()=>{
  ren.render(scene,camera)
  const data=new Uint8Array(64*64*4)
  gl.readPixels((w-64)>>1,(h-64)>>1,64,64,gl.RGBA,gl.UNSIGNED_BYTE,data)
  return data
 }
 try{
  angle=.64;span=5.2;paint()
  if(!dome.visible||viewDepth<=130)throw Error('Recul insuffisant')
  const withSky=pixels()
  dome.visible=false
  const withoutSky=pixels()
  return [new Set(withoutSky).size,withSky.some((v,i)=>v!==withoutSky[i]),gl.getError()]
 }finally{
  dome.visible=true
  placeCamera(saved);paint();hud419.wake()
 }
}
window.point=()=>{
 finishPose();finishSeason();paint()
 const site=targets[0].userData
 const a=new T.Vector3(site.x,-.029,site.z).project(camera)
 const x=(a.x+1)*innerWidth/2,y=(1-a.y)*innerHeight/2
 const over=document.elementFromPoint(x,y)
 return [x,y,over===cv,over.id||over.tagName,!!campaign.target,!!ghost]
}
window.take=()=>{
 window.takeShot=!!window.drawFull
 paint();window.takeShot=false
 hud419.wake()
 return {...cameraView(),placed:campaign.game.placements,active:balcony.active,shown}
}
window.endTest=()=>{
 if(!$('devPanel').open)$('devMenu').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'))}
 choose('devRegion','wind');choose('devIsland',12);choose('devScene','result')
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')

 def snap(name):
  state=p.evaluate('take()')
  print(name,state,flush=True)
  if os.getenv('RENDER'):p.screenshot(path='captures/camera-'+name+'.png')
  assert not errors,errors[:2]
  return state
 p.evaluate('window.drawFull='+('true' if os.getenv('RENDER') else 'false'))
 base=snap('depart')
 p.tap('#grid')
 assert not p.is_visible('#tray')
 assert p.is_visible('#stillView')
 v=p.evaluate('advance(3.9)')
 assert v['span']<base['span'] and v['angle']<base['angle']
 snap('balade')
 p.tap('#stillView')
 assert p.evaluate('advance(1)')==v
 p.tap('#stillView')
 assert p.evaluate('advance(1)')!=v
 p.mouse.move(110,275)
 p.mouse.down()
 p.mouse.move(135,288,steps=3)
 p.mouse.up()
 stop=p.evaluate('advance(2)')
 assert p.evaluate('advance(2)')==stop
 for angle,name in [(1.11,'Dessus'),(.57,'Relief'),(.185,'Horizon')]:
  p.get_by_role('button',name=name,exact=True).tap()
  v=p.evaluate('advance(1.4)')
  assert abs(v['angle']-angle)<1e-6
  assert p.evaluate('advance(1)')==v
 touch=p.context.new_cdp_session(p)
 for kind,y in [('Start',260),('Move',283),('Move',355),('End',0)]:
  pts=[dict(id=k,x=x,y=y) for k,x in enumerate([130,230])] if y else []
  touch.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=pts))
 touch.detach()
 tilted=p.evaluate('advance(1)')
 assert tilted['angle']>v['angle']+.12 and tilted['span']==v['span'] and tilted['yaw']==v['yaw'],(v,tilted)
 assert p.evaluate('take().placed')==0
 # Attendre le retour des commandes après le geste à deux doigts.
 p.wait_for_function("!document.body.classList.contains('looking')",timeout=3000)
 p.wait_for_timeout(300)  # Chromium peut encore supprimer le clic juste après la fin du geste tactile.
 p.tap('#grid')
 p.wait_for_selector('#views3d',state='hidden',timeout=3000)
 assert snap('retour')==base
 p.emulate_media(reduced_motion='reduce')
 p.tap('#grid')
 assert not p.is_visible('#stillView')
 p.set_viewport_size(dict(width=320,height=568))
 p.get_by_role('button',name='Horizon',exact=True).tap()
 assert p.evaluate('take().angle')==.185
 p.set_viewport_size(dict(width=360,height=740))
 assert p.evaluate('advance(1)')==p.evaluate('advance(3)')
 p.tap('#grid')
 assert snap('reduite')==base
 p.emulate_media(reduced_motion='no-preference')
 p.set_viewport_size(dict(width=740,height=360))
 p.evaluate('window.onresize()')
 for i in range(7):
  if i==2:
   p.evaluate('point()')
   start=p.evaluate('take()')
   touch=p.context.new_cdp_session(p)
   def gesture(kind,*points):
    touch.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=[dict(id=k,x=x,y=y) for k,(x,y) in enumerate(points)]))
   gesture('Start',(310,160),(430,160))
   gesture('Move',(275,130),(465,190))
   near=p.evaluate('take()')
   assert near['span']<start['span'] and abs(near['yaw']-start['yaw'])>.1,(start,near)
   gesture('Move',(310,160),(430,160))
   gesture('End')
   assert p.evaluate('take().span')>near['span']
   gesture('Start',(310,160))
   gesture('Move',(372,148))
   gesture('End')
   touch.detach()
   assert abs(p.evaluate('take().cx')-start['cx'])>.01
   assert not p.evaluate('point()[5]') and p.evaluate('take().placed')==2
   p.tap('#help')
   p.tap('#fit')
   print('Pincement, rotation, déplacement sans pose puis recentrage OK',flush=True)
  for j in [0,1]:
   x,y,ok,node,guided,preview=p.evaluate('point()')
   if (i,j) in [(0,0),(3,1)]:snap('paysage'+str(i))
   assert ok and guided and preview==bool(j),(i,j,x,y,node,guided,preview)
   p.touchscreen.tap(x,y)
  actual=p.evaluate("take().placed")
  assert actual==i+1,(actual,i+1,x,y)
 p.set_viewport_size(dict(width=360,height=740))
 p.evaluate('endTest()')
 p.wait_for_selector('#final[open]')
 snap('bilan')
 p.tap('#inspectIsland')
 after=snap('explorer')
 p.tap('#grid')
 p.evaluate('advance(6)')
 assert snap('cime')['span']<after['span']
 p.get_by_role('button',name='Horizon',exact=True).tap()
 assert p.evaluate('advance(1.4).angle')<.19
 p.tap('#grid')
 assert snap('ensemble')==after
 p.tap('#place')
 assert p.is_visible('#final')
 # La lecture synchrone de la carte graphique peut dépasser le délai
 # de veille des commandes sur un rendu logiciel. L’isoler des gestes.
 p.tap('#inspectIsland')
 p.tap('#grid')
 p.evaluate('advance(3.9)')
 shades,changed,error=p.evaluate('testDome()')
 assert shades>12 and not changed and not error,(shades,changed,error)
 print('Relief · île visible au-delà du rayon du ciel OK',flush=True)
 assert not errors,errors[:2]
 print('Vue libre, arrêt, gestes, reprise, guide en paysage, réduction des mouvements et Célestève terminée OK')
 b.close()
srv.shutdown()
