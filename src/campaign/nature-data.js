import {neighbors,key,parse} from '../game/hex.js'
import {regions} from './regions.js'

// Le calendrier reste indépendant de la météo et du temps réel. On peut
// refaire chaque observation en visitant l’île et en changeant de saison.
const all=regions.flatMap(r=>r.islands)
const windows={
 dawn:['À l’aube',5,9],am:['Le matin',6,12],day:['En journée',7,19],
 sun:['Au soleil de midi',10,16],pm:['L’après-midi',12,18],
 dusk:['Au crépuscule',17,21],night:['La nuit',21,5]
}
const seasons=['printemps','été','automne','hiver']
const seasonText=list=>list.length===4?'Toute l’année':list.join('')==='012'?'Du printemps à l’automne':
 list.map(i=>seasons[i]).join(' ou ').replace(/^./,s=>s.toUpperCase())
export const species=[]
function entry(islands,group){
 return (id,name,type,color,trace,shape,habitat,months,when,hints,behavior,witness,rule={})=>{
  const pattern=shape?shape.split(' '):[]
  const times=Array.from(months,Number)
  const [moment,start,end]=windows[when]
  const hours=moment+' · '+start+' h – '+end+' h'
  const range=seasonText(times)
  species.push({id,name,type,color,trace,group,islands:islands.filter(n=>!rule.except?.includes(n)),
   pattern,habitat,times,start,end,when,range,hours,period:range+' · '+hours,behavior,hints,witness,...rule})
 }
}
const common=entry(all,'commune')
const regional=i=>entry(regions[i].islands,'régionale')
const emblem=id=>entry([id],'emblématique')
const magic=entry(all,'merveilleuse')

// Un croquis à trois terrains se lit en chaîne. Les deux extrémités
// touchent celle du milieu, sans exiger d’alignement ni de rotation.
function locate(sp,board,sites,ended){
 if(!board?.tiles?.size)return {}
 const cells=board.tiles
 const at=(q,r)=>cells.get(key(q,r))
 const near=t=>neighbors(t.q,t.r)
 const shore=t=>near(t).some(([q,r])=>board.isSea?board.isSea(q,r):!at(q,r)&&board.garden!==key(q,r))
 if(sp.landmark==='garden'){
  if(board.garden){
   const [q,r]=parse(board.garden)
   return {tile:{q,r},ok:true}
  }
  return {}
 }
 if(sp.landmark==='tree')return {tile:at(0,0),ok:!!ended&&!!at(0,0)}
 if(sp.seed){
  const site=sites?.find(s=>s.seed===sp.seed)
  if(site&&at(site.q,site.r))return {tile:at(site.q,site.r),ok:true}
  return {}
 }
 const [a,b,c]=sp.pattern
 let partial
 if(sp.cluster){
  // Les grands massifs peuvent serpenter. Une forêt contiguë compte une
  // seule fois et un même bord de montagne n’a pas à toucher chaque arbre.
  const seen=new Set()
  for(const t of cells.values())if(t.family===a&&!seen.has(t)){
   const group=[t]
   seen.add(t)
   for(const u of group)for(const p of near(u)){
    const v=at(...p)
    if(v?.family===a&&!seen.has(v)){seen.add(v);group.push(v)}
   }
   partial??=t
   if(sp.inland&&group.some(shore))continue
   if((sp.fresh?group.filter(u=>!u.dry):group).length<sp.cluster)continue
   const tile=sp.edge?group.find(u=>near(u).some(p=>at(...p)?.family===sp.edge)):group[Math.floor(group.length/2)]
   if(tile)return {tile,ok:true}
  }
  return {tile:partial}
 }
 for(const t of cells.values()){
  if(a&&t.family!==(c?b:a)){
   if(c&&(t.family===a||t.family===c)||!c&&t.family===b)partial??=t
   continue
  }
  partial??=t
  if(sp.coast&&!shore(t))continue
  if(!b)return {tile:t,ok:true}
  const adj=near(t).map(p=>at(...p)).filter(Boolean)
  const left=adj.find(u=>u.family===(c?a:b))
  if(!left){
   if(sp.mouth&&shore(t))return {tile:t,ok:true}
   continue
  }
  if(c&&!adj.some(u=>u!==left&&u.family===c))continue
  return {tile:t,ok:true}
 }
 return {tile:partial}
}

