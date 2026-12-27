// Deux silhouettes communes à toutes les instances d'une espèce. On conserve
// l'origine, la taille et la palette pour le vent, les saisons et les poses.
export function coastalModels(lib,geometry,rgb,flowers,woods){
 const {sin,cos,PI}=Math
 for(const sparse of [false,true]){
  const suffix=sparse?'#atlas':'#coast'
  function model(id,build){
   if(!lib[id])return
   const positions=[],colors=[]
   function tri(a,b,c,tint){
    positions.push(...a,...b,...c)
    const {r,g,b:blue}=rgb(tint)
    for(let i=0;i<3;i++)colors.push(r,g,blue)
   }
   // Volumes effilés et fermés, sauf la face enterrée des cailloux.
   function crown(x,y,z,w,h,d,color,faces=4,base=true){
    const at=i=>[x+w*cos(2*i*PI/faces),y,z+d*sin(2*i*PI/faces)]
    for(let j=0;j<faces;j++){
     const a=at(j),b=at(j+1)
     tri(a,[x,y+h,z],b,color)
     if(base)tri(a,b,[x,y-h,z],color)
    }
   }
   function blade(x,z,h,w,a,color,drift=0){
    const dx=w*cos(a),dz=w*sin(a)
    tri([x-dx,0,z-dz],[x+dx,0,z+dz],[x+drift*cos(a),h,z+drift*sin(a)],color)
   }
   build(crown,blade,tri)
   const g=geometry(positions,colors)
   if(g.attributes.position.count<(lib[id+'#far']||lib[id]).attributes.position.count)lib[id+suffix]=g
  }
  for(const [type,h,palette] of [
   ['HautesHerbes',.227,['93a34a','b7c057','779e4e']],['Epis',.197,['d2a339','e4c262','b69542']],
   ['Riz',.153,['5e9239','93b445','afc94c']],['0',.117,['9bbe44','6a8c28','c2ce52']],
   ['1',.117,['566930','789131','adc349']],['2',.117,['c68d34','8d7532','e9c14c']],['3',.117,['a5ad63','c3a953','d4c17e']]
  ])model('Touffe39'+type,(_,blade)=>{
   for(let j=0;j<(sparse?3:7);j++){
    const a=2.4*j
    blade(.043*cos(a),.045*sin(a),h*(.86+.16*cos(j)),sparse?.037:.021,a,palette[j%3],.036)
   }
  })
  model('GaletsVent',c=>{
   const n=sparse?3:6
   for(let i=0;i<n;i++)c(.113*cos(i*2.4),.012,.084*sin(i*2.4),sparse?.087:.068,.041,.063,['767d76','817a73','b5b1a7'][i%3],4,false)
  })
  model('MousseVent',c=>{
   c(0,.026,0,.19,.172,.143,'596a68',sparse?4:7,!sparse)
   c(-.03,.14,.01,.134,.059,.11,'698844',sparse?4:7)
   if(!sparse)c(.055,.122,.064,.071,.036,.079,'8ea659')
  })
  model('Haie',c=>{
   if(sparse)c(.018,.083,0,.188,.13,.117,'659136',6)
   else for(let j=0;j<3;j++)c(.068*(j-1),.057+.013*j,.028*sin(j*4),.118,.085+.028*j,.096,['43632d','719431','558436'][j],5)
  })
  model('Champignon',c=>{
   for(let i=0;i<(sparse?1:3);i++)c(.04*(i-1),.042+.011*i,.031*sin(i*3.8),.04,.024,.038,i?'cb4225':'ec9027')
  })
  for(const id of ['Nenuphar37Lotus','Nenuphar37'])model(id,c=>{
   const lotus=id.endsWith('Lotus')
   for(let i=0;i<3;i++)c(.076*cos(i*2.4),.01,.076*sin(i*2.4),.065,.009,.061,i?'598944':'74a354',sparse?4:7,false)
   c(0,lotus?.089:.026,0,.054,.047,.058,'ffced4',sparse?4:7)
   if(!sparse)c(0,lotus?.12:.042,0,.024,.012,.024,'ffe582')
  })
  for(const [id,color] of [['ArmerieOpale','f98eae'],['SalicorneOpale','ce7331'],['BruyereRose37','cb69a1'],['BruyereViolette37','9456b2'],['Ajonc37','ffce31']])
   model(id,c=>{
    c(0,.044,0,.128,.081,.105,'657036')
    for(let j=0;j<(sparse?2:5);j++)c(.077*cos(2.4*j),.112,.074*sin(2.4*j),.048,.058,.043,color)
   })
  for(const [id,color] of [['Boutons-or','ffc342'],['Fleurs','e798bc'],['Corolles390','fffce7'],['Corolles391','ecd076'],...flowers.map((v,i)=>['Bouquet'+i,v])])
   model(id,c=>{
    for(let i=0;i<(sparse?2:4);i++)c(.059*cos(2.4*i),.071,.063*sin(2.4*i),.042,.016,.042,color,sparse?3:4,false)
   })
  if(!sparse)continue
  model('Bois35Bambou',(c,blade)=>{
   for(let i=0;i<2;i++){
    const x=.056*cos(i*2.35),z=.055*sin(i*2.35),h=.89-.135*i
    for(let j=0;j<2;j++)blade(x,z,h,.028,j*PI*.5,i?'537839':'7c943e')
    c(x,h*.928,z,.19,.098,.144,i?'54863b':'83a941',5)
   }
  })
  for(const [id,col] of [['Sakura','f688a4'],['Pommier','fff5cc'],['Oak','65913f'],['Birch','90b445'],['Saule','9aa23e'],['Peuplier','85a93c']])
   model(id,(c,blade)=>{
    const tall=id==='Peuplier'||id==='Birch',low=id==='Saule'
    for(let i=0;i<2;i++)blade(0,0,.4,.041,i*PI*.5,'6b4832')
    for(let i=0;i<4;i++){
     const r=tall?.043:.116
     c(r*cos(i*2.4),.33+.041*sin(i*1.65)+(tall?i*.083:0),r*sin(i*2.4),tall?.107:.17,low?.268:tall?.205:.171,tall?.102:.158,col,5)
    }
   })
  for(const [id,[h,r,kind,dark,pale]] of Object.entries(woods)){
   if(id==='Ancetre'||id==='Meleze')continue
   model('Bois35'+id,(c,blade)=>{
    const pine=kind==='table',slim=kind==='spire'
    for(let i=0;i<2;i++)blade(0,0,h*.87,.044,i*PI*.5,'654632',pine?.133:0)
    for(let i=0;i<4;i++){
     const d=i===3||slim?0:r*.56
     c(d*cos(i*2.4)+(pine?.137:0),h*(slim?.33+i*.174:pine?.81+.036*i:.65+.067*i),d*sin(i*2.4),r*(slim?1-.14*i:.74),h*(pine?.155:.234),r*.73,i%2?pale:dark,5)
    }
   })
  }
  for(const id of ['Muret3100','Muret3101','Muret3102','Muret310Opale','Tonneaux310','Jardin'])model(id,c=>{
   const garden=id==='Jardin'
   c(0,.05,0,.15,.082,garden?.104:.061,id==='Muret3100'||id==='Tonneaux310'?'b47d44':'a68b70',6)
   if(garden||id==='Muret3102')c(0,.075,-.03,.12,.065,.066,'648345')
  })
 }
}

// Hystérésis autour de chaque seuil. Échelonner les espèces évite une bascule
// simultanée de la végétation pendant les mouvements de la caméra.
export function distanceModel(m,lib,pixels,tier){
 const id=m.name
 if(!m.userData.distance){
  let hash=0
  for(let i=0;i<id.length;i++)hash=(hash*31+id.charCodeAt(i))|0
  m.userData.distance={spread:.89+Math.abs(hash%23)*.01,level:0,mid:lib[id+'#coast'],low:lib[id+'#atlas']}
 }
 const models=m.userData.distance
 const scale=tier==='lean'?1.42:tier==='rich'?.48:1
 const px=pixels/(models.spread*scale)
 const low=models.low&&px<(models.level===2?10:8.7)
 const mid=models.mid&&px<(models.level?27:23)
 models.level=low?2:mid?1:0
 return low?models.low:mid?models.mid:null
}
