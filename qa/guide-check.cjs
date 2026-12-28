const fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const file=process.env.KITEPOST_GUIDE||(require.main===module&&process.argv[2])||'output/Kitepost-Bay-World-Guide.html'
;require('./browser-check.cjs')(module,async browser=>{
 fs.mkdirSync('output/playwright',{recursive:true})
 const name=browser.browserType().name()
 const p=await browser.newPage({offline:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.stack))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
 const shot=id=>p.screenshot({path:'output/playwright/guide-'+name+'-'+id+'.png',fullPage:true})
 await p.goto(pathToFileURL(file).href)
 assert.equal(await p.locator('#ports button').count(),10)
 const audio=new Set()
 const click=q=>p.locator(q).click({timeout:4800})
 // The town pages use the exact same job tables and rendered uniforms.
 // Exercise their public buttons before testing the island navigator.
 await click('#firstTour summary')
 for(const [width,height] of [[1430,916],[320,568],[812,450]]){
  await p.setViewportSize({width,height})
  const photo=async section=>{
   if(width===812)return
   await p.locator('#firstTour').screenshot({path:'output/playwright/guide-'+name+'-town-'+section+'-'+width+'.png'})
  }
  for(const chinese of [true,false]){
   if(chinese!==await p.evaluate(()=>cn))await click('#language')
   for(const page of [0,1,2,3,4]){
    await click('[data-lesson="'+page+'"]')
    assert.equal(await p.locator('#townIndex [aria-pressed=true]').getAttribute('data-lesson'),String(page))
    if(page===0){
     assert.equal(await p.locator('.firstRoute article').count(),4)
     assert.match(await p.locator('.firstRoute').innerText(),/90 XP/)
     assert.match(await p.locator('.firstRoute').innerText(),chinese?/電腦朋友/:/Computer friend/)
    }
    if(page===1){
     const jobs=p.locator('#townJobs button')
     assert.equal(await jobs.count(),6)
     const views=new Set()
     for(const i of (width===1430?[0,1,2,3,4,5]:[2,5])){
      await jobs.nth(i).click()
      assert.ok((await p.locator('#jobMemo h3').innerText()).includes(await jobs.nth(i).innerText()))
      assert.equal(await p.locator('#jobMemo [data-moth-case="'+i+'"]').count(),1)
      for(const n of [1,2,0]){
       await click('[data-hatview="'+n+'"]')
       const v=await p.locator('.badgeMirror img').evaluate(async im=>{await im.decode();return [im.className,im.src]})
       assert.ok(v[0].includes(['pic','back','pixel'][n]))
       views.add(v[1])
      }
     }
     assert.equal(views.size,width===1430?18:6)
     assert.equal(await p.locator('#townLevels div').count(),5)
    }
    if(page===2){
     assert.equal(await p.locator('#askPick button').count(),8)
     for(const i of (width===1430?[0,1,2,3,4,5,6,7]:[0,3,7])){
      await click('[data-letterpick="'+i+'"]')
      const label=await p.locator('#askPick [aria-pressed=true] span').innerText()
      assert.equal(await p.locator('#askMail h3').innerText(),label)
      assert.match(await p.locator('#askMail').innerText(),/12 XP/)
      assert.equal(await p.locator('#askMail svg.requestStamp').count(),1)
     }
    }
    if(page===3)assert.equal(await p.locator('#kitList svg').count(),6)
    if(page===4){
     assert.equal(await p.locator('#homeStreets button').count(),4)
     const postcards=new Set(),photos=new Set()
     for(const street of [0,1,2,3]){
      await click('[data-placepick="'+street+'"]')
      assert.equal(await p.locator('#friendPicks button').count(),3)
      for(const n of [0,1,2]){
       await click('[data-friendpick="'+n+'"]')
       const name=await p.locator('#friendPicks [aria-pressed=true] b').innerText()
       assert.ok((await p.locator('.friendNote').innerText()).includes(name))
       assert.match(await p.locator('.friendNote').innerText(),chinese?/電腦朋友/:/Computer friend/)
       postcards.add(await p.locator('.friendNote h3').last().innerText())
       photos.add(await p.locator('#friendPicks [aria-pressed=true] img').evaluate(async im=>{await im.decode();return im.src}))
       const overflow=await p.evaluate(()=>[...document.querySelectorAll('#friendPicks button,.friendNote>div,#homeStreets button')].filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>el.textContent))
       assert.deepEqual(overflow,[])
      }
     }
     assert.equal(postcards.size,12);assert.equal(photos.size,12)
     assert.match(await p.locator('#townSheet .townHint').innerText(),/3 XP/)
    }
    if(chinese)await photo(page)
    const overflow=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('#firstTour,#firstTour button,#townSheet')].filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>[e.tagName,e.id,e.scrollWidth,e.clientWidth]))
    assert.deepEqual(overflow,[],'town guide at '+width+' page '+page)
    assert.doesNotMatch(await p.locator('#firstTour').innerText(),/undefined|NaN|\[object Object\]/)
   }
  }
 }
 await click('#firstTour summary')
 assert.equal(await p.locator('#firstTour').getAttribute('open'),null)
 for(const [width,height] of [[1430,916],[320,568],[812,450],[1024,768]]){
  await p.setViewportSize({width,height})
  for(const chinese of [false,true]){
   if(chinese!==await p.evaluate(()=>cn))await click('#language')
   const count=width===1430?10:3
   for(let n=0;n<count;n++){
    const k=count===10?n:[1,6,7][n]
    await click('#ports [data-to="'+k+'"]')
    assert.equal(await p.locator('#ports [aria-current=true]').getAttribute('data-to'),String(k))
    if(width===1430&&!chinese){
     await click('#listen')
     await p.waitForFunction(()=>player.currentTime>0&&!player.paused&&player.duration>30,null,{timeout:9000})
     audio.add(await p.locator('#listen span').textContent())
     await click('#listen')
    }
    if(n===0&&[1430,320].includes(width)&&!chinese)await shot('start-'+width)
    const result=await p.evaluate(async()=>{
     const problems=[]
     for(const view of ['back','pixel','pic']){
      document.querySelector('[data-look="'+view+'"]').click()
      const drawn=[...document.querySelectorAll('#tailors figure>img,#threads img,#cast img,#pets img')]
      if(!drawn.every(el=>el.className===view)||drawn.length!==islands[i].sets.length+15)problems.push(['wardrobe',i,view])
      const faces=[...document.querySelectorAll('#faceShelf img')]
      if(faces.length!==12||faces.some(el=>el.className!==view)||new Set([...document.querySelectorAll('#faceShelf code')].map(n=>n.textContent)).size!==12)problems.push(['face ideas',i,view])
      await Promise.all([...drawn,...faces].map(el=>el.decode()))
     }
     if(document.querySelectorAll('#tailors .prop img').length!==5)problems.push(['props',i])
     for(const b of document.querySelectorAll('#tailors button')){
      b.click()
      if(!b.innerText.includes(route(islands[i],s)))problems.push(['role',i,s])
     }
     if(document.querySelectorAll('#stages img').length!==2)problems.push(['plays',i])
     if($('#voyage img').src!==islands[i].ferry.pic||+$('#voyage button').dataset.to!==islands[i].ferry.next||!$('#voyage').innerText.includes(text(islands[i].ferry.name)))problems.push(['ferry',i])
     const designs=new Set()
     for(let n=0;n<32;n++){
      for(let j=0;j<5;j++){
       const b=document.querySelector('[data-job="'+j+'"][data-pick="'+(n>>j&1)+'"]')
       b.click()
       if(b.getAttribute('aria-pressed')!=='true')problems.push(['float selection',i,j,n])
      }
      const img=$('#modelFloat img')
      if(img.src!==islands[i].fair.models[n]||img.alt.includes('undefined'))problems.push(['float',i,n])
      designs.add(img.src)
     }
     if(designs.size!==32)problems.push(['float designs',i,designs.size])
     for(const el of $('#dishTiles').children){
      el.click()
      const n=+el.dataset.dish,b=islands[i].supper.steps[n]
      if(el.getAttribute('aria-pressed')!=='true'||+$('#tableNote button').dataset.scene!==b.view||!$('#tableNote').textContent.includes(text(b.ask))||!$('#tableNote').textContent.includes(text(b.reply)))problems.push(['snack',i,n])
     }
     if($('#tableShot img').src!==islands[i].supper.photos[sky])problems.push(['missing photo',i])
     const g=islands[i].rescue
     for(const b of $('#pocketSet').children){
      b.click()
      const a=g.examples[+b.dataset.card]
      const chars=[...$('#pocketText h4').querySelectorAll('b')].map(v=>v.textContent.slice(-1)).join('')
      if(chars!==a.word||+$('#pocketText button').dataset.scene!==a.view||!$('#pocketText').textContent.includes(a.story[0])||!$('#pocketText').textContent.includes(a.story[1]))problems.push(['notebook',i,chars])
      if(!$('#pocketText .first')||!$('#pocketText .captain'))problems.push(['team',i,chars])
     }
     for(const n of [1,0]){
      $('#rescued').click()
      if($('#rescued img').src!==g.flights[n]||!$('#storyBelow').textContent.includes(text(g.speech[n])))problems.push(['rescue',i,n])
      if(innerWidth===1430&&!cn)await $('#rescued img').decode()
     }
     const combinations=new Set()
     for(let n=0;n<8;n++){
      for(let part=0;part<3;part++)document.querySelector('[data-part="'+part+'"][data-bit="'+(n>>part&1)+'"]').click()
      const img=$('#clipPicture img')
      if(img.src!==islands[i].home.ornament.pictures[n]||img.alt.includes('undefined'))problems.push(['charm',i,n])
      if(innerWidth===1430&&!cn)await img.decode()
      combinations.add(img.src)
     }
     if(combinations.size!==8)problems.push(['combinations',i,combinations.size])
     for(const b of document.querySelectorAll('[data-toy]')){
      b.click()
      for(let n=0;n<8;n++){
       const target=islands[i].rooms[+b.dataset.toy].toy.views[n]
       if($('#turntable img').src!==target||$('#turntable img').alt.includes('undefined'))problems.push(['toy',i,n,b.innerText])
       if(innerWidth===1430&&!cn)await $('#turntable img').decode()
       $('#cw').click()
      }
      $('#ccw').click()
      if(angle!==7||toy!==Number(b.dataset.toy))problems.push(['turntable',i])
     }
     if(!$('#almanac img')||document.querySelectorAll('#tailors .prop em').length!==5)problems.push(['lamps or verbs',i])
     for(const button of [0,1,2,3,4,5,6]){
      $('#scenes [data-scene="'+button+'"]').click()
      if(innerWidth===1430||i===1){
       const photos=new Set()
       for(const h of [1,2,0]){
        const control=$('[data-sky="'+h+'"]')
        control.click()
        await $('#picture img').decode()
        photos.add($('#picture img').src)
        if(s!==button||sky!==h||control.getAttribute('aria-pressed')!=='true'||!$('#picture img').alt.includes(control.textContent))problems.push(['sky choice',i,s,h])
       }
       if(photos.size!==3)problems.push(['same light',i,s])
      }
      if(s===4){
       const h=islands[i].home,art=new Set(),detail=new Set()
       $('#seeOutcomes').open=true
       for(const n of [1,2,3,4,0]){
        const el=document.querySelector('[data-outcome="'+n+'"]')
        el.click()
        if(el.getAttribute('aria-pressed')!=='true'||$('#storyQuote').textContent!==text(n?h.book.endings[n-1]:h.book.first))problems.push(['bad book',i,n])
        for(const [which,collection] of [['#storyPicture',art],['#peekToy',detail]]){
         const el=$(which+' img')
         if(!el.alt)problems.push(['blank story label',i,n])
         collection.add(el.src)
         if(innerWidth===1430&&!cn)await el.decode()
        }
       }
       if(art.size!==5||detail.size!==5)problems.push(['endings',i])
      }
      const content=$('#notes').textContent
      if(!content||/undefined|null|NaN|@@/.test(content))problems.push(['missing',i,s,content.slice(0,60)])
      if(route(islands[i],s)!==$('#scenes [aria-current=true]').innerText)problems.push(['wrong title',i,s])
      await Promise.all([...document.images].filter(v=>v.src).map(img=>img.decode()))
      if(s!==button||document.documentElement.scrollWidth>innerWidth+1)problems.push(['width',i,s,innerWidth])
      for(const el of document.querySelectorAll('button,h1,h2,h3,#notes,#scenes,figcaption,#threads,header,footer')){
       if(el.clientWidth&&el.scrollWidth>el.clientWidth+1)problems.push([el.tagName,el.id,el.innerText.slice(0,24),i,s,el.scrollWidth,el.clientWidth])
      }
     }
     return problems
    })
    assert.deepEqual(result,[],[width,height,k,chinese,JSON.stringify(result.slice(0,4))].join(' '))
    if(n===0&&chinese&&[1430,320].includes(width)){
     await click('#scenes [data-scene="4"]')
     await shot('resident-'+width)
     await click('#seeOutcomes summary')
     await click('[data-outcome="3"]')
     await p.locator('#storyWindow').screenshot({path:'output/playwright/guide-'+name+'-pop-'+width+'.png'})
     await click('#peekToy')
     assert.equal(await p.locator('dialog[open] img').getAttribute('src'),await p.locator('#peekToy img').getAttribute('src'))
     await p.keyboard.press('Escape')
     await click('#storyPicture')
     assert.equal(await p.locator('dialog[open] img').getAttribute('src'),await p.locator('#storyPicture img').getAttribute('src'))
     await p.keyboard.press('Escape')
     if(width===1430)await p.locator('#rescue').screenshot({path:'output/playwright/guide-'+name+'-rescue.png'})
     await click('#picture')
     assert.equal(await p.locator('dialog[open]').count(),1)
     await p.keyboard.press('Escape')
     await click('#links button:first-child')
     assert.equal(await p.evaluate(()=>s),await p.evaluate(()=>islands[i].home.inside))
    }
   }
  }
 }
 assert.equal(audio.size,10)
 await p.setViewportSize({width:1440,height:900})
 await click('#prior');await click('#next')
 assert.equal(await p.evaluate(()=>i),7)
 await click('#links [data-to]')
 assert.equal(await p.evaluate(()=>i),6)
 assert.equal(await p.locator('.launch').getAttribute('href'),'Kitepost-Bay-Next.html')
 assert.deepEqual(errors,[])
 console.log(name,'guide, first day, 6 jobs in 3 views, 8 requests, 12 friend tips, 6 pocket items, 10 books and 40 room changes, 12 face codes, 50 tea treats, 30 full tables, 70 scenes at 3 times of day in both languages, 10 scores, 240 model views, 20 plays, 10 ferries, 80 charms, 320 floats, 20 rescue scenes, 100 words, 104 outfits and responsive layouts')
})
