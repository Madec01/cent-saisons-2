"""Lecture de la banque réelle sur mobile simulé, y compris les échecs de chargement."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parents[1])


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


ThreadingHTTPServer.request_queue_size = 128
server = ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/'
script = Path('src/main.js').read_text().replace('ren.render(scene,camera)', 'void 0') + """
window.loadedClips=()=>Object.keys(clips).filter(name=>!bank[name])
window.checkEffects=()=>{
 const check=(v,why)=>{if(!v)throw Error(why)}
 const events=[]
 audioCtx.createOscillator=()=>{throw Error('Bip de secours')}
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(when,offset,length){
  const name=Object.keys(bank).find(k=>bank[k]===this.buffer)
  events.push({name,offset,length,speed:this.playbackRate.value})
  start.apply(this,arguments)
 }
 for(const [name,clip] of Object.entries(clips)){
  const buf=bank[name],count=clip.variants||1
  check(Math.abs(buf.duration-clip.duration)<.055,name+' durée')
  const data=buf.getChannelData(0)
  for(let i=0;i<count;i++){
   const take=data.subarray(Math.round(data.length*i/count),Math.round(data.length*(i+1)/count))
   check(take.some(x=>Math.abs(x)>.02)&&take.every(x=>Math.abs(x)<1),name+' signal')
  }
 }
 const clip=bank.tile_place_1
 delete bank.tile_place_1
 playSound('tile_place_1',.1)
 bank.tile_place_1=clip
 playSound('unknown',.1)
 $('effectsVolume').value=0
 playSound('brinde_bell',.1)
 $('effectsVolume').value=27
 check(!events.length,'silence')
 for(const name of ['seed_drop','seed_leaf','rise','tile_place_2','point_1'])playSound(name,.1)
 check(events.length===5,'superposition de la pose')
 const n0=events.length
 storySound('find');storySound('reveal')
 check(events.length===n0+1&&events.at(-1).name==='brinde_find','ramassage immédiat')
 lastFind-=.5
 storySound('reveal')
 check(events.length===n0+2&&events.at(-1).name==='brinde_reveal','ramassage différé')
 for(const key of [0,1,2])storySound('tone'+key)
 check(events.slice(-3).map(e=>e.name).join()==='brinde_tone0,brinde_tone1,brinde_tone2','coffre')
 for(const name of ['brinde_page','brinde_bird']){
  for(let i=0;i<4;i++)playSound(name,.1)
  const list=events.slice(-4)
  check(list.every((e,i)=>e.name===name&&e.length===clips[name].duration/clips[name].variants&&
   (i===0||list[i-1].offset!==e.offset)),name+' variantes')
 }
 check(events.every(e=>e.speed===1),'hauteur des prises')
 $('sound').checked=false;$('sound').onchange()
 const n=events.length
 playSound('brinde_page',.1)
 check(events.length===n,'muet')
 AudioBufferSourceNode.prototype.start=start
 return [Object.keys(clips).length,events.length]
}
window.quietEffects=()=>!sources.size&&!sowingSounds.size&&!storySounds.size
"""
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),
        args=['--disable-gpu-rasterization','--disable-accelerated-2d-canvas','--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width':360,'height':740}, reduced_motion='reduce',
                            is_mobile=True,has_touch=True,service_workers='block')
    errors = []
    page.on('pageerror', lambda e: (errors.append(str(e)),print(e,flush=True)))
    page.route('**/src/main.js',lambda route:route.fulfill(content_type='application/javascript',body=script))
    page.set_default_timeout(90000)
    page.add_init_script("document.addEventListener('DOMContentLoaded',()=>{skipLogo.click();skipLogo.click()})")
    page.goto(url,wait_until='domcontentloaded')
    page.wait_for_selector('#prologue',state='detached')
    page.tap('#titleOptions')
    page.wait_for_function('window.loadedClips && !loadedClips().length')
    print('Fichiers décodés et déclenchements',page.evaluate('checkEffects()'))
    page.wait_for_function('quietEffects()')
    assert not errors, errors
    browser.close()
server.shutdown()
