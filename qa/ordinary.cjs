// All progress through Tab/Enter or a simulated standard device. No injected
// click, focus, game handler, walking accelerator, clock or progress fixtures.
const assert=require('node:assert/strict')
module.exports=async (p,pad)=>{
 const source=pad?'pad':'keys'
 const mode=await p.evaluate(()=>world.is3d?'3d':'pix')
 const root=(process.env.KITEPOST_SEQUENCE||'output/playwright')+'/'+source+'-'+mode+'-'
 const shot=name=>p.screenshot({path:root+name+'.png'})
 const idle=()=>p.waitForFunction(()=>!modal.open&&!travelTimer&&!target&&$('daybreak').hidden&&$('landfall').hidden,null,{timeout:14500})
 const wait=s=>p.locator(s).first().waitFor({timeout:14800})
 const stats=[],blocked=[]
 const snap=()=>p.evaluate(()=>[S.n,S.found,S.money,S.audio,S.lang,S.club?.pet,S.club?.full,slot])
 await p.setViewportSize({width:390,height:844})
 await idle()
 if(pad)await p.evaluate(()=>{
  const pad={mapping:'standard',index:0,connected:true,buttons:Array.from({length:16},()=>({pressed:false})),axes:[0,0]}
  const event=new Event('gamepadconnected')
  Object.defineProperty(event,'gamepad',{value:pad})
  Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
  window.dispatchEvent(event)
 })
 const key=async(k,n)=>{
  if(!pad)return p.keyboard.press(k)
  await p.evaluate(async n=>{
   const pad=navigator.getGamepads()[0]
   const frame=()=>new Promise(requestAnimationFrame)
   if(!pad.buttons[n])throw Error('Bad button '+n)
   pad.buttons[n].pressed=true
   await frame();await frame()
   pad.buttons[n].pressed=false
   await frame();await frame()
  },n)
 }
 const read=s=>p.evaluate(s=>{
  const el=document.activeElement
  const {x,y,width,height}=el.getBoundingClientRect()
  const top=document.elementFromPoint(x+width*.5,y+height*.5)
  const ready=el.matches(s)
  return [ready,el.id||el.dataset?.pin||el.innerText?.slice(0,14)||el.tagName,
   ready&&el.contains(top),top?.id||top?.tagName,Math.round(x),Math.round(y)]
 },s)
 async function aim(s,back=false){
  await wait(s)
  const log=[]
  for(let i=0;i<95;i++){
   const [ready,id,visible,top,x,y]=await read(s)
   if(ready){
    stats.push([s,i])
    if(!visible){
     await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
     if(!(await read(s))[2]){blocked.push([s,id,top,x,y]);await shot('focus'+blocked.length)}
    }
    return
   }
   log.push(id)
   const dir=i===1&&!back
   await key(back?'Shift+Tab':'Tab',back?4:dir?13:5)
  }
  throw Error('Unreachable '+s+' via '+source+' '+log.slice(-42).join('/'))
 }
 const hit=async(s,back=false)=>{await aim(s,back);await key('Enter',0)}
 const close=async()=>{await key('Escape',1);await idle()}
 const q=id=>hit('[data-q="'+id+'"]')
 const club=id=>hit('[data-club="'+id+'"]')
 const scene=async id=>{
  const s='[data-pin="'+id+'"]'
  await wait(s)
  for(let i=0;i<45;i++){
   if((await read(s))[0]){
    stats.push(['sign '+id,i])
    return hit(s)
   }
   await key(']',15)
  }
  throw Error('No sign for '+id)
 }
 const story=async()=>{await key('j',3);await wait('#items')}
 try{
  await key('?',9)
  await hit('#audio')
  await hit('[data-language=zh]',true)
  await hit('#size button:last-child',true)
  await close()
  assert.deepEqual((await snap()).slice(0,5),[0,[],30,false,'zh'])
  assert.equal(await p.evaluate(()=>S.textSize),150)
  await shot('start')
  for(const [i,id] of ['I01','I02','I03'].entries()){
   if(i===0){
    await story()
    await hit('[data-guide="'+id+'"]')
   }else await scene(id)
   await wait('#reveal')
   await hit('#reveal');await idle()
   assert.deepEqual((await snap())[1],[0,1,2].slice(0,i+1))
  }
  await scene('Pip');await hit('#actions .primary')
  await q('pick2');await q('match2')
  await q('pick0');await q('match1')
  await shot('wrong')
  await hit('#dialogSettings')
  await hit('#preferences [data-language=en]')
  await key('Escape',1);await p.waitForFunction(()=>!preferences.open)
  assert.ok(await p.locator('[data-q=pick2]').isDisabled())
  await q('match0');await q('match1')
  await p.waitForFunction(()=>S.n===1,null,{timeout:5600})
  await shot('posted')
  await close()
  assert.deepEqual((await snap()).slice(0,5),[1,[0,1,2],30,false,'en'])
  await hit('#bayLife');await club('tab3');await club(2);await club('adopt');await close()
  await hit('#gohome');await hit('#walkNursery');await idle()
  await scene('bed0');await hit('[data-seed="0"]');await idle()
  await scene('bed0');await hit('#actions .primary');await idle()
  assert.equal(await p.evaluate(()=>S.club.beds[0]),2)
  await shot('plant')
  await hit('#bayLife');await club('tab0');await club('lens');await idle()
  await scene('I01')
  await wait('.guessRow [data-club]')
  const word=await p.evaluate(()=>{
   const el=[...$('body').querySelectorAll('button')].find(b=>b.innerText.trim()==='mailbox')
   if(!el||!el.hasAttribute('data-club'))throw Error('missing word')
   return el.dataset.club
  })
  await club(word);await close();await hit('#walkChoice');await idle()
  await hit('#gohome');await hit('#walkNursery');await idle()
  await scene('bed0');await hit('#actions .primary');await idle()
  await scene('nest');await club('feed0')
  await shot('feed');await close()
  const res=await snap()
  assert.deepEqual(res,[1,[0,1,2],31,false,'en',2,1,1])
  await p.reload();await idle()
  assert.deepEqual(await snap(),res)
  console.log({stats,blocked})
  assert.deepEqual(blocked,[])
  for(const [s,n] of stats){
   if(s==='#walkNursery')assert.ok(n<=14,'Shoulders should not have to traverse 48 floor tiles')
   if(['sign I02','sign I03','sign Pip'].includes(s))assert.ok(n<=2,'Story sign hidden among optional tasks')
  }
  return {mode,source,res,actions:stats.length,moves:stats.reduce((n,v)=>n+v[1],0)}
 }catch(e){
  await shot('miss')
  console.log(await snap(),stats.slice(-10),blocked,await p.evaluate(()=>[S.room,S.x,S.z,document.activeElement.outerHTML.slice(0,90),$('title').innerText,$('body').innerText.slice(0,136)]))
  throw e
 }
}

