// Helpers only locate visible UI elements, travel by the paid/free buttons,
// or read the on-screen progress. They never invoke a game callback.
const assert=require('node:assert/strict')
const {changeLanguage}=require('./preferences.cjs')
const {inspect,ready}=require('./town-fixtures.cjs')
module.exports=(p,method='click')=>{
 p.setDefaultTimeout(15500)
 const click=s=>p.locator(s)[method]()
 const action=name=>p.locator('#actions').getByRole('button',{name})[method]()
 const close=()=>click('#close')
 const open=async(n=2)=>{
  if(await p.locator('#modal[open]').count())await close()
  await click('#goQuest')
  await click('#questTabs [data-page="'+n+'"]')
 }
 const shot=async k=>{
  const tag=await p.evaluate(()=>world.is3d?'3d':'pix')
  await p.screenshot({path:(process.env.KITEPOST_SEQUENCE||'output/playwright')+'/requests-'+tag+'-'+k+'.png'})
 }
 const state=async id=>(await inspect(p)).town.quests[id]
 const accept=async id=>{
  await open()
  await click('[data-ask="'+id+'"]')
  await p.waitForSelector('#kidLines')
  await action(/新委託/)
  const offer=p.locator('[data-offer="'+id+'"]')
  assert.equal(await offer.locator('.requestSteps li').count(),3)
  assert.match(await offer.locator('.questReward').innerText(),/12 XP.*8 貝幣/)
  if(id==='petals')await shot('offer')
  await action(/我來幫忙/)
  await p.waitForSelector('[data-details="'+id+'"]')
  assert.equal((await state(id)).step,0)
  await close()
 }
 const next=async id=>{
  await open()
  await click('[data-next="'+id+'"]')
 }
 const meet=async(id,lens=false)=>{
  if(lens){
   await open()
   await click('[data-lens="'+id+'"]')
  }else await next(id)
  await p.waitForSelector('#modal[open] :is([data-way],#kidLines)')
  if(await p.locator('[data-way]').count())await action(/走到朋友身旁/)
  await p.waitForSelector('#kidLines button')
  assert.match(await p.locator('.kindMark').innerText(),/電腦朋友/)
 }
 const talk=async(id,n=1,what=/交談/)=>{
  await meet(id)
  await action(what)
  assert.equal((await state(id))?.step,n,id+' next')
 }
 const record=()=>p.evaluate(()=>[town.xp(),S.money,S.town.kind,S.receipts.length,S.town.done.length])
 const finish=async(id,gifts)=>{
  assert.equal((await state(id)).step,2)
  await meet(id)
  const before=await record(),items=(await inspect(p)).town.items
  const button=p.locator('#actions').getByRole('button',{name:/回覆/})
  await button.evaluate(b=>{window.lastPress=b})
  await button[method]()
  await p.waitForFunction(()=>!modal.open)
  const after=await record()
  assert.deepEqual(after.map((v,i)=>v-before[i]),[12,8,2,1,1],id)
  await p.evaluate(()=>{lastPress.click();lastPress.click()})
  assert.deepEqual(await record(),after)
  const save=await inspect(p)
  assert.ok(save.town.done.includes(id)&&!save.town.quests[id],id)
  assert.equal(save.town.paid.filter(v=>v==='quest:'+id).length,1)
  for(const [k,n] of Object.entries(gifts))assert.equal((save.town.items[k]||0)+(save.town.gifts[id]?.[k]||0),(items[k]||0)+n)
  console.log('delivered',id,after)
 }
 const gather=async id=>{
  for(let i=0;i<3;i++){
   if(id==='petals'){
    await p.waitForSelector('[data-pin="quest-'+id+i+'"]')
    if(i===0)await shot('petals')
    await click('[data-pin="quest-'+id+i+'"]')
   }else if(id==='acorns'){
    await open();await click('[data-detail="'+id+'"]')
    await click('[data-piece="'+i+'"]')
   }else await next(id)
   await p.waitForFunction(([id,i])=>{
    const s=S.town.quests[id]
    return s.step>0||[1,2,4].filter(b=>s.n&b).length===i+1
   },[id,i])
   if(i===0){
    // A pin inside a bench used to jump to a different square depending
    // on the direction of approach. Each pickup needs its own free place.
    const blocked=await p.evaluate(()=>questBook.spots[S.d].filter(([x,z])=>!valid(x,z)))
    assert.deepEqual(blocked,[],id+' needs three fixed, walkable locations')
   }
   if(i===1){
    const s=await state(id)
    await p.reload();await ready(p)
    assert.deepEqual(await state(id),s)
   }
  }
  assert.equal((await state(id)).step,1)
 }
 const word=async(i,name)=>{
  await next('words')
  await click('[data-club=zone0]')
  await click('[data-club=learn'+i+']')
  await p.locator('.guessRow').getByRole('button',{name,exact:true})[method]()
  await p.waitForSelector('.useWord')
  await close()
 }
 const change=()=>changeLanguage(p,'dialog',method)
 return {click,action,open,shot,accept,next,meet,talk,finish,gather,change,word,close,state,record}
}
