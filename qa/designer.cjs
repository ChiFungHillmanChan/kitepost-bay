// Independent offline check. The fitting room cannot see the game's profiles.
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs')
;require('./browser-check.cjs')(module,async browser=>{
 const url=pathToFileURL(process.env.KITEPOST_DESIGNER||'Skin-Designer.html').href
 fs.mkdirSync('output/playwright',{recursive:true})
 {
  for(const flat of [false,true]){
   const p=await browser.newPage({offline:true,hasTouch:true,viewport:{width:1350,height:900}})
   const errors=[]
   p.on('pageerror',e=>errors.push(String(e)))
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
   await p.addInitScript(flat=>{
    window.storageAccess=0
    for(const key of ['localStorage','sessionStorage'])Object.defineProperty(window,key,{get(){
     window.storageAccess++
     throw Error('Designer must not use player storage')
    }})
    if(flat){
     const context=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(name,...args){return name==='webgl2'?null:context.call(this,name,...args)}
    }
   },flat)
   await p.goto(url)
   const mode=flat?'pixel':'3d'
   const shot=async label=>{
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' overflow')
    await p.screenshot({path:'output/playwright/designer-'+mode+'-'+label+'.png'})
   }
   const tap=s=>p.locator(s).tap({timeout:3500})
   const value=()=>p.evaluate(()=>draft())
   await p.waitForSelector(flat?'#model svg':'#model canvas',{timeout:4500})
   assert.equal((await value()).id,await p.evaluate(()=>skinCatalog.length-1))
   assert.equal(await p.locator('#pattern button').count(),64)
   assert.equal(await p.locator('#palette button').count(),12)
   await shot('initial')
   const fit=id=>tap('[data-fit="'+id+'"]')
   await fit('slot0');await fit('item2')
   await fit('slot4');await fit('item4')
   assert.equal(await p.locator('[data-fit=code] b').textContent(),'21114')
   await fit('slot1');await fit('item3')
   await fit('cheer')
   const image=()=>p.locator('#rackModel canvas').evaluate(c=>c.toDataURL())
   const a=await image()
   await p.waitForTimeout(370)
   assert.notEqual(await image(),a)
   await fit('still')
   await shot('rack')
   if(!flat){
    assert.ok(await p.evaluate(()=>{
     const c=document.querySelector('#model canvas')
     return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v)
    }))
    for(const pose of ['walk','wave','spin','still']){
     await tap('[data-pose="'+pose+'"]')
     assert.equal(await p.locator('[data-pose="'+pose+'"]').getAttribute('aria-pressed'),'true')
    }
    await tap('#right');await tap('#right')
    assert.equal(await p.locator('#angle').innerText(),'Back')
   }
   // The same front/back turn and seated study also work without WebGL.
   if(flat){
    await tap('#right');await tap('#right')
    assert.equal(await p.locator('#angle').innerText(),'Back')
   }
   await tap('[data-pose="sit"]')
   await tap('[data-fit="seat"]')
   const seated=await p.evaluate(()=>[document.querySelector('#model canvas')?.width,document.querySelector('#model .skinSquare')?.childElementCount,document.querySelector('[data-fit="seat"]')?.getAttribute('aria-pressed')])
   assert.deepEqual(seated,[flat?60:512,64,'true'])
   await shot('seated')
   await tap('[data-fit="seat"]');await tap('[data-pose="still"]')
   const original=await value()
   await tap('#palette button:first-child');await tap('#mirror');await tap('#pattern button:first-child')
   assert.equal((await value()).rows[0],'a..kk..a')
   await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter')
   assert.equal((await value()).rows[1],'a..kk..a')
   await tap('#undo');await tap('#undo');assert.deepEqual(await value(),original)
   await tap('#reset')
   assert.deepEqual((await value()).rows,Array(8).fill('........'))
   const grid=await p.locator('#pattern').boundingBox()
   await p.mouse.move(grid.x+grid.width/16,grid.y+grid.height/16)
   await p.mouse.down()
   await p.mouse.move(grid.x+grid.width*.93,grid.y+grid.height/16,{steps:5})
   await p.mouse.up()
   assert.equal((await value()).rows[0],'aaaaaaaa')
   await tap('#undo');await tap('#undo');assert.deepEqual(await value(),original)
   for(let i=1;i<original.id;i++){
    await p.locator('#sample').selectOption(String(i))
    assert.ok(await p.evaluate(i=>skinPixels(draft()).every((n,j)=>n===skinPixels(skinCatalog[i])[j]),i))
   }
   await p.locator('#price').fill('-1');assert.equal(await p.locator('#code').inputValue(),'')
   await p.locator('#price').fill('18')
   await p.locator('#nameEn').fill('Wave "fox"@@')
   await p.locator('#nameZh').fill('海浪狐')
   await p.locator('#base').selectOption('6')
   await p.locator('#ears').selectOption('point')
   await p.locator('#cut').selectOption('1')
   const ready=await value()
   await tap('#lang')
   assert.deepEqual(await value(),ready)
   const code=await p.locator('#code').inputValue()
   // Read the generated entry as plain data. No evaluation of exported source.
   assert.ok(code.startsWith(','))
   assert.deepEqual(JSON.parse(code.slice(1).replace(/([,{]\s*)([a-z]+):/g,'$1"$2":')),ready)
   await tap('#select')
   assert.equal(await p.evaluate(()=>$('code').selectionEnd),code.length)
   await p.setViewportSize({width:320,height:658})
   await p.evaluate(()=>scrollTo(0,0));await shot('phone')
   assert.equal(await p.locator('[data-fit=code] b').textContent(),'23114')
   await fit('slot5');await fit('item5')
   await fit('slot1');await fit('item1')
   assert.equal(await p.locator('[data-fit=code] b').textContent(),'51555')
   assert.equal(await p.evaluate(()=>window.storageAccess),0)
   assert.deepEqual(errors,[])
   await p.close()
   console.log('Passed designer',mode)
  }
 }
})
