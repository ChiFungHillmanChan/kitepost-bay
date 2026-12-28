// An inspection is separate from travelling to a prop. Cancelling either is free.
// Mechanism, English action, Traditional Chinese action.
const reveals=[
 ['box','Open the flap','打開信箱蓋'],['lift','Lift the sail','提起小帆'],['seat','Inspect the seat','查看椅面'],
 ['flip','Turn the tag','翻開小牌'],['menu','Flip the board','翻轉餐牌'],['slide','Fasten the clasp','扣好桌布扣'],
 ['pull','Pull the rope','輕拉繩子'],['flip','Unfold the flag','攤開旗子'],['slide','Untie the fabric','解開布條'],
 ['seat','Check the gap','查看縫隙'],['lift','Lift the bend','拿起彎水槽'],['slide','Slide out the chute','拉出水槽'],
 ['leaf','Lift the leaf','掀開樹葉'],['slide','Slide out the tile','抽出木牌'],['lift','Lift the corner','掀開布角'],
 ['lift','Lift the lid','拿起蓋子'],['flip','Turn it over','翻過來'],['lift','Lift the handle','提起手柄'],
 ['pull','Take the insert','拿出紙牌'],['seat','Inspect the gate','查看入口'],['box','Open the flap','掀開小門'],
 ['lift','Inspect the disk','查看圓片'],['sand','Brush away sand','掃走沙子'],['flip','Fold the hinge','合上鉸位'],
 ['slide','Check the tray','查看退票盤'],['flip','Turn the handle','轉動圓柄'],['box','Open the lid','打開盒蓋'],
 ['lift','Lift the pin','拿起金屬針'],['lift','Lift the ribbon','拿起絲帶'],['slide','Press to release','輕按零件'],
 ['lift','Lift the patch','拿起補片'],['slide','Move the spool','移開線軸'],['pull','Unhook the patch','取下補片'],
 ['flip','Turn the page','翻開書頁'],['slide','Take the drawing','取出畫紙'],['pull','Unroll the strip','攤開布條']
]
const placeClues=['紅色信箱','藍色雨篷','長椅','薄荷花盆','餐牌','野餐布','信號鐘','旗桿','繫船柱','東邊圍欄','水車欄杆','水泵棚','北邊梨樹','籃子架','包裝布','向陽石','噴霧涼亭','水位尺','抵達拱門','樂園圍欄','租借小屋','潮池欄杆','沙盤','有蓋長椅','售票亭','木棧道欄杆','北面小徑','入口地圖','下層觀景台','石牆','風車斜坡','上層觀景台','風車門廊','小徑相簿','觀景鏡','線軸箱']
const locationOf=i=>t(['Red mailbox','Blue awning','Wooden bench'][i]||finds[i].where.split(' (')[0],placeClues[i])
function illustration(i,opened=false){return inspectionPicture(i,opened)}
function inspect(f,actor=S){
 if(S.room||S.pier||S.d!==f.d||present(f.i))return
 const i=f.i,[,en,zh]=reveals[i]
 let root
 const act=()=>{
  if(!root?.isConnected||preferences.open||!modal.open||!$('inspect')||present(i)||S.d!==f.d||S.room||S.pier||actor!==S&&(!crew.on||actor!==crew)||Math.hypot(actor.x-f.x,actor.z-f.z)>=2.85)return
  S.found.push(i)
  if(S.club)townLife.grow(S.club)
  if(!save())return
  if(i===0)wharf.lift()
  refresh();sfx('got')
  $('specimen').classList.add('uncovered')
  const ready=S.n<12&&!need().length&&Math.floor(i/3)===S.n
  const next=ready?t('Talk to ','找')+who(taskNPC()):i>=3*S.n+3?t('Keep this for later','稍後會用到'):t('In your bag','已放入背包')
  $('title').textContent='✓ '+itemName(i)
  $('inspect').textContent=itemName(i)+' · '+S.found.length+'/36'
  $('actions').replaceChildren(btn(next+'  ✓',done,'primary'))
  setTimeout(done,S.calm?0:800)
  const el=$('inspect')
  function done(){if(el?.isConnected&&modal.open){closePanel();if(actor===crew)crew.tuck();else tuckLabel();toast(pictures[i]+' '+itemName(i)+' · '+next)}}
  $('dialogSettings').hidden=true
  $('close').focus({preventScroll:true})
 }
 panel(locationOf(i),'<button id="specimen" class="sceneButton" aria-label="'+t(en,zh)+'">'+illustration(i)+'</button><p class="center" id="inspect">'+t(f.act,fieldActions[i])+'</p>',[
  [t('Later','稍後'),closePanel],[t(en,zh),act,'primary']
 ],()=>inspect(f,actor))
 root=$('specimen')
 handleFind(root,act)
 $('actions').lastElementChild.id='reveal'
 $('reveal').focus({preventScroll:true})
}
function itemDetails(i,back){
 const f=finds[i]
 panel(itemName(i),illustration(i,true)+'<div class="center">'+f.name+'</div><div class="box">'+districtName(f.d)+' · '+locationOf(i)+'<p>'+t(f.act,fieldActions[i])+'</p></div><p>'+titleOf(orders[Math.floor(i/3)].name)+' · '+(i<S.n*3?t('Handed in','已交付'):i>=S.n*3+3?t('Keep this for later','稍後會用到'):t('Ready','已備妥'))+'</p>',[[t('Back','返回'),back],...(i===5?[[t('Community picnic','愛心野餐'),townLife.picnic]]:[])],()=>itemDetails(i,back))
}
// This is a view of the current profile, including early finds. A preview
// never equips an item. Only wardrobe and workshop confirmations do that.
function bag(){
 const here=collected().sort((a,b)=>a-b),stock=workshopStock()
 const pockets=[
  ['star',t('Souvenirs','紀念品'),album,S.n+'/12'],
  ['studio',t('Wardrobe','衣櫃'),wardrobe],
  ['home',t('Furniture','家具'),home],
  ['coin',t('Receipts','收據'),wallet],
  ['jobs',t('Supplies','材料'),()=>homestead('supplies'),stock.available?'+'+stock.available:''],
  ['kite',t('Skins','造型'),()=>clothes('sets')],
  ['star',t('Handy things','道具'),()=>satchel.open(),satchel.total()||'']
 ]
 const h='<div id="openBag"><div id="bagLeft"><section id="satchel"><div class="bagStrap">'+icon('bag',91)+'<div><strong>'+t('Courier’s pockets','郵差的口袋')+'</strong><div>'+t('Cedar × ','杉木 × ')+stock.wood+'　'+t('Sea glass × ','海玻璃 × ')+stock.glass+'</div></div></div>'+
  '<div id="tabs"></div></section>'+portBook.link()+'<h3 class="section">'+t('For this story','今次故事')+(S.n===12?'':' · '+here.filter(i=>i<S.n*3+3).length+'/3')+'</h3>'+
  '<div class="grid" id="bagItems"></div>'+(here.some(i=>i>=S.n*3+3)?'<h3 class="section">'+t('For later','留待以後')+'</h3><div class="grid" id="laterItems"></div>':'')+'</div><section id="packTools"></section></div>'
 panel(t('My bag','我的背包'),h,[[t('Travel album','旅行相簿'),travelAlbum],[t('Bay Club','海灣會'),townLife.open],[t('My story','故事'),journal,'primary']],bag)
 $('myPassport').onclick=()=>portBook.book()
 for(const [id,label,fn,badge] of pockets){
  const b=btn(icon(id,42)+'<span>'+label+'</span>'+(badge?'<small>'+badge+'</small>':''),fn)
  b.setAttribute('aria-label',label);$('tabs').append(b)
 }
 if(world.preview){
  const b=btn(portrait('Player',38)+t(' Dressing mirror',' 試衣鏡')+'　›',()=>dressingMirror())
  b.id='tryOutfit';$('packTools').append(b)
 }
 const tea=btn(dayPlans.picture(dayTrip()?5*(S.d-6)+2:2,43)+' '+dayPlans.title()+' · '+dayPlans.all()+'/50　›',()=>dayPlans.book())
 tea.id='teaBook';tea.setAttribute('aria-keyshortcuts','1');$('packTools').append(tea)
 const photo=btn(icon('kite',39)+' '+t('Photo booth','合照館')+'　›',()=>postcardBooth())
 photo.id='photoBooth';$('packTools').append(photo)
 const say=btn(greetings.sticker('hug',36)+' '+t('Say hello','打招呼')+'　›',()=>greetings.menu())
 say.id='sayHelloBag';$('packTools').append(say)
 const trip=btn(greetings.sticker('dance',36)+' '+outings.title()+' · '+outings.total()+'/10　›',()=>outings.book())
 trip.id='ourWalks';trip.setAttribute('aria-keyshortcuts','K');$('packTools').append(trip)
 const shelf=btn(portSeal(venues[S.memento]||venues.workshop,36)+' '+modelHeading()+' · '+(S.stamps?.length||0)+'/30　›',()=>modelShelf())
 shelf.id='toyShelf';$('packTools').append(shelf)
 const flying=btn(pennantIcon(beyond(S.ribbon||6),38)+' '+t('Flying friends','隨身小風箏')+'　›',deliveryShelf)
 flying.id='kiteShelf';$('packTools').append(flying)
 const notes=btn(cameraGlyph(42)+' '+journalName()+' · '+(S.sightings?.length||0)+'/30　›',()=>fieldJournal())
 notes.id='fieldBook';$('packTools').append(notes)
 const suits=btn(pennantIcon(beyond(wornFriend()?.d||7),40)+' '+suitTitle()+' · '+hideaways.filter(friendship).length+'/10　›',()=>suitCloset())
 suits.id='animalSuits';$('packTools').append(suits)
 const ferries=btn(seaMail.flag()+' '+seaMail.heading()+' · '+seaMail.count()+'/10　›',seaMail.list)
 ferries.id='fleetBook';ferries.setAttribute('aria-keyshortcuts','O');$('packTools').append(ferries)
 const floats=btn(icon('star',36)+' '+fairTitle()+' · '+festivalPlans.filter(floatReady).length+'/10　›',()=>festival.guide())
 floats.id='floatWorks';floats.setAttribute('aria-keyshortcuts','Q');$('packTools').append(floats)
 const study=btn(islandNotes.picture(S.skyModel||'BUN',43)+' '+islandNotes.title()+' · '+islandNotes.total()+'/100　›',()=>islandNotes.book())
 study.id='wordShelf';study.setAttribute('aria-keyshortcuts','4');$('packTools').append(study)
 const lighting=btn(lightIcon(dayTrip()||beyond(7),43)+' '+skyName()+' · '+lightLabel(S.islandSky||0)+'　›',()=>skyBook())
 lighting.id='skyBook';lighting.setAttribute('aria-keyshortcuts','N');$('packTools').append(lighting)
 const rack=btn(rolePin(islandRoles[(dayTrip()?S.d-6:0)*5+3],0,41)+' '+roleTitle()+' · 50　›',()=>islandRack())
 rack.id='packRack';rack.setAttribute('aria-keyshortcuts','U');$('packTools').append(rack)
 const rescue=btn(skyRescue.tile(dayTrip()?S.d-6:0,false)+' '+skyRescue.title()+' · '+skyRescue.known().length+'/10　›',()=>skyRescue.book())
 rescue.id='packRescue';rescue.setAttribute('aria-keyshortcuts','3');$('packTools').append(rescue)
 // Keep the inventory, story finds and every shortcut visible together.
 // No tab must hide an action from keyboard focus or play history.
 const pocketsByUse=[
  [t('Island trips','小島旅行'),['teaBook','wordShelf','fieldBook','fleetBook','floatWorks','skyBook']],
  [t('With friends','和朋友一起'),['packRescue','ourWalks','sayHelloBag','photoBooth']],
  [t('Looks & keepsakes','造型和紀念品'),['packRack','animalSuits','toyShelf','kiteShelf','tryOutfit']]
 ]
 for(const [title,keys] of pocketsByUse){
  const heading=document.createElement('h3')
  heading.textContent=title
  $('packTools').append(heading)
  for(const key of keys)if($(key))$('packTools').append($(key))
 }
 if(!here.some(i=>i<S.n*3+3)){
  const clue=need()[0]
  const guide=clue?art(pictures[clue.i],48)+'<span>'+t('Look at the ','找找')+locationOf(clue.i)+'<small>'+t('Walk to my next clue','帶我去找線索')+'</small></span>':icon('book',42)+t('Open my story','打開故事簿')
  $('bagItems').append(btn(guide,clue?()=>travel(clue.d,()=>walk(clue,()=>inspect(clue))):journal,'bagClue'))
 }
 for(let i of here)$(i>=S.n*3+3?'laterItems':'bagItems').append(btn(art(pictures[i],52)+'<span>'+itemName(i)+'<small>'+(i>=S.n*3+3?t('For later','稍後會用到'):titleOf(orders[S.n].name))+'</small></span>',()=>itemDetails(i,bag)))
}
function dressingMirror(turn=0,action='still',choice=0){
 const redraw=()=>dressingMirror(turn,action,choice)
 const h='<div id="turntable"><div id="mannequin"></div><div class="row center" id="pose"></div></div>'+
  '<div class="row center" id="trySkins"></div><p class="note center">'+t('Try a skin here. Your own jacket stays on.','試試新造型，你設計的外套會保留。')+'</p>'
 panel(t('Dressing mirror','試衣鏡'),h,[[t('Bag','背包'),bag],[t('Wardrobe','衣櫃'),wardrobe],['',()=>choice?homestead('skins',choice):studio(),'primary']],redraw)
 function change(){
  $('actions').querySelector('.primary').textContent=choice?t('See this skin','看看這個造型'):t('Design clothes','設計衣服')
  world.preview($('mannequin'),choice?previewSuit(choice):lifeStyle(),turn,action)
  for(const button of $('pose').children)if(button.dataset.pose!=='turn')button.setAttribute('aria-pressed',button.dataset.pose===action)
  for(const button of $('trySkins').children)button.setAttribute('aria-pressed',Number(button.dataset.suit)===choice)
 }
 for(const [key,en,zh] of [['turn','Turn','轉身'],['still','Stand','站立'],['walk','Walk','走路'],['wave','Wave','揮手'],['cheer','Cheer','歡呼']]){
  const b=btn(t(en,zh),()=>{
   if(key==='turn')turn=(turn+1)%4
   else action=key
   change()
  })
  b.dataset.pose=key
  $('pose').append(b)
 }
 for(const c of skinCatalog){
  const i=c?.id||0,b=btn(i?costumeName(i):t('My outfit','我的服飾'),()=>{choice=i;change()})
  b.dataset.suit=i;$('trySkins').append(b)
 }
 change()
}
function wallet(){
 const titles={
  word:t('Word walk','生字散步'),harvest:t('Farm stall','農墟'),challenge:t('Club challenge','海灣會挑戰'),parcel:t('Gift delivery','送禮物'),
  clothes:t('Clothes','服飾'),workshop:t('Workshop','工房'),excursion:t('Island game','小島遊戲'),shop:t('Trim shop','配件商店'),
  favour:t('Helping out','幫助朋友'),satchel:t('Handy things','道具'),
  sale:t('Design sale','出售設計'),shift:t('Job','職業')
 }
 const lines=S.receipts.slice().reverse().map(r=>{
  const slip=town.slip(r)
  const title=slip?slip[0]:Object.hasOwn(titles,r.source)?titles[r.source]:t('Shells','貝幣')
  const item=slip?.[1]||studioMemo(r)||supplyRecords.reason(r)||(r.source==='excursion'&&[4,5].includes(r.island)?districtName(r.island):'')
  const detail=item?' · '+item:townLife.receipt(r)
  const link=r.source==='sale'&&Number.isSafeInteger(r.design)&&S.life?.sales.some(v=>v.id===r.design)
  return '<div class="receipt"><div><b>#'+r.id+'　'+title+'</b>'+detail+
   (link?'<button data-slip="'+r.design+'">'+t('See copy','查看副本')+'</button>':'')+'</div>'+
   '<div class="receiptTotal"><strong class="'+(r.amount<0?'spend':'earn')+'">'+(r.amount>0?'+':'')+r.amount+
   '</strong><span>'+t('Balance','結餘')+' '+icon('coin',19)+' '+r.balance+'</span></div></div>'
 })
 const actions=[[t('Market','市集'),market],[t('Back','返回'),bag]]
 if(S.life?.workshop?.notes?.length)actions.unshift([t('Material records','材料紀錄'),()=>supplyRecords.history(wallet)])
 panel(S.money+t(' Shells',' 貝幣'),lines.join('')||t('Your next purchase or shift will appear here.','下次購物或工作後，可在此查看收據。'),actions,wallet)
 const player=S
 for(const b of $('body').querySelectorAll('[data-slip]'))b.onclick=()=>{
  if(player===S&&modal.open&&b.isConnected&&!preferences.open)saleReceipt(+b.dataset.slip)
 }
}
function album(){
 const h='<div class="row" id="tabs"></div><p class="note">'+t('Tap a souvenir to see what changed or play again.','點選紀念品查看小鎮的變化，或重玩謎題。')+'</p><div class="grid" id="keeps"></div>'+activitySummary()
 panel(t('My album','我的相簿')+' · '+S.n+'/12',h,[[t('Explore','自由探索'),closePanel]],album)
 for(const [label,fn] of [[t('Finds','物品')+' '+S.found.length+'/36',findAlbum],[t('Travel','旅行'),travelAlbum],[t('Jobs','職業'),careers],[t('My designs','我的作品'),designBook]])$('tabs').append(btn(label,fn))
 if(S.n>=3)$('tabs').append(btn(icon('dot',25)+t(' Dot',' 點點'),companion))
 if(S.n===12)$('tabs').append(btn(icon('kite',25)+t(' Festival',' 風箏節'),()=>cover(true),'primary'))
 if(S.n===12)kitePicnic.link($('tabs'))
 orders.forEach((q,i)=>{
  const b=btn(i<S.n?'<span class="big">'+keeps[i]+'</span> '+titleOf(q.keep)+'<br><small>'+pictures.slice(i*3,i*3+3).join(' ')+'</small>':q.id+' · '+titleOf(q.name),()=>i<S.n?souvenir(i):journal())
  b.disabled=i>S.n;b.dataset.keep=q.reward;$('keeps').append(b)
 })
}
function findAlbum(){
 panel(t('Finds','物品')+' · '+S.found.length+'/36','<div class="grid" id="findAlbum"></div>',[[t('Back','返回'),album]],findAlbum)
 for(let f of finds){
  let b=btn(present(f.i)?pictures[f.i]+' '+itemName(f.i)+(f.i<S.n*3?' ✓':''):f.id+' · '+districtName(f.d),()=>itemDetails(f.i,findAlbum))
  b.disabled=!present(f.i);$('findAlbum').append(b)
 }
}
const lessons=[
 ['Match a word to the picture it names.','將詞語和圖畫配對。'],['Two bakers and three guests need five buns altogether.','兩位麵包師加三位客人，一共需要五個麵包。'],
 ['A repeating group of three flags guided Dot home.','三面旗的規律帶點點回家。'],['A straight channel and a bend carry water downhill.','直水槽加上彎水槽，讓水往下流。'],
 ['Spots, stripes or plain skin help us sort and count pears.','用圓點、條紋或素面分類，就能數出每類梨子的數量。'],['The sun warms water. Water vapour cools into droplets in clouds. Rain falls.','太陽加熱水，水蒸氣冷卻後形成雲中的小水滴，再降下雨水。'],
 ['The wheel on a sign points the way to the park.','路牌上的摩天輪指引大家去樂園。'],['A reflection is the same distance from the mirror line.','倒影與實物到對稱軸的距離相同。'],
 ['Shell, bell, bell, star. A picture can stand for a beat.','貝殼、鈴鐺、鈴鐺、星星。每個圖案代表一拍。'],['The ribbon streams east in a wind from the west.','絲帶向東飄，風從西面吹來。'],
 ['Two light square patches balance one heavier triangle.','兩塊輕的方形補片與一塊較重的三角補片達成平衡。'],['The moths needed a dry home for their stories. Now the wind can blow again.','精靈需要一個乾爽的地方收藏故事。現在海風又可以吹了。']
]
function souvenir(i){
 const q=orders[i]
 panel(titleOf(q.keep),'<div class="stamp">'+keeps[i]+'</div><h3 class="center">'+q.reward+' · '+who(npcs.find(n=>n.en===q.npc))+' · '+districtName(Math.floor(i/3))+'</h3><p>'+t(...lessons[i])+'</p><div class="box">'+t(...outcomes[i])+'</div><div class="row center" id="fromItems"></div>',[[t('Album','相簿'),album],storyVisit.action(i),[t('Replay puzzle','重玩謎題'),()=>solve(i,true),'primary']],()=>souvenir(i))
 for(let j=i*3;j<i*3+3;j++)$('fromItems').append(btn(pictures[j]+' '+itemName(j),()=>itemDetails(j,()=>souvenir(i))))
}
let dotWaveUntil=0
function companion(){
 const f=need()[0],n=taskNPC()
 const estimate=o=>Math.abs(o.x-S.x)>Math.abs(o.z-S.z)?o.x>S.x?'→':'←':o.z>S.z?'↓':'↑'
 const roost=S.dotRest?t('On the perch','在棲架上休息'):t('Flying by your side','在你身旁飛翔')
 let h=S.n>=3?'<div class="dotHere"><span id="dotMirror" role="img" aria-label="'+t('Dot','點點')+'"></span><b>'+roost+'</b></div>':'<div class="center">'+icon('book',68)+'</div>'
 if(f)h+='<h3>'+pictures[f.i]+' '+itemName(f.i)+'</h3><p>'+districtName(f.d)+' · '+locationOf(f.i)+' '+(S.d===f.d&&!S.room&&!S.pier?estimate(f):'')+'</p><div class="box">'+t(f.clue,clue(f.i))+'</div>'
 else if(n)h+='<p>'+t('All three ready! Talk to ','全部找到了！去找')+who(n)+'</p>'
 else h+='<p>'+t('The kites are flying. Look back through your album!','風箏飛起來了！一起看看相簿吧！')+'</p>'
 const actions=[]
 if(S.n>=3)actions.push([S.dotRest?t('Call Dot','呼喚點點'):t('Rest','休息'),()=>{S.dotRest=!S.dotRest;save();closePanel()}],[t('Wave','揮手'),()=>{S.dotRest=false;dotWaveUntil=performance.now()+2600;save();closePanel();toast(t('Dot waves back!','點點也向你揮手！'))}])
 actions.push([n?t('Show the way','帶我去'):t('Album','相簿'),n?()=>travel(n.d,()=>walkTo(f?f.id:n.en)):album,'primary'])
 panel(S.n>=3?t('Dot’s perch','點點的棲架'):t('Help me look','幫我找找'),h+(dayTrip()?dayPlans.link(S.d-6):''),actions,companion)
 if($('dotMirror')){
  castView($('dotMirror'),lifeStyle(),7,.104,S.dotRest?'roost':'chat')
  $('dotMirror').firstChild?.setAttribute('aria-hidden','true')
 }
 if(dayTrip())$('dayLink').onclick=()=>dayPlans.book()
}
function cover(replace=false){
 const owner=S,player=slot
 let root,finished=false
 const apply=k=>{
  if(finished||!root?.isConnected||!modal.open||preferences.open||S!==owner||slot!==player||protectedSlot)return
  if(replace&&S.n!==12)return
  finished=true
  if(replace){
   S.festival=k
   if(!save())return
   refresh();return celebrate()
  }
  award(11,k)
 }
 const options=lifeKites()
 panel(t('A cover for the album','相簿封面'),'<p>'+t('The Ink Moths blocked the wind so the pages wouldn’t blow away. Give the album a cover to keep them safe. We’ll fly your pattern on the kite!','墨影精靈怕書頁被吹走，才會堵住風口。替相簿選個封面，保護故事。讓風箏帶着你的圖案起飛吧！')+'</p><div class="grid" id="covers"></div>',[
  [t('Sun kite','太陽風箏'),()=>apply({color:'#fa614e'}),'primary'],...(replace?[[t('Watch again','再看一次'),celebrate]]:[])
 ],()=>cover(replace))
 root=$('covers')
 for(let d of options)root.append(btn(d.html+'<br>#'+d.id+' '+d.title,()=>apply({color:d.color,patch:d.patch,id:d.id})))
}
function celebrate(){bayReunion.choose()}

