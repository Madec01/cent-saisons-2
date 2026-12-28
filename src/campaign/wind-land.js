// Hautes-Voiles. Les familles et les scores restent communs à toute la campagne.
import {windModels} from './wind-models.js'
import {clearing,strand} from './landscape.js'
const {sin,cos,abs,min,max,hypot,floor,PI}=Math
function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
export const windNames=['Pic de jade','Bambouseraie','Village suspendu','Prairie de hautes herbes','Bassin de montagne','Rizière en terrasses','Colline','Étang aux lotus','Lande','Rive de galets','Bosquet de cerisiers','Pâturage']
export const windGrass=[
 ['8fbb72','8dbc69','85b66c'],['76a752','81aa56','7ba458'],
 ['a2a557','b1985c','c5a962'],['d4e7e8','e9f2f1','c8dde3']]
export const windSoils=[
 ['72a57c','609368','a58c52','c7e4e6'],['868f59','859450','ba7841','d0dbe1'],
 ['9da49b','a5a799','aea591','d3d9dc'],['92ba6b','77a254','b48b4d','dae7e8'],
 ['9fc567','91b854','bca358','d2e3e5']]
export const windForecast=[
 ['clouds','fog','clear','rain'],['fog','clear','rain','clear'],
 ['clouds','fog','clear','clouds'],['snow','fog','clear','snow']]
export const windBuilding=id=>windModels[id+'Vent']?id+'Vent':id

// Trois fûts de roche sur une même assise. Les deux ressauts forment
// des vasques successives sur le trajet des cascades.
export function karst(mount,x,z,h,noise,links=[]){
 const u=x+.19*noise(2.1*x,2.1*z),v=z+.16*noise(x*2+9,z*2)
 let high=0
 for(const a of mount){
  const {root,peak,spurs}=a.geo,dx=u-root.x,dz=v-root.z,r=hypot(dx,dz)
  let k=.18*ease((1.91-r)/1.06)+.22*ease((1.29-r)/.41)+.29*ease((.88-r)/.26)+.31*ease((.62-r)/.273)
  for(let i=0;i<2;i++){
   const s=spurs[i],d=hypot(dx-s.dx,dz-s.dz)
   k=max(k,(.32*ease((.76-d)/.62)+.48*ease((.418-d)/.27))*(s.end/peak))
  }
  high=max(high,k*peak*ease((2.12-hypot(u-a.x,v-a.z))/.64))
 }
 // Entre deux tours de jade, deux banquettes étroites laissent les pics distincts.
 for(const {p,dx,dz,len,bend,saddle} of links){
  const k=min(1,max(0,((u-p.x)*dx+(v-p.z)*dz)/len)),s=sin(PI*k)
  const d=hypot(u-p.x-k*dx*len+dz*bend*s,v-p.z-k*dz*len-dx*bend*s)
  const shelf=.46*ease((1.28-d)/.73)+.54*ease((.66-d)/.32)
  high=max(high,saddle*shelf*ease(2*s))
 }
 return max(h,high+ease(high/.48)*(.043*sin(u*19+v*13)+.093*noise(5*x,5*z)))
}
export function windSurface(x,y,z,slope,j,season,h,noise){
 if(y<.48)return h
 if(season===3&&slope<.172)return j<.62?'e4f0ef':'c8dddd'
 const moss=noise(x*3.1,z*3.1)
 if(slope<.082+.17*moss)return ['649047','527c44','937c35','739082'][season]
 return ['4a605d','667773','77857e','516669'][min(3,floor(1.42+.91*sin(y*13+2*x-z)+j))]
}

