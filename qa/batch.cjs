// One browser process per run. Each suite receives a new offline page in
// its own browser context, including fresh storage. The context is closed
// in runSuite's finally block before opening the next one.
const fs=require('node:fs'),path=require('node:path')
const {launch,runSuite}=require('./play.cjs')
const {createHash}=require('node:crypto')
const file=process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html'
const fingerprint=()=>createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const engine=process.env.KITEPOST_FIREFOX?'firefox':process.env.KITEPOST_WEBKIT?'webkit':'chrome'
const dir=process.env.KITEPOST_REPORT||'output/checks'
const programs=['designer','outfit','new-skin','lookbook','visibility','walk-faces','orbit',
 'guide','guide-check','hk-guide-check','upgrade','town-preview','town-upgrade']
const stamp=()=>new Date().toISOString().slice(11,19)
const string=v=>v instanceof Error?v.stack:typeof v==='string'?v:JSON.stringify(v)
async function batch(list){
 const digest=fingerprint()
 const b=await launch()
 const defaultLens=process.env.KITEPOST_LENS
 try{
  const summary=console.log
  summary('Browser',engine,b.version(),'| Node',process.version,'|',list.length,'checks')
  summary('Game SHA256',digest)
  const details=path.join(dir,engine+'-times.jsonl')
  fs.writeFileSync(details,'')
  for(const entry of list){
   const [suite,mode='default',lane='']=entry.split(':')
   if(!/^[a-z0-9-]+$/.test(suite)||!(mode==='program'?programs.includes(suite):['flat','default'].includes(mode))||!['','lens'].includes(lane))throw Error('Invalid suite '+entry)
   const name=(lane?'lens-taps':suite)+(mode==='flat'?'-flat':'')
   const log=path.join(dir,engine+'-'+name+'.log')
   if(lane)process.env.KITEPOST_LENS='1'
   else if(defaultLens)process.env.KITEPOST_LENS=defaultLens
   else delete process.env.KITEPOST_LENS
   fs.writeFileSync(log,'')
   let error
   const start=stamp(),at=Date.now()
   const print=(...args)=>fs.appendFileSync(log,args.map(string).join(' ')+'\n')
   try{
    console.log=print
    if(mode==='program'){
     const run=require('./'+(suite==='orbit'?'visibility':suite)+'.cjs')
     await run(b,suite==='orbit')
    }else await runSuite(b,suite+'.test',mode)
    if(b.contexts().length)throw Error('Unclosed browser context after '+name)
   }catch(e){print(e);error=e;process.exitCode=1}
   finally{console.log=summary}
   fs.appendFileSync(details,JSON.stringify({suite:name,start,ms:Date.now()-at,result:error?'failed':'passed'})+'\n')
   summary(start+'  '+engine+'  '+name+'  '+(error?'FAIL   '+log:'PASS'))
   if(error)summary(String(error.stack||error).split('\n').slice(0,12).map(s=>s.slice(0,330)).join('\n'))
  }
  if(fingerprint()!==digest)throw Error('Game changed while running the suite')
  summary('Finished',stamp(),'| Game SHA256',digest)
 }finally{await b.close()}
}
if(require.main===module){
 fs.mkdirSync(dir,{recursive:true})
 batch(process.argv.slice(2)).catch(e=>{console.error(e);process.exitCode=1})
}
