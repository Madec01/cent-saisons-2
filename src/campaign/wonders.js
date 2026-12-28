// Les cachets sont une mémoire du voyage, indépendante du calcul des points.
// Une empreinte reste acquise si on revient sur sa dernière graine.
import {key,neighbors} from '../game/hex.js'
import {landscapes,geography} from './landscapes.js'
import {species} from './nature-data.js'
import {residents} from './residents.js'

const V='Voyage',P='Paysages',B='Bâtisseurs',N='Nature',C='Contes',G='Graines voyageuses',S='Secrets',M='Ciel et mer'
export const wonders=[
 [1,'L’écho de Portécume','À Portécume, relie une montagne et un hameau par une même terre d’eau.','Un enfant a crié depuis la jetée. Le village d’en face lui a rendu sa voix.',P,4],
 [2,'La vie reprend','Restaure ta première île.','La première racine a soulevé la terre. La seconde a retenu la mer.',V],
 [3,'Du sommet à l’océan','Fais descendre une rivière de la montagne à la mer. Relie au moins quatre terres d’eau, dont une à l’intérieur de l’île.','Une feuille de saule descendue des hauteurs s’est accrochée à notre gouvernail.',P],
 [4,'L’ami des oiseaux','Inscris trois espèces d’oiseaux au carnet du naturaliste.','Je savais déjà reconnaître leurs plumes. Ce matin, je les ai reconnus au chant.',N],
 [5,'La maison vagabonde','Accueille la maison de Brindelune.','La porte grinçait encore et les premières racines cherchaient déjà un autre toit d’étoiles.',S],
 [6,'Les secrets de la mer','En promenade, aperçois un baleineau de passage.','Deux souffles ont troué le silence. Le plus petit avait toujours une vague de retard.',M],
 [7,'Le rideau du Nord','En promenade, surprends une aurore au cœur de l’hiver.','Cette nuit, la mer avait les yeux verts.',S],
 [8,'Les quatre visages','Contemple la même île restaurée aux quatre saisons.','Les toits ont changé de couleur quatre fois. À la fenêtre, la même lampe.',M],
 [9,'La forêt des anciens','Relie cinq terres de forêt.','Dans la clairière, les arbres de la lisière parlaient encore du temps où ils étaient seuls.',B],
 [10,'Terres prospères','Réunis trois champs autour d’un même hameau.','Au premier jour des moissons, le four a gardé sa chaleur jusqu’au matin.',P],
 [11,'Au-delà de l’horizon','Accoste dans les Brumes d’Opale.','La veille, nous n’avions rien vu. Au réveil, le brouillard avait des fenêtres.',V,4],
 [12,'L’atlas du Nord','Restaure les trois îles du Nord.','Pour la première fois, le compas repose sur une page entière.',V,3],
 [13,'Le temps des marées','Restaure les quatre îles des Brumes d’Opale.','Les horloges du port se sont arrêtées. Ici, chacun sait lire l’heure sur les pierres.',V,7],
 [14,'Au-dessus des nuages','Restaure les cinq îles des Hautes-Voiles.','Le soleil s’était couché au port. Là-haut il éclairait encore les tuiles.',V,12],
 [15,'Les arches rouges','Restaure les six îles des Terres des Gorges.','Sur chaque arche, un guetteur a levé sa lanterne. Nous avons compté six feux.',V,18],
 [16,'De port en port','Restaure cinq îles différentes.','À chaque escale, une voile de plus à notre sillage.',V,5],
 [17,'Trois lumières','Obtiens trois étoiles sur trois îles différentes.','Il restait du jour et pourtant trois constellations luisaient déjà sur la carte.',B],
 [18,'Le chemin des voisins','Garde deux sentiers entre les hameaux au passage d’une même saison.','À force de porter du pain à sa sœur, la boulangère avait tracé la route.',B],
 [19,'Escale maritime','Au bord de la mer, place un hameau près d’une plage et d’eau douce.','Entre le puits et la grève, les marins ont posé leurs sacs.',P],
 [20,'Vallée sauvage','Fais longer deux terres de forêt par une rivière qui descend de la montagne à la mer.','La rivière a disparu sous les branches. Son chant nous a guidés jusqu’au large.',P],
 [21,'Terre des abeilles','Rapproche une prairie fleurie et une forêt d’un même hameau.','Le miel de la lisière avait un goût de trèfle et de résine.',P],
 [22,'Le verger en fleurs','Relie trois vergers.','Un coup de vent a couvert de pétales les cheveux des cueilleurs.',B],
 [23,'Sanctuaire naturel','Entoure une montagne de trois forêts côte à côte.','Sous la roche, des feuilles sèches et la chaleur d’un nid tout juste quitté.',P],
 [24,'Sel de rose','À Selbrune, réunis une plage et de l’eau contre un même marais.','Il avait fallu tout un été pour remplir de rose la petite salière.',P,5],
 [25,'Le dos au vent','À Hautvent, réunis une montagne et une prairie contre une même forêt.','À l’abri du premier rang de pins, les herbes se tenaient droites.',P,6],
 [26,'Le miroir des cimes','Forme un lac au pied d’un relief, à l’écart de la mer.','Un sommet sous nos pieds, son jumeau dans les nuages.',B],
 [27,'Le dernier sous-bois','Referme une forêt d’au moins trois terres.','Au dernier détour, le chemin rejoignait enfin nos propres traces.',B],
 [28,'Le tour du bourg','Referme un bourg d’au moins trois hameaux.','Les enfants ont fait le tour du village sans quitter les jardins.',B],
 [29,'D’un seul geste','Referme deux régions avec une seule graine.','La même poignée de terre a joint les deux bouts du monde.',S],
 [30,'L’île mosaïque','Réunis huit familles de terrain avec au moins deux terres de chacune.','Sur la carte, il a fallu ouvrir le dernier godet de couleur.',B],
 [31,'Sous le manteau blanc','En promenade, regarde tomber la neige sur un hameau en hiver.','Sous la neige, il ne restait des maisons que le trait des cheminées.',M],
 [32,'Le vœu muet','En promenade, aperçois une étoile filante.','Je n’ai rien demandé. La nuit m’avait déjà tout donné.',S],
 [33,'Entre deux éclairs','En promenade, assiste à un éclair au-dessus d’une île.','Une seconde, on a vu chaque branche de chaque arbre.',M],
 [34,'L’heure dorée','Explore une île restaurée au lever du jour, entre 6 h et 8 h.','Le soleil a trouvé la pointe du mât avant de toucher la côte.',M],
 [35,'La grande traversée','En promenade, vois passer une migration.','Sans carte ni boussole, elles ont repris la même route que l’an dernier.',N],
 [36,'Naturaliste accompli','Sur une même île, observe toutes les espèces du carnet, hors habitats des graines voyageuses.','Une dernière plume glissée entre les pages. Le carnet ferme à peine.',N],
 [37,'Un trait de bleu','Observe un martin-pêcheur.','L’eau s’est refermée sur une flèche bleue. Elle est ressortie avec une écaille d’argent.',S],
 [38,'Portrait sur le vif','Garde dans ton carnet le portrait d’un animal observé.','Il a regardé l’objectif. J’aurais juré qu’il savait.',N],
 [39,'Le refuge sauvage','Observe quatre espèces différentes sur une même île.','Quatre traces sur la même rive. Ce matin, j’ai rangé mes bottes pour ne rien effacer.',N],
 [40,'La première clé','Trouve la clé de Brindelune.','Le métal sentait la terre et le bois d’une porte longtemps fermée.',C],
 [41,'Trois voix','Exauce tous les vœux sur trois îles différentes. Sur chacune, réunis les trois vœux en une partie.','Ils avaient préparé trois discours de remerciement et les ont prononcés ensemble.',C],
 [42,'Les autres fins','Découvre les trois dénouements d’un même conte.','Au coin du feu, trois conteurs se sont disputé la dernière phrase.',S],
 [43,'Le chant des serrures','Résous les trois coffrets d’une île d’Opale.','La dernière serrure s’est ouverte sur la première note du carillon.',C,4],
 [44,'Le fil des nuées','Achève un tissage dans les Hautes-Voiles.','Le dernier fil était si fin qu’il a fallu attendre le soleil pour le nouer.',C,8],
 [45,'Les pierres qui répondent','Accorde les trois échos d’une île des Gorges.','Trois pierres ont répondu. Une quatrième voix, très loin, a répété nos noms.',C,13],
 [46,'Le jardinier du temps','Transforme un souvenir avec une graine voyageuse.','J’ai rouvert la carte. Là où l’encre avait séché, un bourgeon poussait.',G,16],
 [47,'Le lit du géant','Sculpte les rives d’une ancienne île avec la graine des Gorges.','L’eau n’avait pas changé de voix. Les falaises lui donnaient une seconde mesure.',G,16],
 [48,'Une seconde vie','Transforme un bourg avec la graine des Bâtisseurs.','Tout avait grandi, sauf le banc où nous nous étions assis le premier soir.',G,18],
 [49,'L’observatoire','Découvre trois formes différentes avec les graines voyageuses.','De la tour, on pouvait suivre les métamorphoses des côtes sur trois cartes superposées.',G,16],
 [50,'Le Grand Arbre','Rends leurs racines aux dix-huit premières îles.','Dix-huit îles respiraient à l’unisson. Sous la mer, un arbre se souvenait de nous.',V,18],
 [51,'Trois chemins','Avec le Souffle de vie, crée au moins trois bons liens en une seule pose.','Trois sentiers partaient du même arbre. À chaque embranchement, une hirondelle attendait.',P,4],
 [52,'Au cœur du paysage','Avec le Souffle de vie, fais grandir une terre jusqu’au sixième rang, même peu à peu.','La plus vieille terre de l’île a fleuri la dernière. Elle attendait le retour des hirondelles.',P,4],
 [53,'Le fruit du Souvenir','Restaure une île avec au moins 90 % d’harmonie finale.','Nous avons attendu la nuit pour le cueillir. Dans le creux de nos mains, il faisait encore jour.',N,4]
].map(([id,title,rule,story,group,first=1])=>({id,title,rule,story,group,first}))

