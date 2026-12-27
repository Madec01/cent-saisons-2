import {gorgeFace} from './gorge-portraits.js'
// Les médaillons peuvent apparaître plusieurs fois dans la même page.
// Les épaules suivent le bord du cercle sans masque ni références globales.
const eye = (x,y) => `<g transform="translate(${x} ${y})">
 <ellipse rx="3.1" ry="4.3" fill="#35202a"/>
 <circle cx="-.9" cy="-1.7" r="1.1" fill="#fff9db"/>
</g>`

const braid = `<path fill="#482432" d="M25 51Q13 59 20 69Q14 74 21 81L19 88L25 92L28 82Q33 78 30 72Q36 66 31 56Z"/>
 <path fill="#834031" d="M23 55L29 65L21 62ZM20 64L28 69L22 72ZM28 72L26 80L22 76Z"/>
 <path fill="#ffb339" d="M19 79L29 81L28 85L19 83Z"/>`

const lison = `
 <circle cx="50" cy="50" r="50" fill="#92d9be"/>
 <path fill="#5bb394" d="M12 80Q2 71 4 54Q19 60 17 74Q16 62 25 61L24 79ZM86 77Q97 66 97 51Q83 57 84 68L76 59L77 74Z"/>
 <path fill="#512535" d="M20 59Q10 22 38 13Q61 2 77 25Q86 39 78 61L62 73L32 71Z"/>
 <path fill="#f7e6be" d="M13 83.6Q24 65 50 66Q76 65 87 83.6A50 50 0 0 1 13 83.6"/>
 <path fill="#14675b" d="M30 70L38 68L40 82L58 82L60 67L68 69L67 97Q51 103 32 96Z"/>
 <path fill="#e98456" d="M41 63H60V72L50 80L41 72Z"/>
 ${braid}
 <g transform="translate(102 -2) scale(-1 1)">${braid}</g>
 <g transform="rotate(-6 50 50)">
  <ellipse cx="26" cy="51" rx="7" ry="8" fill="#ec885b"/>
  <path fill="#ffbc7f" d="M27 39L52 21L75 35L77 52Q76 68 55 73Q33 73 28 56Z"/>
  <path fill="#f59d65" d="M28 52L29 37L52 25L54 33L35 44L33 58L43 70Q31 67 28 52"/>
  <path fill="#652e2a" d="M21 46Q15 20 44 14Q76 7 80 43Q66 40 56 26Q47 40 21 46"/>
  <path fill="#9d4e31" d="M22 40Q20 21 50 15Q30 24 22 40M30 36L40 23L52 19Z"/>
  <ellipse cx="39" cy="56" rx="6" ry="3.8" fill="#f38966"/>
  <ellipse cx="71" cy="56" rx="5" ry="3.8" fill="#f38966"/>
  <path stroke="#6b3128" stroke-width="2.4" fill="none" stroke-linecap="round" d="M37 43Q41 39 46 41M62 40Q67 38 70 42"/>
  ${eye(43,49)}${eye(66,49)}
  <path fill="#d86d4e" d="M55 49L59 56L54 56Z"/>
  <path fill="#8f3636" d="M48 60Q55 62 63 59Q56 72 48 60"/>
  <path stroke="#a64b37" stroke-width="2" stroke-linecap="round" d="M37 54h.1M41 56h.1M45 54h.1M68 55h.1M72 54h.1"/>
 </g>
 <path fill="#176958" d="M33 25Q19 26 19 10Q32 13 33 25M32 30Q15 40 9 26Q21 20 32 30"/>
 <path fill="#d73857" d="M27 25Q22 12 35 13Q42 13 41 22Q51 21 47 30L41 33Q40 44 30 38L27 34Q14 37 18 27Z"/>
 <path fill="#ff90a4" d="M30 26Q24 13 34 14Q41 15 37 24Q46 18 47 27Q46 34 36 30Q40 41 30 36L29 30Q16 38 18 26Q19 18 30 26"/>
 <circle cx="33" cy="27" r="5" fill="#ffcf48"/>
 <circle cx="32" cy="26" r="2" fill="#fff1a7"/>`

