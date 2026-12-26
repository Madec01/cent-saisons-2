// Planche fixe du portulan, en coordonnées du papier. Les relevés du joueur
// restent sur le calque supérieur et sont les seules silhouettes d’îles.
export function engrave(paper){
 if(paper.querySelector('#portolan'))return
 const plate=document.createElement('canvas')
 plate.width=1500;plate.height=2250
 plate.id='portolan';plate.setAttribute('aria-hidden','true')
 const g=plate.getContext('2d',{willReadFrequently:true})
 g.scale(1.5,1.5)
 g.lineCap=g.lineJoin='round'
 let seed=4145
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function trace(points,color,width=1){
  g.beginPath()
  for(const [x,y] of points)g.lineTo(x,y)
  g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 function label(x,y,name,angle,size,color='#503625b0'){
  g.save();g.translate(x,y);g.rotate(angle);g.font='italic '+size+'px Georgia, serif'
  g.textAlign='center';g.fillStyle=color;g.fillText(name,0,0);g.restore()
 }
 // Le graticule se prolonge derrière les caps, jusqu’au cadre gradué.
 g.save();g.beginPath();g.rect(18,16,964,1468);g.clip()
 for(let x=100;x<1000;x+=100)trace([[x,16],[x,1484]],'#624e3826',1.25)
 for(let y=150;y<1500;y+=150)trace([[18,y],[982,y]],'#624e3826',1.25)
 for(const [x,y,angle] of [[192,238,0],[708,930,.055]]){
  for(let i=0;i<16;i++){
   const a=Math.PI*i/16+angle,dx=1800*Math.cos(a),dy=1800*Math.sin(a)
   trace([[x-dx,y-dy],[x+dx,y+dy]],i%2?'#96523e3d':'#3e5a5038',i%2?1:1.45)
  }
 }
 // Fracturer les traits par petits écarts perpendiculaires. Les lignes
 // d’eau au large reprennent le tracé à des résolutions décroissantes.
 function ragged(line){
  const out=[]
  for(let i=1;i<line.length;i++){
   const [x,y]=line[i-1],[u,v]=line[i],k=(rand()-.5)*.51
   out.push([x,y],[(x+u)/2+k*(v-y),(y+v)/2-k*(u-x)])
  }
  out.push(line.at(-1))
  return out
 }
 function coast(side,points,hills){
  g.save()
  if(side<0){g.translate(1000,0);g.scale(-1,1)}
  const base=ragged(points),line=ragged(ragged(base))
  // Lavis bleu des petits fonds, puis ombre de terre de Sienne.
  for(const [width,shade] of [[112,'#58978d17'],[66,'#45796e20'],[32,'#476b6325']])trace(line,shade,width)
  for(const d of [10,21,39,68]){
   const contour=(d<20?line:base).map(([x,y])=>[x+d+Math.sin(y*.038)*d*.14,y])
   if(d>22)g.setLineDash([1,5+d*.05])
   trace(contour,d>30?'#43584ab3':'#384b4277',1.35)
   g.setLineDash([])
  }
  trace(line,'#4e3929d6',2.4)
  g.save()
  g.lineTo(-50,line.at(-1)[1]);g.lineTo(-50,line[0][1]);g.closePath()
  g.fillStyle='#bd986065';g.fill();g.clip()
  for(let j=0;j<line.length-1;j++){
   const [x,y]=line[j],k=5+rand()*22
   trace([[x-1,y],[x-k,y+k*.57]],'#513b2c88',.7+rand()*.95)
  }
  for(const [x,y,size] of hills){
   for(let h=-2;h<=2;h++){
    const u=x+h*size*.43,v=y+rand()*size*.52,w=size*(.35+.55*rand())
    trace([[u-w*.66,v],[u-w*.32,v-w*.43],[u,v-w],[u+w*.6,v]],'#513520c2',1.7)
    for(let i=1;i<=7;i++)trace([[u+w*i*.065,v-w+i*w*.11],[u+w*i*.065-4,v-w+i*w*.11+7]],'#4834258a',1)
   }
  }
  g.restore()
  for(let j=0;j<line.length;j++){
   const [x,y]=line[j]
   if(rand()<.52)continue
   const u=x+9+rand()*47
   g.fillStyle='#52372188'
   for(let i=0;i<5;i++)g.fillRect(u+rand()*11,y+rand()*8,1.7,1.4)
  }
  g.restore()
 }
 coast(-1,[[-80,7],[10,56],[47,128],[32,170],[123,238],[117,269],[182,309],[162,334],[115,329],[82,380],[96,405],[60,453],[29,439],[38,499],[-55,565]],[[44,197,35],[96,294,46],[60,341,32],[17,403,29]])
 coast(1,[[-73,356],[13,414],[30,480],[62,511],[61,542],[129,576],[100,602],[62,587],[48,650],[83,687],[69,712],[24,710],[-42,794]],[[39,547,32],[39,584,28],[22,674,24]])
 coast(-1,[[-56,1137],[47,1178],[78,1232],[151,1261],[197,1315],[238,1304],[255,1340],[196,1356],[213,1392],[293,1405],[337,1465],[420,1515]],[[48,1253,35],[117,1315,45],[166,1354,29],[233,1454,52]])
 coast(1,[[-51,1165],[48,1232],[54,1266],[93,1291],[63,1321],[90,1355],[50,1416],[112,1458],[174,1494]],[[37,1306,28],[44,1364,22]])
 label(858,208,'Cap du Veilleur',.72,21)
 label(162,639,'Pointe Grise',-.41,21)
 label(806,1253,'Côte des Alizés',-.47,22)
 // Bancs découverts à marée basse et sondes en brasses.
 for(const [x,y,w,a] of [[284,445,69,-.85],[725,540,95,.78],[540,1100,83,-.5],[852,803,75,-1.06],[158,986,61,-.69]]){
  g.save();g.translate(x,y);g.rotate(a)
  for(let i=0;i<115;i++){
   const u=rand()*2-1,v=(rand()-.5)*37*(1-u*u)+7*Math.sin(5*u)
   g.fillStyle='#4b392797';g.fillRect(w*u,v,1.2+rand()*1.8,1.9)
  }
  for(const s of [-1,1]){
   const p=[]
   for(let i=-12;i<=12;i++)p.push([w*i/11,7*Math.sin(i/2)+s*(30-i*i*.16)+rand()*3])
   g.setLineDash([4,5]);trace(p,'#43594c80',1.55)
  }
  g.restore()
  for(const [dx,dy] of [[-21,-52],[36,54],[79,17]])label(x+dx,y+dy,String(3+Math.floor(rand()*10)),-.09,21)
 }
 // Flèches de courant tracées à la plume.
 for(const [x,y,a] of [[365,624,-.18],[673,690,1.16],[595,1002,2.52],[436,1190,-1.01]]){
  g.save();g.translate(x,y);g.rotate(a)
  for(let j=0;j<3;j++){
   const p=[]
   for(let i=0;i<23;i++)p.push([i*4,Math.sin(i*.22)*7+j*4])
   trace(p,'#354e4c91',1.35)
  }
  trace([[72,-12],[96,-3],[74,10],[82,-2],[72,-12]],'#354e4ca6',1.7)
  g.restore()
 }
 // Échelle et légende du cartographe.
 label(422,1298,'L i e u e s   m a r i n e s',-.01,20)
 g.strokeStyle='#594230';g.lineWidth=1.5
 for(let i=0;i<10;i++){
  const x=302+i*24
  if(i%2===0){g.fillStyle='#51402cbc';g.fillRect(x,1316,24,8)}
  g.strokeRect(x,1316,24,8)
 }
 for(const i of [0,2,4,6,8,10])label(302+i*24,1347,String(i),0,17)
 label(422,1383,'Sondes en brasses',-.016,21)
 g.restore()
 for(const pad of [12,18,24]){
  g.strokeStyle='#503e2b9c';g.lineWidth=pad===24?1.1:1.8
  g.strokeRect(pad,pad,1000-pad*2,1500-pad*2)
 }
 for(const x of [12,982])for(let i=0;i<82;i+=2){
  g.fillStyle='#49341e98';g.fillRect(x,12+18*i,6,18)
 }
 g.fillStyle='#49341e98'
 for(const y of [12,1482])for(let i=0;i<54;i+=2)g.fillRect(12+976*i/54,y,976/54,6)
 paper.prepend(plate)
}
