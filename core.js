const $=id=>document.getElementById(id)
const edgeZ=d=>d>=3?27:[24,27,26][d]
const npcs=[
 {d:0,x:10.98,z:16.25,face:'🐰',en:'Pip',zh:'小白'},{d:0,x:28.95,z:16.25,face:'🦊',en:'Fig',zh:'阿果'},{d:0,x:20,z:10.7,face:'🐻',en:'Bo',zh:'阿寶'},
 {d:1,x:21.5,z:13.6,face:'🦦',en:'Nori',zh:'糯米'},{d:2,x:20,z:15,face:'🐢',en:'Tess',zh:'阿青'},{d:3,x:16.724,z:12.919,face:'🐾',en:'Kit',zh:'栗子'},
 {d:0,x:15.16,z:11.48,en:'May',zh:'小美',suit:1},{d:0,x:25.56,z:11.89,en:'Kai',zh:'阿啟',suit:2}
]
const finds=orders.flatMap(q=>q.items).map((v,i)=>{
 const [x,z]=v.where.match(/\d+/g).map(Number)
 return {...v,x,z,i,d:Math.floor(i/9)}
})
const pictures=finds.map(f=>'⟨'+f.id+'⟩')
const keeps=orders.map(q=>'⟨'+q.reward+'⟩')
const requests=['墨影精靈弄花了三封信，只剩下圖畫。你認得這些字嗎？','風把野餐單吹亂了。兩位麵包師和三位客人正等著吃麵包。','燈塔的訊號亂了。小海鷗點點正在碼頭上空打轉。','果園的水車發出吱吱聲。墨影精靈把三段水槽轉錯了方向。','梨子箱的標籤被弄花了。每個梨子都要跟花紋相同的同伴一起出發。','墨影精靈把風藏在罐子裡。照著水循環的次序把風放出來吧！','木棧道的路牌都被調亂了。要去樂園應該怎麼走？','海玻璃窗的圖案被遮住了一半，請讓兩邊的圖案互相對稱。','木馬音樂盒失去了節奏。你能記住符號的次序嗎？','布條都往東飄，路牌卻說是東風。風從哪一邊吹來？','風帆有三包補片，怎樣分配才能使左右兩邊一樣重？','原來墨影精靈想保護大家的故事，卻把風口堵住了。幫牠們做一本防風雨的相簿！']
const outcomes=[
 ['The letters are home. Fig needs help with a picnic!','信件都送到了。快去幫阿果準備野餐吧！'],['Lunch is served. Bo spotted a lost gull by the light.','午餐準備好了！阿寶發現一隻迷路的海鷗。'],['Dot found the lighthouse and will follow you. Take the path to Rain Orchard.','點點找到了燈塔，現在牠會陪著你。沿小徑去雨果園吧。'],
 ['A leaf rides the wheel into the next pool. Help me pack the pears?','樹葉搭水車到下一個水池了！來幫我裝梨子吧。'],['Every pear has a place. A tiny moth is hiding in the clouds.','每個梨子都裝好箱了。雲朵裡躲著一隻小精靈。'],['Look at the rainbow! Tess sent us a card from Glass Beach. Let’s fly there.','看，彩虹升起來了！阿青從玻璃灘寄了張明信片給我們，飛過去吧。'],
 ['The signs point the way. Tess saved a piece of sea glass for you.','路牌方向正確了。阿青為你留了一塊海玻璃。'],['Two patterns catch the sun. Listen for the carousel.','陽光映出兩個圖案。聽聽旋轉木馬的聲音吧。'],['The carousel sings again. Kit sent a letter from the hill!','旋轉木馬又唱起歌來。栗子從山上寄來了一封信！'],
 ['The vane catches the breeze. Look for patches to repair the sails.','風向標找到了風。尋找補片修好風帆吧。'],['The mill turns! A paper nest holds three torn pages.','風車轉動了！紙巢裡有三張破損的書頁。'],['The Ink Moths shelter their stories in a new album. The wind carries your kites across both shores. Keep exploring, designing and playing!','墨影精靈把故事收藏在新相簿裡。風把你的風箏送到兩岸上空。繼續探索、設計和遊玩吧！']
]
var S=activateProfile(slot)
let world,primaryWorld,primaryCanvas,pixelWorld,pixelCanvas,version='',markers=[],keys=new Set(),route=[],target=null,messageTick,travelTimer=0,prevTime=0
const t=(en,zh)=>S.lang==='zh'?zh:en, districtName=i=>beyond(i)?t(beyond(i).en,beyond(i).zh):t(['Sunwharf','Rain Orchard','Glass Beach','Windmill Hill','Blossom Grove','Starfall Point'],['晴光碼頭','雨果園','玻璃灘','風車山','花影林','星落岬'])[i]
const titleOf=s=>t(...s.split(' · ')), who=n=>t(n.en,n.zh), itemName=i=>{let s=finds[i].name,j=s.lastIndexOf(' ');return t(s.slice(0,j),s.slice(j+1))}
const taskNPC=()=>npcs.find(n=>n.en===orders[S.n]?.npc), zone=()=>Math.floor(S.n/3)
const present=i=>S.found.includes(i), need=()=>finds.slice(S.n*3,S.n*3+3).filter(f=>!present(f.i)), collected=()=>S.found.filter(i=>i>=S.n*3)
const modal=$('modal'), preferences=$('preferences'), music=$('tune')
let toastFrame=0
function placeToast(){
 const bar=$('toasts')
 if(bar.style.opacity!=='1')return
 if(toastFrame)cancelAnimationFrame(toastFrame)
 toastFrame=requestAnimationFrame(()=>{
  toastFrame=0
  if(modal.open||activeRide||travelTimer||!world||bar.style.opacity!=='1')return
  // Find a quiet strip of sky or water. Weight the courier and controls
  // above other details. Never move the target that the child is aiming at.
  const W=innerWidth,H=innerHeight,{width:w,height:h}=bar.getBoundingClientRect()
  const seen=[]
  for(const el of document.querySelectorAll('#hud button:not([hidden]),#pins button:not([hidden]),#parkBar:not([hidden]),#saveNote:not([hidden])')){
   const r=el.getBoundingClientRect()
   if(r.height&&r.width&&r.x<(W+w)/2+6&&r.right>(W-w)/2-6)seen.push([r.top-6,r.bottom+6,el.dataset.pin?3:6])
  }
  for(const a of [S,crew.on&&crew,PAL.look&&PAL])if(a){
   const [x,b]=world.project(a.x,0,a.z),y=world.project(a.x,S.room?4:3.07,a.z)[1]
   if(Math.abs(x-W/2)<w/2+Math.abs(y-b)*.49)seen.push([y-10,b+10,14])
  }
  const prefer=H*(W<660?.21:.118)
  let best=Infinity,top=prefer
  for(let y=9;y<=H-h-8;y+=4){
   let cost=2*Math.abs(y-prefer)/H
   for(const [a,b,c] of seen)cost+=Math.max(0,Math.min(b,y+h)-Math.max(a,y))*c
   if(cost<best){best=cost;top=y}
  }
  bar.style.top=Math.round(top)+'px'
 })
}
function toast(s){
 const bar=$('toasts')
 bar.textContent=s;bar.style.opacity=1;bar.style.top=''
 clearTimeout(messageTick)
 messageTick=setTimeout(()=>bar.style.opacity=0,2650)
 placeToast()
}
function btn(label,fn,cls=''){
 const b=document.createElement('button')
 b.innerHTML=label;b.className=cls||''
 if(fn)b.onclick=function(e){
  if(!b.isConnected||b.disabled)return
  if(modal.contains(b)&&(!modal.open||preferences.open))return
  return fn.call(b,e)
 }
 return b
}
function stop(hostOnly=false){
 if(!hostOnly)crew.reset()
 endSteering();route=[];target=null
 for(const k of keys)if(!hostOnly||!crew.on||!k.startsWith('arrow'))keys.delete(k)
}
function nameButton(id,label){$(id).title=label;$(id).setAttribute('aria-label',label)}
function hud(){
 hudBlocks=null
 document.documentElement.style.setProperty('--reader',S.textSize/100)
 document.body.classList.toggle('calm',S.calm)
 document.body.classList.toggle('indoors',!!S.room)
 document.body.classList.toggle('atPark',S.d===2&&!S.room)
 document.body.classList.toggle('onPier',!!S.pier)
 document.body.classList.toggle('parkExplore',!!S.pier||S.d===2&&zone()!==2)
 $('roomExit').hidden=!S.room
 tourHud()
 $('roomExit').textContent=t('↓ Exit','↓ 出口')
 $('dialogSettings').innerHTML=icon('settings',25)
 nameButton('dialogSettings',t('Settings','設定'))
 $('hint').innerHTML=icon(S.n>=3?'dot':'star',34)
 nameButton('hint',S.n>=3?t('Dot and hints','點點與提示'):t('Help me look','幫我找找'))
 $('me').innerHTML=portrait('Player',38)
 nameButton('me',t('Wardrobe & appearance','衣櫃與造型'))
 mix()

 document.documentElement.lang=t('en','zh-Hant')
 $('place').innerHTML=icon('kite',49)+'<span><strong>'+t('Kitepost Bay','風箏灣')+'</strong><small>'+(S.room?roomName(S.room):S.pier?t('Star Pier','星光碼頭'):districtName(S.d))+'</small></span>'
 $('cash').innerHTML=icon('coin',30)+S.money
 townLife.badge()
 $('help').innerHTML=icon('settings',31)
 nameButton('cash',t('Shells · Open market','貝幣 · 市集'));nameButton('help',t('Settings and help','設定與說明'));nameButton('close',t('Close','關閉'))
 const title=S.n===12?t('Kite Festival','風箏節'):titleOf(orders[S.n].name)
 const sub=S.n===12?t('View your album','查看相簿'):S.d!==zone()?t('Travel to ','前往')+districtName(zone()):need().length?(S.nearby?t('Look up close','靠近尋找'):S.n===0?t(['Mailbox','Blue awning','Bench'][need()[0].i],['紅色信箱','藍色雨篷','長椅'][need()[0].i]):t('Find the stars','尋找星星'))+'  ·  '+(3-need().length)+'/3':t('Talk to ','找')+who(taskNPC())+'  ✓'
 nameButton('task',t('Story','故事')+' · '+title+' · '+sub)
 $('task').innerHTML=icon(S.n===12?'kite':'book',40)+'<span><small>'+t('Story ','故事 ')+Math.min(12,S.n+1)+' / 12</small><strong>'+title+'</strong><em>'+sub+'</em></span><span class="chev">›</span>'
 $('tip').textContent=currentField()?.float?t('Take a tool, then choose a circle or diamond','拿工具，再選圓形或菱形'):currentField()?t('Tap a camera and match a sketch','輕點相機，找出相符的圖案'):S.pier?t('Tap the ducks to make them dance!','輕點小鴨，牠們就會跳舞！'):S.room?t('Walk to a station or tap its name','走近工作檯或點選名稱'):S.club?.lens&&!dayTrip()?t('Tap Aa for words · Bay Club for story stars','點 Aa 學生字 · 在海灣會恢復故事星星'):S.n===0&&S.d===0?t('Tap a star by the mailbox, awning or bench','輕點信箱、雨篷或長椅上的星星'):t('Tap to walk  ·  E to interact','點地面走路  ·  按 E 互動')
 const labels=t(['Map','Bag','Clothes','Studio','Market','Home','Jobs','Park'],['地圖','背包','服飾','設計室','市集','小屋','職業','樂園'])
 const funcs=[goMap,bag,wardrobe,studio,market,home,careers,park]
 $('dock').replaceChildren(...['map','bag','clothes','studio','market','home','jobs','park'].map((v,i)=>{
  let b=btn((v==='clothes'?clothesIcon(2,1):icon(v,47))+'<span>'+labels[i]+'</span>'+(i===1&&collected().length?'<i>'+collected().length+'</i>':''),funcs[i]);b.id='go'+v;b.setAttribute('aria-label',labels[i]);return b
 }))
 streetBar.hud()
 festival.hud()
 wayfinding.title()
}
// The journal and the in-person hand-in share one request and the same three clues.
const lines=[
 'An Ink Moth smudged my letters! Can you find the three labels so I can send these parcels home?',
 'My picnic list blew away! Two bakers and three hungry visitors are counting on us.',
 'See that little gull circling the pier? Help me fix the lighthouse signal so Dot can land.',
 'My water wheel has stopped! Find the three pieces of the channel so we can water the trees.',
 'Ink splashed all over the crates. Can you sort my pears by the patterns on their skins?',
 'I can hear the wind whistling inside these jars. How do we set it free?',
 'The Ink Moths turned my signs around. Can you help everyone find the park?',
 'A moth covered half my glass window. Can you make the pattern match on both sides?',
 'I forgot the tune for the carousel. Can you play these four pictures in order?',
 'Look at those flying ribbons! The sign says the wind comes from the east. Does that seem right?',
 'My sails are patched up, but the wheel leans to one side. Can we balance the patches?',
 'The moths built a nest of our stories to keep them dry. It blocked the wind! Let’s make a safe album for them.'
]
function speech(n,words){
 const i=npcs.indexOf(n),job=t(['Postmaster','Baker','Light keeper','Gardener','Glass artist','Kite maker','Builder','Traveller'],['郵差','麵包師','燈塔守護員','園丁','玻璃工匠','風箏工匠','建築師','旅行家'])
 return '<div class="speech" style="--friend:'+['#2289ab','#d9603e','#ad6c27','#388044','#127a7c','#864ca2','#ba385e','#306e65'][i]+'"><div class="friend"><button type="button" class="talkArt" data-guide-portrait="'+i+'">'+portrait(n.en,100)+'</button><b>'+who(n)+'</b></div><div class="bubble"><small>'+job[i]+' · '+districtName(n.d)+'</small>'+words+'</div></div>'
}
// Fold the illustrated name card over to see the messenger in the same
// clothes they wear in town, including any independent shop copy.
let paperPortrait=false
function meetCouriers(){
 for(const b of $('body').querySelectorAll('[data-guide-portrait]')){
  const i=+b.dataset.guidePortrait,n=npcs[i]
  if(!n)continue
  const draw=()=>{
   if(paperPortrait)b.innerHTML=portrait(n.en,100)
   else castView(b,n.suit?visitorLook(n):lifeStyle(),n.suit?0:i+1,.156,'chat')
   const label=who(n)+' · '+(paperPortrait?t('See in town clothes','看看街坊的服裝'):t('See illustrated portrait','看看手繪肖像'))
   b.setAttribute('aria-label',label);b.title=label
   b.firstChild?.setAttribute('aria-hidden','true')
  }
  draw()
  b.onclick=()=>{paperPortrait=!paperPortrait;draw()}
 }
}
function storyRibbon(){
 const goal=S.n===orders.length?t('The wind is back! All stories complete.','海風回來了！所有故事已完成。'):t('Bring back the wind for the kite festival','找回海風，讓風箏節順利舉行')
 return '<div class="windProgress">'+icon('kite',34)+'<span>'+goal+'<span class="marks">'+orders.map((_,i)=>'<i class="'+(S.n>i?'won':S.n===i?'now':'')+'"></i>').join('')+'</span></span><b>'+S.n+'/12</b></div>'
}
function visitorLook(n){
 const skin=skinCatalog[n.suit],wear=skinPixels(skin)
 const avatar=n.suit===1?{hair:'#633839',hairStyle:4,eyes:2,skin:'#f5b876'}:
  {hair:'#3c2627',hairStyle:3,eyes:0,skin:'#b96540'}
 const color=studioPalette[skin.base]
 return {avatar:{...avatar,costume:n.suit,hatStyle:0,hat:studioPalette[skin.hat],pants:studioPalette[skin.pants]},
  jacket:color,wear:{color,f:skin.f,deco:-1,patch:wear.map(i=>studioPalette[i]||color)}}
}
function plazaChat(n){
 const builder=n.suit===1,packs=workshopStock().available
 const message=builder?(packs?
  t('Your work packs are ready! Collect the cedar and sea glass to build your cottage.','你的工作材料包到了！領取杉木和海玻璃來建造小屋吧。'):
  t('I built my cottage by the sea! Each new case at work earns cedar and sea glass. Want to choose a spot for yours?','我在海邊蓋了小屋！每完成一個新任務就能獲得杉木和海玻璃。一起選屋址吧？')):
  t('Can you grow a flower garden and light up the stars? Fly to both islands for two seals and earn Shells for a new outfit.','你會種花和點亮星星嗎？飛到兩座小島收集印章，還可以賺貝幣換新造型！')
 const actions=builder?[[t('Choose a plot','選屋址'),()=>homestead('plots')],[t('Upgrade','升級'),()=>homestead('build')],
  [packs?t('Collect packs','領材料包'):t('Find work','找工作'),packs?()=>homestead('supplies'):careers,'primary']]:
  [[t('Blossom Grove','花影林'),()=>gateDesk(4),'primary'],[t('Starfall Point','星落岬'),()=>gateDesk(5)],[t('Travel album','旅行相簿'),travelAlbum]]
 panel(who(n),speech(n,message)+'<div id="visitStyle"></div>',actions,()=>plazaChat(n))
 $('visitStyle').append(btn(portrait(n.en,44)+' '+t('Try my outfit','試試我的造型')+' · '+costumeName(n.suit),()=>homestead('skins',n.suit)))
}
function talk(n){
 if(n.suit)return plazaChat(n)
 const idx=npcs.indexOf(n)
 const show=lifeStyle().displays[idx]?[[t('Your copy','你的副本'),()=>customerDisplay(idx)]]:[]
 show.push(townLife.invite(idx))

 if(n===taskNPC()&&S.n<12){
  if(need().length)return journal(show)
  const cards=orders[S.n].items.map((_,i)=>{
   const id=3*S.n+i
   return '<div>'+art(pictures[id],54)+'<span>'+itemName(id)+'</span></div>'
  }).join('')
  return panel(titleOf(orders[S.n].name),speech(n,t('All three are here! Ready to try this together?','三件都找到了！準備好一起試試嗎？'))+'<div class="delivery">'+cards+'</div>',[[t('Start puzzle','開始解謎'),()=>solve(S.n),'primary'],[t('Later','稍後'),closePanel],...show],()=>talk(n))
 }
 const i=npcs.indexOf(n)
 const hints=[
 ['Want to try a new outfit? I collect jacket designs.','想試試新衣服嗎？我喜歡收藏外套設計。'],['My picnic needs a bench. Try making one in the studio!','我的野餐還缺一張長椅。來設計一張吧！'],['We need helpers in town. Which job would you like?','鎮上需要幫手。你想試試哪種工作？'],['The breeze brought something shiny. Check your bag.','微風吹來了閃亮的東西，看看你的背包。'],['Come ride the wheel with me. Every ride is free.','來坐摩天輪吧。所有設施都是免費的！'],['Every story belongs in an album. Shall we read yours?','每個故事都應該放進相簿。看看你的故事吧。']
 ]
 const early=collected().find(j=>orders[Math.floor(j/3)].npc===n.en)
 const kept=early===undefined?'':'<div class="box">'+pictures[early]+' '+itemName(early)+t('! Keep this for me until we finish the earlier stories.','！完成之前的故事後，我們再用它吧。')+'</div>'
 panel(who(n),speech(n,t(...hints[i]))+replyCards.echo(i)+kept,[[t(['Studio','Studio','Jobs','Bag','Park','Album'][i],['設計室','設計室','職業','背包','樂園','相簿'][i]),[studio,studio,careers,bag,park,album][i],'primary'],[t('My story','我的故事'),journal],...show],()=>talk(n))
}
function journal(show=[]){
 if(!Array.isArray(show))show=[]
 if(S.n===12)return album()
 const n=S.n,q=orders[n],guide=taskNPC(),missing=need()
 let markup=storyRibbon()+speech(guide,t(lines[n],requests[n]))+'<div class="note">'+(missing.length?t('Choose a clue to walk to the item.','點選線索就會自動前往。'):t('All three found! Go back to your friend.','全部找到了！回去找朋友吧。'))+'</div><div class="findlist" id="items"></div>'
 panel(titleOf(q.name),markup,[...show,[t('Album','相簿'),album],[missing.length?t('Explore','自由探索'):t('Go to ','前往 ')+who(guide),missing.length?closePanel:()=>travel(guide.d,()=>walk(guide,()=>talk(guide))),'primary']],()=>show.length?talk(guide):journal())
 for(let f of finds.slice(n*3,n*3+3)){
  const i=f.i
  let markup=art(pictures[i],53)+'<span>'+itemName(i)+'<small>'+locationOf(i)+' · '+t(f.clue,clue(i))+'</small></span><b>'+(present(i)?'✓':'➜')+'</b>'
  let b=btn(markup,()=>travel(f.d,()=>walk(f,()=>inspect(f))),present(i)?'owned':'');b.disabled=present(i);b.dataset.guide=f.id;$('items').append(b)
 }
}
function solve(i,replay=false){
 const event=town.ticket('story:'+i),owner=S
 puzzle(i,choice=>{
  if(S!==owner)return
  if(replay){
   if(S.n>i&&!town.round(event,false))return
   sfx('got')
   if(S.n>i)toast(t('Story replay · +3 XP','重玩故事 · +3 XP'))
   return souvenir(i)
  }
  if(S.n!==i||need().length)return journal()
  if(i===11)return cover()
  if(i===10&&(choice===0||choice===1))(S.craft??={}).squares=choice
  award(i)
 })
}
function award(i,kite){
 if(S.n!==i||need().length)return
 $('toasts').style.opacity=0
 if(!town.commit(()=>{
  if(kite)S.festival=kite
  S.n++
 },0,'story:'+orders[i].id))return
 if(i===0)wharf.launch(0)
 sfx('got');refresh()
 if(S.n===12)return celebrate()
 const receipt=()=>panel(t('Story stamp ','故事印章 ')+S.n+' / 12 · +30 XP','<div class="stamp">'+keeps[i]+'</div><h3 class="center">'+titleOf(orders[i].keep)+' ✓</h3>'+speech(npcs.find(n=>n.en===orders[i].npc),t(...outcomes[i]))+storyRibbon(),[[t('Next story','下一個故事'),journal],storyVisit.action(i),[t('Explore','自由探索'),closePanel,'primary']],receipt)
 receipt()
}
function switchToPixels(){
 if(!pixelCanvas){pixelCanvas=primaryCanvas.cloneNode();pixelCanvas.onclick=primaryCanvas.onclick}
 primaryCanvas.replaceWith(pixelCanvas)
 if(!pixelWorld)pixelWorld=flatWorld(pixelCanvas)
 world=pixelWorld
}
// Some phones evict a WebGL context when the tab is in the background.
// Keep the current trip, puzzle, focus and save preference intact.
function onGraphicsLoss(){
 if(world===primaryWorld){
  switchToPixels()
  world.resize();world.build()
  prevTime=0;hudBlocks=null
  midwayPlay.measure()
  $('pageBook')?.usePixels?.()
  toast(t('Pixel view is on. Keep playing!','已轉用像素模式，繼續玩吧！'))
 }
 primaryWorld=world;primaryCanvas=pixelCanvas;mode='pixel'
}
function toggleView(){
 if(!primaryWorld?.is3d)return
 let old=$('world')
 mode=mode==='3d'?'pixel':'3d'
 if(mode==='pixel'){
  switchToPixels()
 }else{
  old.replaceWith(primaryCanvas);world=primaryWorld
 }
 try{localStorage.setItem(keyname+'render',mode)}catch(e){}
 version='';prevTime=0;closePanel()
}

