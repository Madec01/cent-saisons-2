"""Conte, inventaire et relecture dans le livre de Brindelune, reprise et souvenir, avec WebGL."""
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
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.touchRelic=()=>{
  const pos=relicViews[0].position.clone().project(camera),rect=cv.getBoundingClientRect()
  return [rect.left+rect.width*(1+pos.x)/2,rect.top+rect.height*(1-pos.y)/2]
 }
 window.lastScene=async()=>{
  const {moves}=await import('../tests/route.mjs')
  for(const [q,r] of moves.slice(campaign.game.placements))campaign.place(q,r)
  syncCampaign(true)
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {moves}=await import('./tests/route.mjs')
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1)
  for(const [q,r] of moves.slice(0,18))c.place(q,r)
 }""")
 def shot(name):
  assert not errors,errors
  assert p.evaluate("e=>e.scrollWidth<=e.clientWidth",p.query_selector('#tale') if p.is_visible('#tale') else p.query_selector('html'))
  p.screenshot(path='captures/'+name+'.png')
  print(name,flush=True)
 p.goto(url)
 p.tap('[data-island="1"]')
 p.wait_for_function('document.querySelector("#storyCount").textContent==="4/5"')
 p.evaluate('snapshot()')
 shot('ile48')
 p.tap('#storyButton')
 shot('livre48')
 assert p.locator('.sealed').count()==1
 p.tap('.taleTabs button:nth-child(2)')
 shot('objets48')
 for i in range(3):
  p.locator('.taleRow').nth(i).tap()
  shot('objet48-'+str(i))
  p.tap('#contents')
 p.tap('.taleTabs button:nth-child(3)')
 shot('fins48')
 assert p.locator('.sealed').count()==4
 p.tap('#taleClose')
 p.tap('#grid')
 p.touchscreen.tap(*p.evaluate('touchRelic()'))
 assert p.locator('#tale').is_visible()
 assert 'éternue' in p.inner_text('.reading h2')
 p.tap('#taleClose')
 p.evaluate('lastScene()')
 p.tap('#settle')
 p.tap('#readEnding')
 shot('fin48')
 p.tap('.reading .primary')
 assert 'reprise' in p.inner_text('.reading h2')
 p.tap('#taleClose')
 p.tap('#inspectIsland')
 p.tap('#home')
 p.tap('#mapBook')
 p.locator('.taleRow').first.tap()
 for w,h in [(320,640),(393,852),(740,360)]:
  p.set_viewport_size({'width':w,'height':h})
  shot('chapitre48-'+str(w))
 assert not errors,errors
 b.close()
server.shutdown()
