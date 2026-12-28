// Les eaux-fortes du cartographe. L’horloge du lecteur commande aussi
// la plume : rembobiner, mettre en pause ou feuilleter ne laisse aucun minuteur.
// Papier transparent, en unités de la planche originale.
const {sin,cos,PI,max,min,exp,sqrt}=Math,T=2*PI
const ink='#492c1d',faint='#5d382da0',umber='#78462c',blue='#2b5960',green='#4e6441'
const paper='#ead5a9',gold='#c18b30',rust='#a64929',sun='#fff2af'
const clamp=x=>max(0,min(1,x))
function ease(t,a,b){const k=clamp((t-a)/(b-a));return k*k*(3-2*k)}
const pt=(x,y,r,a)=>[x+r*cos(a),y+r*sin(a)]
function random(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

export function engraving(canvas,id){
 let g=canvas.getContext('2d')
 const W=920,H=520
 const scale=canvas.width/W
 const still=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches
 let age=0,t=0,last=-1,closed=false,rnd,progress=1,mark=0
 const cache=new Map(),plates=new Map()
 // Les tailles et le grain restent nets sans redessiner des milliers de
 // hachures quand l’encre a séché. Deux fonds pleine page au maximum.
 function dry(key,x,y,w,h,paint){
  if(progress<1||still){paint();return}
  let plate=plates.get(key)
  if(!plate){
   plate=document.createElement('canvas')
   plate.width=w;plate.height=h
   const dest=g
   g=plate.getContext('2d')
   g.translate(-x,-y);g.lineJoin=g.lineCap='round'
   paint()
   g=dest
   plates.set(key,plate)
  }
  g.drawImage(plate,x,y)
 }
 function ground(y,h,r){
  dry('mer',0,y-33,W,h+70,()=>sea(y,h,r))
 }
 g.lineJoin=g.lineCap='round'
 function group(x,y,s,a,fn){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);fn();g.restore()
 }
 function fade(k,fn){
  g.save();g.globalAlpha*=clamp(k);fn();g.restore()
 }
 function from(a,b,fn){
  const was=progress,serial=mark,rand=rnd
  rnd=random(1031+Math.round(1009*a))
  progress=clamp((age-a)/(b-a));mark=0
  if(progress>0)fn()
  progress=was;mark=serial;rnd=rand
 }
 // Le contour précède le lavis. Les courts traits de burin s’ajoutent par
 // petites séries avec un retard borné, même pour les feuillages touffus.
 function pen(p,w=2,c=ink,fill,len=120){
  const k=progress===1?1:clamp(3.1*progress-2.1*(1-exp(-mark++*.017)))
  if(k<=0)return
  let path
  if(typeof p==='string'){
   path=cache.get(p)
   if(!path){path=new Path2D(p);cache.set(p,path)}
  }else if(p instanceof Path2D)path=p
  else{
   path=new Path2D()
   for(let j=0;j<p.length;j+=2)path.lineTo(p[j],p[j+1])
   if(fill)path.closePath()
  }
  const opacity=g.globalAlpha
  if(fill){
   g.globalAlpha=opacity*ease(k,.38,1);g.fillStyle=fill;g.fill(path)
  }
  if(w){
   if(k<1){
    g.globalAlpha=opacity*min(1,k*3)
    g.setLineDash([len*k,4096])
   }
   g.lineWidth=w;g.strokeStyle=c;g.stroke(path)
   if(k<1)g.setLineDash([])
  }
  g.globalAlpha=opacity
 }
 function oval(x,y,rx,ry,w,c,f,a=0){
  const p=new Path2D()
  p.ellipse(x,y,rx,ry,a,0,T)
  pen(p,w,c,f,T*max(rx,ry))
 }
 function glow(x,y,r,color='#ffde71',intensity=.93){
  const hue=g.createRadialGradient(x,y,0,x,y,r)
  hue.addColorStop(0,sun);hue.addColorStop(.24,color+'c4');hue.addColorStop(1,color+'00')
  fade(intensity,()=>{g.fillStyle=hue;g.fillRect(x-r,y-r,2*r,2*r)})
 }
 function star(x,y,r,c=gold){
  pen([x,y-r,x+r*.23,y-r*.21,x+r*.8,y,x+r*.19,y+r*.25,x,y+r,x-r*.17,y+r*.23,x-r*.8,y,x-r*.21,y-r*.22],1.2,c,sun)
 }
 function hatch(p,x,y,w,h,step=5,color=faint){
  g.save();g.clip(typeof p==='string'?new Path2D(p):p)
  for(let k=-h;k<w;k+=step){
   const d=(rnd()-.5)*3
   pen([x+k,y+h,x+k+h*.67+d,y],.75+.76*rnd(),color)
  }
  g.restore()
 }
 function halo(x,y,r,n=48){
  oval(x,y,r,r,1.4,umber+'73')
  oval(x,y,r+6,r+6,.9,umber+'64')
  for(let j=0;j<n;j++){
   const a=j*T/n
   const d=r+(j%4?7:13)+rnd()*8
   pen([...pt(x,y,r+2,a),...pt(x,y,d,a)],j%4?1.1:2,umber+'99')
  }
 }
 function sky(){
  const storm=id===8
  const x=[0,651,460,460,374,694,440,267,593,668,451,646,460][id]
  const y=id===3?258:id===2?216:174
  const radius=id===3?185:id===2||id===12?130:id===4?118:87
  if(!storm){
   if(id!==3)oval(x,y,radius,radius,1,'#97562883',id===6?'#94544329':'#f8c05936')
   halo(x,y,radius,id===3?100:64)
   if(id!==3)for(let k=0;k<52;k++){
    const a=PI*(rnd()-.5),d=radius*cos(a)
    pen([x-d,y+radius*sin(a),x+d,y+radius*sin(a)],.85,'#97542854')
   }
  }
  for(const s of [-1,1]){
   for(let n=0;n<3;n++){
    const px=460+s*(198+rnd()*114),py=51+80*n+rnd()*52
    group(px,py,.55+rnd()*.49,0,()=>{
     pen('M-159 6Q-116 5 -96 -3Q-90 -17 -70 -13Q-62 -35 -42 -32Q-17 -59 7 -39Q31 -48 42 -26Q69 -32 78 -9Q97 -11 102 0L155 9Q14 2 -159 6',1.7,faint,storm?'#2d43484d':'#fff3cc80',640)
     for(let i=0;i<13;i++){
      const d=(1-i/13)*92
      pen([-d-rnd()*26,-2*i,d+rnd()*11,-2*i-.5],1,storm?faint:'#754d354f')
     }
    })
   }
   for(let i=0;i<7;i++)star(460+s*(147+rnd()*244),42+207*rnd(),2+6*rnd(),umber+'9a')
  }
 }
 // Eau gravée par strates, nervures irrégulières et traits de ressac.
 function sea(y,depth,rough=1){
  const wash=g.createLinearGradient(0,y,0,y+depth)
  wash.addColorStop(0,'#2e75786c');wash.addColorStop(1,'#36807f00')
  const w=411
  const top=k=>y+rough*(sin(k*.041)*3+sin(k*.121)*2+sin(k*.019)*5)
  const p=[]
  for(let i=-w;i<w;i+=5)p.push(460+i,top(i))
  pen([...p,899,y+depth,21,y+depth],0,null,wash)
  pen(p,2,blue,null,910)
  for(let i=0;i<204;i++){
   const h=rnd(),x=(rnd()-.5)*(808-h*h*380),z=top(x)+depth*h*h
   const d=9+rnd()*62
   pen([x+460-d*.5,z,x+460,z+rough*(rnd()-.5)*6,x+460+d*.5,z-.8],.86+1.55*rnd(),i%4?'#24454986':'#fff1c8b0')
  }
 }
 function birds(x,y,count){
  for(let i=0;i<count;i++){
   const a=x+i*28,b=y+sin(7*i)*16+cos(i*13)*11
   group(a,b,.71+.41*sin(11*i),.21*sin(i),()=>pen('M-15 -6Q-4 -6 0 1Q6 -8 16 -8Q7 -6 0 5Q-4 -3 -15 -6',1,ink,ink))
  }
 }
 function cottage(x,y,s,spire=false){
  group(x,y,s,0,()=>{
   pen([-27,0,-27,-37,-10,-54,22,-39,26,-2],2.5,ink,paper)
   pen([1,-37,25,-40,26,-1,1,-1],1.8,ink,'#ac875b')
   pen([-33,-33,-11,-62,19,-64,36,-38,3,-36,-12,-56],2.8,ink,'#ac5836')
   for(let i=0;i<8;i++)pen([-8+i*3.6,-59,6+i*3.6,-38],1.3,ink)
   pen([-18,0,-17,-21,-8,-21,-7,0],1.4,ink,ink)
   for(let i=0;i<2;i++)pen([6+11*i,-23,10+11*i,-23,10+11*i,-13,6+11*i,-13],1.5,ink,sun)
   if(spire){
    pen([-9,-59,-8,-96,4,-96,5,-59],2.5,ink,paper)
    pen([-15,-91,-1,-135,12,-91],2.3,ink,blue)
    pen([-2,-72,-2,-85],4,ink)
   }
  })
 }
 function leaf(x,y,s,a,c=green){
  group(x,y,s,a,()=>{
   pen('M0 0Q-39 -24 -2 -67Q31 -22 0 0Z',2,ink,c,155)
   pen('M0 8Q-4 -35 -2 -62M-1 -12L-16 -32M-2 -23L12 -39M-3 -35L-11 -46',1.4,paper)
  })
 }
 function tree(x,y,s,bare=false){
  group(x,y,s,0,()=>{
   const trunk='M-105 8Q-42 -9 -32 -37Q-15 -74 -31 -121Q-79 -141 -92 -172Q-108 -189 -140 -191Q-99 -196 -82 -177L-72 -220Q-76 -152 -26 -146Q-20 -167 -67 -219Q-16 -190 -6 -165Q-2 -219 -39 -255Q-2 -236 8 -209L33 -266Q13 -194 21 -163Q65 -192 79 -227Q75 -203 66 -184L126 -211Q64 -164 47 -148L121 -161Q56 -144 34 -124Q5 -81 33 -39Q46 -12 107 4L54 0L89 23L24 5L39 26L0 6L-63 25L-43 4Z'
   pen(trunk,3.8,ink,bare?'#866448':'#996944',1460)
   hatch(trunk,-120,-240,280,275,5)
   for(let i=0;i<18;i++){
    const b=rnd()-.5
    pen([b*161,9+rnd()*11,b*63,-23+rnd()*8,b*32-1,-65,b*49,-116,b*91,-148],1.35+rnd(),i%3?ink:paper+'b4')
   }
   for(let i=0;i<17;i++){
    const a=PI*(1.06+.9*i/16)
    const b=119*cos(a),d=-160+98*sin(a),dx=24*cos(a),dy=25*sin(a)
    pen([b*.37,-135+42*sin(a),b*.67,d-dy,b,d,b+dx,d+dy],3.7,ink)
    pen([b,d,b+dy*.48,d+dx*.6-6,b+dy*.72,d+dx*.98-18],2,ink)
    const endX=b+dx,endY=d+dy
    const angle=rnd()*.98-.37
    for(const k of [-1,1]){
     const q=a+angle+k*.51
     const [u,v]=pt(endX,endY,12+rnd()*14,q)
     pen([endX,endY,u,v,...pt(u,v,8+rnd()*12,q+.4)],1.9,ink)
     pen([u,v,...pt(u,v,11,q-.75)],1.2,ink)
    }
   }
   if(bare)return
   mark=38
   for(let i=0;i<21;i++){
    const a=PI*(1.01+.98*(i%13)/12)
    const x=(i<13?132:88)*cos(a),y=-173+(i<13?94:63)*sin(a)+rnd()*14
    const r=29+23*rnd(),p=[]
    for(let j=0;j<37;j++){
     const angle=T*j/37,k=(.66+.48*rnd())*r
     p.push(x+k*cos(angle),y+k*.78*sin(angle))
    }
    pen(p,2.1,ink,[green,'#84834a','#a7a458','#657446','#978a42'][i%5],330)
    for(let j=0;j<17;j++){
     const dx=(rnd()-.5)*r*1.52,dy=(rnd()-.47)*r*1.09
     pen([x+dx-5,y+dy-2,x+dx-2,y+dy+3,x+dx+5,y+dy-4],1.5+rnd(),dy<0?'#ead183ae':'#372a1abd')
    }
   }
  })
 }
 // Petit atelier de projection 3D. On peint les facettes de l’arrière vers
 // l’avant dans la même encre que les autres traits. Aucun second contexte
 // WebGL ni copie de texture à chaque image sur le téléphone.
 function volume(yaw,tilt,zoom=840){
  const faces=[],ca=cos(yaw),sa=sin(yaw),cb=cos(tilt),sb=sin(tilt)
  function project([x,y,z]){
   const u=ca*x-sa*z,v=sa*x+ca*z,d=cb*v-sb*y,k=zoom/(zoom-d)
   return [u*k,(y*cb+v*sb)*k,d]
  }
  function face(vertices,fill,w=1.5,c=ink){
   const points=[],z=[]
   for(const v of vertices){
    const [x,y,d]=project(v)
    points.push(x,y);z.push(d)
   }
   faces.push({points,z:z.reduce((a,b)=>a+b)/z.length,w,c,fill})
  }
  function paint(){
   faces.sort((a,b)=>a.z-b.z)
   for(const f of faces)pen(f.points,f.w,f.c,f.fill,430)
  }
  return {project,face,paint}
 }
 function island(x,y,s,tilt=0,dead=false){
  group(x,y,s,tilt,()=>{
   const scene=volume(-.49+.76*ease(t,.6,19),.178+.035*sin(t*.31),1250)
   const {project,face}=scene
   const slice=(a,h,r)=>[cos(a)*r*(1+.09*sin(7*a)),h,sin(a)*r*.69]
   const n=39,ps=[],upper=[]
   for(let i=0;i<n;i++){
    const a=T*i/n,r=249+sin(a*11)*11+sin(4*a)*19
    ps.push([slice(a,0,r),slice(a,31+9*sin(i),r*.92),slice(a,52+28*sin(23*i),r*.76),slice(a,103+13*sin(i),r*.45),[0,137,0]])
    upper.push(...project(ps[i][0]).slice(0,2))
   }
   const palette=['#82522f','#866648','#b69568','#947448','#d2ad71','#674022']
   for(let i=0;i<n;i++)for(let j=0;j<4;j++){
    const a=ps[i],b=ps[(i+1)%n]
    face([a[j],b[j],b[j+1]],palette[(7*i+j)%6],1.3,ink)
    face([a[j],b[j+1],a[j+1]],palette[(3*i+7*j+3)%6],1,ink)
   }
   const overall=progress
   progress=clamp(overall*1.52)
   scene.paint()
   progress=clamp((overall-.12)*1.25)
   mark=1
   pen(upper,3,ink,dead?'#a5805d':'#b0a15e',1200)
   for(let k=0;k<95;k++){
    const a=k*2.39,r=230*sqrt(k/100)
    const [u,v]=project(slice(a,0,r))
    pen([u-7,v+1,u,v,u+6,v+1],1.2,faint)
   }
   for(const i of [1,2,3,8,10,11,12,17,18,19,21]){
    const a=i*.341,r=126+43*sin(i*7)
    const [u,v,d]=project(slice(a,0,r+34))
    fade(clamp((Math.abs(u)-29)/32),()=>cottage(u,v,.56+d/1080,i===11))
   }
   progress=clamp((overall-.13)*1.19)
   mark=2
   const backup=rnd
   rnd=random(2218)
   dry('chêne',-153,-242,308,268,()=>tree(1,-6,.66,dead))
   rnd=backup
   progress=clamp((overall-.53)*2.13)
   mark=2
   // Les contreforts du chêne contournent les pans de roche en relief.
   for(let i=0;i<17;i++){
    const a=i*T/17
    const points=[]
    for(let k=0;k<29;k++){
     const v=k/28,b=a+.18*sin(v*9+i)+.24*v
     const r=26+229*sin(PI*v**.78)*(1+.077*sin(4*b))
     const h=v<.41?-11+24*v:133*((v-.41)/.59)**.72
     const [u,z,d]=project(slice(b,h,r))
     if(d>0)points.push(u,z)
    }
    if(points.length<4)continue
    pen(points,8,ink,null,470)
    pen(points,4,dead?'#926c48':'#e3ac47',null,470)
    if(!dead){
     const idx=2*Math.floor(((t/6+i*.117)%1)*(points.length/2-1))
     const k=clamp((progress-.63)*3)
     if(k)glow(points[idx],points[idx+1],14,'#ffc554',k)
    }
   }
  })
 }
 function fruit(){
  group(460,265,1,-.1,()=>{
   const {face,paint}=volume(t*.19,.095)
   const n=18,L=15
   function seed(i,j){
    const angle=T*i/n,k=PI*j/L
    const r=(106-16*cos(k))*sin(k)*(1+.04*cos(9*angle))
    return [r*cos(angle),-111*cos(k)+9*cos(k*3),r*sin(angle)]
   }
   for(let i=0;i<n;i++)for(let j=0;j<L;j++){
    const light=cos(i*T/n+t*.19+2.25)*.37+.49+.14*cos(j*PI/L)
    const color=['#984327','#b95527','#c5712a','#db8f29','#efa933','#fac55d','#ffd88a'][Math.floor(clamp(light)*6)]
    face([seed(i,j),seed(i+1,j),seed(i+1,j+1),seed(i,j+1)],color,1.3,'#6e391c87')
   }
   paint()
   pen('M-3 -97Q4 -136 -25 -158L-12 -163Q11 -145 5 -96Z',2.4,ink,umber,160)
   leaf(2,-131,1.3,1.3)
   leaf(-4,-128,1.11,-1.89,'#8e984a')
   for(let i=0;i<33;i++){
    const a=i*2.37,r=91*sqrt(i/33)
    const x=r*cos(a),y=r*sin(a)
    pen([x,y,x+1,y+4],1.6,ink)
   }
   glow(-25,-36,67,'#ffec92',.63*progress)
   star(-28,-45,15)
  })
 }
 function globe(x,y,s,bare=false){
  group(x,y,s,0,()=>{
   pen('M-125 -3Q-88 -10 -37 -9Q8 -21 44 -10L142 -2L80 12L-70 14Z',2.4,ink,'#a7884c',530)
   tree(0,0,.92,bare)
   for(let i=0;i<27;i++){
    const x=(rnd()-.5)*223
    pen([x,9,x*.8,22+8*rnd(),x*.64,18+16*rnd()],1.7,faint)
   }
  })
 }
 function branches(x,y,bare=false){
  for(let i=0;i<16;i++){
   const k=i%2?1:-1,d=(i+1)/16
   const r=(145+236*d)*k,z=78+67*cos(i*.87)
   const path=[]
   for(let j=0;j<=32;j++){
    const v=j/32
    path.push(x+v*r+13*sin(v*15+i)*v,y+v*z+66*sin(PI*v)+11*sin(i+v*10)*v)
   }
   pen(path,9-4*d,ink,null,480)
   pen(path,5-3*d,bare?'#917355':'#d19734',null,480)
   const idx=2*Math.floor(((t/6+i*.079)%1)*32)
   if(!bare)glow(path[idx],path[idx+1],18,'#ffce54',.94*progress)
  }
 }
 function trunk(x,y,s){
  group(x,y,s,0,()=>{
   const cut='M-102 9Q-53 -27 -59 -75L-44 -95L3 -68L62 -84Q49 -11 115 18L47 10L78 37L10 15L-42 26L-27 4Z'
   pen(cut,3,ink,'#b07845',620);hatch(cut,-116,-120,235,160)
   for(let i=0;i<6;i++)oval(1,-79,61-10*i,18-2.7*i,1.6,ink,i?null:'#eac48b',.06)
   for(let i=0;i<9;i++){
    const u=-48+12*i
    pen([u,-54,u*.88,-37,u*1.05,-15,u*1.21,-1],2.2,ink)
   }
  })
 }
 function ship(x,y,s,kind=0){
  group(x,y,s,.02*sin(t+x),()=>{
   const body='M-145 -55Q-22 -31 153 -55L119 -7Q55 13 -110 2Z'
   pen(body,3.8,ink,'#83512f',656)
   hatch(body,-149,-58,310,78,6)
   for(let i=0;i<3;i++){
    const d=-48+i*14
    pen([-127,d,-41,d+9,41,d+7,134,d-3],2.3,'#edc68e')
   }
   for(let k=-4;k<=4;k++)oval(k*22,-27,4,4,2,ink,'#e1ac55')
   if(kind===1||kind===0){
    pen([-128,-58,-4,-223,133,-56],1.7,ink,null,441)
    pen([-5,-41,-5,-235],4,ink,null,230)
    pen('M-1 -225Q19 -235 56 -215Q24 -218 0 -208Z',2,ink,rust)
    const sail='M-12 -206Q-79 -127 -97 -72Q-45 -77 -13 -64Z'
    pen(sail,2.4,ink,'#f1deb2',460)
    for(let i=1;i<=5;i++)pen([-14,-207,-13-i*14,-67-2*i],1.3,faint)
    pen('M4 -200Q85 -129 96 -67L2 -77Q26 -139 4 -200Z',2,ink,paper,423)
    if(kind===1)for(let k=0;k<4;k++){
     const d=-68-k*12
     pen([-88,d,77,d-5,81,d+8,-87,d+12],1.85,ink,'#ad7747',362)
     oval(80,d,8,7,1.8,ink,paper)
    }
   }else{
    cottage(-72,-48,1.11);cottage(63,-51,.94,true);cottage(-5,-45,1.13)
    for(let j=0;j<3;j++){
     const d=-50+j*52
     pen([d,-48,d,-71],3.7,ink)
     oval(d,-77,6,6,1.4,ink,ink)
    }
    pen('M-119 -138Q-16 -96 111 -167',2,ink,null,260)
    for(let j=0;j<11;j++){
     const d=-115+j*21,h=-123-.14*d-.002*d*d
     pen([d,h,d+8,h+18,d+13,h-2],1.3,ink,j%2?rust:green)
    }
   }
  })
 }
 function wave(x,y,s){
  group(x,y,s,0,()=>{
   const p='M-155 67Q-93 65 -52 -12C-6 -103 90 -138 122 -50Q76 -78 48 -34Q14 42 129 63Z'
   pen(p,2.4,ink,'#537573',730)
   hatch(p,-160,-124,301,218,5,'#193d42')
   for(let i=0;i<10;i++){
    const q=-97+i*12
    pen([q,58,q+44,9,q+67,-29,q+91,-50],2.7,'#eaddb5bb')
   }
   for(let j=0;j<39;j++){
    const a=3.56+j*.061
    oval(56+83*cos(a),-14+77*sin(a),4+10*rnd(),3+6*rnd(),1.1,blue,paper)
   }
  })
 }
 function cradle(){
  group(461,308,1,.021*sin(t*1.52),()=>{
   const rocker='M-224 67Q-159 127 0 124Q155 130 225 68Q145 103 0 94Q-140 104 -224 67Z'
   pen(rocker,3.8,ink,'#915930',960)
   for(const side of [-1,1]){
    pen([146*side,10,160*side,92,139*side,99,124*side,12],3.7,ink,'#996238',260)
   }
   const head='M-190 24L-218 -145Q-235 -234 -133 -237Q-52 -236 -45 -142L-50 24Z'
   pen(head,4,ink,'#b67c3c',697)
   hatch(head,-244,-255,218,292,7)
   pen('M-196 -125C-165 -185 -89 -125 -52 -114C-6 -144 85 -137 122 -98Q182 -150 191 -86L184 -6L-169 -9Z',3.3,ink,paper,887)
   for(let j=0;j<16;j++)pen([-73+14*j,-111,-51+14*j,-68],1.6,umber)
   const basket='M-211 -93Q-13 -78 131 -93Q129 -174 195 -164Q226 -161 216 -113L182 42L-176 42Z'
   pen(basket,4.7,ink,'#c38a47',1120)
   hatch(basket,-225,-181,451,240,7)
   for(const z of [-71,-53,18,29])pen([-182,z,184,z],3.5,ink,null,400)
   for(let i=0;i<19;i++)pen([-164+i*18,-48,-161+i*18,16],3.1,umber)
   glow(0,-12,116,'#ffb934',progress*(.67+.12*sin(t)))
   oval(0,-14,49,49,3.1,ink,'#ae713c')
   for(let i=0;i<8;i++){
    const a=T*i/8
    oval(21*cos(a),-14+21*sin(a),19,11,2.4,ink,paper,a)
   }
   oval(0,-14,11,11,2,ink,gold)
  })
  for(const s of [-1,1])for(let i=0;i<5;i++)
   leaf(460+s*(208+18*i),376-35*i,1.14-.1*i,s*(1.16-.17*i))
 }
 function bell(){
  const k=ease(age,12,17)
  group(460,284+5*cos(t*1.91),.22+.78*k,.09*sin(t),()=>{
   glow(0,-44,128,'#ffbe4a',.61*progress)
   oval(0,-116,13,16,5.1,ink)
   const body='M-76 0C-36 -14 -65 -99 -5 -104Q42 -111 47 -52Q49 -14 73 0Q-5 -14 -76 0Z'
   pen(body,4,ink,'#d3a048',375);hatch(body,-70,-107,148,114)
   for(const z of [-93,-77,-29,-19]){
    const x=30+(z+90)/3.2
    pen([-x,z,-x*.6,z-3,x*.7,z-4,x,z],3,ink)
   }
   pen('M-78 3Q-23 -10 78 3',9,ink,null,169)
   star(-2,-52,17,umber)
   glow(-22,-67,44,'#ffd56a',.8*progress)
  })
  for(let i=0;i<3;i++)oval(460,296+i*5,98+i*32,7+i*4,2.1,blue)
 }
 function stairs(){
  group(277,178,.93,-.03,()=>{
   for(let j=0;j<3;j++){
    const lift=j===2?ease(age,6,14):1
    const x=87*j,y=70*j+(1-lift)*113
    fade(lift,()=>group(x,y,1,0,()=>{
     const block='M-102 -14L125 -33L229 14L225 79L-4 108L-108 50Z'
     pen(block,3.5,ink,'#9b795a',792)
     hatch(block,-120,-50,362,193,7)
     pen([-102,-14,123,-33,227,14,-4,40],3.8,ink,'#e1c68a',720)
     pen([-4,40,-4,105],4,ink)
     for(let i=0;i<37;i++){
      const u=-60+rnd()*174
      pen([u+27,rnd()*12,u+32,rnd()*11],2,faint)
     }
     for(let i=0;i<42;i++){
      const d=rnd()*226,h=17-d*.11
      oval(d,h+22+14*rnd(),6+rnd()*13,4+12*rnd(),1.1,green,i%2?green:'#899044')
     }
     if(j===2){
      const root='M17 183C71 77 221 191 235 43Q226 130 107 123Q41 128 -22 181Z'
      pen(root,3.2,ink,'#b77f36',618)
      pen('M1 174C79 98 215 174 232 69',3.5,sun,null,326)
      glow(198,107,48,'#ffbe3e',.92)
     }
    }))
   }
  })
  group(677,237,1,.3,()=>{
   for(let j=0;j<7;j++)leaf(20*sin(j),j*27,.9,(j%2?1:-1)*.92)
  })
 }
 function landscape(){
  switch(id){
   case 1:
    from(.8,5.6,()=>ground(234,244))
    from(.7,9.3,()=>island(460,251,1.03))
    from(5,9,()=>{birds(151,161,5);birds(702,132,3)})
    break
   case 2:case 12:{
    const revive=id===12
    from(.5,5.8,()=>ground(338,148))
    from(.6,9,()=>dry('coeur',209,0,490,354,()=>globe(460,306,.95,revive)))
    from(5,12,()=>branches(460,300,revive))
    from(revive?13:5,revive?19:12,()=>{
     const k=t%3.8,beat=exp(-100*(k-.5)**2)+exp(-100*(k-.94)**2)+1.2*exp(-6*(k-1.93)**2)
     glow(460,248,39+30*beat,'#ffb438',(.34+.59*beat)*progress)
     star(460,248,8+beat*6)
    })
    from(6,11,()=>dry('frères',0,188,W,244,()=>{
     globe(175,337,.32,revive);globe(756,332,.34,revive)
     globe(95,369,.226,revive);globe(834,366,.247,revive)
    }))
    if(revive)from(10,17,()=>{
     glow(480,134,91,'#ffc333',progress*(.92+.08*cos(t*2)))
     leaf(481,138,.95,.85,'#a4a33a')
     leaf(481,138,.64,-.42)
     star(475,140,11)
    })
    break
   }
   case 3:{
    // La broderie laisse place aux trois rivages du Nord. Leurs racines
    // convergent sous les barques, puis les graines gagnent les deux rives.
    if(age<8.7)fade(1-ease(age,5.1,8.7),()=>{
    from(.55,4,()=>{
     for(let i=0;i<100;i++){
      const a=i*T/100-PI*.5,k=i%25===0
      oval(...pt(460,258,169,a),k?7:2.6,k?7:2.6,1.3,ink,i<100*ease(age,.65,5.6)?gold:paper)
     }
     for(const side of [-1,1]){
      const x=460+side*298
      pen([x,346,x,167],2,ink,null,185)
      for(let j=0;j<6;j++){
       const z=342-j*32
       leaf(x,z,1.03,(j%2?1:-1)*.92,side<0?'#889144':'#ba5f2d')
      }
     }
    })
    from(1.3,5,fruit)
    })
    from(5,9,()=>ground(275,219,.53))
    from(5.1,10,()=>dry('nord',0,12,920,328,()=>{
     globe(148,264,.68);globe(460,231,.81);globe(765,267,.63)
     cottage(216,261,.48);cottage(397,223,.46);cottage(812,262,.39)
    }))
    from(7.7,13,()=>{
     for(const [x,y] of [[148,271],[460,239],[765,273]]){
      for(let j=-1;j<2;j++){
       const points=[]
       for(let i=0;i<36;i++){
        const f=i/35
        const u=x+(452-x)*f+f*10*j+sin(f*PI)*(16*sin(12*f+x)+43*j)
        const z=y+(392-y)*f+sin(PI*f)*(32*j+17*cos(8*f+x))
        points.push(u,z)
        if(i===8||i===20)pen([u,z,u-9,z+12,u+3,z+24,u-4,z+37],2.7,umber)
       }
       pen(points,j?3:7,umber,null,524)
       pen(points,j?1.5:3,gold,null,524)
       if(!j){
        const index=Math.floor(35*ease(age,10,14))*2
        glow(points[index],points[index+1],22,'#ffb13e',progress)
       }
      }
     }
    })
    from(12,17,()=>{
     glow(452,392,42,'#ffbe3c',progress)
     for(const [x,y] of [[148,264],[460,231],[765,267]]){
      for(let k=0;k<16;k++){
       const a=k*2.39,b=99+27*sin(k*53)
       const h=ease(age,12+k*.19,14+k*.19)
       oval(x+b*.75*cos(a),y-136+53*sin(a),h*6,h*5,1,umber,k%3?paper:gold)
      }
      for(let k=0;k<4;k++)tree(x+98-66*k,y+6,.14*ease(age,12+k,14+k))
     }
    })
    from(12,17,()=>birds(167+27*(t-12),112+13*sin(t),4))
    break
   }
   case 4:
    from(.6,8.5,cradle)
    from(4,11,()=>{
     for(let i=0;i<17;i++){
      const a=i*.7
      star(460+318*cos(a),256+132*sin(a),5+7*rnd())
     }
    })
    break
   case 5:
    from(.5,6.8,()=>{
     sea(320,151)
     const shore='M114 314L98 252Q246 191 369 242Q406 298 499 317Q381 362 114 314Z'
     pen(shore,2.7,ink,'#b4844e',930);hatch(shore,83,195,477,164)
     for(let i=0;i<9;i++)trunk(155+29*i,235+28*sin(i*7)+4*i,.21)
    })
    from(1.3,8.9,()=>{ship(628+43*ease(t,6,21),330,.95,1);ship(788,285,.36,1)})
    from(4,11,()=>{
     trunk(286,368,1.12)
     group(279,262,.92,.78,()=>{
      pen([-9,-201,7,-199,10,0,-12,0],3,ink,'#905631',462)
      pen([-83,-55,-26,-47,27,-51,27,-17,-15,-18,-77,14],3.6,ink,'#59483b',351)
      pen([-82,-55,-65,-46,-62,5,-77,13],2,ink,'#b5b8a2')
     })
    })
    break
   case 6:
    from(.3,6,()=>ground(330,139))
    from(1,9,()=>dry('hiver',165,0,593,430,()=>{
     globe(460,350,1.04,true)
     for(let i=0;i<6;i++)pen([439+i*2,226+i*13,462+i*2,238+i*13],3.2,paper)
    }))
    from(3,10,()=>{
     for(let i=0;i<14;i++){
      const q=(t*.037+i*.195)%1,k=i%2?1:-1
      leaf(457+k*(80+206*q+29*sin(t*.71+i*7)),128+242*q,.29+k*.07,i+sin(t*.72+i),i%3?'#ac6935':'#b48040')
     }
    })
    break
   case 7:
    from(.3,5.4,()=>{
     const k=ease(age,5.4,16)
     g.save();g.beginPath();g.rect(0,0,W,286);g.clip()
     if(k<1)island(468,195+332*k,.92,-.28*k,true)
     g.restore()
    })
    from(.4,5,()=>{
     sea(284,197,1.27)
     ship(183,304,.37)
    })
    from(12,18,bell)
    from(5,12,()=>birds(150,103,7))
    break
   case 8:
    from(.5,6,()=>{
     sea(213,265,3)
     for(let i=0;i<147;i++){
      const x=131+rnd()*652,y=43+rnd()*262
      pen([x,y,x-17,y+37],1.3,'#31445096')
     }
     pen([539,32,475,88,525,75,409,237,456,111,417,123],2.1,ink,paper,620)
    })
    from(1,7,()=>{wave(271,227,1.22);wave(656,204,.79)})
    from(3,10,()=>{
     ship(498,314+7*sin(t),.91)
     wave(307,348,1.54);wave(654,377,.85)
    })
    break
   case 9:
    from(.5,6,()=>{sea(301,172);birds(251,126,5)})
    from(1,8.6,()=>{
     ship(188,312,.59,2);ship(730,305,.66,2);ship(579,244,.36,2)
     ship(452,376+4*sin(t*1.1),1.34,2)
     tree(411,240,.42)
    })
    break
   case 10:
    from(.6,5.7,()=>ground(304,169))
    from(.8,9,stairs)
    break
   case 11:
    from(.5,6.8,()=>ground(347,125))
    from(.4,9,()=>{
     const y=262-37*ease(t,5,15)
     island(584,y,.69)
     group(638,y-103,.54,.11*sin(t*1.84),()=>{
      pen([-18,0,-18,116,29,116,29,0],2.65,ink,null,300)
      pen([-25,113,35,113,34,120,-26,120],3,ink,'#a25930')
     })
     for(let i=0;i<11;i++)oval(584+sin(i*3)*49,y-102+cos(i*13.8)*16,4.2,5.3,1.1,ink,'#7b4154')
     ship(219,364,.66,2)
    })
    from(5,13,()=>{
     const line='M206 257C321 146 366 396 479 345Q537 319 582 180'
     pen(line,4.7,umber,null,521);pen(line,2.1,sun,null,521)
     glow(196,255,39);glow(582,180,61)
    })
    break
   case 13:
    from(.5,6.1,()=>ground(297,177))
    from(.7,9,()=>{
     for(const side of [-1,1])for(let i=0;i<5;i++){
      const x=460+side*(172+46*i),y=242-31*i+15*sin(i*6.92)
      pen([x-43,305,x-25,y+6,x+22,y-12,x+38,305],2.7,ink,i%2?rust:'#c37c4a',530)
      for(let j=0;j<4;j++)pen([x+j*5,y+23,x-8+j*4,292],1,faint)
     }
     ship(457,382+3*sin(t),.67)
    })
    from(4,12,()=>{
     for(let i=0;i<4;i++){
      const a=53+i*22+5*sin(3*t-i)
      oval(458,197,a,a*.61,1.9,umber)
     }
     glow(460,196,63+12*sin(t*4))
     pen('M363 198H415L429 170L451 228L469 146L488 198H558',4,rust,null,352)
    })
    break
   case 14:
    from(.4,7,()=>{ground(383,99);tree(347,356,1.07);birds(675,157,6)})
    from(3,10,()=>{
     for(let j=0;j<12;j++)oval(338+sin(j*3.4)*102,140+63*cos(j*4),10,11,1.7,ink,'#d88537')
     group(615,287+3*sin(t),1.2,-.12,()=>{
      pen('M-54 15Q-14 3 7-22Q33-55 51-19L69-13L49-8Q49 22-4 26L-47 34Z',2,ink,'#c19154',340)
      pen('M-43 18Q-1-20 18-8Q11 17-43 18Z',2,ink,umber,130)
      oval(36,-20,3.8,3.8,1,ink,ink)
      pen([-6,23,-12,40,-23,41,7,39,14,24],2,ink)
     })
     glow(566,343,44)
     oval(566,343,13,9,2,umber,gold,-.3)
    })
    break
   case 15:
    from(.6,6,()=>ground(360,120))
    from(.8,8.5,()=>group(460,230,1,-.08,()=>{
     pen('M0-94Q-71-136-192-107V112Q-66 78 0 124Q77 83 192 113V-107Q65-138 0-94Z',4,ink,paper,1356)
     pen([0,-94,0,124],4,umber,null,222)
     for(const side of [-1,1])for(let i=0;i<9;i++){
      const y=-78+18*i
      pen([side*25,y+6,side*92,y-10,side*(151+17*rnd()),y-7],2.4,i===6?rust:faint,null,160)
     }
    }))
    from(5,12,()=>group(539,330,1,.6,()=>{
     pen('M0 0Q-28-126 43-228Q79-179 39-76L8-32Z',3,ink,'#f3dbb1',470)
     pen([0,24,7,-54,41,-209],2.5,umber,null,257)
     for(let j=0;j<10;j++)pen([7+j*3,-64-j*12,32+j*2,-88-j*12],1.3,umber)
    }))
    break
   case 16:
    from(.5,7,()=>{ground(343,119);birds(306,133,4)})
    from(.8,9,()=>{
     for(const side of [-1,1]){
      const x=460+side*230
      pen([x-123,350,x-101,193,x+74,188,x+121,350],3,ink,'#bd7949',650)
      for(let j=-4;j<=4;j++)pen([x+17*j,203,x+20*j-8,342],1.6,umber,null,144)
      cottage(x,194,.83);tree(x+67*side,192,.35)
     }
     pen('M271 180Q464 332 651 180M271 212Q464 364 651 212',4,umber,null,922)
     for(let j=0;j<=12;j++){
      const x=273+31.5*j,y=180+76*(1-(j/6-1)**2)
      pen([x,y,x,y+34],2,ink)
      if(j%2){glow(x,y,25+sin(t*3+j)*3);oval(x,y,6,9,1.5,umber,sun)}
     }
    })
    break
   case 17:
    from(.4,7,()=>{ground(291,171);ship(226,315,.65);ship(703,284,.47)})
    from(2,10,()=>{
     for(let i=0;i<5;i++)oval(460,327,76+18*i+6*sin(2*t-i),13+6*i,1.6,blue)
     pen('M459 333Q441 292 462 215Q487 169 465 116M458 285Q484 303 490 370M460 316Q440 334 429 359',5,umber,null,457)
     leaf(461,217,.88,-1.03);leaf(477,171,1.18,.83)
     glow(463,115,43+5*sin(t*2));oval(463,116,8,15,2,ink,gold)
    })
    break
   case 18:
    from(.5,6,()=>ground(302,170))
    from(.8,10,()=>{
     island(460,205,.57,0,true)
     for(const x of [190,409,699])ship(x,345+35*sin(x)+4*sin(t+x),.55,2)
    })
    from(5,15,()=>{
     glow(462,104,121+8*sin(t))
     leaf(460,130,.77,.71+.08*sin(t));leaf(460,129,.5,-.83)
     for(const x of [190,409,699])leaf(x,305+35*sin(x)+4*sin(t+x),.61,.011*(462-x)*.43)
    })
    break
  }
 }
 // Encre absorbée par le grain, bavures, poudre d’or suspendue à la brise.
 const grain=document.createElement('canvas')
 grain.width=W;grain.height=H
 const absorb=grain.getContext('2d')
 rnd=random(4519)
 const flecks=absorb.createImageData(W,H)
 for(let i=0;i<49200;i++){
  const n=Math.floor(rnd()*W*H)*4+3
  flecks.data[n]=Math.floor(rnd()*74)
  flecks.data[n+4]=flecks.data[n]>>1
 }
 absorb.putImageData(flecks,0,0)
 absorb.save();absorb.translate(460,254);absorb.scale(1,.588)
 const edge=absorb.createRadialGradient(0,0,306,0,0,455)
 edge.addColorStop(0,'#0000');edge.addColorStop(.66,'#0003');edge.addColorStop(1,'#000')
 absorb.fillStyle=edge;absorb.fillRect(-460,-520,920,1040);absorb.restore()
 function draw(seconds){
  if(closed)return
  const tick=still?0:Math.floor(seconds*16)
  if(tick===last)return
  last=tick;t=still?13:seconds;age=still?22:seconds;rnd=random(932)
  g.save();g.setTransform(scale,0,0,canvas.height/H,0,0);g.clearRect(0,0,W,H)
  from(0,4.43,()=>dry('ciel',0,0,W,491,sky))
  landscape()
  fade(ease(age,5,11),()=>{
   for(let j=0;j<17;j++){
    const a=j*7.54+t*.04
    const x=460+cos(a)*(221+97*sin(j*9)),y=259+162*sin(a)
    const b=.5+.5*sin(j*4.28+t*1.53)
    if(b>.51){glow(x,y,b*13,'#ffde75',.68);star(x,y,6*b)}
   }
  })
  g.globalCompositeOperation='destination-out'
  g.drawImage(grain,0,0);g.restore()
 }
 return {draw,dispose(){
  closed=true;cache.clear()
  for(const plate of plates.values())plate.width=plate.height=0
  plates.clear();grain.width=grain.height=0
 }}
}
