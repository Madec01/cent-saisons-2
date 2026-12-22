// Liste générée par node tools/offline.mjs
const version='e5699fce698aacb2'
const paths=[
 "assets/audio/sfx/fauna_arrive.ogg",
 "assets/audio/sfx/fauna_leave.ogg",
 "assets/audio/sfx/point_1.ogg",
 "assets/audio/sfx/point_2.ogg",
 "assets/audio/sfx/point_3.ogg",
 "assets/audio/sfx/point_4.ogg",
 "assets/audio/sfx/point_5.ogg",
 "assets/audio/sfx/point_bad.ogg",
 "assets/audio/sfx/region_big.ogg",
 "assets/audio/sfx/region_close.ogg",
 "assets/audio/sfx/season_sweep.ogg",
 "assets/audio/sfx/tile_bounce.ogg",
 "assets/audio/sfx/tile_place_1.ogg",
 "assets/audio/sfx/tile_place_2.ogg",
 "assets/audio/sfx/tile_place_3.ogg",
 "assets/audio/sfx/tile_place_4.ogg",
 "assets/audio/soundtrack/autumn.mp3",
 "assets/audio/soundtrack/autumn.ogg",
 "assets/audio/soundtrack/birds.mp3",
 "assets/audio/soundtrack/birds.ogg",
 "assets/audio/soundtrack/crickets.mp3",
 "assets/audio/soundtrack/crickets.ogg",
 "assets/audio/soundtrack/harbour.mp3",
 "assets/audio/soundtrack/harbour.ogg",
 "assets/audio/soundtrack/rain.mp3",
 "assets/audio/soundtrack/rain.ogg",
 "assets/audio/soundtrack/sea.mp3",
 "assets/audio/soundtrack/sea.ogg",
 "assets/audio/soundtrack/spring.mp3",
 "assets/audio/soundtrack/spring.ogg",
 "assets/audio/soundtrack/stream.mp3",
 "assets/audio/soundtrack/stream.ogg",
 "assets/audio/soundtrack/summer.mp3",
 "assets/audio/soundtrack/summer.ogg",
 "assets/audio/soundtrack/wind.mp3",
 "assets/audio/soundtrack/wind.ogg",
 "assets/audio/soundtrack/winter.mp3",
 "assets/audio/soundtrack/winter.ogg",
 "assets/audio/soundtrack/winter_air.mp3",
 "assets/audio/soundtrack/winter_air.ogg",
 "assets/icons/icon-192.png",
 "assets/icons/icon-512.png",
 "assets/models/models.json",
 "campaign.css",
 "index.html",
 "manifest.webmanifest",
 "src/campaign/chapter.js",
 "src/campaign/interface.js",
 "src/core/math.js",
 "src/data/archetypes.js",
 "src/data/archipel.js",
 "src/data/balance.js",
 "src/data/campaign.js",
 "src/data/campaign_stars.js",
 "src/data/campaign_texts.js",
 "src/data/climates.js",
 "src/data/daily.js",
 "src/data/islands.js",
 "src/data/signatures.js",
 "src/data/story.js",
 "src/data/tempo.js",
 "src/data/tiles.js",
 "src/game/avenir.js",
 "src/game/board.js",
 "src/game/brume.js",
 "src/game/fauna.js",
 "src/game/feedback.js",
 "src/game/harmonie.js",
 "src/game/hex.js",
 "src/game/island.js",
 "src/game/paths.js",
 "src/game/queue.js",
 "src/game/routes.js",
 "src/game/rules.js",
 "src/game/seasonrules.js",
 "src/game/seasons.js",
 "src/game/water.js",
 "src/game/wishes.js",
 "src/install.js",
 "src/main.js",
 "src/village/daily.js",
 "style.css",
 "vendor/three.module.min.js"
]
// Runtime
const prefix='cent-saisons-2:'+self.registration.scope+':'
const cacheName=prefix+version
const root=new URL(self.registration.scope)
const resources=new Set(paths.map(p=>new URL(p,root).href))
self.addEventListener('install',event=>{
 // Le navigateur garde la version active si un seul fichier manque.
 event.waitUntil(caches.open(cacheName).then(cache=>
  cache.addAll([...resources].map(url=>new Request(url,{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
  await self.clients.claim()
 })())
})
async function audio(response,range){
 const match=/^bytes=(\d*)-(\d*)$/.exec(range)
 if(!match||(!match[1]&&!match[2]))return response
 const bytes=await response.blob(),size=bytes.size
 const start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]))
 const end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}})
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
  'Content-Range':`bytes ${start}-${end}/${size}`,'Accept-Ranges':'bytes',
  'Content-Length':String(end-start+1),'Content-Type':bytes.type
 }})
}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==root.origin)return
 if(req.mode==='navigate'&&url.pathname===root.pathname)url.pathname+='index.html'
 if(req.mode==='navigate')url.search=''
 if(!resources.has(url.href))return
 event.respondWith((async()=>{
  const hit=await (await caches.open(cacheName)).match(url.href)
  if(!hit)return fetch(req)
  const range=req.headers.get('range')
  return range?audio(hit,range):hit
 })())
})
