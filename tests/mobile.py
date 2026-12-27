from pathlib import Path
import os,threading,sys
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
os.chdir(root)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def copyfile(self,source,outputfile):
  # Les navigateurs annulent les transferts audio en fermant une scène.
  try:super().copyfile(source,outputfile)
  except (BrokenPipeError,ConnectionResetError):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url="http://127.0.0.1:%s/"%server.server_port
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'), args=['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 t=b.new_page(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,reduced_motion="reduce")
 errors=[]
 t.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 t.on('pageerror',lambda e: errors.append(str(e)))
 t.on('console',lambda m:errors.append(m.text[:550]) if m.type=='error' else None)
 t.set_default_timeout(120000)
 t.add_init_script('''window.tracks=[];const start=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...args){if(this.buffer?.duration>75)tracks.push(this.buffer.duration);return start.apply(this,args)}
 window.requestAnimationFrame=fn=>{window.frame=fn;return 1}
 window.e=id=>document.getElementById(id)''')
 Path("captures").mkdir(exist_ok=True)
 def checkSize(name):
  dims=t.evaluate('[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight,innerHeight]')
  print(name,dims,errors[:1])
  assert dims[0]==dims[1] and dims[2]==dims[3] and not errors
  t.screenshot(path='captures/'+name+'.png')
 def boot():
  t.goto(url,timeout=140000)
  t.wait_for_function("document.querySelectorAll('.island').length===3",polling=80)
  button('#campaignStart');button('#north')
 def button(sel):
  t.eval_on_selector(sel,"el=>el.click()")
 boot()
 checkSize('carte')
 button('#mapMenu');button('#installGame')
 t.wait_for_function("e('offlineStatus').textContent.includes('Prêt')",polling=100)
 print(t.inner_text('#offlineStatus'))
 button('#installInfo form button')
 t.wait_for_function('!!navigator.serviceWorker.controller',polling=100)
 t.context.set_offline(True)
 boot()
 print('hors connexion', t.evaluate('''async()=>{
 const r=await fetch('./assets/audio/soundtrack/spring.mp3',{headers:{Range:'bytes=12-43'}})
 if(r.status!==206||(await r.arrayBuffer()).byteLength!==32)throw Error('audio hors ligne')
 return r.headers.get('Content-Range')
 }'''))
 button('[data-island="1"]')
 checkSize('debut')
 button('#begin')
 checkSize('tour')
 assert t.is_hidden('#plus') and t.is_hidden('#sites')
 button('#help')
 assert t.is_visible('#plus')
 button('#lighting')
 button('#timeSettings > summary')
 assert t.is_hidden('#plus') and t.is_visible('#settings')
 assert t.is_checked('#cycle') and t.input_value('#dayLength')=='90'
 button('#dark')
 # Le parchemin d’ouverture masque les raccourcis du ciel pendant cinq secondes.
 t.wait_for_selector('#dawn415',state='visible',timeout=12000)
 assert t.is_visible('#playSky')
 checkSize('nuit415')
 button('#dawn415')
 assert 'Arrêter' in t.inner_text('#dawn415')
 button('#dawn415')
 button('#clock')
 t.eval_on_selector('#nightMode415', '''el=>{el.value='auto';el.onchange({target:el})}''')
 assert t.is_checked('#cycle')
 button('#natural')
 assert t.is_checked('#cycle') and t.is_hidden('#dawn415')
 button('#settings form button:last-child')
 # Repérer la pastille ivoire dans la case guidée et jouer au toucher.
 pos=t.evaluate('''()=>{
 const cv=document.querySelector('canvas'),box=cv.getBoundingClientRect()
 const buf=document.createElement('canvas'),ctx=buf.getContext('2d')
 buf.width=cv.width;buf.height=cv.height;ctx.drawImage(cv,0,0)
 const data=ctx.getImageData(0,0,cv.width,cv.height).data
 const count=new Map()
 for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++){
  const i=4*(y*cv.width+x)
  if(data[i]>185&&data[i+1]>152&&data[i+2]<140&&data[i]-data[i+2]>74){
   const key=Math.floor(x/16)+':'+Math.floor(y/16)
   count.set(key,1+(count.get(key)||0))
  }
 }
 const [x,y]=[...count].sort((a,b)=>b[1]-a[1])[0][0].split(':').map(Number)
 return [box.x+(x*16+8)*box.width/cv.width,box.y+(y*16+8)*box.height/cv.height]
}''')
 print('Pointage',pos)
 t.touchscreen.tap(*pos)
 checkSize('apercu')
 assert t.is_hidden('#place') and t.is_hidden('#undo') and t.locator('body.previewing').count()
 t.touchscreen.tap(t.viewport_size['width']/2,t.viewport_size['height']*.28)
 assert not t.locator('body.previewing').count()
 t.evaluate('window.frame(1000)')
 if t.inner_text('#pause')=='Animer':button('#pause')
 # Un geste à deux doigts ne doit pas consommer la tuile. Les deux
 # touchers suivants gardent leur horodatage même en rendu logiciel.
 import time
 session=t.context.new_cdp_session(t)
 def event(kind,points,delay):
  session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=[dict(x=x,y=y,id=i) for i,(x,y) in enumerate(points)],timestamp=start+delay))
 start=time.time()
 event('touchStart',[pos,[pos[0]+22,pos[1]]],0)
 event('touchEnd',[],.06)
 assert not t.locator('body.previewing').count() and '27 graines' in t.inner_text('#reserve')
 start=time.time()
 for n in [0,60]:
  event('touchStart',[pos],n)
  event('touchEnd',[],n+.05)
 t.evaluate('window.frame(1075)')
 checkSize('pose')
 assert '26 graines' in t.inner_text('#reserve')
 t.wait_for_timeout(900)
 t.wait_for_function('tracks.length>0',polling=100)
 print('Musique hors ligne',t.inner_text('#trackTitle'),t.evaluate('tracks'))
 for w,h in [(1280,790),(360,740),(812,393),(393,852)]:
  t.set_viewport_size({'width':w,'height':h})
  t.evaluate("window.dispatchEvent(new Event('resize'))")
  checkSize('tour'+str(w))
 t.eval_on_selector('#hour', "el=>{el.value=16;el.oninput()}")
 button('#home')
 assert 'Reprendre' in t.inner_text('[data-island="1"]')
 boot()
 button('[data-island="1"]')
 assert '26 graines' in t.inner_text('#reserve') and t.inner_text('#clock').startswith('16 h')
 button('#home')
 t.set_viewport_size({'width':1280,'height':790})
 t.evaluate("window.dispatchEvent(new Event('resize'))")
 checkSize('paysage')
 b.close()
server.shutdown()
