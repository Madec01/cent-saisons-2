window.check=()=>{
 function check(cond,msg){if(!cond)throw Error(msg)}
 let count=0
 function verify(coords,expected){
  const b=new Board(mask),map=new Map()
  for(let [q,r,f] of coords){b.place(q,r,spec(f));map.set(key(q,r),cell(q,r,f))}
  waterMap=watershed(b)
  for(const t of map.values()){
   t.border={}
   DIRS.forEach(([u,v],d)=>{
    if(!map.has(key(t.q+u,t.r+v))){
     const a=cell(t.q+u,t.r+v,4)
     const p={x:(t.x+a.x)/2,z:(t.z+a.z)/2,dx:0,dz:0,cliff:0}
     t.border[(5-d+6)%6]={samples:Array(18).fill(p)}
    }
   })
  }
  estuaries35(map)
  const river=waterMap.bodies.find(b=>b.kind==='river')
  if(expected<0){
   check(!river&&waterMap.bodies[0].kind==='mountainLake','lac fermé attendu')
   count++
   return
  }
  check(river&&river.chain.length===expected+1,'tronc vers la mer')
  if(expected<2)check(waterMap.bodies.some(b=>b.kind==='lake'),'bras mort sans lac')
  check((river.exit35?.index??-1)===expected,'sortie attendue '+expected+' obtenue '+river.exit35?.index)
  if(river.exit35)check(!map.has(key(river.exit35.q,river.exit35.r)),'sortie sur terre')
  count++
 }
 function rotate(a){return a.map(([q,r,f])=>[-r,q+r,f])}
 const base=[[-2,0,0],[-1,0,4],[0,0,4],[1,0,4]]
 const tip=[[2,0,3],[2,-1,3],[1,-1,3],[0,1,1],[1,1,2]]
 const side=[[0,-1,1],[-1,1,3]]
 const blocked=[[-1,-1,1],[-2,1,3]]
 const hole=[[3,0,3],[3,-1,3],[2,1,3]]
 for(let [tiles,expect] of [[base,2],[[...base,...tip],1],[[...base,...tip,...side],0],[[...base,...tip,...side,...blocked],-1],[[...base,...tip.slice(1),...side,...blocked,...hole],-1]]){
  for(let i=0;i<6;i++){verify(tiles,expect);tiles=rotate(tiles)}
 }
 return {cas:count}
}