let returnFocus,translatePanel=null,hasInput=false,quiet=false
function panel(title,html,buttons=[],again){
 readingPlace.change(title)
 $('pageBook')?.dispose?.()
 $('guestLens')?.dispose?.()
 $('teaStage')?.dispose?.()
 $('letterView')?.dispose?.()
 $('portPlay')?.dispose?.()
 $('stampArt')?.dispose?.()
 midwayPlay.closeBar()
 arrival.interrupt()
 stop()
 if(!modal.open)returnFocus=document.activeElement
 translatePanel=again||null
 $('dialogSettings').hidden=!again||again===help
 $('title').textContent=title;$('body').innerHTML=html
 const owner=S,id=slot
 $('actions').replaceChildren(...buttons.map(([text,fn,cls])=>{
  const choice=btn(text,()=>{
   if(choice.isConnected&&modal.open&&!preferences.open&&id===slot&&owner===S&&!choice.disabled)return fn()
  },cls)
  return choice
 }))
 if(!modal.open){modal.showModal();sfx('open')}
 meetCouriers()
 modal.scrollTop=0
}
function closePanel(){
 $('pageBook')?.dispose?.()
 $('guestLens')?.dispose?.()
 $('teaStage')?.dispose?.()
 $('letterView')?.dispose?.()
 $('portPlay')?.dispose?.()
 $('stampArt')?.dispose?.()
 if(preferences.open)closePreferences()
 if(modal.open)modal.close()
 readingPlace.reset()
 $('settings')?.remove()
 translatePanel=null
 refresh()
 if(returnFocus?.id)$(returnFocus.id)?.focus({preventScroll:true})
 else if(returnFocus?.dataset?.pin)markers.find(m=>m.b.dataset.pin===returnFocus.dataset.pin)?.b.focus({preventScroll:true})
 returnFocus=null
 if(activeRide?.printing){
  delete activeRide.printing
  $('body').replaceChildren()
  prevTime=performance.now()*.001
  midwayPlay.draw('print')
 }
}
function playAudio(a){a.play().catch(()=>{})}
// Use one decoder for music, including when a flight is skipped or a ride
// is left mid-phrase. Remember the walking themes within this session.
const harborSource=music.getAttribute('src'),cursors={}
const trackList=()=>({auto:t('Follow the scene','跟隨場景'),Harbor:t('Harbour Breeze','海港微風'),
 Promenade:t('Duckling Parade','小鴨巡遊'),Cloud:t('Wheels in the Clouds','雲端小飛車'),Captain:t('Captain Whiskers','鬍鬚船長'),
 ...Object.fromEntries(Object.entries(worldTitles).map(([id,pair])=>[id,t(...pair)]))})
