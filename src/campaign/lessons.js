import {neighbors} from '../game/hex.js'
import {affinity} from '../data/tiles.js'
import {harmony} from './harmony.js'
import {ripening} from './cycle.js'

export const land={meadow:'Prairie',forest:'Forêt',hamlet:'Hameau',field:'Champ',water:'Eau',rock:'Montagne',orchard:'Verger',sand:'Plage',marsh:'Marais',hill:'Colline',heath:'Lande',ruins:'Ruines'}
export const tileName=t=>t.family==='meadow'&&t.variant===3?'Pâturage':land[t.family]||t.family
export const signed=n=>n>0?'+'+n:String(n)
export function links(family){
 return Object.keys(land).filter(other=>other!=='ruins').map(other=>[land[other],affinity(family,other)])
}

// Le détail est celui du moteur, y compris les bords sans prime. Aucun
// nouveau calcul de terrain ni de règle de saison dans l’interface.
export function breakdown(g,q,r,p){
 const rows=[]
 for(const [x,y] of neighbors(q,r)){
  const other=g.board.get(x,y)
  if(!other)continue
  const edge=p.edges.find(e=>e.q===x&&e.r===y)
  rows.push([tileName(g.current)+' + '+tileName(other),edge?.pts??0])
 }
 for(const b of p.base)rows.push([b.label,b.pts])
 for(const b of p.closes)rows.push(['Région close · '+land[b.family],b.bonus])
 return rows
}

