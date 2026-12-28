// Un seul point de retour. La copie vient de la dernière ouverture validée
// ou de la dernière partie enregistrée avant un import. Aucun décodage par pose.
export function rescue(key,opening){
 const spare=key+'.previous'
 let saved=opening
 function read(storage){
  if(typeof storage?.removeItem==='function')try{return storage.getItem(spare)}catch{}
  return null
 }
 function write(storage,raw,{replace=false,reset=false}={}){
  const before=replace?saved:opening
  const local=typeof storage?.removeItem==='function'
  function restore(old){
   if(old)try{storage.setItem(spare,old)}catch{}
  }
  if(reset){
   const old=read(storage)
   if(local)storage.removeItem(spare)
   try{storage.setItem(key,raw)}catch(e){restore(old);throw e}
  }else{
   try{storage.setItem(key,raw)}
   catch(e){
    // La campagne a priorité sur la copie lorsque le quota se resserre.
    const backup=e?.name==='QuotaExceededError'&&read(storage)
    if(!backup)throw e
    storage.removeItem(spare)
    try{storage.setItem(key,raw)}catch(error){restore(backup);throw error}
   }
  }
  saved=raw
  if(local&&!reset&&before&&before!==raw){
   try{storage.setItem(spare,before)}catch{}
  }
  if(replace||reset||opening!==raw)opening=null
 }
 return {read,write}
}
