"""Émergence des dons et des terres légendaires sur un écran tactile simulé."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])
Path('captures').mkdir(exist_ok=True)
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,s,o):
  try:super().copyfile(s,o)
  except (ConnectionResetError,BrokenPipeError):pass
ThreadingHTTPServer.request_queue_size=128
srv=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 p=b.new_page(viewport={'width':360,'height':740},service_workers='block',has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.on('console',lambda msg:errors.append(msg.text) if 'Shader Error' in msg.text or 'INVALID_OPERATION' in msg.text else None)
 p.set_default_timeout(62000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''

import {prepare,moves,sandbox} from './campaign/scenarios.js'
import {stage} from './campaign/learning.js'
window.readyPlot=id=>{
 let trial
 if(id===1){
  trial=sandbox(null,true)
  trial.data.learned=stage.harmony
  trial.open(1);trial.skip()
  for(const move of moves.slice(0,18)){
   if(!trial.place(...move))throw Error('Pose de test refusée')
   for(const o of trial.waitingItems)trial.collect(o.id)
  }
 }else trial=prepare({id,scene:'monument'})
 Object.assign(campaign,trial)
 openIsland(id)
 autoSun=false;solar=11;light()
 chapterUI.clearNews()
 if(!campaign.canBuildHouse)throw Error('Légende absente')
 chooseHouse(true)
 const point=targets.map(o=>o.userData).filter(t=>t.z>0).sort((a,b)=>a.x-b.x)[0]||targets[0].userData
 const p=new T.Vector3(point.x,-.029,point.z).project(camera)
 const r=cv.getBoundingClientRect()
 return [r.left+(1+p.x)*r.width/2,r.top+(1-p.y)*r.height/2]
}
window.gameState=()=>[board.placed,score,campaign.game.queue.remaining,board.legalCells().length]
window.previewState=()=>[tileList.length,!!housePreview,!!campaign.legend,!!drop?.surge]
window.progressPlot=(t,capture)=>{
 if(drop){clock=drop.start+t;tickPose();moveLife(0)}
 window.takeShot=capture
 paint();window.takeShot=false
 const plot=drop?.tile||tileList.find(t=>t.legend)
 if(!plot)return
 // Une face réelle du sol, près du seuil, et non la hauteur théorique.
 const bank=plot.bank,xyz=bank.geo.attributes.position.array
 let d=99,y=0
 for(let j=bank.start;j<bank.end;j+=3){
  const dist=Math.hypot(xyz[j]-plot.x,xyz[j+2]-plot.z)
  if(dist<d){y=xyz[j+1];d=dist}
 }
 return [y,housePreview?.root.visible,housePreview?.root.scale.x]
}
window.checkReload=()=>{
 const copy=sandbox(campaign.export(),true)
 if(!copy.open(campaign.id))throw Error('Reprise impossible')
 const {q,r}=campaign.legend
 return copy.game.board.garden===key(q,r)&&!copy.game.board.canPlace(q,r)&&copy.game.score===score
}
window.savePlot=()=>campaign.export()
window.gift=kind=>{
 const g=campaign.game
 g.cycle.gift=kind
 seasonChoice(kind)
 if(!seasonMode)throw Error('Pas de rive pour '+kind)
 let t=seasonMode.spots[0]
 seasonTap(t,false);seasonTap(t,true)
 return [drop.tile.family,drop.display===score,!!drop.surge,drop.tile.q===t.q&&drop.tile.r===t.r,
  drop.flights.length,drop.growing.length]
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')

 p.wait_for_function('window.readyPlot!==undefined')
 def step(t,name):
  capture=bool(os.getenv('RENDER')) and name
  values=p.evaluate('([t,c])=>progressPlot(t,c)',[t,bool(capture)])
  if capture:p.screenshot(path='captures/growth-'+name+'.png')
  return values
 for id in (1,4,8,13):
  point=p.evaluate('readyPlot('+str(id)+')')
  count,score,queue,sites=p.evaluate('gameState()')
  saved=p.evaluate('savePlot()')
  assert p.evaluate('previewState()')==[count,False,False,False]
  if id==1:step(0,'shore')
  for confirm in [False,True]:
   p.touchscreen.tap(*point)
   assert p.is_visible('#housePlay'),(id,point,errors)
   assert p.evaluate('previewState()')==[count+1,True,False,True]
   assert p.evaluate('savePlot()')==saved
   if confirm:
    # Confirmation immédiate, sans attendre la fin de la pousse.
    p.tap('#housePlace')
    assert p.evaluate('previewState()')==[count+1,False,True,False]
    assert p.evaluate('gameState().slice(0,3)')==[count,score,queue]
    assert p.evaluate('checkReload()')
    p.tap('#houseCancel')
   else:
    y0,visible,k=step(0,None)
    assert y0<0 and not visible,(y0,visible)
    y1,visible,k=step(1.15,'rise' if id==1 else None)
    assert y1>0 and visible and 0<k<1,(y1,visible,k)
    y2,visible,k=step(2.5,'garden'+str(id) if id in (1,4) else None)
    assert y2>0 and visible and k==1
    p.tap('#houseCancel')
    assert p.evaluate('previewState()')==[count,False,False,False]
    assert p.evaluate('gameState()')==[count,score,queue,sites]
    assert p.evaluate('savePlot()')==saved
   assert not errors,errors[:1]
  print('Aperçu, annulation et sauvegarde OK sur île',id)
  if id in (1,4):
   for kind,family in ([('nature','forest'),('source','water')] if id==1 else [('village','hamlet')]):
    state=p.evaluate('gift',kind)
    assert state[:5]==[family,True,True,True,0],state
    assert step(0,None)[0]<0
    step(2.5,None)
    assert p.evaluate('gameState().slice(1,3)')==[score,queue]
    print('Don',kind,state)
 assert not errors,errors[:1]
 b.close()
srv.shutdown()
