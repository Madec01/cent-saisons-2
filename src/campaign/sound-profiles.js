export const sliders=['music','ambience','effectsVolume','thunderVolume']
export const presets={balanced:[37,23,27,35],immersive:[26,42,29,39],musical:[46,14,18,21]}
export function volumes(name,current,custom){
 if(name==='custom')return Array.isArray(custom)&&custom.length===4&&
  custom.every(n=>Number.isFinite(n)&&n>=0&&n<=100)?custom:current
 return current.map((v,i)=>v===0?0:presets[name][i])
}
export function identify(values,preferred){
 if(preferred==='custom')return 'custom'
 const match=(name,muted)=>presets[name]?.every((v,i)=>values[i]===v||(muted&&values[i]===0))
 return match(preferred,true)?preferred:Object.keys(presets).find(k=>match(k,false))||'custom'
}
