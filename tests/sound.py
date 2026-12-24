"""Vérification sonore Web Audio en campagne, sur un écran tactile simulé."""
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
 p.set_default_timeout(120000)
 # Mesurer le signal, même quand les animations sont réduites et la musique est coupée.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','void 0')+'''
 window.stageSound=()=>{
  autoSun=false
  $('weather').value='clear'
  for(const [q,r] of [[1,0],[2,0],[-1,0],[-1,1],[1,-1]])campaign.place(q,r)
  syncCampaign(false);fit()
  $('music').value=0;$('music').oninput()
  solar=12;light();clock=44
  const meter=audioCtx.createAnalyser()
  meter.fftSize=4096
  audioOutput().connect(meter)
  window.rms=async()=>{
   let peak=0
   const samples=new Float32Array(meter.fftSize)
   for(let i=0;i<30;i++){
    await new Promise(resolve=>setTimeout(resolve,45))
    meter.getFloatTimeDomainData(samples)
    peak=max(peak,Math.sqrt(samples.reduce((v,x)=>v+x*x,0)/samples.length))
   }
   return peak
  }
  window.changeWater=moves=>{
   for(const [q,r] of moves)if(!campaign.place(q,r))throw Error('Pose de test refusée')
   syncCampaign(false)
   return waterMap.get('1,-1').kind
  }
  window.setClock=seconds=>clock=seconds
  window.listenAt=(q,r,width)=>{
   const t=cell(q,r,0)
   cx=t.x;cz=t.z
   zoom(width/span)
   return mixLevels()
  }
  return audioCtx.state
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 module=Path('src/campaign/soundscape.js').read_text().replace('const tracks=new Map()', 'const tracks=window.tracksAudio=new Map()')
 p.route('**/src/campaign/soundscape.js',lambda route:route.fulfill(content_type='application/javascript',body=module))
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 p.tap('[data-island="1"]')
 p.tap('#begin')
 assert p.evaluate('stageSound()')=='running'
 p.wait_for_timeout(6000)
 def check(q,r,name):
  mix=p.evaluate(f'listenAt({q},{r},3)')
  assert .045<mix[name]<.135,(name,mix)
  if name=='lake':assert mix['stream']==mix['sea']==0,mix
  if name=='stream':assert mix['lake']==0,mix
  p.wait_for_function('!!tracksAudio.get("'+name+'")?.node',timeout=30000)
  p.wait_for_timeout(400)
  peak=p.evaluate('rms()')
  print(name,mix[name],peak,flush=True)
  assert peak>.001 and peak<.065,(name,peak)
 check(0,0,'village')
 # Prendre du recul sans attendre le silence périodique de la vue générale.
 before,after=p.evaluate('''async()=>{
  setClock(12) // Brise seule, pour mesurer ensuite le début du chant en forêt.
  const v=tracksAudio.get('village').gain.gain
  const loud=v.value
  listenAt(0,0,9)
  await new Promise(resolve=>setTimeout(resolve,220))
  return [loud,v.value]
 }''')
 print('Gain du hameau au recul',before,after)
 assert before>.06 and after<before*.05
 p.wait_for_timeout(160)
 assert p.evaluate('!tracksAudio.get("village").node')
 p.wait_for_function('!!tracksAudio.get("wind")?.node')
 assert p.evaluate('rms()')>.0001
 p.evaluate('setClock(44)')
 check(2,0,'birds')
 p.eval_on_selector('#hour','el=>{el.value=23;el.oninput()}')
 check(2,0,'crickets')
 p.eval_on_selector('#hour','el=>{el.value=12;el.oninput()}')
 check(1,-1,'lake')
 check(2,-1,'wind')
 check(-4,-4,'sea')
 assert p.evaluate('Array.from(tracksAudio.values()).filter(s=>s.node).length')==1
 def quiet():
  p.wait_for_timeout(1000)
  assert p.evaluate('rms()')<.0001
  assert p.evaluate('Array.from(tracksAudio.values()).every(s=>!s.node)')
 p.evaluate('listenAt(0,0,24)')
 quiet()
 check(0,0,'village')
 p.eval_on_selector('#ambience','el=>{el.value=0;el.oninput()}')
 quiet()
 p.eval_on_selector('#ambience','el=>{el.value=23;el.oninput()}')
 check(0,0,'village')
 assert p.evaluate('changeWater([[0,1],[1,1],[-2,1],[-2,2],[-1,2],[2,-2],[-2,0],[0,-1]])')=='river'
 check(1,-1,'stream')
 assert p.evaluate('changeWater([[0,-2],[3,-2],[-1,-1],[-1,-2],[1,-2]])')=='mountainLake'
 # Au passage en hiver le lac de montagne est gelé.
 frozen=p.evaluate('listenAt(1,-1,3)')
 assert frozen['lake']==frozen['stream']==0,frozen
 p.wait_for_timeout(1000)
 assert p.evaluate('!tracksAudio.get("stream")?.node')
 p.tap('#pause')
 p.tap('#pause')
 quiet()
 assert not errors,errors[:2]
 print('Lecture, déplacements, recul, pause et curseur muet OK')
 b.close()
server.shutdown()
