// Compatibility with the independent town preview (385367b). Play that
// build, close the page, replace the temporary HTML only and finish in Next.
// Neither game's callbacks or localStorage are called to perform these actions.
const {ready,choose}=require('./town-fixtures.cjs')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const preview=process.env.KITEPOST_PREVIEW
const game=process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html'
const out=process.env.KITEPOST_SEQUENCE||'output/upgrades'
const snap=p=>p.evaluate(()=>{
 const {money,n,life,receipts,lang,found,town,club}=S
 return {slot,money,n,life,receipts,lang,found,town,club}
})
const checks=async (b,pix)=>{
 const label=pix?'flat':'default'
 const dir=fs.mkdtempSync(path.join(out,'preview-'+label+'-'))
 const file=path.resolve(dir,'Kitepost-Bay-Next.html')
 fs.copyFileSync(preview,file)
 const url=pathToFileURL(file).href
 const ctx=await b.newContext({hasTouch:true,offline:true,viewport:{width:1440,height:900}})
 const errors=[]
 try{
  if(pix)await ctx.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(name,...args){return name==='webgl2'?null:get.call(this,name,...args)}
  })
  const start=async()=>{
   const p=await ctx.newPage()
   p.setDefaultTimeout(17000)
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   p.on('request',r=>{if(!/^(file|blob|data):/.test(r.url()))errors.push('Unexpected '+r.url())})
   p.on('pageerror',e=>errors.push(e.message))
   await p.addInitScript(()=>window.addEventListener('unhandledrejection',e=>console.error(e.reason?.message||String(e.reason))))
   await p.goto(url)
   await ready(p)
   if(pix)assert.equal(await p.evaluate(()=>!world.is3d&&!!$('world').getContext('2d')),true)
   return p
  }
  let p=await start()
  assert.equal(await p.evaluate(()=>typeof requestArt),'undefined')
  const tap=s=>p.locator(s).tap()
  const settle=async()=>p.waitForFunction(()=>!modal.open&&!target&&!travelTimer&&$('landfall').hidden&&$('daybreak').hidden)
  const close=async()=>{await tap('#close');await settle()}
  const options=async()=>{
   await tap('#help')
   if(await p.evaluate(()=>S.audio))await tap('#audio')
   if(!await p.evaluate(()=>S.calm))await tap('#calm')
   await tap('[data-language=zh]');await close()
  }
  const buy=async key=>{
   await tap('#goQuest')
   await p.locator('#actions').getByRole('button',{name:'道具',exact:true}).tap()
   await tap('[data-item="'+key+'"] button:last-child')
   await close()
  }
  const action=name=>p.locator('#actions').getByRole('button',{name}).tap()
  const old=[]
  await options();await buy('card')
  assert.equal((await snap(p)).money,26)
  old.push(await snap(p))
  await choose(p,2,'tap')
  await options()
  await tap('#bayLife')
  await tap('[data-club=tab3]')
  await tap('[data-club="2"]');await tap('[data-club=adopt]')
  await close()
  assert.equal((await snap(p)).club.pet,2)
  old.push(await snap(p))
  await choose(p,3,'tap')
  await options()
  await tap('#myLevel');await tap('#moths');await close()
  assert.equal((await snap(p)).town.moths,false)
  old.push(await snap(p))
  await choose(p,4,'tap')
  await options();await buy('lens')
  await tap('#goQuest');await tap('#questTabs button:nth-child(3)')
  await tap('[data-quest=petals] button')
  await action(/新任務/);await action(/我來幫忙/)
  await settle()
  await tap('[data-pin="quest-petals1"]')
  await p.waitForFunction(()=>S.town.quests.petals?.n===2)
  await tap('[data-pin="quest-petals2"]')
  await p.waitForFunction(()=>S.town.quests.petals?.n===6)
  await settle()
  await p.reload();await ready(p)
  const begun=await snap(p)
  assert.deepEqual(begun.town.quests.petals,{step:0,n:6})
  assert.equal(begun.money,24)
  old.push(begun)
  await p.screenshot({path:path.join(dir,'two-petals.png')})
  await p.close()
  fs.copyFileSync(game,file)
  p=await start()
  assert.equal(await p.evaluate(()=>typeof requestArt),'object')
  const compare=async i=>{
   const expected=old[i-1],actual=await snap(p)
   const {town:before,...left}=expected,{town:after,...right}=actual
   assert.deepEqual(right,left)
   for(const [k,v] of Object.entries(before))assert.deepEqual(after[k],v,'slot '+i+' · '+k)
   assert.ok(await p.evaluate(()=>!protectedSlot))
  }
  await compare(4)
  const {open,talk,finish}=require('./town-request-paths.cjs')(p,'tap')
  await open();await tap('[data-detail=petals]')
  assert.equal(await p.locator('[data-piece]:disabled').count(),2)
  assert.equal(await p.locator('[data-piece]:enabled').count(),1)
  assert.match(await p.locator('.requestSteps [aria-current]').innerText(),/2\/3/)
  await p.screenshot({path:path.join(dir,'resumed.png')})
  await tap('[data-piece="0"]')
  await p.waitForFunction(()=>S.town.quests.petals?.step===1)
  await talk('petals',2)
  await finish('petals',{bubbles:2})
  await p.reload();await ready(p)
  const end=await snap(p)
  assert.deepEqual([end.money,end.town.kind,end.town.bonus,end.town.items,end.town.done,end.receipts.length],[32,2,12,{lens:1,bubbles:2},['petals'],2])
  for(const i of [3,1,2]){
   await choose(p,i,'tap')
   await compare(i)
  }
  await choose(p,4,'tap')
  assert.deepEqual(await snap(p),end)
  await open();await tap('[data-detail=petals]')
  assert.match(await p.locator('.replyMemo p').innerText(),/花冠/)
  await p.screenshot({path:path.join(dir,'delivered.png')})
  assert.deepEqual(await snap(p),end)
  console.log('PASS',label,await p.evaluate(()=>world.is3d?'3d':'pixel'),'four populated preview saves, 2/3 → 3/3, report back once, reload and reread')
 }finally{await ctx.close()}
 assert.deepEqual(errors,[])
}
;require('./browser-check.cjs')(module,async b=>{
 assert.ok(preview&&fs.existsSync(preview),'Supply KITEPOST_PREVIEW pointing to your local copy of the old preview')
 fs.mkdirSync(out,{recursive:true})
 console.log('Preview upgrade',b.browserType().name(),b.version())
 for(const pix of [false,true])await checks(b,pix)
})
