// A standard gamepad is optional. D-pad and shoulders step through controls,
// while the left stick stays available for movement and painting.
let gamepadIndex=null,padHeld=new Set(),padDirections=new Set(),padFocus=false
// Two standard controllers use the same two sets of actions as the keyboard.
// The second stick does not move the host's focus or cancel a walking route.
let secondPadIndex=null,secondHeld=new Set()
const padCodes=pad=>{
 const now=new Set()
 for(const [k,b] of pad.buttons.entries())if(b.pressed)now.add(k)
 const [x,z]=pad.axes
 for(const [i,on] of [z<-.39,z>.39,x<-.39,x>.39].entries())if(on)now.add(i+16)
 return now
}
function contestPad(player,press){
 if(!preferences.open&&modal.open&&($('pageBook')?.pad?.(player,press)||$('guestLens')?.pad?.(player,press)||$('parcelTask')?.pad?.(player,press)||$('letterView')?.pad?.(player,press)||$('kiteKnots')?.pad?.(player,press)||$('teaStage')?.pad?.(player,press)||$('wingGame')?.pad?.(player,press)||$('floatStage')?.pad?.(player,press)||$('seaRun')?.pad?.(player,press)||$('paperWindow')?.pad?.(player,press)||$('streetPlay')?.pad?.(player,press)))return true
 const board=$('portPlay')
 if(!board||preferences.open||!modal.open)return false
 const left=press(14)||press(18),right=press(15)||press(19),go=press(0),up=press(12)||press(16)
 if(board.pad?.(player,press))return true
 if(board.matches('.p-maze')){
  const down=press(13)||press(17)
  const d=left?0:up?1:down?2:right?3:-1
  if(d<0)return false
  board.key((player?['arrowleft','arrowup','arrowdown','arrowright']:['a','w','s','d'])[d])
  return true
 }
 if(board.dataset.hand!==undefined){
  if(press(2)){
   board.dataset.hand=String(1-Number(board.dataset.hand))
   showGameCursors(board)
   return true
  }
  player=+board.dataset.hand
 }
 if(board.matches('.p-type')&&press(3)){
  board.querySelector('[data-play=hood'+player+']')?.click()
  return true
 }
 if(board.matches('.p-guard')){
  if(left||right)board.key(player?(left?'arrowleft':'arrowright'):(left?'a':'d'))
  else if(go||up){
   if(board.querySelector('[data-play=fire]'))board.key(' ')
   else board.key(player?'arrowup':'w')
  }else if(press(7))board.key(' ')
  else return false
  return true
 }
 if(board.matches('.p-type')&&(left||right||go)){
  const before=board.querySelectorAll('.letterKeys')[player],pick=+board.dataset['cursor'+player]||0
  if(!before?.children.length)return false
  const n=before.children.length
  if(go)board.key(before.children[pick%n].dataset.play.toLowerCase())
  else board.dataset['cursor'+player]=(pick+(left?-1:1)+n)%n
  showGameCursors(board)
  return true
 }
 return false
}
function showGameCursors(board){
 if(!modal.open||!board)return
 const hand=board.dataset.hand===undefined?-1:+board.dataset.hand
 if(board.matches('.p-guard')){
  for(const [i,row] of [...board.querySelectorAll('.fighterKeys')].entries())row.classList.toggle('practiceHand',hand===i)
  return
 }
 if(!board.matches('.p-type'))return
 for(const [i,list] of [...board.querySelectorAll('.letterKeys')].entries()){
  const connected=hand>=0?hand===i:i?secondPadIndex!==null:gamepadIndex!==null
  for(const [j,b] of [...list.children].entries())b.classList.toggle('padPick',connected&&j===(+board.dataset['cursor'+i]||0))
 }
}
// A held direction on a controller can survive an app switch without a
// keyup. Wait for each previously attached pad to return to neutral once.
const pendingRelease=new Set()
let padsBlurred=false
function releasePads(){
 for(const index of [gamepadIndex,secondPadIndex])if(index!==null)pendingRelease.add(index)
 padHeld.clear();secondHeld.clear();padDirections.clear();crew.stick.clear()
}
window.addEventListener('blur',()=>{padsBlurred=true;releasePads()})
window.addEventListener('focus',()=>{padsBlurred=false})
function readyPad(pad){
 if(!pad||!pendingRelease.has(pad.index))return pad
 if(padCodes(pad).size)return null
 pendingRelease.delete(pad.index)
 return pad
}
function padPartner(pads){
 crew.stick.clear()
 const pad=readyPad(pads?.[secondPadIndex])
 if(!pad||!crew.on)return
 const held=padCodes(pad),press=n=>held.has(n)&&!secondHeld.has(n)
 if(preferences.open||travelTimer||!$('parkBar').hidden){secondHeld=held;return}
 if(activeRide){
  if(!modal.open)pairBoarding.pad(activeRide,press)
 }else if(modal.open){
  if([...held].some(press))contestPad(1,press)
 }else{
  for(const [i,k] of ['up','down','left','right'].entries())if(held.has(i+16)||held.has(i+12))crew.stick.add(k)
  if(press(0))crew.interact()
  else if(press(6))crew.wave()
  else if(press(10))actTool(1)
  else if(press(11))greetings.cycle(1)
 }
 secondHeld=held
}