const edition=4
const byId=new Map(wonders.map(w=>[w.id,w]))
const noDate=0
export const catalogue=limit=>wonders.filter(w=>w.first<=limit)
export const needsHistory=value=>value.wonders?.edition!==edition
const cache=new WeakMap()
// Indexer les habitats une fois au lieu de reparcourir le carnet à chaque
// sauvegarde de l'heure, d'un choix ou d'une page lue.
const locals=new Map(),birds=[]
for(const s of species){
 if(s.trace==='plume'||s.trace==='nid')birds.push(s.id)
 if(s.group==='merveilleuse')continue
 for(const i of s.islands){
  if(!locals.has(i))locals.set(i,[])
  locals.get(i).push(s.id)
 }
}
const scenes={'local-4':1,'local-5':24,'local-6':25,port:19,honey:21,sanctuary:23}
// Une association peut décorer la scène dès les premières poses. Son
// cachet récompense une composition plus aboutie, sans toucher au score.
function landscapeAwards(game,found){
 const b=game.board,water=geography(b)
 for(const site of landscapes(game,water)){
  if(scenes[site.id])found.add(scenes[site.id])
  if(site.id==='harvest'&&neighbors(site.q,site.r).filter(p=>b.get(...p)?.family==='field').length>=3)found.add(10)
  if(site.id==='ocean'&&water.get(key(site.q,site.r)).size>=4)found.add(3)
  if(site.id==='valley'){
   const trees=new Set()
   for(const t of water.get(key(site.q,site.r)).cells){
    for(const p of neighbors(t.q,t.r))if(b.get(...p)?.family==='forest')trees.add(key(...p))
   }
   if(trees.size>=2)found.add(20)
  }
 }
 if(water.bodies.some(b=>b.kind==='mountainLake'&&!b.mouth))found.add(26)
 const counts=new Map()
 for(const {family} of b.tiles.values())counts.set(family,(counts.get(family)||0)+1)
 if([...counts.values()].filter(n=>n>=2).length>=8)found.add(30)
}
function boardAwards(game,turns){
 const {board,def}=game,id=def.id,found=new Set()
 // Les reprises antérieures au don sont aussi rejouées par le moteur.
 // Leurs liens existent pour le rendu, pas pour les découvertes.
 for(const [index,t] of turns.entries()){
  const life=game.breathAt!=null&&index>=game.breathAt?t.result.vitality:null
  if(life?.after.cells.get(key(t.q,t.r))?.good>=3)found.add(51)
  if(life?.changes.some(c=>c.to===6))found.add(52)
  for(const b of t.result.base){
   if(b.pts<=0)continue
   if(id===4&&b.label==='écho')found.add(1)
   if(id===5&&b.label==='saline')found.add(24)
   if(id===6&&b.label==='brise-vent')found.add(25)
  }
  if(t.seasonEvents.filter(e=>e.type==='path').length>=2)found.add(18)
  if(t.result.closes.some(r=>r.family==='forest'&&r.cells.length>=3))found.add(27)
  if(t.result.closes.some(r=>r.family==='hamlet'&&r.cells.length>=3))found.add(28)
  if(t.result.closes.length>=2)found.add(29)
 }
 landscapeAwards(game,found)
 if(board.regions('forest').some(r=>r.cells.length>=5))found.add(9)
 if(board.regions('orchard').some(r=>r.cells.length>=3))found.add(22)
 return found
}
export function recordBoard(game,turns,offer){
 const b=game.board
 let saved=cache.get(b)
 if(!saved||saved.version!==b.version||saved.garden!==b.garden||saved.breathAt!==game.breathAt||saved.n!==turns.length){
  saved={version:b.version,garden:b.garden,breathAt:game.breathAt,n:turns.length,ids:boardAwards(game,turns)}
  cache.set(b,saved)
 }
 for(const n of saved.ids)offer(n,game.def.id)
}
function account(data,offer,limit,current){
 const seen=data.nature?.seen||{},restored=[]
 const known=birds.filter(id=>seen[id]?.length)
 if(known.length>=3)offer(4,known.some(id=>seen[id].includes(current))?current:seen[known[2]][0])
 if(seen.kingfisher)offer(37,seen.kingfisher[0])
 if(data.book.items.includes('key'))offer(40,1)
 for(let i=1;i<=limit;i++){
  const memory=data.memories[i],run=data.runs[i]
  if(!memory&&!run)continue
  if(i===4)offer(11,4)
  if(memory){
   if(memory.breathAt===0&&memory.harmony?.perfect)offer(52,i)
   if(memory.breathAt!=null&&memory.breathAt<memory.moves.length&&memory.harmony?.percent>=90)offer(53,i)
   restored.push(i)
   offer(2,i)
  }
  if(i===1&&(memory?.house||run?.house))offer(5,1)
  const book=i===1?data.book:data.books[i]
  if(book.ends.length===3)offer(42,i)
  if(book.lock?.open)offer(i<=7?43:i<=12?44:45,i)
  const local=locals.get(i)||[]
  let n=0
  for(const id of local)if(seen[id]?.includes(i))n++
  if(n>=4)offer(39,i)
  if(n&&n===local.length)offer(36,i)
 }
 for(const [a,b,id] of [[1,3,12],[4,7,13],[8,12,14],[13,18,15],[1,18,50]]){
  if(restored.filter(i=>i>=a&&i<=b).length===b-a+1)offer(id,current>=a&&current<=b?current:b)
 }
 const bright=restored.filter(i=>data.stars[i]>=3)
 if(bright.length>=3)offer(17,bright.includes(current)?current:bright[2])
 if(restored.length>=5)offer(16,restored.includes(current)?current:restored[4])
 const forms=data.travellers?.found
 if(forms?.length){
  const island=current||Number(Object.keys(data.travellers.sites)[0])||restored[0]
  offer(46,island)
  if(forms.some(s=>s.startsWith('gorges:')))offer(47,island)
  if(forms.some(s=>s.startsWith('builders:')))offer(48,island)
  if(forms.length>=3)offer(49,island)
 }
}

