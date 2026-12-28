// Compare *reloaded* states, not a mid-animation in-memory position with
// an on-disk one. Both pages see identical v4 bytes at the same temporary URL.
// Only synthetic profiles are used. No account, browser profile or network.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {file,ready,choose,inspect,ids,range,club,prefix}=require('./town-fixtures.cjs')
const baselines=[process.env.KITEPOST_BASELINE,...(process.env.KITEPOST_EARLIER||'').split(path.delimiter),...process.argv.slice(2).filter(name=>name.endsWith('.html'))].filter(Boolean)
const candidate=process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html'
const modes=process.env.KITEPOST_BOTH||process.argv.includes('both')?[false,true]:[process.argv.includes('flat')]
function fixtures(data,rooms){
 const base={...data,audio:false,calm:true,transitions:false}
 const early={...base,found:ids(1),d:0,x:12.5,z:19.5}
 const garden={...base,club:{...club(),beds:[0,2,0]}}
 const furnished=JSON.parse(JSON.stringify(base.life))
 furnished.floor=[{id:'s',i:6,r:2},{id:'t',i:32,r:1},{id:'h',i:0,r:2}]
 const moved={...base,life:furnished}
 const partial={...base,jobs:{wins:{},partial:{D02:{stage:1,seq:[],turned:true}}}}
 const blankWins={...base,jobs:{wins:{P1:0,P2:0,P3:0},partial:{}}}
 const oldDesk={...base,jobs:{wins:{P1:1,P2:2},partial:{}},life:{...base.life,cap:0,uniform:0}}
 const plot={plot:1,theme:1,built:[1,2],costume:0,skins:[1,2],wood:3,glass:2,claimed:0}
 const art={...base.life.drafts[0],id:1,p:range(64).map(i=>i%12)}
 const home={...furnished,all:[art],wear:1,sales:[{id:1,copy:JSON.parse(JSON.stringify(art))}],workshop:plot,
  closet:{owned:['03','13','23','33','43'],worn:'33333',saved:['22222',null,'12312']}}
 const mid={...base,money:87,n:6,found:[...ids(18),'I34'],flights:4,tickets:{},d:2,x:22,z:21.89,
  life:home,lang:'zh',icon:1,club:{...club(),pet:2,beds:[1,3,7],full:4,words:[0,1,25],wins:[0,3,16],food:[1,2,3],mail:[5]},
  jobs:{wins:{P1:1,D01:1,D02:1,D03:2},partial:{A1:{stage:1,seq:[11],marks:[]}}},
  receipts:[{source:'sale',id:1,amount:9,balance:87,design:1}]}
 const full={...mid,money:1209,n:12,d:0,x:20,z:20.5,found:ids(36),tickets:{0:9,1:5,2:6,3:7,5:8},flights:9,
  club:{...mid.club,pet:3,words:range(53),wins:range(50),bumper:true,mail:range(8),donated:12,full:9},
  jobs:{wins:Object.fromEntries(['P1','P2','P3','A1','A2','A3','D01','D02','D03'].map(id=>[id,1])),partial:{}},
  rides:{cards:{wheel:1,lantern:1,boat:1,coaster:1,ship:1},partial:{}},excursions:[3,1],
  festival:{color:'#ffcc19',patch:Array(64).fill('#e86433'),id:1}}
 if(rooms.length)Object.assign(full,{stamps:rooms,memento:rooms[0],
  nests:range(10).map(()=>[1,2,1,1]),trinkets:Array(10).fill('aba'),foldouts:range(10).map(i=>1+i%4),
  deliveries:Array(10).fill(3),ribbon:11})
 return {opened:base,early,mid,full,garden,moved,partial,blankWins,oldDesk}
}
async function compare(browser,baseline,flag){
 console.log('Baseline',baseline,flag?'flat':'default')
 const parent=process.env.KITEPOST_REPORT||'output/upgrades'
 fs.mkdirSync(parent,{recursive:true})
 const work=fs.mkdtempSync(parent+'/town-')
 const game=path.join(work,'Kitepost-Bay-Next.html'),url=pathToFileURL(game).href
 const errors=[],dates={}
 try{
  async function open(values){
   const p=await browser.newPage({offline:true,viewport:{width:1350,height:850}})
   p.setDefaultTimeout(8600)
   p.on('pageerror',e=>errors.push(e.message))
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   p.on('request',r=>{if(!/^(file|blob|data):/.test(r.url()))errors.push(r.url())})
   await p.addInitScript(([v,flat])=>{
    if(flat){
     const get=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl2'?null:get.call(this,kind,...rest)}
    }
    if(location.protocol==='file:'&&!sessionStorage.getItem('injected')){
     for(const [k,s] of Object.entries(v))localStorage.setItem(k,s)
     sessionStorage.setItem('injected','1')
    }
   },[values||{},flag])
   await p.goto(url)
   await ready(p)
   assert.equal(await p.evaluate(()=>protectedSlot),false,'valid fixture was protected')
   return p
  }
  fs.copyFileSync(baseline,game)
  const old=await open()
  const original=await inspect(old)
  assert.equal(original.town,undefined)
  // The older Club release has the shell bench at x=15. Worlds, the
  // pre-merge game and Phase 1 all have it at x=13. Check real collision
  // rectangles, including their dimensions, and the precise spawn point.
  const oldBench=await old.evaluate(()=>[finds[2].x,finds[2].z])
  const geometry=async(p,key)=>{
   const {x,z}=samples[key]
   return p.evaluate(([x,z])=>({
    inside:solids.filter(([a,b,c,d])=>x>=a&&x<=b&&z>=c&&z<=d).map(row=>row.map(v=>Number(v.toFixed(3)))),
    valid:valid(x,z),landed:valid(S.x,S.z)
   }),[x,z])
  }
  const rooms=await old.evaluate(()=>typeof venues==='object'?Object.keys(venues):[])
  await old.close()
  const samples=fixtures(original,rooms),expected={}
  const batches=[['opened','early','mid'],['full','garden','moved'],['partial','blankWins','oldDesk']]
  const raw=keys=>Object.assign({},...keys.map((k,i)=>file(samples[k],i+1,5)))
  // Load the old program first. Check that our synthetic records were accepted.
  for(const keys of batches){
   const p=await open(raw(keys))
   for(const [i,key] of keys.entries()){
    if(i)await choose(p,i+1)
    assert.ok(await p.evaluate(()=>generation>=5),key)
    await p.reload();await ready(p)
    const v=expected[key]=await inspect(p)
    assert.equal(v.money,samples[key].money,key)
    assert.equal(v.found.length,samples[key].found.length,key)
    assert.deepEqual(v.life,samples[key].life,key)
    assert.deepEqual(v.club,samples[key].club,key)
    assert.deepEqual(v.jobs,samples[key].jobs,key)
    dates[key]={initial:[samples[key].x,samples[key].z,samples[key].tickets],old:[v.x,v.z,v.tickets]}
    if(key==='early'||key==='mid')dates[key].oldGround=await geometry(p,key)
   }
   await p.close()
  }
  fs.writeFileSync(work+'/old.json',JSON.stringify(dates,null,2))
  fs.copyFileSync(candidate,game)
  const read=async(p,key)=>{
   const v=await inspect(p),town=v.town
   assert.ok(town,key)
   delete v.town
   let reference=expected[key]
   if(key==='early'||key==='mid'){
    const check=dates[key].newGround=await geometry(p,key)
    const bench=key==='early'
    const blocked={valid:false,landed:true,inside:bench?[[11.34,14.66,19.25,20.75]]:[[18.71,25.29,19.43,24.35]]}
    assert.deepEqual(check,blocked,key+' / collision')
    if(bench&&oldBench[0]===15){
     assert.deepEqual(oldBench,[15,20])
     assert.deepEqual(dates[key].oldGround,{valid:true,landed:true,inside:[]})
     assert.deepEqual([reference.x,reference.z],[12.5,19.5])
     assert.deepEqual(await p.evaluate(()=>[finds[2].x,finds[2].z]),[13,20])
     reference={...reference,x:20,z:20.5}
    }else assert.deepEqual(dates[key].oldGround,blocked,key+' / old collision')
    if(!bench)assert.deepEqual([v.x,v.z,v.tickets],[16.33,18,{0:2,1:1}])
   }
   for(const [field,value] of Object.entries(reference))assert.deepEqual(v[field],value,key+' / '+field)
   const start=key==='opened'||key==='blankWins'
   const level=await p.evaluate(()=>town.level())
   assert.equal(town.legacy,!start,key)
   assert.ok(start?level===1:level>=5,key+' level '+level)
   if(start){assert.equal(town.bonus,0);assert.deepEqual(town.badges,[])}
   if(key==='full'){assert.deepEqual(town.jobs,range(6));assert.deepEqual(town.badges,range(6))}
   if(key==='mid'){assert.deepEqual(town.jobs,[0,2,3]);assert.deepEqual(town.badges,[2])}
   dates[key].new=[v.x,v.z,v.tickets];dates[key].level=level
   return town
  }
  for(const keys of batches){
   const p=await open(raw(keys)),ages=[]
   for(const [i,key] of keys.entries()){
    if(i)await choose(p,i+1)
    ages[i]=await read(p,key)
   }
   await choose(p,4)
   assert.deepEqual(await p.evaluate(()=>[slot,S.n,S.money,S.town.legacy,town.level()]),[4,0,30,false,1])
   await p.locator('#task').click()
   await p.locator('[data-guide=I01]').click()
   await p.locator('#reveal').click({timeout:12000})
   await p.waitForFunction(()=>!modal.open&&S.found.length===1)
   await p.reload();await ready(p)
   assert.deepEqual(await p.evaluate(()=>[slot,S.found]),[4,[0]])
   for(const [i,key] of keys.entries()){
    await choose(p,i+1)
    await p.reload();await ready(p)
    assert.deepEqual(await read(p,key),ages[i],key+' persisted after choosing fourth slot')
   }
   await p.close()
  }
  assert.deepEqual(errors,[])
  fs.writeFileSync(work+'/report.json',JSON.stringify(dates,null,2))
  console.log(JSON.stringify(dates))
  console.log('PASS nine prior profiles, both reloads, fourth player discovery, three unchanged slots',browser.browserType().name(),flag?'flat':'default')
 }finally{
  // A test failure must not leave the fixture page open in the next run.
  for(const context of browser.contexts())await context.close()
 }
}
;require('./browser-check.cjs')(module,async browser=>{
 if(!baselines.length)throw Error('Point KITEPOST_BASELINE at a previous local game or pass a local HTML file.')
 const failed=[]
 for(const baseline of baselines)for(const flag of modes){
  try{await compare(browser,baseline,flag)}
  catch(e){console.error('FAIL',baseline,flag?'flat':'default',e);failed.push(e)}
 }
 if(failed.length)throw new AggregateError(failed,failed.length+' migration failures')
})
