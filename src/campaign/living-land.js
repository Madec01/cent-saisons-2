import {animalArt} from './nature-art.js'
// Les paliers ajoutent des détails à des positions stables. Aucun tirage dans
// la file, aucune mécanique de score ni de modification des terrains logiques.
const {hypot,abs,sin,cos,max,min,atan2,PI}=Math
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const woodland=t=>t.gorge?'Bois35Cedre':t.wind?'Bois35PinMaritime':t.opal?'Bois35PinMaritimeOpale':'Sapin-01'
const blossom=t=>t.opal?'ArmerieOpale':t.wind?'Bouquet3':t.gorge?'Bouquet1':'Bouquet2'

export function registerLand(model,T){
 model('Coquilles92',(b,c,r,put)=>{
  for(let i=0;i<4;i++)put(new T.IcosahedronGeometry(1).scale(.027,.016,.02),i%2?'f6e8cd':'e9b693',.066*cos(i*2.4),.008,.057*sin(i*2.4),0,i)
 })
 model('Vasque92',(b,c,r,put)=>{
  c('5b9e9c',.021,.151,.137,.017,10)
  for(let i=0;i<11;i++){
   const a=i*PI*2/11
   put(new T.IcosahedronGeometry(1).scale(.065,.049+.02*sin(i*4),.069),i%2?'9a8272':'756a60',.16*cos(a),.019,.15*sin(a),0,i)
  }
 })
 model('Crabe92',(b,c,r,put)=>{
  put(new T.IcosahedronGeometry(1).scale(.041,.024,.038),'c46335',0,.031,0)
  for(const s of [-1,1]){
   for(let j=0;j<3;j++)b('995332',s*.044,.014,(j-1)*.025,.054,.007,.008,-s*.54)
   put(new T.OctahedronGeometry(.019),'ed8647',s*.036,.043,.044)
   b('312632',s*.015,.051,.022,.009,.009,.009)
  }
 })
 model('Lessive91',b=>{
  for(const s of [-1,1])b('8d673f',s*.165,.092,0,.013,.191,.013)
  b('c4ae84',0,.17,0,.33,.007,.006)
  for(let i=0;i<3;i++){
   const h=i===1?.061:.099
   b(['f2eadc','bc7564','9aabb7'][i],(i-1)*.091,.173-h/2,0,.074,h,.011,.04*sin(i))
   b('bd9565',(i-1)*.091,.175,0,.011,.018,.014)
  }
 })
 // Trois hampes aux teintes de la région, visibles de près et peu coûteuses.
 for(const [suffix,colour] of Object.entries({Nord:'8295cd',Opale:'db82a1',Vent:'9b86c2',Gorge:'ed9543'})){
  model('Bouquet90'+suffix,(b,c,r,put)=>{
   for(let j=0;j<3;j++){
    const x=.044*cos(j*2.39),z=.055*sin(j*2.39),h=.156+.041*sin(j*4)
    c('597038',h*.45,.004,.006,h,3,x,z)
    for(let i=0;i<5;i++){
     const g=new T.OctahedronGeometry(1).scale(.023-i*.002,.019,.016)
     put(g,i===4?'f6e5c7':colour,x+.009*sin(i*3),h-.015*i,z,.3*i,i)
    }
   }
  })
 }
}

