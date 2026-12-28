// La transmission se joue dans le plan de réveil existant. Son horloge est
// celle du survol, même en pause, à la reprise ou pendant un redimensionnement.
const gifts={
 13:['La maturation','Laisse un cèdre dans la cosse au printemps. Quand viendra l’été, tu y trouveras une forêt ancienne.','#efb15b'],
 16:['Graine des Gorges','Reviens sur une île restaurée. L’eau saura ouvrir un chemin entre les falaises.','#8ee9dc'],
 17:['Graine des Géants','Sur une île restaurée, confie cette graine à une forêt. Mille printemps passeront dans ses branches.','#b4df9a'],
 18:['Graine des Bâtisseurs','Reviens sur une île restaurée pour transformer ses villages et leurs alentours.','#fed288'],
 2:['La réserve','Garde une graine dans cette cosse. Tu sauras quand la planter.','#caf5a0'],
 4:['Éclosion','Au printemps, je ferai pousser une terre de plus à tes côtés.','#ebacbb'],
 8:['Marée basse','En été, j’écarterai les flots pour que tu puisses semer plus loin.','#86e6eb'],
 9:['Abondance','À l’automne, choisis celle de tes trois graines qui germera la première.','#ffb76d'],
 10:['Grand gel','En hiver, je soulèverai une terre. À toi de lui trouver une autre rive.','#bde3ff']
}
// Les souvenirs V4.44 à V4.49 ont reçu la cosse au troisième arbre et
// le pouvoir de printemps au septième. Ils gardent leur scène d’origine.
const donor=id=>id===3?2:id===7?4:id
export const bequest=c=>c.run.bequest?gifts[donor(c.id)]:null
const draw={
 13:'M0 22V-6M0 16Q-23 13-21-5Q-4-3 0 16M0 10Q19 11 22-10Q6-9 0 10M0-5Q-14-12 0-23Q13-13 0-5Z',
 16:'M-24 9L-21-10L-12-19L-5-7L-10 2L-15 16ZM23 10L18-15L8-21L3-6L12 7L10 17ZM0-11Q-8-4 0 1T-2 22',
 17:'M-5 5Q-26 9-22-5Q-20-12-13-11Q-14-23 0-23Q12-23 12-12Q21-14 23-5Q25 7 6 5M-13 22Q-3 17-3 9Q-3 0-12-4M13 22Q3 17 3 9Q3 0 12-4M0 5V-13M0 14V22',
 18:'M-20 15V-2H-24L-13-13L-2-2H-6V15ZM4 15V-8H0L12-22L24-8H20V15ZM9 15V4Q12-2 15 4V15M-16 0V6H-11V0Z',
 2:'M-24 13Q-18 17 -8 19Q17 22 22-16C8-1-18-8-24 13ZM-25 16Q13 1 22-16M-24 13Q-29 12-28 7',
 4:'M0 22C-1 6-7-2-16-4M-2 12Q-22 12-23-12Q0-10-2 12ZM-1 13Q6-5 15-12M3 4Q2-17 23-22Q21 1 3 4Z',
 8:'M-25 8C-5 7-11-17 10-17Q22-17 23-5Q15-12 11-2Q9 8 25 8M-23 16Q-15 12-8 16T7 16T22 16M-13 9Q-3 6 1-3',
 9:'M0 22Q5 12 0 1Q-9-9 0-23Q12-10 0 1M-3 13Q-19 9-21-9Q-3-7-3 13ZM4 10Q4-8 20-12Q20 4 4 10ZM-12 14L0 21L13 13',
 10:'M0-24V24M-21-12L21 12M-21 12L21-12M-7-17L0-10L7-17M-7 17L0 10L7 17M-18-2L-9-5L-11-15M18 2L9 5L11 15M-18 2L-9 5L-11 15M18-2L9-5L11-15'
}
const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
export function transmission(c,reduced){
 const gift=bequest(c)
 if(!gift)return
 const [title,line,tint]=gift,el=document.getElementById('bequest')
 const pod=donor(c.id)===2
 el.style.setProperty('--tint',tint)
 el.innerHTML='<svg viewBox="-58 -45 116 84" aria-hidden="true">'+
  '<g class="drift">'+Array.from({length:9},()=>'<circle r="1.2"/>').join('')+'</g>'+
  '<path class="ink" pathLength="1" d="'+draw[donor(c.id)]+'"/>'+
  (pod?'<g class="kernels"><ellipse cx="-11" cy="10" rx="3.6" ry="3"/><ellipse cx="-1" cy="7" rx="3.8" ry="3.5"/><ellipse cx="9" cy="2" rx="3.3" ry="3"/></g>':'')+
  '<path class="glint" d="M0-6Q.4 0 4 0Q0 .4 0 6Q-.4 0-4 0Q0-.4 0-6"/></svg>'+
  '<div><b>'+title+'</b><p>« '+line+' »</p></div>'
 const svg=el.querySelector('svg'),ink=svg.querySelector('.ink'),caption=el.querySelector('div')
 const motes=[...svg.querySelectorAll('circle')],beans=[...svg.querySelectorAll('ellipse')]
 const glint=svg.querySelector('.glint')
 el.hidden=false
 let finished=false
 return {
  move(t){
   if(finished)return
   if(t>=6.58){el.hidden=true;finished=true;return}
   const k=ease((t-1.6)/1.44),fade=ease((t-5.73)/.85)
   el.style.opacity=ease((t-1.56)/.64)*(1-fade)
   if(reduced)return
   const spread=ease((t-1.8)/1.55)
   svg.style.transform='translate('+(-Math.sin(k*Math.PI)*18)+'px,'+(-15*(1-k)-fade*7)+'dvh) rotate('+((1-k)*-31)+'deg) scale('+(.16+.84*k)+')'
   ink.style.strokeDashoffset=1-spread
   ink.style.fillOpacity=.54*spread
   caption.style.opacity=ease((t-1.83)/.58)
   glint.setAttribute('transform','translate('+(17*spread)+' '+(-17*spread)+') scale('+(1-.46*Math.sin(t*5))+')')
   beans.forEach((seed,i)=>{
    const g=ease((t-2.27-i*.22)/.86)
    seed.setAttribute('transform','translate(0 '+(-19*(1-g))+') scale('+g+')')
   })
   motes.forEach((p,i)=>{
    const a=2.4*i+.27*t,f=ease((t-1.85-.15*i)/2.7),d=f*(i%2?40:48)
    p.setAttribute('opacity',Math.sin(f*Math.PI))
    p.setAttribute('cx',Math.cos(a)*d)
    p.setAttribute('cy',Math.sin(a)*d*.62)
   })
  }
 }
}