// Les numéros sont les poses déjà effectuées. Réserver, ouvrir un livre,
// utiliser un don et comparer deux rives ne font pas avancer une leçon.
export const courses=[
 {name:'Brindelune',theme:'Les premières graines',lessons:[
  [0,'À ton rythme','Regarde ton île reprendre vie, vise les étoiles ou essaie de battre ton record. Touche le point doré pour voir ta première graine.','tray'],
  [1,'Les voisins','Deux terres sont voisines si elles partagent un côté. Plante la forêt au point doré, contre la prairie, pour gagner 1 point.','tray'],
  [2,'Les affinités','Le hameau renaît. Place le champ à côté pour gagner 2 points. Dans l’aperçu, le vert indique un gain et le rouge une perte.','tray'],
  [3,'Additionne les liens','Ce hameau touchera le champ (+2), le village (+2) et la mer (+1). Touche le point doré puis « Détail » pour vérifier les 5 points.','tray','detail'],
  [4,'Le Livre','Deux hameaux voisins font briller une clé. Touche-la sur l’île ou ouvre le Livre en haut à droite. Puis pose l’eau au point doré.','storyButton'],
  [5,'La branche des saisons','Touche la branche. Une feuille par pose, six pour atteindre l’été. Près d’une forêt, d’eau ou d’un marais, la prairie résiste à la sécheresse.','branch'],
  [6,'Les indices du récit','Pose le verger près des arbres. Dans le Livre, les mots dorés suggèrent les voisins à réunir pour retrouver les objets.','storyButton'],
  [7,'Marée basse','Touche « Marée basse » sous la branche, puis un point au large. Une plage reliera ta graine à la rive.','quickPower'],
  [8,'Les rives libres','Chaque terre ouvre ses rives. Compare deux points blancs, puis retouche ton préféré pour planter. Touche le large pour annuler.'],
  [9,'Les étoiles','Aucune étoile n’est nécessaire pour continuer. Il suffit de planter toutes tes graines. Touche le score pour voir les seuils et les points du dernier tour.','stats'],
  [10,'La réserve','Touche la réserve à gauche pour garder ta graine. Après une pose, touche sa miniature pour la reprendre. Un seul échange par tour.','pocket'],
  [11,'Préparer la récolte','À l’arrivée de l’automne, chaque verger rapporte 2 points par hameau voisin. Laisse une place près des maisons.'],
  [12,'Abondance','Touche « Abondance » puis choisis la deuxième ou la troisième graine. Elle passe en tête, sans dépenser de tour.','quickPower'],
  [13,'À l’heure de l’île','Touche l’heure à gauche. Dans « Cycle jour et nuit », choisis la durée d’une journée. Dans « Nuit », choisis « Accélérer chaque nuit » pour passer les nuits automatiquement.','clock','day'],
  [14,'Les vœux','Touche le cœur. Lison cherche deux terrains voisins. Basile avance par étapes, à des saisons différentes.','wishes'],
  [15,'Jusqu’à l’aube','En mode manuel, touche « Jusqu’à l’aube » sous l’heure pour rejoindre le matin. Maintiens le bouton pour aller quatre fois plus vite. Relâche pour reprendre le rythme précédent.','clock','night'],
  [16,'Le choix d’Alba','Après le deuxième hameau, dès la 8ᵉ pose, un verger ou une prairie près des maisons donne des fleurs. Une forêt ou une montagne donne des lampions.','wishes'],
  [18,'Grand gel','Touche « Grand gel », puis une terre dorée. Choisis une rive et retouche-la pour y déplacer la terre.','quickPower'],
  [20,'La légende','Réunis les trois objets du Livre pour poser la maison hors tour. La nuit, elle voyage. Au réveil, cherche son nouveau jardin.','storyButton','legend'],
  [22,'Observer l’île','Pince pour zoomer, tourne avec deux doigts. L’œil masque les cases. Dans ☰, « Recentrer » retrouve la vue entière.','grid','fit'],
  [24,'Éclosion','Le printemps revient. Touche « Éclosion », choisis prairie ou forêt, puis une rive. Cette pousse supplémentaire laisse ta main intacte.','quickPower'],
  [26,'La traversée','Après le survol, balaie l’île pour changer de saison. Touche « Carte » pour voir son dessin et découvrir la suite du récit.']
 ]},
 {name:'Rocambre',theme:'L’eau et les saisons',lessons:[
  [0,'À la source','Essaie l’eau au pied du mont. Compare avec une autre rive. Dès deux tuiles d’eau en ligne au pied du mont, une rivière apparaît.'],
  [1,'Une promesse','Ouvre la branche. Relie les terrains d’une même promesse pendant cette saison. La première réussie offre une terre à la saison suivante.','branch','promise'],
  [2,'Jusqu’à la mer','Prolonge la source sans former de boucle. Une nouvelle embouchure vaut +3. Élargis le cours d’eau pour voir comment le lac change le score.'],
  [3,'Le pouvoir du printemps','Le bourgeon coloré signale un pouvoir prêt. Touche « Éclosion » pour ajouter une prairie ou une forêt. Utilise-le avant l’été, il ne se cumule pas.','quickPower'],
  [5,'Le défi de Rocambre','Relie quatre tuiles d’eau en un groupe qui touche la montagne et la mer. Garde ce lien et provoque une évolution pour atteindre l’harmonie.','branch','harmony'],
  [6,'Au changement de saison','Une prairie entre forêt et eau fleurit en été. Un champ près de l’eau s’irrigue. Les deux premières évolutions gagnent chacune 3 points.','branch','evolutions'],
  [7,'Les dons','Une promesse tenue donne un terrain en plus du pouvoir. Touche son nom près de ✦ sous la branche avant de changer de saison.','quickGift','gift'],
  [9,'Mûrir en réserve','Garde une forêt au printemps, un champ en été, un verger en automne ou une montagne en hiver. Passe la saison avec cette graine en réserve pour gagner +4 à sa pose.','pocket'],
  [11,'Les mauvaises paires','Un hameau contre une montagne perd 1 point. Un autre bord peut compenser. Touche « Détail » dans l’aperçu pour distinguer chaque lien.',null,'detail'],
  [13,'Les points de saison','L’aperçu additionne les points de la pose. Au changement de saison, le jeu ajoute les récoltes, la faune et les sentiers. Touche le score pour les retrouver.','stats'],
  [15,'Les étangs','Une tuile d’eau isolée forme un étang. Une prairie ou un marais sur sa rive lui donne 1 point à chaque changement de saison.'],
  [17,'Les sentiers','Sépare deux villages par une à trois terres ouvertes, comme des prairies ou des champs. Chaque sentier rapporte 1 point par changement de saison.'],
  [20,'Les veillées','À l’arrivée de l’hiver, deux hameaux qui bordent la même étendue d’eau gelée rapportent ensemble 3 points.'],
  [22,'Les champs au repos','En hiver, le lien entre champ et hameau ne rapporte rien. Cherche un autre voisin ou réserve le champ.','pocket'],
  [25,'Le dégel','Au printemps, un sommet enneigé près de l’eau donne un torrent. Touche la branche et déplie « Évolutions » pour voir les autres combinaisons.','branch','evolutions'],
  [28,'Le feu de Rocambre','Trois objets permettent de poser la tour sans dépenser de graine. Le Livre conserve tes trouvailles si tu reviens.','storyButton','legend']
 ]},
 {name:'Plumepré',theme:'L’harmonie du paysage',lessons:[
  [0,'Le passage des oies','Commence un bois près des ruines. Pour l’harmonie, relie quatre forêts et fais toucher ce bois aux ruines et à une plage.','branch','harmony'],
  [1,'Une région','Des terres du même type reliées par un côté forment une région. Tu peux agrandir ton bois depuis n’importe laquelle de ses lisières.'],
  [3,'Le Carnet','Touche le Carnet. Si un hameau touche à la fois une montagne et de l’eau, tu peux y bâtir un observatoire pour 5 points.','discover','observatory'],
  [4,'Un choix de construction','Dans le Carnet, « Voir » montre la place et ses voisins manquants. « Choisir » puis « Fusionner » y installe un bâtiment définitif, sans consommer de graine.','discover','building'],
  [6,'Les habitats','Trois forêts reliées au pied d’une montagne attirent un ours. Une forêt contre des maisons attire un hibou. Ouvre ☰ puis Faune pour les chercher.','help','animals'],
  [8,'Les points de la faune','Au passage de saison, chaque animal compté dans un habitat rapporte 3 points. Les visiteurs de passage, comme le baleineau, restent des rencontres.','stats'],
  [10,'Une région close','Comble tous les emplacements libres autour d’un groupe. La fermeture rapporte normalement 1 point par terre, le double pour les hameaux.'],
  [12,'Les grands ensembles','Dès cinq terres reliées d’une même famille, chaque agrandissement rapporte +1. Dès dix, il vaut +2. La prime de fermeture augmente aussi.'],
  [15,'Préparer un marché','À l’arrivée de l’automne, un hameau bordé de deux champs et d’un verger devient un marché. Vérifie les voisins avant de remplir sa dernière place.'],
  [18,'Au village','Dans ☰ puis Vie, suis un habitant ou observe une activité. Glisse sur le paysage pour reprendre la caméra.','help','life'],
  [21,'Plusieurs fins','Parmi les paysages du récit, le plus grand groupe influence la fin. Rejoue avec un paysage différent pour en lire une autre. Le Livre garde les versions découvertes.','storyButton'],
  [24,'Le moulin des oies','Rapproche les lieux évoqués dans le Livre. Une fois les trois objets recueillis, choisis où poser le moulin sur une rive libre.','storyButton','legend'],
  [27,'Préserver les liens','Avant de déplacer une terre avec Grand gel, regarde ce qui dépend d’elle. Modifier le voisinage peut changer un habitat ou l’harmonie.','quickPower'],
  [31,'Une évolution pour l’arbre','Pour compléter l’harmonie, provoque une évolution. La neige naturelle seule ne suffit pas. Une graine mûrie en réserve puis posée convient.','branch','harmony'],
  [36,'La dernière saison','Touche la branche pour vérifier l’harmonie. Garde la disposition demandée jusqu’au bout. Ce défi reste facultatif.','branch','harmony'],
  [41,'Cap vers le large','Une fois l’île terminée, reviens à la carte. Tu pourras revoir chaque île et relire ce guide dans ☰ puis « Aide et objectif ».']
 ]}
]

