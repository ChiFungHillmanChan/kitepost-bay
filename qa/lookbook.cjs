// Reproducible wardrobe posters. Only the real offline designer and its
// renderer supply the art. No browser profile, imported images or web server.
const fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
;require('./browser-check.cjs')(module,async browser=>{
 fs.mkdirSync('output/playwright',{recursive:true})
 {
  for(const mode of ['3d','pixel']){
   const p=await browser.newPage({offline:true,viewport:{width:1632,height:1200}})
   const errors=[]
   p.on('pageerror',e=>errors.push(String(e)))
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push(r.url())})
   await p.addInitScript(pixel=>{
    for(const k of ['localStorage','sessionStorage'])Object.defineProperty(window,k,{get(){throw Error('Profile access')}})
    if(!pixel)return
    const original=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(k,...args){return k==='webgl2'?null:original.call(this,k,...args)}
   },mode==='pixel')
   await p.goto(pathToFileURL(process.env.KITEPOST_DESIGNER||'Skin-Designer.html').href)
   const fit=k=>p.locator('[data-fit="'+k+'"]')
   await fit('newSkins').click()
   await fit('shelf').selectOption('9')
   await fit('itemz').click()
   await p.locator('#lang').click()
   assert.equal(await fit('code').locator('b').innerText(),'zzzzz')
   assert.match(await p.locator('.rackFoot').innerText(),/小星 × 守月人/)
   assert.equal(await p.evaluate(()=>!!world?.preview),mode==='3d')
   await p.addStyleTag({content:`
    body{background:#fffae8;color:#2d2746;padding:0 28px 17px;font-family:ui-rounded,system-ui,sans-serif}
    #sheet{width:100%}
    #sheet header{height:143px;display:flex;align-items:center;padding:0 19px;margin:0;gap:22px}
    #sheet header svg{width:91px;height:91px}
    #sheet h1{font-size:48px;line-height:1.05;letter-spacing:-1px;margin-top:3px}
    #sheet header b{font-size:23px;color:#086c69}
    #sheet header aside{margin-left:auto;text-align:right;font-size:21px;font-weight:750;color:#15575d}
    .postage{display:grid;grid-template-columns:232px repeat(6,1fr);gap:4px;border:3px solid #45374a;margin:0 0 14px;border-radius:22px;overflow:hidden;box-shadow:0 4px #e5cf9c;background:var(--paper)}
    .postage address{position:relative;background:var(--ink);color:white;overflow:hidden;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;text-align:center;font-style:normal}
    .postage .rackScape{bottom:unset;top:0;height:206px;position:absolute}
    .postage address strong{display:block;background:var(--ink);width:100%;font-size:23px;font-weight:900;position:relative;line-height:1.28;padding:6px 0 10px}
    .postage address span{display:block;font-size:18px;color:#fff0ba;font-weight:730}
    .postage figure{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;margin:0;height:265px;padding-bottom:12px}
    .postage figure+figure:before{content:"";position:absolute;height:83%;left:0;top:9%;border-left:2px dashed #53374725}
    .postage figure div{height:189px;width:100%;position:relative}
    .postage figure canvas{width:100%;height:100%;display:block;object-fit:contain;transform:translateY(5%) scale(1.07)}
    .postage .pixelOutfit{image-rendering:pixelated}
    .postage strong{font-weight:900;font-size:21px}
    .postage small{font-size:17px;font-weight:750;color:#594153}
    .postage code{font-family:Menlo,monospace;font-size:17px;font-weight:800;color:var(--ink);margin-left:9px;letter-spacing:.8px}
   `})
   const result=await p.evaluate(()=>{
    const sheet=document.createElement('div')
    sheet.id='sheet'
    sheet.innerHTML='<header>'+document.querySelector('header svg').outerHTML+
     '<div><b>Kitepost Bay　風箏灣</b><h1>54 free outfits　免費套裝</h1></div>'+
     '<aside>V　›　Look code　›　Try on<br>服飾　›　造型碼　›　試穿</aside></header>'
    document.body.replaceChildren(sheet)
    const paint=[['#422e73','#f3efff'],['#154476','#e8f5ff'],['#166070','#e8fffa'],['#346546','#f2fae1'],['#85233e','#fff0da'],['#8d422d','#fff4e6'],['#354d8b','#f1f4ff'],['#1c6567','#eff8f4'],['#872950','#fff0f7']]
    const base={avatar:{skin:'#ffcb94',hair:'#713923',pants:'#364064',hat:'#ed5141'},jacket:'#328be1'}
    const frames=new Set()
    for(const [i,[key,en,zh]] of lookShelves.slice(1).entries()){
     const row=document.createElement('div')
     row.className='postage'
     row.style.setProperty('--ink',paint[i][0])
     row.style.setProperty('--paper',paint[i][1])
     row.innerHTML='<address>'+lookScene(key)+'<strong>'+en+'<span>'+zh+'</span></strong></address>'
     sheet.append(row)
     for(const set of lookSets.filter(v=>v.theme===key)){
      const card=document.createElement('figure')
      const code=set.id.repeat(5)
      card.innerHTML='<div></div><strong>'+set.name[0]+'</strong><small>'+set.name[1]+'<code>'+code+'</code></small>'
      row.append(card)
      const style=dressed(base,code)
      if(world?.preview)world.preview(card.firstChild,style)
      else pixelDesk.pixelPreview(card.firstChild,style)
      frames.add(card.querySelector('canvas').toDataURL())
     }
    }
    return [frames.size,sheet.scrollWidth<=sheet.clientWidth,Array.from(sheet.querySelectorAll('figure strong')).every(n=>n.offsetHeight<36)]
   })
   assert.deepEqual(result,[54,true,true])
   await p.screenshot({path:'output/playwright/Kitepost-Bay-Skins-'+mode+'.png',fullPage:true})
   assert.deepEqual(errors,[])
   await p.close()
   console.log('Passed independent designer, language, 54 distinct poster renders in '+mode)
  }
 }
})
