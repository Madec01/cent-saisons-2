// Médaillons des trois habitants du défilé. Le fermoir reprend les trois
// marques gravées sur les pierres, même au format des rappels de vœux.
const mantle=(cloth,trim)=>`
 <path fill="${cloth}" d="M12 82.5Q29 62 50 66Q72 64 88 82.5A50 50 0 0 1 12 82.5"/>
 <path fill="${trim}" d="M23 73Q49 94 76 72L67 67Q51 76 32 68Z"/>
 <path fill="#f3c459" d="M50 75L59 83L50 92L41 83Z"/>
 <path stroke="#984a2b" stroke-width="2.6" stroke-linecap="round" d="M47 83h.1M50 80h.1M53 83h.1"/>`
const eyes=(x,y)=>[x-12,x+12].map(a=>`<ellipse cx="${a}" cy="${y}" rx="3.1" ry="4.3" fill="#362133"/><circle cx="${a-1}" cy="${y-1.6}" r="1.1" fill="#fff"/>`).join('')
const people={
 simple:`<circle cx="50" cy="50" r="50" fill="#ecac64"/>
 <path fill="#422431" d="M16 45Q14 12 38 13Q75 5 80 37L89 67Q75 84 54 74Q16 88 9 65Z"/>
 ${mantle('#287372','#fef1c2')}
 <path fill="#bf6842" d="M21 45Q20 21 51 24Q74 22 77 48Q74 75 54 76Q30 75 21 45"/>
 <path fill="#df8959" d="M30 46Q31 27 52 28Q76 30 76 49Q77 71 55 73Q30 71 30 46"/>
 <path fill="#492531" d="M15 49Q16 20 52 19Q86 22 79 58Q65 54 62 32Q39 50 20 42L24 69Z"/>
 <path fill="#aa3e34" d="M11 45Q7 17 42 13Q63 7 76 26Q33 22 11 45"/>
 <path fill="#ffda7c" d="M12 40Q34 17 72 22L67 17Q31 13 12 40M21 27L9 17L25 16L26 6L35 25"/>
 <path fill="#ffd974" d="M24 50L29 63L24 69L19 63Z"/>
 ${eyes(53,50)}
 <path stroke="#932f2c" fill="none" stroke-width="2.6" stroke-linecap="round" d="M46 63Q53 69 60 62"/>
 <path fill="#b85538" d="M52 52L57 59L51 58Z"/>
 <path stroke="#9a4e39" stroke-width="2" stroke-linecap="round" d="M32 56h1M35 59h1M39 57h1M64 58h1M69 56h1"/>`,
 season:`<circle cx="50" cy="50" r="50" fill="#91ccc1"/>
 ${mantle('#903b2c','#ffc64b')}
 <path fill="#bd764e" d="M21 31H74L83 52L65 75L29 66Z"/>
 <path fill="#eba16b" d="M25 35L65 28L70 57L56 70L26 65L21 48Z"/>
 <path fill="#563135" d="M18 45Q8 10 54 13Q88 5 79 43L68 55L63 36L24 34Z"/>
 <path fill="#266760" d="M14 37Q8 14 35 9Q76 1 85 34Q53 23 14 37"/>
 <path fill="#3c8582" d="M11 31Q56 28 76 15Q86 19 87 28Q57 37 15 38Z"/>
 <path stroke="#c7e4c7" stroke-width="2.5" fill="none" d="M13 33Q59 34 83 21"/>
 <path fill="#623032" d="M18 47L26 57Q42 47 61 57L71 39L72 61L65 77L48 84L27 76L22 65Z"/>
 <path fill="#914432" d="M26 61Q48 52 65 61L48 77L30 71Z"/>
 ${eyes(43,45)}
 <path fill="#fff0d6" d="M32 61L55 60Q47 75 32 61"/>
 <path fill="#ca7044" d="M36 55L41 46L49 54L45 57Z"/>
 <path fill="#ffcf60" d="M72 48L78 43L83 48L78 53Z"/>`,
 story:`<circle cx="50" cy="50" r="50" fill="#c59079"/>
 <path fill="#e9d8b8" d="M21 71Q7 36 23 24Q13 7 37 8Q46-2 64 10Q90 11 77 27Q94 39 75 71Z"/>
 ${mantle('#4f375a','#ef9f50')}
 <path fill="#9d503a" d="M19 48L25 30H77L80 50Q81 76 48 76Q18 73 19 48"/>
 <path fill="#b76a4b" d="M27 48L36 24H65L77 46Q74 78 46 72Q24 70 27 48"/>
 <path fill="#f6e5bb" d="M15 51Q10 19 44 14Q76 7 83 50Q52 42 45 26Q34 43 15 51"/>
 <path fill="#767184" d="M16 42Q22 26 44 21Q59 30 80 35Q69 10 38 14Q14 20 16 42"/>
 <path fill="#7f2c3b" d="M15 31Q14 11 52 16Q83 14 82 32Q51 19 15 31"/>
 <path fill="#ffcf70" d="M50 11L60 22L50 33L40 22ZM18 47L23 61L18 68L12 61ZM82 47L87 61L82 68L77 61Z"/>
 <path stroke="#ffda7d" stroke-width="2.6" fill="none" d="M25 47H74M40 43H60"/>
 <g fill="#4c3038" stroke="#ffda7d" stroke-width="2.3"><circle cx="37" cy="48" r="10"/><circle cx="63" cy="48" r="10"/></g>
 <path stroke="#fff1cd" stroke-width="2.4" stroke-linecap="round" fill="none" d="M32 47L37 42M58 47L63 42M43 64Q50 70 57 64"/>`
}
export const gorgeFace=id=>people[id]
