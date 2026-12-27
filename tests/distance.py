"""Coût géométrique de Célestève à cadrage constant, sur mobile simulé."""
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
window.islandTrial=(id,n)=>{
 if(!$('devPanel').open)$('devMenu').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'))}
 choose('devRegion',id<=3?'north':id<=7?'opal':'wind');choose('devIsland',id);choose('devScene',n===60?'result':'turn')
 choose('devTurn',n)
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game.placements,campaign.target?.[0]]
}
window.compare=mode=>{
 requested34=mode;quality34(mode);window.takeShot=true
 paint();window.takeShot=false
 const {triangles,calls}=ren.info.render
 return {turn:campaign.game.placements,pixels:cv.width/span,triangles,calls}
}
window.closeUp=()=>{
 span=2;paint()
 const models=world.children.filter(o=>o.isInstancedMesh&&lib[o.name])
 return models.length>0&&models.every(o=>o.geometry===lib[o.name])
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.islandTrial!==undefined')
 for turn in [42,60]:
  assert p.evaluate('n=>islandTrial(12,n)',turn)[:2]==[12,turn]
  results={}
  for mode in ['normal','lean']:
   data=p.evaluate('compare',mode)
   print(mode,data,flush=True)
   results[mode]=data
   if os.getenv('CAPTURES')=='1':p.screenshot(path=f'captures/celesteve-{turn}-{mode}.png')
   assert not errors,errors[:2]
  assert results['normal']['pixels']==results['lean']['pixels']
  assert 0<results['lean']['triangles']<.9*results['normal']['triangles']
  assert p.evaluate('closeUp()')
 b.close()
srv.shutdown()
