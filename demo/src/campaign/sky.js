const $=id=>document.getElementById(id)
const cloud='M6 17a4 4 0 0 1-.7-8A6 6 0 0 1 17 8a4.5 4.5 0 1 1 1 9H6Z'
const icons={
 clear:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 clouds:cloud, rain:cloud+' M8 19l-1 2m6-2-1 2m6-2-1 2',
 storm:'M7 17a4 4 0 0 1-1.7-8A6 6 0 0 1 17 8a4.5 4.5 0 1 1 1 9H16 M13 10l-4 6h5l-4 6',
 snow:'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M5 10l3-1-1-3M17 18l-1-3 3-1M19 10l-3-1 1-3M7 18l1-3-3-1',
 fog:'M6 6h11M3 10h14m3 0h1M5 14h16M3 18h10m3 0h2',
 auto:'M21 10A9 9 0 0 0 5 6L3 9m0-5v5h5m-5 5a9 9 0 0 0 16 4l2-3m0 5v-5h-5'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+icons[k]+'"/></svg>'

export function skyControls(){
 const weather=$('weather'),menu=$('skyMenu')
 const buttons=[$('playSky'),$('reviewSky')]
 const choices=[]
 for(const opt of weather.options){
  const b=document.createElement('button')
  b.value=opt.value
  b.innerHTML=icon(b.value)
  b.append(opt.text)
  b.onclick=()=>{
   weather.value=b.value
   weather.dispatchEvent(new Event('change'))
   menu.close()
  }
  $('skies').append(b)
  choices.push(b)
 }
 function update(){
  const name=weather.selectedOptions[0].text
  for(const b of buttons){
   b.innerHTML=icon(weather.value)
   b.title='Météo · '+name
   b.setAttribute('aria-label',b.title)
  }
  for(const b of choices)b.setAttribute('aria-pressed',String(b.value===weather.value))
 }
 for(const b of buttons)b.onclick=()=>{update();menu.showModal()}
 weather.addEventListener('change',update)
 $('natural').addEventListener('click',update)
 update()
 return update
}
