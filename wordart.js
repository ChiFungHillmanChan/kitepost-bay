// Original Bay Club cards in dictionary order. Show the actual word rather
// than the story token hidden there (the mailbox and its apple, for example).
function wordArt(i){
 if(i>=36&&i<41)return portrait(npcs[i-36].en,83)
 if(i===12)return townLife.fruit(1,83)
 if(i===27||i===46||i===52)return icon(({27:'map',46:'home',52:'star'})[i],81)
 if(i===50)return art('I02',81)
 const gold='#ffc448',red='#fb6a57',green='#85c755',blue='#68c6ef',white='#fff9e7',wood='#d68550',ink='#513548'
 const p=(d,c='none')=>'<path d="'+d+'" fill="'+c+'"/>'
 const ring=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const r=(x,y,w,h,c,j=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+j+'" fill="'+c+'"/>'
 const spin=(n,draw)=>Array.from({length:n},(_,i)=>'<g transform="rotate('+360*i/n+' 50 50)">'+draw+'</g>').join('')
 const leaf=p('M51 68C42 33 19 38 8 34Q12 69 51 68M51 59Q49 25 89 15Q88 55 51 59',green)
 const house=p('M13 40H87V85H13Z',white)+p('M5 42L18 17H82L95 42Z',red)+r(39,56,22,29,wood)
 const pane=r(18,52,15,17,blue)+r(67,52,15,17,blue)
 const shade=blue=>p('M8 40H92V47Q84 56 75 47Q66 56 58 47Q50 56 42 47Q34 56 25 47Q16 56 8 47Z',blue)
 const holiday=(base,hat,coat,skin,extra)=>base+r(18,63,52,26,coat,13)+p('M36 64L46 81L58 64',white)+p('M26 74V89M59 74V89')+
  r(13,18,63,50,skin,22)+hat+ring(31,45,2,ink)+ring(57,45,2,ink)+p('M39 52Q44 59 49 52')+extra
 const artAt={
  0:p('M18 89V40C18 2 82 2 82 40V89Z',red)+r(25,38,50,9,ink)+r(32,59,36,20,white)+p('M32 59L50 72L68 59'),
  1:p('M14 76V45H86V76M20 21H80L95 52H5Z',blue)+p('M32 21H44L41 52H23ZM56 21H68L77 52H59Z',white)+p('M5 52Q14 76 23 52Q32 76 41 52Q50 76 59 52Q68 76 77 52Q86 76 95 52',blue),
  2:r(17,33,9,54,ink)+r(74,33,9,54,ink)+r(10,26,80,14,wood)+r(10,41,80,14,wood)+r(5,59,90,11,gold),
  3:leaf+p('M46 46Q31 24 49 10Q67 22 53 44Z',green)+p('M48 43L44 33M52 32L49 23')+p('M50 88V56M48 63L25 47M50 56L73 33')+p('M22 67H78L72 91H28Z',wood),
  4:p('M26 18H78L92 89H68Z',wood)+r(17,14,61,76,wood)+r(24,21,47,58,'#24745f')+'<path d="M48 33H60M48 46H60M35 61H57" stroke="white"/>'+p('M29 38Q34 19 41 38Z',gold)+ring(35,48,5,red),
  5:r(10,20,80,59,red)+p('M23 20H35V79H23ZM64 20H76V79H64ZM10 40H90V52H10Z',white)+p('M18 80V87M34 80V87M50 80V87M66 80V87M82 80V87'),
  6:ring(50,18,9,wood)+ring(50,75,11,wood)+p('M13 72Q25 62 25 46C25 10 75 10 75 46Q75 62 87 72Z',gold)+p('M33 46Q33 34 44 32'),
  7:r(17,16,6,75,wood)+p('M23 23Q40 9 59 20Q72 29 88 16V56Q73 68 58 60Q37 48 23 63Z',red)+ring(53,38,10,gold),
  8:'<path d="M11 66C17 20 85 12 83 50S20 78 23 51S72 29 68 50S22 73 41 81L87 84" fill="none" stroke-width="10" stroke="'+wood+'"/><path d="M11 66C17 20 85 12 83 50S20 78 23 51S72 29 68 50S22 73 41 81L87 84" fill="none" stroke-dasharray="2 7" stroke-width="7" stroke="'+gold+'"/>',
  9:r(6,35,88,10,wood)+r(6,60,88,10,wood)+[10,41,72].map(x=>p('M'+x+' 83V26l9 -11 9 11V83Z',white)).join(''),
  10:ring(50,48,33,wood)+ring(50,48,25,'#d8f5fd')+spin(8,p('M50 48V11')+r(42,7,16,8,gold,2))+ring(50,48,9,gold)+p('M3 78q8 -9 16 0t16 0t16 0t16 0t16 0t14 0v13H3Z',blue)+p('M16 86h17M63 85h12'),
  11:r(35,22,25,60,red)+r(23,78,48,11,wood)+p('M60 36H83V56H74V46H60ZM12 23L51 11L73 17V26L51 20L12 30Z',gold)+p('M78 62Q60 86 78 87Q96 86 78 62',blue),
  13:p('M24 53Q23 11 50 11Q77 11 76 53H69Q68 20 50 20Q32 20 31 53Z',wood)+p('M8 44H92L79 84H21Z',gold)+r(6,41,88,10,wood)+p('M16 66H84M31 54L36 83M50 54V83M69 54L64 83'),
  14:p('M9 64L33 29H89L67 77H23Q4 77 9 64Z',blue)+p('M30 30Q34 13 47 19L85 23Q98 26 86 42L46 40Z','#ae80e5')+ring(39,29,11,white)+p('M20 60L55 66M31 50L68 56'),
  15:p('M9 66L26 31L58 20L79 30L92 65L68 80H28Z','#a6b7c3')+p('M9 66L42 53L58 20M42 53L68 80M42 53L79 30'),
  16:p('M22 55C-2 51 10 24 28 30C40 2 72 12 74 34C97 25 99 57 79 55Z',white)+p('M6 64H72M40 74H93M20 85H65'),
  17:'<g transform="rotate(-38 50 50)">'+r(7,31,86,38,gold)+p('M19 31V49M31 31V42M43 31V49M55 31V42M67 31V49M79 31V42')+'</g>',
  18:p('M10 87V46C10 -2 90 -2 90 46V87H70V46C70 21 30 21 30 46V87Z',wood)+p('M10 53H30M70 53H90M11 71H30M70 71H90M38 12L44 31M62 12L56 31'),
  19:r(8,19,12,67,wood)+r(80,19,12,67,wood)+r(20,35,60,43,gold)+p('M20 35L50 78L80 35M50 35V78'),
  20:r(18,40,64,44,wood)+p('M26 50V83M74 49V84M34 46V83M66 46V83')+r(39,57,22,27,ink)+p('M6 47L50 10L94 47L84 52L72 46L62 52L50 45L37 52L27 46L16 52Z',gold)+p('M50 13L37 36M53 19L67 38M25 40L32 34M58 40L55 34'),
  21:r(58,9,9,42,white,4)+r(76,9,9,42,white,4)+p('M68 17H76M68 26H76')+p('M6 53Q5 17 50 27Q95 13 94 52Q93 91 50 80Q6 94 6 53Z',blue)+p('M19 47Q24 41 31 46T44 46M48 64Q54 57 60 63T74 63'),
  22:p('M48 56L68 31L60 22L70 11L89 26L78 37L74 35L57 59Z',red)+p('M68 23L71 20L80 27L77 30Z',white)+p('M5 80Q24 55 39 51Q58 21 75 58L95 80Z','#ffcf72')+p('M43 55H45M56 51H58M65 63H67M28 68H30M48 72H50'),
  23:ring(71,27,16,gold)+p('M11 79Q52 69 91 80Q51 94 11 79Z','#468176')+p('M41 35V80')+p('M4 46Q39 -4 80 46Z',red)+p('M21 46Q40 2 60 46Z',white),
  24:p('M8 25H92V42Q76 50 92 58V75H8V58Q24 50 8 42Z',gold)+p('M65 26V34M65 43V51M65 60V74M40 34L45 45L56 47L49 55L50 66L40 61L30 66L31 55L24 47L35 45Z',red),
  25:r(13,24,8,60,ink)+r(79,24,8,60,ink)+p('M35 33V73M50 33V73M65 33V73')+r(5,24,90,10,wood)+r(6,70,88,8,wood),
  26:p('M5 85V25H95V85Z',green)+p('M14 85C5 60 94 54 41 25H58C105 54 43 63 78 85Z','#ffda90'),
  28:p('M5 76Q15 69 25 76T45 76T65 76T85 76L94 77V90H5Z',blue)+r(20,53,8,29,wood)+r(73,53,8,28,wood)+p('M5 54L22 34H78L95 54V63H5Z','#edac58')+p('M5 54H95M28 54L37 34M50 54V34M72 54L64 34')+r(18,12,7,29,white)+r(73,12,7,29,white)+p('M25 16Q50 30 73 16'),
  29:[0,1,2].map(j=>(j===1?[8,31,71]:[8,50]).map(x=>r(x,18+21*j,j===1&&x!==31?21:40,20,'#a9bcc7')).join('')).join(''),
  30:p('M7 83L91 16V83Z',green)+p('M7 57L60 15M42 15H60V33'),
  31:p('M4 80Q33 -37 74 80Z',green)+p('M36 80Q72 -2 96 80Z','#48b896'),
  32:r(15,14,70,63,'#ffe3a6')+r(37,23,26,52,'#55a0ad')+ring(55,50,1,ink)+r(10,27,8,50,white)+r(82,27,8,50,white)+p('M6 32H94L84 11H16Z',red)+r(6,75,88,8,wood)+r(22,83,56,9,gold)+p('M10 51H27V75H10M90 51H73V75H90M19 51V75M81 51V75'),
  33:r(10,10,79,82,red,8)+r(10,77,79,15,white)+p('M21 13V74M32 23H78V65H32Z',white)+p('M37 51L48 34L57 45L63 41L73 51V55H37Z',green)+ring(65,32,5,gold)+p('M61 85H75V96L68 92L61 96Z',blue),
  34:p('M20 91L49 50L80 91M49 54V91')+p('M8 53L79 13L92 39L17 68Z',blue)+p('M66 19L80 10L94 39L79 44ZM20 44L41 33L53 55L30 64Z',gold),
  35:r(26,18,47,64,wood)+r(20,12,60,10,gold)+r(20,78,60,10,gold)+r(23,27,53,46,red)+p('M25 44L74 32M25 55L74 43M25 67L74 54M73 67Q68 95 92 86'),
  41:p('M64 52C72 65 93 71 82 84C73 95 60 86 50 86S27 95 18 84C7 71 28 65 36 52Q50 33 64 52Z','#b2603d')+
   [[17,41,-24],[38,24,-12],[62,24,12],[83,41,24]].map(([x,y,a])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="9.5" ry="13" transform="rotate('+a+' '+x+' '+y+')" fill="#b2603d"/>').join('')+
   p('M28 75Q32 69 39 66'),
  42:holiday('',p('M12 32Q14 7 44 7Q74 7 76 32',gold)+r(38,5,12,26,gold)+r(8,27,72,9,gold),red,'#ffc587',p('M59 67L77 34L84 39L67 71Z',wood)+p('M62 29L69 18L96 35L89 46L82 41L83 36L72 30L69 34Z','#7e9cb6')+ring(63,68,7,'#ffc587')+r(52,78,43,13,'#ea8045',2)+p('M73 79V90')),
  43:holiday(r(61,39,28,44,wood,10)+r(70,53,25,31,gold,7),p('M13 27Q12 6 44 6Q75 6 76 27Z',blue)+r(5,25,79,10,'#6bb091'),green,'#b7704f',r(56,61,31,29,white)+p('M65 61V90M76 61V90M58 71L68 76L81 69')+ring(79,67,4,red)+ring(55,75,6,'#b7704f')),
  44:house+pane+shade('#479ac4')+r(30,9,40,28,white)+p('M30 9L50 25L70 9'),
  45:house+pane+shade(red)+p('M24 28Q21 11 36 15Q49 2 64 15Q80 10 76 28L70 35H30Z',gold)+p('M38 17V23M50 13V21M62 17V23'),
  47:house+pane+shade('#4fa986')+r(40,6,20,15,wood)+r(27,13,46,25,'#52a9ce')+p('M27 24H73')+r(45,21,10,9,gold),
  48:p('M26 92L50 47L74 92Z',blue)+ring(50,50,33,'none')+spin(8,p('M50 50V17')+ring(50,17,7,red))+ring(50,50,9,gold),
  49:r(46,7,8,74,gold)+p('M8 39L50 12L92 39Z',red)+p('M24 39V83M76 39V83')+r(12,81,76,10,blue)+p('M20 69V58L31 48L38 53L33 61H64L73 56L67 71H29Z',gold),
  51:spin(5,ring(50,27,18,'#ff97aa'))+ring(50,50,17,gold)
 }
 return '<svg width="84" height="84" viewBox="0 0 100 100" aria-hidden="true" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.1">'+artAt[i]+'</svg>'
}
