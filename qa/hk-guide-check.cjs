// Verify the local Cantonese guide without navigating into the real user's game.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const {pathToFileURL}=require('node:url')
const file=process.env.KITEPOST_HK||(require.main===module&&process.argv[2])||'output/Kitepost-Bay-Guide-HK.html'
const engine=process.env.KITEPOST_FIREFOX?'firefox':process.env.KITEPOST_WEBKIT?'webkit':'chrome'
const dir=process.env.KITEPOST_SEQUENCE||'output/playwright'
;require('./browser-check.cjs')(module,async b=>{
 fs.mkdirSync(dir,{recursive:true})
 const p=await b.newPage({offline:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
 const base=pathToFileURL(file).href
 await p.goto(base)
 const click=s=>p.locator(s).click()
 const shot=s=>p.screenshot({fullPage:true,path:path.join(dir,'pocket-hk-'+engine+'-'+s+'.png')})
 const count=await p.locator('option').count()
 assert.equal(count,22)
 assert.equal(await p.locator('.launch').getAttribute('href'),'../Kitepost-Bay-Next.html')
 let pictures=0
 for(const [width,height] of [[1440,960],[320,568],[390,844],[812,375]]){
  await p.setViewportSize({width,height})
  for(let i=0;i<count;i++){
   await p.locator('#index').selectOption(String(i))
   await p.waitForFunction(i=>document.querySelector('label').textContent.startsWith(String(i+1).padStart(2,'0')),i)
   assert.equal(await p.locator('nav [aria-current]').count(),1)
   for(let j=0;j<2;j++){
    const issue=await p.evaluate(async()=>{
     const im=document.getElementById('image')
     await im.decode()
     const boxes=[document.documentElement,...document.querySelectorAll('body>header,nav,article,button:not(dialog button),article section,main>article p,footer>a')]
     return {size:[im.naturalWidth>240,im.naturalHeight>180],spill:boxes.filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>[el.id||el.className,el.clientWidth,el.scrollWidth])}
    })
    assert.deepEqual(issue,{size:[true,true],spill:[]},[width,i,j,JSON.stringify(issue)].join('/'))
    assert.match(await p.locator('#modeLabel').innerText(),j?/像素/:/3D/)
    if(i===0&&j===0||i===6&&j===1)await shot(width+'-'+i+'-'+j)
    await click('#mode');pictures++
   }
  }
  await click('#photo')
  assert.ok(await p.locator('dialog[open]').count())
  await click('#close')
  await click('#next')
  await p.waitForFunction(()=>document.querySelector('#index').value==='0')
  await p.keyboard.press('ArrowLeft')
  await p.waitForFunction(n=>+document.querySelector('#index').value===n-1,count)
  await p.locator('nav a').last().tap()
  await p.waitForFunction(()=>location.hash==='#menu')
 }
 for(let i=1;i<=9;i++){
  await p.goto(base+'#s'+i)
  await p.waitForFunction(i=>+document.querySelector('#index').value===12+i,i)
 }
 assert.deepEqual(errors,[])
 console.log(engine,pictures,'verified screenshots, 4 sizes, zoom, next, keys and all 9 original fragment links')
})
