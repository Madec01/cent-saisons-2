// Le massif et son incision sont dans le repère du monde. Les cases ne
// servent qu'à trouver les tronçons proches, jamais à dessiner les parois.
const {hypot,min,max,abs,sin}=Math
const ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k)
const river=t=>t.waterKind==='river'&&!t.inlet
const passable=t=>river(t)&&!t.bridge&&!t.berths&&!t.channels415?.length&&(!t.landscape||t.landscape.seed==='gorges')

export function planRavines(tiles){
 for(const t of tiles){delete t.ravine;delete t.canyon;delete t.pool}
 for(const bed of tiles){
  if(!passable(bed))continue
  const sides=bed.near37.filter(t=>t.f===0&&!t.landscape&&!t.legend)
  const peaks=sides.filter(t=>sides.some(b=>(t.x-bed.x)*(b.x-bed.x)+(t.z-bed.z)*(b.z-bed.z)<-4.8))
  const seed=bed.landscape?.seed==='gorges'
  if(!peaks.length&&!seed)continue
  bed.ravine={peaks,seed,high:seed?1.32:min(1.34,.54*max(1.35,...peaks.map(t=>t.geo.peak)))}
 }
}

// Sur le même ruban que le courant, les abscisses et les normales restent
// continues d'une rive à l'autre. Le bassin est choisi une fois par vallée.
export function carveValleys(cells,tiles){
 if(!cells.some(t=>t.ravine))return
 const points=[],sections=[]
 let length=0
 function add(p){
  const a=points.at(-1)
  if(a){
   const dx=p.x-a.x,dz=p.z-a.z,l=hypot(dx,dz)
   if(l<1e-5)return
   sections.push({...a,dx:dx/l,dz:dz/l,l})
   length+=l
  }
  points.push({...p,s:length})
 }
 for(const [i,t] of cells.entries()){
  const arms=t.stream.arms
  const incoming=arms.find(a=>i?a.to===cells[i-1]:a.to.spring)
  const outgoing=arms.find(a=>a.to===(t.outlet||cells[i+1]))
  if(!incoming||!outgoing)return
  for(const p of incoming.points.slice().reverse())add(p)
  t.station=length
  for(const p of outgoing.points)add(p)
 }
 const active=cells.filter(t=>t.ravine)
 const deep=active.length>1
 const basin=active.find(t=>t.ravine.seed)||active[0]
 const pointAt=s=>points.reduce((best,p)=>abs(p.s-s)<abs(best.s-s)?p:best)
 const pool=pointAt(min(length-1.42,basin.station+.63))
 const strength=deep||basin.ravine.seed?1:.54
 const protectedBeds=cells.filter(t=>!passable(t))
 const signature=[pool.x,pool.z,strength,...active.map(a=>[a.q,a.r,a.ravine.high])].join(':')
 for(const t of cells)if(passable(t)){
  // Le bassin s'élargit selon une seule empreinte ovale, même à cheval sur deux sols.
  t.pool={...pool,strength,protectedBeds}
  t.stream.signature+='|'+signature
 }
 for(const a of sections){
  a.high=0
  for(const t of active){
   const k=ease((3.93-abs(t.station-a.s))/2.86)
   a.high=max(a.high,t.ravine.high*k*(deep?1.17:.86))
  }
  a.high*=ease((length-a.s)/1.69)
  for(const t of protectedBeds)a.high*=ease((abs(t.station-a.s)-1.44)/1.35)
 }
 for(let i=0;i<sections.length;i++)sections[i].end=sections[i+1]?.high||0
 for(const t of tiles){
  if(t.f!==0&&!passable(t)||t.f===0&&t.landscape)continue
  const nearby=sections.filter(a=>(a.high||a.end)&&hypot(t.x-a.x,t.z-a.z)<4.84)
  if(!nearby.length)continue
  const borders=tiles.filter(n=>n!==t&&n.f!==0&&!passable(n)&&hypot(t.x-n.x,t.z-n.z)<5.4)
  ;(t.canyon??=[]).push({nearby,beds:active,borders})
 }
}