// Même minute que l’horloge du plateau. Début inclus, fin exclue.
export const dialMinute=hour=>Math.floor(hour*60+1e-7)%1440
function inWindow(sp,hour){
 const m=dialMinute(hour),from=sp.start*60,to=sp.end*60
 return sp.start<sp.end?m>=from&&m<to:m>=from||m<to
}
export function inSeasonAndTime(sp,season,hour){
 return sp.times.includes(season)&&inWindow(sp,hour)
}

export function assess(sp,{id,board,sites,ended,season,hour}){
 const local=sp.islands.includes(id)
 const {tile,ok}=local?locate(sp,board,sites,ended):{}
 const checks=[{text:sp.habitat,ok:!!ok}]
 if(sp.times.length<4)checks.push({text:sp.range,ok:sp.times.includes(season)})
 checks.push({text:sp.hours,ok:inWindow(sp,hour)})
 return {stage:ok?2:tile?1:0,ready:checks.every(c=>c.ok),checks,tile:tile?{q:tile.q,r:tile.r}:null}
}

common('rabbit','Lapin de garenne','rabbit','#d7ad77','patte','meadow meadow meadow','Trois prairies reliées encore vertes','0123','am',
 ['Les trèfles ont perdu leur cœur pendant la nuit.','Il lui faut assez d’herbe pour trois bonds sans quitter le pré.','À la fraîche, regarde dépasser deux longues oreilles.'],
 'Il broute le nez au ras du sol. Un seul coup de patte suffit à vider la prairie de toute sa famille.',
 '« J’ai gardé le plus beau chou pour la soupe. Il en a gardé le trognon pour moi. » — Lison',
 {cluster:3,fresh:true,except:[3,4,13,15]})
emblem(1)('silverfox','Renard argenté','fox','#b8c5d3','patte','forest forest rock','Deux forêts voisines, dont une au pied d’une montagne','23','dusk',
 ['Un poil d’argent frissonne sur une épine de Brindelune.','Deux bois se rejoignent sous la roche. Cherche le passage entre les troncs.','Au crépuscule des feuilles rousses ou des neiges, observe la lisière.'],
 'Il écoute la terre en penchant la tête. Sa queue pâle reste un instant dans la lumière après que son museau a disparu.',
 '« J’ai pris le bout de sa queue pour une manche de ma sœur. Il s’est retourné quand j’ai dit son nom. » — Nila')
common('moose','Élan','moose','#965631','sabot','forest forest forest','Cinq forêts reliées','0123','dawn',
 ['Quelqu’un a brouté bien au-dessus de ta tête.','Un grand bois le met à couvert. Compte cinq terres sous les branches.','À l’aube, guette les bois qui se déplacent à contre-vent.'],
 'Il avance d’un pas égal, même dans les broussailles. Ses larges sabots laissent deux virgules profondes.',
 '« J’ai accroché mon linge à une branche basse. Mon tablier a traversé tout le bois. » — Basile',
 {cluster:5,except:[1,5,15]})
common('frog','Grenouille verte','frog','#8bab44','vague','marsh water','Un marais au bord de l’eau ou de la mer','012','dusk',
 ['Une voix minuscule arrive à couvrir celle du vent.','Les herbes du marais doivent prendre un bain de pied.','Du printemps à l’automne, les premiers chants saluent le soir.'],
 'Elle se tapit dans les herbes humides. Un rond sur l’eau trahit sa plongée avant le moindre bruit.',
 '« À la veillée, je donne la première note. Elle décide de toutes les autres. » — Alba',
 {mouth:true,except:[6]})
common('duck','Canard colvert','duck','#267964','plume','water water water','Trois tuiles d’eau reliées','012','day',
 ['Une plume verte dérive ventre en l’air.','Trois eaux d’un seul tenant lui donnent assez de piste pour amerrir.','Cherche son sillage de jour avant les gelées.'],
 'Il bascule en avant pour fouiller la vase. Seul un petit triangle de plumes reste alors à la surface.',
 '« La première fois, j’ai cru qu’il fallait le remettre à l’endroit. » — Toma',
 {cluster:3,except:[15]})