const encounters={calf:6,aurora:7,meteor:32,migration:35}
export function observeSky(c,season,hour,passing,w,bolt,exploring=false){
 if(!c?.discoverWonders||!c.game||c.failed||c.blocked||c.developer)return
 const old=c.data.wonders
 const sky=passing?.opacity>.4&&encounters[passing.name]
 const restored=c.memory&&c.data.memories[c.id]
 const missing=id=>id&&!old?.stamps[id]
 let weather=exploring&&missing(sky)?sky:null
 if(exploring&&!weather&&bolt&&missing(33))weather=33
 if(exploring&&!weather&&restored&&hour>=6&&hour<8&&missing(34))weather=34
 if(exploring&&!weather&&season===3&&w.snow>.4&&missing(31)){
  for(const t of c.game.board.tiles.values())if(t.family==='hamlet'){weather=31;break}
 }
 const face=restored&&missing(8)&&!(old?.seasons?.[c.id]&(1<<season))
 if(weather||face)c.save({weather,face:face?1<<season:0})
}

function register(limit,stamps,when,fresh){
 return (id,island)=>{
  const w=byId.get(id)
  if(!Number.isInteger(island)||!w||stamps[id]||w.first>limit||island<1||island>limit)return
  stamps[id]={island,when}
  fresh.push(id)
 }
}

