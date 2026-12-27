"""Parcours tactile, horloge déterministe du récit et conservation de la campagne."""
from pathlib import Path
import os,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,s,o):
  try:super().copyfile(s,o)
  except (BrokenPipeError,ConnectionResetError):pass
# Accepter la rafale des bruitages préchargés au premier geste.
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',has_touch=True,is_mobile=True)
 p.set_default_timeout(120000)
 errors=[]
 requests=[]
 p.on('request',lambda r:requests.append(r.url))
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text[:600]) if msg.type=='error' else None)
 p.add_init_script("""window.saveData=()=>localStorage.getItem('cent-saisons-2.campaign.v1')
 document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})
 window.musicCues=[];window.stormCues=[]
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(at,from){
  if(Math.abs(this.buffer.duration-63)<.1)musicCues.push([this.buffer.duration,from])
  if(at>this.context.currentTime+10)stormCues.push(at-this.context.currentTime)
  return start.apply(this,arguments)
 }""")
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','void 0')
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 village=Path('src/campaign/floating-village.js').read_text().replace('renderer.render(scene,camera)','void 0')
 if not os.getenv('PROLOGUE_WEBGL'):p.route('**/src/campaign/floating-village.js',lambda route:route.fulfill(content_type='application/javascript',body=village))
 movie=Path('src/campaign/first-voyage.js').read_text().replace('render(music.position())','render(window.cue??music.position())').replace('render(music.position(),true)','render(window.cue??music.position(),true)')
 p.route('**/src/campaign/first-voyage.js',lambda route:route.fulfill(content_type='application/javascript',body=movie))
 def boot():
  p.goto(url)
  p.wait_for_selector('#prologue',state='detached')
 def cue(t):
  p.evaluate('t=>window.cue=t',t)
  p.wait_for_timeout(330 if os.getenv('PROLOGUE_WEBGL') else 175)
  assert not errors,errors[:2]
 def shot(name):
  if os.getenv('CAPTURES'):
   p.screenshot(path=os.environ['CAPTURES']+'/'+name+'.png')
 boot()
 p.evaluate("localStorage.setItem('vol33narration','100')")
 assert not any(url.endswith('/ancient-oak.js') for url in requests)
 p.tap('#campaignStart')
 p.wait_for_selector('#memoryFilm[open]')
 p.wait_for_function('musicCues.length===2||document.querySelector(".journalLine").textContent')
 assert p.evaluate('musicCues.length===2')
 print('Deux pistes',p.evaluate('musicCues'),flush=True)
 assert p.evaluate('musicCues.every(([,offset])=>offset===0)')
 assert p.locator('#narration').count()==0
 storm=p.evaluate('stormCues.sort((a,b)=>a-b)')
 assert len(storm)==3 and all(abs(t-b)<.1 for t,b in zip(storm,[20.41,23.27,42])),storm
 cue(4)
 p.wait_for_function("document.querySelector('.journalLine').textContent.includes('Chez nous')")
 assert 'Chez nous' in p.inner_text('.journalLine')
 shot('titre')
 p.tap('#holdFilm')
 cue(16)
 assert 'Chez nous' in p.inner_text('.journalLine')
 p.tap('#holdFilm')
 p.wait_for_function("document.querySelector('.journalLine').textContent.includes('Dix ans')")
 assert not p.evaluate('saveData()')
 cue(18);shot('brume')
 cue(23.23);shot('foudre')
 assert 'rocher' in p.inner_text('.journalLine')
 cue(24.67);shot('rocher')
 assert 'Grand Arbre' in p.inner_text('.journalLine')
 p.evaluate("Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))")
 cue(28)
 assert 'Grand Arbre' in p.inner_text('.journalLine')
 p.evaluate("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))")
 p.wait_for_function("document.querySelector('.journalLine').textContent.includes('battait')")
 cue(29);shot('tronc')
 assert any(url.endswith('/ancient-oak.js') for url in requests)
 cue(35);shot('esprit')
 assert 'visage' in p.inner_text('.journalLine')
 assert not p.locator('.manuscript').count()
 cue(38.5);shot('feuille')
 assert 'entendu venir' in p.inner_text('.journalLine')
 assert p.locator('.visionGift use').count()==9
 cue(41.9);shot('offrande')
 assert 'dernières' in p.inner_text('.journalLine')
 cue(42.85);shot('don')
 assert any(u.endswith('/studio/paume.mp3') for u in requests)
 assert not any(u.endswith('/studio/cabine.webp') for u in requests)
 cue(45.8);shot('paumes')
 assert 'arbres du Souvenir' in p.inner_text('.journalLine')
 cue(49.8);shot('racines')
 assert 'racines' in p.inner_text('.journalLine')
 p.set_viewport_size({'width':740,'height':360})
 cue(50);shot('large')
 p.set_viewport_size({'width':360,'height':740})
 cue(54);shot('depart')
 assert 'prairie' in p.inner_text('.journalLine')
 cue(57.5);shot('echo')
 last=p.inner_text('.journalLine')
 assert 'du nord, un écho' in last and 'Deux coups brefs. Un long.' in last
 assert 'Brindelune' not in p.inner_text('#memoryFilm')
 cue(60.5);shot('raccord')
 assert 'Brindelune' not in p.inner_text('#memoryFilm')
 cue(63.3)
 p.wait_for_selector('#north')
 assert 'Brindelune' not in p.inner_text('#voyage')
 assert p.evaluate('JSON.parse(saveData()).prologue')
 saved=p.evaluate('saveData()')
 print('Carte active, campagne vierge',flush=True)
 p.evaluate('window.cue=1')
 boot()
 p.tap('#campaignStart');p.wait_for_selector('#north')
 assert p.is_hidden('#memoryFilm')
 p.tap('#mapMenu');p.tap('#replayFilm');p.tap('#skipFilm')
 assert p.evaluate('saveData()')==saved and p.is_visible('#north')
 p.tap('#mapMenu');p.tap('#readJournal');p.tap('#readFilm')
 p.keyboard.press('Escape')
 assert p.evaluate('saveData()')==saved and p.is_visible('#north')
 p.tap('#mapMenu');p.tap('#devMap');p.select_option('#devScene','prologue');p.tap('#devRun')
 p.wait_for_selector('#memoryFilm[open]')
 p.tap('#skipFilm')
 assert p.evaluate('saveData()')==saved and p.is_visible('#north')
 p.evaluate("localStorage.removeItem('cent-saisons-2.campaign.v1')")
 boot()
 p.tap('#collections');p.tap('#startCollection');p.tap('#skipFilm')
 assert p.evaluate('JSON.parse(saveData()).prologue')
 assert not errors,errors[:2]
 assert not any('cartographe.mp3' in url for url in requests)
 assert all(any(url.endswith('/'+track+'.mp3') for url in requests) for track in ('maree','greement'))
 print('Pause, vision et don des graines, rotation, carte, relectures, dev, collections et passage OK')
 b.close()
server.shutdown()
