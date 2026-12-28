// Browsers may send no click at all for two fingers. Follow the contacts on
// a stable parent so a redraw for the first player can't drop the other hand.
// Leave scrolling to the browser; cancelled gestures don't play a move.
// WebKit can retarget the compatibility click to a *new* button at the
// release point, marking it as a mouse click. A real second mouse / pen /
// touch starts with a pointerdown of its own. Keyboard activation has no
// click count. Filter only the already-handled releases, across redraws.
const touchEcho=(()=>{
 let points=[]
 window.addEventListener('pointerdown',()=>{points=[]},true)
 window.addEventListener('click',e=>{
  if(!e.detail||!points.length)return
  const now=performance.now()
  const match=points.findIndex(p=>now-p.when<650&&Math.hypot(p.x-e.clientX,p.y-e.clientY)<21)
  if(match<0)return
  points.splice(match,1)
  e.preventDefault()
  e.stopImmediatePropagation()
 },true)
 return e=>points.push({x:e.clientX,y:e.clientY,when:performance.now()})
})()
function sharedKeys(board,selector,live,take,round=()=>0){
 const fingers=new Map()
 const pick=target=>{
  const b=target.closest?.(selector)
  return b&&board.contains(b)&&!b.disabled?b:null
 }
 const usable=()=>board.isConnected&&modal.open===modal.contains(board)&&!preferences.open&&live()
 board.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!usable())return
  const button=pick(e.target)
  if(!button)return
  board.setPointerCapture(e.pointerId)
  fingers.set(e.pointerId,{button,x:e.clientX,y:e.clientY,round:round()})
  button.classList.add('finger')
 })
 const lift=e=>{
  const hand=fingers.get(e.pointerId)
  if(!hand)return
  fingers.delete(e.pointerId)
  hand.button.classList.remove('finger')
  if(e.type!=='pointerup')return
  touchEcho(e)
  if(!usable()||hand.round!==round())return
  if(Math.hypot(hand.x-e.clientX,hand.y-e.clientY)>19)return
  take(hand.button)
 }
 for(const type of ['pointercancel','lostpointercapture','pointerup'])board.addEventListener(type,lift)
 board.addEventListener('click',e=>{
  const b=pick(e.target)
  if(!b||!usable())return
  take(b)
 })
}