// Une ancienne partie donne uniquement les preuves conservées dans le
// souvenir ou le journal. Ne pas inventer une date pour ces retrouvailles.
export function readWonders(value,out,limit,history){
 const stamps={},fresh=[]
 const source=value.wonders?.stamps
 for(const {id} of catalogue(limit)){
  const mark=source?.[id],island=mark?.island
  if(!Number.isInteger(island)||island<1||island>limit||!(out.runs[island]||out.memories[island]))continue
  const when=Number.isSafeInteger(mark.when)&&mark.when>0&&mark.when<=Date.now()+86400000?mark.when:noDate
  stamps[id]={island,when}
 }
 const offer=register(limit,stamps,noDate,fresh)
 for(const [id,island] of history||[])offer(id,island)
 if(history)account(out,offer,limit)
 const wishes=[]
 const recorded=value.wonders?.wishes
 if(Array.isArray(recorded)&&recorded.length<=limit){
  for(let i=1;i<=limit;i++)if(out.memories[i]&&recorded.includes(i))wishes.push(i)
 }
 const seasons={}
 for(let i=1;i<=limit;i++){
  const bits=value.wonders?.seasons?.[i]
  if(out.memories[i]&&Number.isInteger(bits)&&bits>0&&bits<=15)seasons[i]=bits
 }
 if(value.wonders||history)out.wonders={edition:history?edition:value.wonders.edition,stamps,seasons,wishes}
 return fresh
}

