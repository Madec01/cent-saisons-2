// Grès, chaux, cèdre et tuiles vernissées. Dimensions du bâti en unités
// du moteur. Les repères du phare, de la roue et des rues restent communs.
const {sin,cos,PI}=Math
const plaster='f4dbac',sand='dfae77',stone='b17654',timber='73402d',blue='367773',roof='216263',dark='383637'
const local=['Tour','Moulin','Phare','Eglise','Puits','Etal','Port','Hydro','Ferme','Lavoir','Ruines','Bergerie37']
export const gorgeBuilding=id=>local.includes(id)?id+'Gorge':id
export function registerGorge({model,T,widths,shutters,flues}){
 for(let i=0;i<4;i++){
  const id=i===3?'AubergeGorge':'MaisonGorge'+i,w=[.292,.275,.269,.328][i],h=[.21,.252,.189,.254][i]
  const wall=[plaster,'edbd89','ffcda3','ffdfa2'][i],paint=[blue,'88432f','446a78','af4531'][i]
  widths[id]=w;shutters[id]=paint;flues[id]=[-.088,h+.094,-.08]
  for(const far of [false,true])model(id+(far?'#far':''),b=>{
   b(stone,0,-.061,0,w+.011,.232,.237)
   b(wall,0,h*.5,0,w,h,.235)
   b(i===1?'be6c46':blue,0,h,0,w+.036,.025,.27)
   b(sand,-.036,h+.051,-.017,w*.69,.09,.19)
   b(i===1?'933e35':roof,-.036,h+.102,-.017,w*.74,.024,.208)
   b(dark,0,.065,.121,.064,.127,.013)
   if(far)return
   b(timber,-.088,h+.109,-.08,.031,.083,.034)
   b(plaster,-.088,h+.148,-.08,.042,.016,.047)
   b(paint,-.04,h+.053,.08,.048,.049,.008)
   b(timber,0,.132,.148,w+.025,.014,.091)
   for(const s of [-1,1]){
    b(dark,s*.091,.078,.121,.039,.043,.013)
    b(paint,s*.119,.078,.125,.015,.048,.008)
    b(dark,s*(w*.5),.115,-.024,.013,.067,.041)
    b(timber,s*.106,.075,.173,.013,.157,.013)
    if(i===1||i===3)b(paint,s*.053,.193,.119,.052,.061,.012)
    b(timber,s*(w*.5+.011),-.049,.069,.018,.224,.031)
   }
   for(let j=0;j<7;j++)b(j%2?paint:'ffdda3',w*(j-3)/7,.149,.158,w/7,.011,.095)
  })
 }
 for(const far of [false,true]){
  const suffix=far?'#far':''
  model('Bois35Cedre'+suffix,(b,c,r,put)=>{
   c('583f30',.386,.014,.043,.823,5)
   for(let i=0;i<(far?4:9);i++){
    const a=2.4*i,y=.38+(far?.137:.068)*i,r=.16*(1-i/(far?3:8))
    const x=r*cos(a),z=r*sin(a),d=.171+r*.69
    if(!far&&i<6)b('654632',x*.53,y-.066,z*.53,r+.12,.021,.022,.21,-a)
    const g=far?new T.OctahedronGeometry():new T.IcosahedronGeometry()
    put(g.scale(d,.073+.018*cos(1.7*i),.86*d),['22584f','31705c','4b8464','72a067'][i%4],x,y,z,0,-a,.063*sin(i))
   }
  })
  model('Bois35Abricot'+suffix,(b,c,r,put)=>{
   c('6b4832',.155,.018,.033,.349,5)
   for(let j=0;j<(far?4:7);j++){
    const a=2.4*j,x=.119*cos(a),z=.108*sin(a)
    const g=far?new T.OctahedronGeometry():new T.IcosahedronGeometry()
    put(g.scale(.152,.136,.154),['ffe6c9','efa994','f9cbb8','d98176'][j%4],x,.342+.057*sin(1.7*j),z,0,a)
   }
  })
  model('Bloc39Gres'+suffix,(b,c)=>{
   c('ad5f46',.052,.152,.181,.144,far?5:7)
   c('dc9561',.144,.125,.151,.062,far?5:7)
   if(!far)c('ebb47a',.19,.093,.132,.043,7,-.018,.006)
  })
  for(const gold of [false,true])model('BouquetGorge'+(gold?'Or':'')+suffix,(b,c,r,put)=>{
   for(let i=0;i<(far?2:5);i++){
    const a=2.4*i,x=.066*cos(a),z=.065*sin(a),y=.108+.029*cos(i)
    if(!far)b('678e44',x,y*.5,z,.009,y,.009)
    put(new T.OctahedronGeometry().scale(.049,.031,.043),gold?'faa12c':i%2?'f6d6c6':'ea604c',x,y,z)
   }
  })
 }
 model('SafranGorge',(b,c,r,put)=>saffron(2,false,(x,y,z,w,h,d,color,a=0)=>
  put(new T.OctahedronGeometry().scale(w,h,d),color,x,y,z,0,a)))
 model('MesaGorge',(b,c)=>{
  c('a9553c',.145,.336,.49,.35,7)
  c('d58553',.387,.276,.353,.142,7)
  c('b65b39',.561,.266,.287,.227,7)
  c('e8a769',.72,.294,.31,.11,7)
  c('9c9b57',.781,.254,.266,.029,7)
 })
 // Le sommet de l’arche suit la parabole de la chaussée des habitants.
 model('TablierGorge',(b,c,r,put)=>{
  for(let i=-9;i<=9;i++){
   const k=i/9,y=.071*(1-k*k),z=i*.055
   b(i%2?'db995d':'d3a26b',0,y,z,.273,.036,.056)
   for(const s of [-1,1]){
    const h=.046+.204*k*k
    b(i%3?'b36848':'9e523d',s*.115,y-.013-h*.5,z,.061,h,.056)
    b(sand,s*.12,y+.059,z,.029,.087,.054)
    b(plaster,s*.12,y+.106,z,.036,.017,.056)
   }
  }
 })
 for(const id of ['Tour','Phare','Moulin','Eglise'])model(id+'Gorge',(b,c)=>{
  const tower=id==='Phare'||id==='Tour',h=tower?.75:id==='Eglise'?.58:.49
  const w=tower?.145:.193
  c(sand,h*.49,w,w+.052,h+.08,8)
  for(const y of [.12,h-.126,h])c(y===h?roof:stone,y,w+.045,w+.05,.048,8)
  for(let j=0;j<8;j++){
   const a=j*PI/4
   b(dark,w*sin(a),h-.058,w*cos(a),.044,.068,.018,0,a)
  }
  if(id==='Phare'){
   c('ffce68',.861,.079,.079,.153,8);c(blue,.98,.014,.137,.094,8)
  }else if(id==='Tour'){
   for(const s of [-1,1])for(const d of [-1,1])b(plaster,s*.099,h+.047,d*.099,.086,.084,.085)
  }else{
   c(blue,h+.124,.031,w+.053,.191,8)
   if(id==='Eglise'){
    b(plaster,0,.119,.231,.362,.31,.38)
    b(roof,0,.289,.231,.408,.039,.413)
    b(timber,0,.102,.426,.089,.187,.014)
   }
  }
 })
 model('PuitsGorge',(b,c)=>{
  c(stone,.043,.092,.109,.116,9);c(plaster,.103,.119,.118,.032,9)
  c(blue,.124,.086,.076,.013,9)
  for(const s of [-1,1])b(timber,s*.095,.175,0,.024,.163,.024)
  c(roof,.285,.044,.142,.094,6)
 })
 model('PortGorge',b=>{
  for(let i=0;i<15;i++)b(i%2?'bf8352':'ce9a69',0,.024,.066*i,.4,.037,.063)
  for(const s of [-1,1])for(let i=0;i<4;i++)b(timber,s*.176,-.024,i*.307,.044,.327,.044)
  b(sand,0,.132,.168,.34,.199,.314);b(roof,0,.247,.168,.394,.035,.352)
  b(timber,0,.123,.332,.092,.156,.016)
 })
 model('RuinesGorge',b=>{
  for(let i=0;i<9;i++){
   const a=2*PI*i/9,h=.102+.096*sin(1.7*i)
   b(i%2?stone:sand,.213*sin(a),h*.5-.026,.214*cos(a),.127,h+.065,.068,0,a)
  }
 })
 for(const id of ['Hydro','Ferme','Lavoir','Etal','Bergerie37'])model(id+'Gorge',b=>{
  const stall=id==='Etal'||id==='Lavoir',w=id==='Etal'?.117:.203
  for(const s of [-1,1])for(const d of [-1,1])b(timber,s*w,.108,d*.137,.023,.34,.022)
  b(sand,0,stall?.011:.084,0,w*2,stall?.096:.304,.27)
  b(roof,0,.24,0,w*2+.051,.028,.33)
  if(stall){
   for(let j=-3;j<4;j++)b(j%2?'e59450':plaster,w*j*.296,.258,0,w*.294,.019,.334)
  }else{
   b(timber,0,.081,.139,.087,.163,.013)
   b(plaster,-.048,.294,0,.233,.097,.192)
   b(blue,-.048,.355,0,.255,.033,.216)
  }
 })
}

// Même nombre de sommets aux quatre saisons pour l’interpolation à la pose.
export function saffron(s,far,head){
 const h=[.114,.042,.131,.035][s],w=[.015,.009,.045,.009][s]
 for(let i=0;i<(far?2:4);i++){
  const a=i*2.4,x=.059*cos(a),z=.068*sin(a)
  head(x,h*.47,z,.027,h*.58,.017,s===1?'b4935c':s===3?'82968a':'5a8b47',a)
  head(x,h,z,w,w*1.14,w,s===2?(i%2?'975acb':'c78af3'):'81994d',a)
  if(!far)head(x,h+w,z,.34*w,.59*w,.34*w,s===2?'f99324':'acb873')
 }
}
export const gorgeCrops={safran:['Champ de safran',2,'Pousses','Bulbes au repos','Cueillette des fleurs','Hivernage','b38256']}
