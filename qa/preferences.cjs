// Visit the same controls a player uses. A panel, flight or ride keeps
// its place underneath quick settings. The full town settings stay open
// when the caller is already inspecting them.
const assert=require('node:assert/strict')
const gears={town:'#help',dialog:'#dialogSettings',flight:'#skySettings',ride:'#rideHud [data-ac=settings]'}
async function change(page,source,selector,method){
 const press=s=>page.locator(s)[method]({timeout:6500})
 const full=source==='town'||source==='settings'
 if(source!=='settings')await press(gears[source])
 await press((full?'#settings ':'#preferences ')+selector)
 if(source!=='settings')await press(full?'#close':'#preferencesClose')
}
exports.changeLanguage=async (page,source,method='click')=>{
 const next=await page.evaluate(()=>S.lang==='en'?'zh':'en')
 await change(page,source,'[data-language="'+next+'"]',method)
 assert.equal(await page.evaluate(()=>S.lang),next)
}
exports.toggleSound=async (page,source)=>{
 const before=await page.evaluate(()=>S.audio)
 await change(page,source,'#audio','click')
 assert.equal(await page.evaluate(()=>S.audio),!before)
}
