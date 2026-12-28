
// Eight by eight embroidery for the ten individual travelling pennants.
const parcelAnimals=[
 'f......f/ff....ff/fwffffwf/ffffffff/fbffffbf/wwfbbfww/.wwwwww./..rwwr..',
 '..bbbb../.bbbbbb./bbwwwwbb/bwwwwwwb/bwbwwbwb/bwwaawwb/.brwwwb./..rrrr..',
 '...aa.../..wwwb../.wwwwww./.wawaww./wwwbbwww/wbwwwwbw/.wwwwww./..aaaa..',
 '..gggg../.gwwwwg./gggggggg/gbggggbg/gwggggwg/.ggbbgg./.gdggdg./g.gggg.g',
 '..aa..a./..af.aa./raafffar/.ffrrff./rrrffrrr/.rfrrfr./..frrf../...a....',
 '.....gg./...gg.../...g.g../.rrr.rrr/rwrrrwr r/rbrrrbrr/.rrrrrr./..rr.rr.',
 'bb....bb/bbwwwwbb/.wwwwww./wwbbbbww/wbbwwbbw/wbwbwbww/.wwbbww./..gggg..',
 '...rr.../....b.../.cccccc./cbbbbbbc/cbaccabc/cbbbbbbc/.ccrrcc./..c..c..',
 '.w....w./.ww..ww./.wr..rw./.wwwwww./wwwwwwww/wbwwwwbw/wrrbbrrw/.wwwwww.',
 'a......a/aa.vv.aa/.vvvvvv./vvvaavvv/vbavvabv/vvvvvvvv/.vrwwrv./..vvvv..'
].map(s=>Array.from(s.replaceAll(' ','').replaceAll('/',''),ch=>({w:'#fffbe7',b:'#383045',f:'#ec7636',r:'#fb4b57',v:'#8358b3',a:'#ffbe35',g:'#83cc38',d:'#14776a',c:'#41cfd7'}[ch]||null)))
const deliveryCount=w=>S.deliveries?.[w.d-6]||0
const parcelName=w=>t(...parcelTales[w.d-6].slice(0,2))
const pennantName=w=>t(...parcelTales[w.d-6].slice(2,4))
function pennantPixels(w){
 const base=['#31ac90','#65c9ee','#ee6349','#3188aa','#ffecbe','#ffc394','#31b68b','#9574db','#888ede','#f68559'][w.d-6]
 return parcelAnimals[w.d-6].map(c=>c||base)
}
function pennantIcon(w,size=65){
 const gold=S.tandems?.includes(w.id)
 return '<svg width="'+size+'" height="'+size+'" aria-hidden="true" viewBox="-2 -2 12 13"><path d="M-1 -1H9V9H6L4 10.5 2 9H-1Z" stroke="#673745" stroke-width=".48" fill="'+(gold?'#ffb725':'#fff4d8')+'"/>'+
  pennantPixels(w).map((col,i)=>'<rect x="'+i%8+'" y="'+(i>>3)+'" width="1.02" height="1.02" fill="'+col+'"/>').join('')+'</svg>'
}
function parcelDisplay(w){
 const n=deliveryCount(w),p=n<3?w.rooms[n]:null
 return '<button id="deliveryLink">'+pennantIcon(w,52)+'<span>'+parcelName(w)+'<small>'+(p?t('Next stop · ','下一站 · ')+who(p):t('Flying friend · ','小風箏 · ')+pennantName(w))+'</small></span><b>'+n+'/3 ›</b></button>'
}
function deliveryShelf(){
 const num=farLands.filter(w=>deliveryCount(w)===3).length
 const h='<p>'+t('Help each island’s three neighbours to earn a tiny kite. Your clothes and their patterns stay just as you made them.','幫助島上的三位街坊，就能獲得小風箏。衣服和圖案會保持原樣。')+'</p><div id="pennants">'+
  farLands.map(w=>'<button data-ribbon="'+w.d+'"'+(S.ribbon===w.d?' class="selected"':'')+'>'+pennantIcon(w,65)+
   '<span>'+pennantName(w)+'<small>'+who(w)+'</small></span><b>'+(deliveryCount(w)===3?'✓':deliveryCount(w)+'/3')+'</b></button>').join('')+'</div>'
 panel(t('Flying friends','隨身小風箏')+' · '+num+'/10',h,[
  [t('Bag','背包'),bag],...(S.ribbon?[[t('Pack away','收起風箏'),()=>setRibbon()]]:[]),
  [t('Photo booth','合照館'),()=>postcardBooth(),'primary']
 ],deliveryShelf)
 for(const button of $('pennants').children)button.onclick=()=>parcelGuide(beyond(+button.dataset.ribbon))
}
function setRibbon(w){
 if(w&&deliveryCount(w)!==3)return
 if(w&&S.ribbon!==w.d)S.ribbon=w.d
 else delete S.ribbon
 if(!save())return
 sfx('got');closePanel()
 toast(S.ribbon?pennantName(w)+' ✓':t('Your kite is safe in your bag.','小風箏已收回背包。'))
}
function parcelGuide(w){
 const n=deliveryCount(w),r=w.rooms[n]
 const again=()=>parcelGuide(w)
 let h='<div class="pennantStory">'+pennantIcon(w,104)+'<div>'+who(w)+'<strong>'+parcelName(w)+'</strong></div></div>'
 const source=S,owner=slot
 h+='<div class="postTrail">'+w.rooms.map((p,i)=>{
  const body=portSeal(p,42)+'<span>'+who(p)+'</span>'
  if(i<n)return '<button data-toy="'+i+'">'+body+'<b>✓ '+t('Card','心意卡')+' ›</b></button>'
  return '<div class="'+(i===n?'current':'')+'">'+body+'<b>'+(i===n?'➜':'')+'</b></div>'
 }).join('')+'</div>'
 if(!r){
  h+='<p>'+t('You delivered all three! Fly a little kite with ','三次送遞都完成了！帶着小風箏出發吧 · ')+pennantName(w)+'</p>'
  panel(pennantName(w),h,[[t('Kite bag','風箏袋'),deliveryShelf],[t('Go back','返回'),closePanel],[S.ribbon===w.d?t('Pack away','收起風箏'):t('Fly together','帶着飛'),()=>setRibbon(w),'primary']],again)
 }else{
  const prev=parcelTales[w.d-6][4][n-1]
  h+='<p>'+(prev?t(prev[8],prev[9])+' ':'')+t('Look for the little kite beside the furniture in ','在家具旁找小風箏，地點是')+who(r)+t('.','。')+'</p>'
  panel(t('Island delivery','島上送遞')+' · '+n+'/3',h,[
   [t('Kite bag','風箏袋'),deliveryShelf],[t('Walk there','帶我去'),()=>goParcel(r),'primary']
  ],again)
 }
 for(const b of $('body').querySelectorAll('[data-toy]'))b.onclick=()=>{
  if(!b.isConnected||slot!==owner||S!==source||!modal.open||preferences.open)return
  openLetter(w.rooms[+b.dataset.toy],again)
 }
}
function goParcel(r){
 if(r.id===S.room)return walkTo('parcel')
 // Doors link around the room circuit. Use them while we are in the same town.
 const from=venue(S.room)
 if(from?.d===r.d&&r.j===(from.j+1)%3){
  closePanel()
  const door=markers.find(m=>m.o.kind==='passage')
  if(door)return walk(door.o,()=>{enterRoom(r.id);if(S.room===r.id)walkTo('parcel')})
 }
 travel(r.d,()=>{
  const door=markers.find(m=>m.o.id===r.id)
  if(door)walk(door.o,()=>{enterRoom(r.id);if(S.room===r.id)walkTo('parcel')})
 })
}
function readParcel(r,show=false){
 const w=beyond(r.d),start=deliveryCount(w),owner=slot,source=S
 if(r.j<start)return openLetter(r)
 if(r.j!==start)return parcelGuide(w)
 const txt=parcelTales[w.d-6][4][start]
 const order=shuffled([0,1,2]),copy=letterCopy[r.id],pictures=paperClues(r.id)
 let hint=show,done=false,wrong=-1,cursor=-1
 function display(){
  const active=()=>!done&&source===S&&slot===owner&&modal.open&&!preferences.open&&S.room===r.id&&deliveryCount(w)===start&&$('parcelTask')===el
  const h='<div id="parcelTask"><div class="pennantStory">'+pennantIcon(w,82)+'<div>'+who(r)+' · '+(1+start)+'/3<strong>'+t(txt[0],txt[1])+'</strong></div></div>'+
   '<div class="letterChoices">'+order.map((j,i)=>{
    const focus=hint&&!j,bad=wrong===j
    return '<button data-pick="'+j+'" class="'+(focus?'selected':bad?'missed':'')+'"'+(bad?' aria-describedby="paperHint"':'')+'>'+
     '<b>'+('ABC'[i])+'</b>'+pictures[j]+'<span>'+t(txt[2+2*j],txt[3+2*j])+(focus?' ✓':bad?' ×':'')+'</span></button>'
   }).join('')+'</div>'+
   '<div class="note" role="status" id="paperHint">'+(wrong<0&&!hint?'':t(copy[2],copy[3]))+'</div>'+
   (crew.on?'<small class="guestChoice">P2 · ↑ ↓ '+t('choose','選擇')+'　/ '+t('answer','回答')+'</small>':'')+'</div>'
  panel(parcelName(w),h,[[t('Route','路線'),()=>parcelGuide(w)],[t('Show me','提示'),()=>{
   if(active()){
    hint=true;display()
    const answer=$('parcelTask').querySelector('.selected')
    answer.focus({preventScroll:true});readingPlace.ensure(answer)
   }
  }]],display)
  const el=$('parcelTask'),choices=[...el.querySelectorAll('[data-pick]')]
  function mark(){
   for(const [i,b] of choices.entries())b.classList.toggle('guestPick',i===cursor)
  }
  mark()
  function partner(delta){
   if(!active()||!crew.on)return false
   if(!delta&&cursor>=0)choices[cursor].click()
   else{
    cursor=cursor<0?(delta<0?2:0):(cursor+delta+3)%3
    mark()
    readingPlace.ensure(choices[cursor])
   }
   return true
  }
  el.key=k=>k==='arrowup'||k==='arrowleft'?partner(-1):k==='arrowdown'||k==='arrowright'?partner(1):k==='/'?partner(0):false
  el.pad=(n,press)=>n===1&&((press(12)||press(14)||press(16)||press(18))?partner(-1):(press(13)||press(15)||press(17)||press(19))?partner(1):press(0)?partner(0):false)
  for(const b of el.querySelectorAll('[data-pick]'))b.onclick=()=>{
   if(!active())return
   if(+b.dataset.pick){
    wrong=+b.dataset.pick;display()
    const choice=document.querySelector('[data-pick="'+wrong+'"]')
    choice.focus({preventScroll:true});readingPlace.ensure(choice)
    return
   }
   done=true
   ;(S.deliveries??=Array(10).fill(0))[w.d-6]++
   if(!save())return
   sfx('got');refresh()
   openLetter(r,null,true)
  }
 }
 display()
}