common('bear','Ours brun','bear','#7e4c30','patte','forest forest rock','Trois forêts reliées au pied d’une montagne','012','am',
 ['Les souches ont été retournées comme des bols.','Trois bois réunis et de la roche pour y adosser un gîte.','Avant l’hiver, il fouille la lisière tout le matin.'],
 'Ses griffes ouvrent le bois mort à la recherche de larves. Il se dresse pour humer le vent avant de changer de chemin.',
 '« J’ai suivi ses traces à la recherche du miel. Il avait fini le pot. » — Leï',
 {cluster:3,edge:'rock'})
common('owl','Hibou','owl','#ad7644','plume','forest hamlet','Une forêt voisine des maisons','0123','night',
 ['On a retrouvé une plume toute douce sur le seuil.','Il aime compter les fenêtres depuis le bois voisin.','Les volets se ferment. Deux yeux s’ouvrent au-dessus des toits.'],
 'Il tourne la tête vers chaque froissement. Le velours de ses plumes étouffe le bruit de ses ailes.',
 '« Quand les enfants demandent encore une histoire, il répond toujours oui. » — Su')
common('goat','Chèvre des rochers','goat','#c6ab86','sabot','rock meadow','Une montagne au bord d’une prairie','0123','day',
 ['Des marques fendues montent à pic.','Elle passe de l’herbe tendre au rocher sans faire un détour.','En pleine journée, suis le tintement de sa clochette.'],
 'Elle choisit les replats les plus étroits pour s’arrêter. Les tiges qui poussent dans les fissures ont sa préférence.',
 '« Nous avons posé une barrière pour lui montrer le chemin. Elle marche dessus. » — Joël')
common('chicken','Poule rousse','chicken','#bd6337','nid','field hamlet field','Des maisons entre deux champs','0123','am',
 ['Trois griffes ont ratissé la poussière de la cour.','Deux champs à portée du même perron suffisent à la nourrir.','Avant midi, cherche qui a mis la paille sens dessus dessous.'],
 'Elle gratte le sol à reculons puis bondit sur la graine découverte. À la première averse, elle file sous un auvent.',
 '« On lui a fait un nid neuf. Elle pond toujours dans mon chapeau. » — Mina',
 {except:[3,8]})
common('horse','Cheval des prés','horse','#a45a39','sabot','meadow meadow','Deux prairies voisines','0123','pm',
 ['Le chemin porte de petites lunes en creux.','Ouvre deux prés l’un sur l’autre pour qu’il prenne son élan.','L’après-midi, sa crinière suit les vagues de l’herbe.'],
 'Il arrache les herbes courtes du bout des lèvres. Au petit trot, ses oreilles se tournent chacune vers un bruit différent.',
 '« Il connaît la route du moulin. Il connaît encore mieux celle des pommes. » — Lison',
 {except:[3,15]})
common('cow','Vache pie','cow','#e4c799','sabot','meadow field','Une prairie contre un champ','0123','day',
 ['Une touffe d’herbe a disparu sous une large langue.','Fais se toucher le pré et les cultures.','De jour, repère la grande tache claire au ras des épis.'],
 'Elle choisit un coin de prairie et mâche longuement. Sa queue chasse les mouches à intervalles réguliers.',
 '« Les jours de lessive, elle se range entre les draps blancs. » — Ysée')
common('whale','Baleine','whale','#567990','vague','','Une côte ouverte sur le large','0123','am',
 ['Une colonne de vapeur se lève au-delà des récifs.','Regarde vers le large depuis une pointe de terre.','Le matin, attends un deuxième souffle au même endroit.'],
 'Son dos décrit une longue courbe entre deux souffles. Avant de sonder, elle lève sa nageoire caudale au-dessus des vagues.',
 '« Au large, j’ai vu une île se retourner et plonger. J’ai rangé ma carte. » — Le cartographe',
 {coast:true,sea:true})
common('penguin','Manchot','penguin','#334458','patte','water water water','Quatre eaux reliées, entourées de terre pour garder la glace','3','day',
 ['La neige porte la marque d’un ventre rond.','Prépare un lac de quatre eaux au moins, loin des entrées de mer.','Quand vient l’hiver, regarde glisser les petits dos noirs en plein jour.'],
 'Ses pas serrés tracent une couture dans la neige. Sur la glace, il se laisse glisser sur le ventre.',
 '« Nous avons organisé une course. Au premier virage, il avait déjà gagné. » — Jori',
 {cluster:4,inland:true,except:[14,15]})
