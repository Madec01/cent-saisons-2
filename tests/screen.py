"""Affichage et maintien de l’écran, édition installée et navigateur tactile."""
import json,os,threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
assert json.loads(Path('manifest.webmanifest').read_text())['display']=='fullscreen'
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 def page(script):
  p=b.new_page(viewport={'width':360,'height':740},service_workers='block',is_mobile=True,has_touch=True)
  p.set_default_timeout(10000)
  p.on('pageerror',lambda err:errors.append(str(err)))
  p.add_init_script(script)
  # Garder le vrai menu et le module d’installation sans charger le monde 3D.
  p.route('**/src/campaign/prologue.js',lambda route:route.fulfill(content_type='application/javascript',body="""
   document.getElementById('prologue').remove()
   document.getElementById('mapHud').hidden=true
   document.getElementById('titleSettings').onclick=()=>document.getElementById('settings').showModal()
  """))
  p.goto(url)
  return p
 errors=[]
 p=page("""
 const match=window.matchMedia
 window.matchMedia=q=>q==='(display-mode: standalone)'?{matches:true}:match(q)
 window.locks=[]
 Object.defineProperty(navigator,'wakeLock',{value:{async request(type){
  if(type!=='screen')throw Error('type')
  const s=new EventTarget()
  s.released=false
  s.release=async()=>{s.released=true;s.dispatchEvent(new Event('release'))}
  locks.push(s)
  return s
 }}})
 window.visibility=visible=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,value:visible?'visible':'hidden'})
  document.dispatchEvent(new Event('visibilitychange'))
 }
 """)
 assert p.evaluate("document.getElementById('installGame').hidden&&installOffer.hidden&&locks.length===1")
 p.tap('#titleSettings')
 p.tap('#timeSettings > summary')
 assert not p.evaluate('!!document.fullscreenElement')
 p.tap('#fullScreen')
 p.wait_for_function('document.fullscreenElement===document.documentElement')
 assert p.is_checked('#keepAwake')
 p.tap('#fullScreen')
 p.wait_for_function('!document.fullscreenElement')
 assert p.evaluate("visibility(false);locks[0].released")
 assert p.evaluate("visibility(true);visibility(true);locks.length===2")
 p.tap('#keepAwake')
 assert p.evaluate('locks[1].released&&!document.fullscreenElement')
 p.reload()
 assert p.evaluate('!document.querySelector("#keepAwake").checked&&locks.length===0')
 p.tap('#titleSettings')
 p.tap('#timeSettings > summary')
 p.tap('#keepAwake')
 assert p.evaluate('locks.length===1')
 p.evaluate("window.dispatchEvent(new Event('pagehide'))")
 assert p.evaluate('locks[0].released')
 p.evaluate("window.dispatchEvent(new Event('pageshow'))")
 assert p.evaluate('locks.length===2')
 p.close()
 print('Installation autonome, plein écran, sortie, veille, retour et préférence OK')
 p=page("""
 Object.defineProperty(navigator,'wakeLock',{value:{async request(){throw Error('refus')}}})
 """)
 p.tap('#campaignStart')
 assert not p.evaluate('!!document.fullscreenElement')
 assert p.text_content('#wakeMessage')
 p.tap('#campaignStart')
 assert not p.evaluate('!!document.fullscreenElement')
 p.tap('#titleSettings')
 p.tap('#timeSettings > summary')
 p.tap('#fullScreen')
 p.wait_for_function('!!document.fullscreenElement')
 p.close()
 print('Campagne, sortie volontaire, retour en plein écran et refus de veille OK')
 p=page("""
 const match=window.matchMedia
 window.matchMedia=q=>q==='(display-mode: fullscreen)'?match('all'):match(q)
 Object.defineProperty(navigator,'wakeLock',{value:undefined})
 """)
 assert p.evaluate("['installGame','installOffer','fullScreen'].every(id=>document.getElementById(id).hidden)")
 assert p.is_disabled('#keepAwake')
 assert not errors,errors
 print('Plein écran natif et absence de Wake Lock OK')
 p.close()
 p=page("""Object.defineProperty(navigator,'userAgent',{value:'Android'})
 window.nativeCalls=0
 window.offerPrompt=outcome=>{
  const event=new Event('beforeinstallprompt',{cancelable:true})
  event.prompt=async()=>{nativeCalls++}
  event.userChoice=Promise.resolve({outcome})
  return !dispatchEvent(event)
 }""")
 assert p.is_visible('#titleInstall')
 p.tap('#titleInstall')
 assert p.is_visible('#installAndroid') and p.is_hidden('#installApple')
 p.tap('#installInfo form button')
 assert p.evaluate("offerPrompt('dismissed')")
 p.tap('#titleInstall')
 assert p.evaluate("nativeCalls===1 && installOffer.hidden && !installGame.hidden")
 p.reload()
 assert p.is_hidden('#titleInstall')
 p.evaluate('installGame.click()')
 assert p.is_visible('#installInfo')
 assert p.evaluate("offerPrompt('accepted')")
 p.tap('#confirmInstall')
 assert p.evaluate('nativeCalls===1 && !installInfo.open && installGame.hidden')
 p.close()
 p=page("""Object.defineProperty(navigator,'userAgent',{value:'iPhone'})""")
 p.tap('#titleInstall')
 assert p.is_visible('#installApple') and p.is_hidden('#installAndroid')
 p.tap('#installInfo form button')
 p.tap('#laterInstall')
 assert p.is_hidden('#installOffer')
 p.reload()
 assert p.is_hidden('#installOffer')
 p.evaluate("window.dispatchEvent(new Event('appinstalled'))")
 assert p.evaluate('installGame.hidden')
 p.close()
 assert not errors,errors
 print('Proposition, aide iOS et Android, installation simulée, refus et masquage OK')
 b.close()
server.shutdown()
