// La correspondance prolonge le conte sans intervenir dans ses trois fins.
export const letters=[
 {id:'post',name:'La première adresse',lines:[
  'Ma grande,',
  'J’ai cousu l’adresse de la maison dans mon drap, comme promis. Ce matin le facteur me l’a rapporté. Il faudrait, dit-il, que je brode un peu plus vite.',
  'Alors je lui ai donné mon fil et je garde l’aiguille. La nuit, il n’a qu’à suivre le fil. Le matin, je n’ai qu’à tirer dessus pour le ramener prendre son chocolat.',
  'Nila'
 ]},
 {id:'water',name:'Le pli de la rivière',families:['water','marsh'],lines:[
  'Petite sœur,',
  'Ta lettre est arrivée en bateau. Quand je dis « en bateau », c’est la lettre elle-même qui avait mis les coins de sa jupe en pointe pour traverser les trois mers.',
  'Dans un pli, il restait un peu de l’eau de ton île. Je l’ai versée dans le port. Demain, quand on mettra mon premier bateau à la mer, il aura déjà un pied chez nous.'
 ]},
 {id:'wood',name:'Le nid de rechange',families:['forest','orchard'],lines:[
  'Tu te souviens du merle qui me volait mes boutons ? Depuis que la maison est passée par les arbres, il dort dans la poche de mon manteau.',
  'Ce soir, en cherchant mon dé, j’y ai trouvé trois œufs bleus.',
  'Ne m’envoie plus de laine pour l’instant. Je vais devoir passer le printemps debout.'
 ]},
 {id:'bread',name:'La tournée des petits pains',families:['hamlet','field'],lines:[
  'Ma grande, ce matin le boulanger a accroché un sac de petits pains à la poignée de la maison. À chaque porte elle en laissait un.',
  'Il en restait un tout au fond. Elle a tourné longtemps dans le village avant de venir poser sa joue contre mon épaule.',
  'J’ai compris. J’ai ouvert la boîte aux lettres et j’ai glissé le dernier petit pain dedans. Tu l’as reçu ?'
 ]},
 {id:'echo',name:'Trois coups dans la coque',families:['rock','hill'],lines:[
  'Petite sœur, hier soir toute l’équipe a entendu frapper dans la coque. Deux coups secs, une pause, puis un tout petit coup. Le signal qu’on se faisait à travers la cloison de nos chambres.',
  'Tu dis que la maison a marché sur les hauteurs cette nuit. La prochaine fois, pose l’oreille contre la pierre.',
  'J’ai gardé le plus petit marteau du chantier.'
 ]},
 {id:'bird',name:'Le tarif du merle',lines:[
  'Un merle a déposé ta lettre dans ma soupe. Il exigeait un bouton pour le trajet, et un deuxième pour avoir attendu que je la lise.',
  'Je lui ai confié ma réponse. S’il réclame le prix du retour, montre-lui le gilet de mon contremaître. Il a payé pour toute l’année.'
 ]},
 {id:'stitch',name:'Un point de lumière',lines:[
  'Ma grande, ce matin j’ai tendu les mains devant le perron. La maison m’a donné de quoi faire une maille. Une seule.',
  'J’ai choisi le bord de ta manche. Quand il fera trop noir pour rentrer du chantier, retourne ton poignet.'
 ]},
 {id:'island',name:'Chez nous',lines:[
  'Petite sœur,',
  'Il m’a fallu étaler ton drap sur la grande cale pour le déplier en entier. Tous ces petits points, c’étaient les pas de la maison. À force de passer partout, elle avait brodé Brindelune.',
  'J’ai reconnu le chemin de l’école. Même le détour par le fournil que nous jurions de ne jamais faire.',
  'Il restait un bout de fil au large. J’y ai cousu mon bateau.',
  'Ne tire pas trop fort. Je suis dessus.'
 ]}
]
export const letter=id=>letters.find(l=>l.id===id)

export function deliver(book,id){
 const mail=book.mail??=[]
 if(mail.includes(id))return false
 mail.push(id)
 return true
}

export function travelMail(book,board,house,finished){
 const rest=house?.rest
 if(!rest)return
 deliver(book,'post')
 const visits=rest.visits||[[rest.q,rest.r]]
 for(const pair of visits){
  const family=board.get(...pair)?.family
  const story=letters.find(l=>l.families?.includes(family))
  if(story)deliver(book,story.id)
 }
 // Vérifier le jardin aussi. Une île encore en construction peut grandir.
 if(finished&&visits.length===board.tiles.size+1&&visits.some(([q,r])=>q===house.q&&r===house.r))deliver(book,'island')
}
