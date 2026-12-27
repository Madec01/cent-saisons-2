"""Conte, inventaire et relecture dans le livre de Brindelune, reprise et souvenir, avec WebGL."""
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
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(90000)
 # Les clics conservent le vrai parcours. Réserver les passes WebGL aux captures.
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.touchRelic=()=>{
  const pos=relicViews[0].position.clone().project(camera),rect=cv.getBoundingClientRect()
  return [rect.left+rect.width*(1+pos.x)/2,rect.top+rect.height*(1-pos.y)/2]
 }
 window.audio481=[]
 const original=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...args){
  const name=Object.keys(bank).find(k=>bank[k]===this.buffer)
  if(name?.startsWith('brinde_'))audio481.push(name.slice(7))
  return original.apply(this,args)
 }
 window.storyStatus=()=>({models:relicViews.map(o=>o.userData.item.id),items:campaign.data.book.items,read:campaign.data.book.read,waiting:campaign.waitingItems.length})
 window.lastScene=async(n=27)=>{
  const {moves}=await import('../tests/route.mjs')
  // Réserver la case voisine de la première eau pour la seconde eau à la pose 13.
  const path=moves.slice()
  ;[path[7],path[12]]=[path[12],path[7]]
  for(const [q,r] of path.slice(campaign.game.placements,n))campaign.place(q,r)
  syncCampaign(true)
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 p.goto(url+'manifest.webmanifest')
 p.evaluate("""async()=>{
  const {moves}=await import('./tests/route.mjs')
  const {Campaign}=await import('./src/campaign/chapter.js')
  const c=new Campaign(undefined,false) // Ancienne partie avec une montagne au départ.
  c.open(1)
  for(const [q,r] of moves.slice(0,3))c.place(q,r)
 }""")
 def shot(name):
  assert not errors,errors
  assert p.evaluate("e=>e.scrollWidth<=e.clientWidth",p.query_selector('#tale') if p.is_visible('#tale') else p.query_selector('html'))
  p.screenshot(path='captures/'+name+'.png')
  print(name,flush=True)
 p.add_init_script("document.addEventListener('DOMContentLoaded',()=>skipLogo.click())")
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 p.tap('[data-island="1"]')
 p.wait_for_function('document.querySelector("#storyCount").textContent==="1/5"')
 p.evaluate('snapshot()')
 if p.locator('body.quiet').count():p.touchscreen.tap(22,355)
 p.tap('#storyButton')
 assert p.locator('.sealed').count()==4
 p.tap('.taleTabs button:nth-child(2)')
 assert p.locator('#tale details').count()==1
 p.tap('#tale summary')
 shot('indice481')
 p.tap('#taleClose')
 p.evaluate('lastScene(4)')
 p.wait_for_function('audio481.filter(id=>id==="find").length===1')
 p.wait_for_timeout(320)
 assert p.evaluate('storyStatus().items')==[]
 assert 'Ramasser' in p.inner_text('#taleNews')
 assert 'Printemps' in p.inner_text('#seasonTitle')
 notices=p.evaluate('''() => ['taleNews','wishNews'].map(id=>{
  const e=document.getElementById(id),r=e.getBoundingClientRect()
  return [r.top,r.bottom,getComputedStyle(e).top,getComputedStyle(e).bottom]
 })''')
 shot('key483')
 assert 0<notices[0][1]<notices[1][0],notices
 p.touchscreen.tap(*p.evaluate('touchRelic()'))
 assert p.is_visible('#treasure')
 assert p.evaluate('storyStatus().items')==['key']
 shot('cle481')
 p.evaluate('''() => {const e=document.querySelector('#effectsVolume');e.value=0;e.oninput()}''')
 p.tap('#shelve')
 assert not p.is_visible('#treasure')
 assert 'shelve' not in p.evaluate('audio481')
 p.evaluate('''() => {const e=document.querySelector('#effectsVolume');e.value=27;e.oninput()}''')
 assert not p.is_visible('#treasure')
 p.evaluate('lastScene(6)')
 p.wait_for_selector('#taleNews')
 assert not p.is_visible('#tale')
 assert 'Lire' in p.inner_text('#taleNews')
 assert p.evaluate("e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<innerHeight/2&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('#taleNews')===e}",p.query_selector('#taleNews'))
 shot('page483')
 p.tap('#taleNews b')
 assert 'quatrième' in p.inner_text('.reading h2')
 assert 'verger' in p.inner_text('.reading mark')
 assert p.evaluate('storyStatus().read')==[1]
 p.tap('#taleClose')
 assert p.locator('#storyButton.hasPage').count()==1
 p.evaluate('lastScene(7)')
 p.wait_for_function('audio481.filter(id=>id==="find").length===2')
 assert p.evaluate('storyStatus().models')==['shutter']
 assert 'Entre forêt et verger' in p.inner_text('#taleNews') and 'Ramasser' in p.inner_text('#taleNews')
 if p.locator('body.quiet').count():p.touchscreen.tap(22,355)
 p.tap('#storyButton')
 p.tap('.taleTabs button:nth-child(2)')
 assert 'Entre forêt et verger · Ramasser' in p.inner_text('#taleBody')
 shot('verger485')
 p.tap('#taleClose')
 p.evaluate('snapshot()')
 p.emulate_media(reduced_motion='no-preference')
 p.touchscreen.tap(*p.evaluate('touchRelic()'))
 p.wait_for_selector('#treasure')
 p.wait_for_timeout(620)
 shot('vol481')
 p.wait_for_timeout(1870)
 shot('volet481')
 model=p.locator('.rewardArt canvas')
 before=model.evaluate('e=>e.toDataURL()')
 model.press('ArrowRight')
 assert before!=model.evaluate('e=>e.toDataURL()')
 assert 'volet' in p.inner_text('#treasureTitle')
 p.set_viewport_size({'width':740,'height':360})
 shot('volet481-land')
 p.tap('#shelve')
 p.wait_for_selector('#treasure',state='hidden')
 p.set_viewport_size({'width':360,'height':740})
 p.emulate_media(reduced_motion='reduce')
 p.evaluate('lastScene(12)')
 assert p.evaluate('storyStatus().models')==[]
 p.evaluate('lastScene(13)')
 p.wait_for_function('audio481.filter(id=>id==="find").length===3')
 assert p.evaluate('storyStatus().models')==['seed']
 assert 'Ramasser' in p.inner_text('#taleNews')
 p.evaluate('lastScene(18)')
 p.wait_for_timeout(900)
 assert p.evaluate('audio481.filter(id=>id==="find").length')==3
 p.evaluate('snapshot()')
 if p.locator('body.quiet').count():p.touchscreen.tap(22,355)
 p.tap('#storyButton')
 shot('livre481')
 assert p.locator('.sealed').count()==1
 p.tap('.taleTabs button:nth-child(2)')
 shot('objets481')
 assert 'Ramasser' in p.inner_text('#taleBody')
 p.tap('.taleTabs button:nth-child(3)')
 assert p.locator('.sealed').count()==4
 p.tap('#taleClose')
 assert p.evaluate('storyStatus().waiting')==1
 print('Sons',p.evaluate('audio481'),flush=True)
 assert set(p.evaluate('audio481'))=={'find','page','reveal','shelve'}
 p.evaluate('lastScene()')
 assert not p.is_visible('#notebook')
 p.tap('#place')
 p.tap('#settle')
 assert p.evaluate('storyStatus().waiting')==0
 assert p.evaluate('storyStatus().items')==['key','shutter','seed']
 p.tap('#readEnding')
 shot('fin48')
 p.tap('.reading .primary')
 assert 'reprise' in p.inner_text('.reading h2')
 p.tap('#taleClose')
 p.tap('#inspectIsland')
 p.tap('#home')
 p.tap('#north')
 p.tap('#mapBook')
 p.locator('.taleRow').first.tap()
 for w,h in [(320,640),(393,852),(740,360)]:
  p.set_viewport_size({'width':w,'height':h})
  shot('chapitre48-'+str(w))
 p.tap('#taleClose')
 p.set_viewport_size({'width':360,'height':740})
 p.tap('[data-island="1"]')
 p.tap("#visitPlay")
 p.tap('#begin')
 p.evaluate('audio481.length=0')
 for n in (4,7,12,13,18):
  p.evaluate('lastScene('+str(n)+')')
  p.wait_for_timeout(900)
  assert p.evaluate('storyStatus().models')==[]
  assert p.evaluate('storyStatus().waiting')==0
  if p.is_visible('#taleNews'):
   notice=p.inner_text('#taleNews')
   assert 'Lire' in notice and 'scintille' not in notice and 'Ramasser' not in notice,notice
 assert set(p.evaluate('audio481'))<={'page'}
 if p.locator('body.quiet').count():p.touchscreen.tap(22,355)
 p.tap('#storyButton')
 p.tap('.taleTabs button:nth-child(2)')
 assert 'Collection complète' in p.inner_text('#taleBody')
 assert not p.locator('#tale details').count()
 p.locator('.taleRow').first.tap()
 assert p.is_visible('.reading') and not p.is_visible('#treasure')
 print('Rejouer sans doublon, sans bruitage de collecte et avec relecture OK',flush=True)
 assert not errors,errors
 b.close()
server.shutdown()
