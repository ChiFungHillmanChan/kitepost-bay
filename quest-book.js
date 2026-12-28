// Requests from friends. Every step is something the game can see: a place,
// a talk, a gift, a phrase or a few things to gather. No step has a clock.
const questBook=(()=>{
 const book=townRules.book
 const XP=12,SHELLS=8
 // In front of the houses and trees, never behind them.
 const spots={0:[[11,20.75],[20.4,23.2],[27.4,18.2]],1:[[19.2,22.6],[24.6,15.4],[29.5,19.4]],2:[[16.2,19.4],[22.8,14.6],[31.6,17.4]],3:[[12.4,16.6],[22.6,17.4],[26.5,20.6]]}
 const paint={petal:'<path d="M32 8Q56 26 32 56Q8 26 32 8Z" fill="#ff9dbb"/>',acorn:'<path d="M16 26h32Q46 50 32 57Q18 50 16 26Z" fill="#d18a45"/><path d="M11 27Q14 12 32 12T53 27Z" fill="#8a5a3c"/><path d="M32 12V5"/>',
  glass:'<path d="M14 24L30 9L52 20L48 46L25 55L10 42Z" fill="#7fe3d8"/><path d="M22 27l9-8" stroke="#fff"/>',ribbon:'<path d="M8 18Q22 4 32 20T56 20V38Q44 52 32 38T8 38Z" fill="#ff8450"/>'}
 const picture=(k,n=34)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 64 64" stroke="#5a333a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none">'+paint[k]+'</svg>'
 const quests=()=>town.data().quests
 const state=q=>quests()[q.id],done=q=>town.data().done.includes(q.id)
 const step=q=>q.steps[state(q)?.step]
 const active=()=>book.filter(q=>state(q)&&!done(q))
 const open4=q=>!state(q)&&!done(q)&&town.level()>=q.level
 const giver=q=>players.contact(q.from).id
 // Only successful entries from the activity in question count. They share
 // its write, so a reload after the last answer cannot miss or double it.
 function observed(c,kind,event){
  for(const q of book){
   const s=c.quests[q.id],v=s&&q.steps[s.step]
   if(v?.did!==kind)continue
   if(!s.seen){s.seen=[];s.n=0}
   if(s.seen.includes(event))continue
   s.seen.push(event);s.n=s.seen.length
   if(s.n>=v.n)c.quests[q.id]=begin(q,s.step+1)
  }
 }
 function gifted(c,item,id){
  for(const q of book){
   const s=c.quests[q.id],v=s&&q.steps[s.step]
   if(v?.give===item&&players.contact(v.to)?.id===id)c.quests[q.id]=begin(q,s.step+1)
  }
 }
 const kidName=key=>{const p=players.contact(key);return t(p.en,p.zh)}
 const bits=n=>[1,2,4].filter(b=>n&b).length
 const title=q=>t(q.en,q.zh)
 const contents=gift=>Object.entries(gift).map(([id,n])=>satchel.title(id)+' × '+n).join(' · ')
 const pay=q=>'+'+XP+' XP · +'+SHELLS+t(' Shells',' 貝幣')+' · '+t('Kindness +2','愛心 +2')+' · '+contents(q.pay)
 const begin=(q,i)=>q.steps[i]?.did?{step:i,n:0,seen:[]}:{step:i,n:0}
 const district=v=>v.get?v.d:v.go??(v.talk||v.to?players.contact(v.talk||v.to).home:null)
 const presentAt=d=>!S.room&&!S.pier&&S.d===d
 function describe(v,s){
  const kid=v.talk||v.to,place=district(v),name=kid&&kidName(kid)
  if(v.get)return t('Gather ','收集')+t(...v.name)+' '+(s?bits(s.n)+'/3':'× 3')+' · '+districtName(place)
  if(v.go!==undefined)return t('Visit ','前往')+districtName(place)
  if(v.talk)return t('Talk to ','找')+name+t('','交談')+' · '+districtName(place)
  if(v.give)return t('Give ','送')+satchel.title(v.give)+t(' to ','給')+name+' · '+districtName(place)
  if(v.say!==undefined)return t('Tell ','對')+name+t(' ','說')+'「'+lineText(v.say)+'」 · '+districtName(place)
  const where=v.did==='word'?t('Bay Club · Words','海灣會 · 生字'):v.did==='case'?t('Jobs','職業'):t('Town streets','小鎮街道')
  return t(...v.name)+(s?' '+(s.seen?.length||0)+'/'+v.n:'')+' · '+where
 }
 const text=q=>step(q)?describe(step(q),state(q)):''
 const steps=q=>'<ol class="requestSteps">'+q.steps.map((v,i)=>{
  const s=state(q),checked=done(q)||i<s?.step
  return '<li'+(i===s?.step?' aria-current="step"':'')+(checked?' class="finished"':'')+'><b>'+(checked?'✓':i+1)+'</b><span>'+describe(v,i===s?.step?s:null)+'</span></li>'
 }).join('')+'</ol>'
 function reward(q){
  const list=Object.entries(q.pay).map(([id,n])=>'<span class="requestPrize">'+satchel.picture(id,27)+'<span>'+satchel.title(id)+' <b>× '+n+'</b></span></span>').join('')
  return '<div class="questReward"><b>'+(done(q)?t('Completed','已完成'):t('Reward','獎勵'))+'</b> <span>+'+XP+' XP</span> · <span>+'+SHELLS+t(' Shells',' 貝幣')+'</span> · <span>'+t('Kindness +2','愛心 +2')+'</span><div class="prizeLine">'+list+'</div></div>'
 }
 function introduction(q){
  const k=players.contact(q.from),p=players.profile(q.from)
  const icon=p?'<span class="letterHead"><span class="portraitDot">'+salonPortrait(players.style(p),68)+'</span>'+(done(q)?'':requestArt.stamp(q,36))+'</span>':requestArt.stamp(q,52)
  const label=p?'<small>'+players.label(p)+'</small>':''
  return '<div class="requestSender">'+icon+'<div><b>'+kidName(q.from)+' · '+districtName(k.home)+'</b>'+label+'<p>'+(done(q)?'<strong>'+t('Original request','原來的委託')+'</strong> ':'')+t(...q.ask)+'</p></div></div>'
 }
 function notice(q){
  if(done(q))return requestArt.answer(q)
  if(state(q))return ''
  if(!open4(q)){
   const xp=townRules.xpAt(q.level)-town.xp()
   return '<p class="requestNeed">'+t('Opens at level ','開放等級 ')+q.level+' · '+t('Earn ','還需 ')+xp+' XP'+t(' with stories, words or games.','，可以完成故事、學習生字或玩小遊戲。')+'</p>'
  }
  if(active().length===3)return '<p class="requestNeed">'+t('You have three requests. Finish one before taking another.','已接受三個委託。完成其中一個後，便能接受新委託。')+'</p>'
  return ''
 }
 function advance(q,change){
  const s=state(q)
  if(!s||done(q))return false
  const at=s.step,last=at===q.steps.length-1
  const ok=town.commit(c=>{
   change?.(c)
   if(!last){c.quests[q.id]=begin(q,at+1);return}
   delete c.quests[q.id];c.done.push(q.id);c.bonus+=XP;c.kind+=2
   satchel.stow(c,q)
  },last?SHELLS:0,last?'quest:'+q.id:town.ticket('step-'+q.id))
  if(!ok)return false
  sfx('got')
  if(last){
   const owed=town.data().gifts[q.id]
   toast(t('Quest complete! ','委託完成！')+(owed?t('Collect the rest in Requests.','餘下禮物可在委託頁領取。'):pay(q)))
  }else toast(title(q)+' · '+text(q))
  return true
 }
 function accept(q,p,who){
  if(!open4(q)||active().length>=3||!streetBar.nearby(p,who)||p.id!==giver(q))return
  if(town.commit(c=>{c.quests[q.id]=begin(q,0)},0,town.ticket('accept-'+q.id))){
   sfx('open');refresh();details(q)
  }
 }
 const meets=(q,id)=>{
  const v=step(q)
  return !!v&&players.contact(v.talk||v.to)?.id===id
 }
 // Pre-bind the exact step. Stale dialogue clicks cannot finish the next one.
 function choices(p,who=0){
  const result=[]
  for(const q of active())if(meets(q,p.id)){
   const v=step(q),current=()=>streetBar.nearby(p,who)&&v===step(q)&&meets(q,p.id)
   if(v.talk)result.push([title(q)+(state(q).step===2?t(' · Report back',' · 回覆'):t(' · Talk',' · 交談')),()=>{
    if(current()&&advance(q)){closePanel();players.reply(p.id,24,.3)}
   },'primary'])
   else if(v.give){
    // The help button shares this cup and advances both tasks.
    if(p.ask?.trouble===2&&v.give==='tea'&&satchel.count('tea')&&errands.left())continue
    const token=town.ticket('give-'+q.id)
    result.push(satchel.count(v.give)?[t('Give ','送出')+satchel.title(v.give),()=>{
     if(current()&&satchel.give(v.give,p,who,token)){sfx('got');closePanel();toast(title(q)+' · '+text(q))}
    },'primary']:[satchel.title(v.give)+' × 0 · '+t('Get some','前往購買'),()=>satchel.open(v.give)])
   }else if(v.say!==undefined)result.push([t('Say ','說')+'「'+lineText(v.say)+'」',()=>{if(current())streetBar.say(v.say,p.id,who)},'primary'])
  }
  const fresh=book.find(q=>giver(q)===p.id&&open4(q))
  if(fresh&&active().length<3)result.push([t('New quest','新委託')+' · '+title(fresh),()=>offer(fresh,p,who),'primary'])
  if(satchel.count('card')){
   const ticket=town.ticket('give-card')
   result.push([t('Send heart card','送心意卡')+' × '+satchel.count('card'),()=>{
    if(satchel.give('card',p,who,ticket)){sfx('got');closePanel();toast(t('Kindness +1','愛心 +1'))}
   }])
  }
  return result
 }
 function offer(q,p,who){
  if(!streetBar.nearby(p,who)||p.id!==giver(q))return
  panel(title(q),'<div class="townPage requestPage" data-offer="'+q.id+'">'+streetBar.card(p,'<p>'+districtName(players.contact(q.from).home)+'</p><p>'+t(...q.ask)+'</p>')+steps(q)+'<div class="offerReward">'+requestArt.stamp(q,48)+reward(q)+'</div></div>',
   [[t('Not now','稍後再說'),closePanel],[t('I will help!','我來幫忙！'),()=>accept(q,p,who),'primary']],()=>offer(q,p,who))
  streetBar.paint(p,'chat')
 }
 players.on('me:say',e=>{
  const heard=id=>e.audience.includes(id)
  const q=active().find(q=>{const v=step(q);return v.say===e.line&&heard(players.contact(v.to).id)})
  if(q)advance(q)
 })
 function gather(q,i,use=false){
  const v=step(q),s=state(q)
  if(!v?.get||!presentAt(v.d)||s.n&(1<<i)||use&&!satchel.count('lens'))return false
  const change=c=>{if(use)satchel.spend(c,'lens')}
  if(bits(s.n)===2){
   if(!advance(q,change))return false
  }else{
   if(!town.commit(c=>{change(c);c.quests[q.id].n|=1<<i},0,town.ticket('collect-'+q.id+i)))return false
   sfx('got');toast(t(...v.name)+' '+bits(state(q).n)+'/3')
  }
  refresh()
  return true
 }
 function pins(pin){
  if(S.room||S.pier)return
  for(const q of active()){
   const v=step(q)
   if(v?.get&&v.d===S.d)spots[v.d].forEach(([x,z],i)=>{
    if(state(q).n&1<<i)return
    const end=valid(x,z)?[x,z]:path(x,z).at(-1)||[x,z]
    pin({id:'quest-'+q.id+i,x:end[0],z:end[1],front:end},picture(v.get,32),t(...v.name)+' '+(i+1)+'/3','questPin',.9,()=>gather(q,i))
   })
  }
 }
 // Departures always go through the normal free journey, including returns
 // from an interior and the separate promenade at Glass Beach.
 function reach(d,fn){
  if(activeRide||travelTimer||town.paused())return
  const account=S,id=slot,arrive=()=>{if(S===account&&slot===id&&presentAt(d))fn?.()}
  if(d===2&&S.d===2&&S.pier){closePanel();return changeBoardwalk(false,arrive)}
  travel(d,arrive)
 }
 let destination=null,beat=0,tab=0
 players.on('reset',()=>{destination=null;tab=0})
 const find=(key,q=null,lens=false)=>{
  const friend=players.contact(key)
  reach(friend.home,()=>{
   destination={key,q,lens,v:q&&step(q),owner:S,id:slot,d:friend.home,tries:0}
  })
 }
 function visit(p,q,v,lens){
  if(!q)return streetBar.meet(p.id)
  if(step(q)!==v||!meets(q,p.id))return
  if(streetBar.nearby(p))return streetBar.open(p.id)
  if(lens){
   // Spend only at the destination, never on a cancelled flight, blocked
   // route, abandoned walk, changed task or failed transaction.
   return streetBar.meet(p.id,()=>{
    if(step(q)!==v||!streetBar.nearby(p)||!satchel.count('lens'))return false
    return town.commit(c=>satchel.spend(c,'lens'),0,town.ticket('lens-'+q.id))
   })
  }
  players.hold(p.id,4000)
  const dir=Math.abs(p.x-S.x)>Math.abs(p.z-S.z)?p.x<S.x?t('To your left','在你的左邊'):t('To your right','在你的右邊'):
   p.z<S.z?t('Towards the hills','靠近遠山的方向'):t('Towards the sea','靠近海邊的方向')
  const go=()=>{closePanel();if(step(q)===v&&players.get(p.id)===p)streetBar.meet(p.id)}
  panel(title(q),'<div class="townPage requestPage" data-way="'+q.id+'">'+streetBar.card(p,'<p>'+dir+' · '+districtName(S.d)+'</p><p>'+text(q)+'</p>')+'</div>',
   [[t('Find my own way','自己尋找'),closePanel],[t('Walk over','走到朋友身旁'),go,'primary']],()=>visit(p,q,v,false))
  streetBar.paint(p,'wave')
 }
 function entered(){
  if(S.room||S.pier||town.paused())return
  for(const q of active()){
   const v=step(q)
   if(v.go===S.d){if(advance(q))refresh();return}
  }
 }
 function tick(){
  if(modal.open||travelTimer||activeRide||town.paused())return
  if(destination){
   const f=destination
   if(f.owner!==S||f.id!==slot||!presentAt(f.d)||f.q&&step(f.q)!==f.v){destination=null;return}
   const k=players.contact(f.key)
   if(!players.here().some(p=>p.id===k.id)&&!(f.tries%12))players.bring(k.id)
   const p=players.here().find(p=>p.id===k.id)
   if(p){destination=null;visit(p,f.q,f.v,f.lens)}
   else if(++f.tries>=120){destination=null;toast(t('Your friend is away. Try the quest book again.','朋友暫時離開了。請從任務簿再試。'))}
  }
  if(++beat%12===0)entered()
 }
 const wantsHelp=()=>active().some(q=>step(q).did==='help')
 const canLens=q=>{
  const v=step(q)
  if(!v)return false
  if(v.get)return true
  if(v.give&&!satchel.count(v.give)||!v.talk&&!v.to)return false
  const k=players.contact(v.talk||v.to)
  return !presentAt(k.home)||!streetBar.nearby(players.get(k.id))
 }
 function follow(q,lens=false,index=-1,paid=false){
  const v=step(q)
  if(!v?.get||!presentAt(v.d))return
  const prefix='quest-'+q.id,rows=markers.filter(m=>m.o.id?.startsWith?.(prefix))
  const m=index<0?rows.sort((a,b)=>distance(a.o)-distance(b.o))[0]:rows.find(m=>m.o.id===prefix+index)
  if(!m)return
  if(!lens)return walk(m.o,m.fn)
  walk(m.o,()=>{
   if(v!==step(q)||!gather(q,+m.o.id.slice(prefix.length),!paid))return
   if(v===step(q))follow(q,true,-1,true)
  })
 }
 // A free control for each real action. The lens walks the entire collection
 // route, or leads straight to a named friend without stopping at the map.
 function lead(q=active()[0],lens=false,index=-1){
  const v=q&&step(q)
  if(!v||activeRide||travelTimer)return
  if(v.did==='word')return townLife.words()
  if(v.did==='case')return careersPath.open()
  if(v.did==='help'){
   // Three verified calls already count as today's good deed. Recording
   // one of those calls cannot open, charge or pay for a fourth incident.
   if(!errands.left()){
    if(town.calls()===town.limit&&advance(q))details(q)
    return
   }
   return errands.request()
  }
  if(v.give&&!satchel.count(v.give))return satchel.open(v.give)
  if(v.talk||v.to)return find(v.talk||v.to,q,lens)
  reach(district(v),()=>{
   if(step(q)!==v)return
   if(v.get)follow(q,lens,index)
   else entered()
  })
 }
 function useLens(q=active()[0]){
  if(!satchel.count('lens'))return satchel.open('lens')
  if(!q||!canLens(q))return
  lead(q,true)
 }
 function lensPicker(){
  const eligible=active().filter(canLens)
  panel(satchel.title('lens')+' × '+satchel.count('lens'),
   '<div class="townPage"><p>'+t('One lens walks you to a friend or gathers the remaining pieces in one walk. Other steps are free.','每次使用一個放大鏡，帶你走到朋友身旁，或沿路收集餘下的物品。其他步驟都免費。')+'</p><div id="lensRoutes" class="townList"></div>'+
   (eligible.length?'':'<p>'+t('No walk needed yet. Keep your lens for later.','目前不需要帶路，放大鏡可以留待下次使用。')+'</p>')+'</div>',
   [[t('Requests','委託'),()=>open(2)],[t('Back','返回'),()=>satchel.open('lens')]],lensPicker)
  for(const q of eligible){
   const route=btn('<span><b>'+title(q)+'</b><small>'+text(q)+'</small></span>',()=>useLens(q),'townCard')
   route.dataset.lens=q.id;$('lensRoutes').append(route)
  }
 }
 const waiting=()=>active().length+Object.keys(town.data().gifts).length
 function next(q){
  const v=step(q)
  if(v.get)return t('Walk to the next piece','走到下一件物品旁')
  if(v.go!==undefined)return t('Go to ','前往')+districtName(v.go)
  if(v.did==='word')return t('Open word cards','打開生字卡')
  if(v.did==='case')return t('Choose a shift','選擇工作')
  if(v.did==='help')return errands.left()?t('Find a friend','尋找求助的朋友'):t('Record today’s help','記下今天的幫忙')
  if(v.give&&!satchel.count(v.give))return t('Get ','購買')+satchel.title(v.give)
  return t('Find ','去找')+kidName(v.talk||v.to)
 }
 const button=(html,fn,kind,id,cls='')=>{
  const el=btn(html,fn,cls)
  el.dataset[kind]=id
  return el
 }
 function actions(q){
  const buttons=[],due=town.data().gifts[q.id]
  if(due){
   const claim=town.ticket('claim-'+q.id)
   const can=Object.keys(due).some(id=>satchel.room(town.data(),id))
   buttons.push(button(can?t('Collect gifts','領取禮物'):t('Make room','騰出空位'),()=>{
    if(!can)return satchel.open(Object.keys(due)[0])
    if(satchel.claim(q,claim)){open(2);toast(t('Gifts collected!','已領取禮物！'))}
   },'claim',q.id,'primary'))
  }else if(state(q)){
   buttons.push(button(next(q),()=>lead(q),'next',q.id,'primary'))
   if(canLens(q)&&satchel.count('lens'))buttons.push(button(satchel.picture('lens',22)+t('Lead me','自動帶路')+' × '+satchel.count('lens'),()=>useLens(q),'lens',q.id))
  }else if(open4(q)&&active().length<3){
   buttons.push(button(t('Go and ask','去找朋友'),()=>find(q.from),'ask',q.id,'primary'))
  }
  return buttons
 }
 function giftNotice(q){
  const due=town.data().gifts[q.id]
  return due?'<p class="giftNotice">'+t('Waiting for space · ','朋友代為保管 · ')+contents(due)+'</p>':''
 }
 function details(q){
  const v=step(q)
  panel(title(q),'<div class="townPage requestPage" data-details="'+q.id+'">'+(done(q)?notice(q)+introduction(q):introduction(q)+notice(q))+
   steps(q)+reward(q)+giftNotice(q)+'<div id="requestActions" class="row"></div><div id="choosePiece"></div></div>',
   [[t('Requests','委託'),()=>open(2)],[t('Close','關閉'),closePanel]],()=>details(q))
  $('requestActions').append(...actions(q))
  if(v?.get)for(let i=0;i<3;i++){
   const token=button(picture(v.get,27)+'<span>'+t(...v.name)+' '+(i+1)+((state(q).n>>i)&1?' ✓':'')+'</span>',()=>lead(q,false,i),'piece',String(i))
   token.disabled=!!(state(q).n&(1<<i));$('choosePiece').append(token)
  }
 }
 function open(n=tab){
  tab=n
  const names=t(['Story','Jobs','Requests','Help'],['主線','職業','委託','求助'])
  panel(t('Quest book','任務簿'),'<div class="townPage questPages"><div class="townTabs" id="questTabs" role="group"></div><div id="questSummary"></div><div class="townList" id="questList"></div></div>',
   [[t('Handy things','道具'),()=>satchel.open()],[t('My growth','我的成長'),()=>careersPath.open()],[t('Close','關閉'),closePanel,'primary']],()=>open(n))
  names.forEach((name,i)=>{
   const b=btn(name,()=>{open(i);$('questTabs').children[i].focus()},i===n?'selected':'')
   b.setAttribute('aria-pressed',i===n);b.dataset.page=i;$('questTabs').append(b)
  })
  const card=(pic,head,copy,cls,...buttons)=>{
   const el=document.createElement('section');el.className='townCard '+cls
   el.innerHTML='<span>'+pic+'</span><div><h4>'+head+'</h4><small>'+copy+'</small><div class="row"></div></div>'
   el.querySelector('.row').append(...buttons);$('questList').append(el);return el
  }
  const summary=$('questSummary')
  if(n===0){
   summary.innerHTML=storyRibbon()
   if(S.n===orders.length){
    const links=document.createElement('div')
    links.className='row center festivalLinks'
    links.append(btn(t('Back to the kite festival','重溫風箏節'),celebrate,'primary'),btn(t('My album','我的相簿'),album))
    summary.append(links)
   }
   const list=orders.map((q,i)=>i)
   if(S.n>0&&S.n<12)list.unshift(...list.splice(S.n,1))
   for(const i of list){
    const q=orders[i],p=npcs.find(v=>v.en===q.npc),now=i===S.n,over=i<S.n
    const found=finds.slice(i*3,i*3+3).filter(f=>present(f.i)).length
    const task=over?t('Clues 3/3 · Delivered · Puzzle solved','線索 3/3 · 已交回 · 已解謎'):
     t('Find the clues','尋找線索')+' '+found+'/3 · '+t('Return to ','回去找')+who(p)+' · '+t('Solve the puzzle','完成解謎')
    const reward=(over?t('Collected','已領取'):t('Souvenir','紀念品'))+' · '+titleOf(q.keep)+' · +30 XP'
    const action=over?[btn(t('See souvenir','查看紀念品'),()=>souvenir(i))]:now?[btn(found===3?t('Deliver to ','交回給')+who(p):t('Open story','打開故事'),journal,'primary')]:[]
    const copy=who(p)+' · '+districtName(p.d)+'<br>'+t(lines[i],requests[i])+'<br>'+task+'<br>'+reward+
     (over?'<br>'+t('Replay · +3 XP','重玩 · +3 XP'):!now?'<br>'+t('Complete story ','先完成故事 ')+i:'')
    card(portrait(p.en,48),q.id+' · '+titleOf(q.name)+(over?' ✓':''),copy,now?'ready':over?'':'shut',...action).dataset.story=q.id
   }
  }else if(n===1){
   const c=town.data()
   summary.textContent=t('Try a shift at any desk. Earn a badge to help friends on the street.','每份工作都可體驗。考取徽章後，就能在街上運用專長幫助朋友。')
   if(!c.jobs.length)card(icon('jobs',46),town.baby()?t('Grow to level 5','升到 5 級'):t('Choose your first job','選擇第一份職業'),'Lv '+town.level()+' · '+town.xp()+' XP'+(town.baby()?'<br>'+careersPath.milestone():''),'',btn(t('My growth','我的成長'),()=>careersPath.open(),'primary'))
   for(const [i,j] of townRules.jobs.entries()){
    const s=careersPath.status(i),badge=c.badges.includes(i),mine=c.jobs.includes(i)
    const info=careersPath.brief(i),stats=careersPath.statNames()[j.stat]+' '+s.stat+'/'+s.need
    const progress=t('Cases ','個案 ')+s.done+'/'+s.cases+' · '+stats
    const copy='<b>'+info.name+' · '+info.place+'</b><br>'+info.reason+'<br>'+progress+'<br>'+careersPath.prize()+
     (badge?'':s.ready?'<br>'+t('Cases and points complete.','個案和數值已達標。'):'<br>'+careersPath.need(i))
    const next=badge?t('Uniform','制服'):mine&&s.ready?t('Badge test','考取徽章'):t('Steps and uniform','步驟和制服')
    card(careersPath.crest(i),town.jobName(i)+(badge?' ✓':mine?t(' trainee','見習生'):''),copy,badge||mine&&s.ready?'ready':'',
     btn(next,()=>careersPath.profile(i,1),mine&&s.ready?'primary':''),
     btn(mine?t('Go to work','去工作'):t('Try a day','工作體驗'),()=>careersPath.work(i),s.ready?'':'primary')).dataset.career=i
   }
  }else if(n===2){
   const count=active().length
   summary.textContent=t('Active requests ','已接受委託 ')+count+'/3 · '+(count===3?t('Finish one before taking another.','完成一項後，可再接受新委託。'):t('Take your time. No deadline.','沒有時限，慢慢完成。'))
   const rank=q=>town.data().gifts[q.id]?-1:state(q)?0:open4(q)?1:done(q)?3:2
   for(const q of book.slice().sort((a,b)=>rank(a)-rank(b))){
    const s=state(q),over=done(q),ready=open4(q),k=players.contact(q.from)
    const place=kidName(q.from)+' · '+districtName(k.home)
    const status=over?t('Complete','已完成'):s?(s.step+1)+'/3 · '+text(q):ready?t(...q.ask):t('Opens at level ','開放等級 ')+q.level
    const cardLine=place+'<br><b>'+status+'</b>'+giftNotice(q)
    const el=card(requestArt.stamp(q,52),title(q)+(over?' ✓':''),cardLine,over||s?'ready':ready?'':'shut',
     ...actions(q),button(over?t('Reply and rewards','回信及獎勵'):t('View steps and rewards','步驟及獎勵'),()=>details(q),'detail',q.id))
    el.dataset.quest=q.id
   }
  }else{
   const calls=errands.asking(),left=errands.left()
   summary.textContent=t('Helped today ','今天已幫助 ')+town.calls()+'/'+town.limit+' · '+t('Total ','累計 ')+town.data().helps
   if(left)for(const p of calls)card('<span class="mothSlip"><b class="sos">!</b>'+streetInk.picture(p.ask.trouble,50)+'</span>',streetBar.nameOf(p)+' · '+players.label(p),
    districtName(S.d)+' · '+town.jobName(p.ask.trouble)+'<br>'+errands.line(p.ask.trouble)+'<br>'+errands.tip(p)+'<br><b>'+errands.progress(p)+'</b>',
    'ready',btn(t('Go','前往'),()=>{closePanel();streetBar.meet(p.id)},'primary'))
   if(left)card(icon('jobs',42),t('Help a friend','幫助朋友'),
    t('Look for a red ! on the street. Choose how to help.','在街上找紅色「!」，選擇幫忙的方法。')+'<br>'+
    t('Use your badge · Solve three puzzles · ','運用徽章專長 · 完成三道小題目 · ')+errands.pay(true)+'<br>'+
    t('Call a helper and say thank you · ','請幫手前來並道謝 · ')+errands.pay(false),'',
    ...(!calls.length?[btn(t('Find a friend','尋找求助的朋友'),errands.request,'primary')]:[]))
   card(icon('star',42),t('Today','今天'),left?t('Up to ','最多還有 ')+left+t(' more friends may need you.',' 位朋友需要幫忙。'):t('Everyone is fine. Thank you!','大家都沒事了，謝謝你！'),left?'':'ready')
  }
 }
 function meetFriend(key){
  const p=players.profile(key)
  if(!p)return
  if(players.here().includes(p)){
   closePanel();return streetBar.meet(p.id)
  }
  find(key)
 }
 return {open,meetFriend,active,waiting,gifted,observed,choices,pins,tick,entered,lead,lensPicker,useLens,wantsHelp,book,text,state,spots}
})()
streetBar.extras.push(errands.choices,questBook.choices)