// Préparer les cachets avant l’écriture et les annoncer seulement si celle-ci
// réussit. Les créations de dioramas et les simulations n’installent pas ce suivi.
export function prepareWonders(c,limit,event){
 const data=c.data,old=data.wonders
 const stamps={...old?.stamps},fresh=[]
 const offer=register(limit,stamps,Date.now(),fresh)
 if(c.game&&c.run&&(c.run===data.runs[c.id]||c.run===data.memories[c.id]||c.run===data.alternates?.[c.id]))
  recordBoard(c.game,c.turns,offer)
 account(data,offer,limit,c.id)
 const wishes=[...(old?.wishes||[])]
 const complete=event?.restored&&!stamps[41]&&c.game?.ended&&c.memory&&!c.archive&&!wishes.includes(c.id)&&
  (data.memories[c.id]===c.run||data.alternates?.[c.id]===c.run)&&residents(c).every(w=>w.done)
 if(complete){
  wishes.push(c.id);wishes.sort((a,b)=>a-b)
  if(wishes.length>=3)offer(41,c.id)
 }
 const seasons={...old?.seasons}
 if(event?.weather)offer(event.weather,c.id)
 if(event?.photo)offer(38,event.photo)
 if(event?.face){
  seasons[c.id]=(seasons[c.id]||0)|event.face
  if(seasons[c.id]===15)offer(8,c.id)
 }
 if(!fresh.length&&!event?.face&&!complete)return
 data.wonders={edition,stamps,seasons,wishes}
 return success=>{
  if(!success){
   if(old)data.wonders=old
   else delete data.wonders
  }else c.onWonders?.(fresh,false)
 }
}