// Le terrain et son éventuelle terrasse partagent la même fonction de
// hauteur. Un emplacement inaccessible est ignoré, y compris à pleine vie.
export function cultivate(t,{hash,onPath,crop,season,obj,view}){
 const v=t.vital
 if(!v||t.dormant||t.ruin||t.legend||t.dry||t.landscape)return
 const {f,x:X,z:Z}=t,win=season===3,L=v.level
 const taken=t.buds=[]
 const local=t.wind?'Vent':t.gorge?'Gorge':t.opal?'Opale':''
 const at=(x,z,a)=>({x,z,y:t.H(x,z),a})
 function clear(p,r,steep){
  if(p.y<.03||dist(p,t)>1.65||onPath(p.x,p.z)||f===5&&crop(p.x,p.z))return false
  if(t.clear37?.some(c=>dist(c,p)<r+.34))return false
  if(t.trunks.some(([x,z])=>hypot(x-p.x,z-p.z)<r+.09)||taken.some(a=>dist(a,p)<r+a.r))return false
  const d=max(.05,r*.7)
  return max(...[[-d,0],[d,0],[0,d],[0,-d]].map(([u,w])=>abs(t.H(p.x+u,p.z+w)-p.y)))<steep
 }
 function spot(seed,r=.08,test=()=>true,steep=.062,origin=t,reach=1.58){
  for(let i=0;i<21;i++){
   const index=93000+seed*79+i,a=hash(23000+seed)*6.283+i*2.4
   const d=reach*(.25+.75*hash(index))
   const p=at(origin.x+cos(a)*d,origin.z+sin(a)*d,a)
   if(test(p)&&clear(p,r,steep))return p
  }
 }
 function put(n,id,p,k=1,r=.075,offset=-.011,angle=p?.a){
  if(!p||n>L)return
  obj(id,p.x,p.y+offset,p.z,k,angle,v.fresh&&v.from<n)
  taken.push({...p,r})
  if(/^(Bois35|Sapin|Saule|Sakura|Pommier)/.test(id))t.trunks.push([p.x,p.z])
  if(r>=.2)(t.lots??=[]).push({...p,rad:r})
  return p
 }
 // Les lisières défavorables gardent leurs propres matériaux, sans
 // détruire une construction ou un arbre installés au tour précédent.
 for(const {tile,pts} of v.links||[]){
  const q=tile.q-t.q,r=tile.r-t.r
  if(!pts)continue
  const a=atan2(3*r,Math.sqrt(12)*(q+.5*r))
  const salt=16+q*4+r
  for(let j=0;j<(pts>1?2:1);j++){
   const theta=a+.29*(hash(93050+salt)-.5)+j*.16
   const d=1.48+.11*hash(94050+salt+j)
   const p=at(X+d*cos(theta),Z+d*sin(theta),theta)
   if(!clear(p,.065,.09))continue
   const dry=tile.family==='sand'||f===9
   const wet=tile.family==='marsh'||f===7
   const id=pts>0?(win?'Roc-01':f===0?'Lichen87':f===1?'Fougere':f===3?'Corolles390':'Touffe390'):
    win?'Roc-01':dry?'Oyat37':wet?'Roseaux':tile.family==='heath'?'Bruyere35':'Bloc390'
   const fresh=v.placed?.q===tile.q&&v.placed?.r===tile.r
   put(fresh?L:0,id,p,win||id==='Bloc390'?.47:.87,.06,-.019)
  }
 }
 if(!L)return
 const tall='Bouquet90'+(t.gorge?'Gorge':t.wind?'Vent':t.opal?'Opale':'Nord')
 // Petites colonies indépendantes des frontières de la grille.
 function clump(n,id,count,seed,k=1){
  if(win||L<n)return
  const p=put(n,id,spot(seed),k)
  if(!p)return
  for(let i=1;i<count;i++)put(n,i%3?id:'Corolles390',spot(seed+i,.072,()=>true,.05,p,.45),k*(.67+.34*hash(seed*100+i)))
  return p
 }
 if(f===0){
  const safe=p=>p.y<min(1.11,t.geo.peak*.67)&&p.y>.13&&
   !t.near37.some(a=>a.f===4&&dist(a,p)<2.57)
  if(!win)put(1,'Lichen87',spot(1,.08,safe,.13),1.2)
  if(L>=2)put(2,woodland(t),spot(2,.18,safe,.19),.77,.16,-.052)
  if(L>=3)put(3,t.opal||t.wind||t.gorge?woodland(t):'Bois35Meleze',spot(3,.16,safe,.162),.93,.15,-.057)
  if(L>=4){
   const ledge=spot(4,.13,p=>p.y>.27&&p.y<t.geo.peak*.76,.096)
   put(4,t.gorge?'Bloc39Gres':t.opal?'Bloc39Opale1':'Bloc391',ledge,.88,.13,-.077)
   t.aerie=spot(5,.15,safe,.062)
  }
  if(L>=5&&!win)put(5,tall,spot(6,.09,safe,.096),1.25)
  if(L===6)put(6,woodland(t),spot(7,.21,safe,.179),1.2,.19,-.063)
 }else if(f===1){
  if(!win)put(1,'Fougere',spot(8),1.18)
  clump(2,blossom(t),3,9,.88)
  if(L>=3&&!win)put(3,'Lichen87',spot(12),1.22)
  if(L>=4){
   put(4,'Souche35',spot(13,.13),.79,.11)
   if(!win)clump(4,'Champignon',3,14)
  }
  if(L>=5)put(5,'BoisMort415',spot(17,.22,()=>true,.045),.76,.21)
  if(L===6&&!win)clump(6,tall,4,18,1.1)
 }else if(f===3){
  clump(1,'Corolles390',3,22)
  clump(2,'Bouquet0',3,25,.86)
  t.meadowBloom=clump(3,'Boutons-or',4,28,1.05)
  clump(4,blossom(t),5,32,1.13)
  clump(5,tall,4,37,1.1)
  clump(6,tall,6,41,1.32)
 }else if(f===2){
  const outside=p=>dist(p,t)>.79&&p.y>.083&&p.y<.34
  if(!win)put(1,'Jardin',spot(50,.14,outside),.78,.14)
  if(L>=2)put(2,win?'Banc310':'Lessive91',spot(51,.18,outside,.034),.86,.18)
  if(L>=3)put(3,'Tonneaux310',spot(52,.091,outside),.88,.096)
  if(L>=4){
   const person=spot(53,.13,p=>outside(p)&&dist(t,p)<1.17,.029)
   if(person)t.host={...person,yaw:atan2(X-person.x,Z-person.z),title:'Le jardin du bourg'}
   if(!win)clump(4,blossom(t),3,54,.96)
  }
  if(L>=5){
   const p=spot(57,.13,outside,.031)
   put(5,'Cagette36',p,.95,.13)
  }
  if(L===6){
   const p=spot(58,.23,outside,.037)
   if(p)put(6,'Tour'+local,p,.64,.24,-.024)
  }
 }else if(f===5){
  const slope=p=>p.y>.078&&p.y<.31
  clump(1,blossom(t),3,59,.97)
  if(L>=2&&!win)put(2,t.wind?'Pieu37':'Jardin',spot(62,.13,slope),.81,.13)
  if(L>=3)put(3,season===2?'Gerbe87':'Panier36',spot(63,.11,slope),1.01,.11)
  if(L>=4&&!win){
   const p=spot(64,.13,slope,.033)
   if(p)t.host={...p,yaw:atan2(X-p.x,Z-p.z),title:'Le glanage'}
  }
  if(L>=5)put(5,t.farm?'Charrette36':'Ferme'+local,spot(65,.24,slope,.031),.72,.24,-.021)
  if(L===6){
   put(6,'Tonneaux310',spot(66,.14,slope),1,.13)
   if(!win)clump(6,tall,3,67)
  }
 }else if(f===10){
  const free=p=>!t.hive37||dist(t,p)>.72
  clump(1,blossom(t),3,70)
  if(L>=2)put(2,'Jardin',spot(73,.11,free),.65,.115)
  if(L>=3){
   if(!t.hive37)t.apiary=put(3,'Ruche37',spot(74,.17,free),.92,.17)
   t.meadowBloom=clump(3,'Boutons-or',4,75)
  }
  if(L>=4)put(4,t.gorge?'Bois35Olivier':t.wind?'Bois35Erable':'Bois35Noyer',spot(79,.23,free),1.03,.22,-.031)
  if(L>=5&&!win){
   const p=spot(80,.12,free)
   put(5,season===2?'Cagette36':'Panier36',p,.94,.13)
   if(p&&season===2)put(5,'Pommes37',p,.7,.08,.063)
  }
  if(L===6)put(6,t.gorge?'Bois35Abricot':t.wind?'Sakura':'Bois35Poirier',spot(81,.22,free),1.46,.22,-.035)
 }else if(f===11){
  const verge=p=>dist(p,t)>.55&&dist(p,t)<1.1&&(!t.shed37||p.z>Z-.2)
  clump(1,'Corolles390',3,82,.73)
  if(L>=2){
   const id=t.shed37?'Muret3100':'Abreuvoir37'
   if(put(2,id,spot(85,.16,verge),.92,.16))t.waterTrough=!t.shed37
  }
  if(L>=3)put(3,'Botte36',spot(86,.12,verge),.9,.12)
  if(L>=4)put(4,'Panier36',spot(87,.1,verge),.92,.1)
  if(L>=5)put(5,'Muret3101',spot(88,.13,verge),.9,.13)
  if(L===6){
   put(6,woodland(t),spot(89,.19,verge),1.13,.19,-.036)
   clump(6,tall,3,90)
  }
 }else if(f===4||f===7){
  const wet=f===7,swift=t.stream||t.inlet
  const bank=p=>t.water(p.x,p.z)<.38&&p.y<.195
  const edge=(i,r=.08)=>spot(i,r,bank,.113)
  put(1,win?'Roc-01':'Roseaux',edge(93),.88)
  if(L>=2)put(2,win||swift?'WetRoc-02':'Massette37',edge(94),.81,.08,-.032)
  if(!win&&!swift&&L>=2){
   for(let i=0;i<34;i++){
    const a=hash(8618)*6.28+i*2.39,d=.8+hash(952+i)*.76
    const p=at(X+d*cos(a),Z+d*sin(a),a)
    if(p.y>-.05||t.water(p.x,p.z)>-.124||onPath(p.x,p.z))continue
    put(2,t.wind?'Nenuphar37Lotus':'Nenuphar37',{...p,y:0},1.15,.095,-.004)
    break
   }
  }
  if(L>=3)put(3,'WetRoc-02',edge(95),.71,.095,-.042)
  if(L>=4)put(4,wet?'Saule':'Bois35Aulne',edge(96,.18),.86,.18,-.045)
  if(L>=5){
   t.hide=edge(97,.13)
   if(wet)put(5,'Nid87',edge(98,.1),.83,.1,.005)
  }
  if(L===6){
   put(6,t.wind?'Bois35Erable':'Saule',edge(99,.23),1.27,.23,-.047)
   if(!win)put(6,'Massette37',edge(100),1.17)
  }
 }else if(f===6){
  if(!win)put(1,t.opal?'Ajonc37':'Fougere',spot(101),1.37)
  clump(2,blossom(t),3,102)
  if(L>=2)put(2,woodland(t),spot(105,.18,()=>true,.12),.86,.18,-.036)
  // Les pas suivent une courbe de niveau sans couper un chemin existant.
  if(L>=3){
   const start=hash(917)*6.28
   for(let i=0;i<7;i++){
    const a=start+i*.205,d=1.03+.086*sin(i)
    const p=at(X+d*cos(a),Z+d*sin(a),a)
    if(clear(p,.067,.069))put(3,'Pas87',p,.76,.062,-.01,-a)
   }
  }
  if(L>=4){
   put(4,t.gorge?'Bois35Olivier':woodland(t),spot(106,.16),.86,.16,-.03)
   t.hide=spot(107,.15)
  }
  if(L>=5)put(5,t.wind||t.gorge||t.opal?woodland(t):'Bois35Ancetre',spot(108,.21,()=>true,.15),1.35,.21,-.064)
  clump(6,tall,4,109,1.3)
 }else if(f===8){
  clump(1,'Ajonc37',2,113,.93)
  clump(2,'BruyereRose37',3,115,1.08)
  clump(3,'BruyereViolette37',4,118,1.16)
  if(L>=4)put(4,t.gorge?'Bois35Olivier':'Bois35PinMaritimeOpale',spot(122,.18),.71,.18,-.024)
  if(L>=5){
   t.hide=spot(123,.12)
   t.meadowBloom=clump(5,tall,3,124,1.23)
  }
  clump(6,blossom(t),6,127,1.47)
 }else if(f===9){
  const low=p=>p.y<.163
  const coast=!!t.edges?.length
  put(1,coast?'Coquilles92':'Roc-01',spot(134),coast?1:.48,.08,-.005)
  if(L>=2)put(2,'BoisMort415',spot(135,.2,low),.68,.2,-.034)
  clump(2,'Oyat37',2,136)
  clump(3,t.opal?'ArmerieOpale':'Oyat37',4,138,1.16)
  if(L>=4){
   if(coast)t.hide=spot(142,.16,low,.026)
   put(4,'WetRoc-02',spot(143,.11,low),.73,.11,-.04)
  }
  if(L>=5&&coast)put(5,'Vasque92',spot(144,.19,low,.024),.96,.19,-.014)
  if(L>=5)put(5,'Roc-02',spot(145,.14),.88,.14,-.037)
  if(L===6){
   if(coast)t.roost=spot(146,.17)
   put(6,t.gorge?'Bois35Olivier':'Bois35PinMaritimeOpale',spot(147,.23,p=>p.y>.106),1.11,.23,-.052)
  }
 }
}

