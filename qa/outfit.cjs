// Exercise actual file downloads and reopening a copy in the offline designer.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {pathToFileURL}=require('node:url')
;require('./browser-check.cjs')(module,async browser=>{
 const url=pathToFileURL(process.env.KITEPOST_DESIGNER||'Skin-Designer.html').href
 fs.mkdirSync('output/playwright',{recursive:true})
 const dir=fs.mkdtempSync('output/playwright/outfit-')
 {
  const p=await browser.newPage({offline:true,hasTouch:true,viewport:{width:320,height:658}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
  await p.addInitScript(()=>{
   window.storageAccess=0
   for(const k of ['localStorage','sessionStorage'])Object.defineProperty(window,k,{get(){
    window.storageAccess++
    throw Error('Unexpected access to player storage')
   }})
  })
  await p.goto(url)
  p.setDefaultTimeout(4500)
  const tap=selector=>p.locator(selector).tap()
  const value=()=>p.evaluate(()=>draft())
  const state=()=>p.evaluate(()=>({work:draft(),sample:$('sample').value,history:historyStack.length,
   catalog:skinCatalog.slice(0,draftID)}))
  const save=async expected=>{
   const waiting=p.waitForEvent('download')
   await tap('#saveSkin')
   const download=await waiting,name=download.suggestedFilename()
   assert.equal(name,String(expected.id).padStart(3,'0')+'-skin.json')
   const path=dir+'/'+name
   await download.saveAs(path)
   assert.deepEqual(JSON.parse(fs.readFileSync(path,'utf8')),expected)
   assert.ok((await p.locator('#msg').innerText()).includes(name))
   return path
  }
  const open=async file=>{
   const waiting=p.waitForEvent('filechooser')
   await tap('#openSkin')
   await (await waiting).setFiles(file)
   await p.waitForSelector('#msg:not(:empty)')
  }
  const json=content=>({name:'copy.json',mimeType:'application/json',buffer:Buffer.from(content)})
  const checkLayout=async language=>{
   await p.locator('#openSkin').evaluate(b=>b.scrollIntoView({block:'center'}))
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&
    ['openSkin','saveSkin','select'].every(id=>{
     const rect=$(id).getBoundingClientRect()
     return rect.left>=0&&rect.right<=innerWidth&&rect.height>=39
    })))
   await p.screenshot({path:'output/playwright/outfit-'+language+'.png'})
  }
  const initial=await state()
  assert.equal(await p.locator('#openSkin').innerText(),'Open skin')
  assert.equal(await p.locator('#saveSkin').innerText(),'Save skin')
  assert.equal(await p.locator('#msg').getAttribute('role'),'status')
  for(const [field,bad,good] of [['#price','0','23'],['#nameZh','<','小海馬'],['#nameEn','','Coral "pony" @@']]){
   await p.locator(field).fill(bad)
   for(const id of ['#saveSkin','#select'])assert.ok(await p.locator(id).isDisabled())
   assert.ok(await p.locator('#openSkin').isEnabled())
   await p.locator(field).fill(good)
   for(const id of ['#saveSkin','#select'])assert.ok(await p.locator(id).isEnabled())
  }
  await p.locator('#ears').selectOption('fin')
  await tap('#palette button:first-child');await tap('#pattern button:first-child')
  const ready=await value(),path=await save(ready)
  await checkLayout('en')
  await p.locator('#sample').selectOption('1')
  const prior=await state()
  await tap('#lang')
  assert.equal(await p.locator('#openSkin').innerText(),'開啟造型')
  assert.equal(await p.locator('#saveSkin').innerText(),'儲存造型')
  await open(path)
  assert.deepEqual(await value(),ready)
  assert.match(await p.locator('#msg').innerText(),/副本/)
  await checkLayout('zh')
  await tap('#undo')
  assert.deepEqual(await state(),prior)
  // Opening an older ID must never overwrite an installed skin.
  await open(json(JSON.stringify({...ready,id:1})))
  assert.deepEqual(await value(),ready)
  assert.deepEqual((await state()).catalog,initial.catalog)
  const stable=await state()
  for(const invalid of ['{','window.badSkin=1','null',...[
   {id:0},{extra:true},{price:1.5},{base:12},{pants:-1},{hat:'4'},{ears:'unknown'},
   {f:3},{names:['','小海馬']},{names:['a','<']},{names:['a']},{sole:'#123'},{trim:'blue'},
   {rows:['.']},{rows:Array(8).fill('????????')},{ink:null},{ink:{...ready.ink,ab:1}},
   {ink:{...ready.ink,z:12}}
  ].map(change=>JSON.stringify({...ready,...change}))]){
   await p.locator('#skinFile').setInputFiles(json(invalid))
   await p.waitForSelector('#msg.error:not(:empty)')
   assert.match(await p.locator('#msg').innerText(),/[\u4e00-\u9fff]/)
   assert.deepEqual(await state(),stable)
  }
  await tap('#lang')
  assert.match(await p.locator('#msg').innerText(),/palette colour/)
  assert.deepEqual(await state(),stable)
  await tap('#undo')
  assert.deepEqual(await state(),prior)
  assert.equal(await p.evaluate(()=>window.storageAccess),0)
  assert.equal(await p.evaluate(()=>typeof window.badSkin),'undefined')
  assert.deepEqual(errors,[])
  console.log('Passed UTF-8 download, reopen, copied ID, undo, invalid files, bilingual errors and 320px touch layout offline')
 }
})
