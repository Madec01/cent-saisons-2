import {awakened} from './locks.js'
import {letters} from './letters.js'
import {neighbors,key} from '../game/hex.js'

// Les pages sont communes aux trois chemins. Les objets apportent des
// scènes facultatives, y compris si on les trouve dans un ordre différent.
export const title='La maison qui ne voulait pas dormir'
export const pages=[
 {at:0,name:'Une maison trop tôt',text:[
  'À Brindelune, les maisons poussaient dans les arbres. On savait qu’elles étaient mûres quand la sonnette tintait toute seule. Il fallait alors tenir un grand drap sous la branche et se méfier de la cave, qui tombait toujours un peu après.',
  'Les nuits où une maison se dégourdissait les pattes, le facteur se levait une heure plus tôt. Il fallait retrouver la fugueuse avant que le pain refroidisse dans sa boîte aux lettres.',
  'Nila, onze ans, faisait les ourlets des draps de récolte. Elle était la seule à coudre une poche à chaque coin. Pour les clés, disait-elle. En vérité, c’était pour les miettes de gâteau.',
  'Cette année-là, bien avant la récolte, un bruit de vaisselle cassée la tira du lit. Une maison aux volets bleus venait de choir dans son jardin.',
  'Elle se dressa sur quatre petites pattes en bois, secoua ses rideaux et partit au galop. Nila enfila une botte. Le temps de trouver l’autre, la maison aurait été loin.',
  'Au détour du chemin, elle entendit un « atchoum » minuscule. Le bruit venait de la placette **entre deux hameaux voisins**. Quelque chose avait dû tomber de la poche de la maison. Car les maisons, elles aussi, ont des poches.'
 ]},
 {at:6,name:'Le quatrième pas',text:[
  'Au matin, Nila et les voisins la retrouvèrent sur le toit du fournil. Le boulanger, qui dormait juste dessous, avait passé la nuit à rêver qu’on lui marchait sur la tête.',
  'On offrit à la maison un terrain, une famille et même un numéro en émail. La maison recracha le numéro par la boîte aux lettres.',
  '« Tu pourrais au moins dire merci », souffla Nila.',
  'Toc, toc, toc… Puis un grand silence. En redescendant du toit, la maison boitait. À sa patte arrière, une écharde brillait. Nila la retira avec ses dents. C’était un minuscule croissant de lune.',
  'La maison fit quatre pas bien nets. Au quatrième, sa porte s’ouvrit.',
  'Une plume noire tomba sur le paillasson. Un merle venait de filer, un petit carré bleu dans le bec. Nila savait où chercher son nid. Toujours à la lisière, **là où la forêt touche le verger**.'
 ]},
 {at:12,name:'La pièce de trop',text:[
  'Au rez-de-chaussée, il y avait une table pour deux. À l’étage, une chambre pour une. Au-dessus du grenier, là où le toit aurait dû s’arrêter, il y avait une gare.',
  'Un quai de bois long comme un dimanche. Une pendule à treize heures. Sur le banc, une écharpe tricotée à moitié dont les aiguilles, de temps en temps, faisaient toutes seules une maille.',
  'Nila tira sur la corde de la cloche. Très loin au-dessus de l’île, un petit point de lumière cligna deux fois.',
  '« Quelqu’un t’attend là-haut ? »',
  'Le parquet se mit à trembler. Nila crut d’abord que la maison allait repartir. Puis elle sentit sous sa chaussette le long sanglot d’une poutre.',
  'Du quai, elle aperçut un reflet doré. Sa grand-mère disait que le ciel semait parfois des étoiles **là où deux étendues d’eau se rejoignent au pied d’une montagne**. « Si tu en trouves une, garde-la au chaud. »'
 ]},
 {at:18,name:'Le billet du retour',text:[
  'À l’automne, le vent chassa une feuille de cuivre de la gouttière. Nila lut, à l’envers, en la tenant contre le jour.',
  '« Ligne de nuit. Voyageuse : une étoile. Destination : Brindelune. Retour au premier dégel. Bagage autorisé : un vœu. »',
  'L’hiver dernier, Nila avait justement confié un vœu à une étoile. Depuis que sa grande sœur était partie apprendre à bâtir des bateaux, sa chambre sonnait creux. Elle avait souhaité une amie qui resterait toujours.',
  'Elle se souvenait à présent de la lumière qui avait filé droit dans la branche du jardin.',
  '« C’est moi qui t’ai fait tomber ? »',
  'La maison lui posa une marche sur le pied. Tout doucement.'
 ]},
 {at:24,name:'Une place sur le quai',text:[
  'La dernière nuit de gel, Nila apporta le plus beau de ses draps. Aux quatre coins, elle avait cousu quatre poches assez grandes pour des pieds de maison.',
  '« Je reprends mon vœu. Tu peux rentrer. »',
  'Rien. La pendule de la gare avançait, mais le quai ne menait toujours nulle part.',
  'Nila prit son dé à coudre et frappa quatre coups sur la rambarde. Quatre petites lumières lui répondirent au ras du sol. De là, elles filèrent à travers l’île, en suivant les contours que tu lui avais donnés.',
  'La maison plia ses pattes pour laisser monter Nila. Cette fois, la fillette avait pris ses deux bottes.'
 ]}
]
export const objects=[
 {id:'key',name:'La clé qui éternue',rule:'Relie deux hameaux par un côté. Celui du départ compte.',hint:'Deux portes assez proches pour se dire bonjour.',text:[
  'Entre deux hameaux, Nila entendit un « atchoum » sortir d’une serrure. La petite clé avait le rhume des foins. Une vraie misère, pour une clé de campagne.',
  'Elle éternuait aussi à proximité des portes invisibles. En faisant le tour de sa chambre, Nila en compta six. Par prudence, elle laissa fermée celle qui sentait le requin.'
 ]},
 {id:'shutter',name:'Le volet bleu miniature',rule:'Place une forêt contre le verger.',hint:'Le bois bleu se cache là où les pommes tombent sur la mousse.',text:[
  'Un merle avait fait de ce volet la porte de son nid. Nila lui proposa en échange le couvercle de sa boîte à boutons. Le merle exigea deux boutons de plus.',
  'À travers la petite découpe en étoile, on voyait la dernière chose que le cœur avait eu du mal à quitter. Nila y vit sa sœur sur le ponton, juste avant qu’elle ne lâche sa main.'
 ]},
 {id:'seed',name:'La graine d’étoile',rule:'Relie au moins deux tuiles d’eau. L’une d’elles doit toucher une montagne.',hint:'Une montagne se mire dans une eau assez longue pour deux reflets.',text:[
  'Au pied de la roche, un grain d’or remontait le courant. Nila le recueillit au creux de son dé. Il y faisait si chaud qu’elle put y réchauffer ses doigts un à un.',
  'Sur la coque, en lettres minuscules, elle lut une consigne de jardinage assez singulière. « Planter à deux. Ne jamais arroser de larmes. Les pépins de ciel détestent le sel. »'
 ]}
]
export const endings=[
 {id:'water',family:'water',label:'Eau',hint:'Réunis les eaux pour que le ciel y tienne tout entier.',name:'Le train de dessous',text:[
  'Les lumières plongèrent dans l’eau. Tout au fond, entre les étoiles du ciel renversé, une locomotive approchait. Sa fumée descendait au lieu de monter.',
  'La maison hésita sur la berge. Nila comprit pourquoi. Pour rejoindre le train dans le reflet, il fallait que quelqu’un tienne le ciel immobile.',
  'Elle étendit son drap à la surface. Les vagues se turent sous ses mains. Une patte après l’autre, la maison descendit dans sa propre image. Nila tint bon, même quand les petites cheminées disparurent.',
  '« Billets, s’il vous plaît ! » cria une carpe en uniforme. Et le train partit à travers le ciel du fond.',
  'Depuis, quand Nila a quelque chose d’important à raconter, elle s’assied au bord de l’eau, les pieds dans les étoiles. Une fenêtre bleue s’entrouvre sous ses orteils. Elle y glisse une lettre. Le lendemain, sa réponse sèche sur la berge.'
 ]},
 {id:'wood',family:'forest',label:'Forêt',hint:'Fais pousser le plus grand bois d’un seul tenant.',name:'L’escalier des branches',text:[
  'Dans le bois, les lumières s’arrêtèrent au pied du plus petit arbre. Nila l’entendit compter. « Un, deux, trois… » À quatre, il souleva la maison jusqu’aux branches de son voisin.',
  'Un à un, les arbres se passèrent les deux amies. Bientôt, Nila vit le dessous de la lune. Il était couvert de noms gravés au canif.',
  'À la dernière branche, la maison tendit une patte dans le vide. Il manquait une marche.',
  'Nila décousit les quatre poches du drap. Elle les enfila comme des chaussons aux pieds de son amie. « Maintenant, essaie. » La maison posa le pied sur le premier nuage. Il ne se déchira pas.',
  'Nila redescendit toute seule, de branche en branche. Rentrée au jardin, elle leva les yeux. Une fenêtre bleue brillait parmi les étoiles. Quatre petits chaussons séchaient sur le fil.'
 ]},
 {id:'village',family:'hamlet',label:'Hameau',hint:'Rassemble les toits. En terres dispersées, la maison revient aussi au village.',name:'Le treizième coup',text:[
  'Les lumières firent le tour des hameaux. Au premier coup de minuit, une porte s’ouvrit. Au deuxième, une autre. À douze, toute l’île était dehors en chemise de nuit.',
  'La pendule du quai sonna un treizième coup. Et les habitants virent, dans chaque embrasure, une étoile qui attendait avec sa valise.',
  '« Ah, tout de même », dit la plus vieille. « Voilà des mois qu’on cherche où descend cette ligne. »',
  'La petite maison n’était pas la dernière voyageuse. Elle était la première gare entre ici et là-haut. Il lui fallait une adresse. Le boulanger ressortit de sa poche le numéro en émail. Cette fois, elle le garda.',
  'Le premier train emporta la maison à l’aube. Le soir, elle rentra avec une famille d’étoiles et trois minutes de retard. Nila avait préparé quatre bols de soupe. Il en fallut vingt-sept.'
 ]}
]
export const secret={id:'secret',name:'Le point de reprise',text:[
 'Au dos du volet, Nila trouva une serrure. La clé éternua si fort qu’elle s’ouvrit toute seule. Dans le bois creux dormait l’autre moitié de la graine.',
 'Une main passa par l’ouverture. Une main avec un petit trait blanc au pouce, souvenir d’un tout premier bateau taillé au couteau.',
 '« Tu as mis le temps, petite sœur. »',
 'De l’autre côté du volet, dans un chantier naval à trois mers de là, sa sœur tenait l’autre battant. Elles plantèrent chacune une moitié de graine. Entre les deux poussa un fil de lumière.',
 'À chaque bout, une aiguille se mit à tricoter. Sur le banc de la gare, l’écharpe avançait enfin par les deux bouts.',
 'Nila sut alors ce qu’elle allait coudre dans les poches des prochains draps. Une adresse, pour savoir où écrire.'
]}

