"""Douze coffrets sur écran tactile, pause, reprise et relecture."""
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
Path('captures').mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(180000)
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 // La récompense peut avoir fini de jouer avant le contrôle du panneau.
 window.rewards=[]
 const startLockAudio=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...args){
  for(const name of ['brinde_bell','brinde_reveal'])if(this.buffer===bank[name])rewards.push(name)
  return startLockAudio.apply(this,args)
 }
 window.audioLock=()=>[...storySounds.keys()].map(node=>Object.keys(bank).find(key=>bank[key]===node.buffer))
 window.previewChime=()=>inspectHousePlot(campaign.game.board.legalCells()[0])
 window.soundLock=()=>({ring:!!ringing,ambient:mixLevels().carillon||0,placed:tileList.some(t=>t.chime),
  missing:Object.keys(clips).filter(id=>!bank[id])})
 window.lockMarkers=()=>relicViews.map(o=>o.userData.item.id)
 window.takeAt=slot=>collectRelic(campaign.volume.objects[slot].id)
 window.lockData=()=>[campaign.id,campaign.book.lock,campaign.canBuildHouse,campaign.puzzleReady,document.getElementById('playHouse').outerHTML,document.getElementById('lockPanel').open];window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 module=Path('src/campaign/soundscape.js').read_text().replace('const tracks=new Map()', 'const tracks=window.tracksAudio=new Map()')
 p.route('**/src/campaign/soundscape.js',lambda route:route.fulfill(content_type='application/javascript',body=module))
 p.goto(url+'manifest.webmanifest')
 saved=p.evaluate("""async()=>{
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign()
  c.open(1);c.place(1,0)
  return c.export()
 }""")
 def tap(selector):
  print(selector,flush=True)
  p.tap(selector,timeout=55000)
 def check():
  assert not errors,errors[:2]
  assert p.evaluate("localStorage.getItem('cent-saisons-2.campaign.v1')")==saved
 def frame(name,render=False):
  check()
  if render:p.evaluate('snapshot()')
  p.screenshot(path='captures/'+name+'430.png')
  print(name,flush=True)
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})")
 p.goto(url,wait_until='domcontentloaded')
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.snapshot!==undefined')
 tap('#titleOptions');tap('#devMap')


 for id in ['4','5','6','7']:
  p.select_option('#devRegion','opal')
  p.select_option('#devIsland',id)
  p.select_option('#devScene','casket')
  tap('#devRun')
  p.wait_for_selector('#lockPanel')
  p.wait_for_timeout(450)
  frame('lock'+id)
  assert p.evaluate("document.getElementById('lockPanel').scrollHeight<=innerHeight+1")
  # Une interaction directe sur le mécanisme, puis la même action au clavier ou au doigt.
  rect=p.locator('#lockCanvas').bounding_box()
  before=p.evaluate('lockData()[1].pieces[0]')
  p.touchscreen.tap(rect['x']+rect['width']*(.50 if id=='4' else .31),rect['y']+rect['height']*.38)
  p.wait_for_function('previous=>JSON.stringify(lockData()[1].pieces[0])!==JSON.stringify(previous)',arg=before,timeout=7000)
  mid=p.evaluate('lockData()[1].pieces[0]')
  tap('#lockClose')
  tap('#playHouse')
  assert p.evaluate('lockData()[1].pieces[0]')==mid
  tap('#lockHint')
  tap('#lockReset')
  assert p.evaluate('lockData()[1].pieces[0]')==before
  if id=='4':
   p.set_viewport_size(dict(width=740,height=360))
   p.wait_for_timeout(720)
   frame('coffreWide')
   p.set_viewport_size(dict(width=320,height=568))
   p.wait_for_timeout(720)
   frame('coffreSmall')
   p.set_viewport_size(dict(width=360,height=740))
  for key in {'4':[0,0,0,1,2,2],'5':[0,0,0,0,0,1,1],'6':[0,1,2,2],'7':[0,0,0,1,2]}[id]:
   p.locator('#lockKeys button').nth(key).tap()
  p.wait_for_timeout(440)
  assert 'fragment' in p.inner_text('#lockFolio').lower()
  assert p.evaluate("lockMarkers().length") == 2
  tap('#lockClose')
  for slot in [1,2]:
   p.evaluate('rewards.length=0;takeAt('+str(slot)+')')
   p.wait_for_selector('#lockPanel')
   assert p.evaluate("lockMarkers().length") == 2-slot
   tap('#lockHint')
   for _ in range(24):
    if p.is_hidden('#lockKeys'):break
    tap('#lockKeys .suggested')
   assert p.is_hidden('#lockKeys')
   if slot==1:tap('#lockClose')
  p.wait_for_timeout(650)
  assert 'débloquée' in p.inner_text('#lockFolio').lower()
  assert p.evaluate('rewards')==['brinde_bell' if id=='4' else 'brinde_reveal'],id
  frame('opened'+id)
  tap('#lockClose')
  p.wait_for_timeout(200)
  check()
  p.wait_for_function("!document.getElementById('lockPanel').open && window.lockData()[2]")
  assert 'Poser' in p.inner_text('#playHouse')
  tap('#playHouse')
  assert p.locator('body.choosingHouse').count()==1
  if id=='4':
   p.evaluate('previewChime()')
   assert not p.evaluate('soundLock().placed||soundLock().ambient')
   tap('#housePlace')
   first=p.evaluate('soundLock()')
   print('Pose',first,flush=True)
   assert not first['missing'] and first['placed'] and first['ring'] and not first['ambient']
   assert 'brinde_chime' in p.evaluate('audioLock()')
   p.wait_for_function('!soundLock().ring && soundLock().ambient>0')
   p.wait_for_function('!!tracksAudio.get("carillon")?.node')
   print('Vent',p.evaluate('soundLock()'),flush=True)
   tap('#houseCancel')
   p.wait_for_function('!tracksAudio.get("carillon").node')
  else:tap('#place')
  tap('#storyButton')
  tap('.taleTabs button:nth-child(2)')
  p.locator('.openCoffer').first.tap()
  assert 'rejouer' in p.inner_text('#lockFolio').lower()
  tap('#lockClose')
  tap('#taleClose')
  tap('#help');tap('#devMenu')
 check()
 b.close()
server.shutdown()
