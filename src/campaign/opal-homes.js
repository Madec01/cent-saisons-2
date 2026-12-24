// Les fonctions du port, des moulins et des commerces sont indépendantes
// de leur silhouette. Leurs points d’ancrage restent ceux du jeu.
const slate='34465b',blue='455d72',lime='f0e2c6',ash='bcae9c',granite='908078'
const deep='2c3c45',bronze='b97942',wood='714a37',foam='f7efd3'
const ocean='237986',red='a94330',green='508467'
export const homesOpal={
 PecheurOpale:[.278,.206,lime,ocean],LongereOpale:[.324,.19,ash,green],
 MaisonEncre:[.312,.228,'e5d6c3','535182'],
 MaisonSel:[.289,.233,'f6ecda',red],MaisonCap:[.277,.265,'c3b4a1',blue],
 AubergeOpale:[.332,.273,lime,red]
}
export function localHome(id,v){
 if(v<.18)return 'Bretonne'
 if(v<.36)return 'LongereOpale'
 if(v<.53)return 'PecheurOpale'
 return id===7?'MaisonEncre':id===5?'MaisonSel':id===6?'MaisonCap':'PecheurOpale'
}
const civic=['Port','Phare','Eglise','Ferme','Bergerie37','Moulin','Hydro','Tour','Chantier','Lavoir','Etal','Halle310','Puits','Fontaine','Cidrerie','Observatoire','Chateau','Ruines']
export const opalBuilding=id=>civic.includes(id)?id+'Opale':id

