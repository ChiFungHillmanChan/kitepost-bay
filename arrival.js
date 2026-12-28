// Start drawing on the first available frame. Never extend a route or hold
// input for an animation. The cover belongs to one scene, even on rapid trips.
const arrival=(()=>{
 let location='',first=true,waiting=false,cleanup=0
 const start=()=>{
  const key=[slot,S.d,S.room,!!S.pier].join('/')
  if(location===key)return
  location=key
  lastPortal=''
  $('toasts').style.opacity=0
  const label=S.room?roomName(S.room):S.pier?t('Star Pier','星光碼頭'):districtName(S.d)
  clearTimeout(cleanup)
  if(first){
   $('launchStatus').textContent=t('Arriving at ','即將抵達')+label
   waiting=true
   return
  }
  dismiss()
  if(!S.transitions||S.calm||modal.open)return
  const screen=$('landfall')
  screen.className='arriving'
  const emblem=S.room?({post:'book',jobs:'jobs',cottage:'home',glasshouse:'home',bakery:'market',packhouse:'market',windloft:'kite',tidehall:'park'})[S.room]:''
  $('placeStamp').innerHTML=(S.pier?pierArt.badge('coaster'):emblem?icon(emblem,48):routeStamp(S.d))+'<span>'+label+'</span>'
  screen.hidden=false
  waiting=true
 }
 function dismiss(){
  clearTimeout(cleanup);cleanup=0
  waiting=false
  if(!first)$('daybreak').hidden=true
  $('landfall').hidden=true
 }
 function painted(){
  if(!waiting)return
  waiting=false
  const opening=first
  first=false
  if(!S.transitions||S.calm||modal.open||travelTimer){dismiss();return}
  if(opening)$('daybreak').className='depart'
  else $('landfall').className='unfold'
  cleanup=setTimeout(dismiss,opening?880:1150)
 }
 function interrupt(){
  if(first)return
  if(cleanup||waiting)dismiss()
 }
 return {start,painted,interrupt}
})()
