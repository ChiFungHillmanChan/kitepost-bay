// Small enamel pins for the four slots below the hat, in the same 64-unit
// frame as itemBadge. The set's actual cut and swatches drive each drawing.
function lookItemIcon(set,i){
 const {key,cut,hem,shoe,pack,base:b,dark:d,trim:t,accent:a,pants:p,boot:u,bag:g}=set
 const milk='#fffae7',ink='#492e45'
 const path=(s,c,w=2.4,border=ink)=>'<path d="'+s+'" fill="'+c+'" stroke="'+border+'" stroke-width="'+w+'"/>'
 const line=(s,c,w=2)=>path(s,'none',w,c)
 const dot=(x,y,r,c,w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+w+'"/>'
 const gem=(x,y,r,c)=>path('M'+x+' '+(y-r)+'l'+r+' '+r+' -'+r+' '+r+' -'+r+' -'+r+'Z',c,1.6)
 const pair=s=>s+'<g transform="translate(64 0) scale(-1 1)">'+s+'</g>'
 const star=(x,y,k,c)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+path('M0 -10L3 -4 10 -3 5 2 6 9 0 6 -6 9 -5 2 -10 -3 -3 -4Z',c,1.8)+'</g>'
 if(i===1){
  if(cut==='cape')return path('M20 14H44L59 48L50 45L48 54Q32 60 16 54L14 45L5 48Z',b)+
   line('M11 44L18 40L20 50Q32 54 44 50L46 40L53 44',t,3)+path('M20 10Q32 16 44 10L54 26Q32 36 10 26Z',d)+(['moth','phoenix'].includes(key)?path('M32 28Q13 11 24 32H40Q51 11 32 28Z',a,1.7)+gem(32,29,5,t):star(32,29,.94,t))
  if(cut==='vest')return path('M24 9Q32 21 40 9L49 13Q42 24 50 30L51 53Q32 58 13 53L14 30Q22 24 15 13Z',b)+
   path('M22 12L32 38L42 12L32 18Z',t,2,d)+line('M17 17L46 47',a,5)+gem(40,41,5,d)
  if(cut==='armor')return path('M17 14L23 10H41L47 14L49 45L34 57H30L15 45Z',b)+
   path('M20 18L22 10L32 13L42 10L44 18L32 25Z',d)+pair(path('M5 20L17 11L24 18L16 31L5 28Z',t)+line('M10 23L16 19',milk,2))+
   path('M16 35L32 43L48 35V42L32 52L16 42Z',d,1.6)+gem(32,30,10,t)+gem(32,30,6,a)
  let v=path('M22 10Q32 16 42 10L53 16L60 37L48 42L46 34L49 54Q32 58 15 54L18 34L16 42L4 37L11 16Z',b)+
   line('M18 50Q32 53 46 50M8 34L15 37M49 37L56 34',d,3)
  if(cut==='apron'){
   const bib=key==='chef'||key==='straw'?t:milk
   v+=line('M21 14L26 29M43 14L38 29',bib,5)+
    path('M22 23H42L48 53Q32 59 16 53Z',bib,2)+path('M25 39H39V48H25Z',d,1.6)+line('M25 39H39',a,3)
   if(key==='painter')return v+dot(26,30,3,a)+dot(32,33,3,b)+dot(38,30,3,'#ffbd23')
   if(key==='puff'||key==='chef')return v+path('M32 21Q16 11 23 27L32 24L41 27Q48 11 32 21Z',a,1.6)+dot(32,22,3,d)
   return v+star(32,30,.6,a)
  }
  if(cut==='robe')return v+line('M21 13L38 35M44 13L19 48',t,5)+path('M16 32H48V40H16Z',d,1.8)+gem(32,36,6,a)
  if(cut==='stripe'){
   v+=line('M18 23H46M18 43H46',d,5)+line('M18 33H46',t,5)
   if(key==='racer')return v+path('M19 20H45V30H19Z',t,1.6)+path('M19 20h5v5h5v-5h6v5h5v-5h5v5h-5v5h-5v-5h-6v5h-5v-5h-5Z',d,0)
   if(key==='post')return v+path('M19 22H45V38H19Z',milk,1.7)+line('M21 24L32 31L43 24','#dc433a',2.4)
   if(key==='pixel')return v+path('M22 22H42V29H36V39H28V29H22Z',a,1.5)
   return v+pair(dot(22,18,2.5,a,1))
  }
  if(cut==='bow')return v+path('M14 16L22 10L32 21L42 10L50 16L32 32Z',t,1.8)+
   path('M32 27Q12 12 19 34L27 32L23 44L32 38L41 44L37 32L45 34Q52 12 32 27Z',a,2)+dot(32,28,4,t,1.4)
  v+=line('M32 16V51',d,3)+line('M19 36H26M38 36H45',t,4)
  if(cut==='parka')return v+path('M18 11Q20 3 32 9Q44 3 46 11Q54 23 32 24Q10 23 18 11Z',milk)+
   path('M22 14Q32 10 42 14Q32 23 22 14Z',d,1.4)+line('M18 50H46',t,5)+dot(32,29,3,a,1)
  return v+path('M19 13L24 9L32 17L40 9L45 13L38 24L32 17L26 24Z',d,2)+star(41,27,.56,t)+dot(32,29,2,a)+dot(32,38,2,a)
 }
 if(i===2){
  const band=path('M16 11H48V19H16Z',d,2)+dot(32,15,2.5,t)
  if(hem==='pleat')return path('M16 15H48L58 48Q32 58 6 48Z',p)+line('M24 18L19 46M32 20V48M40 18L45 46',d,4)+line('M11 45Q32 52 53 45',t,3)+band
  if(hem==='puffs')return pair(path('M16 14H32V42Q24 54 11 48Q2 36 16 14Z',p)+path('M11 46L29 44V52L12 54Z',t,1.8)+gem(18,32,5,a))+band
  const short=hem==='shorts'
  return path(short?'M16 14H48L54 44H36L32 32L28 44H10Z':'M16 14H48L53 55H35L32 32L29 55H11Z',p)+
   line('M15 20Q16 27 23 27M49 20Q48 27 41 27',t)+line(short?'M15 39h11m12 0h11':'M18 30l-2 20M46 30l2 20',t,3)+band
 }
 if(i===3){
  let v=''
  if(shoe==='flats')v=path('M3 19L10 20Q18 29 24 19Q43 19 43 33Q24 40 3 34Z',u)+line('M6 22Q16 31 26 21',t,3)+gem(27,23,5,a)
  else{
   const h=shoe==='boots'?4:shoe==='high'?9:17
   v=path('M4 '+h+'H23L27 20Q43 22 43 34Q24 39 4 35Z',u)+line('M7 '+(h+4)+'H21',t,4)
   v+=shoe==='boots'?path('M4 18H26V25H4Z',d,1.6)+gem(21,22,4,a):
    line('M7 24L15 29L25 23',a,4)+line('M25 18L21 22M31 22L27 26',milk,2.6)
  }
  v+=path('M3 32Q21 36 44 31V38Q24 42 3 38Z',milk,2)
  return '<g transform="translate(1 2) scale(.9)">'+v+'</g><g transform="translate(16 18)">'+v+'</g>'
 }
 switch(pack){
  case 'wings':
   if(key==='moth')return pair(path('M32 27Q2 -4 4 16Q5 28 16 32Q4 36 7 48Q11 62 32 39Z',g)+dot(13,18,6,d)+dot(13,18,3,a)+dot(16,44,4,d)+dot(16,44,2,a))+gem(32,32,9,t)
   return pair(path('M32 30L3 11Q4 23 10 28L5 28Q11 40 18 41L13 42Q17 53 32 50Z',g)+
    line('M10 21L26 34M13 32L26 40',t,3))+gem(32,32,12,t)+gem(32,32,7,a)
  case 'rocket':return pair(path('M7 43V23L15 10L23 23V43L19 49H11Z',g)+line('M8 28H22M8 39H22',t,4)+path('M10 49H20L15 59Z',a,1.7))+
   path('M22 44V13L32 5L42 13V44Z',d)+gem(32,26,8,t)
  case 'fins':return pair(path('M26 22L4 14Q6 43 26 46Z',a)+line('M10 23L19 33',t,3))+
   path('M32 18Q10 -1 29 24H35Q54 -1 32 18Z',a)+dot(32,36,19,g,2)+pair(dot(25,34,6,t)+dot(25,34,3,ink)+dot(24,33,1,milk))+line('M29 45h6',milk,3)
  case 'petals':return Array.from({length:8},(_,i)=>'<g transform="rotate('+45*i+' 32 32)">'+dot(32,14,9,i%2?g:a,2)+'</g>').join('')+dot(32,32,13,t,2)+dot(32,32,7,a)
  case 'drum':return dot(32,34,25,g,2)+dot(32,31,24,d,2)+dot(32,31,18,t)+
   (key==='eclipse'?dot(32,31,14,a)+dot(36,28,11,d):key==='stereo'?dot(32,31,14,d)+dot(32,31,6,a):star(32,31,1.42,g))
  case 'picnic':return path('M15 25Q17 -8 32 17Q47 -8 49 25',d)+path('M7 23H57L51 51Q32 58 13 51Z',g)+
   line('M13 36H51M15 44H49M23 30V49M41 30V49',t,3)+path('M6 20H58V29H6Z',a,2)+dot(32,27,6,t,1.7)
  case 'roll':return path('M12 20H52V53Q32 59 12 53Z',g)+path('M10 10H54Q61 17 54 24H10Q3 17 10 10Z',a)+
   line('M19 11V24M45 11V24',d,5)+path('M19 34H45V49H19Z',t,2)+line('M22 40H41',d)
  case 'kite':return line('M32 42Q24 58 44 58',d,3)+path('M7 24L32 4L57 24L32 52Z',g)+path('M7 24H57L32 52Z',a,1.8)+gem(32,25,11,t)
  default:return path('M21 18V10Q32 4 43 10V18Z',d)+path('M8 16H56V51Q32 56 8 51Z',g)+
   path('M8 16H56V31L32 40L8 31Z',t)+path('M28 32H36V44H28Z',a,2)
 }
}
