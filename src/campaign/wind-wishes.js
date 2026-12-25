import {highSails} from '../data/high-sails.js'

// Trois compagnons traversent les cinq îles. Leï tient une jardinière
// sur le bateau, Toma ravitaille les villages, Su organise les veillées.
export const windCast={simple:'Leï',season:'Toma',story:'Su'}
export const windRewards={simple:'La jardinière de Leï',season:'La charrette de Toma'}
const names={
 meadow:'Une prairie de hautes herbes',forest:'Une bambouseraie',field:'Une rizière en terrasses',
 hamlet:'Un village suspendu',water:'Un bassin de montagne',marsh:'Un étang aux lotus',
 orchard:'Un bosquet de cerisiers',rock:'Un pic de jade'
}
export function windSteps(id,wish){
 const {pair,crop}=highSails[id]
 const near=(a,b)=>names[a]+' contre '+names[b].toLowerCase()
 if(wish==='simple')return [near(...pair)]
 if(wish==='season')return [names[crop[0]],near(crop[1],crop[0]),names[crop[2]]]
}
const voices={
 8:{
  simple:['Un cerisier sous les fenêtres, pour que les enfants postent leurs lettres sans sortir du lit.','Déjà trois lettres dans les branches !'],
  season:['Je voudrais du bambou pour monter un atelier de papier.','Au prochain changement de saison, il faudra faire tremper les fibres près des bambous.','Une prairie pour étendre les feuilles et les laisser sécher au vent.','Lin a commandé du papier pour les cent prochaines années.'],
  story:['Bâtissons un deuxième village pour les facteurs du ciel.','Comment leur signaler la piste ?','Les fleurs dessinent une grande flèche !','Les facteurs se posent à la lueur des lampions.']
 },
 9:{
  simple:['Il nous faut des bambous au pied du pic. Les racines retiendront la pente.','Les chèvres ont retrouvé le chemin du col.'],
  season:['D’abord, trouvons une montagne pour observer le glacier.','Du bambou au pied du pic, pour fabriquer des perches !','De l’eau pour la montée. Les gourdes sont vides.','Les apprentis sont équipés. Ils m’ont même laissé une gourde.'],
  story:['Il nous faut un autre village pour les familles des grimpeurs.','Les enfants reviennent. Des fleurs ou des lampions ?','Chaque enfant est rentré avec une couronne plus grande que sa tête.','Du fond de la vallée, on aperçoit les lampions du col.']
 },
 10:{
  simple:['Un étang aux lotus près des maisons. J’aime écouter penser les grenouilles.','Elles pensent toutes à la même mouche.'],
  season:['Trouve-moi une prairie à l’écart du bruit.','Des cerisiers en bordure, pour faire la sieste à l’ombre.','Un village de plus ! Quelqu’un doit bien savoir préparer une tarte.','Même dans mon sommeil, je sens l’odeur de la pâte chaude.'],
  story:['Fondons un autre village, le temps que les esprits se calment.','On vote à main levée. Fleurs ou lampions ?','À l’unanimité, les fleurs sont offertes à Mado.','Les lucioles protestent contre la concurrence.']
 },
 11:{
  simple:['Je voudrais un champ de riz dans lequel se reflète le bassin tout proche.','Chaque petite pousse a son double dans l’eau.'],
  season:['Commençons par les cerisiers de Sana.','Une prairie au bord du bosquet, pour les abeilles d’été.','Du riz pour les gâteaux de l’automne.','Le garde-manger de Noé est plein pour l’hiver.'],
  story:['Le facteur a besoin d’un relais. Aidons-le à trouver un second village.','Comment le remercier de ces trente années de courrier ?','Nous avons glissé une fleur dans chaque enveloppe.','Chaque lampion éclaire un pas sur le chemin de sa tournée.']
 },
 12:{
  simple:['J’aimerais un bassin au bord des lotus pour y faire flotter mes grues de papier.','Si tu regardes bien, les ailes ont gardé les plis de mes lettres.'],
  season:['Cherchons un étang pour récolter des tiges de lotus.','Avec du bambou au bord de l’étang, je pourrai monter les cadres.','Un pic de jade pour guetter le vent qui soulèvera nos cerfs-volants.','Tu les vois ? Chaque cerf-volant emporte une page.'],
  story:['Qui va accueillir les lecteurs ? Il nous faut un deuxième village.','Où lirons-nous ce soir ?','Chacun a choisi une fleur pour marquer sa page.','Sous les lampions, les enfants lisent aux grands.']
 }
}
export function windQuote(id,w){
 return voices[id][w.id][w.outcome==='lights'?3:w.progress]
}