export function incision(t,x,z,h,margin,noise){
 for(const {nearby,borders} of t.canyon){
  let best=2.4**2,side,s,H
  for(const a of nearby){
   const u=x-a.x,v=z-a.z,k=max(0,min(a.l,u*a.dx+v*a.dz))
   const d=(u-k*a.dx)**2+(v-k*a.dz)**2
   if(d>=best)continue
   best=d;side=v*a.dx-u*a.dz;s=a.s+k;H=a.high+(a.end-a.high)*k/a.l
  }
  if(!H)continue
  const d=Math.sqrt(best)
  // Se fondre dans les terres sans relief. Aux raccords internes, les
  // deux sols échantillonnent exactement le même massif.
  let fade=ease((2.4-d)/.94)
  for(const n of borders)fade*=ease(-margin(x-n.x,z-n.z)/1.32)
  if(!fade)continue
  const n=noise(x*1.35,z*1.35),fault=noise(x*4.2,z*4.2)
  const tilt=Math.sign(side)*sin(s*1.24+.7)
  const height=H*(.97+.16*tilt+.11*sin(s*2.35)+.28*n+.11*fault)
  const shoulder=d-.21+.12*n
  const steep=.7-.33*tilt+.14*sin(s*.87)
  const wall=.46*ease(shoulder/steep)+.29*ease((shoulder-.19)/.33)+.25*ease((shoulder-.58-.15*tilt)/.38)
  const notch=.115*ease((.057-abs(n+.06*sin(s*6)))/.05)
  h=max(h,fade*(height*wall-notch))
 }
 return h
}

// Les deux talus d'une même coupe partagent leurs strates.
const stone=[
 ['514f4e','736d68','817e79','655f59'],
 ['855e59','b57e71','c39382','996e63'],
 ['384b4d','586964','657671','495b59'],
 ['823f30','ad5738','c7784f','a9583d']
]
export function strata(t,x,y,z,noise){
 const band=y*14+1.13*sin(x*.93+z*.44)+1.2*noise(x*1.23,z*1.23)
 const layer=sin(band)+.33*sin(band*2.33)
 return stone[t.gorge?3:t.wind?2:t.opal?1:0][y<.16?0:layer<-.67?3:layer>.53?2:1]
}

// Dans un massif sec, ouvrir seulement le col intérieur le plus long.
// Le creux reste au-dessus du niveau marin et meurt avant les deux sommets.
export function dryPasses(links){
 const used=new Set()
 for(const link of links.slice().sort((a,b)=>b.len-a.len||a.p.x-b.p.x||a.p.z-b.p.z)){
  const {a,b}=link
  if(used.has(a)||used.has(b)||a.landscape||b.landscape||a.legend||b.legend)continue
  if([a,b].some(t=>t.near37.some(n=>n.f===4||n.f===7)))continue
  if(!a.near37.some(n=>n!==b&&n.f===0)&&!b.near37.some(n=>n!==a&&n.f===0))continue
  used.add(a);used.add(b)
  a.dryPass=b.dryPass=link
 }
}
export function dryCut(link,x,z,h,noise){
 const {p,dx,dz,len,bend}=link,u=x-p.x,v=z-p.z
 const along=(u*dx+v*dz)/len
 if(along<.27||along>.73)return h
 const side=u*dz-v*dx+bend*sin(Math.PI*along)+.14*noise(x*2,z*2)
 const cut=ease((.52-abs(side))/.41)*ease((.23-abs(along-.5))/.16)
 return h-max(0,h-.19-.065*noise(x*4,z*4))*cut*.81
}

// Les parois sont triangulées pour le relief. Raccorder leur matière par
// sommet, sans souder la géométrie des sols, des bords ou de l'eau.
export function weatherRock(g,banks){
 const p=g.attributes.position.array,c=g.attributes.color.array,n=g.attributes.normal.array
 const vertices=new Map(),rows=[]
 for(const bank of banks){
  if(!bank.cliff)continue
  for(const start of bank.faces||bank.bed){
   for(let i=start;i<start+9;i+=3){
    const y=p[i+1]
    if(y<.075)continue
    // Les bords de deux secteurs sont identiques à l'arrondi près.
    const key=Math.round(p[i]*4096)*4194304+Math.round(p[i+2]*4096)
    let v=vertices.get(key)
    if(!v){
     v={r:0,g:0,b:0,x:0,y:0,z:0,count:0,indices:[]}
     vertices.set(key,v);rows.push(v)
    }
    v.r+=c[i];v.g+=c[i+1];v.b+=c[i+2]
    v.x+=n[i];v.y+=n[i+1];v.z+=n[i+2]
    v.count++;v.indices.push(i)
   }
  }
 }
 for(const v of rows){
  const length=hypot(v.x,v.y,v.z)||1
  const x=v.x/length,y=v.y/length,z=v.z/length
  for(const i of v.indices){
   const blend=ease((p[i+1]-.075)/.14)
   // Préserver les cassures franches des corniches.
   const k=blend*.76*ease((n[i]*x+n[i+1]*y+n[i+2]*z-.23)/.51)
   const u=n[i]+k*(x-n[i]),a=n[i+1]+k*(y-n[i+1]),b=n[i+2]+k*(z-n[i+2])
   const l=hypot(u,a,b)||1
   n[i]=u/l;n[i+1]=a/l;n[i+2]=b/l
   const mix=blend*.96
   c[i]+=mix*(v.r/v.count-c[i])
   c[i+1]+=mix*(v.g/v.count-c[i+1])
   c[i+2]+=mix*(v.b/v.count-c[i+2])
  }
 }
}