// The same visit is available from a new stamp and from the album.
// Walk the last metres via the actual doors, thresholds and work tables.
const storyVisit=(()=>{
 const sites=[
  ['post','mail','Sort the post','分揀郵件'],['bakery','oven','Bake with Fig','跟阿果焗麵包'],[null,'lightBell','Signal to Dot','給點點發訊號'],
  ['packhouse','sluice','Pump water','啟動水泵'],['packhouse','wrap','Wrap a crate','包裝梨子'],['packhouse','forecast','Make rain','敲雨鼓'],
  ['tidehall','signs','Check the signs','看路牌'],['tidehall','pane','Set the glass','拼海玻璃'],['tidehall','chime','Play shell bells','敲貝鈴'],
  ['windloft','wind','Turn the vane','轉風向標'],['windloft','scale','Weigh a parcel','秤包裹'],['windloft','loom','Fly a kite','放風箏']
 ]
 const trip=d=>d===S.d?t('Walk','步行'):(S.d>>1)===(d>>1)?t('Coast path','海岸步道'):t('Free flight','免費航班')
 function visit(d,id,station,after){
  const owner=S,player=slot
  if(S.club?.lens){S.club.lens=false;if(!save())return}
  const here=()=>owner===S&&player===slot&&S.d===d
  const last=()=>{
   if(!after)return walkTo(station)
   const pin=markers.find(m=>m.o.id===station)
   if(pin)walk(pin.o,()=>{if(here()&&S.room===id)after()})
  }
  const enter=()=>{
   if(!here())return
   if(S.pier)return walkBridge(false,enter)
   if(!id||S.room===id)return last()
   const entrance=markers.find(m=>m.o.id===id)
   if(!entrance)return
   walk(entrance.o,()=>{
    if(!here()||S.room)return
    enterRoom(id)
    if(here()&&S.room===id)last()
   })
  }
  if(S.d===d&&id&&id===S.room){closePanel();enter()}
  else travel(d,enter)
 }
 function action(i){
  const [r,id,en,zh]=sites[i],d=Math.floor(i/3)
  return [t(en,zh)+'<small class="revisit">'+trip(d)+' · '+(r?roomName(r):districtName(d))+'</small>',()=>{if(S.n>i)visit(d,r,id)}]
 }
 return {visit,action,trip}
})()

