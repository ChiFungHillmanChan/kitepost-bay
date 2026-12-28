// A check can be invoked either directly or from the serial browser batch.
// Browser ownership stays with the launcher. Each check closes its pages
// and storage contexts even if a later assertion fails.
module.exports=(entry,check)=>{
 async function run(browser,...args){
  const original=new Set(browser.contexts())
  try{return await check(browser,...args)}
  finally{
   for(const ctx of browser.contexts())if(!original.has(ctx))await ctx.close()
  }
 }
 entry.exports=run
 if(entry!==require.main)return
 ;(async()=>{
  const browser=await require('./play.cjs').launch()
  try{await run(browser)}finally{await browser.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}
