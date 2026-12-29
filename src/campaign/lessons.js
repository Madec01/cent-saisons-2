import {gorgeTerrain} from '../data/gorge-islands.js'
import {gorgeCourses} from './gorge-rules.js'
import {neighbors} from '../game/hex.js'
import {isWind} from './regions.js'
import {affinity} from '../data/tiles.js'

export const land={meadow:'Prairie',forest:'Forêt',hamlet:'Hameau',field:'Champ',water:'Eau',rock:'Montagne',orchard:'Verger',sand:'Plage',marsh:'Marais',hill:'Colline',heath:'Lande',ruins:'Ruines'}
const wind={...land,rock:'Pic de jade',forest:'Bambous',hamlet:'Village',meadow:'Herbes',water:'Bassin',field:'Rizière',orchard:'Cerisiers',marsh:'Lotus',sand:'Galets'}
const gorges={...land,...gorgeTerrain}
export const terrain=id=>id>=13?gorges:isWind(id)?wind:land
export const tileName=(t,id)=>t.family==='meadow'&&t.variant===3?'Pâturage':terrain(id)[t.family]||t.family
export const signed=n=>n>0?'+'+n:String(n)
export function links(family,id){
 const names=terrain(id)
 return Object.keys(names).filter(other=>other!=='ruins').map(other=>[names[other],affinity(family,other)])
}

// Le détail est celui du moteur, y compris les bords sans prime. Aucun
// nouveau calcul de terrain ni de règle de saison dans l’interface.
export function breakdown(g,q,r,p){
 const rows=[]
 for(const [x,y] of neighbors(q,r)){
  const other=g.board.get(x,y)
  if(!other)continue
  const edge=p.edges.find(e=>e.q===x&&e.r===y)
  rows.push([tileName(g.current,g.def.id)+' + '+tileName(other,g.def.id),edge?.pts??0])
 }
 for(const b of p.base)rows.push([b.label,b.pts])
 for(const b of p.closes)rows.push(['Région close · '+terrain(g.def.id)[b.family],b.bonus])
 return rows
}

export const cameraGestures='Glisse un doigt pour explorer. Écarte deux doigts ou pince pour zoomer. Tourne-les pour pivoter. Glisse-les ensemble vers le haut ou le bas pour incliner. ☰ → Recentrer.'
export const cameraWalk='Touche l’œil et choisis Dessus, Relief ou Horizon. Glisse deux doigts pour incliner. En haut, choisis ta balade. Retouche l’œil pour revenir.'
export const fieldLinks='Un champ contre un hameau rapporte 2 points hors hiver. Le vert indique un gain et le rouge une perte.'