const adjacent=(board,t,f)=>neighbors(t.q,t.r).some(([q,r])=>board.get(q,r)?.family===f)
// L’ordre de pose est conservé dans la Map, y compris à la reprise.
// La clé reste sur le hameau qui a formé la première paire.
function firstPair(board){
 const seen=new Set()
 for(const t of board.tiles.values()){
  if(t.family!=='hamlet')continue
  if(neighbors(t.q,t.r).some(([q,r])=>seen.has(key(q,r))))return t
  seen.add(key(t.q,t.r))
 }
}
export function landscape(board,choices=endings,patterns){
 const groups=choices.map(e=>board.regions(e.family))
 const sizes=groups.map(list=>Math.max(0,...list.map(r=>r.size)))
 const best=Math.max(...sizes)
 // À égalité, les eaux passent avant les bois, puis les toits.
 const path=best<2?2:sizes.indexOf(best)
 const tiles=[...board.tiles.values()]
 if(patterns){
  // L’objet flotte sur la première tuile du couple qui répond à l’indice.
  const sites=patterns.map(([a,b])=>tiles.find(t=>t.family===a&&adjacent(board,t,b)))
  return {sizes,path,sites}
 }
 const orchard=tiles.find(t=>t.family==='orchard'&&adjacent(board,t,'forest'))
 // La même tuile d’eau doit toucher une deuxième eau et une montagne.
 const spring=tiles.find(t=>t.family==='water'&&adjacent(board,t,'water')&&adjacent(board,t,'rock'))
 return {sizes,path,sites:[firstPair(board),orchard,spring]}
}
const original={pages,objects,endings}
export function tale(game,finished,{pages,objects,endings,patterns}=original){
 const n=game.placements,view=landscape(game.board,endings,patterns)
 const items=objects.flatMap((o,i)=>{
  const t=view.sites[i]
  return t?[{id:o.id,q:t.q,r:t.r}]:[]
 })
 return {...view,items,count:pages.filter(p=>n>=p.at).length,ending:finished?endings[view.path]:null}
}
export const emptyBook=()=>({count:0,items:[],ends:[],read:[]})
export function checkedPicks(picked,state){
 if(picked===undefined)return []
 if(!Array.isArray(picked)||new Set(picked).size!==picked.length||picked.some(id=>!state.items.some(o=>o.id===id)))throw Error('Collecte invalide')
 return [...picked]
}
export function readBook(book,{pages,objects,endings,patterns}=original){
 if(book===undefined)return emptyBook()
 const valid=(ids,list)=>Array.isArray(ids)&&ids.length<=list.length&&new Set(ids).size===ids.length&&ids.every(id=>list.some(o=>o.id===id))
 if(!Number.isInteger(book?.count)||book.count<0||book.count>pages.length||!valid(book.items,objects)||!valid(book.ends,endings)||
 (book.ends.length&&book.count!==pages.length)||(!book.count&&book.items.length)||!patterns&&objects.some((o,i)=>book.items.includes(o.id)&&book.count<i+1))throw Error('Livre invalide')
 const read=book.read===undefined?[]:book.read
 if(!Array.isArray(read)||new Set(read).size!==read.length||read.some(i=>!Number.isInteger(i)||i<0||i>=book.count))throw Error('Lecture invalide')
 const out={count:book.count,items:[...book.items],ends:[...book.ends],read:[...read]}
 if(['clue0','clue1','clue2','simple','season','story'].includes(book.thread))out.thread=book.thread
 if(book.mail!==undefined){
  if(patterns||book.items.length!==objects.length||!valid(book.mail,letters))throw Error('Courrier de Brindelune invalide')
  out.mail=[...book.mail]
 }
 return out
}
export function remember(book,state,picked=[]){
 book.count=Math.max(book.count,state.count)
 for(const o of state.items)if((state.ending||picked.includes(o.id))&&!book.items.includes(o.id))book.items.push(o.id)
 if(state.ending&&!book.ends.includes(state.ending.id))book.ends.push(state.ending.id)
}
export const hasSecret=b=>b.items.length===objects.length&&awakened(b)&&b.ends.length>0
export const complete=b=>hasSecret(b)&&b.ends.length===endings.length
