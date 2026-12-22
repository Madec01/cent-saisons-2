// Ce fragment est ajouté à la réponse de main.js uniquement dans Playwright.
window.plans=[
 ['La lessive',1.33,.41,.13,11],
 ['Jeu de ballon',1.2,.56,.14,11],
 ['Sur le banc',1.1,.54,-.07,12],
 ['À la terrasse',1.22,.47,.23,13],
 ['Dans la basse-cour',.92,.69,0,14],
 ['Livraison au marché',1.04,.59,0,15],
 ['Les volets',1.17,.34,-.03,20.44],
 ['Place du marché',3.24,.66,-.28,22]
]
window.shoot=(i,n,total)=>{
 const [title,w,a,r,hr]=plans[i],view=views.find(v=>v.title===title)
 if(!view)throw Error(title)
 const u=n/(total-1)
 if(!n){
  paused=true;autoSun=false;requested34='normal';quality34('normal')
  shown=false;grid.visible=false;follow=null;clock=i===5?0:1.04;farmRest=0
  $('weather').value='clear';solar=hr;light()
  stamp=1000;paused=false
 }
 let p=view.target.position
 cx=p.x;cy=p.y+(i===5?.08:i===7?0:.061);cz=p.z
 yaw=view.yaw+r+.27*(smooth01(u)-.5)
 span=w*(1.055-.11*smooth01(u));angle=a
 if(i===6){solar=hr+2.55*smooth01(u);light(.077)}
 window.frame(1000+(n+1)*1000/13)
 return cv.toDataURL('image/jpeg',.965)
}
