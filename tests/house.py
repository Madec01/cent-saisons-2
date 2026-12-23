"""Maison aux volets bleus sur écran tactile."""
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
 p.set_default_timeout(240000)
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.state49=()=>campaign.export()
 window.houseState=()=>[!!housePreview,tileList.length,campaign.game.board.placed,!!theatre.getObjectByName('Maison aux volets bleus'),campaign.game.score]
 window.height49=()=>theatre.getObjectByName('Maison aux volets bleus').children[0].position.y
 window.hour49=h=>{solar=h;light();paint()}
 window.started49=[]
 const start49=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...args){
  if(bank.brinde_house===this.buffer)started49.push(true)
  return start49.apply(this,args)
 }
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 # Préparer une partie au dernier choix, sans devoir rejouer toutes les animations.
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {moves}=await import('./tests/route.mjs')
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1)
  for(const [q,r] of moves)c.place(q,r)
  if(!c.pending)throw Error('Dernier choix absent')
 }""")
 def tap(selector):
  p.tap(selector)
 def frame(name):
  assert not errors,errors[:2]
  p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'.png')
  assert p.evaluate("()=>[...document.querySelectorAll('#final,#shore,.endActions,.horizon')].every(e=>e.clientWidth>=e.scrollWidth)")
  print(name,flush=True)
 p.goto(url)
 tap('[data-island="1"]')

 tap('#place')
 tap('#settle')
 p.evaluate('hour49(10)')
 assert p.is_visible('#legend')
 saved=p.evaluate('state49()')
 frame('bilanMaison')
 tap('#legend')
 assert p.evaluate('houseState()')==[True,29,29,False,136]
 frame('avantMaison')
 tap('#houseBack')
 assert p.evaluate('state49()')==saved
 assert p.evaluate('houseState()')==[False,29,29,False,136]
 tap('#inspectIsland')
 p.emulate_media(reduced_motion='no-preference')
 tap('#pause')
 tap('#place')
 tap('#legend')
 tap('#housePlace')
 assert p.evaluate('height49()')>1
 p.wait_for_function('height49()<0.7')
 p.wait_for_function('Math.abs(height49()-.6018)<.00001')
 p.emulate_media(reduced_motion='reduce')
 assert p.evaluate('houseState()')==[False,30,29,True,136]
 assert p.evaluate('started49.length')==1
 assert p.is_hidden('#housePlace')
 frame('jourMaison')
 saved=p.evaluate('state49()')
 p.evaluate('hour49(23)')
 frame('nuitMaison')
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
 tap('#replayFlight')
 tap('#leaveFlight')
 assert p.evaluate('state49()')==saved
 tap('#inspectIsland')
 assert '30 / 30' in p.inner_text('#label')
 p.reload()
 tap('.memory')
 assert p.evaluate('houseState()')==[False,30,29,True,136]
 tap('#place')
 tap('#legend')
 assert p.is_hidden('#housePlace')
 assert p.evaluate('state49()')==saved
 assert not errors,errors
 print('Maison, aperçu, pose, saisons et reprise OK')
 b.close()
server.shutdown()
