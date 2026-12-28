// Optional, edited local gameplay reel. From the editable source folder,
// node qa/tour.cjs output/reel 30 0 93, in the browser queue if required.
// Uses an isolated guest profile. Scene changes and title cards are staged.
// All sets and animated cast members come from the game running offline.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const folder=path.resolve(process.argv[2]||'output/reel')
const rate=+(process.argv[3]||30)
const from=+(process.argv[4]||0)
const until=+(process.argv[5]||93)
const width=+(process.env.KITEPOST_WIDTH||1920)
const epoch=+new Date('2026-12-27T08:00:00Z')
const file=process.env.KITEPOST_GAME||'Kitepost-Bay-Next.html'
fs.mkdirSync(folder,{recursive:true})
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await browser.newPage({offline:true,viewport:{width,height:width*9/16},deviceScaleFactor:1})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.stack))
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))errors.push('External request '+r.url())})
  await p.clock.install({time:new Date(epoch)})
  await p.goto(pathToFileURL(file).href)
  await p.waitForFunction(()=>prevTime>0&&$('daybreak').hidden)
  await p.clock.pauseAt(new Date(epoch+60000))
  assert.ok(await p.evaluate(()=>world.is3d),'The 3D renderer must be available')
  await p.addStyleTag({content:`
   #tourScreen {width:100vw;height:56.25vw;position:fixed;inset:0;z-index:500;pointer-events:none;display:grid;place-content:center;justify-items:center;text-align:center;letter-spacing:-.05em;line-height:1.05;font:900 1.55vw/1.1 ui-rounded,'Avenir Next','PingFang TC',system-ui,sans-serif;color:#432940;
    background:radial-gradient(ellipse 60% 13% at 37% 72%,#f8df98 99%,transparent 100%),radial-gradient(ellipse 73% 23% at 80% 76%,#fff4cb 99%,transparent 100%),linear-gradient(#55c8e1 0%,#acf3e6 60%,#fed88a 60%);}
   #tourScreen:empty,#reelLabel:empty{display:none}
   #tourScreen.cream{background:radial-gradient(ellipse at top,#fffefa 18%,#ffe6a7)}
   #tourScreen.blue{background:linear-gradient(#a1f5ec,#fff4cd 76%,#f7dfb0)}
   #tourScreen .tourHead{font-size:5vw;letter-spacing:-.056em;color:#fff9e8;-webkit-text-stroke:.55vw #4a3044;paint-order:stroke fill;text-shadow:0 .49vw #50293c;transform:rotate(-2deg);margin-bottom:1.85vw}
   #tourScreen .tourSub,#reelLabel{color:#fff7dd;background:#432940;border-radius:4vw;font-size:1.72vw;padding:.8vw 1.85vw;letter-spacing:.02em}
   #tourScreen .tourSub strong{color:#ffda53}
   #tourScreen .tourRow{display:flex;justify-content:center;align-items:center}
   #tourScreen .tourPerson{position:relative;width:17.8vw;height:17.8vw;display:grid;place-items:center}
   #tourScreen.blue .tourPerson{width:17.8vw;height:15.7vw}
   #tourScreen.blue .tourHead{margin-bottom:1.44vw}
   #tourScreen.blue .tourNames{margin:.36vw auto 1.22vw}
   #tourScreen .tourPerson:before{content:'';position:absolute;display:block;left:29%;right:29%;border-radius:100%;bottom:4.7%;height:6%;background:#9163424b}
   #tourScreen .tourPerson canvas{position:relative;display:block;width:100%;height:100%;object-fit:contain}
   #tourScreen .tourCast .tourPerson{width:23vw;height:23vw;margin:1.75vw -1.65vw 1vw}
   #tourScreen .tourCast .tourPerson:nth-child(3){width:29vw;height:29vw;margin:0 -3vw;z-index:2}
   #tourScreen .tourNames{display:flex;width:89vw;margin:.36vw auto 1.3vw;letter-spacing:.006em}
   #tourScreen .tourNames>*{flex:1}
   #tourScreen .tourClothes .tourPerson{width:31vw;height:31vw;margin:.6vw -1.5vw .1vw}
   #tourScreen .tourNames.costume{width:84vw;font-size:1.7vw;margin-bottom:2vw}
   #tourScreen .tourNames small{display:block;color:#a33a41;font-size:.93em}
   #reelLabel{position:fixed;bottom:2.6vw;left:3vw;z-index:490;box-shadow:0 .15vw #fffdea;font-size:1.54vw}
   #reelLabel b{color:#ffd44c}
   body.reelClean :is(#hud,#track,#pins,#toasts){visibility:hidden}
   body.reelClean #pins .stickerTalk{visibility:visible}
   #toasts{display:none}
   dialog{transition:none!important;animation:none!important}
  `})
  await p.evaluate(()=>{
   Object.assign(S,{audio:false,transitions:false,calm:false,detail:true})
   document.body.insertAdjacentHTML('beforeend','<div id="tourScreen"></div><div id="reelLabel"></div>')
   const card=$('tourScreen'),caption=$('reelLabel')
   const row=(data,cls='')=>{
    const group=document.createElement('div')
    group.className='tourRow '+cls
    card.append(group)
    for(const [look,role,turn,pose] of data){
     const el=document.createElement('div')
     group.append(el);el.className='tourPerson'
     castView(el,look,role,turn,pose)
    }
   }
   const title=(large,small,style='')=>{
    card.className=style
    card.innerHTML='<div class="tourHead">'+large+'</div>'+(small?'<div class="tourSub">'+small+'</div>':'')
   }
   function clean(en,zh){
    card.replaceChildren()
    document.body.classList.toggle('reelClean',!!en)
    caption.innerHTML=en?en+'　<b>'+zh+'</b>':''
   }
   function view(d,x=18.8,z=20,near=false){
    clean()
    if(modal.open)closePanel()
    if(d>=6){
     const picks=[[2,5],[10,9],[13,14],[17,19],[24,21],[28,30],[32,33],[40,37],[42,44],[49,48]][d-6]
     S.islandWear=attireCode(islandRoles[picks[0]-1])
     crew.code='!'+attireCode(islandRoles[picks[1]-1])
    }
    stop();Object.assign(S,{d,x,z,room:'',theta:.21,stroll:near})
    refresh();world.resize();Object.assign(crew,{x:x+2.6,z:z+.03,theta:-.21})
   }
   function outside(index){
    if(modal.open)closePanel()
    clean()
    S.stroll=false
    const parts=roleOutfits(index+6)
    S.islandWear=attireCode(parts[1])
    crew.code='!'+attireCode(parts[3])
    enterField(fieldPaths[index]);$('skip')?.click()
   }
   function step(id){
    if(!document.querySelector('[data-pin="'+id+'"]'))throw Error('Missing marker '+id+' in '+S.room)
    walkTo(id)
   }
   function tap(sel){
    const b=document.querySelector(sel)
    if(!b)throw Error('Missing button '+sel+' in '+S.room)
    b.click()
   }
   function clothes(ids){
    const looks=ids.map(j=>islandRoles[j-1])
    title('50 island roles','<strong>U</strong>　Mix six pieces　·　小島扮裝　自由配搭','cream')
    row(looks.map((a,i)=>[guestStyle('!'+attireCode(a)),0,i===1?0:i?-.14:.14,i===1?'spin':'wave']),'tourClothes')
    card.insertAdjacentHTML('beforeend','<div class="tourNames costume">'+looks.map(v=>'<div>'+v.name[0]+'<small>'+v.name[1]+'</small></div>').join('')+'</div>')
   }
   function end(){
    clean()
    title('Kitepost Bay　風箏灣','','blue')
    for(let half=0;half<2;half++){
     const list=hideaways.slice(half*5,half*5+5)
     row(list.map(a=>[{little:a.index},0,(2-a.index%5)*.11,['wave','dance','cheer','sing','wave'][a.index%5]]))
     card.insertAdjacentHTML('beforeend','<div class="tourNames">'+list.map(a=>'<span>'+residentName(a)+'</span>').join('')+'</div>')
    }
    card.insertAdjacentHTML('beforeend','<div class="tourSub"><strong>X</strong>　10 worlds　十個世界　　 <strong>2</strong>　Play together　結伴同遊</div>')
   }
   function spell(i){
    const letter=(document.querySelectorAll('.typist')[i]?.querySelector('.lit')||document.querySelector('.typist .lit'))?.textContent
    if(letter)document.body.dispatchEvent(new KeyboardEvent('keydown',{key:letter,bubbles:true}))
   }
   function defend(){
    if(!document.querySelector('.guardLane'))return
    for(let i=0;i<2;i++){
     const lane=[...document.querySelectorAll('.guardLane')]
     const dest=lane.findIndex(e=>[...e.querySelector('div').querySelectorAll('svg')].some(s=>s.firstElementChild.getAttribute('fill')===['#ffdc4a','#64daf8'][i]))
     const now=lane.findIndex(e=>e.querySelector('.f'+i))
     tap('[data-play="'+i+(now>dest?'L':now<dest?'R':'!')+'"]')
    }
    document.querySelector('[data-play="fire"]')?.click()
   }
   window.tour={view,step,clean,outside,spell,tap,defend,clothes,end}
   title('Kitepost Bay','<strong>風 箏 灣</strong>　　 Ten island adventures')
   row([[{little:3},0,.33,'dance'],[lifeStyle(),1,.17,'wave'],[lifeStyle(),0,0,'cheer'],[{little:9},0,-.17,'wave'],[{little:1},0,-.33,'dance']],'tourCast')
  })
  const beats=[]
  const cue=(t,f,arg)=>beats.push({at:Math.round(t*1000),go:()=>p.evaluate(f,arg)})
  const press=(t,k)=>beats.push({at:Math.round(t*1000),go:()=>p.keyboard.press(k)})
  const hold=(t,k,dt)=>{
   beats.push({at:Math.round(t*1000),go:()=>p.keyboard.down(k)})
   beats.push({at:Math.round((t+dt)*1000),go:()=>p.keyboard.up(k)})
  }
  cue(4,()=>{tour.clean();crew.join('A')})
  hold(4.48,'w',.53);hold(4.48,'ArrowUp',.53)
  cue(5.4,()=>{S.stroll=true;world.resize();greetings.play(2,'wave')})
  press(8,'x')
  cue(10,()=>tour.tap('[data-port="6"]'))
  cue(12,()=>{tour.tap('#actions .primary');$('skip')?.click();tour.view(6,9,17)})
  hold(12.2,'d',1.15);hold(12.2,'ArrowRight',1.15)
  cue(13.7,()=>{S.stroll=true;world.resize();greetings.play(2,'dance')})
  cue(16.2,()=>tour.step('hospital'))
  cue(18.8,()=>{if(S.room!=='hospital')throw Error('Hospital route');S.stroll=false;tour.step('inside')})
  cue(22.6,()=>{if(S.room!=='ward')throw Error('Ward route');tour.step('host')})
  cue(26.4,()=>{if(!$('animalMirror'))throw Error('Clover did not answer');tour.view(7);greetings.play(2,'sing')})
  cue(28.6,()=>{S.stroll=true;world.resize();tour.step('hotel')})
  cue(31.1,()=>{if(S.room!=='hotel')throw Error('Hotel route');S.stroll=false;tour.step('inside')})
  cue(34.1,()=>{if(S.room!=='suite')throw Error('Suite route');roomWishes(hideaways[1])})
  cue(36.5,()=>{closePanel();tour.clothes([2,13,10])})
  cue(39.1,()=>tour.clothes([32,19,40]))
  cue(41.7,()=>{tour.view(8);greetings.play(2,'wow')})
  cue(43.5,()=>tour.step('press'))
  cue(45.6,()=>{if(S.room!=='press')throw Error('Typing route');startPortGame(venues.press)})
  for(let i=0;i<13;i++)cue(46.3+i*.265,i=>tour.spell(i%2),i)
  cue(50,()=>tour.outside(3))
  cue(52.4,()=>fieldFind(currentField().notes[1]))
  cue(54.7,()=>{
   S.nests=hideaways.map(a=>[...a.props.map(p=>p.wish),1])
   S.trinkets=Array(10).fill('bab');S.pal=S.charm='coach'
   tour.view(10);tour.clean('Maple Junction','楓葉車站');greetings.play(2,'cheer')
  })
  cue(57.7,()=>{S.pal=S.charm='sundaegarden';tour.view(11,18.7,18.2,true);tour.clean('Sugar Loaf','糖果山');greetings.play(2,'thank')})
  cue(60.7,()=>{delete S.pal;delete S.charm;tour.outside(6);tour.clean('Bamboo Springs','竹泉鄉')})
  hold(61.2,'w',.58);hold(61.2,'ArrowUp',.58)
  cue(63.7,()=>{tour.view(13);tour.clean('Neon Marina','霓虹港');greetings.play(2,'dance')})
  cue(66.7,()=>{tour.outside(8);tour.clean('Mooncloud Isles','月雲群島')})
  cue(69.7,()=>{tour.view(15);tour.step('keep')})
  cue(72,()=>{if(S.room!=='keep')throw Error('Keep route');startPortGame(venues.keep)})
  for(let i=0;i<8;i++)cue(72.74+i*.49,()=>tour.defend())
  cue(76.7,()=>{closePanel();patrol.menu();tour.tap('[data-patrol="15"]');$('skip')?.click()})
  for(let i=0;i<18;i++)cue(77.3+i*.37,()=>{if(patrol.active()){patrol.fire(0);patrol.fire(1)}})
  cue(84,()=>{
   if(patrol.active()){patrol.pause();$('actions').firstChild.click()}
   if(modal.open)closePanel()
   tour.view(15)
  })
  cue(84.3,()=>postcardBooth({friend:8,party:[8,9,10,18],moods:['dance','wave','sing','hug'],pose:'cheer',angle:.30,ink:2}))
  cue(88,()=>{closePanel();tour.end()})
  beats.sort((a,b)=>a.at-b.at)
  let cursor=0
  async function advance(ms){
   if(ms>cursor){await p.clock.runFor(ms-cursor);cursor=ms}
  }
  for(let f=0;f<until*rate;f++){
   const ms=Math.round(f*1000/rate)
   if(f<from*rate&&f%rate)continue
   while(beats.length&&beats[0].at<=ms){
    const q=beats.shift()
    await advance(q.at)
    await q.go()
   }
   // Let the newly selected location draw before the first captured
   // frame. Never advance past a cue belonging to the next frame.
   await advance(Math.min(ms+24,beats[0]?.at??Infinity))
   if(!(f%rate))console.log(f/rate,await p.evaluate(()=>[S.d,S.room,...[S.x,S.z].map(n=>n.toFixed(2)),modal.open?$('title').innerText:patrol.battle?.level||''].join(' ')))
   if(errors.length)throw Error(errors.join('\n'))
   if(f>=from*rate)await p.screenshot({path:path.join(folder,String(f).padStart(5,'0')+'.jpg'),type:'jpeg',quality:95,timeout:20000})
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
