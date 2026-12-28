const {chromium,webkit,firefox}=require('playwright')
const fs=require('node:fs'), path=require('node:path'), {pathToFileURL}=require('node:url')
const assert=require('node:assert/strict')
async function launch(){
 return process.env.KITEPOST_FIREFOX?await firefox.launch({headless:true})
  :process.env.KITEPOST_WEBKIT?await webkit.launch({headless:true,executablePath:process.env.KITEPOST_WEBKIT})
  :await chromium.launch({channel:'chrome',headless:true})
}
async function runSuite(b,suite,mode='default'){
 let p
 try {
  const phone=suite.endsWith('rotation-touch.test')
  const sizes=process.env.KITEPOST_WEBKIT?[[320,568,2],[393,852,3]]:[[390,844,3],[360,640,2]]
  const [width,height,deviceScaleFactor]=sizes[mode==='flat'?1:0]
  const screen=phone?{isMobile:true,deviceScaleFactor,viewport:{width,height},screen:{width,height}}:{viewport:{width:1350,height:850}}
  p=await b.newPage({...screen,hasTouch:suite.includes('touch'),offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url())) errors.push('Unexpected request '+r.url())})
  await p.addInitScript(()=>{
   window.addEventListener('unhandledrejection',e=>{
    console.error('Unhandled rejection: '+(e.reason?.message||e.reason))
   })
  })
  if(mode==='flat')await p.addInitScript(()=>{
   const f=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(v,...a){return v==='webgl2'?null:f.call(this,v,...a)}
  })
  fs.mkdirSync('output/playwright',{recursive:true})
  await p.goto(pathToFileURL(process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html').href)
  await p.waitForSelector('#gobag',{timeout:7000}).catch(e=>{
   if(errors.length)throw Error('Startup failed. '+errors.join(' / '))
   throw e
  })
  const actual=await p.evaluate(()=>world.is3d?'3d':'pixel')
  console.log('Initial renderer',actual)
  if(mode==='flat')assert.equal(actual,'pixel','Forced fallback')
  const name=path.basename(suite)
  const run=require('./'+name)
  let result
  try{result=await run(p)}catch(error){
   if(errors.length)console.log('Uncaught errors',errors.slice(0,10))
   if(!p.isClosed()){
    const dir=process.env.KITEPOST_REPORT||'output/playwright'
    const base=path.join(dir,'failed-'+name.replace('.test','')+'-'+mode)
    await p.screenshot({path:base+'.png',timeout:4200}).catch(()=>{})
    console.log('Failure view',await p.evaluate(()=>({title:document.querySelector('dialog[open] header')?.textContent,detail:document.querySelector('dialog[open] #body')?.innerText?.slice(0,300),tip:document.getElementById('toasts')?.textContent})).catch(()=>null))
   }
   throw error
  }
  console.log(result)
  assert.deepEqual(errors,[])
  if(name==='campaign.test'){
   assert.equal(result.why,undefined)
   assert.deepEqual(result.logs.at(-1),[12,3,36,1])
   assert.deepEqual(result.errors,[])
  }else if(name==='side.test'){
   assert.equal(result[1].length,13)
   assert.deepEqual(result[2].slice(0,4),['zh',93,2,1])
   assert.equal(Object.keys(result[2][4]).length,9)
   assert.equal(Object.keys(result[2][5]).length,3)
  }else if(name==='modes.test'){
   assert.deepEqual(result,[[['pixel',1,false],['3d',2,true,1,2,2]],[]])
  }else if(name==='sanity.test'){
   assert.deepEqual(result.p1,[1,1,30])
   assert.deepEqual(result.p2,[2,0,30])
   assert.ok(result.checks.every(Boolean))
  }
  console.log('Passed',name,mode||'default')
 }finally{if(p)await p.context().close()}
}
module.exports={launch,runSuite}
if(require.main===module)(async()=>{
 const b=await launch()
 try{await runSuite(b,process.argv[2],process.argv[3])}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
