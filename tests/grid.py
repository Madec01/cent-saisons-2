"""Vérification tactile des hauts-fonds en campagne et des cases jouables. GRID_RENDER=1 pour les captures WebGL."""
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
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-accelerated-2d-canvas','--disable-gpu-rasterization','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',reduced_motion='reduce',is_mobile=True,has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(str(e)),print(e,flush=True)))
 p.on('console',lambda msg:(errors.append(msg.text),print(msg.text,flush=True)) if msg.type=='error' else None)
 p.set_default_timeout(240000)
 script=Path('src/main.js').read_text().replace('ren.render(scene,camera)','if(window.takeShot)ren.render(scene,camera)')+'''
 window.snapshot=()=>{window.takeShot=true;paint();window.takeShot=false}
 window.plan=()=>{
  grid.updateMatrixWorld(true)
  const rect=cv.getBoundingClientRect()
  const at=t=>{
   const v=new T.Vector3(t.x,-.029,t.z).project(camera)
   return [rect.left+rect.width*(1+v.x)/2,rect.top+rect.height*(1-v.y)/2]
  }
  const available=board.legalCells().filter(p=>campaign.allowed(p.q,p.r))
  const later=Array.from(board.mask,parse).filter(([q,r])=>board.isEmpty(q,r)&&!campaign.allowed(q,r))
  for(const [q,r] of Array.from(board.mask,parse)){
   const t=cell(q,r,1)
   for(let j=0;j<6;j++){
    const a=PI/6+j*PI/3
    const [x,y]=at({x:t.x+1.91*cos(a),z:t.z+1.91*sin(a)})
    if(x<rect.left||x>rect.right||y<rect.top||y>$('toolbar').getBoundingClientRect().top)
     throw Error('Case hors cadre '+[q,r,x,y,rect.width,rect.height])
   }
  }
  const count=name=>grid.getObjectByName(name)?.count||0
  if(!board.free||count('Cases futures')||count('Contours futurs'))throw Error('Contour prédéfini')
  if(!banks.uniforms.tide496.value.x&&grid.visible)throw Error('Fonds manquants')
  if(campaign.target&&!ghost&&!count('Point du guide'))throw Error('Guide invisible')
  if(!campaign.target&&count('Points de pose')!==available.length-(ghost?1:0))throw Error('Cases jouables')
  if(targets.some(t=>!campaign.allowed(t.userData.q,t.userData.r)))throw Error('Case inaccessible sélectionnable')
  return {vision:reflections.uniforms.visionCount496.value,wood:!!grid.getObjectByName('Miniature'),target:!!campaign.target,size:board.cells,hud:$('label').textContent,visible:grid.visible,later:later.length,play:available.length,
   first:at(targets[0].userData),blocked:at(cell(...(later[0]||[0,0]),1)),span,placed:campaign.game.placements}
 }
 window.nextBoard=id=>{
  const g=campaign.game
  while(!g.ended){
   const {q,r}=g.board.legalCells().find(p=>campaign.allowed(p.q,p.r))
   campaign.place(q,r)
   guides()
   const left=g.board.legalCells().filter(p=>campaign.allowed(p.q,p.r)).length
   const locked=grid.getObjectByName('Cases futures')?.count||0
   if(g.ended){
    if(grid.children.length||targets.length)throw Error('Grille dans le souvenir')
   }else if(locked||targets.length!==left||targets.some(t=>!campaign.allowed(t.userData.q,t.userData.r))){
    throw Error('Grille incohérente à la pose '+g.placements)
   }
  }
  if(campaign.pending)campaign.finish()
  if(id)openIsland(id)
 }
 '''
 p.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
 def capture(name):
  state=p.evaluate('plan()')
  print(name,state,flush=True)
  if os.environ.get('GRID_RENDER'):
   p.evaluate('snapshot()')
   p.screenshot(path='captures/'+name+'.png')
  assert not errors,errors[:2]
  return state
 p.goto(url)
 p.tap('#campaignStart');p.tap('#north')
 p.tap('[data-island="1"]')
 p.wait_for_selector('#opening[open]')
 assert '64 pts' in p.text_content('#goals')
 p.tap('#begin')
 p.eval_on_selector('#cycle','el=>{if(el.checked)el.click()}')
 a=capture('plan-guide')
 assert (a['play'],a['later'])==(1,5)
 p.touchscreen.tap(*a['blocked'])
 assert not p.locator('body.previewing').count()
 p.touchscreen.tap(*a['first'])
 assert p.is_hidden('#place') and p.is_hidden('#undo') and p.locator('body.previewing').count()
 assert p.evaluate('plan().vision===1 && !plan().wood')
 if os.environ.get('GRID_RENDER'):capture('reflet-campagne')
 p.touchscreen.tap(*a['first'])
 assert p.evaluate('plan().placed')==1
 p.tap('#skip')
 free=capture('plan-libre')
 assert free['span']>a['span'] and free['play']==8 and not free['later']
 p.reload()
 p.tap('#campaignStart');p.tap('#north')
 p.tap('[data-island="1"]')
 assert p.evaluate('plan().placed===1 && !plan().target')
 free=capture('reprise-libre')
 assert p.locator('#tray img:visible').count()==3
 assert p.evaluate("document.querySelector('main canvas').clientHeight===innerHeight")
 # La première pression après la contemplation doit seulement réveiller les commandes.
 p.wait_for_selector('body.quiet',state='attached',timeout=20000)
 p.touchscreen.tap(*free['first'])
 assert not p.locator('body.previewing').count() and not p.evaluate("document.body.classList.contains('quiet')")
 p.touchscreen.tap(*free['first'])
 assert p.is_hidden('#place') and p.is_hidden('#undo') and p.locator('body.previewing').count()
 p.touchscreen.tap(180,180)
 assert p.locator('body.previewing').count()==0
 p.tap('#grid')
 assert not p.evaluate('plan().visible')
 p.tap('#grid')
 assert p.evaluate('plan().visible')
 for id,size in [(2,33),(3,44)]:
  p.evaluate('nextBoard('+str(id)+')')
  d=p.evaluate('plan()')
  assert d['size']==size and not d['later'] and d['play']==8
  assert ('31 poses' if id==2 else '42 poses') in d['hud']
  for w,h in [(320,568),(812,393),(393,852)]:
   p.set_viewport_size(dict(width=w,height=h))
   p.evaluate('window.onresize()')
   p.evaluate('plan()')
   p.tap('#help')
   p.tap('#rotate')
   p.evaluate('plan()')
 p.evaluate('nextBoard(null)')
 assert not errors,errors
 print('Hauts-fonds, reprise, toucher, cadrage et rotations sur les trois îles OK')
 b.close()
server.shutdown()
