// The Ink Moths play tricks on people in the street. Each trick matches one
// of six jobs. A child can fix it with that job or fetch somebody who can.
// Nothing runs out of time and nothing is ever lost.
const errands=(()=>{
 const book=[
  {en:'An Ink Moth hid my school bag!',zh:'墨影把我的書包藏起來了！',ask:['Whose footprints are these?','這是誰的腳印？']},
  {en:'An Ink Moth washed the colours off my painting!',zh:'墨影把我的畫弄得褪色了！',ask:['Which colour do these two make?','這兩種顏色混合後會變成甚麼？']},
  {en:'Achoo! An Ink Moth tickled my nose.',zh:'乞嗤！墨影弄得我鼻子癢癢的。',ask:['What comes next?','下一步要做甚麼？']},
  {en:'An Ink Moth took a letter out of my word!',zh:'墨影拿走了我的一個字！',ask:['What is missing?','少了哪一個？']},
  {en:'An Ink Moth knocked my bridge apart!',zh:'墨影把我的小橋弄斷了！',ask:['Which plank fits the gap?','哪一塊木板剛好填滿空位？']},
  {en:'An Ink Moth stopped my windmill toy!',zh:'墨影令我的風車玩具停了！',ask:['Which gear comes next?','接下來是哪個齒輪？']}
 ]
 const svg=(body,w=64,h=64)=>'<svg aria-hidden="true" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" stroke="#5a333a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+body+'</svg>'
 const prints=[
  '<ellipse cx="32" cy="41" rx="13" ry="11" fill="#8a5a44"/><circle cx="15" cy="27" r="6" fill="#8a5a44"/><circle cx="26" cy="16" r="6" fill="#8a5a44"/><circle cx="39" cy="16" r="6" fill="#8a5a44"/><circle cx="50" cy="27" r="6" fill="#8a5a44"/>',
  '<path d="M32 55V20M32 36L13 15M32 36L51 15" stroke="#8a5a44" stroke-width="8" fill="none"/>',
  '<path d="M20 9h22q6 14 0 27v18q-11 5-22 0V36q-6-13 0-27Z" fill="#8a5a44"/><path d="M20 38h22" />'
 ]
 const makers=[
  '<path d="M16 24L14 6L30 16L46 6L48 24Q56 52 32 55Q8 52 16 24Z" fill="#ffb066"/><path d="M24 33v4M40 33v4M28 44q4 4 8 0"/>',
  '<path d="M12 39Q12 13 36 13Q52 14 52 30Q50 52 30 52Q16 52 12 39Z" fill="#fff"/><path d="M50 26l11 4-11 6Z" fill="#ffb52e"/><path d="M40 25v3"/>',
  '<circle cx="32" cy="27" r="17" fill="#ffd9ae"/><path d="M14 24Q15 6 32 6T50 24Q32 15 14 24Z" fill="#d94b3d"/><path d="M26 28v3M38 28v3M27 37q5 4 10 0"/>'
 ]
 const blot=(...c)=>svg(c.map((v,i)=>'<path d="M32 9Q58 12 53 34Q55 57 31 54Q7 56 11 33Q8 11 32 9Z" transform="translate('+i*56+' 0)" fill="'+v+'"/>').join(''),64+56*(c.length-1))
 const care=[
  '<path d="M9 27h46v27H9Z" fill="#8fd3f0"/><path d="M19 28Q23 5 34 14Q46 6 45 28Z" fill="#fff"/>',
  '<path d="M12 22h32v22q0 10-16 10T12 44Z" fill="#fff3d6"/><path d="M44 27q12-1 11 8t-13 8" fill="none"/><path d="M15 28h26" stroke="#e8963c" stroke-width="6"/>',
  '<path d="M6 21v34M58 36v19M6 45h52" stroke-width="6"/><path d="M12 31h15v11H12Z" fill="#fff"/><path d="M27 28h30v15H27Z" fill="#8bb4f2"/>'
 ]
 const careNames=()=>t(['Tissue','Warm tea','Rest'],['紙巾','暖茶','休息'])
 const plank=n=>svg('<path d="M4 20h'+n*22+'v24H4Z" fill="#d99a52"/>'+Array.from({length:n-1},(_,i)=>'<path d="M'+(4+(i+1)*22)+' 20v24"/>').join(''),n*22+8)
 const gear=(big,c)=>{const r=big?23:14;return svg(Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+' 32 32)" d="M28 '+(32-r-6)+'h8v10h-8Z" fill="'+c+'"/>').join('')+'<circle cx="32" cy="32" r="'+r+'" fill="'+c+'"/><circle cx="32" cy="32" r="6" fill="#fff7de"/>')}
 // Every picture has a written clue. Changing language keeps the round and
 // the hint. Each question has an answer even without sound or colour.
 const rounds=job=>{
  if(job===0)return [0,1,2].map(i=>({
   show:svg(prints[i])+svg(prints[i]),clue:t(['Four soft toes','Three pointed toes','A sole with a small heel'],['四個圓圓的腳趾','三個尖尖的腳趾','鞋底還有一小塊鞋跟'])[i],
   pick:makers.map((v,k)=>[svg(v),t(['Cat','Duck','Child'],['小貓','小鴨','小朋友'])[k]]),right:i}))
  if(job===1)return [['#ffd83b','#e8463c',0],['#ffd83b','#3f86e0',1],['#e8463c','#3f86e0',2]].map(([a,b,right])=>({
   show:blot(a,b),clue:t(['Yellow + red','Yellow + blue','Red + blue'],['黃色 + 紅色','黃色 + 藍色','紅色 + 藍色'])[right],
   pick:[['#ff9330',t('Orange','橙色')],['#43b45c',t('Green','綠色')],['#8c56c4',t('Purple','紫色')]].map(([c,n])=>[blot(c),n]),right}))
  if(job===2)return [0,1,2].map(i=>({show:'<b>'+[t('First, wipe the nose.','先抹抹鼻子。'),t('Next, drink something warm.','然後喝點暖的。'),t('Last, a little lie-down.','最後躺一會兒。')][i]+'</b>',pick:care.map((v,k)=>[svg(v),careNames()[k]]),right:i}))
  if(job===3)return t([['fr _ end',['i','a','o'],0],['s _ hool',['k','c','t'],1],['tea _ her',['s','h','c'],2]],[['好朋＿',['友','有','右'],0],['＿校',['字','學','子'],1],['老＿',['思','市','師'],2]]).map(([w,a,right])=>({show:'<b class="bigWord">'+w+'</b>',pick:a.map(v=>['<b class="bigWord">'+v+'</b>','',v]),right}))
  if(job===4)return [[2,[1,2,3],1],[3,[3,1,2],0],[1,[2,3,1],2]].map(([n,a,right])=>({
   show:svg('<path d="M2 20h40v24H2ZM'+(42+n*22)+' 20h40v24h-40Z" fill="#d99a52"/>'+Array.from({length:n},(_,i)=>'<rect x="'+(42+i*22)+'" y="20" width="22" height="24" stroke-dasharray="4 4" fill="none"/>').join(''),84+n*22),
   clue:t('Gap in the bridge','小橋的空位')+' × '+n,
   pick:a.map(v=>[plank(v),v+t(v===1?' tile':' tiles',' 格')]),right}))
  const o='#ffb52e',b='#58aee6',wheels=[[1,o],[0,b],[1,b],[0,o]]
  const names=t(['Large gold','Small blue','Large blue','Small gold'],['大金色','小藍色','大藍色','小金色'])
  return [[0,1,[0,1,2]],[3,1,[1,0,3]],[2,3,[2,1,3]]].map(([a,b,choices])=>({
   show:[a,b,a].map(k=>gear(...wheels[k])).join('')+'<b class="bigWord">？</b>',
   clue:[a,b,a].map(k=>names[k]).join(' · '),pick:choices.map(k=>[gear(...wheels[k]),names[k]]),right:choices.indexOf(b)}))
 }
 function nudge(job,step,r){
  const answer=r.pick[r.right],part=answer[2]||answer[1]
  return [t('Follow the footprints. Try ','沿着腳印找找看。試試'),t('Mix the two paints. Try ','把兩種顏料混合。試試'),t('Look for ','找找看，試試'),t('Fill the gap with ','空位可以填入'),t('Count the empty squares. Try ','數一數空格。試試'),t('Repeat the pair. Try ','這兩個齒輪輪流出現。試試')][job]+'「'+part+'」'
 }
 const line=n=>t(book[n].en,book[n].zh)
 const fixed=n=>t(['Bag found!','Colours restored!','No more sneezes!','Word complete!','Bridge fixed!','It spins again!'],
  ['書包找到了！','畫作恢復色彩了！','不再打噴嚏了！','字母找回來了！','小橋修好了！','風車又轉動了！'])[n]
 const left=()=>Math.max(0,town.limit-town.calls())
 const asking=()=>players.here().filter(p=>p.ask&&!town.seen('help:'+p.ask.id))
 const qualified=(job,who)=>who===1?crew.on:town.data().badges.includes(job)
 const current=(p,ask)=>!!ask&&!!left()&&players.get(p.id)===p&&p.ask===ask&&p.scene===players.sceneKey()&&!town.seen('help:'+ask.id)
 const pay=alone=>alone?'+8 XP · +4 '+t('Shells','貝幣'):' +3 XP · +2 '+t('Shells','貝幣')
 function tip(p,who=0){
  const j=p.ask.trouble,job=town.jobName(j)
  if(!left())return t('You already helped three friends today.','今天已幫助了三位朋友。')
  if(j===2&&who!==1&&!qualified(j,0)&&satchel.count('tea')){
   return t('Give a cup of tea or call a friend with a doctor badge.','可以送一杯暖薑茶，或請有醫生徽章的朋友幫忙。')
  }
  return (who===1?t('P2 can help with any job.','玩家二可以幫忙處理任何工作。'):
   qualified(j,0)?job+t(' badge · Solve three puzzles.','徽章 · 完成三道小題目。'):
   t('This needs a ','這件事需要')+job+t(' badge. Call a friend to help.','徽章。請朋友來幫忙吧。'))
 }
 let trial=null,arrival=null,timer=0,roam=0,owner=null,scene='',pending=null
 function reset(){trial=null;arrival=null;timer=roam=0;scene=players.sceneKey();owner=S}
 players.on('reset',()=>{pending=null;reset()})
 // The daily record, job help, overlapping request steps and coins are a
 // single write. The source only sees success after the write is verified.
 function settle(p,ask,how,who=0){
  if(!current(p,ask)||how==='self'&&!qualified(ask.trouble,who))return false
  if(how==='tea'&&(ask.trouble!==2||!satchel.count('tea')))return false
  const alone=how!=='friend',xp=alone?8:3,shells=alone?4:2,key='help:'+ask.id
  if(!town.commit(c=>{
   if(how==='tea'){
    satchel.spend(c,'tea');c.kind++
    questBook.gifted(c,'tea',p.id)
   }
   c.bonus+=xp;c.kind+=alone?2:1
   if(alone)c.fame++
   town.remember(c,false)
   questBook.observed(c,'help',key)
  },shells,key,'favour',how+':'+ask.trouble))return false
  if(how==='tea')players.send({type:'gift',to:p.id,item:'tea'})
  players.solve(p.id,ask.id)
  trial=null;arrival=null;timer=8
  sfx('got')
  closePanel()
  toast(fixed(ask.trouble)+' '+pay(alone)+' · '+t('Kindness','愛心')+' +'+(how==='tea'?3:alone?2:1))
  return true
 }
 // Keep an unfinished bedside puzzle while the same call is active.
 // Both children can leave the card and return via the red mark.
 function progress(p){
  if(!p.ask)return ''
  if(arrival?.ask===p.ask)return arrival.ready?
   t('3/3 · Say thank you to finish.','3/3 · 向幫手道謝，完成求助。'):
   t('2/3 · Stay with your friend until help arrives.','2/3 · 留在朋友身旁，等候幫手到達。')
  if(trial?.ask===p.ask)return (trial.who?'P2 · ':'')+t('Puzzles solved ','已完成題目 ')+trial.step+'/3 · '+t('Continue or call a helper.','繼續解謎，或找人幫忙。')
  return t('1/3 · Visit, help and check in with your friend.','1/3 · 探望朋友，選擇幫忙方法，再完成求助。')
 }
 function resume(p,ask,who){
  if(trial?.ask===ask&&trial.who===who)return repair(p,ask,who,trial.step,trial.tried)
  return repair(p,ask,who)
 }
 function repair(p,ask,who=0,step=0,tried=[]){
  if(!current(p,ask)||!qualified(ask.trouble,who))return closePanel()
  trial={p,ask,who,step,tried}
  const job=ask.trouble,r=rounds(job)[step]
  const action=()=>fetchHelp(p,ask,who)
  panel((who?'P2 · ':'')+town.jobName(job)+' · '+(step+1)+'/3',
   '<div class="townPage fixIt" data-repair="'+job+'"><div class="shortCase">'+salonPortrait(players.style(p),43)+'<b>'+streetBar.nameOf(p)+'</b> · '+line(job)+'</div><p>'+t(...book[job].ask)+'</p><div class="fixShow">'+r.show+'</div>'+(r.clue?'<p class="caseClue">'+r.clue+'</p>':'')+
   '<div class="fixPick" id="fixPick"></div><p role="status" id="townNote">'+(tried.length?nudge(job,step,r):step?t('Yes!','答對了！'):pay(true))+'</p></div>',
   [[t('Ask for help','找人幫忙'),action],[t('Later','稍後'),closePanel]],()=>repair(p,ask,who,step,tried))
  r.pick.forEach(([html,name,spoken],i)=>{
   const b=btn(html+(name?'<span>'+name+'</span>':''),()=>{
    if(!current(p,ask))return closePanel()
    if(i!==r.right){
     $('townNote').textContent=nudge(job,step,r)
     b.classList.add('tried')
     if(!tried.includes(i))tried.push(i)
     return
    }
    sfx('step')
    if(step<2)return repair(p,ask,who,step+1)
    settle(p,ask,'self',who)
   })
   b.dataset.answer=i;b.setAttribute('aria-label',name||spoken)
   b.classList.toggle('tried',tried.includes(i))
   $('fixPick').append(b)
  })
 }
 function thank(a){
  const {p,ask,helper,who}=a
  if(a!==arrival||!current(p,ask))return
  const name=helper?streetBar.nameOf(helper):t('On-duty helper','值班職員')
  const job=town.jobName(ask.trouble)
  const drawing=helper?streetBar.card(helper,'<p class="mended">'+streetInk.picture(ask.trouble,46)+fixed(ask.trouble)+'</p>'):careersPath.crest(ask.trouble)
  panel(t('Help has arrived','幫手來了'),'<div class="townPage helped" data-arrived="'+ask.trouble+'">'+drawing+
   '<p><b>'+job+' · '+name+'</b>'+t(' helped ','已幫助')+streetBar.nameOf(p)+t('. Say thank you!','。一起道謝吧！')+'</p><p>'+pay(false)+' · '+t('Kindness +1','愛心 +1')+'</p></div>',
   [[t('Later','稍後'),closePanel],[lineText(24),()=>{
    if(arrival!==a||!current(p,ask))return closePanel()
    if(settle(p,ask,'friend',who))streetBar.say(24,helper?.id,who)
   },'primary']],()=>thank(a))
  if(helper)streetBar.paint(helper,'wave')
 }
 function fetchHelp(p,ask,who=0){
  if(!current(p,ask))return closePanel()
  if(arrival?.ask===ask){
   if(arrival.ready)return thank(arrival)
   arrival.waiting=true
   return closePanel()
  }
  const helper=players.get(players.call(ask.trouble,p))
  // A source without a matching player can always use the town's desk.
  // Never have an unrelated bystander impersonate a different profession.
  const assigned=helper&&helper!==p&&helper.badge&&helper.job===ask.trouble&&helper.scene===p.scene?helper:null
  const a=arrival={p,ask,helper:assigned,who,ready:!assigned,waiting:true}
  if(!assigned)return thank(a)
  closePanel()
  toast(town.jobName(ask.trouble)+' · '+streetBar.nameOf(assigned)+t(' is on the way!','正趕來幫忙！'))
 }
 function advanceHelp(){
  const a=arrival
  if(!a)return
  const {p,ask,helper,who}=a
  if(!current(p,ask)){arrival=null;return}
  if(!a.ready){
   if(players.get(helper.id)!==helper||helper.scene!==p.scene)a.helper=null
   else if(Math.hypot(p.x-helper.x,p.z-helper.z)>3.3||helper.route.length){
    if(helper.route.length)return
    a.helper=null
   }
   if(a.helper){
    players.hold(helper.id,4200)
    players.reply(helper.id,18,0)
   }
   a.ready=true
  }
  if(!a.waiting||!streetBar.nearby(p,who)||target||modal.open)return
  a.waiting=false
  thank(a)
 }
 function choices(p,who=0){
  if(!p.ask||!left())return []
  const ask=p.ask,job=ask.trouble,mine=qualified(job,who)
  const help=arrival?.ask!==ask?t('Ask for help','找人幫忙'):arrival.ready?t('Say thank you','向幫手道謝'):t('Wait together','一起等候')
  const choice=(label,alone)=>'<span>'+label+'</span> <small class="helpRate">'+pay(alone).trim()+'</small>'
  return [...(mine?[[choice((who?'P2 · ':'')+t('I can fix it','我來幫忙'),true),()=>resume(p,ask,who),'primary helpOption']]:[]),
   ...(job===2&&satchel.count('tea')?[[choice(t('Give ginger tea','送暖薑茶'),true),()=>settle(p,ask,'tea',who),'helpOption']]:[]),
   [choice(help,false),()=>fetchHelp(p,ask,who),mine?'helpOption':'primary helpOption']]
 }
 // The first request can use today's chosen profession. Subsequent calls
 // vary. A passer-by can always request company, even without a badge.
 function newCall(){
  if(!left()||asking().length)return
  const c=town.data(),job=c.job<0?2:c.job
  return players.ask((job+[0,2,5][town.calls()])%6)
 }
 function request(){
  if(!left()||town.paused())return
  const person=S,id=slot
  closePanel()
  const begin=()=>{
   if(person===S&&id===slot)pending={person,id,where:players.sceneKey(),tries:0}
  }
  if(!/^d[0-3]$/.test(players.sceneKey()))return travel(0,begin)
  begin()
 }
 function tick(dt){
  if(owner!==S||scene!==players.sceneKey())reset()
  if(!/^d[0-3]$/.test(scene)||town.paused()||modal.open||activeRide||travelTimer)return
  if(pending){
   if(pending.person!==S||pending.id!==slot||pending.where!==scene||!left()||target){pending=null;return}
   const id=asking()[0]?.id||newCall()
   if(id){pending=null;return streetBar.meet(id)}
   if(++pending.tries>=120){pending=null;toast(t('Look for a red ! near a friend.','留意朋友身旁紅色的「!」。'))}
   return
  }
  advanceHelp()
  if(modal.open)return
  timer+=dt;roam+=dt
  const c=town.data()
  if(roam>38&&c.moths&&town.level()>=3&&!town.struck()&&!c.sniffle&&!target){
   const guarded=c.shield
   if(town.commit(c=>{town.remember(c,true);if(guarded)c.shield=false;else c.sniffle=true},0,town.ticket('ink'))){
    streetBar.health()
    toast(guarded?t('Your umbrella kept an Ink Moth away!','守護傘擋住了墨影！'):t('Achoo! Try ginger tea or rest on your growth page.','乞嗤！試試喝暖薑茶，或到成長頁休息。'))
   }
   return
  }
  if(timer>22&&left()>0&&!asking().length&&!target){timer=9;newCall()}
 }
 const cure=()=>town.data().sniffle&&town.commit(c=>{c.sniffle=false},0,town.ticket('rest'))
 return {line,tip,progress,choices,tick,left,asking,request,cure,book,rounds,pay}
})()