export function buildOpal({model,shape,timber,T,lib,widths,shutters,flues}){
 const gold='ffcb64'
 // Double pente sur pignons pleins, rangs d’ardoise et couronnement de faîte.
 function roof(box,x,y,z,w,d,h){
  const pitch=Math.atan2(h,d/2),run=Math.hypot(d/2,h)
  for(const s of [-1,1])for(let i=0;i<4;i++){
   const k=(i+.5)/4
   // Les pans traversent la façade dans la profondeur, autour de l’axe X.
   const g=new T.BoxGeometry(w,.013,run*.27)
   box(g,i%2?slate:blue,x,y+h*k,z+s*(1-k)*d*.5,s*pitch)
  }
  box(new T.BoxGeometry(w+.006,.019,.022),slate,x,y+h,z)
 }
 function wall(b,put,x,y,z,w,d,h,stone,rise){
  b(stone,x,y+h*.5,z,w,h,d)
  b(granite,x,y+.029,z,w+.012,.071,d+.009)
  for(let i=0;i<6;i++)b(stone,x,y+h+rise*i/6,z,w,rise/6+.003,d*(1-i/6))
  for(const s of [-1,1])for(let i=0;i<4;i++){
   b(i%2?granite:ash,x+s*(w/2-.013),y+(i+.5)*h/4,z,i%2?.034:.023,h*.221,d+.009)
  }
  roof(put,x,y+h,z,w+.028,d+.051,rise+.016)
 }
 function window(b,x,y,z,color){
  const side=Math.sign(z)
  b(foam,x,y,z,.063,.078,.013)
  b(deep,x,y,z+.008*side,.046,.057,.006)
  b(lime,x,y,z+.012*side,.005,.056,.005)
  b(lime,x,y+.006,z+.012*side,.047,.005,.005)
  b(color,x,y-.037,z+.008*side,.071,.011,.027)
 }
 for(const [id,[w,h,stone,trim]] of Object.entries(homesOpal)){
  widths[id]=w;shutters[id]=trim
  const rise=id==='MaisonCap'?.176:.135
  flues[id]=[w*.41,h+rise+.075,0]
  model(id,(b,c,r,put)=>{
   wall(b,put,0,0,0,w,.226,h,stone,rise)
   b(trim,0,.088,.12,.064,.151,.02)
   b(ash,0,.165,.122,.079,.016,.026)
   b(granite,0,.021,.141,.095,.028,.058)
   b(bronze,.019,.078,.133,.008,.009,.009)
   for(const s of [-1,1]){
    window(b,s*w*.29,.138,.117,trim)
    window(b,s*w*.242,.126,-.117,trim)
    b(trim,s*(w*.242+.041),.126,-.124,.021,.068,.008)
    b(foam,s*(w/2+.002),h*.89,0,.013,.064,.043)
    b(deep,s*(w/2+.009),h*.89,0,.006,.047,.03)
    b(ash,s*w*.41,h+rise-.013,0,.043,.15,.051)
    b(foam,s*w*.41,h+rise+.068,0,.051,.016,.056)
    if(h>.25)window(b,s*w*.29,h-.036,.117,trim)
    if(id==='LongereOpale'||id==='MaisonCap'){
     for(let j=0;j<3;j++)shape(put,j%2?'9297ce':'507955',s*(w*.32+.024*j),.054+.012*j,.147,.038,.03,.03,j)
    }
   }
   if(id==='MaisonEncre'){
    // Les imprimeurs font sécher les feuillets sous l’auvent.
    b(slate,0,.209,.162,w+.022,.014,.101)
    b(wood,0,.173,-.167,w+.033,.007,.007)
    for(const s of [-1,1])b(wood,s*w*.46,.163,-.137,.01,.04,.08)
    for(let i=0;i<4;i++){
     const x=(i-1.5)*.064
     b(foam,x,.136,-.17,.052,.072,.005)
     for(let j=0;j<3;j++)b(blue,x,.143-j*.009,-.174,.032-j*.003,.003,.003)
    }
   }
   if(id==='AubergeOpale'||id==='MaisonSel'){
    b(lime,0,h+.053,.076,.087,.089,.092)
    window(b,0,h+.058,.121,trim)
    for(const s of [-1,1])b(s===1?slate:blue,.023*s,h+.113,.083,.073,.014,.121,-s*.65)
   }
   if(id==='AubergeOpale'){
    b(wood,-.144,.229,.173,.012,.014,.147)
    b(ocean,-.144,.178,.227,.081,.072,.012)
    b(gold, -.144,.178,.236,.043,.012,.008)
   }
   if(id==='PecheurOpale'){
    put(new T.TorusGeometry(.025,.007,5,12),bronze,-.091,.066,.132)
    for(let i=0;i<3;i++)b(i%2?foam:red,.107,.04+i*.012,.141,.029,.012,.03)
   }
  })
 }
 model('SalineOpale',(b,c,r,put)=>{
  for(const [x,z,k] of [[-.09,-.02,1],[.102,.062,.77],[.105,-.077,.54]]){
   c('ddd9c6',.026*k,.124*k,.145*k,.076*k,8,x,z)
   c('fff9ec',.133*k,.019*k,.125*k,.142*k,8,x,z)
  }
  timber(put,[-.216,.026,.097],[-.103,.308,-.021],.009,.007,wood)
  b(wood,-.216,.026,.097,.117,.037,.014)
 })
 for(const id of ['Ferme','Bergerie37','Hydro'])model(id+'Opale',(b,c,r,put)=>{
  const mill=id==='Hydro',sheep=id==='Bergerie37',w=mill?.365:sheep?.534:.45,d=mill?.26:.355
  wall(b,put,0,0,0,w,d,.235,sheep?ash:lime,.17)
  for(const s of [-1,1]){
   b(mill?ocean:green,.047*s,.105,d*.5+.013,.091,.198,.021)
   b(ash,.048*s,.11,d*.5+.03,.188,.012,.009,s*.92)
   window(b,s*w*.366,.148,d*.5+.004,ocean)
   if(!mill){
    b(granite,s*.209,.036,.34,.052,.098,.32)
    b(ash,s*.208,.091,.34,.062,.025,.32)
   }
  }
  if(!mill)for(let i=0;i<3;i++)b('d5aa4a',-.13,.047,.23+.084*i,.102,.089,.081)
 })
 model('EgliseOpale',(b,c,r,put)=>{
  wall(b,put,0,0,-.076,.465,.456,.338,ash,.286)
  b(granite,0,.243,.189,.292,.54,.24)
  for(const s of [-1,1]){
   b(lime,s*.126,.257,.311,.043,.508,.033)
   b(wood,s*.051,.118,.322,.097,.238,.024)
   b(bronze,s*.05,.137,.338,.036,.016,.015)
   b(ash,s*.153,.039,.334,.087,.069,.119)
   for(let j=0;j<3;j++)b('aea398',s*.116,.089+.065*j,.33,.027,.059,.038)
  }
  put(new T.TorusGeometry(.058,.013,6,14),lime,0,.376,.317)
  put(new T.CircleGeometry(.05,12),ocean,0,.376,.32)
  for(let s of [-1,0,1])b(ash,s*.118,.64,.19,.04,.235,.141)
  for(let s of [-1,1]){
   c('b88648',.632,.019,.043,.061,9,.059*s,.197)
   c(slate,.89,.002,.078,.24,5,.122*s,.19)
  }
  for(const y of [.5,.753])b(lime,0,y,.19,.34,.046,.192)
  c(slate,.925,.015,.118,.351,6,0,.19)
  b(bronze,0,1.119,.19,.014,.123,.012);b(bronze,0,1.14,.19,.079,.013,.012)
 })
 model('PhareOpale',(b,c)=>{
  c(granite,.069,.19,.224,.19,8)
  for(let i=0;i<6;i++)c(i<2?ash:i===4?ocean:lime,.21+i*.1,.152-.009*i,.161-.009*i,.101,8)
  for(let j=0;j<3;j++)b(deep,0,.314+j*.151,.15-j*.016,.035,.071,.014)
  b(ocean,0,.196,.181,.076,.157,.021)
  c(slate,.769,.181,.17,.041);c('ffd267',.861,.092,.092,.15)
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5
   c(deep,.849,.008,.008,.162,5,.098*Math.cos(a),.098*Math.sin(a))
   c(deep,.814,.006,.006,.096,5,.159*Math.cos(a),.159*Math.sin(a))
  }
  c(ocean,.979,.025,.14,.109);c(bronze,1.057,.012,.024,.069)
 })
 model('PortOpale',(b,c,r,put)=>{
  b('726c70',0,-.081,.371,.282,.187,1.071)
  b(granite,0,-.058,.862,.81,.149,.238)
  for(let j=0;j<11;j++)b(j%2?'bfa89b':'a69788',0,.015,j*.092-.102,.289,.036,.088)
  for(let j=-4;j<=4;j++)b(j%2?'bfa89b':'a69788',j*.09,.029,.878,.087,.042,.257)
  for(const s of [-1,1]){
   c(deep,.086,.02,.031,.13,7,s*.352,.875)
   c(foam,.154,.032,.031,.017,7,s*.352,.875)
   put(new T.TorusGeometry(.05,.013,5,12),wood,s*.232,-.014,1.011)
  }
  b(ocean,-.242,.119,.841,.13,.142,.118)
  b(foam,-.242,.193,.841,.14,.019,.127)
  for(let i=0;i<3;i++)b(wood,.23,.068+i*.034,.88,.13,.027,.118)
 })
 model('MoulinOpale',(b,c)=>{
  c(ash,.145,.176,.208,.322,10);c(lime,.397,.148,.176,.231,10)
  c(wood,.518,.176,.172,.051,10);c(slate,.664,.008,.218,.268,10)
  b(ocean,0,.094,.199,.083,.18,.022);b(deep,0,.344,.167,.046,.067,.017)
 })
 // Les édifices de fusion et les équipements gardent leurs points mobiles.
 // Le bois peint, la pierre et les auvents sont adaptés séparément.
 for(const id of civic){
  if(lib[id+'Opale'])continue
  const g=lib[id].clone(),a=g.attributes.color
  for(let i=0;i<a.count;i++){
   const col=new T.Color().fromBufferAttribute(a,i)
   if(col.r>1.3*col.g&&col.g>col.b*1.14){
    const paint=col.r>.65?lime:col.r>.36?ash:col.r>.19?blue:slate
    col.lerp(new T.Color('#'+paint),.83)
   }else if(col.g>col.r*1.35)col.lerp(new T.Color('#'+ocean),.56)
   a.setXYZ(i,col.r,col.g,col.b)
  }
  lib[id+'Opale']=g
 }
}
