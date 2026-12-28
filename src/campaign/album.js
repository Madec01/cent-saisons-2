// Les copies locales restent hors de l’export JSON et du cache de l’application.
const $=id=>document.getElementById(id)
const limit=12
const dbName='cent-album-'+new URL('.',location.href).pathname
let connection
function database(){
 if(connection)return connection
 connection=new Promise((resolve,reject)=>{
  const request=indexedDB.open(dbName,2)
  request.onerror=()=>reject(request.error)
  request.onblocked=()=>notice('Ferme les autres fenêtres du jeu pour mettre à jour l’album.')
  request.onupgradeneeded=e=>{
   const db=request.result
   const album=e.oldVersion?request.transaction.objectStore('views'):db.createObjectStore('views',{autoIncrement:true})
   const book=db.createObjectStore('portraits',{keyPath:'species'})
   // En v1, un lien vers l’album tenait lieu de portrait. En parcourant
   // les clés dans l’ordre, la dernière photo encore liée l’emporte.
   if(e.oldVersion){
    const scan=album.openCursor()
    scan.onsuccess=()=>{
     const cursor=scan.result
     if(!cursor)return
     const {species,blob}=cursor.value
     if(species&&blob)book.put({species,blob})
     cursor.continue()
    }
   }
  }
  request.onsuccess=()=>{
   const db=request.result
   db.onversionchange=()=>{db.close();connection=null}
   db.onclose=()=>{connection=null}
   resolve(db)
  }
 }).catch(error=>{connection=null;throw error})
 return connection
}
async function transaction(mode,work){
 const db=await database()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['views','portraits'],mode)
  tx.onabort=()=>reject(tx.error)
  try{
   const result=work(tx.objectStore('views'),tx.objectStore('portraits'))
   tx.oncomplete=()=>resolve(result?.result)
  }catch(e){tx.abort();reject(e)}
 })
}
let timer
function notice(text){
 const tip=$('albumHint')
 tip.textContent=text;tip.hidden=false
 clearTimeout(timer)
 timer=setTimeout(()=>tip.hidden=true,3700)
}
// Après la migration, chaque collection est indépendante de l’autre.
const portraits=new Map()
async function readPortraits(){
 const photos=await transaction('readonly',(_,book)=>book.getAll())
 portraits.clear()
 for(const {species,blob} of photos)portraits.set(species,blob)
}
export const portraitOf=id=>portraits.get(id)
export async function detachPortrait(id){
 await transaction('readwrite',(_,book)=>book.delete(id))
 portraits.delete(id)
}
export function keepPhoto(source,caption,species,stored){
 if(!$('albumHint'))return
 try{
  const sheet=document.createElement('canvas'),s=Math.min(1,1080/Math.max(source.width,source.height))
  sheet.width=Math.round(source.width*s);sheet.height=Math.round(source.height*s)
  sheet.getContext('2d').drawImage(source,0,0,sheet.width,sheet.height)
  sheet.toBlob(blob=>{
   if(!blob){notice('Copie indisponible dans l’album');return}
   transaction('readwrite',(store,book)=>{
    store.add({caption,blob})
    if(species)book.put({species,blob})
    const keys=store.getAllKeys()
    keys.onsuccess=()=>{for(const key of keys.result.slice(0,-limit))store.delete(key)}
    return keys
   }).then(keys=>{
    if(species){
     const replacement=portraits.has(species)
     portraits.set(species,blob)
     stored?.()
     notice(replacement?'Photo du carnet remplacée · Cliché ajouté à l’album':'Photo ajoutée au carnet et à l’album')
    }else notice(keys.length===1?'Photo conservée dans Journal de bord → Album du voyageur':'Photo ajoutée à l’album')
   }).catch(()=>notice('Album local indisponible'))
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
     transaction('readwrite',store=>store.delete(key)).then(render).catch(()=>remove.textContent='Réessayer')
    }
    figure.append(img,name,save,remove)
    list.append(figure)
   }
  }).catch(()=>list.textContent='Stockage local indisponible sur cet appareil.')
 }
 $('openAlbum').onclick=()=>{panel.showModal();panel.scrollTop=0;render()}
}
