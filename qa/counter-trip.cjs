// Isolated setups, deterministic shuffles for independent examples. No
// solution state is read or written. Drive actions on the rendered controls.
const fs=require('node:fs'),assert=require('node:assert/strict')
const {changeLanguage}=require('./preferences.cjs')
module.exports=async p=>{
 const dir=process.env.KITEPOST_SEQUENCE||'output/playwright'
 fs.mkdirSync(dir,{recursive:true})
 const mode=await p.evaluate(()=>world.is3d?'3d':'pix')
 const wait=()=>p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))))
 const tap=q=>p.locator(q).tap({timeout:6900})
 const change=()=>changeLanguage(p,'dialog','tap')
 const move=k=>tap('[data-play="'+k+'"]')
 const resize=(width,height)=>p.setViewportSize({width,height})
 const shot=async tag=>{await wait();await p.screenshot({path:dir+'/service-'+mode+'-'+tag+'.png'})}
 const score=()=>p.locator('.portBrief b').innerText()
 const journal=()=>p.evaluate(()=>[S.stamps,S.receipts.length,S.money])
 const prepare=async(id,lang='en',calm=true,large=true)=>{
  await p.evaluate(({id,lang,calm,large})=>{
   const r=venues[id]
   if(modal.open)closePanel()
   stop()
   Object.assign(S,{d:r.d,room:id,x:20,z:20.51,theta:Math.PI,audio:false,detail:true,calm,textSize:large?150:100,lang,transitions:false})
   refresh()
   const random=Math.random
   try{Math.random=()=>.999999;runPortGame(r)}
   finally{Math.random=random}
  },{id,lang,calm,large})
  await wait()
 }
 const measure=async (selector='[data-play]')=>p.evaluate(selector=>{
  const all=[modal,$('body'),...modal.querySelectorAll('button')]
  const overflow=all.filter(b=>b.offsetWidth&&b.scrollWidth>b.clientWidth+2).map(b=>b.className||b.innerText.slice(0,13))
  const buttons=[...modal.querySelectorAll(selector)],bounds=buttons.map(e=>e.getBoundingClientRect())
  const {bottom}=modal.getBoundingClientRect(),top=modal.querySelector('header').getBoundingClientRect().bottom
  const miss=[]
  for(let i=0;i<buttons.length;i++){
   const b=buttons[i],r=bounds[i]
   if(r.y+r.height>bottom+2||r.y<top-2||!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))miss.push(b.dataset.play)
  }
  const min=Math.min(...bounds.map(b=>Math.min(b.width,b.height)))
  return {xy:bounds.map(b=>[Math.round(b.x),Math.round(b.y)]),min:Math.round(min),miss,overflow}
 },selector)
 const finish=async list=>{
  const result=[list,0,30]
  assert.deepEqual(await journal(),result)
  await p.reload()
  await p.waitForFunction(()=>prevTime>0&&!$('daybreak').matches(':not([hidden])'))
  assert.deepEqual(await journal(),result)
 }
 return {dir,mode,change,score,wait,resize,tap,move,shot,prepare,measure,finish}
}
