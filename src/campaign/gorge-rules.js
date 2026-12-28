export const gorgeStars=[
 [90,140,200],[160,230,340],[62,98,145],[180,270,375],[155,245,379],[200,290,415]
]
const highest=(values,score)=>Math.max(0,...values.map(score))
export const gorgeGoals=[
 ['Le chant du défilé','Relie 4 torrents. Leur cours doit longer 3 falaises différentes.',7,
  'Au pied d’une falaise trouée comme une flûte, le courant joue déjà sa première note.',
  ({groups,count})=>highest(groups('water'),({area,rim})=>Math.min(4,area.length)+Math.min(3,count(rim,'rock')))],
 ['Le mur de feuilles','Relie 4 cédraies. Cette haie doit protéger 3 terres d’abricotiers voisines.',7,
  'Les abricots arrivent encore verts sur le pont du bateau. Qui va les abriter du vent ?',
  ({groups,count})=>highest(groups('forest'),({area,rim})=>Math.min(4,area.length)+Math.min(3,count(rim,'orchard')))],
 ['Les pas dans le sable','Aménage 3 grèves qui touchent chacune la mer et une source.',3,
  'Sur le grès tendre, des empreintes d’enfants mènent de la mer à de petites flaques d’eau douce.',
  ({all,coast,beside})=>all('sand').filter(t=>coast(t)&&beside(t,'marsh')).length],
 ['Les deux rives','Sépare 2 groupes de villages. Chacun doit réunir au moins 2 villages et toucher un torrent.',6,
  'Entre deux promontoires, il reste juste assez de place pour un village à l’abri des crues.',
  ({groups,count})=>groups('hamlet').map(({area,rim})=>Math.min(2,area.length)+Number(count(rim,'water')>0)).sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0)],
 ['Les trois fontaines','Alimente 3 champs de safran. Chacun doit toucher une source et un torrent.',3,
  'Une buée monte des pierres avant le jour. Au fond du vallon, la terre est encore humide.',
  ({all,beside})=>all('field').filter(t=>beside(t,'marsh','water')).length],
 ['La fenêtre du levant','Entoure un village de 3 falaises et de 2 vallées fleuries.',5,
  'La lumière entre ici par une seule brèche. Elle effleure les prés avant d’éclairer les toits.',
  ({all,adjacent,count})=>highest(all('hamlet'),t=>Math.min(3,count(adjacent(t),'rock'))+Math.min(2,count(adjacent(t),'meadow')))]
]
export const gorgeCourses=[
 {name:'Rochebrune',theme:'Les échos de pierre',lessons:[
  [2,'Les pierres des Gorges','Les mots dorés du Livre indiquent les terres à rapprocher. Les pierres s’y ajoutent toutes seules.','storyButton'],
  [8,'Trois échos','Retrouve les trois pierres dans le Livre. Une fois leurs échos remis dans l’ordre, choisis une rive pour ton orgue.','storyButton','legend']
 ]},
 {name:'Sureauvent',theme:'La maturation',lessons:[
  [0,'Une graine à garder','Essaie de garder la cédraie en réserve jusqu’à l’été. Elle deviendra une forêt ancienne et vaudra 4 points de plus à la pose.','pocket'],
  [13,'Dans la cosse','En été, le safran peut mûrir dans la cosse. Dépose-le dès que tu en reçois. Touche la branche pour revoir la règle.','branch','ripe']
 ],extra:[
  ['Au changement de saison','Au printemps, garde une cédraie. En été, du safran. En automne, des abricotiers. Une graine mûre garde son bonus jusqu’à la pose.']
 ]},
 {name:'Sablune',theme:'L’accès à la mer',lessons:[
  [5,'Les pas dans le sable','Pour le défi des grèves, garde un côté ouvert sur la mer. Touche le score pour vérifier le décompte.','stats']
 ]},
 {name:'Hautefaille',theme:'D’une rive à l’autre',lessons:[
  [3,'Deux villages ou un seul ?','Deux groupes qui se touchent se rejoignent. Pour le défi des deux rives, glisse un torrent entre eux.','stats']
 ]},
 {name:'Sorgeline',theme:'Les résurgences',lessons:[
  [5,'L’eau du safran','Un champ de safran entre source et torrent avance le défi. Une source posée contre un champ et un torrent vaut 4 points.','stats']
 ]},
 {name:'Aubecreuse',theme:'Le premier rayon',lessons:[
  [3,'Les Géants','À Sorgeline, tu as reçu une graine. Sur la carte, choisis une île restaurée puis « Faire grandir ». Essaie les Géants sur une forêt au bord de l’eau.'],
  [8,'Une place au soleil','Chaque vallée posée contre une falaise et un village rapporte 4 points de lumière. Le détail de la pose te les montre avant de semer.','tray']
 ]}
]