const basile = `
 <circle cx="50" cy="50" r="50" fill="#ffcf56"/>
 <path fill="#eeb543" d="M7 68L18 60L34 73L25 87L15 79ZM81 76L85 66L98 59L94 68L86 81Z"/>
 <path fill="#2c6475" d="M13 83.6Q20 65 48 65Q77 64 87 83.6A50 50 0 0 1 13 83.6"/>
 <path fill="#4a8d91" d="M20 76L35 69L30 95L21 90ZM67 70L81 77L75 93L65 97Z"/>
 <path fill="#f7bc47" d="M31 70L39 66L50 85L57 66L67 70L49 96Z"/>
 <path fill="#4e2728" d="M18 45Q8 23 48 15Q87 13 82 48L74 57L23 56Z"/>
 <ellipse cx="73" cy="51" rx="9" ry="9" fill="#bd5a35"/>
 <path fill="#df874d" d="M22 32L65 26L73 46L66 68L33 76L22 57Z"/>
 <path fill="#bf5f3c" d="M22 34L67 28L72 51L63 47L60 38L22 44Z"/>
 <path fill="#66312a" d="M19 42L24 43L29 55L43 60L57 57L66 48L66 37L76 36L71 59L74 65L69 66L65 77L52 84L45 88L27 78L20 65L22 62Z"/>
 <path fill="#99442a" d="M22 52L32 62L29 72ZM32 71L45 80L42 84ZM60 71L68 58L65 71L56 80Z"/>
 <path stroke="#592726" stroke-width="3.7" fill="none" stroke-linecap="round" d="M25 43Q29 40 35 41M48 41Q54 37 60 40"/>
 ${eye(31,48)}${eye(54,47)}
 <path fill="#a64028" d="M44 56Q32 52 24 63Q35 67 44 60Q53 68 64 60Q55 52 44 56"/>
 <path fill="#f99c5a" d="M40 48Q40 53 36 54Q36 61 46 57L47 53Z"/>
 <path fill="#fff0d6" d="M37 64Q44 66 52 63Q46 74 37 64"/>
 <g transform="rotate(-5 50 30)">
  <path fill="#af6027" d="M4 35Q44 5 96 35Q98 43 77 43L69 36L23 38Q6 46 4 35"/>
  <path fill="#f4a630" d="M21 29L27 13L38 7L52 10L63 8L72 14L78 29Z"/>
  <path fill="#ffdc76" d="M24 24L28 13L38 7L52 10L59 22Z"/>
  <path fill="#166958" d="M22 24Q50 18 76 23L79 32L19 32Z"/>
  <path fill="#ffe397" d="M4 35Q45 18 96 35L94 39Q49 29 6 40Z"/>
  <path fill="#ae7031" d="M12 36L19 32L17 36ZM57 31L61 28L65 32ZM69 32L73 30L76 33Z"/>
  <path stroke="#723923" stroke-width="1.8" d="M65 27L78 11"/>
  <path fill="#c36b21" d="M71 20L69 10L74 14L75 10L81 9L79 16L74 17L81 20L72 22Z"/>
 </g>`

