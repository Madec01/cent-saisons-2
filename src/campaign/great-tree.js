// Un rameau par souvenir distinct. Les relectures et les records n’ajoutent rien.
const lines=[
 [0,'Une terre sous les eaux','Sur la carte que le Grand Arbre nous a confiée, il y a un dessin presque effacé. Chaque île que tu réveilles lui rend un peu de sa force.'],
 [1,'Une feuille d’encre','J’ai laissé sécher ma carte sur le pont. Au matin, une feuille verte avait poussé sur la branche que j’avais tracée à l’encre brune.'],
 [3,'Le retour des oiseaux','Un oiseau s’est posé sur notre mât. Il portait au bec un brin d’herbe encore humide. De quelle terre venait-il, si loin des côtes ?'],
 [7,'Des racines dans le ciel','Les Sylvènes ont tendu une toile sous les étoiles. En y reliant les îles retrouvées, ils ont dessiné les racines du Grand Arbre.'],
 [12,'La sève remonte','On entend le bois chanter jusque dans les coques des bateaux. Les enfants y collent l’oreille. Chacun y reconnaît le bruit de son île.'],
 [16,'Un pas dans le sable','Au milieu de la nuit, les racines ont soulevé une poignée de sable. À l’aube, quelqu’un y avait laissé une empreinte de pied nu.'],
 [18,'La grève retrouvée','La vague s’est retirée et la terre est restée. Sur le sable, les Sylvènes ont écrit les noms de toutes les îles. Cette fois, la mer les a laissés là.']
]
export function treeInk(count){
 const ink='#5d4029'
 let roots='',crown=''
 for(let i=0;i<Math.min(count,18);i++){
  const sign=i%2?1:-1,k=i>>1
  const x=[36,69,55,26,13,64,43,78,27][k]*sign,y=[64,77,39,32,14,57,20,45,46][k]+(i%2?4:-2)
  const from=100-k*5
  const color=['#647546','#426755','#88934a','#a2863e'][k%4]
  roots+='<path d="M0 113 Q'+x*.32+' '+(114+k)+' '+x+' '+(120+k%4*4)+'" />'
  crown+='<g transform="translate('+x+' '+y+')"><path d="M'+(-x)+' '+(from-y)+' Q'+(-x*.3)+' '+(from-y-5)+' 0 0"/>'
  for(let j=0;j<6;j++)crown+='<path transform="rotate('+(i*61+j*60)+')" d="M0 0 Q-13 -6 -3 -17 Q6 -11 0 0" fill="'+color+'" stroke-width=".6" opacity=".8"/>'
  if(count>=16&&k%3===0)crown+='<circle r="4.3" fill="#e8a340"/>'
  crown+='</g>'
 }
 return '<svg viewBox="-110 -10 220 157" fill="none" stroke="'+ink+'" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
 '<path d="M-98 123 Q-87 119 -71 120 M-78 133 Q-49 136 -39 131 M61 129 H97 M20 139 H49 M-18 134 H16"/>'+
 (count>=7?'<path d="M-78 119 Q0 96 78 119 Q36 128 -78 119" fill="#c6a066" opacity=".65"/>':'')+
 '<g stroke-width="1.2">'+roots+'</g><path fill="#ad8150" d="M-30 118 Q2 109 -9 83 L-36 58 -12 73 -18 50 -4 73 4 41 2 82 35 59 9 88 Q2 110 29 118 L5 114 0 120 -6 113Z"/>'+
 '<path d="M-12 114 Q2 106 -3 82 M-5 110 L1 99 M2 95 L6 90"/>'+crown+
 (count>=3?'<path d="M-88 16 Q-81 14 -77 20 Q-76 13 -67 12 M75 7 Q80 6 84 11 Q86 5 92 5"/>':'')+'</svg>'
}
export function chartTree(count,regions,memories){
 const $=id=>document.getElementById(id)
 const button=$('greatTreeEntry'),drawing=treeInk(count)
 button.innerHTML=drawing+'<span>Grand Arbre ›</span>'
 button.onclick=()=>{
  const [,title,text]=lines.filter(([n])=>count>=n).at(-1)
  $('treeDrawing').innerHTML=drawing
  $('treeChapter').textContent=title
  $('treeLetter').textContent=text
  $('treeTally').textContent=regions.map(r=>{
   const n=r.islands.filter(id=>memories[id]).length
   return n?r.name+' · '+n+' / '+r.islands.length:''
  }).filter(Boolean).join('\n')
  $('greatTree').showModal()
  $('greatTree').scrollTop=0
 }
}
