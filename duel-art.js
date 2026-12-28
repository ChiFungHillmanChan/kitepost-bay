// A pocket-size stage built from cut paper. Only the flying foes, charged
// shields and falling sparks move. No frame or sound ever times a move.
function contestCast(){
 const tiles=[]
 return el=>{
  if(!el)return
  for(const spot of el.querySelectorAll('[data-actor]')){
   const index=+spot.dataset.actor
   if(!tiles[index]||tiles[index].large!==!!world.is3d){
    // The mirror checks connection to the document before it draws.
    castView(spot,index?crew.look():lifeStyle(),0,index?-.135:.135,'still')
    const tile=spot.firstChild
    if(!tile)continue
    tiles[index]={large:!!world.is3d,tile}
    tile.setAttribute('aria-hidden','true')
   }else spot.append(tiles[index].tile)
  }
 }
}
function contestHero(index){
 return '<span class="contestHero" data-actor="'+index+'" aria-hidden="true"></span>'
}
function signalSky(keep){
 const path=(d,c,edge='none',weight=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+weight+'" stroke-linejoin="round"/>'
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 const navy=keep?'#31234b':'#122b56',rim=keep?'#715384':'#2277b4',light=keep?'#f99761':'#6cffe2'
 const window=(x,y)=>path('M'+x+' '+y+'v-6l2-3 2 3v6Z',light)
 let s=rect(0,0,660,288,'url(#watchDusk)')+
  repeat(52,i=>{
   const x=17+(i*119%627),y=11+(i*269%121)
   return i%4?circle(x,y,i%3*.43+1,'#fffbd68c'):path('M'+x+' '+y+'l1.1 4 4 1-4 1-1 4-1-4-4-1 4-1Z','#fff1ad')
  })
 if(keep){
  s+=circle(482,71,53,'#f8bd8144')+circle(482,71,42,'#ffe6ac')+path('M0 123L72 95 92 107 180 84 242 128 319 93 425 134 569 71 660 114V258H0Z','#74477f')
  s+=path('M0 155L71 89 115 107 175 110 232 148 385 117 435 128 502 96 644 129 660 110V242H0Z','#523978')
  for(let [i,x] of [11,61,167,210,310,349,437,516,597,642].entries()){
   const h=100-(i%4)*11,y=201-h
   s+=rect(x-16,y,32,h,navy)+rect(x-12,y,10,h,rim)
   s+=path('M'+(x-25)+' '+y+'l25-40 25 40Z',i%2?'#973b63':'#b85158',navy,3)
   s+=rect(x-1,y-57,2,20,navy)+path('M'+x+' '+(y-58)+'l16 5-16 5Z',light)
   for(let j=0;j<3;j++)s+=window(x+5,y+16+j*17)
  }
  s+=rect(0,166,660,33,navy)+repeat(37,i=>rect(i*18,158,9,11,navy))
  s+=repeat(22,i=>window(i*30+12,185))
 }else{
  s+=circle(138,82,47,'#7966d8')+repeat(7,i=>rect(94,68+i*8,88,2+i*.43,'#f49bbc'))
  s+=repeat(27,i=>{
   const x=i*25,y=55+(i*81%71)
   return rect(x,y,26,200-y,i%2?'#3f4b93':'#273d82')+rect(x+1,y,22,3,i%4?'#b877d5':light)+
     repeat(3,j=>rect(x+2,y+9+j*9,10,3,i%4?'#f0b9ff':light))
  })
  for(let v of [0,1]){
   const y=179-v*12
   s+=path('M0 '+y+'C124 192 246 122 386 157S508 155 665 139','none',navy,16)
   s+=path('M0 '+y+'C124 192 246 122 386 157S508 155 665 139','none',light,2)
  }
  for(let x of [57,220,534,640]){
   s+=rect(x-8,78,16,124,navy)+rect(x-3,79,6,92,'#52bced')+circle(x,67,19,navy)+circle(x,67,13,light)+circle(x,67,8,'#ee69b5')
  }
 }
 s+=rect(0,194,660,98,navy)+rect(0,196,660,4,rim)+rect(0,202,660,2,light)
 s+=repeat(16,i=>path('M330 111L'+(i*78-250)+' 292','none',keep?'#fc8c7926':'#5ceade29',1.8))
 s+=repeat(5,i=>rect(0,210+i*i*5,660,2,rim))+
 repeat(20,i=>rect(i*33,247,27,4,keep?'#c0726d':'#72e0f4'))
 return '<svg class="signalSky" viewBox="0 0 660 288" aria-hidden="true" preserveAspectRatio="none"><defs><linearGradient id="watchDusk" x2="0" y2="1"><stop stop-color="'+navy+'"/><stop offset=".63" stop-color="'+(keep?'#f56c78':'#196caa')+'"/></linearGradient></defs>'+s+'</svg>'
}
function guardMagic(i){
 return '<span class="beam beam'+i+'" aria-hidden="true"><i></i></span>'
}
function incomingSpell(n,heroReady,boss){
 const shields=['#55dba9','#e47ab0','#ffab2e','#35c6ed','#9582fa','#ef5472']
 const c=shields[n]
 const heir=boss?'<path d="M27 15L25 1 42 10 54 -3 66 9 84 -1 81 15 56 21Z" fill="#ffce3e"/><path d="M49 11l6-7 6 7-6 7Z" fill="#ed535a"/>':''
 const pieces=[
  '<path d="M9 46Q-10 39 7 7L20 34M101 46Q120 39 103 7L90 34" fill="#87e8bb"/>',
  '<path d="M4 52Q-4 23 22 13H90Q110 27 105 52L91 67 20 67Z" fill="#a052ba"/><path d="M13 38L-2 34 10 56M96 37L111 34 100 56" fill="#ffe699"/>',
  '<path d="M15 55C-6 54 -9 21 14 16Q3 42 26 30M95 55C116 54 119 21 96 16Q107 42 84 30" fill="#f8664c"/>',
  '<path d="M19 69Q-10 60 1 22L19 29 9 14Q26 14 27 34M91 69Q120 60 109 22L91 29 101 14Q84 14 83 34" fill="#5ad6f0"/>',
  '<path d="M21 66L1 63 11 55 -3 30 14 35 7 4 42 27M89 66L109 63 99 55 113 30 96 35 103 4 68 27" fill="#9574db"/>',
  '<path d="M23 76C-3 66 -3 28 -5 20Q17 24 33 39Z M83 76C113 66 113 28 115 20Q93 24 77 39Z" fill="#ec4d60"/><path d="M6 32L18 48 9 46 25 62M104 32L92 48 101 46 85 62" fill="#ffe393"/>'
 ]
 const fur=heroReady?watchGuests[n][2]:c
 return '<svg class="inkImp imp'+n+'" viewBox="-7 -7 124 106" aria-hidden="true" stroke="#281c44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+
  pieces[n]+
  '<path fill="'+(n%2?'#ff9c43':'#55d6e9')+'" d="M24 40Q10 30 21 5Q25 22 45 24M86 40Q100 30 89 5Q85 22 65 24"/>'+
  '<path fill="'+fur+'" d="M20 57C11 4 99 4 91 57Q88 73 101 83Q85 89 76 79Q67 97 54 80Q44 94 31 78Q18 88 9 81Q22 73 20 57Z"/>'+
  '<path fill="#3f2658" d="M27 54C27 23 85 23 84 54C84 79 28 78 27 54Z"/>'+
  (heroReady?'<path d="M34 53Q41 40 47 53M63 53Q70 40 76 53" stroke="#fff3cf" fill="none"/>':'<path d="M32 42L49 49Q47 64 38 58Z M78 42L61 49Q63 64 72 58Z" fill="#ffdf7e"/><path d="M41 50v3M69 50v3" stroke-width="4"/>')+
  '<path fill="#ffc1bc" d="M48 61Q54 64 62 61Q55 71 48 61Z"/><path d="M53 19L57 11L61 18L68 21L60 24L56 30L52 24L45 21Z" fill="#ffed8e" stroke-width="1.7"/>'+
  '<path stroke="#ffaaa9" d="M29 62h7M74 62h7"/>'+heir+'</svg>'
}
function fireworksAt(lane){
 return '<div class="casting" aria-hidden="true" style="left:'+((lane+.5)/3*100)+'%">'+
 Array.from({length:13},(_,i)=>{
  const angle=i*2*Math.PI/13
  return '<i style="--x:'+Math.round(Math.cos(angle)*(31+i*3))+'px;--y:'+Math.round(Math.sin(angle)*(33+i*3))+'px;--spark:'+['#ffdf6a','#98f6ff','#fff8e1'][i%3]+'"></i>'
 }).join('')+'</div>'
}
