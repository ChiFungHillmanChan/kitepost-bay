// Miniature sets for the mirror. Keep the floor under the same shoe line in
// both renderers and leave the centre clear for wide hats and backpacks.
function lookScene(theme){
 const milk='#fffbe6',yellow='#ffd455',red='#f45743',plum='#4b3456'
 const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const group=(x,y,scale,v)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+v+'</g>'
 // Keep the small props round when the mirror becomes a wide strip on phones.
 const prop=(x,y,k,v)=>group(x,y,k,'<g class="mirrorProp">'+v+'</g>')
 const fit='<style>.rackScape{container:stage / size}'+
  '@container stage (min-aspect-ratio: 3/2){.mirrorProp{transform:scaleX(.61)}}'+
  '@container stage (min-aspect-ratio: 5/2){.mirrorProp{transform:scaleX(.4)}}'+
  '@container stage (min-aspect-ratio: 7/2){.mirrorProp{transform:scaleX(.27)}}'+
  '@container stage (max-aspect-ratio: 4/5){.mirrorProp{transform:scaleX(1.31)}}</style>'
 const fan=(n,v)=>many(n,i=>'<g transform="rotate('+360*i/n+')">'+v+'</g>')
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
 const line=(d,c,w)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
 const box=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const oval=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>'
 const dot=(x,y,r,c)=>oval(x,y,r,r,c)
 const puff=(x,y,k,c)=>group(x,y,k,path('M0 0Q4 -17 22 -14C29 -46 72 -39 76 -16Q97 -24 109 0Z',c))
 const twinkle=(x,y,k,c=milk)=>prop(x,y,k,path('M-9 0Q-1 -1 0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Z',c))
 const kite=(x,y,k,c)=>prop(x,y,k,line('M0 20q17 17 -3 32t-18 23',milk,2)+path('M-18 -8L0 -25L19 -8L0 22Z',c)+
  path('M-18 -8H19L0 22Z','#57234338')+path('M-9 -8L0 -17L9 -8L0 6Z',yellow)+path('M-2 34l13 7v-12ZM-6 53l-4 13 -8 -11Z',c))
 const dais=(top,side,edge,trim)=>oval(200,359,145,27,'#32143930')+
  line('M67 332v19a133 24 0 0 0 266 0v-19',edge,6)+path('M67 332v19a133 24 0 0 0 266 0v-19Z',side)+
  line('M74 351a127 22 0 0 0 252 0',trim,3)+oval(200,332,136,26,edge)+oval(200,332,132,23,top)+
  oval(200,332,119,19,trim)+oval(200,332,115,17,top)
 const skyId='mirrorSky-'+theme
 function sky(a,b,c){
  return '<defs><linearGradient id="'+skyId+'" x2="0%" y2="100%">'+
   '<stop stop-color="'+a+'"/><stop offset=".54" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/>'+
   '</linearGradient></defs>'+box(0,0,400,400,'url(#'+skyId+')')
 }
 function legends(){
  const spire=(x,y,k)=>prop(x,y,k,
   path('M-31 0L-21 41L-13 36L-3 74L11 29L21 35L32 0Z','#5347a6')+
   path('M-3 74L7 0H32L21 35L11 29Z','#37266c')+oval(0,0,34,8,'#86ebe2')+
   box(-13,-39,26,39,'#d6c6ff')+box(-9,-65,18,32,'#f9e1ce')+
   line('M0 -106v15',yellow,3)+dot(0,-105,3,yellow)+
   path('M-21 -62Q-9 -69 0 -93Q10 -69 21 -62ZM-25 -32Q-10 -40 0 -56Q10 -40 25 -32Z','#3c387b')+
   line('M-21 -63q21 8 42 0M-26 -34q26 9 52 0','#ffb85a',4)+
   path('M-6 -1V-15A6 6 0 0 1 6 -15V-1Z','#7b62d0')+line('M0 -4v-12M-6 -51v5M6 -51v5',milk,3))
  return sky('#261255','#565bcc','#eda9e7')+
   path('M-20 148C64 143 89 20 194 80S348 132 430 -48V14C356 227 266 177 153 105C104 79 28 198 -20 205Z','#72d7e48a')+
   line('M-20 161C61 154 92 34 187 90S353 149 430 -36','#7ffff4',5)+
   path('M-12 97Q78 -46 297 17Q114 17 -12 118Z','#ae9fff98')+
   prop(70,57,1,dot(0,0,28,'#fff7bb')+dot(11,-10,25,'#37307d'))+
   many(29,i=>dot((i*113)%402,(i*67)%244,1+i%2,'#fce4ff'))+
   twinkle(31,105,.8)+twinkle(302,37,.7)+twinkle(361,81,1.1)+twinkle(75,224,.84)+
   spire(327,175,.7)+spire(46,245,.99)+spire(378,250,1.23)+
   puff(-52,289,1.75,'#cfb6fa')+puff(287,297,1.51,'#cfb6fa')+
   path('M-10 326Q38 282 104 317Q207 291 287 310Q369 271 410 326V410H-10Z','#a489f4')+
   puff(-69,369,1.72,'#f7dfff')+puff(286,387,1.98,'#e7cfff')+
   dais('#d6fbff','#7953ce','#412975','#7df5ff')+twinkle(119,367,1)+twinkle(287,362,.72)
 }
 function arcade(){
  const wall=(x,y,w,c)=>box(x,y,w,290,'#302f72',6)+box(x+4,y+4,w-8,6,c,2)+
   many(3,i=>line('M'+(x+12+i*11)+' '+(y+25)+'v36m0 14v32',c,5))
  const bot=box(-29,-9,58,12,'#ffc157',4)+line('M1 -18v-12','#f4faff',3)+dot(1,-31,5,'#ff6dba')+
   box(-24,-21,48,39,'#edfaff',11)+box(-19,-15,38,25,plum,8)+
   line('M-8 -7v7M8 -7v7','#24f9e0',4)+line('M-3 4h6','#ffa4b7',2)
  return sky('#190e45','#794ec5','#ff7ec5')+
   path('M-24 180L232 8L12 217M238 153L441 41V68Z','#ea89ff3d')+
   line('M18 59l74 -33m-4 14 32 -14M290 80l77 -33','#53e9fa',3)+
   many(7,i=>box(61*i-4,142+(i*39)%75,50,170,'#5347a0',4))+
   wall(-14,101,57,'#fc529c')+wall(47,184,47,'#b875ff')+wall(321,121,55,'#56e7e8')+wall(373,61,53,'#ff5fbc')+
   prop(58,102,1,bot)+prop(356,77,.74,bot)+
   box(-6,237,74,46,'#231855',8)+box(327,237,84,46,'#231855',8)+
   line('M19 248l12 12 -12 12m22 -24 12 12 -12 12M381 248l-12 12 12 12m-22 -24 -12 12 12 12','#6df7f9',6)+
   box(0,294,400,109,'#363370')+
   many(11,i=>line('M'+(i*50-50)+' 294l'+(i-5)*54+' 106','#8b72ef',2))+
   line('M0 294h400M0 306h400M0 325h400M0 353h400M0 391h400','#fb66c7',2)+
   dais('#a7eeff','#4d34ae','#2b154d','#32dad6')+line('M129 362q71 12 142 0','#ff62dd',4)
 }
 function reef(){
  const fish=(x,y,k,c)=>prop(x,y,k,path('M-36 -13L-11 0L-36 13Z',c)+oval(0,0,23,15,c)+
    path('M-12 -13Q-18 0 -12 13L-5 15Q-10 0 -5 -15ZM5 -15Q0 0 5 15L11 13Q7 0 11 -13Z',milk)+dot(15,-3,2.6,plum))
  const branch=(x,y,k,c)=>prop(x,y,k,line('M0 0Q-8 -28 -2 -74M-4 -30Q-26 -29 -29 -54M-4 -40Q15 -36 19 -63M-5 -18Q25 -18 33 -33',c,10))
  const bubble=(x,y,k)=>prop(x,y,k,dot(0,0,9,'#edffff38')+line('M-8 0A8 8 0 0 1 6 -5M8 3A8 8 0 0 1 3 8','#acfff8',1.7)+dot(-3,-3,2,milk))
  return sky('#5cead9','#1d9cc7','#114287')+
   path('M94 -4L1 265L143 -4ZM170 -4L110 260L190 -4ZM287 -4L321 270L348 -4Z','#c8ffff40')+
   line('M-6 19q32 13 65 -1t71 0t80 0t80 0t69 0t68 0','#b6fff3',7)+
   path('M0 228Q56 207 96 277Q282 331 339 236Q376 205 400 213V346H0Z','#17649c')+
   branch(65,300,.82,'#33c298')+branch(373,317,1.28,'#ffa480')+branch(17,320,1.24,'#ff6085')+branch(325,325,.77,'#e566ba')+
   fish(58,100,.98,'#ff9441')+fish(28,139,.55,yellow)+
   group(400,0,'-1 1',fish(63,156,1.04,yellow)+fish(26,123,.59,'#ff7158'))+
   bubble(66,62,.99)+bubble(80,40,.55)+bubble(315,115,.7)+bubble(334,84,1.18)+bubble(345,51,.56)+bubble(47,238,.54)+
   path('M-2 301Q45 285 142 322H281Q356 286 402 309V402H-2Z','#f6d888')+
   path('M-2 337Q74 368 167 326Q308 275 402 345V402H-2Z','#ffeab1')+
   dais('#fff5d4','#489fc4','#235378','#68e0da')+
   many(5,i=>dot(121+i*39,366+4*(2-Math.abs(i-2)),4,milk))+
   prop(38,359,1,fan(5,oval(0,-8,6,14,red)+dot(0,-15,2,'#ffb342')))+
   prop(368,372,.7,fan(5,oval(0,-8,6,14,'#ff7884')+dot(0,-15,2,milk)))
 }
 const flower=(x,y,k,c)=>prop(x,y,k,fan(6,oval(0,-18,10,16,c))+dot(0,0,12,'#ec933e')+dot(-1,-2,10,yellow)+dot(-5,-5,3,milk))
 function grove(){
  const cap=(x,y,k,c)=>prop(x,y,k,
   box(-13,-53,26,55,'#f9d199',12)+box(-10,-32,12,31,milk,7)+
   oval(0,-46,36,8,'#964560')+path('M-37 -45C-48 -62 -18 -93 0 -93S48 -62 37 -45Z',c)+
   oval(-12,-73,8,10,milk)+dot(16,-62,9,milk)+dot(-25,-54,4,milk))
  const vine=path('M9 0Q1 107 50 56Q89 134 98 61Q163 102 190 0ZM196 0Q242 61 286 34Q324 152 343 62Q402 138 409 0Z','#58b867')+
   path('M-2 0V69Q34 58 45 36Q68 70 99 34Q116 64 140 0ZM219 0Q260 29 300 16Q309 52 348 36Q384 90 410 41V0Z','#9ddd60')
  return sky('#64d9cb','#f0fdad','#88bb44')+
   path('M0 0V247Q65 278 173 260Q61 232 46 180Q27 120 99 0ZM357 0Q391 186 304 235L402 309V0Z','#478d64')+
   line('M33 4Q87 118 53 158M357 75Q298 117 346 155M392 58Q349 145 381 196','#85bb4b',9)+vine+
   flower(52,157,1.28,'#fff5b9')+flower(337,161,1.08,'#ff90a5')+flower(378,108,.71,milk)+flower(74,54,.48,'#ffad8d')+
   path('M0 233Q81 214 101 259Q185 204 254 282Q328 210 400 223V400H0Z','#2e9663')+
   cap(32,308,1.17,red)+cap(368,311,.97,'#cb73ce')+cap(329,321,.52,'#fe8155')+
   path('M-2 287Q31 330 102 300Q277 251 402 316V404H-2Z','#b9e263')+
   path('M-4 329Q83 302 188 332T404 330V403H-4Z','#87c759')+
   dais('#ffe1a0','#bf6d3f','#754635','#dc9954')+
   line('M78 349v8m22 0v9m30 -5v10m111 -8v10m63 -17v7m16 -14v10','#86492e',4)+
   flower(51,378,.61,milk)+flower(13,356,.47,'#ffa7a9')+flower(338,354,.49,milk)+flower(391,376,.78,'#ffc599')+
   twinkle(95,115,.62)+twinkle(308,218,.59)+twinkle(24,256,.79)
 }
 function festival(){
  const lantern=(x,y,k)=>prop(x,y,k,
   line('M0 14V40',yellow,4)+box(-9,-24,18,48,'#b82a43',3)+oval(0,0,22,20,'#fa5342')+
   oval(0,0,14,20,'#ff943e')+oval(0,0,6,19,'#ffda64')+line('M-10 -20H10M-10 20H10','#ffe98c',4))
  const firework=(x,y,k,c)=>prop(x,y,k,fan(12,line('M0 -15v-19',c,3)+dot(0,-44,3,milk))+twinkle(0,0,.83))
  const house=box(0,180,76,138,'#5d3361')+box(0,239,88,79,'#461e44')+
   many(4,i=>box(8+17*i,188,11,28,'#f99265')+box(8+17*i,190,11,17,'#ffc861')+box(9+20*i,253,15,39,'#ea624e'))+
   path('M0 180V149Q53 181 89 154L76 180ZM0 240V210Q47 238 108 217L92 240Z','#273358')+
   line('M0 181H78M0 239H92','#f4a455',5)
  return sky('#251844','#804482','#ff9675')+
   firework(86,65,1.07,'#ffb15e')+firework(319,131,1.22,'#68fff3')+firework(362,52,.57,'#ff8eab')+
   many(24,i=>dot((i*61)%402,(i*79)%175,1.5,milk))+house+group(400,12,'-1 1',house)+
   line('M-1 66Q156 169 405 20M-5 196Q242 69 405 180','#381f4f',4)+
   lantern(31,111,1)+lantern(96,132,.6)+lantern(303,88,.67)+lantern(377,66,.98)+
   lantern(65,189,1.2)+lantern(356,185,1.3)+lantern(11,272,.92)+lantern(386,280,.89)+
   box(0,312,400,88,'#642d56')+
   line('M0 340H400M0 380H400M38 312L-6 391M367 312L418 399M140 312L100 400M240 312L274 400','#a34d60',4)+
   dais('#ffeb9b','#d43c44','#4c1b43','#ffb836')+
   flower(45,352,.65,'#ff768e')+flower(13,374,.47,'#ffa89c')+flower(345,377,.57,'#ffb168')+flower(390,347,.76,'#ff5981')
 }
 function cafe(){
  const bun=(x,y,k)=>group(x,y,k,oval(0,0,29,6,'#874626')+oval(0,-8,27,14,'#f79c47')+
   oval(0,-14,25,14,'#ffd776')+path('M-24 -10Q0 -2 24 -10Q0 -12 -24 -10','#e88734')+
   line('M-12 -25l20 24m-8 -26 16 19m-37 -12 15 16M12 -25L-8 -1M1 -26L-15 -6m36 -13L7 -4','#e39440',2))
  const cup=box(14,-26,19,19,milk,5)+box(18,-22,10,11,'#46948a',3)+
   path('M-23 -27H23L18 -6Q15 3 -16 -4Z',milk)+oval(0,-26,23,6,'#e1ece2')+oval(0,-25,18,4,'#b46232')+
   oval(0,0,28,4,milk)+oval(0,-13,10,6,'#f95144')+path('M-4 -11L-3 -15L1 -14L4 -17L6 -11Z',milk)
  const shelf=box(0,112,400,147,'#398988')+
   line('M0 168H400M0 235H400','#704233',16)+line('M0 164H400M0 231H400','#f6ab66',9)
  return sky('#fff1bf','#fff0be','#95cdba')+box(0,0,400,118,'#a6e3cf')+
   many(10,i=>box(i*43-5,60,37,39,'#d4f5e8',3))+shelf+
   prop(46,157,1,cup)+prop(351,157,1,cup)+prop(37,227,1,bun(11,0,1.05)+bun(-29,1,.64))+prop(361,226,1,bun(-24,0,1)+bun(26,2,1.08)+bun(2,-26,.85))+
   box(0,0,400,81,'#87313233')+
   many(10,i=>box(i*40,-29,40,100,i%2?'#f56650':milk,18)+box(i*40,49,40,8,i%2?'#e04934':'#f2d69c'))+
   box(0,264,400,136,'#e38750')+line('M0 258H400M0 303H400M0 363H400','#aa532e',5)+
   line('M0 264H400M0 309H400M0 369H400','#ffc975',4)+
   path('M125 264H275L356 400H44Z','#f97362')+
   line('M111 286H288M69 367H337M58 391H346M130 270L61 394M270 270L339 394',milk,5)+
   dais('#fffbe3','#f8e2bd','#774338','#57bcac')+
   prop(37,351,.91,cup)+prop(369,369,1,bun(-8,0,1.06)+bun(15,-21,.79))
 }
 function summit(){
  const pine=(x,y,k)=>prop(x,y,k,box(-4,-56,8,56,'#5c5778')+
   many(3,i=>group(0,-9-i*22,1-.11*i,path('M0 -52L-30 0Q0 8 30 0Z','#328994')+
    path('M0 -55L-26 -12L-14 -18L-4 -8L4 -19L21 -12Z','#effdff'))))
  const car=(x,y,k,c)=>prop(x,y,k,
   line('M-10 -4L10 4M0 0L-7 19H0V29','#40446b',5)+box(-31,26,62,55,'#40446b',16)+
   box(-28,28,56,49,c,14)+box(-27,38,54,26,'#173965',8)+box(-24,40,48,18,'#99e5f1',6)+
   path('M-22 56L-9 40H3L-9 56ZM4 56L16 40H22L10 56Z',milk)+line('M0 39V61','#40446b',4)+
   line('M-19 29h38',milk,5)+line('M-10 71h20',milk,4))
  return sky('#4ca9e2','#a4dff2','#84b8e6')+
   prop(333,56,1,dot(0,0,35,'#ffefac'))+puff(245,84,1.1,milk)+puff(-33,108,1.33,milk)+
   path('M-15 218L96 94L222 247L283 116L411 225V314H-15Z','#638acc')+
   path('M30 168L96 94L168 182L106 137L100 159L72 143ZM245 197L283 116L368 189L302 156L307 175L270 158Z','#ecfdff')+
   line('M-5 14L405 160','#40446b',4)+car(52,34,.99,red)+car(336,135,.74,yellow)+
   path('M-2 254Q73 207 174 290Q312 312 402 224V404H-2Z','#daf7ff')+
   pine(69,275,.75)+pine(19,279,1.25)+pine(313,282,.78)+pine(384,282,1.26)+
   path('M-2 269Q65 231 222 292Q339 233 402 278V404H-2Z','#fcfeff')+
   path('M-2 280Q97 250 245 322T402 308V404H-2Z','#c3e6ff')+
   many(29,i=>dot((i*83)%402,(i*43)%280,1+i%3,'#faffff'))+
   dais('#efffff','#79bff2','#406693','#baeffd')+
   prop(31,346,1,dot(0,5,22,milk)+dot(0,-23,16,milk)+line('M-14 -9h28l-3 18',red,6)+
    dot(-6,-25,2,plum)+dot(6,-25,2,plum)+path('M-2 -21L12 -18L-2 -16Z','#ef8334')+dot(1,8,3,plum))+
   pine(383,394,.73)+twinkle(72,306,1)+twinkle(335,340,.87)
 }
 function street(){
  const tower=(x,y,c)=>box(x,y,66,216,c)+many(5,j=>group(x+7,y+j*29+7,1,many(3,i=>box(i*19,0,13,17,'#42699c')+box(i*19,1,10,11,'#80d3df'))))
  const tram=box(0,0,92,144,'#187472',10)+box(4,4,84,91,'#fff4cb',7)+
   many(2,i=>group(7,11+i*48,1,many(3,j=>box(j*27,0,23,31,'#25486a',4)+box(j*27+1,4,21,18,'#8fd9e0',2)+
    path('M'+(j*27+2)+' 18l8 -14h7l-9 14Z','#caf8f0'))))+
   box(-3,44,98,12,'#279579',4)+line('M15 102h62',yellow,4)+line('M9 133h74',plum,8)+
   dot(45,117,9,plum)+dot(45,116,6,milk)+dot(12,117,3,yellow)+dot(79,117,3,yellow)
  return sky('#41bced','#bbeeda','#ffeca1')+
   puff(-8,72,1.33,milk)+puff(261,94,1.48,milk)+kite(121,40,.69,red)+
   path('M0 171Q164 89 278 160Q355 113 400 133V292H0Z','#75c694')+
   tower(72,142,'#d7ede1')+tower(271,152,'#d1e5da')+tower(7,92,'#fff1bc')+tower(347,63,'#ffae71')+
   line('M-10 67L410 146M25 133L410 13M42 143L50 78','#3d546b',3)+
   box(0,287,400,113,'#9da4aa')+
   line('M27 288L-7 409M59 288L93 408','#596175',6)+
   line('M302 291L331 400M328 291L382 400M354 291L428 400',milk,15)+
   prop(42,143,1.08,group(-44,0,1,tram))+
   line('M372 293V172h-39','#22516c',9)+prop(331,160,1,box(-20,0,40,92,'#22405a',11)+
   dot(0,18,10,'#b55b60')+dot(0,45,10,'#be8c42')+dot(0,72,10,'#6ff692'))+
   dais('#fff4b4','#ef6752','#7a3d47','#ffbf44')
 }
 function mashup(){
  const wheel=prop(62,157,1,line('M-33 128L0 -5L33 128','#a24369',11)+
   '<circle r="59" fill="none" stroke="#f77458" stroke-width="9"/>'+
   '<circle r="54" fill="none" stroke="#ffed9e" stroke-width="3"/>'+
   fan(8,line('M0 0V-58',milk,4))+
   many(8,i=>group(Math.round(59*Math.cos(i*Math.PI/4)),Math.round(59*Math.sin(i*Math.PI/4)),1,
    box(-12,-5,24,23,[red,'#17bab2','#b857cc',yellow][i%4],8)+box(-9,0,18,10,'#523365',3)+line('M-11 -5h22',milk,4)))+
   dot(0,0,17,red)+dot(0,0,12,yellow)+twinkle(0,0,1))
  const tent=box(313,260,95,52,'#ffe07f')+line('M356 231v-49',plum,3)+path('M356 180L387 189L356 199Z',red)+
   path('M290 263Q331 252 356 210Q383 252 423 263Z','#fff3c0')+
   path('M290 263Q331 252 356 210Q346 253 326 263ZM342 263L356 210L371 263ZM386 263Q367 251 356 210Q383 252 423 263Z',red)+
   many(7,i=>box(292+i*20,260,20,15,i%2?milk:red,7))
  return sky('#995fc9','#ff9578','#ffdb76')+
   prop(327,145,1,dot(0,0,52,'#ffe78f'))+puff(-50,90,1.41,'#ffd1ab')+puff(314,185,1.32,'#ffceab')+
   line('M-3 11Q154 120 404 9','#89305f',3)+
   many(12,i=>group(13+i*34,24+Math.round(42*Math.sin(Math.PI*i/11)),1,
    path('M-11 0H11L1 19Z',[yellow,red,'#66e1cb',milk][i%4])))+
   kite(308,77,.85,red)+kite(369,115,.63,'#169ca7')+wheel+tent+
   path('M-4 268q15 -23 36 -5q27 -39 64 -12q32 -16 54 19H330Q368 244 404 274V304H-4Z','#903f76')+
   box(0,290,400,110,'#c2637c')+line('M0 294h400M0 310h400M0 346h400M0 384h400','#ef8c76',6)+
   many(16,i=>dot(i*26,289,5,i%2?milk:yellow))+
   dais('#fff2be','#ae3970','#5f2854','#ffae52')+
   many(9,i=>dot(89+i*28,370-Math.round(Math.pow(i-4,2)*.9),4,milk))+
   twinkle(34,339,.9)+twinkle(354,319,.75)+twinkle(377,377,.63)
 }
 const draw={legends,arcade,reef,grove,festival,cafe,summit,street,mashup}[theme]
 return '<svg class="rackScape" aria-hidden="true" viewBox="0 0 400 400" preserveAspectRatio="none" stroke-linejoin="round" stroke-linecap="round">'+fit+draw()+'</svg>'
}
