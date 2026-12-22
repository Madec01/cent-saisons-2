window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 const memory=[]
 paused=true;autoSun=false
 const gl=ren.getContext(),buffer=new Uint8Array(4)
 for(let j=0;j<5;j++){
  $('season').selectedIndex=1;$('preset').selectedIndex=24;start(true)
  let t=hands33[0].root.position;cx=t.x;cy=t.y;cz=t.z
  span=2.6;paint()
  check(world.children.some(m=>m.userData.view34?.visible),'aucun lot cadré')
  gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buffer)
  check(gl.getError()===gl.NO_ERROR,'rendu WebGL')
  memory.push([ren.info.memory.geometries,ren.info.memory.textures,ren.info.programs.length])
 }
 check(memory[4].every((v,i)=>v<=memory[1][i]+2),'ressources '+JSON.stringify(memory))
 let old=camera.right
 for(let i=0;i<4;i++)cv.onwheel({deltaY:-1,preventDefault(){}})
 check(camera.right===old&&cameraDirty34,'événements de zoom')
 window.frame(1050)
 check(camera.right<old&&!cameraDirty34,'rafraîchissement du zoom en pause')
 return memory
}
