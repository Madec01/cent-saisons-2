// Souvenirs confiés à la première rencontre, indépendants des vœux et des fins.
const notes=new Map([
 ['silverfox','« On a tenu le drap toute la soirée sous une maison presque mûre. Le renard dormait dessus. Personne n’a osé lâcher. » — Nila'],
 ['miststag','« Le cerf a traversé le pont avec moi, dans la brume. À l’école, j’ai dessiné ses sabots dans la marge pour ne pas oublier le bruit. » — Jo'],
 ['flowerhare','« Le lièvre a croqué un coin du registre. La présidente a fait voter le reste de la page avant qu’il revienne. » — Lison'],
 ['marbleseal','« Papa savait imiter le phoque. L’autre matin, depuis la plage, le phoque a imité papa. J’en ai ri jusqu’en haut du clocher. » — Maëlle'],
 ['whiteotter','« J’ai surpris la loutre en train de casser ses coquillages sur ma soupière. La soupière, elle, avait l’air de trouver ça très bien. » — Le maire de Selbrune'],
 ['puffin','« J’apprenais les signaux sur la falaise. À chaque fois que je levais les bras, un petit macareux ouvrait les ailes. » — Yuna'],
 ['tideray','« Sur le plan du lendemain, ma fille avait entouré un coin de mer. On y a attendu la raie tout un midi. Elle est passée pile dans le rond. » — Un pêcheur d’Encremer'],
 // HORS DEMO
 ['goldcrane','« Mamie tenait le bec en papier, moi les deux ailes. On a dû déplier notre lettre six fois avant qu’elle ressemble à la grue du bassin. » — Lin'],
 ['redpanda','« Le panda s’était endormi sur la corde de rappel. Pour une fois, les neuf apprentis ont choisi de redescendre à pied. » — Jori'],
 ['sika','« Dans les lotus, le cerf a pensé à sa mère. J’ai reconnu l’odeur de la mienne. » — Mado'],
 ['jadebird','« Je laisse à Noé les plumes du faisan dans une tasse. Cet hiver il m’en a fait un pinceau. Voici mon premier mot avec. » — Sana'],
 ['snowleopard','« Un soir de neige, le léopard s’est couché contre la vitre de la bibliothèque. J’ai tourné le livre pour qu’il voie les images. » — Élio'],
 ['ibex','« Hier, j’ai sifflé pour le bouquetin. Ce matin, la falaise a sifflé à ma place. Il m’a cherchée longtemps. » — Isa'],
 ['griffon','« J’ai débouché un pot de vent sous la falaise. Le vautour a pris deux étages d’un coup. Sur l’étiquette, j’avais écrit “brise légère”. » — Berthe'],
 ['fennec','« Un soir, le fennec a déterré mon noyau de marelle. Je me souviens encore du sable froid sur mes genoux quand on a creusé ensemble. » — Nour'],
 ['cedarlynx','« Mon fils a fait ses premiers pas pour voir le lynx par la fenêtre. La tasse que j’ai lâchée en le voyant marcher a fait fuir la bête. » — Olan'],
 ['springsalamander','« À minuit, j’ai trouvé la salamandre sous le savon. Depuis, à l’auberge, on frappe aussi avant d’ouvrir la boîte. » — Solal'],
 ['sunriseeagle','« La première fois que l’aigle a caché le soleil, j’ai eu peur pour neuf ans. Puis la lumière est revenue entre ses plumes. » — Anou']
 // FIN HORS DEMO
])

export function memoryNote(id){
 return notes.get(id)
}
