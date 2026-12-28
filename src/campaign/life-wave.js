import {key} from '../game/hex.js'

// Le nombre de vrais voisins et le palier du lieu sont distincts.
// Une côte peut nourrir une terre, mais ne joue pas la phrase des six côtés.
export function response(v,tile){
 const state=v?.after,cell=state?.cells.get(key(tile.q,tile.r))
 if(!cell?.good)return null
 const n=cell.good,near=cell.links.filter(e=>e.pts>0).map(e=>e.tile)
 const cells=new Set([cell.tile,...near])
 if(n>=4)for(const t of near){
  for(const e of state.cells.get(key(t.q,t.r))?.links||[]){
   if(e.pts>0)cells.add(e.tile)
  }
 }
 return {n,groups:[{family:'breath',cells:[...cells]}],strength:[0,.19,.33,.51,.64,.8,1][n]}
}

// Une seule petite rafale, attachée aux couronnes existantes. Les deux
// premiers contacts utilisent uniquement le vent du matériau de terrain.
export function gust({pulse,tiles,season,batch,leaf,paint,stamp,color,lean}){
 if(pulse.n<3)return
 const byId=new Map(tiles.map(t=>[key(t.q,t.r),t]))
 const spots=pulse.groups[0].cells.map(c=>byId.get(key(c.q,c.r)))
  .filter(t=>t&&!t.dormant&&t.f!==4&&!t.legend)
 if(!spots.length)return
 const n=Math.min(lean?9:20,spots.length*3,pulse.n*3)
 const m=batch(leaf,paint,n)
 m.visible=false
 const tones=[['e9bebe','fff2e4'],['b2ba5c','91ad5d'],['d79a4c','b36938'],['dbe8ed','fbf7f1']][season]
 const starts=Array.from({length:n},(_,i)=>{
  const t=spots[i%spots.length],a=i*2.399
  const x=t.x+.9*Math.cos(a),z=t.z+.85*Math.sin(a)
  m.setColorAt(i,color(tones[i%2]))
  return {x,z,y:t.H(x,z)+(t.f===1?.92:t.f===2?.62:.17),delay:.78+.057*(i%spots.length)+.08*(i%3)}
 })
 return (time,level)=>{
  m.visible=level>0&&time>.76&&time<3.12
  if(!m.visible)return
  for(const [i,p] of starts.entries()){
   const u=Math.min(1,Math.max(0,(time-p.delay)/1.39)),k=.059*level*Math.sin(Math.PI*u)
   stamp(m,i,p.x+u*1.22,p.y+.51*Math.sin(u*3.47),p.z+.28*Math.sin(u*5+i),k,k*.18,k*.5,u*6,i+u*3,u*8)
  }
  m.instanceMatrix.needsUpdate=true
 }
}

