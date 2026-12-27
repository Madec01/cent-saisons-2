"""Ouverture en cache chaud, passage manuel et réduction des animations."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 # Simuler les lectures partielles de Pages et du cache pour avancer dans le morceau.
 def do_GET(self):
  if self.path.endswith('/matin.mp3') and 'Range' in self.headers:
   data=Path('assets/studio/matin.mp3').read_bytes()
   start,end=self.headers['Range'].removeprefix('bytes=').split('-')
   first,last=int(start),min(int(end or len(data)-1),len(data)-1)
   self.send_response(206)
   self.send_header('Content-Type','audio/mpeg')
   self.send_header('Accept-Ranges','bytes')
   self.send_header('Content-Range',f'bytes {first}-{last}/{len(data)}')
   self.send_header('Content-Length',str(last-first+1))
   self.end_headers()
   try:self.wfile.write(data[first:last+1])
   except (ConnectionResetError,BrokenPipeError):pass
   return
  try:super().do_GET()
  except (BrokenPipeError,ConnectionResetError):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%s/'%server.server_port
# Un moteur instantané permet de tester le cas où l'écran était imperceptible.
stub="""import {opening} from './campaign/opening.js'
await opening.beforeGraphics
window.started=performance.now()
for (const detail of ['a','b','c','d']) document.dispatchEvent(new CustomEvent('island-load',{detail}))
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode,(w,h) in [('warm',(360,740)),('normal',(393,852)),('skip',(812,393)),('early',(360,740)),('reduce',(360,740)),('error',(393,852))]:
  p=b.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,service_workers='block',
   reduced_motion='reduce' if mode=='reduce' else 'no-preference')
  if os.getenv('ONLY') and mode!=os.environ['ONLY']:p.close();continue
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/src/main.js',lambda r:r.fulfill(content_type='application/javascript',
    body='throw Error("test")' if mode=='error' else stub))
  p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{
   const element=document.getElementById('prologue')
   window.bootTime=performance.now()
   new MutationObserver(()=>{if(!element.isConnected)window.menuTime??=performance.now()})
    .observe(document.body,{childList:true})
   if(element.classList.contains('loading')) window.crossingStart=performance.now()
   new MutationObserver(()=>{
    if(element.classList.contains('loading')) window.crossingStart??=performance.now()
    if(element.classList.contains('away')) window.endTime??=performance.now()
   }).observe(element,{attributes:true,attributeFilter:['class']})
  })""")
  p.add_init_script('''window.media=[]
   window.Audio=class extends Audio{constructor(url){super(url);media.push(this)}}''')
  p.goto(url)
  if mode=='warm':
   p.evaluate('skipLogo.click()')
   p.wait_for_selector('#prologue',state='detached')
   # Une installation antérieure doit aussi rejouer MaDeC après un passage.
   p.evaluate("localStorage.setItem('cent-saisons-2.lab.openingSeen','true')")
   p.reload()
   assert p.is_visible('#headphones') and p.is_hidden('#installOffer')
   assert 'Pour une expérience plus immersive' in p.inner_text('#headphones') and 'casque ou des écouteurs' in p.inner_text('#headphones')
   assert p.evaluate('!dawn.src && media.every(t=>t.paused)')
   p.wait_for_function('dawn.currentTime>0 && !dawn.paused')
   assert p.evaluate("performance.now()-bootTime>=4900 && !document.querySelector('.listening')")
   p.touchscreen.tap(22,120)
   p.wait_for_function('media.slice(0,2).every(t=>!t.paused && t.currentTime>0)')
   p.wait_for_selector('#prologue.signed')
   assert p.evaluate('dawn.currentTime>=4.3 && !window.started')
   p.wait_for_selector('#prologue.loading',timeout=45000)
   p.wait_for_selector('#prologue',state='detached',timeout=25000)
   times=p.evaluate('[crossingStart-bootTime,menuTime-crossingStart]')
   assert times[0]>=13850 and times[1]>=11900,times
  if mode=='normal':
   p.wait_for_function('document.getElementById("dawn").currentTime>0')
   assert p.evaluate('dawn.videoWidth===720 && dawn.videoHeight===1200 && Math.abs(dawn.duration-9)<.02')
   # Un lecteur en retard ne doit pas être coupé par le temps mural.
   p.evaluate('dawn.playbackRate=.75')
   assert p.evaluate("performance.now()-bootTime>=4900 && !document.querySelector('.listening')")
   p.touchscreen.tap(22,120)
   p.wait_for_function('media.slice(0,2).every(t=>!t.paused && t.currentTime>0)')

   p.wait_for_function("document.getElementById('prologue').classList.contains('signed')")
   assert p.evaluate("dawn.currentTime>=4.3 && !dawn.ended && !window.started")
  if mode in ('normal','reduce'):
   p.wait_for_selector('#crossing')
   assert p.evaluate('crossingStart>=13900 && document.querySelector("#voyage").inert')
   p.wait_for_function("getComputedStyle(document.querySelector('.emblem')).opacity==='0'")
   p.wait_for_function('document.getElementById("bootBar")?.value===100')
   if mode=='normal':
    assert p.evaluate('window.started>=crossingStart-30 && crossingStart>10500')
   p.wait_for_selector('#prologue',state='detached')
   assert p.evaluate('endTime-crossingStart>=9970 && performance.now()-endTime>=1950')
  elif mode=='warm':
   # Le passage suivi
   # d'une deuxième lecture ne doit laisser ni minuterie ni doublon sonore.
   p.touchscreen.tap(22,120)
   p.wait_for_function('!media[2].paused')
   p.evaluate('media[2].currentTime=18')
   for i in range(2):
    p.evaluate('replayStudio.click()')
    assert p.is_visible('#headphones')
    if i:
     p.evaluate('''()=>{
      window.sawWave=false
      const watch=new MutationObserver(()=>{
       const layer=document.querySelector('.studioWater')
       if(!layer || layer.querySelectorAll('span').length!==3)return
       const film=dawn.getBoundingClientRect(),water=layer.getBoundingClientRect()
       const effects=layer.getAnimations({subtree:true})
       window.sawWave=['x','y','width','height'].every(k=>Math.abs(film[k]-water[k])<1)
         && effects.length===4 && effects.every(a=>Number(a.effect.getKeyframes().at(-1).opacity)===0)
       watch.disconnect()
      })
      watch.observe(document.querySelector('.emblem'),{childList:true,subtree:true})
     }''')
    p.wait_for_function('dawn.currentTime>0 && media[2].paused')
    if i:
     p.wait_for_selector('#prologue.loading',timeout=45000)
     assert p.evaluate('sawWave')
    p.tap('#skipLogo')
    p.wait_for_selector('#prologue',state='detached')
    p.wait_for_function('!media[2].paused && media[2].currentTime>=18')
   assert not p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")
  elif mode=='early':
   p.evaluate('skipLogo.click()')
   p.wait_for_selector('#prologue',state='detached',timeout=4000)
  elif mode=='skip':
   p.tap('#skipLogo')
   p.wait_for_selector('#prologue',state='detached',timeout=2000)
  else:
   p.wait_for_selector('#prologue.failed')
   assert p.inner_text('#skipLogo')=='Réessayer'
  if mode=='normal':
   assert p.evaluate('!media[2].paused && media[2].currentTime>10')
   assert p.evaluate('Math.abs(media[2].duration-276)<0.1')
   p.evaluate('media[2].currentTime=205')
   p.wait_for_function('media[2].currentTime>205.05')
   p.evaluate('''async()=>{const {opening}=await import('./src/campaign/opening.js')
    opening.preview(true)
    window.previewEnd=()=>opening.preview(false)
   }''')
   assert p.evaluate('media[2].paused')
   p.evaluate('previewEnd()')
   p.wait_for_function('!media[2].paused && media[2].currentTime>205')
   p.evaluate('document.getElementById("voyage").dataset.view="world"')
   p.wait_for_function('media.every(t=>t.paused)',timeout=3000)
   p.evaluate('document.getElementById("voyage").dataset.view="title"')
   p.wait_for_function('!media[2].paused && media[2].currentTime>205')
   p.evaluate('media[2].currentTime=275.75')
   p.wait_for_function('media[2].ended')
   assert p.inner_text('#trackTitle')=='Pause musicale'
   p.touchscreen.tap(22,120)
   assert p.evaluate('media[2].paused')
   p.wait_for_function('!media[2].paused && media[2].currentTime<4',timeout=25000)
  if mode!='error':
   assert p.evaluate('window.started && !document.querySelector("#voyage").inert && !document.querySelector("main").inert')
  assert not errors,errors
  print(mode,'OK')
  p.close()
 b.close()
server.shutdown()