// Visiting friends run counters alongside the regular cast. Animal roles use
// their own wardrobe, including any clothing the player has sold to Pip.
const roomFriends=[
 [4,'I count the rings on a log before I cut it. How old was the tree?','我先數數木頭的年輪。這棵樹有多大呢？'],
 ['x','My little cart needs matching pairs. Help me sort the supplies.','小推車上的用品要成雙成對，可以幫我分類嗎？','Bonnie','小棉'],
 ['s','I mix leaf green in the morning and river blue after lunch.','早上我調樹葉綠，午飯後就調河水藍。','Taro','阿陶'],
 ['n','Follow the tracks. The penguins know a shortcut through the snow.','沿着腳印走，小企鵝知道雪地上的捷徑。','Mika','小雪'],
 ['k','I warm the quilts before the guests arrive. Can you help with the keys?','客人到來前我會把被子弄暖。你能分好鎖匙嗎？','Frost','阿霜'],
 [3,'These bells are louder than my foghorn! Watch the order they ring in.','冰鈴比我的霧號還響！看看冰鈴響起的次序。'],
 [2,'Steaming baskets coming through! Give every table the right order.','蒸籠出爐！小心送到點了菜的桌子。'],
 [1,'One pair of hands for each side of the keyboard. Ready to print?','每人負責鍵盤的一邊。準備好印報紙了嗎？'],
 ['Y','My lion blinks when it hears the big drum. Follow the beat with me.','聽見大鼓，獅子就會眨眼睛。跟着我打拍子吧。','Lok','阿樂'],
 [5,'Some of my cousins live under the sea. Can you find the pairs?','我的表親住在海裏。你能找出一對對好朋友嗎？'],
 ['R','This map shows a safe way around the reef. Trace a path to open water.','地圖上有繞過珊瑚礁的路。找出通往大海的小徑。','Coral','珊珊'],
 ['N','The tide left us these bright beads. I like to string them in a pattern.','潮水帶來亮晶晶的珠子。我喜歡按規律把它們串起來。','Jelly','啫喱'],
 ['t','I keep a list of every lost bag. The tags tell us where each one goes.','我記下每件失物，按行李牌把它交還主人。','Ari','阿理'],
 [3,'I came all the way up from the lighthouse for a ride. Can you fix the rails?','我從燈塔遠道而來，真想坐火車。你能修好路軌嗎？'],
 ['W','When the sun sets I stitch badges by the fire. Pick a colour and join in.','日落時我在火邊繡徽章。選個顏色，一起來吧。','Hazel','小榛'],
 [2,'Crisp at the edges and soft in the middle. My first tray is all yours!','外面香脆，裏面鬆軟。第一盤就交給你了！'],
 ['i','Let’s build a tall sundae. I always save the cherry for last.','一起做杯高高的新地吧。車厘子留到最後才放。','Berry','小莓'],
 ['f','The little brass balance tells me how much each sweet weighs.','小銅天秤能告訴我每顆糖有多重。','Oolong','烏龍'],
 [6,'Listen to the bamboo in the wind. Each colour has its own part to play.','聽竹林裏的風聲，每種顏色都有自己的節奏。'],
 ['y','My cubs are very hungry today. Could you set out their snacks?','小熊貓今天好肚餓！幫我準備茶點好嗎？','Lin','阿林'],
 [4,'Dry leaves curl up like little fists. Let the water through the pipes!','乾葉子捲成了小拳頭。快接通水管吧！'],
 [5,'One cell is too light, and three might be too heavy. Try the balance.','一枚電池太輕，三枚可能太重。試用天秤吧。'],
 ['H','My team looks after the night lights. One star, one shield.','我們守護夜燈。一顆星星，一面盾牌。','Beat','小拍'],
 ['J','My friend in space is waiting for a message. We need two typists!','太空朋友正在等消息。我們需要兩位打字員！','Bip','小嗶'],
 [6,'See that empty space on the loom? It is just the right size for a moon.','看到織布機上空出來的地方嗎？剛好能織個月亮。'],
 ['z','I keep the night sky tidy by matching the stars. Will you help?','我把星星配成對，讓夜空整整齊齊。可以幫忙嗎？','Nova','星星'],
 [1,'A letter landed on a cloud. Help me guide the airship over to it.','一封信落在雲上了。幫我把飛船駛到那邊吧。'],
 ['A','My golden scales come in different weights. Can you balance them?','我的金鱗有輕有重。你能讓天秤平衡嗎？','Lung','小龍'],
 ['B','Two lanterns make a shield. Guide the imps away from the flame.','兩盞燈組成護盾，帶小魔怪遠離火焰。','Fung','小鳳'],
 ['C','Every book holds a spell. Pair up to type the missing words.','每本書都藏着咒語。一起打出遺失的字吧。','Eclipse','小蝕']
]
function keeper(r){
 if(r.parent)return hideoutKeeper(r)
 const [role,en,zh,name,nick]=roomFriends[3*(r.d-6)+r.j]
 const p=venueProps(r)[3]
 return {name:name?t(name,nick):who(npcs[role-1]),words:t(en,zh),x:p.x,z:p.z+.224,
  role:name?0:role,look:name?staffLook(r,role):lifeStyle()}
}
function meetKeeper(r){
 const v=keeper(r),w=beyond(r.d)
 const charm=outings.hostLabel(r)
 const h='<article id="meetHost"><div id="keeperLook"></div><div><b>'+who(r)+'</b><p>'+v.words+'</p></div></article>'+(charm?'<button id="clipWork">'+greetings.sticker('hug',33)+' '+charm+' · '+residentName(PAL.self())+'　›</button>':'')+parcelDisplay(w)
 panel(v.name,h+roleLink(r.d,r.j)+(r.j===1?skyRescue.link(r.d-6):''),[...(r.id==='hotel'?[[t('Stay a night','住宿一晚'),()=>skyBook(w.d,true)]]:[]),[venueStops(r).service[0],()=>walkTo('service')],[venueLabel(r),()=>walkTo('game'),'primary']],()=>meetKeeper(r))
 $('deliveryLink').onclick=()=>parcelGuide(w)
 $('roleSpot').onclick=()=>islandRack(r.d,r.j)
 if(r.j===1)$('guardFlight').onclick=()=>skyRescue.book(r.d-6)
 if(charm)$('clipWork').onclick=()=>outings.handle(r)
 nightWatch.link($('meetHost').parentNode,r,()=>meetKeeper(r))
 castView($('keeperLook'),v.look,v.role,.21,'chat')
}
