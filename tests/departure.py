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
    if(tour44&&typeof t==="number")moveTour(+(time-end).toFixed(6)-(tour44.elapsed+(tour44.ritual?.age||0)))
    moveLife(0);light()
   }
   paint()
   const rect=cv.getBoundingClientRect()
   const project=(q,r)=>{
    const a=cell(q,r,0),v=new T.Vector3(a.x,0,a.z).project(camera)
    return [rect.left+rect.width*(1+v.x)/2,rect.top+rect.height*(1-v.y)/2].map(n=>Math.round(n))
   }
   return {veins:!!sapUniforms.sapMap.value,roots:islandTree.roots.mesh.visible,tree:islandTree.origin.clone().project(camera).toArray(),age:tour44?.ritual?.age,elapsed:tour44?.elapsed,span:+span.toFixed(2),angle,yaw,solar,rect:[rect.y,rect.height],center:project(0,0),last:project(site.q,site.r),sun:sun.position.toArray(),crest:banks.uniforms.farewell.value.w,birds:departure?.birds.filter(b=>b.root.visible).length,pending:campaign.pending,rem:campaign.game.queue.remaining,flight:!!tour44,end:window.end,grid:grid.visible,banks:banks.uniforms.tide496.value.x,waves:banks.uniforms.waveCount496.value}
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
 end=None
 for t in ['preview','pose',.8,1.9,'before','flight',1.5,2.2,2.95,3.55,4,4.65,5,5.55,6.1,6.5,6.85,7.36,9]:
  state=p.evaluate('t=>stage(t)',t+end if isinstance(t,(int,float)) and end else t)
  if t=='flight':end=state['end']
  print(t,state['veins'],state['roots'],state['span'],flush=True)
  if t=='preview': start=state
  if t==2.95: previous_width=state['span']
  if t in [3.55,4,4.65,5,5.55,6.1,6.5]:
   assert state['span']>previous_width,(t,state['span'],previous_width)
   previous_width=state['span']
  if t in ['pose',.8,1.9,'before','flight']:
   for key in ['center','last','angle','span','sun']:assert start[key]==state[key],(key,state)
   assert state['banks']==1
  if t==1.9:assert 0<state['crest']<1
  if t=='flight':assert state['flight']
  if t==1.5:assert state['banks']==0 and state['birds']==0
  if t==2.95:
   assert max(map(abs,state['tree'][:2]))<.1 and state['elapsed']==0 and state['span']<3
  if t in [2.95,7.36,9]:assert not state['roots'] and not state['veins']
  if t in [3.55,4,4.65,5,5.55,6.1,6.5,6.85]:assert state['roots'] and state['veins']
  if t==6.5:assert state['birds']==4 and state['age']==5
  if t in [3.55,4,4.65,5.55,6.1,6.5,6.85] and not os.getenv('TREE_REGIONS') and os.getenv('CAPTURES','1')!='0':
   p.evaluate('snap()')
   p.screenshot(path='captures/envol498-'+str(t)+'.png')
 p.tap('#leaveFlight')
 assert p.evaluate("!document.querySelector('main').inert && document.querySelector('#final').open && !document.body.matches('.departing,.flying,.airborne')")
 p.tap('#replayFlight')
 replay=p.evaluate('stage(end+2.95)')
 assert replay['flight'] and replay['elapsed']==0 and abs(replay['age']-2.95)<.001
 assert p.evaluate("stage(end+4.15).veins && stage(end+6.6).veins")
 assert not p.evaluate("stage(end+7.5).veins")
 p.evaluate('stage(end+28.01)')
 assert p.evaluate("!document.querySelector('main').inert && document.querySelector('#final').open")
 if os.getenv('TREE_REGIONS'):
  p.tap('#inspectIsland')
  p.tap('#help')
  p.tap('#devMenu')
  for region,num in [('opal','5'),('wind','10')]:
   if region=='wind':p.tap('#devEnd')
   p.select_option('#devRegion',region)
   p.select_option('#devIsland',num)
   p.select_option('#devScene','flight')
   p.tap('#devRun')
   state=p.evaluate('stage(end+2.95)')
   print(region,state,flush=True)
   assert abs(state['age']-2.95)<.001 and max(map(abs,state['tree'][:2]))<.1
   p.evaluate('snap()')
   p.screenshot(path='captures/reveil-'+region+'.png')
   p.tap('#leaveFlight')
   assert p.evaluate("!document.querySelector('main').inert && document.querySelector('#final').open")
 p.tap('#inspectIsland')
 assert p.inner_text('#place')=='Bilan'
 assert not errors,errors[:2]
 print('Cadrage, vague, lumière, envol, interruption et exploration OK')
 b.close()
server.shutdown()
