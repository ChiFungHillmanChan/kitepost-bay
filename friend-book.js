// A visitor can always be found again after a rotation. A page is a
// suggestion for an existing game, never a new quest, payment or login.
const friendBook=(()=>{
 const title=()=>t('Friend book','朋友冊')
 const badges=[
  '<circle cx="30" cy="47" r="6" fill="#ef743d"/><path d="M24 14Q30 1 36 14M11 42C22 33 10 16 30 14S39 32 49 42Z" fill="#ffcf4a"/><path d="M22 24L20 32" stroke="white"/>',
  '<path d="M8 17h44v30H8Z" fill="#fff9dc"/><path d="m9 18 21 17 21-17M9 46l15-15m27 15L36 31" fill="#ffe8ae"/><circle cx="30" cy="34" r="6" fill="#ee6054"/>',
  '<path d="M15 30h30l-4 20H19Z" fill="#6ab7ed"/><path d="m25 32 1 13m8-13-1 13" stroke="#326787"/><path d="M13 30Q7 24 19 20Q23 7 38 17Q54 18 47 31Z" fill="#fff8dc"/><circle cx="30" cy="12" r="6" fill="#ee534d"/>',
  '<rect x="11" y="10" width="38" height="40" rx="4" fill="#90daca"/><path d="M30 11V50M11 30H49" fill="none"/><path d="m30 16 11 14-11 14-11-14Z" fill="#ffb44b"/>',
  '<path d="M10 32h40l-8 13H18Z" fill="#f47f56"/><path d="M10 48q6-6 13 0 6 6 13 0 6-6 13 0" stroke="#287eab" fill="none"/><circle cx="23" cy="25" r="8" fill="#f55b55"/><circle cx="37" cy="24" r="9" fill="#ffd365"/><path d="M30 13q10 4 12-4-9-1-12 4" fill="#49be62"/>',
  '<rect x="9" y="12" width="42" height="35" rx="4" fill="#308271"/><path d="M19 37l10-17 11 17Z" fill="#ffe8aa" stroke="#fff4cb"/><path d="M34 47h12" stroke="white"/>',
  '<path d="M30 8v42M17 50h26" fill="none"/><path d="M6 13h39l9 10-9 10H6Z" fill="#f8b156"/><path d="M17 23h21m-4-5 5 5-5 5" fill="none" stroke="white"/>',
  '<path d="M13 13h34l-4 37H17Z" fill="#bae8fd"/><path d="M15 31q9-6 16 0t14 0l-2 19H17Z" fill="#49afd9"/><path d="M37 22h9m-10 7h9m-9 8h8" stroke="white"/>',
  '<path d="M13 13h17v21h15v13" fill="none" stroke-width="8"/><circle cx="13" cy="13" r="7" fill="#8af5d1"/><circle cx="45" cy="47" r="7" fill="#ffbb31"/><path d="m44 7-9 13h8l-3 9 13-14h-9Z" fill="#ffec69"/>',
  '<path d="m30 6 19 15-19 19-19-19Z" fill="#f87e80"/><path d="M11 21h38M30 6v34l-6 8 8 5" fill="none"/><path d="M16 41l8 5 8-5v10l-8-5-8 5Z" fill="#ffca54"/>',
  '<path d="m8 14 22 5 22-5v33l-22 5-22-5Z" fill="#ffdf80"/><path d="M30 17Q20 10 11 12v31q9-2 19 3 10-5 19-3V12q-9-2-19 5v29" fill="#fff6dd"/><path d="m17 22 7 2m-7 6 6 2m14-8 6-2m-6 10 6-2" stroke="#458793"/>',
  '<path d="M12 28h36v22H12Z" fill="#fed787"/><path d="m5 28 25-19 25 19Z" fill="#ea7657"/><path d="M22 34h16v16H22Z" fill="#97dadd"/><path d="M30 35v14"/>'
 ]
 // These 12 actual routes cover all ten Bay Club games. The host, location,
 // saved progress and scoring come from the same desk as the ordinary path.
 const notes={
  sunny:[25,'I close my eyes and hum the bells on the pier. Can you remember their order?','我喜歡閉上眼睛，哼出碼頭的鐘聲。你能記住響鐘的次序嗎？'],
  tak:[30,'I drew a tiny street map. Follow the numbers to help Pip deliver the mail.','我畫了一張小小的街道圖。跟着數字走，幫小白送信吧！'],
  momo:[15,'I paint the cake boxes. Can you count out the change at the bakery?','我負責在蛋糕盒上畫花。你可以幫忙算出要找回的零錢嗎？'],
  bean:[7,'A lovely window has two matching sides. Find the missing pane across the middle.','花窗兩邊的圖案一樣漂亮。從中線開始數，找出欠缺的玻璃吧。'],
  yu:[20,'I pack fruit for the boat. Check the stripes before the boat leaves.','我把水果送上小船。一起看看有斜紋的格子應該放甚麼。'],
  chestnut:[3,'I make picture cards from things I see on walks. Try reading one with me.','我把散步時看到的東西畫成字卡。一起讀讀看吧。'],
  coral:[45,'I want to hang a sign by the sea. Put the letters in order for me!','我想在海邊掛一塊招牌。請幫我把字母排好。'],
  finn:[35,'A drop at a time, I fill the tank. How many more drops to the red line?','我一滴一滴地注水，還要多少滴才到紅線呢？'],
  pearl:[13,'My favourite moment is when the little lamp lights up. Join the two ends of the wire.','我最喜歡小燈亮起的一刻。試試把電線兩端接起來。'],
  nova:[40,'These ribbons have a secret pattern. Which colour flies next?','風箏的彩帶藏着一個規律。下一條是甚麼顏色呢？'],
  mei:[4,'I found dots and stripes on a trip. Can you match their English words?','我在旅途中找到圓點和條紋。你能配上正確的英文詞語嗎？'],
  leaf:[5,'My first window was just two little panes. Can you make the other side match?','我做的第一扇花窗只有兩塊玻璃。你能把另一邊也拼好嗎？']
 }
 const emblem=(k,size=52)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 60 60"><g stroke="#643837" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">'+badges[k.i]+'</g></svg>'
 const home=(key)=>townRules.neighbours.find(k=>k.key===key)
 const onStreet=p=>players.here().includes(p)
 function open(d=S.d<4?S.d:0,focus=''){
  const profiles=new Map(townRules.neighbours.map(k=>[k.key,players.profile(k.key)]))
  const all=townRules.neighbours.filter(k=>profiles.get(k.key))
  if(!all.some(k=>k.home===d))d=all[0]?.home??0
  const cards=all.filter(k=>k.home===d)
  const total=all.filter(k=>S.club?.wins.includes(notes[k.key][0])).length
  const caption=t('Find a friend or try a favourite game.','找朋友，或試玩朋友喜歡的遊戲。')
  panel(title(),'<section class="townPage friendsPage" data-cover="'+d+'"><div class="friendIntro"><b>'+caption+'</b><small>'+t('Played ','已玩 ')+total+'/'+all.length+'</small></div>'+
   '<div id="friendTabs" role="group" aria-label="'+t('District','地區')+'"></div><div id="friendLeaves"></div></section>',
   [[t('Say something','講話'),()=>streetBar.phrases()],[t('Close','關閉'),closePanel]],()=>open(d))
  for(let n=0;n<4;n++){
   const b=btn(districtName(n),()=>{open(n);$('friendTabs')?.children[n]?.focus()},d===n?'selected':'')
   b.dataset.friendHome=n;b.disabled=!all.some(k=>k.home===n)
   b.setAttribute('aria-pressed',String(d===n));$('friendTabs').append(b)
  }
  for(const k of cards){
   const p=profiles.get(k.key),tip=townLife.playTip(notes[k.key][0])
   const name=streetBar.nameOf(p),here=onStreet(p)
   const state=p.ask?t('Needs help','需要幫忙'):here?t('Nearby','在附近'):districtName(d)
   const el=btn('<span class="portraitDot">'+salonPortrait(players.style(p),68)+'</span>'+
    '<span class="buddyText"><b>'+name+'</b> <small>'+players.label(p)+'</small><span>'+state+' · Lv '+p.level+'</span></span>'+
    '<span class="favouriteTag">'+emblem(k,40)+'<span>'+(tip.done?'✓ ':'')+tip.name+'</span></span>',()=>page(k.key))
   el.dataset.friendKey=k.key;$('friendLeaves').append(el)
   if(focus===k.key){el.focus({preventScroll:true});readingPlace.ensure(el)}
  }
  if(!all.length)$('friendLeaves').textContent=t('No friends here yet. Visit another street.','這裏暫時沒有朋友。請到其他街道看看。')
 }
 function favourite(key){
  const k=home(key)
  if(!k||!Object.hasOwn(notes,key))return null
  const [id,en,zh]=notes[key]
  return {id,message:t(en,zh),art:emblem(k,60),tip:townLife.playTip(id)}
 }
 function page(key,chat=null){
  const k=home(key),p=players.profile(key)
  const f=favourite(key)
  if(!k||!p||!f)return open()
  const {id,message,art,tip}=f
  const back=()=>chat&&streetBar.nearby(players.get(chat.id),chat.who)?streetBar.open(chat.id,chat.who):open(k.home,key)
  const meet=p.ask?t('Help ','幫助'):t('Find ','去找')
  const area=onStreet(p)?t('Nearby','在附近'):districtName(k.home)
  const prize=tip.done?t('Play again · +3 XP','再玩一次 · +3 XP'):t('First win · ','首次完成 · ')+'<span class="earnedAmount">+10 XP · '+t('5 Shells','5 貝幣')+'</span>'
  panel(streetBar.nameOf(p)+' · '+t('Favourite game','喜歡的遊戲'),'<section class="townPage personalLeaf" data-cover="'+k.home+'">'+
   streetBar.card(p,'<small class="friendPlace">'+area+'</small>')+
   '<div class="friendLetter">'+art+'<p>'+message+'</p></div>'+
   '<div class="friendHost">'+tip.stamp+'<div><b>'+tip.name+' · '+(id%5+1)+'</b><small>'+tip.guide+' · '+tip.zone+'</small><small>'+prize+'</small></div></div>'+requestArt.past(key)+'</section>',
   [[chat?t('Back','返回'):title(),back],
    ...(!chat?[[meet+streetBar.nameOf(p),()=>questBook.meetFriend(key),'visitBuddy']]:[]),
    [t('Go to game','前往遊戲'),()=>tip.go(()=>open(k.home,key)),'primary tryFavourite']],()=>page(key,chat))
  streetBar.paint(p,S.calm?'still':p.ask?'wave':['cheer','wave','spin'][k.i%3])
  const link=$('actions').querySelector('.visitBuddy')
  if(link)link.dataset.friendMeet=key
  $('actions').querySelector('.tryFavourite').dataset.friendPlay=id
 }
 return {title,open,page,favourite}
})()