// Les numéros sont les poses déjà effectuées. Réserver, ouvrir un livre,
// comparer deux rives et utiliser un pouvoir ne font pas avancer une leçon.
export const courses=[
 {name:'Brindelune',theme:'Les premières graines',lessons:[
  [0,'À ton rythme','Sème tes graines pour réveiller Brindelune. Touche le point doré pour voir ta future prairie.','tray'],
  [1,'Premières pousses','Les étoiles sont facultatives. Deux terres qui partagent un côté sont voisines. Essaie la forêt près de la prairie pour gagner 1 point.','tray'],
  [2,'Observe le hameau',cameraGestures,'help','fit'],
  [3,'Additionne les liens','Ce hameau touchera le champ (+2), le village (+2) et la mer (+1). Touche le point doré puis « Détail » pour vérifier les 5 points.','tray','detail'],
  [4,'Le Livre','Deux hameaux voisins font briller une clé. Touche-la sur l’île pour la recueillir. Le Livre garde tes trouvailles.','storyButton'],
  [5,'La branche des saisons','Une feuille pousse à chaque pose. La sixième annonce l’été. Touche la branche pour découvrir comment protéger tes prairies.','branch'],
  [6,'Les indices du récit','Pose le verger près des arbres. Dans le Livre, les mots dorés suggèrent les voisins à réunir pour retrouver les objets.','storyButton'],
  [7,'Les vœux','À toi de choisir tes rives. Touche le cœur puis « Suivre ce vœu » pour le garder en vue. Les vœux exaucés se replient.','wishes'],
  [8,'Une promenade',cameraWalk,'grid'],
  [9,'Les étoiles','Aucune étoile n’est nécessaire pour continuer. Plante toutes tes graines à ton rythme. Touche le score pour revoir tes points.','stats'],
  [10,'La résonance des graines','Touche la graine en main pour éclairer ses régions. Un point teinté les prolonge. Deux pulsations indiquent que la pose les réunira.','tray'],
  [11,'Une plume sur l’île','Touche un animal sur l’île. En deux secondes, son portrait rejoint le Carnet du naturaliste. Ouvre-le avec la plume à droite.','fieldQuill'],
  [13,'À l’heure de l’île','Touche l’heure à gauche pour régler la durée du jour. Dans « Nuit », choisis « Accélérer chaque nuit » pour rejoindre automatiquement le matin.','clock','day'],
  [15,'Jusqu’à l’aube','Le soir, touche « Jusqu’à l’aube » pour passer la nuit en mode manuel. Maintiens pour aller quatre fois plus vite. Relâche pour reprendre le rythme précédent.','clock','night'],
  [17,'Les paysages','Un hameau qui touche une forêt et une prairie attire les abeilles. Peu importe l’ordre. Regarde tes paysages dans ☰ → Vie → Décors et vues.'],
  [20,'La légende','Les trois objets du Livre réveillent la Maison vagabonde. Touche un point doré pour voir son jardin émerger sans dépenser de graine. La nuit, elle se déplace.','storyButton','legend'],
  [26,'La traversée','Après le survol, balaie pour changer de saison. Touche « Carte » pour découvrir la suite. Sur le papier, le Grand Arbre grandit à chaque île restaurée.']
 ],extra:[
  ['Photographier la balade','Pendant la promenade, touche l’appareil pour cadrer. Choisis le format, la grille ou « Figer ». Retouche l’appareil pour enregistrer. En construction et pour une observation, une touche suffit.'],
  ['Les rives libres','Compare deux points blancs, puis retouche ton préféré pour planter. Touche le large pour annuler.'],
  ['Les cachets','Dans le Nord, tes découvertes se glissent dans le bilan. Touche « Détails » puis un cachet. Retrouve-les dans Collections → Livre des Merveilles. Aucun cachet n’est nécessaire pour continuer.'],
  ['Fermer une région','Quand tu combles la dernière case libre autour d’un groupe, un souffle traverse le paysage avant la fermeture. La prime est déjà comprise dans l’aperçu.'],
  ['Les paysages','Au premier toucher, un nom peut annoncer un nouveau paysage. Retouche pour le créer. Les points restent ceux du « Détail ».'],
  ['Les habitants','Lison cherche deux terrains voisins. Basile avance à chaque saison. À partir de la huitième pose, Alba prépare des fleurs ou des lampions selon le voisin du hameau.'],
  ['La récolte','À l’arrivée de l’automne, chaque verger rapporte 2 points par hameau voisin.']
 ]},
 {name:'Rocambre',theme:'Les rivières',lessons:[
  [0,'À la source','Essaie l’eau au pied du mont. Prolonge la source avec une autre graine d’eau pour voir naître une rivière.','tray'],
  [4,'Le Carnet du naturaliste','Touche la plume à droite, puis une silhouette. « Comment l’attirer ? » indique son habitat, sa saison et ses heures de visite.','fieldQuill'],
  [8,'Les sentiers','Relie deux hameaux par une à trois terres ouvertes, comme des champs ou des prairies. Chaque sentier rapporte 1 point au changement de saison.','stats'],
  [14,'Une rencontre','Dans le carnet, touche « Observer ». Regarde l’animal un instant pour le dessiner. L’appareil photo garde un portrait par espèce sur ton téléphone.','photo'],
  [21,'Les veillées','En hiver, deux hameaux au bord de la même eau gelée rapportent ensemble 3 points.','branch']
 ],extra:[
  ['Du sommet à l’océan','Fais serpenter une rivière de la montagne à la mer. Au moins une graine d’eau doit se trouver à l’intérieur de l’île, sans toucher la mer.'],
  ['Les gorges','Prolonge une rivière jusqu’à la mer et place une montagne sur chaque rive. Le torrent se fraie un chemin entre les parois.'],
  ['Jusqu’à la mer','Une nouvelle embouchure vaut +3. Un étang près d’une prairie ou d’un marais rapporte 1 point au changement de saison.'],
  ['Les mauvaises paires','Un hameau contre une montagne perd 1 point. Un autre bord peut compenser. En hiver, le lien entre champ et hameau ne rapporte rien.'],
  ['Les récoltes','Une prairie entre forêt et eau fleurit en été. Un champ près de l’eau s’irrigue. Les deux premières évolutions gagnent chacune 3 points.'],
  ['Le feu de Rocambre','Trois objets permettent de poser la tour sans dépenser de graine. Le Livre conserve tes trouvailles si tu reviens.']
 ]},
 {name:'Plumepré',theme:'La réserve et les habitats',lessons:[
  [0,'La réserve','Touche la réserve à gauche pour garder ta graine dans la cosse. Après une pose, touche sa miniature pour la reprendre.','pocket'],
  [6,'Les habitats','Trois forêts reliées au pied d’une montagne attirent un ours. Dans le Carnet du naturaliste, épingle sa piste. Sur une île restaurée, tu peux y attendre sa venue.','fieldQuill'],
  [22,'Au village','Dans ☰ puis Vie, suis un habitant ou observe une activité. Glisse sur le paysage pour reprendre la caméra.','help','life'],
  [31,'Plusieurs fins','Le plus grand groupe de forêts, de montagnes ou de hameaux influence la fin. Le Livre conserve toutes les versions découvertes.','storyButton']
 ],extra:[
  ['Une place dans la cosse','Tu peux aussi y glisser ta graine. Elle attend aussi longtemps que tu veux et revient d’elle-même à la dernière pose.'],
  ['Les points de la faune','Au passage de saison, chaque animal compté dans un habitat rapporte 3 points. Les visiteurs comme le baleineau restent des rencontres.'],
  ['Une région close','Comble les emplacements libres autour d’un groupe. La fermeture rapporte normalement 1 point par terre, le double pour les hameaux.'],
  ['Les grands ensembles','Dès cinq terres reliées d’une même famille, chaque agrandissement rapporte +1. Dès dix, il vaut +2. La prime de fermeture augmente aussi.'],
  ['Le moulin des oies','Une fois les trois objets recueillis, choisis où poser le moulin sur une rive libre.']
 ]},
 {name:'Portécume',theme:'Le Souffle de vie et les coffres',lessons:[
  [0,'Le Souffle de vie · Harmonie','Essaie ta graine. Sur chaque bord, ++ est excellent, + bon, • neutre et − défavorable. Regarde aussi si l’harmonie de l’île monte ou baisse.','vitalToggle'],
  [1,'Les premiers liens','Une plage près d’un hameau reste neutre, même si la pose rapporte des points. « Détail » te montre chaque voisin.','tray','detail'],
  [2,'Deux terres grandissent','Deux montagnes côte à côte forment un bon lien. Avec une forêt, le lien est excellent. La terre déjà posée en profite elle aussi.','tray'],
  [3,'Les coffres','Rapproche les terrains suggérés en doré dans le Livre. Touche le coffre qui apparaît et résous son énigme pour gagner un fragment.','storyButton'],
  [6,'Les liens entre les terres','Touche le rameau pour voir l’épanouissement de chaque terre en %. Touche une terre pour isoler sa région, puis le rameau pour revenir.','vitalToggle'],
  [10,'Une terre à la loupe','Garde le doigt sur une terre pour lire ses liens. Un désaccord freine la floraison. De bons voisins peuvent la raviver, même bien plus tard.'],
  [16,'L’harmonie de l’île','Le pourcentage de l’île fixe le bonus des poses positives. Les fractions de point sont gardées pour la suite. Touche le score pour voir le prochain palier.','stats'],
  [23,'Le dernier voisin','Complète le tour d’un groupe. Selon ses liens, les arbres frémissent, les fleurs s’ouvrent ou les habitants fêtent la clôture. L’aperçu indique la prime.'],
 ],extra:[
  ['L’écho de Portécume','Une eau entre montagne et hameau suffit pour le paysage. Pour les 3 points d’écho, place l’eau en dernier. Touche « Détail » pour vérifier tes gains.'],
  ['Le carillon','Dans le Livre, « Coffres » permet de retrouver les énigmes et les fragments du carillon.']
 ]},
 {name:'Selbrune',theme:'Le printemps',lessons:[
  [0,'Éclosion','Au printemps, touche « Éclosion » sous la branche. Tu peux faire pousser une prairie ou une forêt sans dépenser de graine, une fois dans la saison.','quickPower']
 ],extra:[
  ['Les salines','Réunis marais, plage et eau. Pour les 3 points de saline, pose le marais en dernier, contre ses deux voisins.'],
  ['Trois fragments','Ouvre les trois coffres pour reconstituer la girouette. Tu peux reprendre chaque énigme depuis le Livre.']
 ]},
 {name:'Hautvent',theme:'Le vent',lessons:[
  [4,'À l’abri du vent','Une forêt placée contre une montagne et une prairie rapporte 3 points de brise-vent. Compare deux rives avant de choisir.','stats']
 ]},
 {name:'Encremer',theme:'Les marées',lessons:[
  [0,'L’encre des marées','Une graine d’eau posée à la fois contre la plage et la forêt rapporte 3 points d’encre.','tray']
 ]},
 // Hautes-Voiles
 {name:'Séliane',theme:'Le métier à tisser',lessons:[
  [3,'Le métier à tisser','Suis les indices du Livre pour réunir trois fils. Touche « Tisser », puis glisse les fils pour aligner les losanges au centre.','storyButton','legend']
 ],extra:[
  ['Les fils du vent','Trois fils retrouvés dans le paysage permettent de tisser la lettre ailée. Ouvre « Métier » dans le Livre.']
 ]},
 {name:'Hautes-Ronces',theme:'L’été',lessons:[
  [13,'Marée basse','En été, touche « Marée basse », puis un point doré au large. Une plage reliera ta graine à la rive.','quickPower']
 ]},
 {name:'Miralys',theme:'L’automne',lessons:[
  [28,'Abondance','En automne, touche « Abondance » puis choisis la deuxième ou la troisième graine. Elle passe en tête sans dépenser de tour.','quickPower']
 ]},
 {name:'Oréane',theme:'L’hiver',lessons:[
  [42,'Grand gel','En hiver, touche « Grand gel », puis une terre dorée. Choisis une rive et retouche-la pour y déplacer cette terre.','quickPower']
 ]},
 {name:'Célestève',theme:'Les quatre saisons',lessons:[
  [7,'Le cycle des saisons','Chaque saison offre un pouvoir. Le bourgeon coloré t’indique quand il est prêt. Tu peux aussi laisser passer la saison.','branch']
 ]},
 ...gorgeCourses
]