function scoreForScene(){
 if(S.score&&S.score!=='auto')return S.score
 if(dayTrip())return dayTrip().song
 if(S.d!==2)return 'Harbor'
 return activeRide?.id==='coaster'?'Cloud':activeRide?.id==='ship'?'Captain':'Promenade'
}
// The walking and ride themes measure between −19.7 and −24.2 LUFS.
// Trim the louder recordings here, preserving the source files and headroom.
const sceneMixer=(()=>{
 const db={Cloud:-24.2,Captain:-22.9,Promenade:-23.4,Harbor:-23.5,
  Bamboo:-20.9,Candy:-21.5,Canopy:-20.2,Dream:-20.3,Frost:-20.1,Lamps:-21.5,
  Maple:-21.3,Neon:-21.2,Patrol:-19.7,Tides:-21.1}
 const fx=[[$('step'),.0019],[$('got'),.0075],[$('openfx'),.0046]]
 let level=0,frame=0,aim=0,ctx,devices=new Map(),tried=false,needsGain=false,mixPending=false
 function gain(a,v){
  const node=devices.get(a)
  if(node){
   if(node.value!==v)node.setTargetAtTime(v,ctx.currentTime,.009)
   return
  }
  try{
   if(a.volume!==v)a.volume=v
   if(Math.abs(a.volume-v)>.01)needsGain=true
  }catch{needsGain=true}
 }
 // Some mobile browsers leave media volume at 1. Only create a Web Audio
 // bridge there, on a player gesture. It uses the same four local elements.
 function connect(){
  if(!S.audio||document.hidden)return
  if(needsGain&&!tried){
   tried=true
   try{
    ctx=new AudioContext()
    for(const a of [music,...fx.map(([a])=>a)]){
     const f=ctx.createGain()
     f.gain.value=0
     f.connect(ctx.destination)
     const src=ctx.createMediaElementSource(a)
     src.connect(f)
     devices.set(a,f.gain)
    }
   }catch{}
   volumes()
  }
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})
 }
 function bed(){
  const trim=10**((-23.5-(db[music.dataset.track]??-23.5))/20)
  gain(music,level*S.musicLevel*.007*trim)
 }
 function volumes(){
  bed()
  music.muted=!S.audio||!S.musicLevel
  if(music.muted)music.pause()
  for(const [a,scale] of fx){
   gain(a,S.fxLevel*scale)
   a.muted=!S.audio||!S.fxLevel
   if(a.muted||document.hidden)a.pause()
  }
 }
 function load(track){
  const old=music.dataset.track
  if(track===old)return
  if((old==='Harbor'||old==='Promenade'||Object.hasOwn(worldTitles,old))&&music.currentTime>0)cursors[old]=music.currentTime
  music.pause()
  music.src=track==='Harbor'?harborSource:music.dataset[track.toLowerCase()]
  music.dataset.track=track
  if(cursors[track])music.currentTime=cursors[track]
 }
 function cancel(){
  if(frame)cancelAnimationFrame(frame)
  frame=0
 }
 function ease(to){
  if(frame&&aim===to)return
  cancel()
  if(level===to)return
  aim=to
  const start=performance.now(),from=level,duration=(to?218:146)*Math.max(.34,Math.abs(to-level))
  function tick(t){
   const p=Math.max(0,Math.min(1,(t-start)/duration))
   level=from+(to-from)*p*p*(3-2*p)
   bed()
   if(p<1)frame=requestAnimationFrame(tick)
   else{
    frame=0;level=to
    // Read the current scene at the end. A skipped return trip or a
    // profile change may have replaced the original destination.
    if(!to)sync()
   }
  }
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  const track=scoreForScene()
  if(!hasInput||!S.audio||!S.musicLevel||document.hidden||activeRide?.paused){
   cancel();level=0;music.pause();load(track);bed();return
  }
  if(track!==music.dataset.track){
   if(!music.paused&&level>0)return ease(0)
   cancel();level=0;load(track)
  }
  if(music.paused){level=0;bed();playAudio(music)}
  ease(1)
 }
 function update(){
  volumes()
  // Several destinations may be visited in one event. Start once.
  if(!mixPending){
   mixPending=true
   queueMicrotask(()=>{mixPending=false;sync()})
  }
 }
 return {connect,sync,update}
})()
function mix(){sceneMixer.update()}
function unlock(){
 hasInput=true
 sceneMixer.connect()
 sceneMixer.sync()
}
// Reuse the existing cue channel and gain. A small object rings higher.
const originalOpen=$('openfx').getAttribute('src')
const tableImpacts={clink:[.823,.996,1.215,1.487],drum:[.773,1.019,1.316,1.747],block:[.76,.906,1.184,1.394]}
function sfx(what,note){
 if(!S.audio||!S.fxLevel||quiet||document.hidden)return
 let a=$(what==='got'?'got':what==='step'?'step':'openfx')
 if(a===$('openfx')){
  const sample=Object.hasOwn(tableImpacts,what)?what:''
  if(sample!==(a.dataset.current||'')){
   a.pause()
   a.src=sample?a.dataset[sample]:originalOpen
   a.dataset.current=sample
  }
  a.preservesPitch=!(sample||what==='bell')
  a.playbackRate=sample?tableImpacts[sample][note]:what==='bell'?[.89,1.073,1.33,1.57][note]:1
 }
 a.currentTime=0;playAudio(a)
}
// Settings and the smaller in-activity dialog share a single set of controls.
// Keep the original puzzle, camera, or flight underneath the quick dialog.
let preferenceContext=null
function savePreference(){
 if(save())return true
 // A failed write restores S from a snapshot. Reattach the live puzzle
 // to that copy so the next answer still belongs to the saved ride.
 if(activeRide&&!activeRide.done)activeRide.p=S.rides.partial[activeRide.id]
 return false
}
function switchLanguage(){
 S.lang=t('zh','en')
 if(!savePreference())return
 $('toasts').style.opacity=0
 refresh()
 if(modal.open&&translatePanel)translatePanel()
 else if(activeRide)midwayPlay.draw('settings')
 else if(!$('parkBar').hidden)park()
 if(preferences.open){
  preferenceContext.translate?.()
  drawPreferences()
 }
}
function preferenceMarkup(){
 const language=(key,label)=>'<button lang="'+(key==='en'?'en':'zh-Hant')+'" data-language="'+key+'" aria-pressed="'+(S.lang===key)+'">'+label+'</button>'
 const slide=(key,en,zh)=>'<label class="volume">'+t(en,zh)+'<input type="range" min="0" max="100" value="'+S[key]+'" id="'+key+'"><output for="'+key+'">'+S[key]+'%</output></label>'
 return '<div class="languageRow" role="group" aria-labelledby="languageTitle"><div id="languageTitle" class="watch">'+icon('language',30)+t('Language','語言')+'</div>'+
  '<div class="languageChoices">'+language('en','English')+language('zh','繁體中文')+'</div></div>'+
  '<button id="audio" class="toggleSetting"><span></span><i aria-hidden="true"></i></button>'+
  '<label class="volume themeChoice">'+t('Music theme','主題音樂')+'<select id="score">'+Object.entries(trackList()).map(([v,name])=>'<option value="'+v+'">'+name+'</option>').join('')+'</select></label>'+
  slide('musicLevel','Music','音樂')+slide('fxLevel','Effects','音效')
}
// Old controls may still receive a delayed click or change after a redraw.
function liveSetting(b){
 return b.isConnected&&(preferences.open?preferences.contains(b):modal.open&&modal.contains(b))
}
function bindPreferences(){
 for(const b of document.querySelectorAll('[data-language]'))b.onclick=()=>{
  if(!liveSetting(b)||b.dataset.language===S.lang)return
  switchLanguage()
  document.querySelector('[data-language="'+S.lang+'"]')?.focus({preventScroll:true})
 }
 const sound=$('audio')
 function updateSound(){
  sound.firstElementChild.innerHTML=icon(S.audio?'sound':'muted',27)+t('Sound','聲音')
  sound.setAttribute('aria-pressed',S.audio)
 }
 updateSound()
 sound.onclick=()=>{
  if(!liveSetting(sound))return
  S.audio=!S.audio;savePreference();updateSound()
  if(S.audio)unlock()
 }
 const picker=$('score')
 picker.value=S.score
 picker.onchange=()=>{
  if(!liveSetting(picker))return
  S.score=picker.value;savePreference();picker.value=S.score;unlock()
 }
 for(const key of ['musicLevel','fxLevel']){
  const slider=$(key)
  slider.oninput=()=>{
   if(!liveSetting(slider))return
   S[key]=+slider.value;slider.nextElementSibling.value=slider.value+'%';mix()
  }
  slider.onchange=()=>{
   if(!liveSetting(slider))return
   savePreference();unlock();if(key==='fxLevel')sfx('open')
  }
 }
}
function drawPreferences(){
 $('preferencesTitle').textContent=t('Settings','設定')
 nameButton('preferencesClose',t('Close settings','關閉設定'))
 $('quickSettings').innerHTML=preferenceMarkup()
 bindPreferences()
 preferences.scrollTop=0
}
function openPreferences(translate,restore){
 if(preferences.open||activeRide?.leaving)return
 preferenceContext={translate,restore,trigger:document.activeElement,spot:modal.open?readingPlace.snap():null}
 drawPreferences()
 preferences.showModal()
}
function closePreferences(){
 if(!preferences.open)return
 const {restore,trigger,spot}=preferenceContext
 preferenceContext=null
 preferences.close()
 $('quickSettings').replaceChildren()
 restore?.()
 if(activeRide)prevTime=performance.now()*.001
 if(activeRide?.pair?.point)pairBoarding.mark(activeRide)
 const back=activeRide&&!modal.open?$('rideHud').querySelector('[data-ac=settings]'):trigger
 back?.focus({preventScroll:true})
 if(spot&&modal.open)readingPlace.restore(spot)
}
function help(){
 const html='<div id="settings"><div class="playerPreferences">'+preferenceMarkup()+'</div>'+
  '<div class="watch">'+icon('map',32)+t('Around town','小鎮漫遊')+'</div><div id="options"></div>'+
  '<div class="row" id="size">'+t('Text size','文字大小')+'</div>'+
  '<details id="instructions"><summary>'+icon('help',28)+' '+t('How to play & controls','玩法與操作')+'</summary>'+
  '<p>'+t('Ink Moths smudged the mail! Tap a gold star, inspect the object and take three finds to the friend marked with !. Blue diamonds are for later stories.','墨影精靈弄花了信件！輕點金星，查看物件。收集三件物品後找有驚嘆號的朋友。藍鑽石是之後的故事物品。')+'</p>'+
  '<p>'+t('Tap a spot or hold and drag to steer. Walk up to doors and counters, or down the steps to leave. You can always tap the signs. Tap yourself to wave.','點地面走路或按住拖動控制方向。向上走進大門或走近櫃台，向下走到樓梯離開。也可以點選標誌。點自己就會揮手。')+'</p>'+
  '<p>'+t('Tap any ride at Glass Beach to hop on. Cross the west bridge to Star Pier for the roller coaster and pirate ship. Wave to the ducks for a surprise! Tap your rider to wave. Z changes the view, P pauses, O takes a photo, F hides the game and Esc gets you off. You can keep riding after winning your postcard.','在玻璃灘點選遊樂設施就會走過去乘坐。走過西橋，去星光碼頭坐過山車和海盜船。向小鴨揮手有驚喜！點自己揮手。按 Z 切換遠近，P 暫停，O 拍照，F 隱藏遊戲，Esc 離開設施。拿到明信片後還可以繼續乘坐。')+'</p>'+
  '<p>'+t('Walk with WASD or arrows. E interacts, J opens the story, H gives a hint, M opens the map, B opens the bag, G waves, C cheers and V opens Clothes. Tap a journal clue to follow it. Press ? for settings and Esc to close.','用 WASD 或方向鍵走路。E 互動，J 看故事，H 看提示，M 看地圖，B 看背包，G 揮手，C 歡呼，V 換衣服。點選故事線索即可自動前往。按 ? 開啟設定，按 Esc 關閉。')+'</p>'+
  '<h3>'+t('Growing up in the bay','在風箏灣長大')+'</h3>'+
  '<p>'+t('Stories, shifts, new words and helping friends make you grow. At level 5 you put away the pacifier and choose a job. Tap your level to see how to earn its badge and uniform.','完成故事、工作、學生字和幫助朋友都會令你長大。升到 5 級就可以放下奶嘴，選擇職業。點一下等級，看看怎樣考取徽章和制服。')+'</p>'+
  '<p>'+t('Tap a friend to talk. Press 6 to speak, 7 for the quest book, 8 for growth and 9 for handy things. A red ! means an Ink Moth played a trick. Use your badge or call a helper. Friends marked Computer friend are part of the game.','點一位朋友就可以聊天。按 6 講話，按 7 打開任務簿，按 8 查看成長，按 9 使用道具。紅色「!」表示墨影搗蛋了，運用徽章專長幫忙，或請別人協助。標示「電腦朋友」的都是遊戲角色。')+'</p>'+
  '<h3>'+t('Your first island','你的第一個島嶼')+'</h3>'+
  '<p>'+t('Start with a tea invitation. Tap a snack to find out how to bring it along. You can sit down any time. The passport remembers your stops on each island.','先看一封茶會邀請。點茶點就知道怎樣帶它來。你隨時可以入座。小島護照會記下每個島的進度。')+'</p>'+
  '<div id="quickTrips" class="grid"></div>'+
  '<p>'+t('Press X for ten worlds. Visit all three doors on an island for stamps. A tiny kite marks a delivery. Help three friends on one island to earn their kite. P opens the photo booth when you are exploring.','按 X 探索十個世界。到島上三間屋玩遊戲集印章。小風箏標誌是送遞站，幫完同一個島的三位朋友可以得到風箏。散步時按 P 拍照。')+'</p>'+
  '<p>'+t('Z switches between wide and close views. Look for the little pinwheel at each side of an island pier to put on a seaside play. Choose a first line with A or D. P2 picks the ending with ← or →.','按 Z 切換遠近。在島嶼碼頭兩旁尋找小風車，演出海邊短劇。用 A 或 D 選開場，玩家二用 ← 或 → 選結局。')+'</p>'+
  '<p>'+t('F opens the field journal. Follow the arch to the workshop or press Q. Take a tool from a table and choose a circle or diamond to add a part to the float. Five parts start the parade.','按 F 翻開野外手記。穿過拱門到工場，或按 Q。從桌上拿工具，再選圓形或菱形，為花車加上零件。裝好五件就可以巡遊！')+'</p>'+
  '<p>'+t('Collect three mailbags on each boat with O. Try N to look for little animal lanterns after dark. The Snow Hotel can change the light too.','按 O 坐船，每次收集三袋信件。按 N 在夜色中找小動物花燈。也可以去冰雪酒店轉換天色。')+'</p>'+
  '<p>'+t('Use U to mix six pieces from fifty island looks. Try a hand prop with T for P1 or Y for P2. Help a resident with three wishes, then press K to take a walk and make a charm.','按 U 自由配搭五十套小島服裝的六個部件。按 T 讓玩家一用道具，玩家二按 Y。幫居民完成三個心願，再按 K 散步和做吊飾。')+'</p>'+
  '<p>'+t('Visit Buzz or Nova on Blossom Grove or Starfall Point. The square boards hold puzzles. Enter the west door to wake a pilot, dress it in the middle and follow the east door to the flight bells. Your first flight invites both friends to the photo booth.','在花影林或星落岬找小蜜或小星。方形牌上有謎題，從左邊的門進去喚醒小飛行員，到中間幫牠打扮，再到右邊敲鈴試飛。首飛成功，就可以邀請兩位新朋友去合照館。')+'</p>'+
  '<h3>'+t('Two people, one screen','兩人同遊')+'</h3>'+
  '<p>'+t('Press 2 for a guest. Share the screen and this player’s progress. P1 uses WASD and E. P2 uses arrows and / or the blue buttons. Stand on the matching stars or try a typing relay or demon defence.','按 2 邀請同伴，共用畫面和玩家進度。玩家一用 WASD 及 E，玩家二用方向鍵和 / 或藍色按鈕。站到對應的星星上，或挑戰打字接力和守護光塔。')+'</p>'+
  '<p>'+t('Look for 2P in your passport. Tap 3 to try Sky Rescue. Spell a word together, follow the shield signs, then send light with E and /. Solo practice is free. Both players are needed for team stamps.','在小島護照找 2P。按 3 玩飛字救援隊。合力拼字，跟着盾牌上的記號擋住墨影，最後按 E 和 / 發光。可以免費單人練習。雙人印章要兩人一起拿。')+'</p>'+
  '<p>'+t('4 opens the island notebook. Pick a picture or head to an Aa sign. Match a word to its model and keep one on your cottage shelf.','按 4 翻開小島圖鑑。選一幅圖或走近 Aa 標誌。把生字和小模型配對，就可以選一件放在小屋的架上。')+'</p>'+
  '<p>'+t('Press L for Bay Club. Learn words on walks, grow snacks for a pet and deliver gifts to friends.','按 L 進入海灣會。散步學生字、種植寵物小食，送禮物給朋友。')+'</p>'+
  '<p>'+t('R opens gestures for P1. I opens them for P2. Press the right stick on a controller to try the next gesture. Nearby friends can answer!','按 R 讓玩家一打招呼，玩家二按 I。按下控制器右搖桿試試下一個動作。附近的朋友會回應呢！')+'</p>'+
  '<p>'+t('Choose a nearby sign with [ or ]. Press Enter to walk there. On a controller use left or right on the direction pad, then the bottom button.','按 [ 或 ] 選擇附近的標記，按 Enter 走過去。用手掣可以按十字鍵左或右，再按下方按鈕。')+'</p>'+
  '<p>'+t('On a controller, use the left stick to walk. The bottom button selects and the right button goes back. Use the shoulders to move focus, the direction pad to draw, and Start for settings.','用手掣左搖桿走路。下方按鈕選擇，右方按鈕返回。用肩鍵切換焦點，方向鍵繪畫，開始鍵查看設定。')+'</p></details>'+
  '<p class="note">'+t('Player ','玩家 ')+slot+' · '+(canSave?t('Saved on this device in this browser.','已在此裝置上的瀏覽器儲存進度。'):t('Check storage or choose another player.','請檢查儲存空間或選擇其他玩家。'))+'</p></div>'
 const instructions=$('instructions')?.open
 panel(t('Settings','設定'),html,[
  [t('Players','玩家'),profiles],...primaryWorld?.is3d?[[mode==='3d'?t('Pixel view','像素模式'):t('3D view','立體模式'),toggleView]]:[],
  [t('Zoom −','縮小'),()=>zoom(.14)],[t('Zoom +','放大'),()=>zoom(-.14)],[t('Play','繼續遊戲'),closePanel,'primary']
 ],help)
 $('instructions').open=!!instructions
 for(const [key,label,go] of [
  ['1',dayPlans.title(),()=>dayPlans.book()],['2',t('Play together','結伴同遊'),crew.menu],
  ['3',skyRescue.title(),()=>skyRescue.book()],['4',islandNotes.title(),()=>islandNotes.book()],
  ['5',portBook.title(),()=>portBook.book()],['U',roleTitle(),()=>islandRack()]
 ])$('quickTrips').append(btn(key+' · '+label,()=>go()))
 for(const [key,en,zh] of [
  ['walkIn','Walk in automatically','自動進出與互動'],['detail','Scenery details','場景細節'],
  ['labels','Distant labels','遠處標記'],['nearby','Nearby stars only','只顯示附近星星'],
  ['transitions','Arrival effects','抵達特效'],['calm','Reduced motion','減少動態效果'],
  ['stroll','Close camera · Z','近鏡跟隨 · Z']
 ]){
  const b=btn('<span>'+t(en,zh)+'</span><i aria-hidden="true"></i>',()=>{
   S[key]=!S[key];save()
   if(key==='stroll')world.resize()
   refresh()
   b.setAttribute('aria-pressed',S[key])
   $('transitions').disabled=S.calm
  },'toggleSetting')
  b.id=key;b.setAttribute('aria-pressed',S[key])
  $('options').append(b)
 }
 $('transitions').disabled=S.calm
 bindPreferences()
 for(const v of [100,125,150]){
  const b=btn(v+'%',()=>{
   S.textSize=v;save()
   for(const el of $('size').querySelectorAll('button')){
    el.classList.toggle('selected',el===b)
    el.setAttribute('aria-pressed',el===b)
   }
   b.scrollIntoView({block:'nearest'})
  },v===S.textSize?'selected':'')
  b.setAttribute('aria-pressed',v===S.textSize);$('size').append(b)
 }
}
function strollView(){
 if(activeRide||patrol.active()||travelTimer||modal.open||preferences.open)return
 S.stroll=!S.stroll
 if(!savePreference())return
 world.resize()
 toast(S.stroll?t('Close camera · Z to zoom out','近鏡跟隨 · 按 Z 縮小'):t('Wide camera · Z to zoom in','廣角視野 · 按 Z 放大'))
}
function zoom(a){S.zoom=Math.max(.64,Math.min(1.24,S.zoom+a));world.resize();save();closePanel()}
function profiles(){
 const avatars=['🍎','⛵','🐚','🍐','🌼','⭐']
 panel(t('Choose player','選擇玩家'),'<div class="findlist" id="profiles"></div><p>'+t('My badge','我的圖章')+'</p><div class="row" id="badges"></div>',[[t('Change my look','改變外觀'),avatarEditor],[t('Close','關閉'),closePanel]],profiles)
 for(let i=1;i<=4;i++){
  const o=sessions[i]||loadProfile(i),locked=profileMeta.get(i)?.locked
  const label=locked?t('Protected save','受保護的進度'):districtName(o.d)+' · '+o.n+'/12　'+icon('coin',21)+' '+o.money
  let pick=btn('<span class="big">'+avatars[o.icon]+'</span><span>'+t('Player ','玩家 ')+i+(slot===i?' ✓':'')+'<small>'+label+'</small></span>',()=>{
   if(slot!==i){
    storeState();crew.leave();S=activateProfile(i);version='';mix();unlock();save()
   }
   closePanel()
  },slot===i?'primary':'')
  pick.disabled=!!locked;$('profiles').append(pick)
 }
 avatars.forEach((a,i)=>$('badges').append(btn(a,()=>{S.icon=i;save();profiles()},i===S.icon?'selected':'')))
}
function frame(ts){
 requestAnimationFrame(frame)
 if(document.hidden)return
 padInput()
 const time=ts*.001,dt=Math.min(.105,time-prevTime)
 if(preferences.open||((modal.open||travelTimer)&&prevTime)||dt<1/61)return
 prevTime=time
 wharf.tick(dt)
 if(activeRide){
  midwayPlay.tick(dt)
  greetings.render()
  world.draw(time,false)
  if(!activeRide)updateMarkers(false)
  else streetBar.render()
  arrival.painted()
  return
 }
 const fromX=S.x,fromZ=S.z,moving=advance(dt)
 if(patrol.active())patrol.restrict(S,fromX,fromZ)
 if(crew.on&&!travelTimer&&!modal.open){crew.move(dt);if(patrol.active())patrol.tick(dt);else crew.checkStars()}
 moveCourier(ts,dt,moving?Math.hypot(S.x-fromX,S.z-fromZ):0)
 if(PAL.look)PAL.follow(dt,time,moving)
 players.tick(dt);errands.tick(dt);questBook.tick()
 world.draw(time,moving);if(!activeRide)updateMarkers(moving);if(activeRide||patrol.active())streetBar.render();greetings.render();arrival.painted()
}
function launch(){
 readingPlace.bind()
 beginSteering()
 for(const event of ['pointerdown','keydown','gamepadconnected'])window.addEventListener(event,arrival.interrupt,true)
 try{world=makeWorld($('world'))}catch(e){
  console.warn('Switching to the illustrated map',e)
  let canvas=$('world');canvas.replaceWith(canvas.cloneNode());world=flatWorld($('world'))
 }
 $('worldMap').onclick=()=>worldChart();$('crew').onclick=crew.menu;
 $('place').onclick=goMap;$('task').onclick=journal;$('cash').onclick=market;$('help').onclick=help
 $('dialogSettings').onclick=()=>openPreferences()
 $('preferencesClose').onclick=closePreferences
 $('me').onclick=wardrobe;$('hint').onclick=companion
 $('bayLife').onclick=townLife.open
 $('roomExit').onclick=()=>walkTo('exit')
 $('saveNote').onclick=()=>protectedSlot?profiles():save()
 $('close').onclick=closePanel
 for(const [dialog,close] of [[modal,closePanel],[preferences,closePreferences]]){
  dialog.oncancel=e=>{e.preventDefault();close()}
  dialog.onclick=e=>{
   if(e.target!==dialog)return
   const r=dialog.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()
  }
 }
 window.addEventListener('pointerdown',e=>{if(!e.target.closest('#audio'))unlock()})
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   mix();sceneMixer.sync();endSteering();crew.reset();keys.clear();releasePads()
   if(travelTimer&&!$('flight').classList.contains('stilled')&&!$('holdFlight')?.hidden)$('holdFlight')?.click()
   storeState()
  }else{
   if(prevTime)prevTime=performance.now()*.001
   if(hasInput)unlock()
  }
 })
 window.addEventListener('pagehide',storeState)
 window.addEventListener('resize',()=>{hudBlocks=null;world.resize();midwayPlay.measure();prevTime=0;placeToast()})
 window.addEventListener('blur',()=>{keys.clear();storeState()})
 $('world').onclick=tapTown
 window.addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey)return
  unlock()
  if(preferences.open)return
  if(travelTimer){
   if(e.repeat)return
   if(e.key==='Escape')$('skip').click()
   else if(e.key==='?')$('skySettings').click()
   else if(e.key.toLowerCase()==='p'&&!$('holdFlight').hidden)$('holdFlight').click()
   return
  }
  if(modal.open){
   if(!e.repeat){
    if(!e.isComposing&&($('pageBook')?.key?.(e.key.toLowerCase())||$('guestLens')?.key?.(e.key.toLowerCase())||$('parcelTask')?.key?.(e.key.toLowerCase())||$('letterView')?.key?.(e.key.toLowerCase())||$('kiteKnots')?.key?.(e.key.toLowerCase())||$('teaStage')?.key?.(e.key.toLowerCase())||$('wingGame')?.key?.(e.key.toLowerCase())||$('floatStage')?.key?.(e.key.toLowerCase())||$('seaRun')?.key?.(e.key.toLowerCase())||$('paperWindow')?.key?.(e.key.toLowerCase())||$('streetPlay')?.key?.(e.key.toLowerCase())))e.preventDefault()
    else portKey(e)
   }
   return
  }
  if((activeRide||!$('parkBar').hidden)&&midwayPlay.keyboard(e))return
  let k=e.key.toLowerCase()
  if(patrol.key(e,k))return
  if(k==='enter'&&document.activeElement.tagName==='BUTTON')return
  if(k==='['||k===']'){
   if(wayfinding.choose(k===']'?1:-1))e.preventDefault()
   return
  }
  if(k==='escape'&&$('pins').contains(document.activeElement))document.activeElement.blur()
  if(['w','a','s','d','arrowup','arrowright','arrowdown','arrowleft'].includes(k)){midwayPlay.closeBar();if(!crew.on||!k.startsWith('arrow')){target=null;route=[]}keys.add(k);$('tip').style.opacity=0;e.preventDefault()}
  else if(!e.repeat)({'5':()=>portBook.book(),'1':()=>dayPlans.book(),'4':()=>islandNotes.book(),'3':()=>skyRescue.book(),n:()=>S.d===5?shorePlots.sun():skyBook(),t:()=>actTool(0),y:()=>actTool(1),q:()=>festival.guide(),u:()=>islandRack(),z:strollView,k:()=>outings.book(),o:seaMail.desk,x:()=>worldChart(),f:()=>fieldJournal(),p:()=>postcardBooth(),'2':crew.menu,'/':crew.interact,'6':()=>streetBar.phrases(),'7':()=>questBook.open(),'8':()=>careersPath.open(),'9':()=>satchel.open(),'0':crew.wave,r:()=>greetings.menu(),i:()=>greetings.menu(crew.on?1:0),m:goMap,e:nearest,enter:nearest,j:journal,b:bag,l:townLife.open,h:companion,g:greetTown,c:cheerTown,v:wardrobe,'?':help,escape:stop}[k])?.()
 })
 window.addEventListener('keyup',e=>{if(keys.delete(e.key.toLowerCase()))storeState()})
 primaryWorld=world;primaryCanvas=$('world')
 if(world.is3d)primaryCanvas.addEventListener('webglcontextlost',onGraphicsLoss,{once:true})
 if(mode==='pixel'&&world.is3d){mode='3d';toggleView()}
 players.use(simKids)
 refresh();storeState();requestAnimationFrame(frame)
 if(protectedSlot)profiles()
 else if(profileMeta.get(slot)?.recovered)toast(t('Restored your last working save.','已還原上一次可用的進度。'))
 setTimeout(()=>$('tip').style.opacity=0,13000)
}
launch()
