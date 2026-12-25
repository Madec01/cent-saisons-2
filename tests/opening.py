"""Ouverture en cache chaud, passage manuel et réduction des animations."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%s/'%server.server_port
# Un moteur instantané permet de tester le cas où l'écran était imperceptible.
stub="""window.started=performance.now()
for (const detail of ['a','b','c','d']) document.dispatchEvent(new CustomEvent('island-load',{detail}))
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for mode,(w,h) in [('normal',(393,852)),('skip',(812,393)),('reduce',(360,740)),('error',(393,852))]:
  p=b.new_page(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,service_workers='block',
   reduced_motion='reduce' if mode=='reduce' else 'no-preference')
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.route('**/src/main.js',lambda r:r.fulfill(content_type='application/javascript',
    body='throw Error("test")' if mode=='error' else stub))
  p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{
   const element=document.getElementById('prologue')
   if(element.classList.contains('loading')) window.crossingStart=performance.now()
   new MutationObserver(()=>{
    if(element.classList.contains('loading')) window.crossingStart??=performance.now()
    if(element.classList.contains('away')) window.endTime??=performance.now()
   }).observe(element,{attributes:true,attributeFilter:['class']})
  })""")
  p.add_init_script('''window.media=[]
   window.Audio=class extends Audio{constructor(url){super(url);media.push(this)}}''')
  p.goto(url)
  if mode=='normal':
   p.wait_for_function('document.getElementById("dawn").currentTime>0')
   p.touchscreen.tap(22,120)
   p.wait_for_function('media.slice(0,2).every(t=>!t.paused && t.currentTime>0)')

  if mode in ('normal','reduce'):
   p.wait_for_selector('#crossing')
   assert p.evaluate('crossingStart>=6970 && document.querySelector("#voyage").inert')
   p.wait_for_function("getComputedStyle(document.querySelector('.emblem')).opacity==='0'")
   p.wait_for_function('document.getElementById("bootBar")?.value===100')
   p.wait_for_selector('#prologue',state='detached')
   assert p.evaluate('endTime-crossingStart>=7970 && performance.now()-endTime>=1950')
  elif mode=='skip':
   p.tap('#skipLogo')
   p.wait_for_selector('#crossing')
   assert p.evaluate('document.querySelector("#voyage").inert')
   p.tap('#skipLogo')
   p.wait_for_selector('#prologue',state='detached',timeout=2000)
  else:
   p.wait_for_selector('#prologue.failed')
   assert p.inner_text('#skipLogo')=='Réessayer'
  if mode=='normal':
   assert p.evaluate('!media[2].paused && media[2].currentTime>8')
   p.evaluate('document.getElementById("voyage").dataset.view="world"')
   p.wait_for_function('media.every(t=>t.paused)',timeout=3000)
  if mode!='error':
   assert p.evaluate('window.started && !document.querySelector("#voyage").inert && !document.querySelector("main").inert')
  assert not errors,errors
  print(mode,'OK')
  p.close()
 b.close()
server.shutdown()