export const shoreNames={egret92:'Aigrette des berges',runner92:'Lapin de garenne',tern92:'Goéland des dunes',crab92:'Crabe des sables'}

// Deux visiteurs au plus, sans entrée dans le carnet des espèces.
export function shoreLife({tiles,theatre,motion,weather,season,night,detail,lean,reduced,cast}){
 const residents=[]
 if(season===3)return residents
 const sites=tiles.filter(t=>t.hide||t.roost).sort((a,b)=>b.vital.level-a.vital.level)
 for(const t of sites){
  const beach=t.f===9,hare=t.f===6||t.f===8
  const id=beach?'crab92':hare?'runner92':'egret92'
  for(const [s,p] of [[id,t.hide],['tern92',t.roost]]){
   if(!p||residents.some(r=>r.s===s))continue
   const art=s==='crab92'?null:animalArt({type:beach?'gull':hare?'rabbit':'heron',id:s,color:hare?'ab8261':'e4e6d9',name:shoreNames[s]})
   const body=art?.root||cast(theatre,'Crabe92')
   if(art)theatre.add(body)
   body.visible=false
   residents.push({s,body,k:.11})
   motion.push(time=>{
    const f=reduced?0:time+p.a
    const light=(1-night.value)*(1-weather.storm)
    body.visible=light>.12&&detail()>17
    if(!body.visible)return
    const d=art?0:.086*sin(f*1.78)*max(0,sin(f*.63))
    const x=p.x+d*cos(p.a),z=p.z+d*sin(p.a)
    body.position.set(x,art?p.y:t.H(x,z),z)
    body.rotation.y=-p.a+.13*sin(f*.91)
    body.scale.setScalar(light*(art?.78:1))
    art?.move(f,hare?'graze':'idle',.5+.5*sin(f),detail()>112)
   })
   if(residents.length>=(lean()?1:2))return residents
  }
 }
 return residents
}
