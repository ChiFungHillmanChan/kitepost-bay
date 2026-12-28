// A harbour hop. The same offline wardrobe, companion colours and guest
// outfit as on the boarding deck. These portraits are single still poses.
const seaplane=(()=>{
 function party(){
  const guests=[['player',t('You','你'),lifeStyle(),0]]
  if(crew.on)guests.push(['guest',t('Player 2','玩家二'),crew.look(),0])
  const c=S.club
  if(c?.pet&&!c.rest)guests.push(['pet',townLife.petName(c.pet),{kitFox:bayFox.wardrobe()},0])
  if(S.n>=3&&!S.dotRest)guests.push(['dot',t('Dot','點點'),{},7])
  const pal=PAL.self()
  if(pal)guests.push(['friend',residentName(pal),{little:pal.index},0])
  return guests
 }
 function faces(root,list){
  for(const [i,[id,label,look,role]] of list.entries()){
   const holder=root.querySelector('[data-window="'+id+'"]')
   if(!holder)continue
   castView(holder,look,role,i%2?-.079:.062,'still')
   const pic=holder.querySelector('canvas')
   if(pic){
    holder.classList.toggle('jetPixels',pic.width<100)
    pic.setAttribute('aria-hidden','true')
   }
   holder.setAttribute('role','img')
   holder.setAttribute('aria-label',label)
  }
 }
 function windows(list){
  return list.map(([id],i)=>'<span class="portWindow" data-window="'+id+'" style="--seat:'+i+'"></span>').join('')
 }
 function stub(list){
  return '<div class="skyStub travellers"><div class="passCrew">'+windows(list)+'</div><span>'+
   t('Window seat','窗邊座位')+' 1A'+(list.length>1?' · '+list.slice(1).map(a=>a[1]).join(' + '):'')+'</span><b>'+t('Free return','免費來回')+'</b></div>'
 }
 function sky(sunset){
  const v=sunset?'#ffe1be':'#fffdf1',u=sunset?'#f3a997':'#afecfa'
  const cloud='<path d="M2 46Q1 29 21 29Q31 5 52 20C77 -13 111 4 114 28Q141 20 151 46Z" fill="'+v+'"/><path d="M1 48H152M25 55H103" stroke-width="5" stroke-linecap="round" stroke="'+u+'"/>'
  const gull='<path d="M-14 2Q-9 -3 0 4Q5 -5 14 -4" fill="none" stroke="'+v+'" stroke-width="4" stroke-linecap="round"/>'
  return '<svg aria-hidden="true" class="airWisps" viewBox="0 0 520 278" preserveAspectRatio="xMidYMid slice">'+
   '<g class="flightClouds"><g transform="translate(-61 85)">'+cloud+'</g><g transform="translate(362 128) scale(.86)">'+cloud+'</g>'+
   '<g transform="translate(156 43) scale(.44)">'+cloud+'</g><g transform="translate(150 123) scale(.61)">'+gull+'</g>'+
   '<g transform="translate(119 142) scale(.46)">'+gull+'</g><g transform="translate(314 76) scale(.72)">'+gull+'</g></g></svg>'
 }
 function cabin(back,list){
  const portholes=Array.from({length:5},(_,i)=>{
   const x=285-44*i,empty=i>=list.length
   return '<g transform="translate('+x+' 85)" stroke-width="3.1"><circle r="21.4" fill="#fff2c2"/><circle r="18.5" fill="'+(empty?'#72c8e4':'#37648f')+'" stroke-width="2"/>'+
    (empty?'<path fill="#ceffff" stroke="none" d="M-16 4L3 -16Q10 -15 13 -11L-11 12Q-15 9 -16 4M-7 15L15 -7L16 -3L-3 16Z"/>':'')+
    '<path fill="none" stroke="#fff" stroke-linecap="round" d="M-15 -14Q-10 -19 -4 -19"/></g>'
  }).join('')
  // A letter-shaped tail, a brass nose, two pontoon floats and a visible
  // arrival wake. Reverse the airframe only, leaving designs readable.
  return `<div class="skyPath${back?' homebound':''}">
   <div class="flyplane">
    <svg class="airframe" aria-hidden="true" viewBox="0 0 384 198" fill="#ff604a" stroke="#532e41" stroke-linejoin="round" stroke-linecap="round" stroke-width="4">
     <path d="M178 67L134 13Q132 8 143 8H178L242 65Z" fill="#ffbf36"/>
     <path d="M144 18H184L196 29H155Z" fill="#ff7055" stroke="none"/>
     <path d="M77 113L41 84L8 22Q5 15 14 15H40Q49 15 53 24L97 70" />
     <path d="M22 53L12 26H46L66 53Z" fill="#ffbe2f" stroke="none"/>
     <g transform="translate(28 29) rotate(-7)" stroke-width="2.1"><rect width="23" height="15" rx="3" fill="#fffae8"/><path d="M2 2L11.5 10L21 2" fill="none"/></g>
     <g stroke-width="5" fill="none"><path d="M155 121L130 161H298L272 116M211 118L236 158L271 118"/><path d="M151 124L132 158M244 157L267 125" stroke="#bd9c73" stroke-width="1.7"/></g>
     <path d="M92 157H309Q301 172 281 172H123Q107 172 92 157Z" fill="#2773a5"/>
     <path d="M49 70L162 48Q172 46 184 46H290Q304 46 317 57L338 81L355 88L351 112Q332 131 298 131H165Q148 131 138 127L61 99Q50 93 49 70Z" fill="#fff3cd"/>
     <path d="M51 80L89 86Q136 110 162 110H351V116Q332 131 298 131H165Q148 131 138 127L61 99Q51 94 51 80Z"/>
     <path d="M129 116L153 124H300Q323 124 328 119H169Z" stroke="none" fill="#cc4250"/>
     <path d="M100 68L175 52H291Q301 52 308 57" fill="none" stroke="#fff"/>
     <path d="M303 60Q318 61 333 83H315Z" fill="#6cd6e4" stroke-width="3"/>
     <path d="M318 76L321 72" stroke="#fcffff"/>
     <path d="M72 73Q49 64 14 68L6 76L63 90Z" fill="#ffbf30"/>
     <path d="M23 74L47 76" stroke="#fff4d3"/>
     ${portholes}
     <path d="M105 172H328Q318 189 290 189H137Q117 187 105 172Z" fill="#3298bd"/>
     <path d="M129 177H306" stroke="#9bfff5" stroke-width="3"/>
     <path d="M214 130L190 172M283 132L300 172" stroke-width="6"/>
     <path d="M180 112H239L164 181H104Q94 178 106 167Z" fill="#ffbc35"/>
     <path d="M120 158L133 148H199L187 158Z" fill="#f85d44" stroke="none"/>
     <path d="M117 169L167 169M185 118H219" stroke="#fff5b5"/>
     <path d="M338 82H350Q366 97 351 116H337Z" fill="#f43d40"/><path d="M352 87L361 95V104L352 110Z" fill="#ffc041"/>
     <path d="M367 100Q384 79 363 49Q356 55 361 90L367 100Q350 124 367 151Q376 144 368 110Z" class="propeller" fill="#244b78"/>
     <circle cx="365" cy="99" r="9" fill="#ffbb24"/>
     <path d="M362 97L365 95" stroke="#fff" stroke-width="3"/>
     <g class="floatWake" fill="none" stroke="#d5ffff" stroke-width="4">
      <ellipse cx="212" cy="194" rx="131" ry="9" fill="#257c9e" opacity=".51" stroke="none"/>
      <path d="M96 190Q119 184 139 191T178 192M187 191Q212 189 237 193T291 191Q318 186 329 191M146 200Q180 202 203 200M244 202Q275 201 294 198"/>
      <g class="floatSpray" fill="#a5f7f6" stroke="white" stroke-width="3">
       <path d="M65 191Q85 188 83 180Q79 169 95 179Q101 173 107 182Q109 169 116 182L132 191"/>
       <path d="M274 191Q300 185 310 174Q319 168 315 180Q323 176 327 182Q342 163 339 175Q336 183 351 190"/>
       <circle cx="77" cy="161" r="4"/><circle cx="336" cy="157" r="6"/><circle cx="352" cy="170" r="3"/>
      </g>
     </g>
    </svg>
    ${windows(list)}
   </div>
  </div>`
 }
 function label(root,list){
  for(const [id,name] of list){
   const icon=root.querySelector('[data-window="'+id+'"]')
   if(icon)icon.setAttribute('aria-label',name)
  }
 }
 return {party,faces,stub,sky,cabin,label}
})()

