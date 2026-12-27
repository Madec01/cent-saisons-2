// Souvenirs confiés à la première rencontre, indépendants des vœux et des fins.
const notes=new Map([
 ['silverfox','« On a tenu le drap toute la soirée sous une maison presque mûre. Le renard dormait dessus. Personne n’a osé lâcher. » — Nila'],
 ['miststag','« Le cerf a traversé le pont avec moi, dans la brume. À l’école, j’ai dessiné ses sabots dans la marge pour ne pas oublier le bruit. » — Jo'],
 ['flowerhare','« Le lièvre a croqué un coin du registre. La présidente a fait voter le reste de la page avant qu’il revienne. » — Lison'],
 ['marbleseal','« Papa savait imiter le phoque. L’autre matin, depuis la plage, le phoque a imité papa. J’en ai ri jusqu’en haut du clocher. » — Maëlle'],
 ['whiteotter','« J’ai surpris la loutre en train de casser ses coquillages sur ma soupière. La soupière, elle, avait l’air de trouver ça très bien. » — Le maire de Selbrune'],
 ['puffin','« J’apprenais les signaux sur la falaise. À chaque fois que je levais les bras, un petit macareux ouvrait les ailes. » — Yuna'],
 ['tideray','« Sur le plan du lendemain, ma fille avait entouré un coin de mer. On y a attendu la raie tout un midi. Elle est passée pile dans le rond. » — Un pêcheur d’Encremer'],

])

export function memoryNote(id){
 return notes.get(id)
}
