// Only use inside an isolated, offline test context. Fixtures describe a
// prior play session on disk. Gameplay tests drive the visible controls.
const assert=require('node:assert/strict')
const prefix='kitepost-bay-v4-'
function record(data,rev=1){
 const serial=rev+'|'+JSON.stringify(data)
 let check=0
 for(let i=0;i<serial.length;i++)check=(Math.imul(check,31)+serial.charCodeAt(i))>>>0
 return {schema:4,rev,data,check,verified:true}
}
function file(data,id=1,rev=1){
 const key=prefix+id+'-'+(rev%2?'a':'b'),r=record(data,rev)
 return {[key]:JSON.stringify(r),[key+'-ok']:rev+'|'+r.check}
}
async function ready(p){
 await p.waitForFunction(()=>typeof S==='object'&&typeof world==='object'&&world&&document.getElementById('daybreak')?.hidden&&document.getElementById('gobag'))
}
async function seed(p,values,id=1){
 await p.evaluate(([v,key,id])=>{
  for(const [k,s] of Object.entries(v))localStorage.setItem(k,s)
  localStorage.setItem(key+'slot',String(id))
 },[values,prefix,id])
 await p.reload()
 await ready(p)
 assert.equal(await p.evaluate(()=>slot),id)
}
async function setup(p,patch={},town={},id=1){
 await ready(p)
 const base=await p.evaluate(()=>JSON.parse(saved))
 const v={...base,found:base.found.map(i=>'I'+String(i+1).padStart(2,'0')),audio:false,lang:'zh',transitions:false,...patch,town:{...base.town,...town}}
 // Insert on the current side. A final pagehide movement write may use
 // the other side before reload and must not overwrite our test fixture.
 const rev=await p.evaluate(()=>generation+4)
 await seed(p,file(v,id,rev),id)
 assert.ok(await p.evaluate(rev=>!protectedSlot&&canSave&&generation>=rev,rev),'the requested fixture did not load')
 return v
}
async function choose(p,n,method='click'){
 await p.locator('#help')[method]()
 await p.locator('#actions button').first()[method]()
 await p.locator('#profiles button').nth(n-1)[method]()
 await p.waitForFunction(n=>slot===n&&!modal.open,n)
}
async function inspect(p){
 return p.evaluate(()=>JSON.parse(JSON.stringify(S)))
}
const ids=n=>Array.from({length:n},(_,i)=>'I'+String(i+1).padStart(2,'0'))
const range=n=>Array.from({length:n},(_,i)=>i)
const club=()=>({words:[],wins:[],moves:{},beds:[0,0,0],food:[0,0,0],pet:0,full:0,rest:false,mail:[],style:0,donated:0})
module.exports={prefix,record,file,ready,seed,setup,choose,inspect,ids,range,club}