function connectPad(e){
 if(e.gamepad.mapping!=='standard')return
 const index=e.gamepad.index
 if(gamepadIndex===null||index===gamepadIndex){gamepadIndex=index;padHeld.clear()}
 else if(secondPadIndex===null||index===secondPadIndex){secondPadIndex=index;secondHeld.clear()}
}
window.addEventListener('gamepadconnected',connectPad)
window.addEventListener('gamepaddisconnected',e=>{
 const index=e.gamepad.index
 pendingRelease.delete(index)
 if(index===gamepadIndex){
  gamepadIndex=secondPadIndex;secondPadIndex=null;padDirections.clear();padHeld.clear();padFocus=false
 }else if(index===secondPadIndex)secondPadIndex=null
 secondHeld.clear();crew.stick.clear()
})
// Include the same physical targets reached by touch and Tab. The shoulder
// buttons stay available when the D-pad is painting or choosing a letter.
function focusPad(dir){
 const scope=preferences.open?preferences:travelTimer?$('flight'):modal.open?modal:activeRide?$('rideHud'):!$('parkBar').hidden?$('parkBar'):$('hud')
 const roots=scope===$('hud')?[scope,$('pins'),$('kids')].filter(Boolean):[scope]
 const items='button:enabled,select:enabled,input:enabled,canvas[tabindex],summary,a[download]'
 const choices=roots.flatMap(root=>[...root.querySelectorAll(items)]).filter(b=>
  !b.closest('[inert]')&&b.tabIndex>=0&&(b.tagName==='SUMMARY'||!b.closest('details:not([open])'))&&b.getClientRects().length)
 if(!choices.length)return
 const i=choices.indexOf(document.activeElement)
 const el=choices[i<0?(dir===1?0:choices.length-1):(i+dir+choices.length)%choices.length]
 el.focus({preventScroll:true})
 if(scope!==$('hud'))el.scrollIntoView({block:'center',inline:'nearest'})
 padFocus=true
}
function padInput(){
 if(gamepadIndex===null||document.hidden||padsBlurred)return
 const pads=navigator.getGamepads?.(),pad=readyPad(pads?.[gamepadIndex])
 padPartner(pads)
 if(!pad){padDirections.clear();return}
 const now=padCodes(pad)
 const press=n=>now.has(n)&&!padHeld.has(n)
 padDirections.clear()
 const riding=activeRide||!$('parkBar').hidden
 if(!preferences.open&&!modal.open&&!travelTimer&&!riding){
  for(let [i,k] of ['w','s','a','d'].entries())if(now.has(16+i))padDirections.add(k)
  if(padDirections.size){target=null;route=[];padFocus=false}
 }
 if(!now.size&&padHeld.size&&!modal.open)storeState()
 if([...now].some(press)){
  document.documentElement.classList.add('usingPad')
  arrival.interrupt();unlock()
  let el=document.activeElement
  const dir=[12,13,14,15,16,17,18,19].find(press)
  if(patrol.active()&&!modal.open&&!preferences.open){
   if(press(0))patrol.fire(0)
   if(press(1)||press(9))patrol.pause()
   padHeld=now;return
  }
  if(($('wingGame')||$('streetPlay')||$('seaRun')||!padFocus||!modal.contains(el)||el===modal)&&contestPad(0,press)){padHeld=now;return}
  if(press(1)){
   if(preferences.open)closePreferences()
   else if(travelTimer)$('skip').click()
   else if(modal.open)closePanel()
   else if(activeRide)midwayPlay.leave()
   else if(riding)midwayPlay.closeBar()
   else{stop();el?.blur();padFocus=false}
  }else if(press(0)){
   if(el.id==='lifecv')el.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))
   else if(el.matches('button:enabled,input[type="checkbox"]:enabled,input[type="radio"]:enabled,summary,a[download]')&&el.getClientRects().length&&!el.closest('[inert]')&&(padFocus||preferences.open||modal.open||travelTimer||riding))el.click()
   else if(preferences.open||modal.open||travelTimer||riding)focusPad(1)
   else nearest()
  }else if(press(4)||press(5))focusPad(press(4)?-1:1)
  else if(dir!==undefined&&(modal.open||travelTimer||riding||dir<16)){
   const key=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'][dir%4],step=dir%2?1:-1
   if(!riding&&!preferences.open&&!modal.open&&!travelTimer&&(dir===14||dir===15)&&wayfinding.choose(step))padFocus=true
   else if(el.id==='lifecv'||el.closest('.kpl .floor'))el.dispatchEvent(new KeyboardEvent('keydown',{key}))
   else if(el.tagName==='SELECT'){
    el.selectedIndex=(el.selectedIndex+step+el.length)%el.length
    el.dispatchEvent(new Event('change'))
   }else if(el.type==='range'){
    el.value=Number(el.value)+step*5
    el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))
   }else focusPad(step)
  }else if(preferences.open){
   if(press(9))closePreferences()
  }else if(activeRide&&!modal.open){
   if(press(6))midwayPlay.wave()
   if(press(7))$('rideHud').querySelector('[data-ac=zoom]')?.click()
   if(press(9))$('rideHud').querySelector('[data-ac=pause]')?.click()
  }else if(!modal.open&&!travelTimer){
   if(press(2))bag()
   if(press(3))journal()
   if(press(6))greetTown()
   if(press(7))cheerTown()
   if(press(10))strollView()
   if(press(11))greetings.cycle(0)
   if(press(8))goMap()
   if(press(9))help()
  }
 }
 padHeld=now
}

for(const name of ['pointerdown','keydown'])window.addEventListener(name,e=>{
 if(e.isTrusted){document.documentElement.classList.remove('usingPad');padFocus=false}
},true)

