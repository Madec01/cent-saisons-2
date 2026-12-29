"""Guide des dix-huit îles et détails des points sur un écran tactile simulé."""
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
 p.set_default_timeout(45000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')

  if source=='main':body+='''
window.campaignKnowsPower=()=>campaign.knows("power")
window.nightTick=dt=>{timeOfDay415(dt);refreshClock();return {age:dawn415?.age??null}}
window.land=()=>openIsland(1)
window.nightAtSeven=()=>{
 finishPose();finishSeason();chapterUI.clearNews()
 solar=22+50/60;refreshClock()
}
window.sprouts=()=>[homes.length,visitors45.length,fauna.length,!!islandTree]
window.islandTrial=(id,n)=>{
 if(!$('devPanel').open)$('devMenu').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'))}
 choose('devRegion',id<=3?'north':id<=7?'opal':id<=12?'wind':'gorges');choose('devIsland',id);choose('devScene','tutorial')
 choose('devTurn',n)
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game.placements,campaign.target?.[0]]
}
window.zoomTest=()=>{
 if(!treeVisit)throw Error('Arbre invisible')
 treeVisit.start=performance.now()-3200
 paint()
 return [span,camera.right-camera.left]
}
window.targetTest=()=>{
 finishPose();finishSeason();paint()
 grid.updateMatrixWorld(true)
 const v=targets[0].userData
 const a=new T.Vector3(v.x,-.029,v.z).project(camera)
 const x=(a.x+1)*innerWidth/2,y=(1-a.y)*innerHeight/2
 return [x,y,document.elementFromPoint(x,y)===cv]
}

window.state=()=>[campaign.game.placements,campaign.game.season,campaign.game.cycle.used,seasonMode?.kind,!!ghost,span,board.placed]
window.shot=()=>{clock+=.8;window.takeShot=true;paint();window.takeShot=false}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_selector('#prologue',state='detached')
 p.wait_for_function('window.land!==undefined')
 p.evaluate('land()')
 def snap(name,render=False):
  if render and os.getenv('RENDER'):p.evaluate('shot()')
  p.screenshot(path='captures/guide-'+name+'.png')
 p.wait_for_selector('#treeNotice.firstTree')
 normal,close=p.evaluate('zoomTest()')
 assert close<normal*.55
 assert p.evaluate('sprouts()')==[0,0,0,True],p.evaluate('sprouts()')
 snap('arbre',True)
 p.touchscreen.tap(155,318)
 assert p.evaluate('state()[0]===0&&!state()[4]')
 p.tap('#skip')
 assert p.is_hidden('#lessonName') and 'Reprendre le guide' in p.inner_text('#tip')
 p.tap('#help')
 assert p.is_visible('#resumeGuide')
 snap('reprise')
 p.tap('#resumeGuide')
 assert p.is_visible('#skip') and p.is_visible('#lessonName')
 for i in range(7):
  assert p.is_visible('#lessonName')
  assert p.is_hidden('#storyButton')==(i<4)
  assert all(p.is_hidden('#'+x) for x in ['quickPower','quickGift','discover','pocket','wishes'])
  if i==0:
   assert 'réveiller Brindelune' in p.inner_text('#tip')
   assert p.is_hidden('#stats')
   snap('rythme',True)
  if i==1:
   assert 'facultatives' in p.inner_text('#tip')
   assert '☆' not in p.inner_text('#stats')
  if i==2:
   assert '☆' in p.inner_text('#stats')
   assert all(x in p.inner_text('#tip') for x in ('Glisse','Écarte','pince','pivoter','incliner','Recentrer'))
   assert p.is_visible('#help.lessonFocus')
   p.tap('#help')
   assert p.is_visible('#fit.lessonChoice')
   p.tap('#fit')
  if i==4:
   assert p.is_visible('#storyButton.lessonFocus')
   snap('livre',True)
  if i==5:assert p.is_visible('.seasonLine.lessonFocus #pips')
  x,y,ok=p.evaluate('targetTest()')
  assert ok,(i,x,y)
  if i in (1,2):
   assert p.evaluate('sprouts()[0]===0' if i==1 else '0<sprouts()[0]&&sprouts()[0]<=3'),p.evaluate('sprouts()')
   snap('renaissance'+str(i),True)
  p.touchscreen.tap(x,y)
  assert p.is_visible('#explainPose')
  if i==0:assert 'graine du Souvenir' in p.inner_text('#tip')
  if i==2:assert 'hameau (+2)' in p.inner_text('#tip') and 'rouge' in p.inner_text('#tip')
  if i==3:
   assert p.is_visible('#explainPose.lessonFocus')
   assert '+5' in p.inner_text('#explainPose')
   snap('apercu',True)
   p.tap('#explainPose')
   assert 'Hameau + Champ' in p.inner_text('#balance')
   assert 'bord de mer' in p.inner_text('#balance')
   snap('points')
   p.tap('#account button')
   assert p.evaluate('state()[0]===3&&state()[4]')
  p.touchscreen.tap(x,y)
  assert p.evaluate('state()[0]')==i+1
 assert 'vœux' in p.inner_text('#advice')
 assert p.is_visible('#wishes.lessonFocus')
 assert p.is_hidden('#discover') and p.is_hidden('#pocket') and p.is_hidden('#giftsBar')
 p.evaluate('nightAtSeven()')
 assert p.is_visible('#dawn415') and p.is_hidden('#gestureHint')
 assert p.is_visible('#wishes.lessonFocus') and 'vœux' in p.inner_text('#tip')
 snap('ete',True)
 p.tap('#dismissLesson')
 # L’invitation d’Alba est prioritaire même après avoir fermé la leçon.
 assert 'Alba' in p.inner_text('#tip') and p.is_hidden('#gestureHint')
 assert not p.locator('main .lessonFocus').count()
 p.tap('.seasonLine')
 assert not p.locator('#cycleContent [data-do],#cycleContent [data-guide]').count()
 assert 'Réserve' not in p.inner_text('#cycleContent')
 snap('branche')
 p.tap('#cycleClose')
 p.tap('#help')
 p.tap('#howTo')
 lessons=p.locator('#lessonList details summary').all_text_contents()
 assert len(lessons)==3 and lessons[0].startswith('Brindelune') and lessons[1:]==['Carnet du naturaliste','Album du voyageur'],lessons
 assert 'Réserve' not in p.inner_text('#guide')
 assert 'Aucun score' in p.inner_text('#lessonBook')
 assert all(x in p.text_content('#cameraGuide') for x in ('pivoter','incliner','Recentrer','l’œil'))
 p.select_option('#linkTile','hamlet')
 assert 'Champ' in p.inner_text('#linkPairs') and '-1' in p.inner_text('#linkPairs')
 p.tap('#lessonToggle')
 assert p.is_hidden('#lessonName')
 assert not p.locator('main .lessonFocus').count()
 p.tap('#help')
 p.tap('#howTo')
 p.tap('#lessonToggle')
 assert p.is_visible('#lessonName')
 for id,n,text in [(1,8,'l’œil'),(1,9,'Aucune étoile'),(1,10,'Deux pulsations'),(1,13,'durée'),(1,15,'quatre fois'),
                   (2,0,'source'),(2,8,'sentiers'),(2,21,'veillées'),(3,0,'réserve'),(3,6,'habitats'),(3,22,'village'),(3,31,'fins'),
                   (4,3,'coffres'),(5,0,'Éclosion'),(6,4,'brise-vent'),(7,0,'encre'),
                   (8,3,'métier'),(9,13,'Marée basse'),(10,28,'Abondance'),(11,42,'Grand gel'),(13,2,'pierres'),(14,0,'cédraie'),(14,13,'cosse'),
                   (15,5,'grèves'),(16,3,'villages'),(17,5,'safran'),(18,8,'soleil'),(12,7,'cycle des saisons')]:
  result=p.evaluate('([id,n])=>islandTrial(id,n)',[id,n])
  assert result[:2]==[id,n],result
  assert text in p.inner_text('#advice'),p.inner_text('#advice')
  assert p.locator('main .lessonFocus').count()==1,(id,n)
  if id==2 and n==0:
   p.tap('#help')
   assert p.is_hidden('#resumeGuide')
   p.tap('#howTo')
   p.tap('#lessonToggle')
   assert p.is_hidden('#lessonName')
   p.tap('#help')
   p.tap('#resumeGuide')
   assert 'source' in p.inner_text('#tip')
  if id==1 and n==13:
   assert p.is_visible('#clock.lessonFocus')
   snap('heure',True)
   p.tap('#clock')
   for k in ['dayLength','nightMode415']:
    assert p.locator('#'+k+'.lessonChoice').is_visible()
    assert p.locator('#'+k).evaluate('el=>el.getBoundingClientRect().bottom<settings.getBoundingClientRect().bottom')
   snap('duree')
   p.select_option('#dayLength','45')
   p.tap('#settings form button:last-child')
  if id==1 and n==15:
   assert p.is_visible('#clock.lessonFocus')
   p.tap('#clock')
   assert p.input_value('#dayLength')=='45'
   assert p.is_visible('#nightMode415.lessonChoice')
   p.tap('#dark')
   assert p.is_visible('#dawn415.lessonFocus')
   snap('nuit',True)
   ctx=p.context.new_cdp_session(p)
   def hold():
    r=p.locator('#dawn415').bounding_box()
    pt=dict(x=r['x']+r['width']/2,y=r['y']+r['height']/2)
    ctx.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[pt]))
    p.wait_for_selector('#dawn415.fastDawn')
   def lift(cancel=False):
    ctx.send('Input.dispatchTouchEvent',dict(type='touchCancel' if cancel else 'touchEnd',touchPoints=[]))
    p.wait_for_timeout(90)
    assert not p.locator('#dawn415.fastDawn').count()
   hold()
   assert p.evaluate('nightTick(.25).age')==1
   snap('rapide',True)
   lift()
   assert p.evaluate('nightTick(0).age') is None
   p.tap('#dawn415')
   assert p.evaluate('nightTick(.25).age')==.25
   hold()
   assert p.evaluate('nightTick(.25).age')==1.25
   lift()
   assert p.evaluate('nightTick(.25).age')==1.5
   p.tap('#dawn415')
   hold()
   lift(True)
   assert p.evaluate('nightTick(0).age') is None
   p.tap('#clock')
   p.select_option('#nightMode415','auto')
   p.tap('#settings form button:last-child')
   assert p.evaluate('nightTick(.25).age')==.25
   assert p.evaluate('nightTick(9).age') is None
   assert p.is_visible('#clock.lessonFocus') and p.is_hidden('#dawn415')
   p.tap('#clock')
   p.select_option('#nightMode415','manual')
   p.tap('#dark')
   hold()
   assert p.evaluate('nightTick(2).age') is None
   lift()
   assert p.is_hidden('#dawn415') and p.is_visible('#clock.lessonFocus')
   assert p.evaluate('state()[0]')==15
   ctx.detach()
   print('Heure, réglages, toucher, maintien ×4, annulation et aube OK')
  assert p.is_hidden('#discover') and p.is_hidden('#quickGift')
  assert p.is_visible('#pocket')==(id>=3)
  assert p.is_visible('#quickPower')==p.evaluate('campaignKnowsPower()')
  if id<=4:
   assert p.is_hidden('#giftsBar')
   p.tap('.seasonLine')
   assert ('Réserve' in p.inner_text('#cycleContent'))==(id>=3)
   assert not p.locator('#cycleContent [data-do],#cycleContent [data-guide]').count()
   p.tap('#cycleClose')
  if id==3 and n==6:assert p.is_visible('#fieldQuill.lessonFocus')
  if id==3 and n==22:
   p.tap('#help')
   assert p.is_visible('#life33.lessonChoice')
   p.tap('#islandMenu .primary')
  if id==3 and n==0:
   assert p.is_visible('#pocket.lessonFocus')
   snap('reserve',True)
   p.tap('#pocket')
   assert 'gardé' in p.inner_text('#tip')
   assert not p.is_visible('#pocket.lessonFocus')
  if id in (4,8) and n==3:
   assert p.is_visible('#storyButton.lessonFocus') or p.is_visible('#playHouse.lessonFocus')
  if (id,n) in ((5,0),(9,13),(10,28),(11,42)):
   assert p.is_visible('#quickPower.lessonFocus')
   assert text in p.inner_text('#quickPower')
   p.tap('.seasonLine')
   assert p.is_visible('#cyclePanel .lessonChoice'),(id,n)
   assert not p.locator('#cycleContent [data-guide]').count()
   p.tap('#cycleClose')
  if id==8:
   p.tap('#help')
   p.tap('#howTo')
   assert 'Bambous' in p.inner_text('#linkTile')
   assert 'Grand gel' not in p.inner_text('#lessonBook')
   assert 'Hautes-Ronces' not in p.inner_text('#lessonBook')
   p.tap('#back')
   if p.is_visible('#islandMenu'):p.tap('#islandMenu .primary')
   snap('metier',True)
  if id==9 and n==13:
   snap('maree',True)
   p.tap('#quickPower')
   assert p.is_visible('#cycleCancel') and p.is_hidden('#cyclePanel')
   assert 'doré' in p.inner_text('#tip')
   p.tap('#cycleCancel')
   assert p.evaluate('state()[0]===13&&!state()[2]')
  if id==14 and n==13:
   p.tap('.seasonLine')
   assert p.is_visible('#cyclePanel [data-guide="ripe"].lessonChoice')
   assert 'safran' in p.inner_text('#cyclePanel [data-guide="ripe"]')
   p.tap('#cycleClose')
  if id==12:snap('cycle',True)
 p.emulate_media(reduced_motion='reduce')
 assert p.eval_on_selector('.seasonLine.lessonFocus', "e=>getComputedStyle(e,'::before').animationName==='none'")
 for w,h in [(320,568),(740,360)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_timeout(180)
  rect=p.locator('#advice').bounding_box()
  assert rect['x']>=0 and rect['x']+rect['width']<=w
  if w==320:assert p.eval_on_selector(".seasonLine.lessonFocus", "e=>getComputedStyle(e,'::before').display==='none'&&e.getBoundingClientRect().bottom<=document.getElementById('giftsBar').getBoundingClientRect().top")
  snap('small'+str(w))
 p.tap('#dismissLesson')
 assert not p.locator('main .lessonFocus').count()
 assert not errors,errors[:2]
 print('Zoom, sept poses, calcul des liens, pouvoirs, relecture et dix-huit îles OK')
 b.close()
srv.shutdown()
