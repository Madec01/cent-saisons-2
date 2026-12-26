"""Repartir à zéro dans un profil de test isolé, sans toucher aux réglages."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading,json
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
 p.on('pageerror',lambda e:(errors.append(str(e)),print(e,flush=True)))
 p.set_default_timeout(90000)
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','void 0')
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {moves}=await import('./tests/route.mjs')
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1)
  for(const [q,r] of moves)c.place(q,r)
  if(c.pending)c.finish()
  c.open(2);c.place(0,1)
  c.open(1)
  for(const [q,r] of moves.slice(0,7))c.place(q,r)
  localStorage.setItem('cent-saisons-2.lab.vol31music','19')
 }""")
 def saved():
  return p.evaluate("JSON.parse(localStorage.getItem('cent-saisons-2.campaign.v1'))")
 def shot(name):
  assert not errors,errors
  assert p.evaluate("Array.from(document.querySelectorAll('dialog[open]')).every(d=>d.scrollWidth<=d.clientWidth)")
  p.screenshot(path='captures/'+name+'.png')
  print(name,flush=True)
 tap=p.tap
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 before=saved()
 tap('[data-island="1"]')
 tap('#help')
 shot('menu482')
 tap('#restartIsland')
 assert '7 poses' in p.inner_text('#resetDetail')
 shot('island482')
 tap('#cancelReset')
 assert p.is_visible('#islandMenu') and saved()==dict(before,port=1)
 tap('#restartIsland')
 tap('#applyReset')
 assert '27 graines' in p.inner_text('#reserve')
 new=saved()
 assert not new['runs']['1']['moves'] and new['runs']['2']==before['runs']['2']
 for key in ['best','memories','stars','book','plays','seeds','discovered']:assert new[key]==before[key]
 tap('#help')
 tap('#resetFromMenu')
 shot('clear482')
 with p.expect_download() as downloading:tap('#exportBeforeReset')
 copy=json.loads(downloading.value.path().read_text())
 assert copy==new
 tap('#cancelReset')
 assert saved()==new
 p.set_viewport_size({'width':740,'height':360})
 shot('horizontal482')
 tap('#resetFromMenu')
 tap('#applyReset')
 assert p.is_visible('#voyage') and p.is_hidden('#mapBook')
 assert p.locator('.island:disabled').count()==2
 assert p.evaluate("localStorage.getItem('cent-saisons-2.lab.vol31music')")=='19'
 p.reload()
 p.tap('#campaignStart');p.tap('#north')
 p.wait_for_selector('.island')
 assert p.locator('.island:disabled').count()==2
 cleared=saved()
 assert cleared['book']['count']==0 and not any(cleared[k] for k in ['runs','best','memories','stars','plays','seeds','discovered'])
 p.set_viewport_size({'width':320,'height':640})
 tap('#mapMenu');tap('#backup')
 shot('saves482')
 p.once('dialog',lambda dialog:dialog.accept())
 p.set_input_files('#loadfile',{'name':'avant.json','mimeType':'application/json','buffer':json.dumps(copy).encode()})
 p.wait_for_function("document.querySelector('#saveResult').textContent.includes('restaurée')")
 assert saved()==new
 tap('#resetGame')
 tap('#applyReset')
 assert saved()==cleared
 tap('#north')
 tap('[data-island="1"]')
 tap('#begin')
 assert p.is_visible('#skip') and p.inner_text('#storyCount')=='1/5'
 assert not errors,errors
 print('Annulation, export, reprise, effacement, import et guide OK',flush=True)
 b.close()
server.shutdown()