common('kingfisher','Martin-pêcheur','kingfisher','#178aac','plume','water forest','De l’eau sous une forêt','0','am',
 ['Un trait bleu a traversé le reflet des branches.','Choisis une eau que les arbres peuvent ombrager.','Un matin de printemps, attends le plongeon sous la branche.'],
 'Il guette sa proie depuis un perchoir bas. Son bec touche l’eau avant que son reflet ait le temps de trembler.',
 '« Il a traversé ma page de part en part pendant que je cherchais le bon bleu. » — Iris')
common('beaver','Castor','beaver','#986040','branche','water water forest','Deux eaux voisines dont une en lisière de forêt','012','dusk',
 ['Un tronc taillé en pointe repose parmi les copeaux.','Il lui faut deux eaux reliées et des arbres sur la berge.','Du printemps à l’automne, guette la branche qui remonte le courant le soir.'],
 'Il traîne derrière lui un rameau plus long que son corps. Un coup de queue sur l’eau avertit ses petits du danger.',
 '« On lui a prêté une poutre. Il a fait un lac avec. » — Olan')
common('turtle','Tortue des marais','turtle','#758251','vague','marsh rock','Un marais au pied d’une montagne','01','sun',
 ['Une petite bosse sombre prend le soleil.','Au bord du marais, elle cherche un rocher sec.','Au printemps et en été, observe la pierre aux heures les plus chaudes.'],
 'Elle étire lentement ses pattes au soleil. Au moindre pas, elle retourne se cacher dans la végétation humide.',
 '« J’avais marqué la pierre sur mon plan. Le lendemain, elle avait changé de rive. » — Mado',
 {except:[6]})
common('squirrel','Écureuil roux','squirrel','#c96333','branche','forest orchard','Une forêt au bord d’un verger','12','am',
 ['Une coque vide roule au pied du tronc.','Les arbres à fruits lui servent de garde-manger au seuil du bois.','Les matins d’été et d’automne, suis la queue rousse de branche en branche.'],
 'Il emporte ses provisions une par une. Les graines qu’il oublie germent à l’écart du verger.',
 '« J’avais fait un trou pour mon pommier. Il l’avait déjà rempli. » — Berthe')
common('hedgehog','Hérisson','hedgehog','#8e7152','patte','orchard hamlet','Un verger près des maisons','012','night',
 ['Les feuilles mortes avancent en soufflant.','Au pied des arbres fruitiers, ménage un passage vers les maisons.','À la nuit noire, écoute le jardin avant le repos d’hiver.'],
 'Son museau fouille les feuilles à la recherche d’insectes. Il rentre la tête dans ses piquants si une ombre le surprend.',
 '« J’ai laissé la porte du jardin entrouverte. Il préfère le trou d’à côté. » — Roz')
common('butterfly','Papillon citron','butterfly','#e8d55a','aile','meadow orchard','Une prairie voisine d’un verger','01','sun',
 ['Une feuille jaune a remonté le vent.','Cherche le pré où les pétales du verger se posent.','Entre printemps et été, la chaleur de midi le remet en vol.'],
 'Il ferme les ailes pour se confondre avec une feuille. Son vol hésitant le ramène souvent à la même fleur.',
 '« J’ai voulu lui dessiner six pattes. Je n’ai jamais dépassé la deuxième. » — Lin')
common('swallow','Hirondelle','swallow','#344f65','nid','hamlet water','Des maisons au bord de l’eau','01','pm',
 ['Un demi-bol de terre sèche tient sous une poutre.','Installe les maisons à un vol d’aile de l’eau.','Au printemps et en été, regarde sous les toits l’après-midi.'],
 'Elle ramasse la boue au bord de l’eau pour façonner son nid. Une fois en vol, elle boit sans se poser.',
 '« La première motte de boue est tombée dans ma soupe. L’été commençait. » — Maëlle')
common('dolphin','Dauphin','dolphin','#688d9f','vague','','Une côte ouverte sur le large','01','pm',
 ['Trois remous avancent de front.','Depuis la côte, cherche les vagues qui dépassent le bateau.','Les après-midi de printemps et d’été, une nageoire fend la houle.'],
 'Les nageurs s’élancent à tour de rôle hors de l’eau. Ils suivent un instant l’étrave avant de regagner le large.',
 '« Je croyais leur apprendre à sauter. C’est moi qui ai fini à l’eau. » — Le facteur',
 {sea:true,coast:true})

