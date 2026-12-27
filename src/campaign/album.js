// Les copies locales restent hors de l’export JSON et du cache de l’application.
const $=id=>document.getElementById(id)
const limit=12
const dbName='cent-album-'+new URL('.',location.href).pathname
let connection
function transaction(mode,work){
 return new Promise((resolve,reject)=>{
  const run=()=>{
   try{
    const tx=connection.transaction('views',mode)
    tx.onabort=()=>reject(tx.error)
    let result=work(tx.objectStore('views'))
    tx.oncomplete=()=>resolve(result?.result)
   }catch(e){reject(e)}
  }
  if(connection)return run()
  const request=indexedDB.open(dbName,1)
  request.onerror=()=>reject(request.error)
  request.onupgradeneeded=()=>request.result.createObjectStore('views',{autoIncrement:true})
  request.onsuccess=()=>{connection=request.result;run()}
 })
}
let timer
function notice(text){
 const tip=$('albumHint')
 tip.textContent=text;tip.hidden=false
 clearTimeout(timer)
 timer=setTimeout(()=>tip.hidden=true,3700)
}
// Les liens restent locaux. Délier ne supprime pas le cliché de l’album.
const portraits=new Map()
async function readPortraits(){
 const photos=await transaction('readonly',store=>store.getAll())
 portraits.clear()
 for(const {species,blob} of photos)if(species)portraits.set(species,blob)
}
export const portraitOf=id=>portraits.get(id)
export async function detachPortrait(id){
 await transaction('readwrite',store=>{
  const request=store.openCursor()
  request.onsuccess=()=>{
   const cur=request.result
   if(!cur)return
   const row=cur.value
   if(row.species===id){delete row.species;cur.update(row)}
   cur.continue()
  }
 })
 portraits.delete(id)
}
export function keepPhoto(source,caption,species){
 if(!$('albumHint'))return
 try{
  const sheet=document.createElement('canvas'),s=Math.min(1,1080/Math.max(source.width,source.height))
  sheet.width=Math.round(source.width*s);sheet.height=Math.round(source.height*s)
  sheet.getContext('2d').drawImage(source,0,0,sheet.width,sheet.height)
  sheet.toBlob(blob=>{
   if(!blob){notice('Copie indisponible dans l’album');return}
   transaction('readwrite',store=>{
    store.add({caption,blob,species})
    const keys=store.getAllKeys()
    keys.onsuccess=()=>{for(const key of keys.result.slice(0,-limit))store.delete(key)}
    return keys
   }).then(keys=>notice(keys.length===1?'Photo conservée dans Journal de bord → Album du voyageur':'Photo ajoutée à l’album')).then(readPortraits)
    .catch(()=>notice('Album local indisponible'))
  },'image/jpeg',.88)
 }catch{notice('Copie indisponible dans l’album')}
}
export function bindAlbum(){
 readPortraits().catch(()=>{})
 const panel=$('photoAlbum'),list=$('albumGrid'),urls=[]
 function clear(){
  list.replaceChildren()
  while(urls.length)URL.revokeObjectURL(urls.pop())
 }
 panel.addEventListener('close',clear)
 function render(){
  clear()
  const rows=[]
  transaction('readonly',store=>{
   const request=store.openCursor(null,'prev')
   request.onsuccess=()=>{
    const cursor=request.result
    if(cursor){rows.push([cursor.key,cursor.value]);cursor.continue()}
   }
  }).then(()=>{
   if(!panel.open)return
   if(!rows.length)list.textContent='En jeu, touche l’appareil photo. Tu peux aussi garder la carte postale après le survol.'
   for(const [key,{blob,caption}] of rows){
    const figure=document.createElement('figure'),url=URL.createObjectURL(blob)
    urls.push(url)
    const img=new Image()
    img.src=url;img.alt=caption
    const name=document.createElement('figcaption')
    name.textContent=caption
    const save=document.createElement('a')
    save.download='Cent-Saisons-'+key+'.jpg';save.href=url;save.textContent='Télécharger'
    const remove=document.createElement('button')
    remove.textContent='Retirer'
    remove.onclick=()=>{
     if(remove.textContent==='Retirer'){remove.textContent='Confirmer';return}
     transaction('readwrite',store=>store.delete(key)).then(readPortraits).then(render).catch(()=>remove.textContent='Réessayer')
    }
    figure.append(img,name,save,remove)
    list.append(figure)
   }
  }).catch(()=>list.textContent='Stockage local indisponible sur cet appareil.')
 }
 $('openAlbum').onclick=()=>{panel.showModal();panel.scrollTop=0;render()}
}
