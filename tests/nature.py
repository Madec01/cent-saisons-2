"""Carnet du naturaliste sur petit écran tactile simulé, sans mesure de performances graphiques."""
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
 p.set_default_timeout(150000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')


  if source=='main':body+='''
window.go=(id,scene,n=0)=>{
 $('devMap').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'));if(el.value!=v)throw Error(k+' '+el.value)}
 choose('devRegion',id<4?'north':id<8?'opal':id<13?'wind':'gorges');choose('devIsland',id);choose('devScene',scene)
 if(scene==='tutorial')choose('devTurn',n)
 $('devHour').value=9
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game?.placements]
}
window.testAlbum=()=>{
 campaign.developer=false;campaign.storage=localStorage;campaign.save()
}
window.testView=()=>({ready:nature.list().filter(r=>r.ready).map(r=>r.sp.id),data:campaign.data.nature,id:campaign.id,score:campaign.game.score})
window.testFrame=()=>{paint();return [cx,cy,cz,span,shown]}
window.restoreTest=()=>{const copy=new Campaign({getItem(){},setItem(){}});copy.import(campaign.export());return copy.data.nature}
window.testOpen=id=>nature.open(id)
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_function('window.go!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 def save(name):
  p.screenshot(path='captures/nature-'+name+'.png')
  print(name,p.evaluate('[...document.querySelectorAll("dialog[open]")].map(x=>x.id)'),flush=True)
 assert p.evaluate("go(2,'tutorial',4)")==[2,4]
 assert p.is_visible('#help.lessonFocus')
 p.tap('#help')
 assert p.is_visible('#animals.lessonChoice')
 p.tap('#animals')
 save('debut')
 # La couverture reste accessible même avec les animations désactivées.
 p.tap('.natBinding')
 assert p.is_visible('.natCover')
 p.tap('.natCover')
 entries=p.locator('.natEntry')
 assert entries.count()>1
 entries.first.tap()
 assert p.is_disabled('[aria-label="Page précédente"]')
 label=p.inner_text('.natPlate .natRubric')
 p.tap('[aria-label="Page suivante"]')
 assert p.inner_text('.natPlate .natRubric')!=label
 p.keyboard.press('ArrowLeft')
 assert p.inner_text('.natPlate .natRubric')==label
 p.tap('.natTop .natBack:not(.natBinding)')
 assert entries.first.is_visible()
 p.tap('.natClose')
 for i in [1,4,8,13]:
  print(p.evaluate(f"go({i},'nature')"),flush=True)
  assert p.is_visible('#naturalist')
  start=p.evaluate('testView()')
  print(start['ready'],flush=True)
  assert start['ready']
  sid=start['ready'][0]
  p.tap('[data-species="'+sid+'"]')
  assert not p.locator('.natArt img').count()
  p.tap('.natPin')
  assert p.evaluate('testView().data.pin.id')==sid
  save('fiche'+str(i))
  p.tap('.natGo')
  p.evaluate('testFrame()')
  p.wait_for_timeout(2000)
  print(p.evaluate('testFrame()'),flush=True)
  save('suivi'+str(i))
  assert p.is_visible('#photo')
  end=p.evaluate('testView()')
  assert end['data']['seen'][sid]==[i] and end['score']==start['score']
  assert p.evaluate('restoreTest().seen')==end['data']['seen']
  p.tap('#photo')
  p.wait_for_timeout(350)
  p.tap('#fieldNote')
  assert p.is_visible('#naturalist')
  assert p.locator('.natPhoto img').count()==1
  assert p.locator('.natArt img').get_attribute('src').endswith('/'+sid+'.webp')
  p.tap('.natClose')
  p.tap('#fieldReturn')
  p.evaluate('testOpen("'+sid+'")')
  assert p.is_visible('.natPhoto')
  p.tap('.natClose')
 p.evaluate("go(1,'nature');testAlbum()")
 p.tap('[data-species="kingfisher"]')
 p.tap('.natGo')
 p.wait_for_timeout(2000)
 p.evaluate('testFrame()')
 p.tap('#photo')
 p.wait_for_selector('#albumHint')
 assert p.evaluate('testView().data.seen.kingfisher[0]')==1
 print('Photo et observation enregistrées',flush=True)
 p.reload()
 p.wait_for_function('window.go!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 p.evaluate('collections.click()')
 p.wait_for_selector('#natureCollection')
 save('collection')
 p.tap('#natureCollection')
 p.tap('[data-species="kingfisher"]')
 p.wait_for_selector('.natPhoto img')
 p.locator('.natArt img').evaluate('image=>image.decode()')
 assert p.inner_text('.natDetail h3')=='Martin-pêcheur'
 p.once('dialog',lambda dialog:dialog.accept())
 p.get_by_text('Délier la photo',exact=True).tap()
 p.wait_for_selector('.natPhoto img',state='detached')
 assert p.is_visible('.natArt img')
 p.tap('.natClose')
 p.tap('#taleClose')
 p.evaluate('openAlbum.click()')
 p.wait_for_selector('#albumGrid img')
 print('Fiche restaurée et photo déliée sans supprimer le fichier local',flush=True)
 assert not errors,errors
 b.close()
