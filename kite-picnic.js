// A return journey for the friends in Q01–Q12. One parcel in transit,
// one newest souvenir for each host and shore. Fruit stays in the bag
// until the shared meal is served. A replay of a card never spends it.
const kitePicnic=(()=>{
 const name=()=>t('Kite picnic','風箏野餐')
 const invite=()=>t('A letter from Dot','點點的邀請信')
 const free=()=>t('Buns from Fig','阿果的麵包')
 const food=i=>i?townLife.crop(i-1):free()
 const qty=i=>S.club?.food?.[i-1]||0
 const picture=(i,w=57)=>i?townLife.fruit(i-1,w):breadStamp(1,w)
 const area={id:'kiteDay',x:26.38,z:14.117,w:4.822,d:1.86,front:[25.668,17.186],kind:'exhibit'}
 const hostPlace=[24.883,14.196]
 const sun=()=>({color:'#fa614e'})
 const flag=(f=S.festival)=>!f?.patch?sun():{color:f.color,patch:f.patch.slice(),id:f.id}
 const kind=k=>k.patch?t('My pattern','我的圖案')+' #'+k.id:t('Sun kite','太陽風箏')
 const party=()=>S.windMail
 const cards=()=>party()?.cards||[]
 const bag=()=>party()?.bag
 const dest=g=>who(npcs[g.h])+' · '+districtName(g.d)
 const active=d=>S.n===12&&!S.room&&(d===4||d===5)?(bag()?.d===d?bag():cards().find(r=>r.d===d)):null
 const complete=g=>cards().includes(g)
 const post=()=>S.d===0&&S.room==='post'
 const count=h=>h===4?4:3
 const pending=g=>g?.step===count(g?.h)
 const equal=(a,b)=>a.d===b.d&&a.h===b.h
 const expected=[[0,2,1],[1,0,2],[2,0,1],[2,0,1],[2,1,1,0],[1,3,1]]
 function valid(s,num){
  if(s.windMail===undefined)return true
  const ink=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)
  const flag=k=>k&&typeof k==='object'&&ink(k.color)&&
   (!k.patch?k.color==='#fa614e':num(k.id,Number.MAX_SAFE_INTEGER)&&Array.isArray(k.patch)&&k.patch.length===64&&Array.from(k.patch).every(ink))
  const meal=(r,packed=false)=>r&&typeof r==='object'&&num(r.h,5)&&num(r.food,3)&&
   (r.d===4||r.d===5)&&flag(r.kite)&&(packed?num(r.step,count(r.h)):
    r.step===undefined&&(!r.pet||r.pet.pet>=1&&num(r.pet.pet,3)&&num(r.pet.style,3)&&num(r.pet.full,9)))
  const book=s.windMail
  return s.n===12&&book&&typeof book==='object'&&Array.isArray(book.cards)&&book.cards.length<=12&&
   book.cards.every(r=>meal(r))&&new Set(book.cards.map(r=>r.h+'-'+r.d)).size===book.cards.length&&
   (!book.bag||meal(book.bag,true))
 }
 function packReady(){
  if(protectedSlot||S.n!==12||activeRide||travelTimer||preferences.open)return false
  return true
 }
 function show(title,html,actions,draw,act){
  panel(title,'<section class="picnicDay">'+html+'</section>',actions,draw)
  const owner=S,id=slot,view=$('body').querySelector('.picnicDay')
  const here=()=>owner===S&&id===slot&&view.isConnected&&modal.open&&!preferences.open
  for(const b of view.querySelectorAll('[data-kday]'))b.onclick=()=>{
   if(!here()||b.disabled)return
   act?.(b.dataset.kday,b)
  }
  return {view,here}
 }
 const b=(id,s,cls='',pressed=null)=>'<button data-kday="'+id+'" class="'+cls+'"'+(pressed==null?'':' aria-pressed="'+pressed+'"')+'>'+s+'</button>'
 const grid=(content,cls='')=>'<div class="dayRow '+cls+'">'+content+'</div>'
 const detail=s=>'<small>'+s+'</small>'
 const note=s=>'<p class="dayPrompt">'+s+'</p>'
 const friend=(h,n=60)=>portrait(npcs[h].en,n)
 const routeLabel=d=>storyVisit.trip(d)+' · '+districtName(d)
 const address=()=>routeLabel(0)+' · '+roomName('post')
 const galleryAction=()=>[name()+' · '+cards().length+'/12',shelf]
 const title=()=>bag()?name()+' · '+who(npcs[bag().h]):invite()
 const goPost=()=>storyVisit.visit(0,'post','mail',()=>letter())
 const move=()=>[address(),goPost]
 const opportunity=()=>[title(),()=>bag()?travelPage():goPost()]
 function link(root){
  if(S.n!==12)return
  const button=btn(icon('kite',31)+' '+title(),opportunity()[1],'picnicPost')
  button.id='partyLetter'
  root.append(button)
  if(cards().length)root.append(btn(art('K12',30)+' '+name()+' · '+cards().length+'/12',shelf))
 }
 function open(){
  if(S.n!==12)return
  if(post())return letter()
  if(bag())return travelPage()
  return goPost()
 }
 function letter(edit=false){
  if(S.n!==12||!post())return
  if(!edit&&bag())return travelPage()
  const text=t('Meet me across the bay! Invite a neighbour. Bring a kite and a snack. I’ll carry the string.','來海灣另一邊找我吧！邀請一位街坊，帶上風箏和茶點。我會帶齊風箏線。')
  const body='<div class="dotLetter">'+icon('dot',79)+'<span>'+text+detail('— '+t('Dot','點點'))+'</span></div>'
  const hosts=npcs.slice(0,6).map((n,h)=>b(h,friend(h)+'<span>'+who(n)+detail(t(...themes[h]))+'</span>','hostName',bag()?.h===h)).join('')
  const today=bag()
  const draw=()=>letter(edit)
  show(invite(),body+note(t('Who will help you fly it?','想邀請誰一起放風箏？'))+grid(hosts,'hostList'),
   [galleryAction(),[t('Read later','遲些再看'),closePanel]],draw,
   h=>prepare({h:+h,d:today?.d||4,food:today?.food||0,kite:today?.kite||flag()}))
 }
 function summary(g,withTitle=true){
  return '<div class="dayParcel">'+
   '<span class="dayHost">'+friend(g.h,73)+picture(g.food,48)+'</span>'+
   '<span>'+(withTitle?'<b>'+dest(g)+'</b>':'')+detail(food(g.food)+(g.food?' × 1':t(' · Free',' · 免費')))+detail(kind(g.kite))+'</span>'+
   '<img src="'+bayReunion.view(g.kite)+'" alt="'+kind(g.kite)+'"></div>'
 }
 function prepare(g){
  if(!post())return
  const h=g.h,host=who(npcs[h]),again=()=>prepare(g)
  const shores=[4,5].map(d=>b('d'+d,islandGuideFace(d,49)+'<span>'+districtName(d)+detail(d===4?t('Blossom shade','花樹下'):t('A star pool','星池邊'))+'</span>','',g.d===d)).join('')
  const treats=[0,1,2,3].map(f=>b('f'+f,picture(f,54)+'<span>'+food(f)+detail(f?'× '+qty(f):t('Free','免費'))+'</span>','',g.food===f)).join('')
  const missing=g.food&&!qty(g.food)
  const desc=missing?t('No '+food(g.food)+' in the bag. Choose the free buns or grow fruit at home.','背包沒有'+food(g.food)+'，可選免費麵包，或回家種水果。'):t('Nothing leaves the bag until the meal.','到野餐開餐時，才會用掉水果。')
  const back=[t('Change guest','更換朋友'),()=>letter(true)]
  const next=missing?[free(),()=>prepare({...g,food:0}),'primary']:[t('Choose a pattern','選擇圖案'),()=>patterns(g),'primary']
  show(name()+' · '+host,note(t('Where shall we fly the kite?','去哪裏放風箏？'))+grid(shores,'twoLeft')+
   note(t('Pick a shared snack.','選一份茶點。'))+grid(treats,'dayFood')+
   '<div class="dayReply '+(missing?'correction':'')+'" role="status">'+desc+'</div>',
   [back,next],again,k=>prepare({...g,[k[0]==='d'?'d':'food']:+k[1]}))
 }
 function patterns(g){
  const first=flag(),list=[sun(),...lifeKites().map(flag)]
  if(first.patch&&!list.some(k=>JSON.stringify(k)===JSON.stringify(first)))list.push(first)
  const draw=()=>patterns(g)
  const flagBtn=(k,index)=>b(index,'<img src="'+bayReunion.view(k)+'" alt=""><span>'+kind(k)+
   (JSON.stringify(first)===JSON.stringify(k)?detail(t('Festival','風箏節')):'')+'</span>','dayPrint')
  show(t('Pick a flag for the table','為餐桌選一面小旗'),
   note(t('We’ll copy the squares onto the kite and flag. Your original stays in the studio.','風箏和小旗都會用上這個圖案。原作會留在設計室。'))+
   grid(list.map(flagBtn).join(''),'dayFlags'),
   [[t('Change snack','更換茶點'),()=>prepare(g)],[t('Studio','設計室'),studio]],draw,
   k=>seal({...g,kite:list[+k]}))
 }
 function seal(g){
  const previous=bag()
  const hint=previous?t('This changes your packed invitation. Your photos and supplies stay safe.','這封信會取代手上的邀請信。相片和物資都會保留。'):
   t('You can leave the game after packing. Find Dot’s letter in your album to continue.','裝好後可以隨時休息。再打開相簿，找點點的信便可繼續。')
  const confirm=()=>{
   if(!packReady()||!post()||previous!==bag())return
   const next={...g,step:0}
   if(previous&&previous.h===g.h&&previous.d===g.d)next.step=previous.step
   if(g.food&&!qty(g.food))return prepare(g)
   S.windMail={cards:cards(),bag:next}
   if(!save())return
   refresh();sfx('got');travelPage()
  }
  show(t('Seal the picnic letter?','封好這封野餐信？'),summary(g)+note(hint),
   [[t('Back','返回'),()=>patterns(g)],[t('Pack','裝好'),confirm,'primary']],()=>seal(g))
 }
 function travelPage(){
  const g=bag()
  if(!g||S.n!==12)return
  const info=g.step?t('Tied knots','已打好的繩結')+' · '+g.step+'/'+count(g.h):t('Follow the little flag to your table.','跟隨小旗走到野餐桌。')
  const keep=completedLine(g)
  const edit=post()?[t('Edit letter','修改信件'),()=>letter(true)]:move()
  show(t('Packed and ready','野餐袋準備好了'),summary(g)+note(info)+keep,
   [edit,galleryAction(),[(crew.on?t('Together · ','結伴同行 · '):'')+routeLabel(g.d),()=>go(g),'primary']],travelPage)
 }
 function completedLine(g){
  const v=cards().find(r=>equal(g,r))
  return v?note(t('Sharing the meal will update your earlier photo.','一起開餐後就會更新上次的合照。')):''
 }
 function go(g){
  if(!g||!packReady())return
  if(S.club?.lens){S.club.lens=false;if(!save())return}
  travel(g.d,()=>{
   if(active(S.d)!==g)return
   walkTo(area.id)
   // An intentional trip for both players. Walking with the arrow pad
   // interrupts P2's own path without cancelling P1's approach.
   if(crew.on)crew.routeTo(27.86,17.14,()=>{crew.theta=-2.78})
  })
 }


 const themes=[
  ['Flying letters','空中信件'],['Bun flags','麵包小旗'],['Beacon code','燈塔暗號'],
  ['Water circle','小水滴旅行'],['Backwards bells','倒轉敲鈴'],['East wind','東風起']
 ]
 const clues=[
  ['Tie three parcel tags. Start with fruit. The boat sails last.','串起三張包裹標籤。水果排第一，小船最後出發。'],
  ['Give each friend one bun. Tie a number flag for the guests, the bakers, then everyone together.','每人一個麵包。先數客人，再數麵包師，最後數全部人。順序掛上數字旗。'],
  ['Continue the signal for three more flags. Read from left to right.','從左至右看，再掛三面旗，把訊號接下去。'],
  ['The cloud is already full. Trace the next drop until another cloud forms.','雲裏已經充滿水滴。跟着下一滴水走，直到再形成雲。'],
  ['Read the four beats from right to left. Keep both bells.','由右至左讀四拍。兩下鈴聲都要敲。'],
  ['My flag flies left. Where is the wind from? Where does it go? Which way must our kite face?','小旗飄向左邊！順序選出風從哪裏來、往哪裏吹、風箏要朝哪邊。']
 ]
 function hint(h,n){
  return [
   [['Red fruit makes a pie.','紅色水果可以做批。'],['What did we find at the bench?','在長椅上找到甚麼？'],['This one needs a sail.','這個要用上風帆。']],
   [['These are the three guests by the long mat.','長餐墊旁坐着三位客人。'],['How many faces are at the short mat?','短餐墊有多少張臉？'],['Now count every face.','再數一次全部人的臉。']],
   [['Look three flags back from the gap.','從空格往前數三面旗。'],['What comes just after a square?','正方形後面是甚麼？'],['The circle starts a new group of three.','圓形是新一組的開始。']],
   [['A heavy drop falls to the sea.','小水滴太重，掉進海裏。'],['What warms the water?','甚麼令水變暖？'],['Water vapour cools high up in the sky.','水蒸氣在高空冷卻。']],
   [['Start at the far right.','從最右邊開始。'],['The last chime comes first.','先敲靠右的鈴。'],['The two middle notes are alike.','中間兩拍一樣。'],['A shell started the old tune. Here it comes last.','上次由貝殼開始。今次它排最後。']],
   [['The wind blows away from the flagpole.','風從旗桿那邊吹來。'],['Look at the loose end, pointing left.','看鬆開的一端，它指向左邊。'],['Face the flagpole to catch the wind.','迎着旗桿，接住來風。']]
  ][h][n]
 }
 function labels(h){
  return [t(['Apple','Boat','Shell'],['蘋果','帆船','貝殼']),['2','3','5'],t(['Circle','Triangle','Square'],['圓形','三角形','正方形']),
   t(['Sun','Cloud','Rain'],['太陽','雲朵','雨點']),t(['Shell','Bell','Star'],['貝殼','鈴鐺','星星']),t(['North','East','South','West'],['北','東','南','西'])][h]
 }
 function mark(h,i){
  if(h===0)return art(pictures[i],41)
  if(h===1)return '<span class="bunChain">'+breadStamp(1,37)+'</span>'
  if(h===5)return '<b>'+['↑','→','↓','←'][i]+'</b>'
  return lessonArt.flake((h-2)*3+2,i)
 }
 function board(h,n,help){
  const row=(order,sel=-1)=>'<div class="knotRow">'+order.map((k,i)=>'<div'+(sel===i?' class="follow"':'')+'>'+mark(h,k)+detail(labels(h)[k])+'</div>').join('')+'</div>'
  if(!h)return '<div class="dayWeather">'+art('I01',42)+' → ? → '+art('I02',42)+'</div>'
  if(h===1)return '<div class="dayMats">'+[['Bo','Tess','Nori'],['Fig','Pip']].map((group,i)=>'<div class="'+(i===n||n===2?'follow':'')+'">'+group.map(w=>portrait(w,41)).join('')+detail(t(['Guests','Bakers'],['客人','麵包師'])[i])+'</div>').join('')+'</div>'
  if(h===2)return row([0,1,2,0,1],help?2+n:-1)
  if(h===3)return '<div class="dayWeather">'+art('I17',59)+' → '+(n===0?'?':art('I18',52))+ ' → '+(n===2?art('I16',48):'?')+' → '+art('I17',44)+'</div>'
  if(h===4)return row([0,1,1,2],help?3-n:-1)
  const tasks=t(['From?','Towards?','Face?'],['從哪裏來？','往哪裏吹？','朝哪一邊？'])
  return '<div class="dayWind"><span>← '+labels(5)[3]+'</span><svg aria-hidden="true" viewBox="0 0 200 115"><path stroke="#703b33" stroke-width="8" d="M166 10V93"/><path d="M164 14Q132 3 93 24T21 16L41 49L18 59Q57 78 93 67T164 55Z" fill="#f26352" stroke="#753c32" stroke-width="4"/><path d="M164 88H26L40 102M26 88L41 74" stroke="#137f78" stroke-width="6" fill="none"/></svg><span>'+labels(5)[1]+' →</span></div>'+note(tasks[n])
 }
 function signal(g=bag(),focus=0,miss=null,help=false){
  if(g!==bag()||g!==active(S.d)||!g)return
  if(pending(g))return serve(g)
  const {h,step:n}=g,duo=crew.on,turn=duo?n%2:0
  const keys=h===5?[1,3,0,2]:[1,2,0]
  const line=expected[h].map((k,i)=>'<div class="'+(i<n?'tied':i===n?'waiting':'')+'">'+(i<n?mark(h,k):i===n?'?':'·')+'</div>').join('')
  const prompts=labels(h)
  const options=keys.map((k,j)=>b(k,mark(h,k)+'<span>'+prompts[k]+'</span>','dayTie',j===focus)).join('')
  const need=duo?'P'+(turn+1)+' · ':''
  const status=miss!=null?'↻ '+prompts[miss]+' · '+t(...hint(h,n)):help?t(...hint(h,n)):
   (n?'✓ '+prompts[expected[h][n-1]]+' · ':'')+need+t('Choose the next knot.','選下一個繩結。')
  const controls=duo?t('P1 uses A D and E. P2 uses ← → and /. Take turns or tap.','玩家一按 A D 和 E，玩家二按 ← → 和 /。輪流按鍵或輕按圖案。'):t('Tap a knot or use A D and E.','點選繩結，或按 A D 和 E。')
  const html='<div id="kiteKnots"><div class="dayGuide">'+friend(h,66)+'<span>'+t(...clues[h])+'</span></div>'+
    board(h,n,help||miss!=null)+'<div class="dayRope">'+line+'</div>'+grid(options,h===5?'dayFour':'dayThree')+
    '<div class="dayReply '+(miss!=null?'correction':'')+'" role="status">'+status+'</div>'+detail(controls)+'</div>'
  const go=()=>signal(g,focus,miss,help)
  const {here}=show(who(npcs[h])+' · '+t(...themes[h])+' '+n+'/'+count(h),html,
   [[t('Hint','提示'),()=>signal(g,focus,null,true)],[t('Keep for later','下次繼續'),closePanel]],go,k=>tie(+k))
  const stage=$('kiteKnots'),buttons=[...stage.querySelectorAll('[data-kday]')]
  function tie(k){
   if(!here()||!packReady()||bag()!==g||active(S.d)!==g||g.step!==n)return
   if(k!==expected[h][n])return signal(g,keys.indexOf(k),k)
   g.step++
   if(!save())return
   sfx('got');signal(g,(focus+1)%keys.length)
  }
  function turnBy(diff){
   focus=(focus+keys.length+diff)%keys.length
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(focus===i)))
   buttons[focus].focus({preventScroll:true})
   buttons[focus].scrollIntoView({block:'nearest'})
  }
  stage.key=k=>{
   const cmd=['a','d','e','arrowleft','arrowright','/'].indexOf(k)
   if(cmd<0||!here())return false
   if(!duo||Math.floor(cmd/3)===turn){
    if(cmd%3===2)tie(keys[focus])
    else turnBy(cmd%3===0?-1:1)
   }
   return true
  }
  stage.pad=(p,press)=>{
   if(!here())return false
   const dir=press(14)||press(18)?-1:press(15)||press(19)?1:0,confirm=press(0)
   if(!dir&&!confirm)return false
   if(turn===p){
    if(dir)turnBy(dir)
    else if(document.activeElement?.closest('#actions,header'))return false
    else tie(keys[focus])
   }
   return true
  }
  if(miss!=null)stage.querySelector('.dayReply').scrollIntoView({block:'nearest'})
  else if(n>0&&!preferences.open)buttons[focus]?.focus({preventScroll:true})
 }


 function serve(g=bag(),substitute=false){
  if(!g||g!==bag()||!pending(g)||active(S.d)!==g)return
  const foodId=substitute?0:g.food,left=qty(foodId),missing=foodId&&left<1
  const fee=foodId?food(foodId)+' · '+left+' → '+(left-1):t('Free buns. Your fruit stays in the bag.','麵包免費，背包裏的水果會保留。')
  const desc=missing?t('No '+food(foodId)+' left. Keep your knots and use Fig’s free buns, or return later.','背包裏沒有'+food(foodId)+'。繩結會保留，可以改選免費麵包，或者下次回來。'):
   t('All tied! Set the table?','繩結都打好了！現在開餐嗎？')
  const board=summary({...g,food:foodId})+note(desc)+(!missing?'<div class="dayReply">'+fee+'</div>':'')+completedLine(g)
  const packed=()=>serve(g,substitute)
  let paid=false
  function deliver(){
   if(paid||!packReady()||g!==bag()||active(S.d)!==g||!pending(g))return
   if(foodId&&(!qty(foodId)||qty(foodId)!==left))return packed()
   paid=true
   const c=S.club
   const copy={h:g.h,d:g.d,food:foodId,kite:flag(g.kite)}
   if(c?.pet)copy.pet=bayFox.wardrobe()
   const others=cards().filter(r=>!equal(g,r))
   S.windMail={cards:[copy,...others]}
   if(foodId)c.food[foodId-1]--
   if(!save())return
   refresh();sfx('got')
   if(copy.pet)bayFox.celebrate(true)
   remember(copy,true)
  }
  const actions=[[t('Keep for later','下次繼續'),closePanel]]
  if(foodId)actions.push([free(),()=>serve(g,true),missing?'primary':''])
  if(substitute&&g.food&&qty(g.food))actions.push([food(g.food),()=>serve(g,false)])
  if(!missing)actions.push([t('Share now','一起開餐'),deliver,'primary'])
  show(name(),board,actions,packed)
 }
 const gratitude=[
  ['Every parcel has a home. Even the little tag on our picnic basket!','每個包裹都找到主人了，連野餐籃上的小標籤也配好了！'],
  ['Not a single bun left over. I drew our flag on the next batch.','麵包剛剛夠分。我在下一盤麵包上畫了我們的小旗。'],
  ['Our three flags are visible from the lighthouse. Wave to Dot!','從燈塔可以望到這三面旗。快跟點點揮手！'],
  ['One little drop went from the tea kettle to a cloud and back.','一滴小水珠從茶壺升到雲裏，又回來了。'],
  ['I played the bells backwards. Did you see Dot turn around?','我倒轉敲貝鈴，點點也跟着轉了個圈！'],
  ['We caught the east wind! I’ll stitch our flag onto the next sail.','我們接住東風了！我要把小旗的圖案縫在下一張風帆上。']
 ]
 function remember(r,fresh=false){
  if(!complete(r))return
  const lines=gratitude[r.h]
  const host=who(npcs[r.h])
  const notes=t(...lines)
  const sale=lifeStyle().displays?.[r.h]
  const extra=r.h===0&&sale?t(' I wore your jacket today.',' 今天我穿了你設計的衣服。'):r.h===1&&sale?t(' I brought your furniture to the table.',' 我帶了你設計的家具來。'):r.h===2&&sale?t(' Look at the pattern from my roof!',' 看，我把屋頂的圖案也帶來了！'):''
  const text=r.food?t('Shared one ','分享了 1 份')+food(r.food)+(fresh?t(' · Left in bag ',' · 背包剩餘 ')+qty(r.food):''):free()+t(' · Free',' · 免費')
  const desc=dest(r)+' · '+kind(r.kite)+(r.pet?' · '+townLife.petName(r.pet.pet):'')
  const body=bayReunion.frame(desc)+
   '<div class="familyLine"><b>'+kind(r.kite)+'</b><i>✦</i>'+text+'</div>'+
   '<div class="dayReply" role="status"><b>'+host+'</b>　'+notes+extra+'</div>'+
   detail(t('Reopen this photo with the clothes you wear today.','重開合照時，會穿上你當日的衣服。'))+'<div id="bayPrint"></div>'
  let live
  const actions=[galleryAction(),[bayReunion.photoLabel(),()=>live?.download()],[t('Explore','自由探索'),closePanel,'primary']]
  const {view}=show(dest(r),body,actions,()=>remember(r,fresh))
  const friend=bayReunion.photo(view,r.h+1,lifeStyle(),-.093)
  live=bayReunion.group(view,{host:r.h,friend,meal:r.food,shore:r.d,pet:r.pet,kite:r.kite,table:picnicArt.table})
 }
 function shelf(){
  const list=cards()
  const entries=list.map((v,j)=>b(j,friend(v.h,50)+'<span>'+dest(v)+detail(food(v.food))+'</span>','shelfCard')).join('')
  const intro=t('One photo per friend at each shore. Another visit updates that photo. Save a PNG to keep a favourite.','每位朋友在每個海岸有一張合照。再去一次會更新同一張相片。喜歡的合照可存成 PNG。')
  const buttons=[[t('Album','相簿'),album],move()]
  if(bag())buttons.push([t('Continue','繼續'),travelPage,'primary'])
  show(name()+' · '+list.length+'/12',note(intro)+(bag()?summary(bag()):'')+grid(entries,'shelfList'),buttons,shelf,k=>remember(list[+k]))
 }
 function arrive(){
  const g=active(S.d)
  if(!g)return
  if(complete(g))remember(g)
  else signal(g)
 }
 function visible(d){
  return S.n===12&&(d===4||d===5)&&(bag()?.d===d||cards().some(r=>r.d===d))
 }
 function pin(add){
  const r=active(S.d)
  if(!r||S.club?.lens)return
  add(area,icon('kite',24)+' '+who(npcs[r.h]),name()+' · '+who(npcs[r.h]),'person stopPin picnicFlag'+(complete(r)?'':' main'),3.11,arrive)
 }
 return {name,invite,area,hostPlace,open,link,opportunity,bag,active,complete,visible,valid,pin,shelf,remember,arrive}
})()

