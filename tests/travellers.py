"""Graines voyageuses et album sur petit écran tactile simulé, sans mesure de performances graphiques."""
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
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True,reduced_motion='reduce',permissions=['clipboard-write','clipboard-read'])
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(60000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')


  if source=='main':body+='''
window.go=(id,scene,n=0)=>{
 $('devMap').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'));if(el.value!=v)throw Error(k+' '+el.value)}
 choose('devRegion','gorges');choose('devIsland',id);choose('devScene',scene)
 if(scene==='tutorial')choose('devTurn',n)
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game?.placements]
}
window.visit=()=>{
 const el=$('devMap')
 el.click()
 const set=(key,v)=>{$(key).value=v;$(key).dispatchEvent(new Event('change'))}
 set('devRegion','north');set('devIsland',1);set('devScene','seeds')
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 hideTreeNotice();chapterUI.clearNews();finishLanding();paint()
 window.c=campaign
 window.tool=travelTools
 window.faune=()=>nature.list().filter(r=>r.sp.seed&&r.here&&r.checks[0].ok).length
}
window.findPlace=()=>{
 const t=tool.points[0],a=atCell(t)
 const v=new T.Vector3(a.x,.14,a.z).project(camera)
 return [innerWidth*(1+v.x)/2,innerHeight*(1-v.y)/2]
}
window.mapTrial=()=>showMap(false)
window.proof=()=>campaign.book.lock.open
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_function('window.go!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 def save(name):
  p.screenshot(path='captures/gorges-'+name+'.png')
  print(name,p.evaluate('[...document.querySelectorAll("dialog[open]")].map(x=>x.id)'),flush=True)
 p.evaluate('visit()')
 p.wait_for_selector('#travellerSheet')
 save('graines')
 assert p.evaluate('travellerHelp.open')
 for k in [1,2,3]:
  p.tap('.seedForms:nth-child('+str(k)+') button')
  point=p.evaluate('findPlace()')
  assert not p.is_visible('#wonderNotice')
  assert p.evaluate("([x,y])=>document.elementFromPoint(x,y).tagName==='CANVAS'",point)
  p.touchscreen.tap(*point)
  assert p.evaluate('!!tool.preview')
  assert p.evaluate('faune()')==k-1
  if os.getenv('RENDER'):p.evaluate('window.takeShot=true')
  p.touchscreen.tap(*point)
  p.evaluate('window.takeShot=false')
  save(f'pose{k}')
  assert p.evaluate('faune()')==k
  assert p.evaluate('!tool.preview && c.data.travellers.sites[1].length')==k
  p.tap('#travellerCompare')
  assert p.evaluate('tool.visible().length')==0
  assert p.evaluate('faune()')==0
  p.tap('#travellerCompare')
  assert p.evaluate('tool.visible().length')==k
  p.tap('#travellerChoose')
 p.tap('#travellerList>button:last-child')
 point=p.evaluate('findPlace()')
 p.touchscreen.tap(*point)
 p.touchscreen.tap(*point)
 assert p.evaluate('c.data.travellers.sites[1].length')==2
 p.tap('#travellerDone')
 assert p.evaluate('faune()')==2
 print('Retrait OK',flush=True)
 p.evaluate('window.takeShot=true')
 with p.expect_download() as download:
  p.tap('#photo')
 assert download.value.suggested_filename.endswith('.png')
 p.evaluate('window.takeShot=false')
 p.wait_for_selector('#albumHint')
 print('Photo OK',flush=True)
 p.evaluate('mapTrial()')
 p.tap('#greatTreeEntry')
 save('dessin')
 p.tap('#greatTree button')
 p.evaluate('openAlbum.click()')
 p.wait_for_selector('#albumGrid img')
 save('album')
 assert p.evaluate('''async()=>{
  const img=albumGrid.querySelector('img')
  await img.decode()
  const ctx=document.createElement('canvas').getContext('2d')
  ctx.drawImage(img,0,0,30,30)
  const pixels=ctx.getImageData(0,0,30,30).data
  return pixels.some((v,i)=>i%4!==3&&v>30)
 }''')
 p.tap('#albumGrid button')
 p.tap('#albumGrid button')
 p.wait_for_selector('#albumGrid img',state='detached')
 p.tap('#photoAlbum form button')
 p.tap('#north')
 p.wait_for_selector('#voyage[data-view=region]')
 p.locator('.escale .memory').first.tap()
 p.tap('#visitOriginal')
 assert p.evaluate('tool.visible().length')==0
 p.evaluate('mapTrial()')
 p.tap('#north')
 p.locator('.escale .memory').first.tap()
 p.tap('#visitGarden')
 assert p.is_visible('#travellerSheet')
 assert p.evaluate('tool.visible().length')==2
 assert not errors,errors
 b.close()
 print('Souvenir, croissance, comparaison, retrait et album OK')
