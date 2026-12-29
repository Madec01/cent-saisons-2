// Garder la respiration du lieu quand le terrain change de région.
// L'équilibre des enregistrements dépend du paysage réellement construit.
const colours={
 north:{birds:1.09,wind:1.04,herd:1.1,winter_air:1.1},
 opal:{harbour:1.13,sea:1.16,birds:.83,wind:1.11},
 wind:{wind:.87,lake:1.13,crickets:1.15,stream:1.08},
 gorges:{wind:1.19,stream:1.16,sea:.75,birds:.8}
}

export function regionalEar(levels,tiles,view){
 const {cx,cz,width,night,rain,season,time,breeze,centre,volume,ringing}=view
 if(!tiles.length||!volume)return
 const area=tiles[0].wind?'wind':tiles[0].gorge?'gorges':tiles[0].opal?'opal':'north'
 for(const [id,gain] of Object.entries(colours[area]))if(levels[id])levels[id]*=gain

 // Les accents restent dans leur habitat. Le cri du port n'entre pas
 // dans le lac, le carillon ne se déclenche que dans une brise de jour.
 if(season===3||night>.55||rain>.48||ringing)return
 const wide=width>=8.5
 const reaches=wide?tiles:tiles.filter(t=>(t.x-cx)**2+(t.z-cz)**2<4.2)
 const fair=volume*(1-night)*(1-rain)*(wide?.58:1)
 let id,period,level
 if(area==='wind'&&centre?.f===1&&breeze>.18&&!wide){
  id='carillon';period=53;level=.106
 }else if(area==='opal'&&(!centre||centre.inlet||centre.port||wide)&&reaches.some(t=>t.port||t.inlet)){
  id='harbour';period=38;level=.238
 }else if(area==='north'&&reaches.some(t=>t.f===1||t.f===10)){
  id='birds';period=33;level=.175
 }else if(area==='gorges'&&reaches.some(t=>t.f===0||t.f===6)){
  id='wind';period=31;level=.235*breeze
 }else return
 // Fenêtre avec attaque et décroissance, décalée de quelques secondes
 // à chaque retour du même paysage. Aucun troisième fond sonore.
 const cycle=Math.floor(time/period)
 const phase=time%period-1.6*Math.sin(cycle*1.72)
 if(phase<=.7||phase>=10.7)return
 const accent=level*fair*Math.sin(Math.PI*(phase-.7)/10)**2
 if(levels[id]>0||Object.values(levels).filter(v=>v>=.006).length<2){
  levels[id]=Math.max(levels[id]||0,accent)
 }
 return area==='wind'&&accent>.005?'bamboo':undefined
}