const alba = `
 <circle cx="50" cy="50" r="50" fill="#414683"/>
 <path fill="none" stroke="#f8c56d" stroke-width="1.5" d="M6 27Q18 40 43 32M60 26Q81 34 93 24"/>
 <path fill="#ffd967" d="M10 31L17 34L11 42ZM83 29L90 26L89 37Z"/>
 <path fill="#ff8f7e" d="M20 34L27 35L24 43ZM73 29L80 28L77 37Z"/>
 <path fill="#ffe09b" d="M89 46L91 51L95 53L91 55L89 60L87 55L83 53L87 51ZM11 52L12 56L16 57L12 59L11 64L9 59L6 57L9 56Z"/>
 <circle cx="54" cy="19" r="16" fill="#c3c4d5"/>
 <path fill="#fff1d2" d="M40 17Q48 -2 65 9Q51 6 40 17"/>
 <path fill="#793855" d="M13 83.6Q22 69 49 67Q78 66 87 83.6A50 50 0 0 1 13 83.6"/>
 <path fill="#e34d45" d="M25 73L28 65L64 63L75 71L62 93L40 98.98L39 89Z"/>
 <path fill="#ff8556" d="M29 70L39 73L68 88L71.5 95.14A50 50 0 0 1 53 99.91L44 88Z"/>
 <path fill="#ffd578" d="M44 83L50 85L51 91L46 90ZM57 90L62 93L61 97L56 95Z"/>
 <path fill="#aaaec5" d="M24 62Q9 59 20 42Q16 13 49 14Q84 11 82 44Q91 62 72 66Z"/>
 <path fill="#c26b48" d="M25 42Q53 10 76 42L77 60L68 73L51 79L34 73L25 62Z"/>
 <path fill="#e18a5c" d="M29 40L46 26L66 31L71 59L63 71L51 75L35 69L29 57Z"/>
 <path fill="#fff1d9" d="M23 51Q9 16 53 14Q87 10 79 53Q59 44 55 26Q43 44 23 51"/>
 <path fill="#cbcede" d="M22 41Q26 19 52 18L32 28ZM59 19L74 27L79 42Z"/>
 <path fill="none" stroke="#ffedd1" stroke-width="3" stroke-linecap="round" d="M31 47Q35 42 43 44M57 44Q63 42 69 46"/>
 <ellipse cx="34" cy="61" rx="8" ry="5" fill="#d45c48"/>
 <ellipse cx="67" cy="61" rx="8" ry="5" fill="#d45c48"/>
 <g fill="none" stroke="#462535" stroke-width="2.2">
  <circle cx="38" cy="54" r="10.2"/><circle cx="63" cy="54" r="10.2"/>
  <path d="M48 53Q51 50 53 53M28 53L23 50M73 53L78 50"/>
 </g>
 ${eye(39,54)}${eye(62,54)}
 <path fill="#ad513b" d="M50 54L55 61L49 61Z"/>
 <path fill="none" stroke="#82283a" stroke-width="2.6" stroke-linecap="round" d="M43 66Q51 73 58 66"/>
 <path fill="#ffd569" d="M23 54L27 62L23 68L19 62ZM79 55L83 62L79 68L75 62Z"/>`

// Les trois voyageurs des Hautes-Voiles portent la même agrafe de jade.
const coat=(cloth,trim)=>`
 <path fill="${cloth}" d="M13 83.6Q24 65 50 66Q76 65 87 83.6A50 50 0 0 1 13 83.6"/>
 <path fill="#fbe8c7" d="M29 70L39 66L61 66L73 70L50 89Z"/>
 <path fill="${trim}" d="M28 71L37 67L51 81L64 67L73 70L43 99.5L33 97L45 86Z"/>
 <path fill="#f7bd4d" d="M42 84L50 77L58 84L50 92Z"/>
 <path fill="#178f7d" d="M46 84L50 80L54 84L50 89Z"/>`
const lei=`
 <circle cx="50" cy="50" r="50" fill="#ffb5a0"/>
 <path fill="#ffdfae" d="M1 43Q19 27 35 42L7 55ZM65 41Q82 32 97 36L99 45Z"/>
 <g fill="#302439">
  <circle cx="30" cy="21" r="14"/><circle cx="70" cy="21" r="14"/>
  <path d="M23 70Q5 16 48 13Q90 9 79 74Z"/>
 </g>
 ${coat('#125655','#1da599')}
 <path fill="#e07c56" d="M28 44C8 30 18 62 30 59M73 40Q91 37 78 57L71 59"/>
 <path fill="#ffbd86" d="M25 42Q28 21 51 24Q73 25 76 41L74 57Q71 70 50 74Q30 69 27 57Z"/>
 <path fill="#382536" d="M21 51Q17 15 50 14Q80 13 79 48L68 38L59 28L60 37L43 37L45 29L38 38L28 39L26 51Z"/>
 <path fill="#6a3c48" d="M22 30Q28 17 42 17L31 24L41 21ZM63 16L74 20L79 32L72 25Z"/>
 <path fill="#dc5145" d="M15 26Q33 14 48 18Q27 21 17 31ZM54 15Q73 13 84 26L81 30Q68 19 54 15"/>
 <g fill="#ff8e72"><ellipse cx="34" cy="55" rx="8" ry="5"/><ellipse cx="67" cy="55" rx="8" ry="5"/></g>
 ${eye(38,48)}${eye(62,48)}
 <path stroke="#633345" stroke-width="2.3" stroke-linecap="round" fill="none" d="M31 43Q34 40 40 42M59 42Q65 40 69 43"/>
 <path fill="#ab3545" d="M42 60L59 59Q52 72 42 60"/>
 <path fill="#ffe384" d="M71 23L73 14L78 20L87 18L83 26L87 32L78 31L74 37L71 29L63 26Z"/>
 <circle cx="76" cy="25" r="4" fill="#cc5348"/>
 <path stroke="#ffda77" stroke-width="2" d="M79 30V56"/><path fill="#e85644" d="M79 50L83 64L75 64Z"/>`
