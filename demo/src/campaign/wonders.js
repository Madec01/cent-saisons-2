// Les cachets sont une mémoire du voyage, indépendante du calcul des points.
// Une empreinte reste acquise si on revient sur sa dernière graine.
export const wonders=[
 [1,'L’écho de Portécume','À Portécume, pose de l’eau entre une montagne et un hameau.','Un enfant a crié depuis la jetée. Le village d’en face lui a rendu sa voix.','Paysages',4]
].map(([id,title,rule,story,group,first=1])=>({id,title,rule,story,group,first}))

const edition=1
const noDate=0
export const catalogue=limit=>wonders.filter(w=>w.first<=limit)
export const needsHistory=value=>value.wonders?.edition!==edition
export function recordBoard(game,turns,offer){
 if(game.def.id===4&&turns.some(t=>t.result.base.some(b=>b.label==='écho'&&b.pts>0)))offer(1,4)
}

function register(limit,stamps,when,fresh){
 return (id,island)=>{
  const w=wonders[id-1]
  if(!w||stamps[id]||w.first>limit||island<1||island>limit)return
  stamps[id]={island,when}
  fresh.push(id)
 }
}

// Une ancienne partie donne uniquement les preuves conservées dans le
// souvenir ou le journal. Ne pas inventer une date pour ces retrouvailles.
export function readWonders(value,out,limit,history){
 const stamps={},fresh=[]
 const source=value.wonders?.stamps
 for(const {id} of catalogue(limit)){
  const mark=source?.[id],island=mark?.island
  if(!Number.isInteger(island)||island<1||island>limit||!(out.runs[island]||out.memories[island]))continue
  const when=Number.isSafeInteger(mark.when)&&mark.when>0&&mark.when<=Date.now()+86400000?mark.when:noDate
  stamps[id]={island,when}
 }
 const offer=register(limit,stamps,noDate,fresh)
 for(const [id,island] of history||[])offer(id,island)
 if(value.wonders||history)out.wonders={edition:history?edition:value.wonders.edition,stamps}
 return fresh
}

// Préparer les cachets avant l’écriture et les annoncer seulement si celle-ci
// réussit. Les créations de dioramas et les simulations n’installent pas ce suivi.
export function prepareWonders(c,limit,event){
 const data=c.data,old=data.wonders
 const stamps={...old?.stamps},fresh=[]
 const offer=register(limit,stamps,Date.now(),fresh)
 if(c.game&&c.run&&(c.run===data.runs[c.id]||c.run===data.memories[c.id]))
  recordBoard(c.game,c.turns,offer)
 if(!fresh.length)return
 data.wonders={edition,stamps}
 return success=>{
  if(!success){
   if(old)data.wonders=old
   else delete data.wonders
  }else c.onWonders?.(fresh,false)
 }
}
