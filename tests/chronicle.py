"""Lecture après un relevé, interruption, carnet, relecture et sauvegarde mobile."""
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
 p.set_default_timeout(62000)
 p.add_init_script("""window.saveData=()=>localStorage.getItem('cent-saisons-2.campaign.v1')
 document.addEventListener('DOMContentLoaded',()=>{document.getElementById('skipLogo')?.click();document.getElementById('skipLogo')?.click()})
 window.musicCues=[]
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(at,from,length){
  if(length===26)musicCues.push(this.buffer.duration)
  return start.apply(this,arguments)
 }""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace(call,'void 0')
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 def shot(name):
  p.screenshot(path='captures/chapitre-'+name+'.png')
  print(name,p.evaluate('[chapterPaper.scrollHeight,innerHeight,chapterTitle.innerText,chapterText.querySelectorAll(".legible").length,musicCues]'),flush=True)
 def boot(id):
  p.goto(url+'manifest.webmanifest')
  p.evaluate("""async id=>{
   const {prepare}=await import('./src/campaign/scenarios.js')
   const data=prepare({id,scene:'chart'}).data
   localStorage.setItem('cent-saisons-2.campaign.v1',JSON.stringify(data))
  }""",id)
  p.goto(url)
  p.wait_for_selector('#prologue',state='detached')
  p.tap('#campaignStart')
  p.wait_for_selector('#escale[open]')
  assert not p.is_visible('#chronicle')
  assert p.inner_text('#escaleTitle')=={1:'Les chemins du souvenir',3:'Le Souffle de vie',12:'Les échos de pierre'}[id]
  if id==3:
   p.tap('#escaleNext')
   assert 'coffres' in p.inner_text('#escaleTitle')
   p.tap('#escalePrev')
   p.tap('#escaleSkip')
  else:p.tap('#escaleNext')
  p.wait_for_selector('#chronicle[open]')
  assert p.get_attribute('#chronicle','data-chapter')==str(id)
  assert p.evaluate('JSON.parse(saveData()).ink['+str(id)+']')==1
 boot(1)
 assert p.is_visible('#leaveChapter')
 p.wait_for_selector('#chapterText .legible')
 p.wait_for_function('musicCues.length===1')
 p.wait_for_timeout(2400)
 shot('ouverture')
 p.tap('#chapterArt')
 assert p.locator('#chapterText .legible').count()==3
 p.wait_for_timeout(4500)
 shot('lecture')
 p.set_viewport_size({'width':740,'height':360})
 shot('paysage')
 p.tap('#advanceChapter')
 p.wait_for_selector('#chronicle',state='hidden')
 saved=p.evaluate('saveData()')
 p.set_viewport_size({'width':360,'height':740})
 p.tap('#fragments')
 p.tap('.reread')
 p.wait_for_selector('#chronicle[open]')
 p.tap('#leaveChapter')
 p.wait_for_selector('#chronicle',state='hidden')
 assert p.is_visible('#logbook')
 p.tap('#logbook form button:last-child')
 p.tap('#mapScale')
 p.tap('#campaignStart')
 p.wait_for_timeout(4400)
 assert p.is_hidden('#escale') and p.is_hidden('#chronicle') and saved==p.evaluate('saveData()')
 p.emulate_media(reduced_motion='reduce')
 boot(3)
 p.tap('#advanceChapter')
 boot(12)
 assert p.locator('#chapterText .legible').count()==3
 shot('coeur')
 p.tap('#advanceChapter')
 p.tap('#fragments')
 assert p.locator('.reread').count()==12
 for i in [3,7,10,11]:
  p.tap('.reread >> nth='+str(i-1))
  assert p.get_attribute('#chronicle','data-chapter')==str(i)
  shot('relecture'+str(i))
  p.tap('#advanceChapter')
 p.tap('#logbook form button:last-child')
 assert not errors,errors[:2]
 b.close()
srv.shutdown()
print('Tracé, lecture, retour au journal, texte immédiat et absence de doublons OK')