export function registerWind({model,shape,T,widths,shutters}){
 const homes=['MaisonVent0','MaisonVent1','MaisonVent2','AubergeVent']
 homes.forEach((key,i)=>{widths[key]=[.303,.267,.276,.319][i];shutters[key]=['5b3931','69261d','964126','ad3b1a'][i]})
 for(const far of [false,true])model('Bois35Bambou'+(far?'#far':''),(b,c,r,put)=>{
  for(let i=0;i<(far?2:3);i++){
   const x=.056*cos(i*2.35),z=.055*sin(i*2.35),h=.89-.135*i
   c(i?'537839':'7c943e',h*.5,.009,.017,h,5,x,z)
   if(!far)for(let j=1;j<5;j++)c('a8b752',h*j/5,.016,.017,.012,5,x,z)
   for(let j=0;j<(far?3:6);j++){
    const a=2.4*j+i,leaf=new T.OctahedronGeometry()
    leaf.scale(.13,.027,.049)
    put(leaf,['306b45','54863b','83a941'][j%3],x+.076*cos(a),h*(.995-.07*j),z+.076*sin(a),0,-a,.2*cos(a))
   }
  }
 })
 for(const [id,palette,h] of [
  ['HautesHerbes',['93a34a','b7c057','779e4e'],.227],['Epis',['d2a339','e4c262','b69542'],.197],
  ['Riz',['5e9239','93b445','afc94c'],.153]
 ])model('Touffe39'+id,(b,c,r,put)=>{
  for(let j=0;j<6;j++){
   const a=j*2.4,g=new T.OctahedronGeometry()
   g.scale(.012,h*(.42+.12*cos(j)),.016)
   put(g,palette[j%3],.031*cos(a),h*.43,.031*sin(a),0,-a,-.41*cos(a))
  }
  if(id!=='Riz')b('f2d896',.042,h,.009,.017,.072,.014,-.63)
 })
 model('Nenuphar37Lotus',(b,c,r,put)=>{
  for(let i=0;i<3;i++){
   const a=i*2.4
   c(i?'598944':'74a354',.013,.064,.043,.007,8,.087*cos(a),.087*sin(a))
  }
  c('5f8c46',.043,.004,.006,.097,5)
  for(let i=0;i<10;i++){
   const a=i*2.4
   shape(put,i%2?'f49ab0':'ffe1e6',.026*cos(a),.092,.026*sin(a),.024,.045,.014,-a,-.83*cos(a))
  }
  c('ffce63',.115,.016,.013,.024,6)
 })
 model('GaletsVent',(b,c,r,put)=>{
  for(let i=0;i<6;i++)shape(put,['767d76','817a73','b5b1a7'][i%3],.118*cos(i*2.4),.017,.087*sin(i*2.4),.068,.036,.051,i)
 })
 model('AiguilleVent',(b,c,r,put)=>{
  c('606f67',.285,.208,.356,.579,7)
  c('728076',.677,.152,.206,.389,6)
  shape(put,'567b45',0,.811,.012,.19,.127,.201)
  shape(put,'7c9a50',.128,.515,.117,.164,.081,.151)
 })
 model('MousseVent',(b,c,r,put)=>{
  shape(put,'596a68',0,.024,0,.172,.177,.142,.54,.39,true)
  shape(put,'698844',-.03,.149,.01,.129,.054,.107,.54,.36)
  shape(put,'8ea659',.055,.129,.064,.071,.036,.079,.35,-.3)
 })
}

export function windHabitat(t,{hash,sample,margin,onPath,place,trees,closeup,season,noise,cover}){
 const {x:X,z:Z,f,H}=t
 if(f===0){
  const {x,z}=t.geo.root
  if(!t.ruin){
   if(t.near37.some(v=>v.f===2)||hash(916)>.58)place('TourVent',x,z,.81,.45,-.03)
   else place('Bois35PinMaritime',x,z,.79,.43,-.039)
   trees.push([x,z])
  }
  closeup('Les pics de jade',x,H(x,z)-.35,z,5.42,.58)
 }
 if(![0,1,3,4,9].includes(f)||t.ruin)return
 for(let i=0;i<(f===9?149:f===3?180:35);i++){
  const [x,z]=sample(i),h=H(x,z),k=.53+.59*hash(i+701)
  if(margin(x-X,z-Z)<.123||h<.018||onPath(x,z))continue
  if(f===9){
   if(cover(x,z)<.18||h>.37||strand(x,z,noise)<-.044)continue
   if(i%8===0&&h>.127)place('MousseVent',x,z,k,i,-.068)
   else place('GaletsVent',x,z,k,i,-.008)
  }else if(f===3){
   if(season===3||clearing(t,x,z,noise)||noise(x*1.35,z*1.35)<-.012)continue
   place(season===2?'Touffe39Epis':'Touffe39HautesHerbes',x,z,k*1.32,i)
  }else if(h>.06&&h<1.6&&noise(x,z)>.013)place('MousseVent',x,z,k,i,-.069)
 }
 if([1,3,4,9].includes(f))closeup(windNames[f],X,.29,Z,4.27,.41)
}

