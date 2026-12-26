"""Scènes de vie et rencontres en vue mobile, par pas de temps reproductibles."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path("captures").mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
ThreadingHTTPServer.request_queue_size=128
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='no-preference',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''

 // Rejouer exactement la même image, avec et sans les surfaces tactiles
 // invisibles. Aucun pixel de la mer ne doit changer au-dessus des cases.
 window.checkAurora=()=>{
   shown=true;span=16;yaw=.15
   guides();ui()
   window.takeShot=true;paint();window.takeShot=false
   const gl=ren.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
   function pixels(){
    const data=new Uint8Array(w*h*4)
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,data)
    return data
   }
   const before=pixels(),faces=targets.filter(m=>m.material.opacity===0)
   for(const m of faces)m.visible=false
   ren.render(scene,camera)
   const after=pixels()
   for(const m of faces)m.visible=true
   return [faces.length,before.some((x,i)=>x!==after[i]),sea.material.uniforms.passage.value.x]
 }
 window.playScene=(id,scene,sea)=>{
   if(!document.getElementById('devPanel').open)document.getElementById('devMenu').click()
   const select=(name,value)=>{const el=document.getElementById(name);el.value=value;el.dispatchEvent(new Event('change'))}
   select('devRegion',sea)
   select('devIsland',id)
   select('devScene',scene)
   document.getElementById('devRun').click()
   if(document.getElementById('devPanel').open)throw Error(document.getElementById('devError').textContent)
   window.startTime=clock
   return [campaign.id,season,solar,passing?.name,follow?.title,views.map(v=>v.title).filter(s=>/veillée|hameaux|héron|biche|épervier|fleuries/.test(s)),fires.length]
 }
 window.sample=(t,render,target)=>{
   clock=startTime+t;grainTime.value=clock
   if(target){
    const view=views.find(v=>v.title.includes(target))
    if(view){follow=view;span=view.size;yaw=view.yaw}
   }
   moveLife(.01);light()
   window.takeShot=render;paint();window.takeShot=false
   let nodes=0
   theatre.traverse(m=>{
    if(!m.matrixWorld.elements.every(Number.isFinite))throw Error('Matrice invalide '+m.name)
    if(m.isInstancedMesh&&(!m.instanceMatrix.array.every(Number.isFinite)||m.count>m.instanceMatrix.count))throw Error('Lot invalide '+m.name)
    nodes++
   })
   const visible=name=>!!scene.getObjectByName(name)?.visible
   return [passing?.name,sea.material.uniforms.passage.value.w>0,visible('Vol migratoire'),visible('Baleineau'),follow?.title,nodes,ren.info.render.calls]
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{for(let i=0;i<2;i++)document.getElementById('skipLogo')?.click()})")

 p.goto(url)
 p.wait_for_function('window.playScene!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 def run(n,name):
  sea='north' if n<4 else 'opal' if n<8 else 'wind'
  state=p.evaluate('([n,name,sea])=>playScene(n,name,sea)',[n,name,sea])
  print(n,name,state,flush=True)
  assert state[0]==n
  return state
 def sample(t,title='',target=''):
  result=p.evaluate('([t,r,v])=>sample(t,r,v)',[t,bool(title),target])
  if title:
   p.locator('canvas').first.screenshot(path='captures/life-'+title+'.png')
  print(result,flush=True)
  assert not errors,errors[:2]
  return result
 for name,t in [('calf',4),('migration',8),('aurora',8),('rainbow',5),('meteor',1.8),('evening',2)]:
  state=run(1,name)
  shot=sample(t,name if os.getenv('RENDER') else '')
  if name=='evening':assert shot[4]=='La veillée des histoires'
  else:
   assert shot[0]==name
   assert shot[{'migration':2,'calf':3}.get(name,1)]
  if name=='aurora':
   faces,changed,mode=p.evaluate('checkAurora()')
   assert faces>0 and not changed and mode==2,(faces,changed,mode)
   if os.getenv('RENDER'):sample(8,'aurore-plateau')
  if name!='evening':
   end=sample(28)
   assert not end[0] and not end[1]
 for n in range(2,13):
  state=run(n,'evening')
  if n==2:
   assert {'Échanges entre hameaux','Le héron des rives','La pêche à l’épervier','La biche vient boire','Les maisons fleuries'}<=set(state[5]),state
  assert sample(3)[4]=='La veillée des histoires',state
 assert not errors,errors[:2]
 b.close()
server.shutdown()
