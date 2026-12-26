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
  [4,'Le Livre','Deux hameaux voisins font briller une clé. Touche-la sur l’île ou ouvre le Livre. Puis plante l’eau au point doré.','storyButton'],
  [5,'La branche des saisons','Une feuille pousse à chaque pose. La sixième annonce l’été. Touche la branche pour découvrir comment protéger tes prairies.','branch'],
  [6,'Les indices du récit','Pose le verger près des arbres. Dans le Livre, les mots dorés suggèrent les voisins à réunir pour retrouver les objets.','storyButton'],
  [7,'Les vœux','À toi de choisir tes rives. Le cœur montre les souhaits des habitants. Tes premières poses comptent déjà. Tu peux aussi simplement jouer.','wishes'],
  [9,'Les étoiles','Aucune étoile n’est nécessaire pour continuer. Plante toutes tes graines à ton rythme. Touche le score pour revoir tes points.','stats'],
  [13,'À l’heure de l’île','Touche l’heure à gauche pour régler la durée du jour. Dans « Nuit », choisis « Accélérer chaque nuit » pour rejoindre automatiquement le matin.','clock','day'],
  [15,'Jusqu’à l’aube','Le soir, touche « Jusqu’à l’aube » pour passer la nuit en mode manuel. Maintiens pour aller quatre fois plus vite. Relâche pour reprendre le rythme précédent.','clock','night'],
  [20,'La légende','Les trois objets du Livre permettent de poser la maison hors tour. La nuit, elle voyage. Au réveil, cherche son nouveau jardin.','storyButton','legend'],
  [23,'Observer l’île','Pince pour zoomer, tourne avec deux doigts. L’œil masque les cases. Dans ☰, « Recentrer » retrouve la vue entière.','grid','fit'],
  [26,'La traversée','Après le survol, balaie l’île pour changer de saison. Touche « Carte » pour voir son dessin et découvrir la suite du récit.']
 ],extra:[
  ['Les rives libres','Compare deux points blancs, puis retouche ton préféré pour planter. Touche le large pour annuler.'],
  ['Les habitants','Lison cherche deux terrains voisins. Basile avance à chaque saison. À partir de la huitième pose, Alba prépare des fleurs ou des lampions selon le voisin du hameau.'],
  ['La récolte','À l’arrivée de l’automne, chaque verger rapporte 2 points par hameau voisin.']
 ]},
 {name:'Rocambre',theme:'La réserve et les saisons',lessons:[
  [0,'À la source','Essaie l’eau au pied du mont. Prolonge la source avec une autre graine d’eau pour voir naître une rivière.'],
  [1,'La réserve','Touche la réserve à gauche pour garder une graine. Après une pose, touche sa miniature pour la reprendre. Tu peux aussi glisser la graine en réserve.','pocket'],
  [4,'Éclosion','Le bourgeon coloré annonce un pouvoir par saison. Touche « Éclosion », puis choisis une prairie ou une forêt. Cette pousse ne coûte aucune graine.','quickPower'],
  [7,'Marée basse','En été, touche « Marée basse », puis un point au large. Une plage reliera ta graine à la rive. Tu peux aussi laisser passer ce pouvoir.','quickPower'],
  [10,'Mûrir en réserve','Certaines graines mûrissent en réserve au changement de saison. Touche la branche pour voir laquelle peut gagner 4 points.','branch','ripe'],
  [14,'Abondance','En automne, touche « Abondance » puis choisis la deuxième ou la troisième graine. Elle passe en tête sans dépenser de tour.','quickPower'],
  [17,'Les sentiers','Sépare deux villages par une à trois terres ouvertes, comme des prairies ou des champs. Chaque sentier rapporte 1 point par changement de saison.'],
  [21,'Grand gel','En hiver, touche « Grand gel », puis une terre dorée. Choisis une rive et retouche-la pour y déplacer cette terre.','quickPower'],
  [25,'Les veillées','En hiver, deux hameaux au bord de la même eau gelée rapportent ensemble 3 points.'],
  [28,'Le dégel','Au printemps, un sommet enneigé près de l’eau donne un torrent. Touche la branche et déplie « Évolutions » pour voir les autres combinaisons.','branch','evolutions']
 ],extra:[
  ['Les quatre réserves','Garde une forêt au printemps, un champ en été, un verger en automne ou une montagne en hiver. Si cette graine passe la saison en réserve, elle vaudra 4 points de plus.'],
  ['Jusqu’à la mer','Une nouvelle embouchure vaut +3. Un étang près d’une prairie ou d’un marais rapporte 1 point au changement de saison.'],
  ['Les mauvaises paires','Un hameau contre une montagne perd 1 point. Un autre bord peut compenser. En hiver, le lien entre champ et hameau ne rapporte rien.'],
  ['Les récoltes','Une prairie entre forêt et eau fleurit en été. Un champ près de l’eau s’irrigue. Les deux premières évolutions gagnent chacune 3 points.'],
  ['Le feu de Rocambre','Trois objets permettent de poser la tour sans dépenser de graine. Le Livre conserve tes trouvailles si tu reviens.']
 ]},
 {name:'Plumepré',theme:'Les dons et l’harmonie',lessons:[
  [0,'Une promesse','Touche la branche. Relie les terrains d’une promesse avec les graines de cette saison. Le premier groupe réussi offre un don à la saison suivante.','branch','promise'],
  [3,'Une région','Des terres du même type reliées par un côté forment une région. Tu peux agrandir ton bois depuis n’importe laquelle de ses lisières.'],
  [6,'Les habitats','Trois forêts reliées au pied d’une montagne attirent un ours. Ouvre ☰ puis Faune pour chercher les animaux de ton île.','help','animals'],
  [9,'Le don de l’arbre','Une promesse tenue donne un terrain en plus du pouvoir. Touche son nom près de ✦ sous la branche avant de changer de saison.','quickGift','gift'],
  [12,'Le Carnet','Touche le Carnet. Si un hameau touche à la fois une montagne et de l’eau, tu peux y bâtir un observatoire pour 5 points.','discover','observatory'],
  [15,'Un choix de construction','Dans le Carnet, « Voir » montre les voisins manquants. « Choisir » puis « Fusionner » installe un bâtiment définitif sans consommer de graine.','discover','building'],
  [18,'Le passage des oies','Pour l’harmonie, relie quatre forêts et fais toucher ce bois aux ruines et à une plage. Les terres déjà posées comptent. Ce défi est facultatif.','branch','harmony'],
  [22,'Au village','Dans ☰ puis Vie, suis un habitant ou observe une activité. Glisse sur le paysage pour reprendre la caméra.','help','life'],
  [26,'Plusieurs fins','Le plus grand groupe parmi les paysages du récit influence la fin. Rejoue avec un paysage différent pour en lire une autre. Le Livre garde les versions découvertes.','storyButton'],
  [31,'Une évolution pour l’arbre','Pour compléter l’harmonie, provoque une évolution. La neige naturelle seule ne suffit pas. Une graine mûrie en réserve puis posée convient.','branch','harmony'],
  [36,'La dernière saison','Touche la branche pour vérifier l’harmonie. Garde la disposition demandée jusqu’au bout. Ce défi reste facultatif.','branch','harmony'],
  [41,'Cap vers le large','Une fois l’île terminée, reviens à la carte. Tu pourras revoir chaque île et relire ce guide dans ☰ puis « Aide et objectif ».']
 ],extra:[
  ['Les points de la faune','Au passage de saison, chaque animal compté dans un habitat rapporte 3 points. Les visiteurs comme le baleineau restent des rencontres.'],
  ['Une région close','Comble les emplacements libres autour d’un groupe. La fermeture rapporte normalement 1 point par terre, le double pour les hameaux.'],
  ['Les grands ensembles','Dès cinq terres reliées d’une même famille, chaque agrandissement rapporte +1. Dès dix, il vaut +2. La prime de fermeture augmente aussi.'],
  ['Préparer un marché','À l’arrivée de l’automne, un hameau bordé de deux champs et d’un verger devient un marché.'],
  ['Le moulin des oies','Une fois les trois objets recueillis, choisis où poser le moulin sur une rive libre.'],
  ['Les défis des îles','Quand tu rejoues, ouvre la branche pour trouver le défi de chaque île. Déplacer une terre peut modifier un habitat ou l’harmonie.']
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
 if(c.id===3&&n===0&&z.recipes.length){
  const pair=z.recipes[0].recipe.map(f=>land[f]).join(' + ')
  return note('Une promesse','Au printemps, relie '+pair+' avec tes graines pour recevoir un don en été. Touche la branche pour voir les promesses.','branch','promise')
 }
 if(c.id===3&&n===9&&!z.gift)return note('Le don de l’arbre','Une nouvelle saison commence. Touche la branche et réalise une promesse cet été pour recevoir un don en automne.','branch','promise')
 if(c.id===2&&n===10&&g.current.family===ripening[g.season][0])return note('Mûrir en réserve','Garde cette graine en réserve jusqu’à l’automne. Quand tu la planteras, elle rapportera 4 points supplémentaires.','pocket')
 if(c.id===3&&n===36){
  const h=harmony(g)
  return note(h.title+' · '+h.progress+'/'+h.target,h.done?'L’harmonie est atteinte. Préserve ces liens jusqu’à la dernière pose.':h.hint,'branch','harmony')
 }
 if(row)return note(...row.slice(1))
}
