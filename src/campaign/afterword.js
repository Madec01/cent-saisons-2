// La carte reste utilisable pendant la scène. Les mots restent dans le journal.
export function afterword(id,last){
 if(id===3)return ['Dans le Nord, même les premières terres que j’ai semées se sont remises à grandir.','']
 if(id===7&&last===7)return ['Les arbres se souviennent encore de ce que nous avons oublié.','À suivre…']
 if(id===7)return ['Les premières embarcations quittèrent Encremer à la lueur du phare.','']
 if(id===18)return ['Nous avons hissé les voiles avant même que le soleil se lève.','À suivre…']
 if(id===12)return ['Sur la soie de ma carte, un fil vient de changer de direction.','']
}
function grove(){
 const tree='<path d="M-39 1 Q-26 8 -4 5 L-1 -24 M3 5 L2 -33 M-3 -10 L-16 -23 M3 -17 L15 -26 M4 5 Q15 10 39 1 M-14 -14 Q-36 -16 -22 -30 Q-26 -45 -11 -42 Q2 -58 12 -42 Q24 -46 24 -34 Q40 -19 13 -15"/>'
 return [70,160,250].map((x,i)=>'<g transform="translate('+x+' '+(i===1?68:74)+') scale('+(i===1?1:.8)+')">'+tree+'</g>').join('')+
 '<path class="inkRoot" pathLength="1" d="M70 78 C83 123 113 69 160 110 C180 90 223 122 250 78 M158 71 Q155 84 160 110 L153 120 M162 90 L179 78 M116 94 Q104 101 89 117 M210 100 Q226 100 233 112"/>'
}
function convoy(){
 return [0,1,2].map(i=>'<g transform="translate('+(51+i*104)+' '+(i===1?92:71)+')"><g class="inkBoat"><path d="M-46 0 Q0 5 41 -3 L31 10 L-35 10 Z M1 -12V-55L-28 -18H-2 M6 -44Q22 -29 25 -17H7 M-29 -11H28M-34 -6H30 M-51 16Q-24 13 -6 16T44 16"/></g></g>').join('')
}
function thread(){
 return '<path d="M38 5H282V110H38Z M46 13H274V102H46Z M76 26L56 61L76 93L96 61Z M244 26L224 61L244 93L264 61Z M160 94V42 M144 94H176 M160 79L126 60L121 41 M160 69L195 51L197 35 M142 69L141 52 M160 49C110 13 145 8 160 31C174 2 207 22 160 49Z"/>'+
 '<path class="inkRoot" pathLength="1" d="M9 29Q39 0 56 41C87 87 108 6 160 41C214 78 219 8 267 37Q280 52 312 19"/>'
}
function seed(){
 return '<g opacity=".55"><path d="M13 86L59 69L85 74L157 28L205 63L229 46L308 82 M111 59L157 28L173 51L192 56 M60 91Q126 83 178 90T273 89M84 100H171M184 99H243M103 106H211"/></g>'+
 '<g class="inkSeed"><circle r="19" fill="#ffed99" opacity=".39" stroke="none"/><circle r="7" fill="#ffda62"/><path fill="#f3dc98" d="M1 -6Q-1 -26 23 -26Q20 -11 1 -6Z M0 -5Q-20 -9 -17 -20Q-2 -18 0 -5Z"/></g>'
}
export function vignette(id,last){
 const lines=afterword(id,last)
 if(!lines)return
 const note=document.createElement('div')
 note.className='mapStory'
 note.setAttribute('role','status')
 note.innerHTML='<svg viewBox="0 0 320 125" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+
  (id===3?grove():id===12?thread():lines[1]?seed():convoy())+'</svg><p></p><em></em>'
 note.querySelector('p').textContent=lines[0]
 note.querySelector('em').textContent=lines[1]
 return note
}
