// A simulated standard gamepad sampled by the real animation frames.
// Select via the shoulder buttons and confirm with A.
const assert=require('node:assert/strict')
module.exports=async p=>{
 await p.evaluate(()=>{
  const pad={index:0,mapping:'standard',axes:[0,0],buttons:Array.from({length:16},()=>({pressed:false}))}
  const source=[pad]
  Object.defineProperty(navigator,'getGamepads',{value:()=>source,configurable:true})
  const notify=type=>{const event=new Event(type);Object.defineProperty(event,'gamepad',{value:pad});window.dispatchEvent(event)}
  const frame=()=>new Promise(done=>requestAnimationFrame(done))
  window.padVisit={
   async press(i,frames=2){
    pad.buttons[i].pressed=true
    for(let n=0;n<frames;n++)await frame()
    pad.buttons[i].pressed=false
    await frame();await frame()
   },
   disconnect(){source.pop();notify('gamepaddisconnected')}
  }
  notify('gamepadconnected')
 })
 const press=(n,frames=2)=>p.evaluate(([k,f])=>window.padVisit.press(k,f),[n,frames])
 const seek=async(q,button=5)=>{
  const r=await p.evaluate(async([q,n])=>{
   for(let k=0;k<76;k++){
    if(document.activeElement?.matches(q))return k
    await window.padVisit.press(n)
   }
   return document.activeElement?.outerHTML.slice(0,95)
  },[q,button])
  assert.equal(typeof r,'number',q+' · '+r)
  return r
 }
 const select=async(q,n,frames)=>{await seek(q,n);await press(0,frames)}
 return {press,seek,select,disconnect:()=>p.evaluate(()=>window.padVisit.disconnect())}
}
