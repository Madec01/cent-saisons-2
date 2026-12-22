window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 let results=[]
 function preset(i,s){
  $('season').selectedIndex=s
  $('preset').selectedIndex=i
  start(true);paused=false;pause()
 }
 for(let [i,s] of [[15,1],[17,0],[18,1],[19,1],[20,2]]){
  preset(i,s)
  let count=world.children.length
  $('place').onclick()
  let a=drop
  let crops=a.growing.filter(x=>x.crop),trees=a.growing.filter(x=>x.tree)
  if(i===15)check(a.ground.filter(g=>g.color).length>20,'lit de rivière')
  if(i===17)check(petals31.length>0&&a.growing.some(o=>o.flower),'fleurs')
  if(i===18)check(a.ground.length>24,'routes')
  if(i===19)check(crops.length>0,'semis')
  if(i===20)check(a.items.some(it=>it.kind==='banner'),'grande région')
  clock+=i===18?1.42:.89;tickPose()
  if(i===15||i===18)check(a.ground.some(o=>o.done)&&a.ground.some(o=>!o.done),'onde')
  if(i===19){
   let varying=crops[0].delays
   check(Math.max(...varying)-Math.min(...varying)>.54,'levée décalée')
  }
  finishPose()
  for(let o of a.ground)check(abs(o.attr.position.array[o.i+1]-o.y)<1e-5,'altitude finale')
  for(let {m,original} of a.growing)check(m.instanceMatrix.array.every((v,n)=>v===original[n]),'matrices restaurées')
  results.push([i,a.ground.length,crops.length,trees.length])
 }
 preset(17,3)
 let children=scene.children.length
 for(let s of [0,1,2,3,0]){
  $('season').selectedIndex=s;$('season').onchange()
  check(seasonFade&&seasonFade.ground.length>0,'transition')
  const fade=seasonFade
  clock+=1.3;moveSeason()
  check(fade.ground.some(b=>b.target.some((v,i)=>abs(v-b.attr.array[b.start+i])>.02&&abs(b.attr.array[b.start+i]-b.prior[i])>.02)),'interpolation')
  clock+=2.6;moveSeason()
  check(!seasonFade&&scene.children.length===children,'nettoyage')
 }
 const lv=mixLevels(2)
 check(lv.spring>0&&lv.birds>0,'ambiance')
 paused=true;pause()
 $('season').selectedIndex=2;$('season').onchange()
 check(!seasonFade,'pause')
 return results
}