// Quatre lames d’eau sur de faibles courbes de niveau, talus enherbés.
// Le même profil sert à la hauteur du terrain et aux surfaces réfléchissantes.
// Les digues et leur fond utilisent la même courbe, même au changement de saison.
const bend=(u,t)=>.167*sin(2.2*u+(t?.x||0)*.62)-.105*u*u+.058*cos(3*u+(t?.z||0))
export function riceHeight(x,z,h,t){
 const v=z-bend(x,t),r=hypot(x*.84,v)
 return h+(.114+.047*(.87-v)/.44-h)*ease((1.26-r)/.39)
}
export function rice(t,{quad,water,season,obj,onPath,ca,sa}){
 for(let row=0;row<4;row++){
  const mid=.66-row*.44,y=.177+row*.047,l=1.26-.68*mid*mid+.118*sin(t.x+row*.97+t.z*.42)
  const at=(u,d,dy)=>{const a=u*l,b=mid+bend(a,t)+d*(1-.64*u**6);return [t.x+ca*a-sa*b,y+dy,t.z+sa*a+ca*b]}
  function foot(u,side){
   const p=at(u,side*(.318+.032*cos(6*u+row)),0)
   p[1]=Math.min(y-.023,t.H(p[0],p[2])-.014)
   return p
  }
  const cross=u=>[foot(u,-1),at(u,-.202,.013),at(u,-.17,.017),at(u,-.147,0),
   at(u,.147,0),at(u,.166,.014),at(u,.191,.011),foot(u,1)]
  let a=cross(-1)
  const moss=['8da358','809948','afa160','d1e4e1'][season],bank=season===3?'abbfc1':'78854d'
  const colors=[bank,moss,bank,'498f84',bank,moss,bank]
  function end(sign,edge){
   const low=edge.map((p,j)=>{
    const x=p[0]+ca*sign*(.122+.045*sin(j)),z=p[2]+sa*sign*(.122+.045*sin(j))
    return [x,t.H(x,z)-.014,z]
   })
   for(let j=0;j<7;j++){
    const points=[edge[j],edge[j+1],low[j+1],low[j]]
    quad(...(sign>0?points:points.reverse()),j%3?bank:moss)
   }
  }
  const active=[]
  for(let i=0;i<20;i++){
   const u=(i+.5)/10-1,[x,,z]=at(u,0,0)
   active[i]=t.H(x,z)>.061&&!onPath(x,z)
  }
  for(let i=0;i<20;i++){
   const b=cross((i+1)/10-1)
   if(active[i]){
    for(let j=0;j<7;j++){
     if(j===3)water()
     quad(a[j],a[j+1],b[j+1],b[j],colors[j])
    }
    if(!active[i-1])end(-1,a)
    if(!active[i+1])end(1,b)
    if(season<3)for(const d of [-.082,.082]){
     const [x,,z]=at((i+.5)/10-1,d,0)
     const age=.79+.23*sin(row*2.1+t.z)+.065*cos(i+t.x)
     if(season===2&&age<.67&&i>7)continue
     obj(season===2?'Touffe39Epis':'Touffe39Riz',x,y-.006,z,(season===0?.47:.96)*age,i)
    }
   }
   a=b
  }
 }
}