regional(0)('boar','Sanglier des fougères','boar','#69503f','sabot','forest forest meadow','Deux forêts reliées en bordure de prairie','23','am',
 ['Les fougères du Nord ont été labourées.','Deux bois voisins lui permettent de gagner le pré à couvert.','Du premier gland à la dernière neige, cherche les mottes retournées du matin.'],
 'Il soulève la terre avec le bout de son groin. De fines rayures se faufilent souvent derrière lui.',
 '« Il a préparé tout le potager. J’aurais aimé qu’il me demande où. » — Basile')
regional(0)('bat','Oreillard du Nord','bat','#826272','aile','forest rock','Une forêt au pied d’une montagne','01','night',
 ['Deux longues oreilles dépassent d’une fissure.','L’ombre du bois doit atteindre la roche.','Au printemps et en été, cherche une ombre qui zigzague la nuit.'],
 'Ses oreilles se replient sous ses ailes quand il dort. Il chasse les papillons de nuit entre les arbres.',
 '« Je l’ai entendu avaler le moustique qui me tenait éveillée. » — Nila')
regional(1)('gull','Goéland des grèves','gull','#e2dfcb','plume','sand','Une plage ouverte sur la mer','0123','day',
 ['On a retrouvé une coquille brisée en trois.','Il lui faut une plage face au large.','À la lumière du jour, suis les coquillages qui tombent du ciel.'],
 'Il lâche les coquillages en plein vol pour en casser la coque. Deux cris brefs font accourir ses voisins.',
 '« Il ne s’est pas excusé pour la coquille. Il a repris la moitié qui était dans mon assiette. » — Roz',{coast:true})
regional(1)('heron','Héron des salines','heron','#889ba7','plume','marsh water','Un marais au bord de l’eau douce','012','dawn',
 ['Deux aiguilles immobiles se reflètent entre les joncs.','Il longe la rive entre les marais et l’eau.','Dès le printemps et jusqu’à l’automne, on le voit pêcher à l’aube.'],
 'Il lève une patte sans faire de vague. Son cou se déplie d’un coup quand une proie passe à sa portée.',
 '« Je l’ai pris pour un piquet et j’ai voulu y amarrer la barque. » — Iris',{except:[6]})

emblem(2)('miststag','Grand Cerf des brumes','deer','#a98563','sabot','forest water forest','Une même eau bordée de deux forêts','02','dawn',
 ['Deux sillons profonds coupent le sentier de Rocambre.','Donne à la source deux bois pour se cacher.','Aux aubes de printemps ou d’automne, des ramures traversent la vapeur de l’eau.'],
 'Il entre dans l’eau à pas lents. La buée de son souffle rejoint celle de la source.',
 '« Je voulais compter les pointes de ses bois. Le brouillard en rajoutait sans cesse. » — Sève')
emblem(3)('flowerhare','Lièvre des fleurs','rabbit','#e9c88b','patte','meadow orchard','Une prairie près d’un verger','0','am',
 ['Quelques pétales se sont accrochés à deux longues oreilles.','À Plumepré, une seule prairie suffit si les arbres fruitiers la bordent.','Il traverse les fleurs tombées les matins de printemps.'],
 'Le bout de ses oreilles reste noir parmi les pétales clairs. Après un grand saut, il s’aplatit dans les herbes.',
 '« Au moulin, je sais que l’hiver est fini quand les fleurs se mettent à bondir. » — Lison')
emblem(4)('marbleseal','Phoque marbré','seal','#999e9d','sable','sand rock','Une plage côtière contre une falaise','23','am',
 ['Un lourd sillon descend de la falaise vers l’écume.','À Portécume, laisse la plage de la falaise ouverte sur la mer.','Les matins frais d’automne et d’hiver, un museau remonte entre les vagues.'],
 'Sa robe grise porte des taches en forme d’îlots. Il dérive sur le dos et disparaît sous la première vague.',
 '« Je reconnais sur son flanc une île que ma carte a perdue. » — Maëlle',{coast:true,sea:true})
emblem(5)('whiteotter','Loutre blanche','otter','#e4dfc9','patte','water marsh','De l’eau contre un marais','01','dusk',
 ['Des coquilles vides bordent une piste de glissade.','Cherche le coude où l’eau rejoint les roseaux de Selbrune.','Le soir, au printemps ou en été, un dos blanc roule dans le chenal.'],
 'Elle fait tourner un galet entre ses pattes. Quand elle plonge, quelques bulles suivent sa queue.',
 '« Je ramasse les cailloux ronds. Elle me rapporte toujours les plats. » — Roz')