export function teaching(c){
 return c.id<=3&&!!c.game?.cycle&&!c.memory&&!c.game.ended&&
  (!c.developer||c.tutorialTrial)&&!c.data.plays[c.id]&&!c.data.guideOff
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
 const last=c.run.cycle.at(-1)
 if(z.stashAt===n&&['keep','release'].includes(last?.[1]))return g.queue.held?
  note('Graine en réserve','Tu as gardé « '+tileName(g.queue.held)+' ». Plante une autre graine avant de la reprendre. Elle reviendra automatiquement à la fin.','tray'):
  note('De retour en main','Ta graine est prête à poser.'+(g.current.memoryBloom?' Elle a mûri et rapporte 4 points de plus.':' Tu pourras réutiliser la réserve après cette pose.'),'tray')
 if(last?.[0]===n){
  if(last[1]==='pick')return note('Abondance','« '+tileName(g.current)+' » passe en tête. La graine que tu avais reste dans la file.','tray')
  if(last[1]==='move')return note('Grand gel','La terre a changé de place. Tes points sont conservés. Observe les nouveaux voisins.')
  return note('Une terre offerte','Ta main et la saison n’ont pas avancé. Pense aux nouvelles associations possibles.','tray')
 }
 const course=courses[c.id-1],row=course.lessons.find(([at])=>at===n)
 if(c.id===1&&n<7&&!c.target){
  const firstFree=[
   'Regarde ton île reprendre vie, vise les étoiles ou essaie de battre ton record. Touche un point blanc, puis retouche-le pour planter ta graine.',
   'Les terrains qui partagent un côté sont voisins. Essaie une forêt contre une prairie pour gagner 1 point.',
   'Un champ contre un hameau vaut +2 hors hiver. Le vert indique un gain, le rouge une perte.',
   'Chaque voisin compte. Touche « Détail » pour comparer les points avant de confirmer.',
   'Ouvre le Livre en haut à droite. Les mots dorés indiquent les terrains à rapprocher pour trouver les objets.'
  ]
  if(firstFree[n])return note(row[1],firstFree[n],...row.slice(3))
  if(n===6)return note(row[1],'Ouvre le Livre. Les mots dorés suggèrent quels terrains rapprocher pour retrouver les objets.','storyButton')
 }
 if(c.id===1&&n===7&&z.gift)return note('Marée basse','Touche « Marée basse » sous la branche, puis un point au large. Une plage reliera ta graine à la rive. Un don t’attend aussi.','quickPower')
 if(c.id===2&&n===1){
  const first=z.recipes[0]
  if(first&&!z.next)return note('Une promesse','Ouvre la branche. Relie '+first.recipe.map(f=>land[f]).join(' + ')+' avec les graines de cette saison pour recevoir un don en été.','branch','promise')
 }
 if(c.id===2&&n===7&&!z.gift)return note('Les dons','Cet été, regarde les promesses sous la branche. Si tu en réalises une, reviens en automne réclamer ton don en plus de ton pouvoir.','branch','promise')
 if(c.id===2&&n===9&&g.current.family===ripening[g.season][0])return note('Mûrir en réserve','Garde cette graine en réserve jusqu’à l’automne. Quand tu la planteras, elle rapportera 4 points supplémentaires.','pocket')
 if(c.id===3&&n===36){
  const h=harmony(g)
  return note(h.title+' · '+h.progress+'/'+h.target,h.done?'L’harmonie est atteinte. Préserve ces liens jusqu’à la dernière pose.':h.hint,'branch','harmony')
 }
 if(row)return note(...row.slice(1))
}
