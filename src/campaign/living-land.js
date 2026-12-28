// Les paliers ajoutent des détails à des positions stables. Aucun tirage dans
// la file, aucune mécanique de score ni de modification des terrains logiques.
const {hypot,abs,sin,cos,max,min,atan2,PI}=Math
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const woodland=t=>t.gorge?'Bois35Cedre':t.wind?'Bois35PinMaritime':t.opal?'Bois35PinMaritimeOpale':'Sapin-01'
const blossom=t=>t.opal?'ArmerieOpale':t.wind?'Bouquet3':t.gorge?'Bouquet1':'Bouquet2'

export function registerLand(model,T){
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
 }
}