emblem(6)('puffin','Macareux d’Opale','puffin','#ec7e39','nid','rock rock','Deux falaises voisines dont une au bord de la mer','01','pm',
 ['Un bec de couleur vive dépasse d’un trou dans l’herbe.','Réunis deux falaises de Hautvent, face aux embruns.','Les après-midi de printemps et d’été, observe les retours de pêche.'],
 'Il bat des ailes à toute vitesse avant de se poser. Plusieurs petits poissons dépassent parfois de son bec.',
 '« Même chargé de sardines, il résiste mieux que moi au vent du cap. » — Yuna',{coast:true})
emblem(7)('tideray','Raie des marées','ray','#688598','vague','sand water','Une plage sur la mer, voisine d’une tuile d’eau','12','sun',
 ['Une grande feuille sombre glisse sous la surface.','À Encremer, rapproche l’eau de la plage sans fermer la côte.','Quand le soleil est haut en été ou en automne, regarde sous les reflets.'],
 'Elle ondule au ras du fond. Sa longue queue dessine un trait d’encre dans le sable clair.',
 '« J’ai essayé sa signature au bas de ma carte. Il faudrait une feuille plus grande. » — Iris',{coast:true,sea:true})

magic('starowl','Chouette des légendes','owl','#535083','plume','','Une tuile légendaire posée sur l’île','0123','night',
 ['Une plume tachée d’étoiles dépasse du Livre.','Offre à la légende de ton île une place sur la rive.','La nuit, une gardienne se perche auprès du monument.'],
 'Elle incline la tête pour écouter les récits du soir. À la fin de chaque histoire, une tache claire apparaît sur son aile.',
 '« Je lui ai lu mes trois fins. Elle en attend toujours une quatrième. » — Lison',{landmark:'garden'})
magic('glasswing','Vitrail du Souvenir','butterfly','#f9dc88','aile','','L’Arbre du Souvenir réveillé sur une île terminée','0123','day',
 ['La dernière feuille de la branche projette deux ombres.','Sème toutes les graines de l’île pour réveiller son arbre.','Après le survol, reviens de jour au pied du premier tronc.'],
 'Ses ailes translucides prennent la couleur des feuilles. Il revient se poser sur la racine qui a porté la première terre.',
 '« J’ai regardé par transparence. Dans ses ailes, le printemps et l’hiver se touchaient. » — Le cartographe',{landmark:'tree'})

// HORS DEMO
regional(2)('koi','Carpe des lotus','fish','#ed8d55','vague','water marsh','Un bassin de montagne près des lotus','01','day',
 ['Un pétale orange remonte le courant.','Les lotus doivent effleurer un bassin.','Du printemps à l’été, cherche un reflet cuivré sous le soleil.'],
 'Elle soulève les feuilles rondes avec son museau. Deux moustaches courtes sondent le fond du bassin.',
 '« J’ai mis un nom sur chaque carpe. Les enfants disent qu’elles en ont fait autant. » — Su')
regional(2)('cat','Chat des passerelles','cat','#c28854','patte','hamlet orchard','Un village suspendu près des cerisiers','0123','pm',
 ['Quatre petites pattes se sont posées dans l’encre.','Il passe des cerisiers aux toits sans toucher terre.','L’après-midi, le seuil le plus chaud lui appartient.'],
 'Il se faufile sur les rambardes des villages. Sa queue se balance lentement au-dessus du vide.',
 '« Tous les plis urgents passent sous sa patte. Le reste du courrier lui sert de lit. » — Lin')
regional(3)('bee','Abeille du safran','bee','#e7a036','aile','field orchard','Un champ de safran contre des abricotiers','02','sun',
 ['De petites pelotes de pollen roulent sur le rebord des fenêtres.','Mêle les abricotiers aux fleurs du safran.','Au printemps et en automne, attends la chaleur de midi.'],
 'Elle revient sur la même rangée de fleurs. Au retour, le pollen alourdit ses pattes arrière.',
 '« Mon pot de miel connaît les deux floraisons de la vallée. » — Berthe')
