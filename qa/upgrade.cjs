// Supply the previously released game (same Bay Club generation) in
// KITEPOST_BASELINE. Both versions run at one NEW temporary file URL.
// Browser storage and every record here belong to this disposable context.
const {file:pack,seed,ids}=require('./town-fixtures.cjs')
// Construct only the missing history on disk. The old and new screens
// perform every live transaction, including selling and resuming D02.
async function prepare(p,patch){
 const [id,rev,data]=await p.evaluate(()=>[slot,generation+4,JSON.parse(saved)])
 data.found=data.found.map(i=>'I'+String(i+1).padStart(2,'0'))
 if(patch.club)patch={...patch,club:{...data.club,...patch.club}}
 await seed(p,pack({...data,...patch},id,rev),id)
 assert.ok(await p.evaluate(n=>generation>=n&&!protectedSlot,rev),'historical fixture loaded')
}
const ac=async(p,key)=>p.locator('[data-ac="'+key+'"]').click()
async function scanner(p){
 await p.locator('#gojobs').click()
 await ac(p,'desk2')
 await ac(p,'D02')
}
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
;require('./browser-check.cjs')(module,async browser=>{
 const source=process.env.KITEPOST_BASELINE
 if(!source||!fs.existsSync(source))throw Error('KITEPOST_BASELINE must point to the earlier Bay Club release.')
 const next=process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html'
 const parent='output/upgrades'
 fs.mkdirSync(parent,{recursive:true})
 const modes=process.env.KITEPOST_BOTH||process.argv.includes('both')?[false,true]:[process.argv.includes('flat')]
 const compare=async flat=>{
  const file=path.join(fs.mkdtempSync(parent+'/new-'),'Kitepost-Bay-Next.html')
  fs.copyFileSync(source,file)
  const url=pathToFileURL(file).href
  const ctx=await browser.newContext({offline:true,viewport:{width:1350,height:850}})
  const errors=[]
  const page=async()=>{
   const p=await ctx.newPage()
   p.on('pageerror',e=>errors.push(e.message))
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   p.on('request',r=>{if(!/^(file|blob|data):/.test(r.url()))errors.push(r.url())})
   if(flat)await p.addInitScript(()=>{
    const create=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind==='webgl2'?null:create.call(this,kind,...args)}
   })
   await p.goto(url);await p.waitForFunction(()=>$('gobag')&&$('daybreak').hidden)
   return p
  }
  const old=await page()
  const choose=async(p,i)=>{
   await p.locator('#help').click()
   await p.locator('#actions button').first().click()
   await p.locator('#profiles button:nth-child('+i+')').click()
  }
  const status=p=>p.evaluate(()=>[slot,S.n,S.money,S.found.slice(),S.life.drafts.map(d=>d.p),S.life.wear||0,S.life.sales,S.club||null,S.flights,S.tickets,S.receipts,S.lang,S.jobs||null])
  const a=await status(old)
  await choose(old,2)
  await prepare(old,{calm:true,audio:false,n:2,found:[...ids(6),'I36'],flights:1,tickets:{1:1}})
  const press=label=>old.getByRole('button',{name:label,exact:true}).click()
  await old.locator('#gostudio').click()
  await press('Sail');await press('Save design');await press('Sell a copy');await press('Sell for 9 Shells');await old.locator('#close').click()
  await old.locator('#bayLife').click()
  for(const k of ['tab2','seed1','plot1','plot1','pet','2','adopt'])await old.locator('[data-club="'+k+'"]').click()
  await old.locator('#close').click()
  await prepare(old,{club:{food:[2,3,1],mail:[3],words:[0,1,51],wins:[9],full:4,moves:{0:2,5:1},donated:4},lang:'zh'})
  await scanner(old)
  await ac(old,'turn')
  await old.locator('#close').click()
  const b=await status(old)
  assert.equal(b[2],39);assert.equal(b[7].pet,2);assert.ok(b.at(-1).partial.D02.turned)
  await choose(old,3)
  await prepare(old,{n:8,found:ids(24),d:2,x:16,z:18,money:0,audio:false})
  const c=await status(old)
  assert.equal(a[7],null);assert.equal(c[7],null)
  const oldVersions=await old.evaluate(()=>[1,2,3].map(i=>loadProfile(i)&&profileMeta.get(i).rev))
  await old.close()
  fs.copyFileSync(next,file)
  const now=await page()
  assert.equal(await now.evaluate(()=>typeof wayfinding),'object','must open new code')
  assert.deepEqual(await status(now),c)
  await choose(now,1);assert.deepEqual(await status(now),a)
  await choose(now,2);assert.deepEqual(await status(now),b)
  await scanner(now)
  await now.locator('[data-ac="scan2"]').click()
  b.at(-1).partial.D02.turned=false
  b.at(-1).partial.D02.stage=1
  await now.locator('#close').click()
  assert.deepEqual(await status(now),b)
  await now.keyboard.press('l')
  await now.locator('[data-club=tab3]').click();await now.locator('[data-club=feed0]').click()
  await now.locator('#close').click()
  await now.reload();await now.waitForFunction(()=>$('daybreak').hidden)
  b[7].full++;b[7].food[0]--;b[7].snacks=[0]
  assert.deepEqual(await status(now),b)
  await choose(now,3);assert.deepEqual(await status(now),c)
  await choose(now,1);assert.deepEqual(await status(now),a)
  const after=await now.evaluate(()=>[1,2,3].map(i=>loadProfile(i)&&profileMeta.get(i).rev))
  assert.ok(after.every((n,i)=>n>=oldVersions[i])&&after[1]>oldVersions[1])
  console.log({type:browser.browserType().name(),version:browser.version(),view:await now.evaluate(()=>world.is3d?'3d':'pixel'),oldVersions,after})
  console.log('Three slots at same file URL. No club, partial club, early find, sold pattern, no Shells. Resumed turned strip, fed Dew and reloaded.')
  await ctx.close();assert.deepEqual(errors,[])
 }
 for(const flat of modes)await compare(flat)
})
