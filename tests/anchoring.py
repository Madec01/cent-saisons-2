"""Dernière pose et envol dans le moteur WebGL, par pas de temps reproductibles."""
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
 window.stage=t=>{
   if(t==="preview"){
    const {q,r}=board.legalCells()[3]
    ghost=cell(q,r,choice);refreshPreview();clock+=.8;window.site={q,r}
   }else if(t==="pose"){
    submitCampaign();window.land=clock;window.end=drop.start-clock+drop.duration
   }else if(t==="before"||t==="flight"||typeof t==="number"){
    const time=t==="before"?end-.001:t==="flight"?end+.001:t
    clock=window.land+time;grainTime.value=clock
    if(drop)tickPose()
    if(tour44&&typeof t==="number")moveTour(time-end-tour44.elapsed-(tour44.ritual?.age||0))
    moveLife(0);light()
   }
   paint()
   const rect=cv.getBoundingClientRect()
   const project=(q,r)=>{
    const a=cell(q,r,0),v=new T.Vector3(a.x,0,a.z).project(camera)
    return [rect.left+rect.width*(1+v.x)/2,rect.top+rect.height*(1-v.y)/2].map(n=>Math.round(n))
   }
   return {wood:!!drop?.roots?.mesh.visible,sound:!!bank.roots||!!drop?.sounds.some(s=>s.name==="roots"),sites:islandTree.sites,roots:islandTree.roots.mesh.visible,tree:islandTree.origin.clone().project(camera).toArray(),age:tour44?.ritual?.age,elapsed:tour44?.elapsed,span:+span.toFixed(2),angle,yaw,solar,rect:[rect.y,rect.height],center:project(0,0),last:project(site.q,site.r),sun:sun.position.toArray(),crest:banks.uniforms.farewell.value.w,birds:departure?.birds.filter(b=>b.root.visible).length,pending:campaign.pending,rem:campaign.game.queue.remaining,flight:!!tour44,end:window.end,grid:grid.visible,banks:banks.uniforms.tide496.value.x,waves:banks.uniforms.waveCount496.value}
 }
 window.snap=()=>{window.takeShot=true;paint();window.takeShot=false}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{for(let i=0;i<2;i++)document.getElementById('skipLogo')?.click()})")
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign();c.open(1);c.skip()
  for(let i=0;i<26;i++){const {q,r}=c.game.board.legalCells()[3];c.place(q,r)}
  c.run.hour=17.5;c.save()
 }""")
 p.goto(url)
 p.wait_for_selector("#prologue",state="detached")
 p.tap('#continueGame')
 p.wait_for_selector('#seaMist',state='hidden')
 for t in ['preview','pose',.4,.78,1.18,1.72,2.25]:
  state=p.evaluate('t=>stage(t)',t)
  print(t,state['wood'],state['sound'],state['span'],state['last'],flush=True)
  assert not state['sound']
  assert 0<len(state['sites'])<=5
  if t==.4:assert not state['wood']
  if t in [.78,1.18,1.72]:
   assert state['wood']
   p.evaluate('snap()')
   p.screenshot(path='captures/racines-'+str(t)+'.png')
  if t==2.25:assert not state['wood']
 assert not errors,errors[:2]
 b.close()
server.shutdown()
