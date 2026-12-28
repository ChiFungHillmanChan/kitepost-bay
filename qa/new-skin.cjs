// End-to-end check for artists. Build the export inside a fresh copy in output/.
// An existing game's catalogue and any player records are left alone.
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {execFileSync}=require('node:child_process')
const fs=require('node:fs'),path=require('node:path')
const {changeLanguage}=require('./preferences.cjs')
;require('./browser-check.cjs')(module,async browser=>{
 {
  const p=await browser.newPage({offline:true}),errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
  const go=file=>p.goto(pathToFileURL(file).href)
  await go('Skin-Designer.html')
  const title='Pear "blossom" @@'
  await p.locator('#nameEn').fill(title)
  await p.locator('#palette button:first-child').click()
  await p.locator('#pattern button:first-child').click()
  const entry=await p.locator('#code').inputValue()
  const waiting=p.waitForEvent('download',{timeout:4000})
  await p.locator('#saveSkin').click()
  const download=await waiting
  const expected=await p.evaluate(()=>{
   const d=draft()
   return {id:d.id,price:d.price,patch:skinPixels(d).map(i=>studioPalette[i===-1?d.base:i])}
  })
  assert.ok(entry.startsWith(',')&&!entry.includes('@@'))
  fs.mkdirSync('output',{recursive:true})
  const dir=fs.mkdtempSync('output/skin-test-')
  for(const f of fs.readdirSync('.')){
   if(/^(designer\.html|game\.html|THREE-LICENSE\.txt|build\.py)$|\.(css|js|json|mp3|wav)$/.test(f))
    fs.copyFileSync(f,path.join(dir,f))
  }
  if(fs.existsSync('outfits'))fs.cpSync('outfits',path.join(dir,'outfits'),{recursive:true})
  const file=path.join(dir,'skins.js'),src=fs.readFileSync(file,'utf8')
  const end=src.indexOf('\n]\nfunction skinPixels')
  assert.ok(end>0,'Cannot find end of skinCatalog')
  fs.writeFileSync(file,src.slice(0,end)+entry+src.slice(end))
  execFileSync('python3',['build.py'],{cwd:dir})
  const game=path.join(dir,'Kitepost-Bay-Next.html'),fromCode=fs.readFileSync(game)
  const folder=path.join(dir,'outfits')
  fs.mkdirSync(folder,{recursive:true})
  fs.writeFileSync(file,src)
  await download.saveAs(path.join(folder,download.suggestedFilename()))
  execFileSync('python3',['build.py'],{cwd:dir})
  assert.ok(fromCode.equals(fs.readFileSync(game)),'JSON and code should build the same game')
  await go(path.join(dir,'Skin-Designer.html'))
  assert.equal(await p.evaluate(()=>draft().id),expected.id+1)
  await go(path.join(dir,'Kitepost-Bay-Next.html'))
  const click=name=>p.getByRole('button',{name,exact:true}).click({timeout:4000})
  await click('Home');await click('Skins');await click(title)
  assert.equal(await p.locator('.wh-art').getAttribute('aria-label'),title)
  await click('Buy and wear')
  const check=async()=>{
   const result=await p.evaluate(()=>({id:lifeStyle().avatar.costume,owned:S.life.workshop.skins,
    patch:lifeStyle().wear.patch,money:S.money,receipts:S.receipts.map(r=>r.amount)}))
   assert.deepEqual(result,{id:expected.id,owned:[expected.id],patch:expected.patch,
    money:30-expected.price,receipts:[-expected.price]})
  }
  await check();await p.reload();await check()
  await p.locator('#help').click();await click('Pixel view')
  await check()
  await click('Home');await click('Skins')
  assert.equal(await p.locator('[data-skin-preview] svg').getAttribute('aria-label'),title)
  await changeLanguage(p,'dialog')
  assert.equal(await p.locator('.wh-art').getAttribute('aria-label'),'梨花小兔')
  assert.deepEqual(errors,[])
  // Simulate two exports made before the catalogue was rebuilt. Broken
  // entries must be caught before either playable file is overwritten.
  for(const [bad,reason] of [[entry,/expected permanent ID/],[entry.replace(/"a[.a-l]{7}"/,'"a"'),/8 by 8 pattern/]]){
   fs.writeFileSync(file,src.slice(0,end)+bad+src.slice(end))
   assert.throws(()=>execFileSync('python3',['build.py'],{cwd:dir,stdio:'pipe'}),reason)
  }
  assert.ok(fromCode.equals(fs.readFileSync(game)))
  console.log('Passed JSON + code, invalid ID and pattern, export, next ID, purchase, both views, bilingual labels and reloading all 64 cells',expected.id)
 }
})
