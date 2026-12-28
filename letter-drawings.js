// Three small spot illustrations on each letter. Reuse shape silhouettes
// across counting, matching and direction tasks. Text carries the same clues.
function paperClues(id){
 const milk='#fffdf0',cream='#ffedad',gold='#ffbf38',tan='#eda360',brown='#9f522c',wood='#703531',rose='#ffacaa',red='#ef4c50',berry='#cc3671',ink='#39283e',navy='#364475',purple='#9954c5',white='#fffef9',blue='#317fe0',sky='#83deff',aqua='#29a9cc',mint='#5ed3a1',green='#67ba43',pine='#188461'
 const path=(d,fill='none',s=ink,w=2.25)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const pen=(d,s=ink,w=2.2)=>path(d,'none',s,w)
 const circle=(x,y,r,f=milk,s=ink,w=2.2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const dot=(x,y,r,c=ink)=>circle(x,y,r,c,'none',0)
 const rect=(x,y,a,b,c,r=1,s=ink,w=2.17)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
 const put=(x,y,s,art,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+s+')">'+art+'</g>'
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const leaf=(x,y,s=1,r=0,c=green)=>put(x,y,s,path('M0 0Q-3-15 17-14Q17 1 0 0Z',c)+pen('M1-1L9-8',pine),r)
 const star=(x=32,y=23,s=1,c=gold)=>put(x,y,s,path('M0-20L6-7L21-6L10 4L13 18L0 11L-13 18L-10 4L-21-6L-6-7Z',c))
 const moon=(c=gold)=>path('M37 4A20 20 0 1 0 52 32A19 19 0 0 1 37 4Z',c)
 const sun=(x=32,y=24,s=1)=>put(x,y,s,many(8,i=>put(0,0,1,pen('M15 0H20',brown,3),45*i))+circle(0,0,12,gold)+pen('M-7-3Q-6-6-1-7',white,3))
 const smallDrop=(x,y,s=1)=>put(x,y,s,path('M0-14C-8-5-11-2-11 3A11 11 0 1 0 11 3Q11-2 0-14Z',sky)+pen('M-5 1L-5 5',white,3))
 const bell=(x,y,s=1)=>put(x,y,s,circle(0,8,5,tan)+circle(0,-12,3,gold)+path('M-13 8Q-9 3-9-4Q-9-12 0-12Q9-12 9-4Q9 3 13 8Z',gold)+pen('M-4-3V0',milk,3))
 const arrow=(a,c=green)=>put(32,24,1,path('M-23-6H4V-16L23 0L4 16V6H-23Z',c)+pen('M-17-2H-1',white),a)
 const flag=(x,y,s,color)=>put(x,y,s,pen('M0 0V-25',ink,3)+path('M0-24L16-18L0-12Z',color))
 const triangle=(c=gold)=>path('M32 4L55 42H9Z',c)
 const square=(c=red)=>rect(14,6,36,36,c)
 const ice=()=>path('M13 12L35 4L53 14V35L31 44L13 34Z',sky)+path('M13 12L31 21L53 14M31 21V43')+pen('M36 24L45 21M37 30L41 29',white,3)
 const pot=(x,c)=>put(x,26,1,rect(-12,-11,24,27,c,6)+rect(-13,-14,26,8,cream,4)+dot(0,3,4,white))
 const badge=(shape,c)=>rect(13,9,38,34,cream,4)+pen('M21 10Q31-3 44 10')+put(11,10,.653,shape===0?star(32,23,1,c):moon(c))
 const shoreline=path('M5 24Q17 16 32 24T59 24L57 39Q32 46 7 39Z',sky)+pen('M12 31Q16 28 22 31M39 35Q44 31 51 35',milk,3)
 const tunic=rect(12,11,40,31,sky,3)+rect(17,16,30,21,blue,1)+pen('M32 15V38M17 26H48',milk,3)
 const bamboo=put(31,25,1,rect(-6,-22,12,43,mint,2)+pen('M-7-10H7M-7 6H7',pine,4)+leaf(6,2,1.06,2)+leaf(-4,-3,.87,-91)+leaf(6,14,.85,39),13)
 function set(){
  switch(id){
   case 'workshop':return [
    path('M5 22L43 6L59 18L20 36L5 26Z',tan)+path('M5 22L20 32L59 14V22L20 41L5 29Z',brown)+pen('M20 32V41M17 21L36 13M27 23L44 16',wood),
    path('M8 42L19 27L6 23L25 21L30 14L24 5L36 10L50 4L43 14L56 13L41 22L40 35L32 28L16 43Z',brown),
    path('M12 39L11 8L45 4L55 34L46 41Z',brown)+pen('M19 11L24 18L20 25L27 36M31 9L30 24L34 21L39 36M43 15L41 24L47 33',tan,4)]
   case 'hospital':return [
    rect(8,7,48,34,mint,7)+pen('M12 18H52M12 29H52M24 10V38M40 10V38',milk,2.6)+put(0,0,1,star(32,23,.4,gold))+rect(7,6,50,8,milk,4),tunic,ice()]
   case 'gallery':return [[blue,gold],[red,blue],[ink,white]].map(([c,d])=>pot(16,c)+pot(48,d))
   case 'sled':return [
    pen('M10 39H50Q60 39 58 30M18 38V27M42 38V24',red,4)+path('M6 21L40 10L54 17L17 29Z',tan)+pen('M14 24L43 14M13 19L24 25M24 15L34 22M35 12L44 18',wood),
    path('M7 31H58L51 42H16Z',red)+path('M30 28L30 4L9 28Z',white)+path('M35 8V28H53Z',sky),
    put(32,24,.925,rect(-15,-20,5,41,tan,1)+rect(10,-20,5,41,tan,1)+many(4,i=>rect(-11,-17+i*10,22,5,gold,1)),32)]
   case 'hotel':return [2,3,8].map(n=>rect(15,4,34,40,n===3?mint:n===2?rose:sky,5)+rect(19,8,26,33,cream,2)+
    many(n,i=>dot(32+(n===8?((i%2)-.5)*12:n===3?i===2?0:i?6:-6:i?6:-6),n===8?14+7*(i>>1):n===3?i===2?29:17:20,n===8?2.35:3,ink))+rect(36,36,8,2,brown,1,brown,1))
   case 'bell':return [[22,22],[22,9],[9,9]].map(pair=>pair.map((length,i)=>bell(18+i*28,16,.87)+rect(18+i*28-length/2,33,length,8,aqua,4)).join(''))
   case 'tea':return [2,1,4].map(n=>many(n,j=>put(n===4?17+30*(j%2):32,n===4?13+22*(j>>1):n===2?13+22*j:24,n===4?.746:1,
    rect(-19,-1,38,11,tan,5)+many(3,k=>circle(-11+11*k,-3,6,white)+dot(-11+11*k,-5,1.5,rose)))))
   case 'press':return [
    rect(5,4,54,40,navy,6)+put(0,2,.706,moon(cream))+star(43,15,.322,white)+put(40,32,.66,circle(-11,-4,9,red)+circle(11,-4,9,red)+circle(0,0,15,gold)+circle(-8,-5,7,white)+circle(8,-5,7,white)+dot(-7,-5,4)+dot(7,-5,4)+circle(0,3,4,red)),
    sun(33,25,.92)+path('M4 26H60V43H4Z',mint)+path('M18 24Q7 32 28 34H41Q58 32 49 24L43 23Q30 12 18 24Z',white)+circle(33,25,6,gold),
    sun(29,21,.926)+flag(43,42,1.1,red)+flag(15,42,.817,mint)]
   case 'stage':return [
    rect(13,17,38,24,red,5)+path('M14 22L20 34L27 22L34 34L41 22L48 34L51 22',gold)+rect(10,15,44,8,cream,4)+pen('M6 4L26 14M55 3L37 15',brown,5),
    put(32,25,.91,rect(-32,-5,64,10,mint,4)+many(5,i=>dot(-14+i*7,0,2.1)),-28),
    put(29,28,.99,path('M-2-4C-10-17 8-23 9-13Q6-5 11-3C31 6 6 26-4 15C-14 12-17 2-7 1Z',tan)+pen('M0 7L0-26',brown,5)+pen('M-21-4H22',ink,3),31)]

   case 'aquarium':return [
    shoreline+path('M4 23Q10 7 24 15T43 12Q55 4 60 23Q44 16 32 25Z',blue)+put(43,3,.736,rect(-8,2,19,25,milk,5)+rect(-9,-1,21,8,navy,3)+many(3,i=>dot(-4+5*i,2,1.4,milk))+pen('M-2 12h7m-5 5h6',sky,2.5),23),
    shoreline+many(3,i=>smallDrop(14+17*i,i===1?11:15,.57)),
    shoreline+pen('M14 31V9M23 29V5M49 28V8',pine,3)+rect(10,5,8,13,brown,4)+leaf(37,31,.67,49)]
   case 'dive':return [
    pen('M43 23L57 5',navy,5)+path('M8 21Q28 10 49 20L33 42H21Z',sky)+pen('M16 23L26 41M32 23L24 40M26 21L34 39M41 21L32 40',aqua)+rect(22,6,11,22,rose,3)+pen('M21 7H34M23 14H32',red,3)+pen('M9 22Q29 28 48 21',navy,3),
    shoreline+put(26,11,.951,rect(-10,3,20,24,white,4)+rect(-7,-2,14,8,red,2)+rect(-10,12,20,8,sky,2),29)+rect(42,12,8,21,rose,2),
    pen('M28 41V15M14 29L28 36L45 24M16 32L11 20M49 31V16',red,6)+path('M6 20Q17-7 40 7Q58 9 57 23Z',navy)]
   case 'shell':return [
    path('M4 25L16 16L42 10L46 17L54 14L61 20L58 27L49 27L43 39L35 31L21 33L12 41L12 29Z',green)+path('M14 26L20 9L42 7L47 25L34 33Z',mint)+path('M20 9L34 33L42 7M14 26L35 18L47 25')+dot(52,20,2.4),
    path('M5 29Q15 45 59 32L60 39Q24 49 4 36Z',tan)+many(5,i=>circle(i<3?17+i*14:24+(i-3)*13,i<3?28:16,7,milk)),
    pen('M33 41V7M32 26L12 14M13 15L15 6M33 22L48 12M48 12V7M19 35L19 23M42 37L56 21',red,6)+dot(33,6,3,rose)+dot(48,6,3,rose)]
   case 'lost':return [badge(0,brown),badge(1,brown),badge(0,blue)]
   case 'train':return [2,0,1].map(j=>pen('M10 31H55',wood,4)+many(3,i=>circle(13+19*i,31,i===j?8:4,i===j?red:cream))+put(13+j*19,0,1,path('M-7 6H7L0 17Z',red)))
   case 'camp':return [
    rect(5,5,54,38,navy,5)+put(5,5,.748,moon())+star(45,16,.322,milk)+star(40,31,.285,milk),
    sun(25,22,.74)+many(3,i=>rect(i===0?16:i===1?6:13,20+i*8,i===0?40:i===1?44:43,6,cream,3)),
    sun()]
   case 'oven':return [circle(32,24,18,cream),triangle(cream),square(cream)]
   case 'cafe':return [
    rect(9,5,46,38,sky,4)+rect(14,10,36,28,blue,3)+many(6,i=>put(32,24,1,pen('M0 0V-12M-4-9L0-6L4-9',white),i*60)),
    tunic+sun(49,12,.538),rect(6,8,52,35,tan,4)+rect(10,19,44,20,navy,3)+many(3,i=>pen('M'+(24+i*8)+' 34q-4-2-1-6t-1-5',gold,3))+dot(14,14,2)+dot(23,14,2)]
   case 'candy':return [
    circle(30,30,12,red)+pen('M30 21L40 5',wood,3)+leaf(38,9,.827,72)+dot(26,26,3,milk),
    path('M14 8Q6 50 54 31Q18 62 8 16Z',gold)+pen('M14 9L12 5M53 31L56 30',wood,3),
    circle(31,28,14,green)+leaf(33,15,.878,14)+pen('M23 26Q24 23 27 22',white,3)]
   case 'dojo':return [
    path('M12 14L44 8L54 36L19 42Z',sky)+path('M15 8L49 7L43 36L11 39Z',white)+path('M39 9L50 6L48 18Z',cream),
    path('M7 19L40 10L57 19V33L21 41L7 34Z',red)+path('M7 19L21 27L57 19M21 27V41')+pen('M23 18L40 14',rose,3),
    path('M9 37L6 26L19 9L36 6L51 18L58 36L32 42Z','#86a2b7')+pen('M16 28L23 17L32 14',white,3)]
   case 'nursery':return [
    bamboo,
    path('M25 43V30Q6 30 6 17Q7 11 13 14L14 20Q25 24 25 14Q24 3 32 4Q40 4 39 17Q47 18 47 11Q51 2 56 11Q57 26 39 26V43Z',mint)+pen('M32 10V39M17 29L15 34M44 23L47 29M24 10L19 8',pine),
    shoreline+many(3,i=>put(18+13*i,33,i===1?1:.833,path('M0 0Q-10-8-4-14T-6-26Q12-25 6-11Q2-9 4 0Z',green)))]
   case 'water':return [
    put(0,2,1,arrow(34,aqua))+leaf(14,37,.61),put(0,1,1,arrow(-43,aqua))+path('M6 14Q8 6 15 9Q22 1 25 11Q34 13 28 17H8Z',milk),
    path('M8 40L28 19L52 40Z',green)+put(0,0,1,arrow(-144,aqua))]

   case 'robot':return [[0,0],[1,2],[2,0]].map(row=>row.map((n,i)=>put(-3+27*i,9,.637,n===0?square(mint):n===1?star(32,23,1,mint):circle(32,24,18,mint))).join(''))
   case 'arena':return [
    circle(32,24,20,gold)+circle(32,24,15,sky)+pen('M22 28L35 15M31 32L41 22',white,4),
    circle(32,24,18,white)+many(3,i=>pen('M'+(17+6*i)+' '+(20+5*i)+'q8 3 18-12',rose,4))+pen('M17 34Q10 40 7 36',ink,2.4),
    rect(8,8,47,32,gold,9)+many(9,i=>dot(16+(i%3)*14+(i%2)*3,16+8*(i/3|0),i%2?2:3.2,brown))]
   case 'signal':return [path('M32 4L52 24L32 44L12 24Z',blue),circle(32,24,19,red),square(white)]
   case 'loom':return [
    many(3,i=>put(14+18*i,24,1,rect(-6,-16,12,32,tan,2)+rect(-8,-11,16,22,[mint,red,gold][i],2)+pen('M-6-5L6-8M-6 2L6-1M-6 9L6 6',milk),i===1?0:i?11:-11)),
    many(3,i=>smallDrop(13+i*19,23+(i%2?6:-5),.812)),
    many(4,i=>circle(13+i*12,25+(i%2?6:-6),8,i%2?'#9aadc6':'#ddd6ca'))]
   case 'palace':return [moon(),sun(),pen('M12 30L52 17',ink,5)]
   case 'air':return [arrow(0),arrow(180),arrow(90)]
   case 'forge':return [triangle(gold),path('M32 4L54 18L46 42H18L10 18Z',gold),square(gold)]
   case 'keep':return [
    rect(24,5,16,36,gold,3)+circle(32,21,15,red)+path('M32 11L40 21L32 31L24 21Z',gold)+pen('M28 37V44M36 37V44',red,3),
    rect(6,5,52,6,tan,2)+path('M9 11H55V42Q46 36 37 42L32 20L26 42Q16 37 9 42Z',purple)+pen('M18 16L15 34M46 16L49 34',rose,3),
    path('M9 12Q32 5 54 10L52 24L55 37Q33 42 9 38L12 26Z',milk)+pen('M17 18Q23 23 19 32M46 17Q42 24 46 32',tan)]
   case 'library':return [
    path('M10 41V8H47V41Z',tan)+rect(15,13,27,28,navy)+path('M15 14L7 5V38L15 41Z',gold)+put(15,9,.67,arrow(180,mint)),
    circle(32,24,19,red)+rect(17,20,30,8,white,2,'none',0),
    path('M9 41V7H21V41Z',brown)+put(17,4,.74,arrow(0,red))+pen('M25 6L31 13M24 36L32 29',ink,2.2)]
  }
 }
 return set().map(art=>'<svg class="smallPlate" width="66" height="51" viewBox="-1 -1 66 50" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+art+'</svg>')
}