const toma=`
 <circle cx="50" cy="50" r="50" fill="#75c5be"/>
 <path fill="#d5ecd5" d="M4 61L19 41L29 59L40 55L89 47L98 59L85 79L25 80Z"/>
 ${coat('#922d37','#e46940')}
 <path fill="#352737" d="M18 45Q6 21 50 16Q89 15 81 47L76 59L25 53Z"/>
 <ellipse cx="27" cy="50" rx="8" ry="9" fill="#cc7146"/>
 <path fill="#e59859" d="M27 33L72 30L77 54Q73 73 53 73Q25 72 27 33Z"/>
 <path fill="#b95e42" d="M27 33L72 30L77 45L49 39L32 44L31 57L26 47Z"/>
 <path fill="#332939" d="M23 37L32 37L32 54Q40 65 51 63L64 62L77 51L73 69L55 82L42 75L30 65Z"/>
 <path fill="#785052" d="M32 57L41 65L41 71ZM45 69L54 75L53 79Z"/>
 ${eye(43,48)}${eye(66,48)}
 <path fill="#ffc47d" d="M54 46L60 54L50 56Z"/>
 <path fill="#412333" d="M54 58Q39 52 33 65L55 61L73 65Q69 53 54 58"/>
 <path fill="#fff1d2" d="M47 64L63 64Q55 72 47 64"/>
 <path fill="#945334" d="M4 34Q48 3 96 34Q81 42 54 39Q14 42 4 34"/>
 <path fill="#f2aa3d" d="M4 34L42 9Q49 3 55 8L96 34Q48 29 4 34"/>
 <path fill="#ffe598" d="M4 34L42 9L49 8L30 30L46 13L39 32Z"/>
 <path fill="#9d403f" d="M22 22Q51 16 77 21L85 27Q56 22 13 28Z"/>
 <path fill="#ffd46a" d="M48 13L55 20L48 26L41 20Z"/>`
const su=`
 <circle cx="50" cy="50" r="50" fill="#474171"/>
 <circle cx="34" cy="29" r="23" fill="#ffd57c"/>
 <g fill="#fff1ca"><path d="M13 53L16 60L22 62L16 65L13 72L10 65L4 62L10 60ZM89 36L91 41L96 44L91 46L89 51L87 46L83 44L87 41Z"/></g>
 <path fill="#312638" d="M20 74Q7 19 47 15Q90 9 82 73Z"/>
 <circle cx="59" cy="17" r="14" fill="#382737"/>
 ${coat('#424c73','#828dbb')}
 <path fill="#e19064" d="M27 38L50 24L74 37L72 57Q70 68 48 74Q29 68 26 54Z"/>
 <path fill="#312638" d="M21 53Q14 18 47 15Q82 9 78 49Q57 40 55 23Q44 41 22 45Z"/>
 <path fill="#797083" d="M27 36Q30 21 51 18L34 30L44 25ZM59 19L72 24L77 37Z"/>
 <path stroke="#f4ba50" stroke-width="3" stroke-linecap="round" d="M46 21L79 12"/>
 <path fill="#ee5c52" d="M68 19L73 10L78 16L85 16L81 22L83 29L75 26L70 30L69 23L63 23Z"/>
 <circle cx="74" cy="20" r="3" fill="#ffe6aa"/>
 <path fill="#ffce6b" d="M77 50L82 61L77 68L73 62ZM24 50L27 61L23 68L19 62Z"/>
 <g fill="#d96b54"><ellipse cx="34" cy="56" rx="8" ry="5"/><ellipse cx="64" cy="56" rx="8" ry="5"/></g>
 <path fill="none" stroke="#432133" stroke-linecap="round" stroke-width="3" d="M30 50Q36 43 41 49M54 49Q60 43 66 50"/>
 <path fill="none" stroke="#912847" stroke-linecap="round" stroke-width="2.6" d="M41 62Q48 69 55 61"/>`
const windPortraits={simple:lei,season:toma,story:su}

export function portrait(id,island){
 const drawing = island>=13 ? gorgeFace(id) : island>=8 ? windPortraits[id] : id==='story' ? alba : id==='season' ? basile : lison
 return `<svg xmlns="http://www.w3.org/2000/svg" class="wish-portrait" viewBox="0 0 100 100" aria-hidden="true">${drawing}</svg>`
}