regional(3)('mouflon','Mouflon des ravins','goat','#926640','sabot','rock forest','Une falaise d’ocre près d’une cédraie','0123','am',
 ['Une trace de corne arrondie marque l’écorce.','Les cèdres doivent atteindre le bord du précipice.','Les premiers rayons du matin révèlent les marcheurs du ravin.'],
 'Il se repose à l’abri des premiers cèdres. Ses cornes dessinent deux grandes boucles quand il baisse la tête.',
 '« Pour reconnaître le vieux mâle, cherche la corne qui a perdu sa pointe. » — Olan')
emblem(8)('goldcrane','Grue dorée','crane','#e4b747','plume','field water','Une rizière au bord d’un bassin','2','am',
 ['Un fil d’or brille dans la boue de Séliane.','La même rive doit porter le riz et toucher un bassin.','Le matin des récoltes d’automne, cherche un cou dressé au-dessus du riz.'],
 'Elle piétine la vase pour en déloger les insectes. Quand elle étire les ailes, les épis semblent se lever avec elle.',
 '« Ma plus belle lettre est partie accrochée à sa patte. » — Lin')
emblem(9)('redpanda','Panda roux','panda','#c96836','branche','forest forest rock','Deux bambouseraies voisines au pied d’un pic de jade','23','am',
 ['Une queue rayée pend au-dessus du sentier de Hautes-Ronces.','Au pied du pic, laisse deux massifs de bambous se rejoindre.','Les matins froids d’automne et d’hiver, observe les branches basses.'],
 'Il serre une jeune pousse entre ses pattes. Sa queue épaisse lui sert de couverture au repos.',
 '« Je lui ai confié mon écharpe. Il en avait déjà une. » — Jori')
emblem(10)('sika','Cerf sika','deer','#b67944','sabot','orchard meadow marsh','Une prairie entre cerisiers et lotus','01','dawn',
 ['Des taches de lumière traversent les herbes de Miralys.','Sur les mêmes herbes doivent tomber les pétales des cerisiers et ceux des lotus.','Aux aubes de printemps et d’été, regarde entre les hautes tiges.'],
 'Son pelage moucheté se confond avec la lumière sous les arbres. Il relève brusquement la tête au cri des oiseaux.',
 '« Il a pensé très distinctement à mes pivoines. Je les ai rentrées. » — Mado')
emblem(11)('jadebird','Faisan de jade','pheasant','#248977','plume','forest field orchard','Une rizière entre bambous et cerisiers','02','am',
 ['Une longue plume verte barre les marches d’Oréane.','Au bord du riz, fais pousser à la fois bambous et cerisiers.','Le matin, cherche les fleurs du printemps ou les grains d’automne.'],
 'Il se glisse entre les tiges de riz. Une dernière plume en forme de lame courbe dépasse des feuilles.',
 '« J’ai voulu lui offrir du riz. Il était déjà à table. » — Sana')
emblem(12)('snowleopard','Léopard des neiges','leopard','#bdb8ae','patte','rock rock rock','Trois pics de jade reliés','3','dusk',
 ['Des empreintes sans griffes longent la crête de Célestève.','Il suit une chaîne d’au moins trois sommets.','Au crépuscule de l’hiver, regarde les rochers pâles.'],
 'Il suit les hauteurs sous le vent. Sa queue lui sert de balancier sur les passages étroits.',
 '« J’ai dessiné toutes ses taches. En fermant le livre, j’en ai vu une bouger. » — Élio',{cluster:3})
emblem(13)('ibex','Bouquetin des corniches','goat','#b79473','sabot','rock rock water','Deux falaises voisines dont une au bord d’un torrent','01','am',
 ['Des gravillons tombent de la haute paroi de Rochebrune.','Réunis deux falaises et glisse un torrent au pied de la seconde.','Les matins de printemps et d’été, cherche une silhouette sur la corniche.'],
 'Il se tient de profil sur une saillie étroite. Ses longues cornes striées se recourbent vers le dos.',
 '« Ses sabots font quatre notes. L’orgue n’a jamais su les jouer aussi vite. » — Isa')
emblem(14)('griffon','Vautour fauve','vulture','#b98957','aile','rock meadow','Une falaise surplombant une vallée fleurie','12','sun',
 ['Une grande ombre tourne sur les pentes de Sureauvent.','Il décolle de la roche là où commence la vallée.','À midi, en été ou en automne, la terre chaude le soulève.'],
 'Il déploie ses ailes aux extrémités écartées comme des doigts. Les courants ascendants le portent sans un battement.',
 '« De là-haut, il doit voir dans chacun de mes bocaux. » — Berthe')
