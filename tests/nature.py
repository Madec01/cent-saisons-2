"""Carnet du naturaliste sur petit écran tactile simulé, sans mesure de performances graphiques."""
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
 p=b.new_page(viewport={'width':320,'height':568},service_workers='block',has_touch=True,is_mobile=True,reduced_motion='reduce',permissions=['clipboard-write','clipboard-read'])
 errors=[]
 p.on('pageerror',lambda e: (errors.append(e.stack),print(e.stack,flush=True)))
 p.set_default_timeout(150000)
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})""")
 for source,call in [('main','ren.render(scene,camera)'),('campaign/atlas-sea','renderer.render(scene,camera)')]:
  body=Path('src/'+source+'.js').read_text().replace('requestAnimationFrame(animate)','void 0').replace(call,'if(window.takeShot)ren.render(scene,camera)' if source=='main' else 'void 0')


  if source=='main':body+='''
window.go=(id,scene,n=0)=>{
 $('devMap').click()
 const choose=(k,v)=>{const el=$(k);el.value=v;el.dispatchEvent(new Event('change'));if(el.value!=v)throw Error(k+' '+el.value)}
 choose('devRegion',id<4?'north':id<8?'opal':id<13?'wind':'gorges');choose('devIsland',id);choose('devScene',scene)
 if(scene==='tutorial')choose('devTurn',n)
 $('devHour').value=9
 $('devRun').click()
 if($('devPanel').open)throw Error($('devError').textContent)
 return [campaign.id,campaign.game?.placements]
}
window.testAlbum=()=>{
 campaign.developer=false;campaign.storage=localStorage;campaign.save()
}
window.testView=()=>({ready:nature.list().filter(r=>r.ready).map(r=>r.sp.id),data:campaign.data.nature,id:campaign.id,score:campaign.game.score})
window.testAnimalTap=()=>{
 // Viser un corps dans le paysage, sans passer par le carnet.
 paint()
 const r=cv.getBoundingClientRect()
 for(const a of fauna){
  if(!a.body.visible||a.body.scale.x<.01)continue
  const p=a.body.getWorldPosition(new T.Vector3())
  p.y+=a.k;p.project(camera)
  const x=(1+p.x)*r.width/2,y=(1-p.y)*r.height/2
  if(document.elementFromPoint(x+r.left,y+r.top)!==cv)continue
  const hit=nature.pick(camera,x,y,r.width,r.height)
  if(hit?.root===a.body)return [x+r.left,y+r.top]
 }
 // Une île sans troupeau peut aussi accueillir des visiteurs du carnet.
 for(let y=.30*r.height;y<.70*r.height;y+=6){
  for(let x=.20*r.width;x<.80*r.width;x+=6){
   if(document.elementFromPoint(x+r.left,y+r.top)!==cv)continue
   const hit=nature.pick(camera,x,y,r.width,r.height)
   if(hit&&!hit.trace&&hit.dist<5)return [x+r.left,y+r.top]
  }
 }
}
window.testFrame=()=>{paint();return [cx,cy,cz,span,shown]}
window.restoreTest=()=>{const copy=new Campaign({getItem(){},setItem(){}});copy.import(campaign.export());return copy.data.nature}
window.testOpen=id=>nature.open(id)
window.natureIdentity=id=>document.querySelector('.natPlate .natRubric').textContent.startsWith('Planche '+String(1+nature.list().findIndex(r=>r.sp.id===id)).padStart(2,'0'))
window.setTestPause=value=>{paused=value;pause()}
window.scheduleTest=()=>{
 const [whale,pod,boat]=visitors45,score=campaign.game.score
 const check=(ok,message)=>{if(!ok)throw Error(message+' · '+solar)}
 const set=hour=>{
  solar=hour;light();paint()
  const rows=nature.list()
  for(const a of fauna){
   const sp=calendars.get(a.s)
   if(!sp)continue
   const row=rows.find(v=>v.sp.id===a.s)
   const visible=sp.times.includes(season)&&row.checks.at(-1).ok
   check(visible===a.body.visible,a.s)
   if(!visible)check(!a.footprint.visible,'Ombre de '+a.s)
  }
  for(const v of [whale,pod]){
   const ready=rows.find(r=>r.sp.id===v.species).ready
   check(v.target.visible===ready&&v.members.every(body=>body.visible===ready),v.title)
  }
  check(boat.members[0].visible&&campaign.game.score===score,'Voilier ou points')
 }
 check(fauna.some(a=>calendars.has(a.s)),'Pas de résident à tester')
 for(const h of [5,6,9,12,17,18,19,21,23.99,0,4.99,5.5])set(h)
 set(11+59/60)
 const hit={id:'whale',root:whale.members[0]}
 check(nature.observe(hit),'Baleine avant midi')
 const old=autoSun,now=solar
 autoSun=true
 timeOfDay415(1)
 check(solar===now,'Heure de la rencontre')
 $('fieldReturn').click()
 timeOfDay415(1)
 check(solar>now,'Reprise du cycle')
 autoSun=old
 set(12)
 check(!nature.observe(hit),'Ancien toucher encore actif')
 set(9)
 return fauna.map(a=>a.s)
}
window.testTime=()=>({hour:solar,season,autoSun,paused,ready:nature.list().filter(r=>r.ready).map(r=>r.sp.id)})
window.testEvening=()=>{
 viewSeason(1,1)
 $('hour').value=18;$('hour').oninput()
 return nature.list().find(r=>r.sp.id==='kingfisher').wait
}
window.testAdvance=()=>{
 const samples=[]
 for(let i=0;i<25;i++){clock+=.25;timeOfDay415(.25);light(.25);paint();samples.push(solar)}
 return samples
}
'''
  p.route('**/src/'+source+'.js',lambda route,request,body=body:route.fulfill(content_type='application/javascript',body=body))
 p.goto(url)
 p.wait_for_function('window.go!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 def save(name):
  p.screenshot(path='captures/nature-'+name+'.png')
  print(name,p.evaluate('[...document.querySelectorAll("dialog[open]")].map(x=>x.id)'),flush=True)
 # À la première graine de Rocambre, aucun animal n’est encore présent.
 assert p.evaluate("go(2,'tutorial',0)")==[2,0]
 for w,h in [(320,568),(568,320)]:
  p.set_viewport_size(dict(width=w,height=h))
  assert p.is_visible('#fieldQuill:not([data-species-id])')
  box=p.locator('#fieldQuill').bounding_box()
  assert box['x']>w*.7 and min(box['width'],box['height'])>=44
  save('neutre'+str(w))
  p.tap('#fieldQuill')
  assert p.is_visible('.natAlbum')
  p.tap('.natClose')
 p.set_viewport_size(dict(width=320,height=568))
 assert p.evaluate("go(1,'tutorial',11)")==[1,11]
 assert 'plume' in p.inner_text('#lessonName')
 assert p.is_visible('#fieldQuill.lessonFocus')
 assert 'Carnet du naturaliste' in p.inner_text('#tip')
 assert 'Touche un animal' in p.inner_text('#tip')
 save('lecon')
 assert p.evaluate("go(2,'tutorial',4)")==[2,4]
 assert p.is_visible('#fieldQuill.lessonFocus')
 p.tap('#fieldQuill')
 save('debut')
 # La couverture reste accessible même avec les animations désactivées.
 p.tap('.natBinding')
 assert p.is_visible('.natCover')
 p.tap('.natCover')
 entries=p.locator('.natEntry')
 assert entries.count()>1
 assert entries.first.get_attribute('data-species')=='miststag'
 entries.first.tap()
 p.tap('.natNotes summary')
 assert p.is_visible('.natChecks')
 assert p.is_disabled('[aria-label="Page précédente"]')
 label=p.inner_text('.natPlate .natRubric')
 p.tap('[aria-label="Page suivante"]')
 assert p.inner_text('.natPlate .natRubric')!=label
 p.keyboard.press('ArrowLeft')
 assert p.inner_text('.natPlate .natRubric')==label
 p.tap('.natTop .natBack:not(.natBinding)')
 assert entries.first.is_visible()
 p.tap('.natClose')
 # Retour depuis une plume et rendez-vous sur une île restaurée.
 p.evaluate("go(1,'nature')")
 p.tap('.natClose')
 p.wait_for_selector('#fieldQuill[data-species-id]')
 print('Horaires et suivi',p.evaluate('scheduleTest()'),flush=True)
 sid=p.get_attribute('#fieldQuill','data-species-id')
 save('plume')
 p.tap('#fieldQuill')
 p.tap(f'.natEntry[data-species="{sid}"]')
 assert p.is_visible('.natDetail')
 assert p.evaluate('id=>natureIdentity(id)',sid)
 assert p.get_attribute('#fieldQuill','data-species-id')!=sid
 assert p.is_visible('.natGo')
 p.tap('.natClose')
 assert p.is_visible('#fieldQuill')
 p.tap('#fieldQuill')
 assert p.is_visible('.natAlbum')
 p.tap('.natClose')
 wait='kingfisher'
 assert p.evaluate('testEvening()'),p.evaluate('testTime()')
 p.evaluate('id=>testOpen(id)',wait)
 score=p.evaluate('testView().score')
 save('attente')
 p.emulate_media(reduced_motion='no-preference')
 p.evaluate('setTestPause(false)')
 before=p.evaluate('testTime()')
 assert not before['paused']
 p.tap('.natWait')
 samples=p.evaluate('testAdvance()')
 assert len(set(samples))>3,samples
 p.wait_for_selector('#fieldNote.fieldArrival')
 after=p.evaluate('testTime()')
 assert wait in after['ready'] and before['season']!=after['season'] and before['hour']!=after['hour'],(before,after)
 assert before['autoSun']==after['autoSun'] and before['paused']==after['paused']
 assert p.evaluate('testView().score')==score
 p.emulate_media(reduced_motion='reduce')
 p.evaluate('setTestPause(true)')
 assert wait not in p.evaluate('testView().data.seen')
 p.tap('#fieldNote')
 assert p.is_visible('#fieldReturn')
 p.tap('#fieldReturn')
 for i in [1,4,8,13]:
  print(p.evaluate(f"go({i},'nature')"),flush=True)
  assert p.is_visible('#naturalist')
  start=p.evaluate('testView()')
  print(start['ready'],flush=True)
  assert start['ready']
  sid=start['ready'][0]
  p.tap('[data-species="'+sid+'"]')
  assert not p.locator('.natArt img').count()
  p.tap('.natPin')
  assert p.evaluate('testView().data.pin.id')==sid
  save('fiche'+str(i))
  p.tap('.natGo')
  p.evaluate('testFrame()')
  p.wait_for_timeout(2000)
  print(p.evaluate('testFrame()'),flush=True)
  save('suivi'+str(i))
  assert 'Nouvelle espèce découverte' in p.inner_text('#fieldNote')
  assert p.is_visible('#photo')
  end=p.evaluate('testView()')
  assert end['data']['seen'][sid]==[i] and end['score']==start['score']
  assert p.evaluate('restoreTest().seen')==end['data']['seen']
  p.tap('#photo')
  p.wait_for_timeout(350)
  p.tap('#fieldNote')
  assert p.is_visible('#naturalist')
  assert p.locator('.natPhoto img').count()==1
  assert p.locator('.natArt img').get_attribute('src').endswith('/'+sid+'.webp')
  p.tap('.natClose')
  p.tap('#fieldReturn')
  p.evaluate('testOpen("'+sid+'")')
  assert p.is_visible('.natPhoto')
  assert 'Déjà découverte' in p.text_content('.natState')
  assert 'Présente actuellement' in p.text_content('.natState')
  p.tap('.natClose')
 # Un toucher direct reste possible sur un animal du paysage.
 p.evaluate("go(1,'nature')")
 p.tap('.natClose')
 xy=p.evaluate('testAnimalTap()')
 assert xy, 'Aucun animal visible dans le scénario naturaliste'
 before=p.evaluate('testView().score')
 p.touchscreen.tap(*xy)
 assert p.is_visible('#fieldReturn')
 assert p.evaluate('testView().score')==before
 p.tap('#fieldReturn')
 p.evaluate("go(1,'nature');testAlbum()")
 p.tap('[data-species="kingfisher"]')
 p.tap('.natGo')
 p.wait_for_timeout(2000)
 p.evaluate('testFrame()')
 p.tap('#photo')
 p.wait_for_selector('#albumHint')
 assert p.evaluate('testView().data.seen.kingfisher[0]')==1
 print('Photo et observation enregistrées',flush=True)
 p.reload()
 p.wait_for_function('window.go!==undefined')
 p.wait_for_selector('#prologue',state='detached')
 p.evaluate('collections.click()')
 p.wait_for_selector('#natureCollection')
 save('collection')
 p.tap('#natureCollection')
 p.tap('[data-species="kingfisher"]')
 p.wait_for_selector('.natPhoto img')
 p.locator('.natArt img').evaluate('image=>image.decode()')
 assert p.inner_text('.natDetail h3')=='Martin-pêcheur'
 p.once('dialog',lambda dialog:dialog.accept())
 p.get_by_text('Délier la photo',exact=True).tap()
 p.wait_for_selector('.natPhoto img',state='detached')
 assert p.is_visible('.natArt img')
 p.tap('.natClose')
 p.tap('#taleClose')
 p.evaluate('openAlbum.click()')
 p.wait_for_selector('#albumGrid img')
 print('Fiche restaurée et photo déliée sans supprimer le fichier local',flush=True)
 assert not errors,errors
 b.close()
