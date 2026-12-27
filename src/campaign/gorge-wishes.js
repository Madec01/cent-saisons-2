import {gorgeIslands} from '../data/gorge-islands.js'

export const gorgeCast={simple:'Mina',season:'Joël',story:'Ysée'}
export const gorgeRewards={simple:'La jardinière de Mina',season:'La charrette de Joël'}
const names={
 meadow:'Une vallée fleurie',forest:'Une cédraie',field:'Un champ de safran',hamlet:'Un village de corniche',
 water:'Un torrent',marsh:'Une source',orchard:'Des abricotiers',rock:'Une falaise d’ocre',sand:'Une grève de grès'
}
export function gorgeSteps(id,wish){
 const {pair,crop}=gorgeIslands[id]
 const near=(a,b)=>names[a]+' contre '+names[b].toLowerCase()
 if(wish==='simple')return [near(...pair)]
 if(wish==='season')return [names[crop[0]],near(crop[1],crop[0]),names[crop[2]]]
}
const voices={
 13:{
  simple:['Un torrent au pied des falaises, pour couvrir le bruit des marteaux.','Les martinets reviennent nicher dans les trous de la paroi.'],
  season:['Trouve une vallée pour les chevaux de la carrière.','Une cédraie en bordure de la vallée. On y taillera les timons.','Un village de plus pour loger les charretiers.','Je reconnais leur sifflet avant même de voir les chevaux.'],
  story:['Installe un autre village. Il nous faut du public pour la première d’Isa.','Que suspendre au-dessus des gradins ?','Toutes les fleurs sont tombées sur les musiciens. Ils sont ravis.','À chaque rappel, on rallume tous les lampions.']
 },
 14:{
  simple:['Quelques abricotiers sous le vent des cèdres. Les fruits y mûriront à l’abri.','Le premier abricot chaud de soleil est pour toi.'],
  season:['Pour la fête du moulin, je voudrais commencer par le safran.','Un torrent près du champ, pour laver les pots.','Des abricotiers ! Il manque encore les fruits pour ma recette.','Une pointe de safran dans la compote. Tu en reprends ?'],
  story:['Les vingt-quatre vents aimeraient une chambre chacun. Ajoutons un village.','Quel accueil réserver au vent du sud ?','Le parfum des fleurs voyage jusqu’à la mer.','La danse des lampions amuse tellement la brise qu’elle en oublie sa sieste.']
 },
 15:{
  simple:['Étale une grève le long du torrent. Je vais y tracer un jeu de marelle.','On a déjà perdu le caillou dans le courant.'],
  season:['Une source pour les marcheurs qui longent la plage.','Près de la source, une vallée où poser les sacs.','Une cédraie pour les hamacs. On repartira demain.','Ce sera plutôt après-demain. Personne ne veut se lever.'],
  story:['Un village de plus pour les familles des deux barques.','Comment baliser le chemin des retrouvailles ?','Au bout de chaque guirlande attend quelqu’un.','Les petites flammes vont deux par deux sur la grève.']
 },
 16:{
  simple:['Plante des cèdres au pied de la falaise. Les cordiers y accrocheront leurs lignes.','Une corde traverse déjà le ravin.'],
  season:['Cherchons une falaise assez solide pour le prochain pont.','Un village collé à la falaise pour les maçons.','Ils ont demandé du safran pour leur soupe de chantier.','Les maçons attendent le dîner de l’autre côté du pont !'],
  story:['Les apprentis ont besoin d’un village pour leur atelier.','Que vont-ils tresser pour l’inauguration du pont ?','Les guirlandes tiennent bon, même sous la pluie.','Les douze lanternes éclairent la montée jusqu’au village.']
 },
 17:{
  simple:['Un champ de safran au bord de la source, pour voir les reflets des fleurs.','Une carpe vient de goûter un reflet.'],
  season:['Il faut un torrent pour rafraîchir la chambre nuptiale.','Des abricotiers près du torrent. On y étendra les draps.','Une vallée pour laisser sécher la literie.','La baignoire est rentrée. Le tapis poursuit son voyage.'],
  story:['Les carpes sont à l’étroit. Un nouveau village pourrait les héberger.','Qu’est-ce qui plaira aux pensionnaires de l’auberge ?','Chaque poisson a sa boutonnière.','Les carpes se sont mises en rond sous les lampions pour lire les menus.']
 },
 18:{
  simple:['Plante des abricotiers contre la vallée. Je voudrais voir le soleil entre leurs branches.','Les fruits tièdes sentent déjà le matin.'],
  season:['Quelques cèdres pour y guetter les premiers oiseaux.','Une falaise au bord des cèdres. De là, on verra le jour se lever.','Un torrent pour remplir les cafetières.','La tournée du premier matin peut commencer.'],
  story:['Il nous manque un village pour la relève de nuit.','Qu’offrir aux derniers veilleurs ?','Chacun rentre avec les premières fleurs du jour.','Le dernier lampion est resté allumé juste assez pour voir le soleil.']
 }
}
export function gorgeQuote(id,w){
 return voices[id][w.id][w.outcome==='lights'?3:w.progress]
}
