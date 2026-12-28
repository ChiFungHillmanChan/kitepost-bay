// One destination per walk. The ring sits on the last *walkable* point,
// the outline stays on the chosen object, and the chip cancels both.
const wayfinding=(()=>{
 let last=null,sign=null,wordMode=false
 function first(){
  return !S.n&&!S.d&&!S.room&&!S.pier&&!S.club?.lens&&!crew.on
 }
 function title(){
  const active=first(),miss=active?need():[]
  document.body.classList.toggle('firstPost',active)
  $('task').classList.toggle('hasPip',active)
  const lens=!!S.club?.lens&&!dayTrip()&&!S.room&&!S.pier
  wordMode=lens
  if(lens){
   const head=t('Word walk','生字散步')+' · '+S.club.words.length+'/53'
   const tip=t('Tap an Aa sign','點 Aa 學生字')
   $('task').innerHTML=icon('book',39)+'<span><small>'+head+'</small><strong>'+tip+'</strong><em>'+t('Story book','故事簿')+'　›</em></span>'
   nameButton('task',head+' · '+tip+' · '+t('Open story','打開故事簿'))
  }
  if(active){
   const index=miss[0]?.i
   const call=S.nearby&&miss.length?t('Look up close','靠近尋找'):miss.length?t(['Red mailbox','Blue awning','Wooden bench'][index],['紅色信箱','藍色雨篷','木長椅'][index]):t('Talk to Pip','找小白交信')
   const action=S.nearby&&miss.length?t('Walk to find a star','走近物件找星星'):miss.length?t('Tap the star','點金星'):t('Ready to deliver','收集齊了')
   const head=t('Pip’s mail','小白的信')+' · '+(3-miss.length)+'/3'
   $('task').innerHTML='<span class="pipStamp">'+portrait('Pip',48)+'</span><span class="mailCall"><small>'+head+'</small><strong>'+call+'</strong><em>'+action+'</em></span><span class="chev">›</span>'
   nameButton('task',head+' · '+action+' · '+call+' · '+t('Open story','打開故事簿'))
  }
  last=undefined;paint()
 }
 function paint(){
  const next=target&&target.fn&&!patrol.active()&&!activeRide?target:null
  if(next===last&&($('walkChoice').hidden===(!next&&!wordMode)))return
  const chip=$('walkChoice'),group=$('expeditionDock')
  if(sign)sign.classList.remove('onRoute')
  last=next;sign=null
  chip.hidden=!next&&!wordMode
  group.classList.toggle('choosePath',!chip.hidden)
  hudBlocks=null
  if(chip.hidden)return
  if(!next){
   chip.innerHTML=icon('star',25)+'<span>'+t('Leave Aa','退出 Aa')+'</span>'
   nameButton('walkChoice',t('Leave Aa · Show story stars','退出 Aa，恢復故事星星'))
   chip.onclick=()=>{if(S.club?.lens)townLife.toggleLens()}
   return
  }
  const o=next.o
  sign=markers.find(m=>m.o===o)?.b
  sign?.classList.add('onRoute')
  const label=o.act?locationOf(o.i):o.en?who(o):sign?.getAttribute('aria-label')||t('Walk','步行')
  const action=sign?.classList.contains('wordPin')?t('Learn','學習'):o.act?t('Inspect','查看'):o.en?t('Talk','對話'):o.kind==='ride'?t('Board','上車'):o.id==='gate'?t('Depart','出發'):t('Go to','前往')
  chip.innerHTML='<span><small></small><b></b></span><i aria-hidden="true">×</i>'
  chip.querySelector('small').textContent=action
  chip.querySelector('b').textContent=label
  nameButton('walkChoice',action+' · '+label+' · '+t('Cancel walk','取消步行'))
  chip.onclick=()=>{if(target!==next)return;stop(true);paint();toast(t('Stopped here','已停下來'))}
 }
 function update(){
  const badge=$('helloSelf')
  if(badge){
   const ready=first()&&!target&&!S.found.length&&Math.abs(S.x-20)<.14&&Math.abs(S.z-20.5)<.14&&!S.stroll
   badge.hidden=!ready
   if(ready){
    const [x,y]=world.project(S.x,3.23,S.z)
    badge.style.left=Math.round(x)+'px';badge.style.top=Math.round(y-3)+'px'
   }
  }
  paint()
 }
 // Cycle places separately from the toolbar. Prioritise the next visible
 // stamp or ready host, then the nearest door, friends and counters.
 function choose(step){
  if(modal.open||preferences.open||travelTimer||activeRide||patrol.active()||!$('parkBar').hidden)return false
  const ready=S.n<12&&need().length===0
  const rank=({b,o})=>{
   if(b.classList.contains('wordPin'))return -210+distance(o)
   if(b.classList.contains('goal')&&!present(o.i))return -180+(o.i||0)
   if(b.classList.contains('main')&&ready)return -220
   return aimDistance(o)
  }
  const places=markers.filter(m=>!m.b.hidden&&m.b.getClientRects().length&&!m.b.disabled)
   .sort((a,b)=>rank(a)-rank(b))
  if(!places.length)return false
  const i=places.findIndex(m=>m.b===document.activeElement)
  const {b}=places[i<0?0:(i+step+places.length)%places.length]
  if(target){stop(true);paint()}
  b.focus({preventScroll:true})
  return true
 }
 return {title,update,first,choose}
})()
// Both views show the postbox, awning and bench as well as the courier.
// The chosen zoom and close camera still take precedence.
function postCentre(mid,width){
 if(S.room||S.stroll||crew.on||S.pier||width>=39.5)return mid
 const focus=x=>S.d<4?streetBar.pairFrame(x,width):x
 if(!S.d&&(!S.n||S.club?.lens)){
  const lo=width*.42
  return focus(Math.min(mid,Math.max(S.x-lo,finds[0].x-3+width*.5)))
 }
 // At phone width keep a few steps in sight on the seaward side of
 // the courier. In particular, do not hide a door just left of home.
 const side=Math.max(.129*width,.5*width-5.86)
 return focus(Math.max(S.x-side,Math.min(mid,S.x+side)))
}
// Keep both couriers off the bezel while visiting the islands on a phone.
// As the walkers fan out, the frame widens smoothly and the extra edge
// allowance gives way to the original full-plaza camera.
function islandCentre(mid,width){
 if(!crew.on||S.room||S.stroll||S.d<4||width>=40)return mid
 const gap=Math.abs(S.x-crew.x)*.5,near=(S.x+crew.x)*.5
 const cap=Math.max(0,.407*width-gap)
 const blend=Math.max(0,Math.min(1,(width-26)/14))
 const room=Math.min(cap,.203*width)*(1-blend)+cap*blend
 return Math.max(near-room,Math.min(mid,near+room))
}
