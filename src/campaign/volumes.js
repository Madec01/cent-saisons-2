import {gorgeTales} from './gorge-tales.js'
import {windTales} from './wind-tales.js'
import {title,pages,objects,endings,secret} from './brindelune.js'
import {coastal} from './coastal-tales.js'
import {contes} from './contes.js'
import {encremer} from './encremer.js'

// Les identifiants de campagne restent stables même si une île change de nom.
export const volumes={
 ...gorgeTales,
 ...windTales,
 1:{title,pages,objects,endings,secret,cover:'house',hero:'Nila',action:'Poser la maison',
  monument:'La maison aux volets bleus',short:'la maison',
  layouts:[[2,2],[1,10],[0,4,4]],places:['Entre deux hameaux','Entre forêt et verger','Dans l’eau au pied du mont']},
 2:{...contes[2],cover:'beacon',hero:'Sève',action:'Poser la tour',short:'la tour',
  monument:'La tour à feu',effect:'À la nuit tombée, la tour balaie la mer de sa lumière et guide les barques.',
  patterns:[['water','rock'],['forest','hamlet'],['marsh','water']],
  layouts:[[4,0],[1,2],[7,4]],places:['Au pied du mont','À la lisière du hameau','Entre marais et eau']},
 3:{...contes[3],cover:'mill',hero:'Lison',action:'Poser le moulin',short:'le moulin',
  monument:'Le moulin des oies',effect:'Le vent entraîne les ailes et emporte les pétales du jardin. Sous la pluie, le moulin tourne plus vite.',
  patterns:[['forest','ruins'],['sand','water'],['orchard','hamlet']],
  layouts:[[1,12],[9,4],[10,2]],places:['Dans le bois près des ruines','Au bord de la plage','Au verger du hameau']},
 4:{...contes[4],cover:'chime',hero:'Maëlle',action:'Poser le carillon',short:'le carillon',
  monument:'Le carillon des brumes',effect:'La brume et la pluie font danser les cloches. La nuit, le bronze luit doucement.',
  patterns:[['sand','rock'],['water','hamlet'],['marsh','marsh']],
  layouts:[[9,0],[4,2],[7,7]],places:['Au pied de la falaise','Au bord du hameau','Entre deux marais']},
 5:{...coastal[5],cover:'crabTower',hero:'Roz',action:'Poser la girouette',short:'la girouette',
  monument:'La girouette de Monsieur Pince',effect:'Le crabe cherche le vent au-dessus de la saline. Ses pinces saluent les passants.',
  patterns:[['sand','marsh'],['orchard','hamlet'],['field','water']],
  layouts:[[9,7],[10,2],[5,4]],places:['Sur la grève du marais','Au verger du village','Dans le champ irrigué']},
 6:{...coastal[6],cover:'signal',hero:'Yuna',action:'Poser le sémaphore',short:'le sémaphore',
  monument:'Le sémaphore des nuages',effect:'Les bras du sémaphore guident les équipages. À la nuit tombée, deux feux prennent le relais.',
  patterns:[['meadow','forest'],['water','rock'],['sand','hamlet']],
  layouts:[[3,1],[4,0],[9,2]],places:['Dans la prairie sous les pins','Au pied de la montagne','Sur la plage du hameau']},
 7:{...encremer,cover:'orrery',hero:'Iris',action:'Poser la presse',short:'la presse',
  monument:'La presse des marées',effect:'Une lune de cuivre tourne au-dessus de la presse. À la nuit tombée, les étoiles de son cadran s’allument.',
  patterns:[['water','forest'],['field','hamlet'],['sand','rock']],
  layouts:[[4,1],[5,2],[9,0]],places:['Sous les pins au bord de l’eau','Dans le champ du hameau','Au pied du cap sur la plage']}
}
