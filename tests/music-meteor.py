"""Lecture Web Audio en format tactile. Mesure la sortie du jeu avant, pendant et après une étoile filante."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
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
 p.set_default_timeout(70000)
 script=Path('src/main.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace('ren.render(scene,camera)','void 0')+'''

 window.playScene=(id,scene,sea)=>{
   if(!document.getElementById('devPanel').open)document.getElementById('devMenu').click()
   const select=(name,value)=>{const el=document.getElementById(name);el.value=value;el.dispatchEvent(new Event('change'))}
   select('devRegion',sea)
   select('devIsland',id)
   select('devScene',scene)
   document.getElementById('devRun').click()
   if(document.getElementById('devPanel').open)throw Error(document.getElementById('devError').textContent)
   window.startTime=clock
   return [campaign.id,season,solar,passing?.name]
 }

 window.meterSetup=()=>{
  const analyser=audioCtx.createAnalyser()
  analyser.fftSize=4096
  audioOutput().connect(analyser)
  window.sampleMusic=async t=>{
   clock=startTime+t;light();paint()
   const chunk=new Float32Array(analyser.fftSize)
   let rms=0
   for(let i=0;i<10;i++){
    await new Promise(resolve=>setTimeout(resolve,52))
    analyser.getFloatTimeDomainData(chunk)
    rms=max(rms,Math.sqrt(chunk.reduce((v,s)=>v+s*s,0)/chunk.length))
   }
   return [passing?.opacity>0?passing.name:null,$('trackTitle').textContent,rms,mixLevels()[themes[season]],audioCtx.state]
  }
  window.pauseContext=()=>audioCtx.suspend()
  window.contextState=()=>audioCtx.state
 }
 window.setVolume=(id,value)=>{$(id).value=value;$(id).oninput()}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 ocean=Path('src/campaign/atlas-sea.js').read_text().replace('renderer.render(scene,camera)','void 0')
 p.route('**/src/campaign/atlas-sea.js',lambda route:route.fulfill(content_type='application/javascript',body=ocean))
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{for(let i=0;i<2;i++)document.getElementById('skipLogo')?.click()})")


 p.add_init_script('''
 window.tracks=[]
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(t,offset){
  if(this.buffer?.duration>75&&!this.loop){
   window.tracks.push({node:this,offset})
   // Limiter la première lecture pour exercer la fin naturelle sans attendre deux minutes.
   if(window.tracks.length===1)return start.call(this,t,offset,10)
  }
  return start.apply(this,arguments)
 }
 ''')
 p.goto(url)
 p.wait_for_function('window.playScene!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 p.keyboard.press('Shift')
 p.evaluate("setVolume('ambience',0);setVolume('effectsVolume',0)")
 assert p.evaluate("playScene(1,'meteor','north')")==[1,1,23,'meteor']
 p.evaluate('meterSetup()')
 p.wait_for_function('tracks.length===1')
 p.wait_for_timeout(1750)
 before,during,after=[p.evaluate('sampleMusic('+str(t)+')') for t in (0,1.8,5)]
 print(before,during,after,flush=True)
 assert not before[0] and during[0]=='meteor' and not after[0]
 assert all(r[1]==before[1] and r[2]>.0001 and r[3]==before[3] and r[4]=='running' for r in (before,during,after))
 assert p.evaluate('tracks.length')==1
 p.wait_for_function("document.getElementById('trackTitle').textContent==='Pause musicale'",timeout=15000)
 print('Fin naturelle',flush=True)
 p.wait_for_function('tracks.length===2',timeout=10500)
 p.wait_for_timeout(1800)
 replay=p.evaluate('sampleMusic(8)')
 assert replay[2]>.0001 and replay[1]!=before[1],replay
 print('Reprise musicale',replay,flush=True)
 p.evaluate('pauseContext()')
 p.wait_for_function("contextState()==='running'",timeout=3500)
 assert p.evaluate('sampleMusic(9)')[2]>.0001
 assert p.evaluate('tracks.length')==2
 print('Reprise après suspension Web Audio sans nouveau toucher ni redémarrage du titre',flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
