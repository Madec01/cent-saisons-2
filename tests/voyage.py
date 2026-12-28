"""Survol, visites du bilan et saisons libres sur écran tactile."""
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
 window.flightState=()=>[!!tour44,!!landing,season,wave.active]
 window.started49=[]
 const start49=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...args){
  if(this.buffer?.duration>23&&this.buffer.duration<24)started49.push(args[1])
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
 p.tap('#campaignStart');p.tap('#north')
 tap('[data-island="1"]')
 p.emulate_media(reduced_motion='no-preference')
 tap('#pause')
 tap('#place')
 tap('#settle')
 p.wait_for_selector('#flight',timeout=8000)
 p.wait_for_function('started49.length===1')
 p.wait_for_function('document.querySelector("#final").open && !flightState()[1]',timeout=50000)
 assert p.evaluate('flightState()')==[False,False,0,False]
 assert p.evaluate('started49.length')==1
 print('Survol complet, musique et retour au printemps OK',flush=True)
 saved=p.evaluate('state49()')
 assert p.locator('#objectSummary button').count()==3
 assert p.locator('#wishSummary button').count()==3
 frame('bilan49')
 tap('#objectSummary button')
 frame('objet49')
 tap('#visitStory')
 assert p.is_visible('.reading')
 tap('#taleClose')
 tap('#visitBack')
 tap('#wishSummary button')
 frame('voeu49')
 tap('#visitBack')
 tap('#viewSeason')
 assert 'Été' in p.inner_text('#viewSeason')
 assert p.evaluate('flightState()[3]')
 p.wait_for_function('!flightState()[3]')
 p.emulate_media(reduced_motion='reduce')
 p.set_viewport_size({'width':320,'height':568})
 p.wait_for_timeout(250)
 tap('#viewSeason')
 frame('petit49')
 tap('#moreEnd')
 frame('details49')
 tap('#moreEnd')
 p.set_viewport_size({'width':740,'height':360})
 p.wait_for_timeout(250)
 tap('#viewSeason')
 frame('hiver49')
 tap('#replayFlight')
 p.wait_for_function('started49.length===2',timeout=12000)
 tap('#leaveFlight')
 assert p.evaluate('state49()')==saved
 assert 'Hiver' in p.inner_text('#viewSeason')
 tap('#inspectIsland')
 tap('#exploreSeason')
 assert 'Printemps' in p.inner_text('#exploreSeason')
 tap('#place')
 assert p.evaluate('state49()')==saved
 p.emulate_media(reduced_motion='no-preference')
 assert p.is_visible('#mapMark')
 tap('#next')
 p.wait_for_selector('#escale[open]')
 assert p.inner_text('#escaleTitle')=='Les chemins du souvenir'
 assert not p.is_visible('#chronicle')
 tap('#escaleNext')
 p.wait_for_selector('#chart')
 assert p.get_attribute('#survey','aria-label')=='Archipel du Nord · 1 île restaurée'
 assert p.is_visible('#north.newRoute') and not p.locator('.gilding').count()
 assert '1/3 découvertes' in p.text_content('#regionCounts') and '1/3 restaurées' in p.text_content('#regionCounts')
 assert '2 / 13' in p.inner_text('#fragments')
 p.wait_for_function('JSON.parse(state49()).ink?.[1]===1')
 assert p.evaluate('JSON.parse(state49()).ink')=={'1':1}
 p.wait_for_selector('#chronicle[open]')
 tap('#leaveChapter')
 p.wait_for_selector('#chronicle',state='hidden')
 frame('carte413')
 tap('#fragments')
 assert p.locator('#leaves h3').count()==2
 tap('#logbook form button:last-child')
 tap('#north')
 p.wait_for_selector('#chart',state='hidden')
 assert p.locator('.portRing').count()==2
 assert p.is_visible('.complete .portRing') and p.is_visible('.uncharted .portRing')
 tap('[data-island="2"]')
 p.wait_for_selector('#opening')
 assert p.inner_text('#startName')=='Terres inconnues' and 'Rocambre' not in p.inner_text('#archipelago')
 assert not errors,errors
 print('Bilan et saisons OK')
 b.close()
server.shutdown()
