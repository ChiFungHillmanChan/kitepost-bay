// The map, animated crossing and souvenir stamps share six hand-drawn landmarks.
function landmark(d){
 if(beyond(d))return portEmblem(beyond(d))
 const wheel=Array.from({length:10},(_,j)=>{
  const angle=Math.PI*j/5,x=(24*Math.sin(angle)).toFixed(2),y=(-24*Math.cos(angle)).toFixed(2)
  const shade=['#f85880','#ffbd39','#1db6bb','#7060cf'][j%4]
  return '<path d="M0 0L'+x+' '+y+'" stroke="#dc5d4a"/><g transform="translate('+x+' '+y+')" stroke-width="1.21">'+
   '<rect x="-4.2" y="-2" width="8.4" height="8" rx="3" fill="#92e6fb"/>'+
   '<path d="M-5-1Q-4-7 0-6Q4-7 5-1ZM-4 2H4Q4 7 0 7Q-4 7-4 2Z" fill="'+shade+'"/><path d="M-2 0v1" stroke="#fff"/></g>'
 }).join('')
 const blades=Array.from({length:4},(_,j)=>'<g transform="rotate('+(j*90+26)+')"><path d="M0 0V-27H8V-8H0" fill="#fff6d1"/><path d="M0 -14H8M0 -21H8" stroke="#b66740" stroke-width="1.5"/></g>').join('')
 return '<g stroke="#483449" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.25">'+[
  '<path d="M-15 0L-10 -39H10L15 0Z" fill="#fffcec"/><path d="M-11 -30H11L12 -22H-12ZM-13 -12H13L14 -4H-14Z" stroke="none" fill="#ed5642"/><path d="M-10 -39V-52H10V-39ZM-14 -39H14V-35H-14Z" fill="#ffcd41"/><path d="M-13 -52L0 -61L13 -52Z" fill="#fc654f"/><path d="M-4 -39V-52M4 -39V-52M-4 0V-9H4V0" fill="#4378a1"/><circle r="3.5" cy="-18" fill="#9be9e9"/>',
  '<path d="M-7 0L-3 -39H4L9 0Z" fill="#df8851"/><path d="M-8 -47C-28 -54 -38 -18 -18 -15Q-11 -10 0 -16C24 -6 39 -37 15 -44Q6 -59 -8 -47Z" fill="#6fcb59"/><path d="M-16 -35Q-17 -40 -8 -43M-9 -31Q-9 -36 -5 -37" stroke="#c8ff82" stroke-width="4"/>'+
   [-15,12,-1].map((u,j)=>'<g transform="translate('+u+' '+[-22,-32,-45][j]+')"><path d="M0 0Q-5 -1 -3 -9Q5 -11 4 -3C13 6 -12 9 -4 0Z" fill="#ffe147"/><path d="M0 -7L2 -12"/></g>').join(''),
  '<g transform="translate(0 -28)"><path d="M-17 28L0 0L17 28Z" fill="none" stroke="#3c6091" stroke-width="5"/><circle r="24" fill="none" stroke="#fff9da" stroke-width="4"/>'+wheel+'<path d="M0 7Q-13 2-10-5L-6-4Q-6-10 0-7Q6-10 6-4L10-5Q13 2 0 7Z" fill="#fb638c"/><circle cy="2" r="6" fill="#fff3d8" stroke-width="1.5"/><path d="M-2 1h.1M2 1h.1M-1 4h2" stroke-width="1.5"/></g>',
  '<path d="M-17 0L-11 -35H11L17 0Z" fill="#fff4d7"/><path d="M-15 -32L0 -51L15 -32Z" fill="#fa755c"/><path d="M-4 0V-11H4V0" fill="#ab5e3e"/><g transform="translate(0 -34)">'+blades+'<circle r="4" fill="#ffc741"/></g>',
  '<path d="M-21 0Q-11 -13 -22 -34H22Q10 -13 21 0Z" fill="#d48645"/><path d="M-25 -28C-41 -30 -31 -51 -19 -47C-15 -65 13 -63 17 -49C35 -53 40 -26 21 -26Q13 -19 2 -26Q-14 -19 -25 -28Z" fill="#ff9ab9"/><path d="M-7 -16V-14M7 -16V-14M-3 -10Q0 -7 3 -10" stroke-width="3"/><path d="M-12 -43Q-6 -54 4 -51M-23 -39L-22 -40" stroke="#ffe2e6" stroke-width="5"/><path d="M12 -37L16 -41 20 -37 16 -33Z" fill="#fff9dd"/>',
  '<path d="M-23 0V-26H23V0Z" fill="#fff5d1"/><path d="M-25 -21A25 25 0 0 1 25 -21Z" fill="#8170e5"/><path d="M-27 -21H27V-17H-27Z" fill="#ffc644"/><path d="M-15 -25Q-14 -34 -6 -36" stroke="#bbccff" stroke-width="4"/><path d="M-6 0V-8Q0 -16 6 -8V0ZM-17 -11H-12V-6H-17ZM12 -11H17V-6H12Z" fill="#78deee"/><g transform="translate(1 -46) rotate(-29)"><path d="M-10 -4H19V4H-10Z" fill="#6e61c1"/><path d="M-13 -2H-10V2H-13ZM15 -6H20V6H15Z" fill="#fdd260"/></g>'
 ][d]+'</g>'
}
function routeStamp(d){
 const sky=beyond(d)?.floor||['#8eddff','#95eeee','#86d9fc','#fddf9e','#ffc8cc','#5859ae'][d]
 return '<svg viewBox="0 0 128 80" class="routeStamp" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="128" height="80" rx="8" fill="'+sky+'"/>'+
  '<circle cx="99" cy="18" r="11" fill="#fff8b2"/><path fill="#fffdf1" d="M0 23Q4 17 11 20C16 6 31 12 32 19Q39 17 40 23ZM107 31Q113 25 118 27Q122 20 128 25V31Z"/>'+
  '<path d="M0 51Q22 17 46 46Q64 23 95 47Q109 26 128 41V65H0Z" fill="'+(d===5?'#4b5991':'#60b999')+'"/><path d="M0 55H128V80H0Z" fill="#40c7d2"/><path d="M0 68Q11 66 21 71T44 72M97 70L108 68M113 70H128M5 76H25" stroke="#bcffff" stroke-width="2" fill="none"/>'+
  '<ellipse cx="64" cy="62" rx="51" ry="12" fill="#ffdc85"/><ellipse cx="64" cy="59" rx="49" ry="10" fill="#98d85c"/><g transform="translate(64 63) scale(.85)">'+landmark(d)+'</g></svg>'
}
function harbour(plane=false,back=false,origin=0,d=2,sunset=false){
 const blocks=Array.from({length:32},(_,i)=>{
  const y=190-(i*13)%47-(i%4)*7,x=i*29-8
  return '<path fill="'+['#83bfc9','#78adbc','#5597ad','#97cdc7'][i%4]+'" d="M'+x+' 216V'+y+'h26V216Z"/><path stroke="'+(sunset?'#ffdd98':'#c7ebdc')+'" stroke-width="4" stroke-dasharray="3 5" d="M'+(x+6)+' '+(y+4)+'v40m7-40v40m7-40v40"/>'
 }).join('')
 const waves=Array.from({length:57},(_,i)=>'<path d="M'+(i*119%886)+' '+(223+i*47%95)+'h'+(17+i*7%44)+'" stroke="'+(i%3?'#95eee9':'#34b3c9')+'" stroke-width="4" stroke-linecap="round"/>').join('')
 const port=(x,place)=>'<g transform="translate('+x+' 217) scale(2.6)">'+landmark(place)+'</g>'+
  '<path d="M'+(x-81)+' 231h170m-157 1v17m133-17v17" stroke="#ae6241" stroke-width="9"/><path d="M'+(x-81)+' 227h170" stroke="#ffcf75" stroke-width="5"/>'
 const cloud='<path d="M18 71q11-25 40-19a41 41 0 0 1 77 12q31-9 39 15H18Z"/>'
 const stars=sunset?Array.from({length:18},(_,j)=>'<path d="M'+(30+j*49)+' '+(12+j*17%88)+'l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff5c4"/>').join(''):''
 const sky=sunset?'#dd9dcd':'#88ddff',sea=sunset?'#6bb4d0':'#48cdd6'
 return `<svg class="bayart" viewBox="0 0 900 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><linearGradient id="skyFade" x2="0" y2="1"><stop stop-color="${sky}" stop-opacity="${plane?0:1}"/><stop offset="1" stop-color="${sunset?'#ffc275':'#fbffd0'}"/></linearGradient></defs>
 <rect width="900" height="240" fill="url(#skyFade)"/>${stars}<circle cx="602" cy="${sunset?132:76}" r="49" fill="#fff4a2"/>
 <g class="flightClouds" fill="${sunset?'#ffcbab':'#fffee7'}">${cloud}<g transform="translate(616 -19)">${cloud}</g><g transform="translate(286 33) scale(.68)">${cloud}</g></g>
 <path fill="#68c6bd" d="M0 157Q80 38 190 143Q251 116 328 151Q454 56 500 141Q548 110 615 164Q739 31 900 136V222H0Z"/>
 <path fill="#409a99" d="M0 146L28 108L100 158L244 179L361 154L434 196L590 155L629 175L797 123L900 180V220H0Z"/>
 ${blocks}<rect width="900" y="210" height="110" fill="${sea}"/><g class="flightWaves">${waves}</g>
 <path d="M0 188Q76 150 204 211L260 270L194 293H0Z" fill="#ffd37f"/><path d="M0 177L90 151L195 209L238 264L166 275H0Z" fill="#94cf58"/>
 <path d="M900 170L737 189L680 254L775 279H900Z" fill="#ffe6a5"/><path d="M900 165L757 182L699 240L774 263H900Z" fill="#99db77"/>
 ${port(105,back?d:origin)}${port(795,back?origin:d)}
 <g class="flightSail" stroke="#413453" stroke-width="4" stroke-linejoin="round">
 <g transform="translate(388 279)"><path d="M-48 -11H61L47 4H-35Z" fill="#f76642"/><path d="M0 -15V-78L40 -15ZM-7 -15H-41L-7 -63Z" fill="#fff6da"/></g>
 </g>
 ${plane?`<path d="M205 207Q437 -48 700 196" fill="none" stroke="#fff9ce" stroke-width="6" stroke-dasharray="5 14" stroke-linecap="round"/>
 `:''}</svg>`
}
function goMap(){if(dayTrip())worldChart(S.d);else bayAtlas()}
const flightNo=()=> 'KB '+String(S.flights+1).padStart(3,'0')
function gateDesk(dest,sunset=false){
 const d=Number.isInteger(dest)?dest:S.d<2?2:0
 const destinations=[0,1,2,3,4,5,...farLands.map(w=>w.d)].filter(i=>(i>>1)!==(S.d>>1))
 const options=destinations.map(i=>'<option value="'+i+'"'+(i===d?' selected':'')+'>'+districtName(i)+'</option>').join('')
 const list=seaplane.party()
 const pass='<div class="skyPass"><div class="skyStub"><b>'+art('I19',32)+' '+flightNo()+'</b><span>'+t('Gate ','閘口 ')+String.fromCharCode(65+S.d)+'</span></div>'+
  '<div class="skyRoute">'+routeStamp(d)+'<div><small>'+t('From ','出發地 ')+districtName(S.d)+'</small><strong>'+districtName(d)+'</strong></div></div>'+
  seaplane.stub(list)+'</div>'
 panel(t('Boarding pass','登機證'),pass+'<label class="tripPicker">'+t('Fly to','飛往')+'<select id="tripDest">'+options+'</select></label><div class="row center" id="tripTime"></div>',[
  [dayTrip()?t('Stay','留下'):t('Stay here','留在這裏'),closePanel],...(dayTrip()?[[seaMail.heading(),seaMail.desk,'mailLink']]:[]),[t('Board','登機'),()=>travel(d,null,sunset),'primary']
 ],()=>gateDesk(d,sunset))
 seaplane.faces($('body').querySelector('.travellers'),list)
 $('tripDest').onchange=e=>{gateDesk(+e.target.value,sunset);$('tripDest').focus()}
 for(let evening of [false,true]){
  const label=evening?t('Sunset','黃昏'):t('Daytime','日間')
  const b=btn('<i aria-hidden="true" class="skySwatch'+(evening?' dusk':'')+'"></i>'+label,()=>{
   sunset=evening
   for(let choice of $('tripTime').children){
    choice.classList.toggle('selected',choice===b);choice.setAttribute('aria-pressed',choice===b)
   }
  },evening===sunset?'selected':'')
  b.setAttribute('aria-pressed',evening===sunset);$('tripTime').append(b)
 }
}
function travel(d,after,sunset=null){
 if(activeRide||travelTimer||!Number.isInteger(d)||d<0||d>5+farLands.length)return
 midwayPlay.closeBar()
 if(S.room){exitRoom(true);if(S.room)return}
 closePanel();stop()
 if(d===S.d){if(after)after();return}
 const origin=S.d,fly=(d>>1)!==(origin>>1),back=origin>d
 const trip=$('flight'),traveller=S,player=slot
 let phase=0,stepTimer,paused=false
 const duration=S.calm?850:fly?5000:900
 let remaining=duration,started
 // A landing or a return consumes only this journey. An old skip
 // button, a timer or a click under the options dialog cannot cash a ticket.
 const finish=(turnBack=false)=>{
  if(!travelTimer||!trip.contains(skip)||preferences.open)return
  clearTimeout(travelTimer);clearTimeout(stepTimer);travelTimer=0;trip.hidden=true;trip.replaceChildren()
  $('hud').inert=$('pins').inert=false
  if(traveller!==S||player!==slot||S.d!==origin||S.room){refresh();return}
  if(turnBack){
   refresh()
   toast(t('Back at ','已折返')+(S.pier?t('Star Pier','星光碼頭'):districtName(origin)))
   $('gomap')?.focus({preventScroll:true})
   return
  }
  // Take the snapshot after any language, mute or theme changes made
  // on board. A failed redraw must not undo those saved preferences.
  const before={...S,tickets:{...S.tickets}}
  const seatmate=crew.on?{x:crew.x,z:crew.z,theta:crew.theta}:null
  const restore=()=>{
   version='';refresh()
   if(seatmate&&valid(seatmate.x,seatmate.z))Object.assign(crew,seatmate)
  }
  delete S.pier
  S.d=d;S.x=fly?20:(d%2?3.45:36.55);S.z=fly?edgeZ(d)-1:17;S.theta=fly?0:d%2?1.57:-1.57
  if(fly&&(d===4||d===5)&&typeof sunset==='boolean')S.novaSky=+sunset
  if(fly){S.flights++;S.tickets[d>>1]??=S.flights}
  try{refresh()}catch(error){
   S=before;if(sessions[slot]===traveller)sessions[slot]=before;restore();toast(t('Back at your gate. Try travelling again.','已返回原來的閘口。請重試。'));return
  }
  if(!save()){restore();return}
  questBook.entered()
  if(after)after();else toast(dayTrip()?districtName(d):d>=4?t('Meet ','找')+islandGuideName()+t(' to play!','玩遊戲！'):(fly?t('Landed at ','已抵達 '):'')+districtName(d))
 }
 const arrive=()=>finish()
 function label(){
  $('flightTitle').textContent=districtName(origin)+' → '+districtName(d)
  const phases=t(['Takeoff','Over the bay','Landing'],['起飛','飛越海灣','降落'])
  $('fare').textContent=fly?flightNo()+' · '+(S.calm?t('Free flight','免費航班'):phases[phase]):t('Along the coastal trail','海岸步道')
  $('skip').textContent=t('Skip','跳過')
  $('holdFlight').textContent=paused?t('Resume','繼續'):t('Pause','暫停')
  $('backFlight').textContent=t('Go back','折返')
  $('backFlight').title=t('Return to ','返回')+(S.pier?t('Star Pier','星光碼頭'):districtName(origin))
  $('backFlight').hidden=!fly||!paused&&!S.calm
  if(fly)seaplane.label(trip,seaplane.party())
  nameButton('skySettings',t('Settings','設定'))
 }
 function run(){
  started=performance.now()
  travelTimer=setTimeout(arrive,remaining)
  if(fly&&!S.calm){
   const update=()=>{
    const elapsed=duration-remaining+performance.now()-started
    phase=elapsed<1600?0:elapsed<3640?1:2;label()
    if(phase<2)stepTimer=setTimeout(update,(phase?3640:1600)-elapsed)
   }
   update()
  }
 }
 $('hud').inert=$('pins').inert=true
 const list=fly?seaplane.party():[]
 trip.className=(sunset?'sunset ':'')+(fly?'flying':'walking')
 trip.hidden=false
 trip.innerHTML='<div class="itinerary"><h2 id="flightTitle"></h2><span id="fare" role="status"></span></div><div class="panorama">'+(fly?seaplane.sky(sunset):'')+harbour(fly,back,origin,d,sunset)+(fly?seaplane.cabin(back,list):'')+'</div><div class="row"><button id="skySettings" aria-haspopup="dialog">'+icon('settings',26)+'</button><button id="holdFlight"'+(!fly||S.calm?' hidden':'')+'></button><button id="backFlight" hidden></button><button class="primary" id="skip"></button></div>'
 if(fly)seaplane.faces(trip,list)
 const skip=$('skip')
 function hold(pause){
  if(!trip.contains(skip)||paused===pause)return
  paused=pause;trip.classList.toggle('stilled',paused)
  if(paused){
   remaining=Math.max(1,remaining-(performance.now()-started))
   clearTimeout(travelTimer);clearTimeout(stepTimer)
  }else run()
  label()
 }
 $('holdFlight').onclick=()=>{if(!preferences.open)hold(!paused)}
 $('backFlight').onclick=()=>{if(paused||S.calm)finish(true)}
 $('skySettings').onclick=()=>{
  if(!trip.contains(skip))return
  const wasPaused=paused
  hold(true)
  openPreferences(label,()=>hold(wasPaused))
 }
 label();skip.onclick=arrive;skip.focus();run()
}
function travelAlbum(){
 const shores=t(['Hong Kong','Mainland coast','Garden Isles','Forest & ice','Lantern Sea','Maple Pass','Bamboo Strait','Moon & fire'],['香港','內地海岸','花園群島','冰雪森林','花燈海','楓葉嶺','竹海峽','月與火'])
 const count=shores.slice(0,3).filter((_,i)=>S.tickets[i]).length+Object.keys(S.rides?.cards||{}).length
 const tickets=shores.map((title,i)=>'<div class="ticket mini'+(S.tickets[i]?'':' pending')+'">'+routeStamp(i*2)+'<b>'+title+'</b><small>'+(S.tickets[i]?t('Arrival · Flight ','抵達 · 航班 ')+S.tickets[i]:t('Fly here to collect','搭飛機抵達即可收集'))+'</small></div>').join('')
 const seals=[4,5].map((d,i)=>{
  const wins=S.excursions?.[i]||0
  return '<button class="tripSeal'+(wins?'':' pending')+'" data-isle="'+d+'">'+(i?islandStar(true):islandBloom(0))+districtName(d)+'<small>'+(wins?t('Wins','勝出次數')+' · '+wins:t('Visit to earn','前往挑戰'))+'</small></button>'
 }).join('')
 panel(t('Travel album','旅行相簿')+' · '+count+'/8 · '+t('World flights','世界航班')+' '+shores.slice(3).filter((_,i)=>S.tickets[i+3]).length+'/5','<div class="tripBook">'+tickets+'</div>'+portBook.link()+postcardTable.link()+parkCards()+'<h3 class="section">'+t('Island seals','海島印章')+'</h3><div class="grid">'+seals+'</div>',[[t('Map','地圖'),goMap],[t('Gift post','禮物郵局'),townLife.post],[t('Visit the park','前往樂園'),()=>travel(2,park),'primary']],travelAlbum)
 $('cardTableLink').onclick=()=>postcardTable.choose()
 $('myPassport').onclick=()=>portBook.book()
 for(let b of $('body').querySelectorAll('[data-isle]'))b.onclick=()=>travel(+b.dataset.isle,()=>walkTo('heart'))
}