emblem(15)('fennec','Fennec','fox','#ebbe7c','sable','sand sand','Deux grèves de grès voisines','0123','night',
 ['Des empreintes minuscules contournent les pas de Sablune.','Il lui faut assez de sable pour passer d’une grève à l’autre.','Après la tombée de la nuit, les grandes oreilles sortent du terrier.'],
 'Il s’arrête pour écouter ce qui remue sous le sable. Puis ses deux pattes avant frappent ensemble.',
 '« Il a sauté toutes les cases de la marelle sans en toucher une seule. » — Nour')
emblem(16)('cedarlynx','Lynx des cèdres','lynx','#b57c47','patte','forest forest forest','Trois cédraies reliées','23','dusk',
 ['Deux pinceaux noirs dépassent des aiguilles de cèdre.','Relie trois bois sur les hauteurs de Hautefaille.','En automne ou en hiver, observe les trouées au crépuscule.'],
 'Il pose les pattes arrière dans les empreintes des pattes avant. Son regard reste fixé sur le passage qui traverse le bois.',
 '« Les mules l’avaient vu bien avant moi. » — Olan',{cluster:3})
emblem(17)('springsalamander','Salamandre des sources','salamander','#e0ac32','vague','marsh forest','Une source au bord d’une cédraie','02','night',
 ['Des taches jaunes luisent au ras des pierres de Sorgeline.','Une source doit humidifier le pied des cèdres.','Les nuits de printemps ou d’automne, regarde entre les racines.'],
 'Elle avance lentement sur le tapis d’aiguilles humides. Les taches de son dos sont différentes d’une salamandre à l’autre.',
 '« J’ai dessiné son dos dans le registre. Elle revient chaque printemps dans la même chambre. » — Solal')
emblem(18)('sunriseeagle','Aigle du levant','eagle','#a97541','nid','rock rock meadow','Deux falaises voisines au bord d’une vallée fleurie','0123','dawn',
 ['La première ombre du jour traverse Aubecreuse à toute vitesse.','Rassemble deux falaises et ouvre une vallée au pied de l’une d’elles.','À l’aube, regarde le premier rayon atteindre la crête.'],
 'Il prend appui sur la corniche avant son envol. Ses ailes tendues lui permettent de longer la vallée en un seul passage.',
 '« Depuis qu’il revient, je règle les horloges sur son premier cri. » — Anou')
magic('moonfish','Poisson-lune des racines','fish','#9bd4e4','vague','','Une Graine des Gorges plantée sur l’eau d’une île restaurée','0123','night',
 ['Un disque pâle tourne entre les racines.','Après Hautefaille, retourne sur une île et confie la Graine des Gorges à l’eau.','La nuit, le reflet de la lune se détache du courant.'],
 'Il suit les racines qui plongent dans les gorges. Chaque battement de nageoire dépose un peu de lumière sur l’écorce.',
 '« La lune était encore couchée et son reflet nageait déjà. » — Olan',{seed:'gorges'})
magic('copperwing','Hirondelle de cuivre','swallow','#cd7242','nid','','Une Graine des Bâtisseurs plantée sur une île restaurée','0123','am',
 ['Une limaille rousse tombe des gouttières.','Après Aubecreuse, reviens près des maisons avec la Graine des Bâtisseurs.','Au matin, un éclair de cuivre passe entre les toits.'],
 'Elle tresse son nid avec les copeaux des charpentiers. Elle laisse un clou brillant sur le seuil des maisons neuves.',
 '« J’en ai déjà assez pour réparer une marche. » — Anou',{seed:'builders'})
magic('moonmoth','Grand porte-lune','butterfly','#94d3ae','aile','','Une Graine des Géants plantée en forêt sur une île restaurée','012','dusk',
 ['Deux longues queues de soie frôlent les fougères.','Après Sorgeline, confie la Graine des Géants à une forêt sur une île restaurée.','Du printemps à l’automne, guette ses ailes vertes au crépuscule.'],
 'Il passe le jour sous une feuille du géant, les ailes pliées comme un bourgeon. Le soir, les lunes de ses ailes se dédoublent à chaque battement.',
 '« J’en avais dessiné deux. Puis il a refermé ses ailes. » — Solal',{seed:'giants'})
// FIN HORS DEMO