export const guideHidden=c=>!!(c.data.guideOff||c.id===1&&c.data.skipLanding||c.run?.lessons===false)
export function canTeach(c){
 return !!courses[c.id-1]&&!!c.game?.cycle&&!c.memory&&!c.game.ended&&!c.blocked&&
  (!c.developer||!!c.tutorialTrial)
}
export function teaching(c){
 return canTeach(c)&&(!c.data.plays[c.id]||c.run?.lessons===true)&&!guideHidden(c)
}

export function lesson(c,mode,ghost){
 const g=c.game,z=g.cycle,n=g.placements
 const note=(title,text,focus,next)=>({title,text,focus,next})
 if(mode){
  if(mode.source)return note('Grand gel','Touche une terre dorée à déplacer. Les terres indispensables à l’île restent en place.')
  const action=mode.kind==='move'?'déplacer la terre':mode.kind==='tide'?'poser ta graine et sa plage':'faire pousser cette terre hors tour'
  return note('À toi de jouer',ghost?'Retouche cet emplacement pour '+action+'. « Annuler » garde ton pouvoir.':'Touche un point doré pour choisir où '+action+'.')
 }
 if(ghost)return
 // Une fois le geste appris, le bandeau de jeu suffit.
 const last=c.run.cycle?.at(-1)
 if(c.id===3&&n<6&&z.stashAt===n&&['keep','release'].includes(last?.[1]))return g.queue.held?
  note('Graine en réserve','Tu as gardé « '+tileName(g.queue.held,c.id)+' ». Plante une autre graine avant de la reprendre. Elle reviendra automatiquement à la fin.','tray'):
  note('De retour en main','Ta graine est prête à poser. La cosse sera libre après cette pose.','tray')
 const course=courses[c.id-1],row=course?.lessons.find(([at])=>at===n)
 if(row?.[3]==='quickPower'&&last?.[0]===n&&z.used&&last[1]!=='keep'&&last[1]!=='release'){
  if(last[1]==='pick')return note('Abondance','« '+tileName(g.current,c.id)+' » passe en tête. La graine que tu avais reste dans la file.','tray')
  if(last[1]==='move')return note('Grand gel','La terre a changé de place. Tes points sont conservés. Observe les nouveaux voisins.')
  return note('Une terre offerte','Ta main et la saison n’ont pas avancé. Pense aux nouvelles associations possibles.','tray')
 }
 if(c.id===1&&n===11&&Object.keys(c.data.nature?.seen||{}).length)
  return note(row[1],'La plume à droite ouvre le Carnet du naturaliste. Retrouve tes croquis ici. Quand elle se colore, un autre animal est à découvrir sur l’île.','fieldQuill')
 if(c.id===1&&n===4&&c.book.items.includes('key'))
  return note('La clé est à toi','Tu peux la revoir dans le Livre. Les mots dorés du récit te guideront vers les autres objets.','storyButton')
 if(c.id===1&&n<7&&!c.target){
  const firstFree=[
   'Réveille l’île en semant tes graines. Touche un point blanc pour voir ta prairie, puis retouche-le pour planter.',
   'Les étoiles sont facultatives. Deux terres qui partagent un côté sont voisines. Essaie une forêt contre une prairie pour gagner 1 point.',
   cameraGestures,
   'Chaque voisin compte. Touche « Détail » pour comparer les points avant de confirmer.',
   'Ouvre le Livre en haut à droite. Les mots dorés indiquent les terrains à rapprocher pour trouver les objets.'
  ]
  if(n===4&&c.waitingItems.length)return note(...row.slice(1))
  if(firstFree[n])return note(row[1],firstFree[n],...row.slice(3))
  if(n===6)return note(row[1],'Ouvre le Livre. Les mots dorés suggèrent quels terrains rapprocher. La plume permet de suivre un indice.','storyButton')
 }
 if(c.id===13&&row&&c.book.lock?.open){
  if(c.legend)return
  return note('L’orgue du défilé','Les échos sont réunis. Touche un point doré pour faire émerger la terre de ton orgue.','storyButton','legend')
 }
 if(c.id===14&&c.knows('ripe')){
  const held=g.queue.held
  if(n===0&&held)return held.family==='forest'?
   note('À l’abri','La cédraie restera dans la cosse. Laisse passer le printemps pour la faire mûrir.','pocket'):
   note('La cosse est occupée','Seule la cédraie mûrit au printemps. Touche la branche pour revoir les saisons.','branch','ripe')
  if(n===0&&g.current.family!=='forest')return note('Le temps de mûrir','Quand tu recevras une cédraie, garde-la dans la cosse jusqu’à l’été pour obtenir une forêt ancienne.','branch','ripe')
  if(n===g.seasonLength&&g.current?.memoryBloom)return note('Une graine mûre','La cédraie vaut maintenant 4 points de plus. Tu peux la planter sur une rive libre.','tray')
  if(n===g.seasonLength&&held?.memoryBloom)return note('Une forêt ancienne','Ta cédraie a mûri. Elle vaut 4 points de plus. Tu peux la reprendre quand tu veux.','pocket')
  if(n===g.seasonLength&&held)return note('Dans la cosse','Ta graine est à l’abri. Pour la faire mûrir, vérifie la saison indiquée sur la branche.','branch','ripe')
  if(g.season==='summer'&&!held&&g.current.family==='field'&&n!==z.stashAt&&
    !c.run.cycle.some(([at,action])=>at>=g.seasonLength&&action==='keep')&&n<=g.seasonLength+4)
   return note('Du safran en réserve','Garde ce safran dans la cosse jusqu’à l’automne pour gagner 4 points de plus à la pose.','pocket')
 }
 if(!row)return
 if(row[3]==='quickPower'&&(!c.knows('power')||z.used))return
 if(row[3]==='pocket'&&!c.knows('pocket'))return
 return note(...row.slice(1))
}
