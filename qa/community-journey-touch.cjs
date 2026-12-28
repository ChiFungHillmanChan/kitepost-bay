// Run as an additional long offline check with qa/play.cjs. One new profile,
// 1 → 5 → 10 → 15 → 20, no seeded save, level changes, user scripts, or
// calls to game actions. Only read the page to check the results of taps.
// This exercise crosses previously independent stories, requests and jobs.
const assert=require('node:assert/strict')
const {ready,range,choose}=require('./town-fixtures.cjs')
const {cases,solve,control}=require('./shift-paths.cjs')
const firstDay=require('./town-first-day-touch.test')
const requestPaths=require('./town-request-paths.cjs')
module.exports=async p=>{
 const mode=await p.evaluate(()=>world.is3d?'3d':'pix')
 const shot=s=>p.screenshot({path:(process.env.KITEPOST_SEQUENCE||'output/playwright')+'/long-visit-'+mode+'-'+s+'.png'})
 const street=()=>p.waitForFunction(()=>!modal.open&&!travelTimer&&!target&&$('landfall').hidden&&$('daybreak').hidden)
 const size=(width,height)=>p.setViewportSize({width,height})
 const tap=s=>p.locator(s).tap()
 const club=k=>tap('[data-club="'+k+'"]')
 const named=(where,name)=>p.locator(where).getByRole('button',{name,exact:typeof name==='string'}).tap()
 const {open,close,action,accept,meet,gather,talk,change,next,word,state}=requestPaths(p,'tap')
 const snapshot=()=>p.evaluate(()=>({
  slot,xp:town.xp(),level:town.level(),money:S.money,job:S.town.job,wear:lifeStyle().work??null,
  jobs:S.town.jobs,badges:S.town.badges,helps:S.town.helps,items:S.town.items,
  done:S.town.done,open:S.town.quests,sequence:S.town.sequence,paid:S.town.paid,
  cases:S.jobs?.wins,words:S.club?.words||[],games:S.club?.wins||[],story:S.n,
  found:S.found,receipts:S.receipts,lang:S.lang,legacy:S.town.legacy
 }))
 const reload=async label=>{
  await street()
  const previous=await snapshot()
  await p.reload();await ready(p);await street()
  assert.deepEqual(await snapshot(),previous,label+' after reopen')
  assert.equal(previous.legacy,false)
  assert.equal(new Set(previous.paid).size,previous.paid.length)
  console.log(label,previous.xp,previous.level,previous.money,previous.story,previous.games.length,
    previous.words.length,previous.receipts.length,previous.jobs,previous.badges)
 }
 const language=async code=>{
  await street();await tap('#help')
  await tap('[data-language="'+code+'"]');await close();await street()
 }
 // The first day plays the story, studies 10 words, works 3 fresh police
 // cases, solves a word puzzle, earns the first badge and helps a child.
 await firstDay(p)
 await ready(p);await street()
 let xp=114,money=77
 const expect=async (award,shells,label)=>{
  xp+=award;money+=shells
  const v=await snapshot()
  let next=1,rest=xp
  while(next<30&&rest>=10+5*next){rest-=10+5*next;next++}
  assert.deepEqual([v.xp,v.money,v.level],[xp,money,next],label)
 }
 await expect(0,0,'first day')
 await size(1350,850);await language('zh')
 await reload('police')
 const done=async id=>{
  await meet(id)
  const before=await snapshot()
  await action(/回覆/)
  await street()
  await expect(12,8,id)
  const after=await snapshot()
  assert.deepEqual(after.done,[...before.done,id])
  assert.equal(after.receipts.length,before.receipts.length+1)
  assert.equal(after.paid.filter(k=>k==='quest:'+id).length,1)
  console.log('reply',id,xp,money)
 }
 await open()
 assert.equal(await p.locator('[data-ask="islands"]').count(),0,'not level six yet')
 await close()
 for(const id of ['letters','acorns','petals'])await accept(id)
 await open()
 assert.equal(await p.locator('[data-next]').count(),3)
 assert.equal(await p.locator('[data-ask]').count(),0)
 await close()
 await reload('three outstanding')
 await gather('petals');await talk('petals',2);await done('petals')
 assert.equal((await snapshot()).level,6,'first new request becomes available')
 await open()
 assert.equal(await p.locator('[data-ask="islands"]').count(),1)
 await shot('level-6');await close()
 await talk('letters');await talk('letters',2);await done('letters')
 await gather('acorns');await next('acorns')
 await action(/找人幫忙/);await action('謝謝你！')
 await street();await expect(3,2,'called another child')
 await done('acorns')
 await reload('three letters')
 await accept('warm');await next('warm')
 await tap('[data-buy="tea"]');await expect(0,-5,'bought tea');await close()
 await meet('warm');await action(/送出暖薑茶|送暖薑茶/)
 assert.equal((await state('warm')).step,1)
 await meet('warm');await change();await action(/Have a rest/)
 await street();await language('zh')
 await done('warm')
 await accept('glass');await gather('glass');await talk('glass',2);await done('glass')
 await accept('words')
 await word(0,'mailbox');await word(0,'mailbox')
 assert.equal((await state('words')).n,1,'two reviews of one card count once')
 await word(1,'awning');await expect(0,0,'already learned both')
 await talk('words',2,/說「做得好！/);await done('words')
 await accept('ribbons');await gather('ribbons');await next('ribbons')
 await named('[data-job="0"]','去工作')
 await solve(p,cases[0],'tap')
 assert.equal((await state('ribbons')).step,2)
 await expect(3,2,'an earned shift replay can help a friend')
 await close();await done('ribbons')
 await accept('islands')
 for(const n of [0,1]){
  await next('islands')
  await p.waitForFunction(d=>S.d===4+d&&S.town.quests.islands?.step===d+1,n)
 }
 await done('islands')
 await reload('eight letters')
 await open()
 assert.equal(await p.locator('[data-quest].ready').count(),8)
 assert.equal(await p.locator('[data-ask],[data-next]').count(),0)
 await shot('eight');await close()
 assert.deepEqual((await snapshot()).items,{bubbles:3,card:5,feed:2,tea:2,lens:3,brolly:2})

 const uniforms=['警察','畫家','醫生','老師','建築師','發明家']
 const nextJob=async(i,level,prior)=>{
  await street();await tap('#myLevel')
  const row='[data-job="'+i+'"]'
  const enroll=p.locator(row).getByRole('button',{name:'選擇這份職業',exact:true})
  assert.equal((await snapshot()).level>=level,true,'level '+level)
  await enroll.tap()
  await named(row,'考取徽章')
  for(const n of [[1,0],[2,1],[0,2],[1,0],[2,1],[0,2]][i])await tap('[data-exam="'+n+'"]')
  await expect(10,10,uniforms[i]+' badge')
  const v=await snapshot()
  assert.deepEqual(v.badges,[...prior,i])
  assert.deepEqual(v.jobs,v.badges)
  assert.equal(v.wear,i)
  assert.match(await p.locator('#body').innerText(),new RegExp(uniforms[i]))
  await shot('badge-'+i);await change();await change()
  await expect(0,0,'repaint award')
  await close();await reload(uniforms[i])
 }
 const locked=async i=>{
  await street();await tap('#myLevel')
  const row=p.locator('[data-job="'+i+'"]')
  assert.equal(await row.getByRole('button',{name:'選擇這份職業',exact:true}).count(),0)
  assert.equal(await row.getByRole('button',{name:'工作體驗',exact:true}).count(),1)
  await close()
 }
 await locked(3)
 const lessons=[null,['table','stripes','clasp'],['circle','triangle','square'],['straight','curve','chute'],['dot','stripe','plain'],
  [0,2,3],[0,1,1],[0,3,0],[1,0,2],[1,0,2],[0,2,5],[1,4,3],[5,0,4],[2,1,3],[0,5,1]]
 // First day already solved class 0. Experience remains open while
 // the first slot is taken. Cross 315 XP in the middle of a workday.
 assert.deepEqual((await snapshot()).games,[0])
 for(let id=1;id<15;id++){
  const i=3+Math.floor(id/5)
  await street()
  await open(1)
  await named('[data-career="'+i+'"]','工作體驗')
  await club(id)
  for(const answer of lessons[id]){
   if(typeof answer==='string')await named('.trailChoices',answer)
   else await p.locator('.trailChoices [data-club="'+answer+'"]').tap()
  }
  await p.waitForSelector('.trailWin')
  await expect(10,5,'job exercise '+id)
  await close()
  if(id===9)await locked(3)
  if(id===10){
   await nextJob(3,10,[0])
   await locked(4)
  }
 }
 assert.deepEqual((await snapshot()).games,range(15))
 for(const row of cases.slice(3)){
  await tap('#gojobs');await control(p,'desk'+row[1]).tap()
  await solve(p,row,'tap')
  await expect(10,6,row[0]);await close()
 }
 await reload('all 24 cases')
 // Re-use the first three discoveries from the same child and return
 // from the islands into each of the next 11 chapters.
 const puzzles=[null,'plus0 plus0 plus1 plus1 plus1 sum5','key2 key0 key1',
  'pipe0 pipe1 pipe1 pipe2 pour','crate1 crate0 crate1 crate2 crate0 crate1 num2 num3 num1','key0 key1 key2 vent',
  'match0 match1 match2 ride1','glass1 glass0 glass3 glass2','key0 key1 key1 key2',
  'dir3 dir1 dir3','pan0 pan0 pan1 test','match0 match1 match2']
 const label=(prefix,n)=>prefix+String(n).padStart(2,'0')
 const chapter=async(n,step)=>{
  await street();await open(0)
  const card=p.locator('[data-story="'+label('Q',n)+'"]')
  assert.ok((await card.innerText()).includes(step+'/3'))
  await card.locator('button').tap()
 }
 for(let n=2;n<=12;n++){
  if(n===4)await size(390,844)
  if(n===7)await size(844,390)
  if(n===10)await size(1350,850)
  for(let j=0;j<3;j++){
   await chapter(n,j)
   const id=(n-1)*3+j+1
   await tap('[data-guide="'+label('I',id)+'"]');await tap('#reveal');await street()
   assert.deepEqual((await snapshot()).found,range(id))
  }
  await chapter(n,3)
  await tap('#actions .primary');await tap('#actions .primary')
  for(const key of puzzles[n-1].split(' '))await tap('[data-q="'+key+'"]')
  if(n===12)await action(/太陽風箏/)
  await p.waitForFunction(n=>S.n===n,n)
  await expect(30,0,'chapter '+n)
  if(n===12)await shot('festival')
  await close();await street()
  if(n===8)await locked(4)
  if(n===9)await nextJob(4,15,[0,3])
  if(!(n%3))await reload('chapter '+n)
 }
 await locked(5)

 // The other seven families have visible clues. Read the illustrations'
 // labels, number cards and tile positions. Do not query the answer key.
 await language('en');await size(1280,800)
 const hosts='11111'+'33333'+'27272'+'00000'+'66666'+'55555'+'44444'
 for(let id=15;id<50;id++){
  await street();await tap('#bayLife');await club('tab1')
  await club(hosts[id-15]);await club(id)
  await p.waitForSelector('.workTable')
  const family=Math.floor(id/5),stage=id%5,letters=['BAY','KITE','BOAT','SHELL','APPLE'][stage]
  let memory=[]
  if(family===5){
   memory=await p.locator('[data-note] [aria-label]').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('aria-label').split(' · ').at(-1)))
   await club('hide')
  }
  const length=family===9?letters.length:family>=4&&family<=6?3+stage:3
  for(let turn=0;turn<length;turn++){
   const buttons=p.locator('.trailChoices button')
   const options=(await buttons.allTextContents()).map(o=>o.trim())
   let answer
   if(family===3){
    const [paid,price]=(await p.locator('.trailTicket b').allTextContents()).map(Number)
    answer=options.indexOf(String(paid-price))
   }else if(family===4)answer=options.indexOf(await p.locator('.crateNeeded [role=img]').getAttribute('aria-label'))
   else if(family===5)answer=options.indexOf(memory[turn])
   else if(family===6){
    const direction=await p.locator('.paperMap').evaluate(map=>{
     const index=cls=>Array.from(map.children).findIndex(cell=>cell.classList.contains(cls))
     return {1:'Right','-1':'Left',4:'Down','-4':'Up'}[index('nextStop')-index('postNow')]
    })
    answer=options.findIndex(o=>o.includes(direction))
   }else if(family===7){
    const [capacity,now,extra]=(await p.locator('.glassChart b').allTextContents()).map(Number)
    answer=options.indexOf(String(capacity-now-extra))
   }else if(family===8){
    const index=await p.locator('.sewHere').evaluate(cell=>Array.from(cell.parentElement.children).indexOf(cell))
    const motif=await p.locator('.clothRepeat').evaluate((row,i)=>row.children[i].firstChild.getAttribute('aria-label'),index)
    answer=options.indexOf(motif)
   }else answer=options.findIndex(o=>o.startsWith(letters[turn]))
   assert.ok(answer>=0,id+' / '+turn+' labels '+options.join(' · '))
   await buttons.nth(answer).tap()
  }
  await p.waitForSelector('.tableDone')
  await expect(10,5,'challenge '+id)
  if(id===49)await shot('last-game')
  await close()
  if(id%10===9)await reload('challenge '+id)
 }
 assert.deepEqual((await snapshot()).games.slice().sort((a,b)=>a-b),range(50))
 await language('zh')
 await locked(5)
 const words='fence waterwheel pump pear basket cloth stone mist ruler arch gate hut'.split(' ')
 for(const [index,name] of words.entries()){
  await street();await tap('#bayLife');await club('tab0');await club(index<9?'zone1':'zone2')
  await club('learn'+(9+index))
  await named('.guessRow',name);await p.waitForSelector('.useWord')
  await expect(2,1,name);await close()
  if(index===10){
   assert.equal(xp,1138)
   await locked(5)
  }
 }
 assert.deepEqual([xp,money],[1140,453])
 await reload('Level 20')
 await tap('#myLevel')
 assert.equal(await p.getByRole('button',{name:'選擇這份職業',exact:true}).count(),3)
 await shot('level-20');await close()
 await nextJob(5,20,[0,3,4])
 await nextJob(1,20,[0,3,4,5])
 await nextJob(2,20,[0,3,4,5,1])
 for(const i of [0,1,2,3,4,5]){
  await tap('#myLevel')
  await named('[data-job="'+i+'"]','穿上制服')
  assert.equal((await snapshot()).wear,i)
  await expect(0,0,'switch uniform')
  await close()
 }
 await open(1)
 assert.equal(await p.locator('[data-career]').count(),6)
 await shot('all-six');await close()
 const final=await snapshot()
 assert.deepEqual([xp,money,final.games.length,final.words.length,final.story,final.found.length,final.done.length,
   final.badges.length,final.helps,final.legacy],[1170,483,50,22,12,36,8,6,2,false])
 await choose(p,4,'tap')
 const fresh=await snapshot()
 assert.deepEqual([fresh.slot,fresh.level,fresh.money,fresh.found,fresh.badges,fresh.done],[4,1,30,[],[],[]])
 await choose(p,1,'tap')
 assert.deepEqual(await snapshot(),final,'fourth slot never shares the first character')
 await reload('return visit')
 return {mode,level:final.level,shells:money,xp,requests:final.done,uniforms:final.badges,receiptCount:final.receipts.length}
}