// Les clôtures importantes font vivre deux foyers au plus, la brise relie
// le reste du groupe. Les mêmes géométries que celles du décor sont réutilisées.
export function celebration({groups,tiles,water,season,dark,storm,awake,lean,batch,leaf,paint,stamp,color}){
 const map=new Map(tiles.map(t=>[key(t.q,t.r),t]))
 const regions=groups.map(g=>g.cells.map(c=>map.get(key(c.q,c.r))).filter(Boolean)).filter(r=>r.length)
 const level=r=>r.reduce((n,t)=>n+(t.vital?.level||0),0)/r.length
 regions.sort((a,b)=>level(b)-level(a)||b.length-a.length)
 const strength=.72+.075*level(regions[0])
 const jobs=[]
 let stream
 for(const cells of regions.slice(0,lean?1:2)){
  const vigor=level(cells),n=Math.min(lean?3:6,2+Math.round(.7*vigor))
  for(let i=0;i<n;i++){
   const t=cells[i%cells.length],a=i*2.4+t.q*1.7+t.r
   const f=t.f,win=season===3
   let x=t.x+.81*Math.sin(a),z=t.z+.85*Math.cos(a)
   const kind=['kite','grove','fair','wings','trout','flock','wind','reed','seeds','spray','petals','wool'][f]
   if(!kind)continue
   if(f===4){
    const body=water.get(key(t.q,t.r))
    if(body?.kind==='river'&&!body.inlet43)stream??=body.streamPath
    if(win||i>1||t.bridge)continue
    let j=0
    while(j<18&&![0,.17,-.17].every(d=>t.water(x+d,z)<-.12)){
     x=t.x+Math.sin(j*2.39+a)*.056*j
     z=t.z+Math.cos(j*2.39+a)*.056*j++
    }
    if(t.water(x,z)>=-.12)continue
   }
   const y=f===4?.015:t.H(x,z)
   const delay=.86+i*.154+jobs.length*.012
   jobs.push({x,y,z,kind,delay,a,i,win})
  }
 }
 if(!jobs.length)return {stream,strength}
 const m=batch(leaf,paint,jobs.length*5)
 m.visible=false
 const tones={kite:'654333',grove:'698740',fair:dark?'ffc271':'da6f49',wings:'ffcb67',trout:'659695',flock:'75604a',wind:'cfbc89',reed:'86c1b6',seeds:'ddd5ae',spray:'e4efe5',petals:season===0?'ffd0d5':'c29752',wool:'f5edcb'}
 const {sin,cos,PI}=Math
 // Un vol ne se déclenche qu’aux heures compatibles avec la faune.
 for(const j of jobs){
  const k=j.kind
  j.bird=(k==='kite'||k==='flock'||k==='grove'&&j.i<2)&&!dark&&!storm&&awake(k==='kite'?'eagle':'swallow')
  j.fly=!j.win&&!dark&&!storm&&((k==='wings'&&awake('butterfly'))||k==='reed'&&awake('dragonfly'))
  j.tone=j.bird?'524437':j.win&&k!=='fair'?'e0edf3':tones[k]
 }
 function move(time,level){
  let count=0
  function piece(tone,...coords){
   m.setColorAt(count,color(tone))
   stamp(m,count++,...coords)
  }
  for(const {x,y,z,a,i,kind:k,delay,bird,fly,tone} of jobs){
   const u=(time-delay)/(k==='trout'?1.02:1.75)
   if(u<=0||u>=1||!level)continue
   const size=Math.min(1.2,level)*Math.min(1,6*u,5*(1-u))
   if(bird||fly){
    const b=bird?.143:.072,h=bird?1.47:.34
    const px=x+(bird?2.54:.7)*u,pz=z+.36*sin(u*4+a)
    const py=y+h*(1+.62*u)+.096*sin(7*u+i)
    const turn=.86*sin(u*(bird?28:59)+a)
    piece(tone,px,py,pz,b*.66*size,b*.17*size,b*.17*size)
    for(const d of [-1,1])piece(tone,px,py+b*sin(turn)*.48,pz+d*b*cos(turn)*.48,
     b*.34*size,b*.075*size,b*.61*size,-d*turn,-.27*d)
   }else if(k==='trout'){
    if(u<.61){
     const f=u/.61,s=.094*size
     piece(tone,x+.32*f-.16,y+.23*sin(f*PI),z,s,s*.35,s*.28,0,0,(.5-f)*2.5)
    }else for(let j=0;j<5;j++){
     const v=(u-.61)/.39,r=.18*v
     piece('effff9',x+.16+r*cos(j*2.4),y+.094*sin(v*PI),z+r*sin(j*2.4),.034*size,.019*size,.021*size)
    }
   }else if(k==='fair'){
    const s=.071*size,py=y+.47+u*1.38,px=x+.28*u
    piece(i%2?tone:'ffe09f',px,py,z,s,s*1.26,s,.12,a,.17)
    piece('915b3c',px,py-s*1.2,z,s*.36,s*.31,s*.36)
   }else{
    const h=k==='spray'?.19:k==='petals'?.86:k==='grove'?1.1:.38
    const s=size*(k==='seeds'?.034:.051)
    piece(tone,x+1.23*u,y+.054+h*(k==='petals'?1-u:sin(PI*u)),z+.22*sin(a+u*6),s,s*.31,s*.68,a+u*6,a,u*8)
   }
  }
  m.visible=count>0
  if(count){m.count=count;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}
 }
 return {move,stream,strength}
}
