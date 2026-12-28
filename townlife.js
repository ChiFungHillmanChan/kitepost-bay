// Bay Club uses the current player's v4 transaction and the existing outdoor
// approach points. Nothing in the story depends on joining the club.
const townLife=(()=>{
 const fresh=()=>({words:[],wins:[],moves:{},beds:[0,0,0],food:[0,0,0],pet:0,full:0,
  rest:false,mail:[],style:0,donated:0})
 const num=(n,cap)=>Number.isSafeInteger(n)&&n>=0&&n<=cap
 const ids=(a,n)=>Array.isArray(a)&&a.length<=n&&new Set(a).size===a.length&&a.every(i=>num(i,n-1))
 const trio=(a,n)=>Array.isArray(a)&&a.length===3&&a.every(i=>num(i,n))
 function valid(c){
  return !!c&&(c.tended===undefined||num(c.tended,7))&&(c.snacks===undefined||Array.isArray(c.snacks)&&c.snacks.length<=c.full&&c.snacks.every(v=>num(v,2)))&&(c.table===undefined||Array.isArray(c.table)&&c.table.length<=c.donated&&c.table.every(v=>num(v,2)))&&
   (c.lens===undefined||typeof c.lens==="boolean")&&ids(c.words,53)&&wordWalkCards.check(c)&&(c.mixups===undefined||ids(c.mixups,53))&&ids(c.wins,50)&&(c.placard===undefined||num(c.placard,49)&&c.placard>=45&&c.wins.includes(c.placard))&&ids(c.mail,8)&&trio(c.beds,9)&&trio(c.food,9999)&&
   num(c.pet,3)&&num(c.full,9)&&num(c.style,3)&&num(c.donated,12)&&typeof c.rest==='boolean'&&
   (c.bumper===undefined||typeof c.bumper==='boolean')&&
   !!c.moves&&typeof c.moves==='object'&&!Array.isArray(c.moves)&&Object.entries(c.moves).every(([id,s])=>
    String(+id)===id&&num(+id,49)&&num(s,clubGames.count(+id)-1))
 }
 const data=()=>S.club??=fresh()
 const clubTitle=()=>t('Bay Club','海灣會')
 const small=s=>'<small>'+s+'</small>'
 const note=s=>'<p class="clubNote">'+s+'</p>'
 const grid=(s,cls='')=>'<div class="clubGrid '+cls+'">'+s+'</div>'
 const a=(k,body,cls='',disabled=false)=>'<button data-club="'+k+'" class="'+cls+'"'+(disabled?' disabled':'')+'>'+body+'</button>'
 const list=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const frames=['#f6a458','#78d9d7','#ed93b6']
 const petName=i=>t(['','Peach','Dew','Berry'][i],['','桃桃','露露','莓莓'][i])
 const crop=i=>t(['Apple','Pear','Berry'][i],['蘋果','梨子','莓果'][i])
 const svg=(body,n)=>'<svg viewBox="0 0 100 100" width="'+n+'" height="'+n+'" aria-hidden="true" stroke="#513548" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
 function fruit(i,n=40){
  const shape=['M50 31C5 9 6 73 33 88Q42 92 50 87Q64 96 78 81C101 42 81 16 50 31Z',
   'M36 35Q48 10 63 34C62 47 88 56 83 75C76 99 21 99 16 75Q14 60 26 53Q34 44 36 35Z',
   'M14 40Q15 19 51 27Q88 20 88 42Q84 68 53 92Q46 97 25 67Q14 53 14 40Z'][i]
  return svg('<path fill="'+['#ff6b51','#e2d247','#f2709f'][i]+'" d="'+shape+'"/><path stroke-width="6" d="M50 33Q49 15 59 9" fill="none"/><path fill="#83c85a" d="M50 23Q31 25 26 7Q47 4 50 23Z"/><path stroke="white" stroke-width="6" d="M28 48l5-8"/><path stroke-width="5" d="M41 61v3m21-3v3"/><path d="M48 69q4 5 9 0" fill="none"/>',n)
 }
 function animal(i=1,n=74,style=0,happy=false){
  const c=frames[i-1]
  return svg('<path d="M59 83Q98 89 95 55Q81 61 77 42Q64 38 55 67Z" fill="'+c+'"/>'+
   '<ellipse cx="49" cy="72" rx="25" ry="22" fill="#fff4dc"/><path fill="'+c+'" d="M13 39Q-1 6 10 7L35 20Q48 16 62 20L87 7Q98 7 85 39C106 90 -7 90 13 39Z"/>'+
   '<path d="M15 18L28 24L18 30ZM71 24L85 18L79 30Z" fill="#f88f87" stroke="none"/>'+
   '<path d="M19 56Q27 38 49 53Q72 38 79 56Q78 73 49 73T19 56" stroke="none" fill="#fff3de"/>'+
   '<path d="'+(happy?'M26 46q5-8 10 0M61 46q5-8 10 0':'M31 41v6M66 41v6')+'" stroke-width="5" fill="none"/>'+
   '<path fill="#4f3545" d="M45 51h8l-4 4Z"/><path d="M42 56q7 8 14 0" fill="none"/><path stroke="#e96c67" stroke-width="5" d="M20 52h5m46 0h5"/>'+
   '<path fill="'+c+'" d="M24 83q5-12 13 0l-5 10q-11 3-8-10M70 83q-5-12-13 0l5 10q11 3 8-10"/>'+
   (style?'<path fill="'+['','#ffce42','#ed6262','#8ea7ff'][style]+'" d="M36 82L26 65L49 75L70 65L62 83L49 77Z"/><circle cx="49" cy="76" r="5" fill="white"/>':''),n)
 }
 function receipt(r){
  if(r.source==='word'&&num(r.word,52))return ' · '+dictionary[r.word].join(' ')
  if(r.source==='shift'&&dutyBook.cases.flat().includes(r.caseId))return ' · '+parkArt.title()[r.caseId]
  if(r.source==='challenge'&&num(r.stage,49))return ' · '+clubGames.title(r.stage)+' '+(r.stage%5+1)
  if(r.source!=='harvest'&&r.source!=='parcel')return ''
  return (num(r.crop,2)?' · '+crop(r.crop):'')+(r.source==='parcel'&&num(r.to,7)?' → '+name(r.to):'')
 }
 const kinds=()=>t(['Word walk','Play trails','Kitchen garden','Pet nook','Gift post','Club jobs','My passport','Community picnic'],['生字散步','遊戲小徑','小菜園','寵物窩','禮物郵局','海灣會職業','成長護照','愛心野餐'])
 const face=(h,n=54)=>h<6?portrait(npcs[h].en,n):islandGuideFace(h-2,n)
 const name=h=>h<6?who(npcs[h]):h===6?t('Buzz','小蜜'):t('Nova','小星')
 const district=h=>h<6?npcs[h].d:h-2
 const mentor=h=>h<6?npcs[h].en:'friend'
 const glyph=(i,n=43)=>[()=>icon('book',n),()=>icon('park',n),()=>fruit(1,n),()=>animal(S.club?.pet||1,n,S.club?.style),
  ()=>icon('bag',n),()=>icon('jobs',n),()=>icon('map',n),()=>icon('kite',n)][i]()
 const back=(fn=open,label=clubTitle())=>[label,fn]
 // Only live buttons may spend a crop or complete a step, including after
 // a slot change, backing out of a trade, and switching languages.
 function show(title,html,redraw,act,buttons=[back()]){
  panel(title,'<section class="bayBook">'+html+'<div id="clubMsg" role="status"></div></section>',buttons,redraw)
  const view=$('body').querySelector('.bayBook'),owner=S
  for(const b of view.querySelectorAll('button[data-club]')){
   b.onclick=()=>{if(view.isConnected&&modal.open&&!preferences.open&&!b.disabled&&owner===S&&!protectedSlot)act(b.dataset.club)}
  }
  const focus=view.querySelector('button:enabled')||$('actions').querySelector('button')
  focus?.focus({preventScroll:true})
 }
 function commit(fn,why,amount=0){
  if(protectedSlot||!Number.isSafeInteger(S.money+amount))return false
  const c=data()
  fn(c)
  S.money+=amount
  if(!save(why))return false
  if(why)sfx('got')
  return true
 }
 function msg(s){const m=$('clubMsg');if(m){m.textContent=s;m.scrollIntoView({block:'nearest'})}}
 const badge=()=>{
  const c=S.club
  $('bayLife').innerHTML=animal(c?.pet||1,43,c?.style)+'<span>'+(c?.lens?'Aa · ':'')+clubTitle()+'</span>'
  nameButton('bayLife',clubTitle()+' · L')
 }
 let buddy=null
 function follow(){
  if(!buddy)return
  const f=courierMotion.fox
  buddy.hidden=!f||activeRide||patrol.active()||!bayFox.awake()||!!f.fade
  if(buddy.hidden)return
  const [u,v]=world.project(f.x,f.height+.185,f.z)
  buddy.style.left=Math.round(u)+'px';buddy.style.top=Math.round(v)+'px'
 }
 function grow(c){
  c.beds=c.beds.map(v=>v&&v%3!==0?v+1:v)
  for(const v of c.beds)if(v)c.tended=(c.tended||0)|(1<<cropKind(v))
  if(c.beds.every(v=>v&&v%3===0))c.bumper=true
 }
 function open(){
  const c=data()
  const stage=c.beds.filter(v=>v&&v%3===0).length
  const first=!c.pet?3:!c.beds.some(Boolean)&&!c.food.some(Boolean)?2:stage?2:!c.words.length?0:1
  const labels=[c.words.length+'/53',c.wins.length+'/50',stage?t('Ready ','可採收 ')+stage:c.beds.filter(Boolean).length+'/3',
   c.pet?petName(c.pet)+' · '+c.full+'/9':t('Free adoption','免費領養'),c.mail.length+'/8',rankCount()+'/3',
   t('My stamps','我的印章'),c.donated+'/12']
  show(clubTitle(),'<div class="clubScene">'+animal(c.pet||1,80,c.style,true)+'<div><b>'+t('Next stop','下一站')+' · '+kinds()[first]+'</b>'+
   small([t('Find words on the way.','一邊走一邊找生字。'),t('Visit friends to play.','去找朋友玩遊戲。'),stage?t('Pick your fruit!','可以摘水果了！'):t('Plant a snack together.','一起種水果做小食。'),t('Choose a little flying fox!','選一隻小飛狐吧！')][first])+'</div></div>'+
   (c.lens?a('stopLens',icon('star',28)+t(' Show story stars again',' 恢復故事星星'),'primary'):'')+
   grid(list(8,i=>a('tab'+i,glyph(i)+'<span>'+kinds()[i]+small(labels[i])+'</span>',i===first?'primary':'')),'clubMenu')+(c.pet?a('meal',icon('book',28)+' '+supperName()):''),
   open,k=>k==='meal'?supper():k==='stopLens'?toggleLens():[words,trails,garden,pet,post,jobs,passport,picnic][+k.slice(3)](),[[t('Back to town','回到小鎮'),closePanel]])
 }
 // The first 36 words describe the landmark, not the collectible. They
 // remain available after the label has gone into the story bag.
 const dictionary=[
  'mailbox 信箱','awning 雨篷','bench 長椅','mint 薄荷','menu 餐牌','blanket 毯子','bell 鈴鐺','flag 旗幟','rope 繩子',
  'fence 圍欄','waterwheel 水車','pump 水泵','pear 梨子','basket 籃子','cloth 布料','stone 石頭','mist 霧氣','ruler 尺子',
  'arch 拱門','gate 閘門','hut 小屋','pool 水池','sand 沙子','shade 陰涼處','ticket 門票','railing 欄杆','path 小徑',
  'map 地圖','deck 平台','wall 石牆','slope 斜坡','hill 山丘','porch 門廊','album 相簿','telescope 望遠鏡','spool 線軸',
  'rabbit 兔子','fox 狐狸','bear 熊','otter 水獺','turtle 烏龜','paw print 爪印','builder 建築工人','traveller 旅行家',
  'post office 郵局','bakery 麵包店','cottage 小木屋','job centre 職業中心','wheel 摩天輪','carousel 旋轉木馬','boat 小船','blossom 花朵','star 星星'
 ].map(s=>[s.slice(0,s.lastIndexOf(' ')),s.slice(s.lastIndexOf(' ')+1)])
 function places(){
  return [...finds.map(f=>[f.d,f.id,locationOf(f.i)]),...npcs.map(n=>[n.d,n.en,who(n)]),
   ...['post','bakery','cottage','jobs'].map(k=>[0,k,roomName(k)]),[2,'wheel',t('Shell Wheel','貝殼摩天輪')],[2,'lantern',t('Carousel','旋轉木馬')],
   [2,'boat',t('Boats','小船')],[4,'heart',t('Bloom tree','花樹')],[5,'heart',t('Star dome','觀星台')]]
 }
 function decorate(pin){
  buddy=null
  const c=S.club
  if(bayFox.awake()){
   buddy=btn('',pet,'clubBuddy')
   buddy.hidden=true
   buddy.setAttribute('aria-label',petName(c.pet)+' · '+kinds()[3])
   buddy.title=buddy.getAttribute('aria-label')
   $('pins').prepend(buddy)
  }
  if(S.room||S.pier)return
  if(c?.lens){
   for(const f of finds)if(f.d===S.d&&present(f.i))pin(f,'',itemName(f.i),'find gem',modelHeight(f.i),()=>{})
  }
  const spots=places()
  for(const marker of markers){
   const {b,o}=marker,i=spots.findIndex(([d,id])=>d===S.d&&b.dataset.pin===id)
   if(i<0)continue
   const label=dictionary[i].join(' · ')
   b.title+=' · '+label
   if(!c?.lens)continue
   const read=()=>lesson(i)
   marker.fn=read;b.onclick=()=>walk(o,read)
   b.className='wordPin'+(c.words.includes(i)?' known':'')
   b.innerHTML=c.words.includes(i)?'✓':'Aa'
   b.title=(c.words.includes(i)?t('Review','溫習'):t('Read a picture','看圖學字'))+' '+(i+1)+' · '+wordWalkCards.alt(i)
   b.setAttribute('aria-label',b.title)
  }
 }
 function go(d,id,fn){
  travel(d,()=>{
   function find(){
    const m=markers.find(m=>m.b.dataset.pin===id)
    const point=m?.o||finds.find(f=>f.id===id)
    if(point)walk(point,fn)
   }
   if(S.pier)walkBridge(false,find);else find()
  })
 }
 function toggleLens(){
  if(!commit(v=>{v.lens=!v.lens}))return
  const c=data()
  if(c.lens&&dayTrip()){travel(0);return}
  if(c.lens&&S.room)exitRoom(true)
  else closePanel()
  if(c.lens&&S.pier)walkBridge(false)
  toast(c.lens?t('Tap Aa to learn. Open Bay Club to restore stars.','點 Aa 學生字。打開海灣會可恢復星星。'):t('Town signs restored.','已恢復小鎮標記。'))
 }
 function words(d=dayTrip()?0:S.d){
  const c=data(),spots=places(),weak=(c.mixups||[]).filter(n=>c.words.includes(n))
  const practise=c.words.length?grid(a('practice',icon('star',26)+(c.practice?t(' Resume',' 繼續練習'):t(' Practise',' 看圖配字')))+(weak.length?a('misses',t('Try missed words','重溫錯題')+' · '+weak.length):'')):''
  const tabs=grid(list(6,i=>a('zone'+i,districtName(i),i===d?'selected':'')),'three')
  const items=spots.map(([zone,id,title],i)=>zone!==d?'':a('learn'+i,(c.words.includes(i)?'✓ ':'')+title+small(dictionary[i].join(' · ')),c.words.includes(i)?'mint':'')).join('')
  show(kinds()[0]+' · '+c.words.length+'/53',
   a('island-notes',islandNotes.title()+' · '+islandNotes.total()+'/100　›')+
   a('lens',icon('language',28)+' '+(c.lens?t('Turn off word signs','關閉生字標記'):t('Show Aa signs in town','在街上顯示 Aa 標記')),'primary')+
   practise+(c.lesson?a('resumeWord',t('Continue at ','繼續前往')+spots[c.lesson.i][2]):'')+
   note(t('Tap a place to walk there. A new word earns 1 Shell and 2 XP, and waters your garden.','選擇地點就會自動前往。學會一個新詞可得 1 貝幣和 2 經驗值，還能為菜園澆水。'))+tabs+grid(items),
   ()=>words(d),k=>{
    if(k==='practice'||k==='misses')return practice(k==='misses')
    if(k==='resumeWord'){
     const i=c.lesson.i
     return go(spots[i][0],spots[i][1],()=>lesson(i))
    }
    if(k==='island-notes')islandNotes.book()
    else if(k==='lens')toggleLens()
    else if(k.startsWith('zone'))words(+k.slice(4))
    else{const i=+k.slice(5);go(d,spots[i][1],()=>lesson(i))}
   })
 }
 function lesson(i){
  const c=data()
  if(c.lesson?.i!==i&&!commit(v=>v.lesson=wordWalkCards.draw(i,[])))return
  askWord(false)
 }
 function practice(weak=false){
  const c=data()
  if(!c.practice||weak&&!c.practice.weak){
   const q=wordWalkCards.practise(c,weak)
   if(!q)return words()
   if(!commit(v=>v.practice={...q,weak}))return
  }
  askWord(true)
 }
 function askWord(drill){
  const c=data(),key=drill?'practice':'lesson',q=c[key]
  if(!q)return words()
  const {i,choices,reverse,tries}=q,pair=dictionary[i],[d]=places()[i]
  const art=wordWalkCards.image,example=blank=>wordWalkCards.example(i,pair,blank)
  const label=(drill?q.weak?t('Second try','重溫錯題'):t('Word practice','生字練習'):districtName(d))+' · '+(i+1)+'/53'
  const backToWords=[kinds()[0],()=>words(d)]
  const top=reverse?'<b lang="en">'+pair[0]+'</b>'+small(t('Which picture fits?','哪一幅圖最合適？')):
   '<b>'+(drill&&!tries?t('Name this picture','看圖猜字'):pair[1])+'</b>'+small(t('Which word fits?','哪個英文詞合適？'))
  const clue=tries===2?example(true):tries?note(reverse?wordWalkCards.alt(i):t('Look for a word that starts with ','找一個開頭是這字母的詞語 · ')+pair[0][0].toUpperCase()):''
  const buttons=choices.map((id,n)=>a(n,reverse?art(id):'<span lang="en">'+dictionary[id][0]+'</span>')).join('')
  show(label,'<div class="clubScene wordTask">'+(reverse?'':art(i))+'<div>'+top+'</div></div>'+
   clue+'<div class="guessRow'+(reverse?' reverse':'')+'">'+buttons+'</div>'+
   a('hint',tries===2?t('Learn this pair','看看圖和詞語'):tries?t('Try a sentence','試試填空'):t('Show me a clue','給我提示'))+
   (drill?note(t('Practice is free. A first try without help clears a missed word.','練習不計貝幣。第一次就自己答對，可以從錯題簿移走這個詞。')):''),
   ()=>askWord(drill),k=>{
    if(c[key]!==q)return
    if(k==='hint'&&q.tries===2){
     const learn=()=>show(t('Study card','學習卡'),'<div class="clubScene">'+art(i)+'<div><b>'+pair.join(' · ')+'</b></div></div>'+example(false),
      learn,null,[[t('Try it','試一試'),()=>askWord(drill),'primary'],backToWords])
     return learn()
    }
    if(k==='hint'||choices[+k]!==i){
     if(!commit(v=>{
      q.tries=Math.min(2,q.tries+1)
      if(!(v.mixups??=[]).includes(i))v.mixups.push(i)
     }))return
     askWord(drill)
     const clue=k==='hint'?t('Look again.','再看看。'):t('Try again. ','再試一次。')+(reverse?wordWalkCards.alt(choices[+k]):dictionary[choices[+k]].join(' · '))
     const feedback=$('clubMsg')
     $('body').querySelector('.wordTask').after(feedback)
     feedback.textContent=clue
     queueMicrotask(()=>{if(feedback.isConnected)readingPlace.ensure(feedback)})
     return
    }
    const won=!drill&&!c.words.includes(i),growing=won&&c.beds.some(v=>v%3)
    const clear=drill&&!q.tries&&c.mixups?.includes(i)
    if(!town.commit(courier=>{
     const v=c
     delete v[key]
     if(won){v.words.push(i);grow(v)}
     if(drill){
      v.lastWord=i;v.picturesNext=!reverse
      if(clear)v.mixups=v.mixups.filter(j=>j!==i)
     }
     questBook.observed(courier,'word','bay:'+i)
    },won?1:0,town.ticket('word:'+i),'word'))return
    if(won)sfx('got')
    const done=()=>show('✓ '+pair.join(' · '),'<div class="clubScene wordTask">'+art(i)+'<div>'+districtName(d)+small(c.words.length+'/53'+(won?t(' · +1 Shell · +2 XP',' · +1 貝幣 · +2 XP'):t(' · Review',' · 溫習')))+'</div></div>'+
     example(false)+(clear?note(t('You remembered! This word has left your retry list.','你記得了！這個詞已經從錯題簿移走。')):'')+
     (growing?growthNote():'')+(drill?a('again',t('Next card','下一題'),'primary'):''),done,
     ()=>practice(q.weak&&c.words.some(n=>c.mixups?.includes(n))),
     [backToWords,[t('Explore','自由探索'),closePanel,drill?'':'primary']])
    done()
   },[backToWords,[t('Town','小鎮'),closePanel]])
 }
 function growthNote(){
  const ready=data().beds.filter(v=>v&&v%3===0).length
  return note(t('Your plants grew! Ready to pick · ','植物長大了！可以採收 · ')+ready+'/3')
 }
 // Stage numbers for each plant run from dry to watered to ripe. A walk,
 // story find or game can water all beds, with no dependency on wall time.
 const stock=()=>'<div class="clubStock">'+list(3,i=>'<span>'+fruit(i,33)+crop(i)+' × '+data().food[i]+'</span>')+'</div>'
 function care(i,seed){
  if(!num(i,2)||!num(seed,2))return false
  const c=data(),v=c.beds[i],type=cropKind(v)
  if(cropStage(v)===2||v&&v%3===0&&c.food[type]>=9999)return false
  return commit(vs=>{
   if(!v)vs.beds[i]=seed*3+1
   else if(v%3===1){vs.beds[i]++;vs.tended=(vs.tended||0)|(1<<type)}
   else{vs.food[type]++;vs.beds[i]=0}
  })
 }
 // Keep the three pocket illustrations and the actual kitchen garden
 // on the same numbered pots. They never advance a crop while drawing.
 function sprout(v,n=53){
  if(!v)return svg('<path d="M27 72H73" stroke="#ab7962" stroke-width="7" stroke-dasharray="6 11" />',n)
  const kind=Math.ceil(v/3)-1
  if(v%3===0)return fruit(kind,n)
  const wet=v%3===2
  return svg('<path d="M50 97V44" fill="none" stroke-width="6"/>'+
   '<path fill="#94d758" d="M50 75C18 72 12 56 10 39C32 33 47 50 50 75Z"/>'+
   '<path fill="#65ba66" d="M50 71C81 71 92 50 93 30C65 29 52 46 50 71Z"/>'+
   '<path d="m30 52 11 12m19-5 15-13" stroke="#437949" stroke-width="4"/>'+
   (wet?'<path fill="#fff8d9" d="M36 35Q10 31 27 15Q36 9 42 17Q44 1 57 5Q69 10 61 19Q79 11 80 24Q80 38 64 35Q76 53 59 55L50 44Q38 61 30 48Q27 42 36 35Z"/><circle cx="50" cy="30" r="12" fill="#ffbd37"/><path d="M81 66Q68 82 81 85Q92 82 81 66Z" fill="#77dff1"/>':
    '<path d="M50 54C16 34 42 16 56 10Q77 37 50 54Z" fill="#b6df58"/>'),n)
 }
 const growing=()=>S.club?.beds?.filter(v=>v&&v%3).length||0
 function potStrip(){
  const pots=S.club?.beds||[0,0,0]
  return '<div class="potStrip">'+pots.map((v,i)=>{
   const label=t('Pot ','花盆 ')+(i+1)+' · '+(v?crop(Math.ceil(v/3)-1)+' '+((v-1)%3+1)+'/3':t('Empty','空置'))
   return '<span title="'+label+'" role="img" aria-label="'+label+'" data-bed="'+v+'">'+sprout(v,37)+'</span>'
  }).join('')+'</div>'
 }
 function garden(seed=0){
  const c=data()
  const beds=list(3,i=>{
   const v=c.beds[i],type=Math.ceil(v/3)-1,phase=v?(v-1)%3:-1
   const label=[t('Plant','播種'),t('Water','澆水'),t('Growing','生長中'),t('Harvest','採收')][phase+1]
   const picture=phase<0?'<b>＋</b>':sprout(v,phase===2?55:53)
   return a('plot'+i,'<div class="clubPlot">'+picture+'</div>'+label+small(crop(v?type:seed)),'plot',phase===1)
  })
  const packets=satchel.count('feed'),greens=growing(),key=town.ticket('use-feed')
  const dose=packets?t('Use one packet · Grow ','用一包讓 ')+greens+t(greens===1?' pot':' pots',' 盆作物長大'):t('Find some in your bag','到背包查看')
  const boost=packets||greens?'<div class="feedBox">'+a('feedpots',satchel.picture('feed',38)+'<span>'+satchel.title('feed')+' × '+packets+small(greens?dose:c.beds.some(Boolean)?t('Pick the ripe fruit first','請先採收成熟的水果'):t('Plant a seed first','請先播種'))+'</span>','',!greens)+'</div>':''
  const railLink=S.d===1&&!S.room&&Math.hypot(S.x-gardenRail.x,S.z-gardenRail.z)<3?'':a('walkpots',fruit(1,33)+t('Visit Rain Orchard','前往雨果園'))
  show(kinds()[2],note(t('Choose a free seed and an empty pot. Water it, then find a label, learn a new word or finish a challenge.','選免費種子和空花盆。澆水後，找一件故事物品、學一個新詞或完成挑戰。'))+
   grid(list(3,i=>a('seed'+i,fruit(i,32)+crop(i),seed===i?'selected':'')),'three')+grid(beds,'three')+boost+stock()+
   grid(a('stall',t('Farm stall','農墟'))+a('pet',kinds()[3])+a('trails',kinds()[1])+a('word',kinds()[0]))+grid(a('glasshouse',icon('home',29)+glassHouse.label())+railLink),
   ()=>garden(seed),k=>{
    if(k==='glasshouse')return glassHouse.enter()
    if(k==='walkpots')return go(1,'pots',()=>garden(seed))
    if(k==='feedpots'){
     if(!packets)return satchel.open('feed')
     const before=c.beds.slice()
     if(satchel.fertilise(key)){
      garden(seed)
      $('body').querySelectorAll('.clubPlot').forEach((row,i)=>{if(before[i]!==c.beds[i])row.classList.add('justFed')})
      const next=$('body').querySelector('[data-club="feedpots"]:enabled')||$('body').querySelector('.plot:enabled')
      next?.focus()
      toast(t('Growing pots · ','作物長大了 · ')+greens)
     }
     return
    }
    if(k.startsWith('seed'))return garden(+k.slice(4))
    if(!k.startsWith('plot'))return ({stall,pet,trails,word:words})[k]()
    const i=+k.slice(4),v=c.beds[i],type=Math.ceil(v/3)-1
    if(v&&v%3===0&&c.food[type]>=9999)return stall()
    if(!care(i,seed))return
    garden(seed)
    if(v&&v%3===0){sfx('got');msg(crop(type)+' +1')}
   },[back(),[t('Find a label','尋找故事物品'),journal]])
 }
 function stall(){
  const c=data()
  show(t('Farm stall','農墟'),stock()+note(t('Fig pays 3 Shells per fruit. You can also share it with friends.','阿果用 3 貝幣收購一個水果。你也可以送給朋友。'))+
   grid(list(3,i=>a(i,fruit(i,46)+small(t('Sell one','出售一個')+' · '+crop(i)),'',!c.food[i])),'three'),stall,k=>{
    const i=+k
    const confirmSale=()=>show(t('Sell one?','出售一個？'),'<div class="clubScene">'+fruit(i,68)+'<div>'+crop(i)+
     small(t('In your bag ','背包 ')+c.food[i]+' → '+(c.food[i]-1))+small(t('Shells ','貝幣 ')+S.money+' → '+(S.money+3))+'</div></div>'+
     a('sell',t('Sell for 3 Shells','出售換 3 貝幣'),'primary'),confirmSale,()=>{
      if(c.food[i]&&commit(v=>v.food[i]--,'harvest',3)){stall();msg(t('Sold! +3 Shells','售出！+3 貝幣'))}
     },[back(stall,t('Keep it','保留'))])
    confirmSale()
   },[back(garden,kinds()[2]),back(wallet,t('Receipts','收據')),back(post,kinds()[4]),back(picnic,kinds()[7])])
 }
 const supperName=()=>petName(data().pet)+t('’s first meal','的第一餐')
 // Receipts do not expire. Older profiles can still reconstruct useful steps
 // from fruit, beds and letters without guessing the kind of an old snack.
 function fromGarden(c,i){
  return !!((c.tended||0)&(1<<i))||c.food[i]>0||c.snacks?.includes(i)||c.table?.includes(i)||
   c.mail.some(h=>h%3===i)||c.beds.some(v=>cropKind(v)===i&&cropStage(v)>=2)||S.receipts.some(r=>r.source==='harvest'&&r.crop===i)
 }
 function supper(){
  const c=data()
  if(!c.pet)return pet()
  const meal=c.full>0,pear=c.mail.includes(1),berry=S.receipts.find(r=>r.source==='harvest'&&r.crop===2)
  const tended=[0,1,2].filter(i=>fromGarden(c,i))
  const steps=[
   [tended.length===3,t('Grow all three','種齊三種水果'),t('Plant one of each in the glasshouse. Tap again to water.','到花房每種各種一盆。再點一下澆水。'),glassHouse.enter,fruit(0,40)+fruit(1,36)+fruit(2,38)],
   [c.words.includes(0),t('Read the red box','讀出紅色信箱'),t('Tap Aa by the red mailbox. A new word helps plants grow.','點紅色信箱的 Aa。新學的詞會幫助植物生長。'),()=>{
    if(!c.lens&&!commit(v=>v.lens=true))return
    go(0,'I01',()=>lesson(0))
   },wordArt(0)],
   [present(0),t('Find Pip’s label','尋找小白的標籤'),t('Turn Aa off. Look for the gold star at the very same box.','關掉 Aa，再找同一信箱的金星。'),()=>{
    if(c.lens&&!commit(v=>v.lens=false))return
    if(present(0))return itemDetails(0,supper)
    go(0,'I01',()=>inspect(finds[0]))
   },art(pictures[0],52)],
   [meal,t('Share a snack','一起吃小食'),meal?t('One bead for every fruit.','每吃一個水果就多一顆珠子。'):c.food[0]?t('Offer an apple. Any fruit gets a happy chirp.','送上蘋果吧。吃到任何水果，牠都會歡呼！'):t('Play to ripen your crop. Pick an apple and share it in the pet nook.','玩一場，等水果成熟。採收蘋果，帶到寵物窩。'),meal||c.food[0]?pet:()=>garden(0),animal(c.pet,57,c.style,meal)],
   [pear,t('A pear for Fig','給阿果送梨'),pear?replyCards.quote(1):t('Pick the pear. Confirm the gift when you meet.','摘下梨子。見到阿果後才確認送禮。'),()=>letter(1),pear?replyCards.stamp(1,48):face(1,48)],
   [berry,t('Sell a berry','賣出莓果'),berry?'#'+berry.id+'　+'+berry.amount+t(' Shells',' 貝幣'):t('Keep one berry for the farm stall.','留一個莓果，在農墟賣掉。'),berry?wallet:c.food[2]?stall:()=>garden(2),fruit(2,48)]
  ]
  const progress=steps.filter(row=>row[0]).length
  const best=steps.findIndex(r=>!r[0])
  const row=list(9,j=>{
   const f=c.snacks?.[j-c.full+(c.snacks?.length||0)]
   return '<span class="'+(j<c.full?'ate':'')+'">'+(f==null?j<c.full?'♥':j+1:fruit(f,33))+'</span>'
  })
  show(supperName()+' · '+progress+'/6','<div class="firstSpread"><div id="firstKit"></div><div><strong>'+
   (progress===6?t('Our day in Sunwharf','我們在晴光碼頭的一天'):t('One little adventure','一起去探險'))+'</strong>'+
   small(petName(c.pet)+' · '+c.full+'/9')+
   '<div class="tinyBeads" aria-label="'+t('Friendship','友情')+'">'+row+'</div></div></div>'+
   '<div class="scrapList">'+steps.map(([ok,label,desc,fn,img],i)=>a('page'+i,'<span class="scrapPic">'+img+'</span><span><b>'+(ok?'✓ ':i+1+' · ')+label+'</b>'+small(desc)+'</span>',i===best?'primary':ok?'mint':'')).join('')+'</div>',
   supper,k=>steps[+k.slice(4)][3](),[back(pet,kinds()[3]),back(()=>enterRoom('cottage'),t('Home','回小屋'))])
  castView($('firstKit'),{kitFox:bayFox.wardrobe(c,meal&&!!c.snacks?.length)},0,.12,meal&&c.snacks?.length?'eat':'still')
  $('firstKit').firstChild?.setAttribute('aria-label',petName(c.pet))
 }
 function pet(){
  const c=data()
  if(!c.pet){
   show(kinds()[3],note(t('Adopt a flying fox for free. It will follow you and never go hungry while you are away.','免費領養一隻小飛狐。牠會跟著你，離開遊戲時也不會餓。'))+
   grid(list(3,i=>a(i+1,'<span class="cubChoice" id="fox'+i+'"></span>'+small(petName(i+1)))),'three'),pet,k=>{
    const ask=()=>show(petName(+k),'<div class="clubScene">'+animal(+k,100,0,true)+t('Take me home?','帶我回家嗎？')+'</div>'+a('adopt',t('Adopt for free','免費領養'),'primary'),ask,()=>{
     if(!c.pet&&commit(v=>v.pet=+k)){sfx('got');bayFox.celebrate();pet()}
    },[back(pet,t('Choose again','再選一次'))])
    ask()
   })
   for(let i=0;i<3;i++)castView($('fox'+i),{kitFox:{pet:i+1,style:0,full:0}},0,0,'still')
   return
  }
  const live=(pose='still')=>{
   const spot=$('petLive')
   spot.replaceChildren()
   castView(spot,{kitFox:bayFox.wardrobe(c,pose==='eat')},0,.078,pose)
   spot.firstChild.setAttribute('aria-label',petName(c.pet))
  }
  const loved=c.full===9
  const bows=list(4,i=>a('bow'+i,animal(c.pet,49,i)+small(i?districtName((i-1)*2):t('No bow','不戴蝴蝶結')),c.style===i?'selected':'',i>0&&!S.tickets[i-1]))
  show(petName(c.pet),'<div class="clubScene"><div id="petLive"></div><div><b>'+t('Friendship ','友情 ')+c.full+'/9</b>'+
   small(loved?t('Best friends!','最好的朋友！'):t('Share fruit from your garden.','分享菜園的水果。'))+'</div></div>'+
   (loved?'':grid(list(3,i=>a('feed'+i,fruit(i,38)+small(t('Feed','餵食')+' · '+crop(i)+' × '+c.food[i]),'',!c.food[i])),'three'))+
   a('meal',icon('book',28)+' '+supperName())+note(t('Fly to each shore to collect its bow.','飛抵不同海岸，收集當地的蝴蝶結。'))+grid(bows,'petBows')+
   grid(a('rest',c.rest?t('Follow me','跟我走'):t('Rest at home','留在小屋'))+a('trick',t('Do a flip','翻個圈'),'primary')),pet,k=>{
    if(k==='meal')return supper()
    if(k==='trick'){
     bayFox.celebrate(true)
     live('flip')
     sfx('got');return msg(petName(c.pet)+t(' sends a happy chirp!','開心地叫了一聲！'))
    }
    if(k==='rest'){if(commit(v=>v.rest=!v.rest))pet();return}
    const i=+k.at(-1)
    if(k.startsWith('feed')){
     if(c.food[i]&&!loved&&commit(v=>{v.food[i]--;v.full++;(v.snacks??=[]).push(i)})){sfx('got');bayFox.celebrate();pet();live('eat');msg(t('Friendship +1','友情 +1'))}
    }else if((!i||S.tickets[i-1])&&commit(v=>v.style=i))pet()
   },[back(),back(garden,kinds()[2]),back(goMap,t('Fly','搭飛機'))])
  live(c.rest?'dream':'still')
 }
 const tasks=h=>clubGames.hosts.flatMap((host,id)=>host===h?[id]:[])
 const passed=ids=>ids.filter(i=>data().wins.includes(i)).length
 const cases=i=>[0,1,2,3,4].map(j=>i*5+j)
 const rankCount=()=>[0,1,2].filter(i=>passed(cases(i))===5).length
 function jobs(){
  const c=data()
  const links=list(3,i=>{
   const n=passed(cases(i))
   return a(i,glyph([0,2,6][i])+'<span>'+clubGames.title(i*5)+small(n*10+'/50 XP · '+(n===5?t('Case stamp earned','已獲個案印章'):t('Work with five neighbours','與鄰居合作五次')))+'</span>',n===5?'mint':'')
  })
  show(kinds()[5],note(t('Five cases earn a passport stamp. Each new case pays 5 Shells and 10 XP. Replays give 3 XP. Test for a job badge in My growth.','完成五宗個案可獲護照印章。每宗新個案可得 5 貝幣和 10 經驗值，重玩可得 3 經驗值。到「我的成長」考取職業徽章。'))+
   grid(links,'clubMenu single')+note(t('Town Hall · Police, painter and doctor','市政廳 · 警察、畫家、醫生')+' · '+[0,1,2].map(jobXP).join(' / ')+' XP'),
   jobs,k=>desk(+k),[back(),back(careers,t('Town Hall','市政廳'))])
 }
 function desk(i){
  const status=town.data().badges.includes(i+3)?t('Badge earned','已獲徽章'):town.data().jobs.includes(i+3)?t('Trainee','見習生'):t('Work experience','工作體驗')
  show(clubGames.title(i*5),note(status+' · '+t('New case +10 XP · Replay +3 XP','新個案 +10 XP · 重玩 +3 XP'))+grid(cases(i).map(id=>ticket(id,true)).join(''),'single'),()=>desk(i),k=>visitGame(+k),[back(jobs,kinds()[5]),back(careersPath.open,t('My growth','我的成長'))])
 }
 function ticket(id,withHost=false){
  const c=data(),h=clubGames.hosts[id],done=c.wins.includes(id),step=c.moves[id]||0
  return a(id,(withHost?face(h,44)+' '+name(h):clubGames.title(id))+' · '+(id%5+1)+
   small((withHost?districtName(district(h))+' · ':'')+(step?t('Resume ','繼續 ')+step+'/'+clubGames.count(id):done?t('✓ Practise','✓ 練習'):t('+5 Shells','+5 貝幣'))),done?'mint':'')
 }
 function trails(){
  show(kinds()[1]+' · '+data().wins.length+'/50',note(t('Choose a host. Walk or fly there to play. Practice grows fruit too.','選位朋友，步行或乘飛機前往。練習也可以讓水果長大。'))+
   grid(list(8,h=>a(h,face(h,49)+'<span>'+name(h)+' '+passed(tasks(h))+'/'+tasks(h).length+small(districtName(district(h)))+'</span>')),'clubMenu'),trails,k=>host(+k))
 }
 function signOnDisplay(){
  const c=S.club
  return c?.placard??c?.wins.filter(id=>id>=45).at(-1)
 }
 function stallSigns(backTo=postcardTable.choose){
  const c=data()
  const list=cases(9).map((id,i)=>{
   const done=c.wins.includes(id),title=done?clubGames.spelling(id):[icon('map',39),icon('kite',39),art(pictures[1],39),art(pictures[2],39),art(pictures[0],39)][i]+' '+(i+1)
   const place=signOnDisplay()===id
   return a(id,(place?'★ ':'')+title+small(place?t('On display','展示中'):done?t('Hang this sign','掛上招牌'):t('Spell with Tess','跟阿青拼字')),place?'mint':'')
  })
  const draw=()=>stallSigns(backTo),room=S.room
  const sign=signOnDisplay()
  const preview=sign?clubGames.round(sign,clubGames.count(sign)).board:''
  show(t('Tess’s sign shop','阿青的招牌小攤'),note(t('Hang a word at the postcard table in the sea-glass studio. Visit Tess to make another one.','在海玻璃工房的明信片桌掛上你拼好的招牌，或去找阿青拼另一個字。'))+preview+grid(list.join('')),draw,key=>{
   const id=+key
   if(room!==S.room)return
   if(!c.wins.includes(id))return visitGame(id)
   if(sign!==id&&!commit(v=>v.placard=id))return
   if(room==='tidehall'){
    closePanel();toast(t('Sign on the postcard stall · ','明信片攤已經掛上 ')+clubGames.spelling(id))
   }else draw()
  },[back(backTo,t('Back','返回')),room==='tidehall'?back(closePanel,t('See the stall','看看小攤')):back(()=>shoreRooms.road('tidehall',2),who(shoreRooms.list(2)))])
 }
 function host(h){
  show(name(h)+' · '+districtName(district(h)),replyCards.echo(h)+(h===4&&signOnDisplay()?a('placard',t('Shop sign · ','小攤招牌 · ')+clubGames.spelling(signOnDisplay()),'mint'):'')+grid(tasks(h).map(id=>ticket(id)).join(''))+
   note(t('First win · 5 Shells. Practice as much as you like.','首次完成可獲 5 貝幣，之後可以隨時練習。')),()=>host(h),k=>k==='placard'?stallSigns(()=>host(h)):visitGame(+k),
   [back(trails,kinds()[1]),back(()=>letter(h),kinds()[4])])
 }
 function invite(h){return [t('Play together','一起玩'),()=>host(h)]}
 function playTip(id){
  if(!num(id,49))return
  const h=clubGames.hosts[id]
  return {name:clubGames.title(id),guide:name(h),zone:districtName(district(h)),
   stamp:face(h,46),done:!!S.club?.wins.includes(id),go:fromBook=>visitGame(id,fromBook)}
 }
 function visitGame(id,fromBook=null){
  const h=clubGames.hosts[id]
  go(district(h),mentor(h),()=>game(id,Math.floor(id/5)===5&&!data().moves[id],{},fromBook))
 }
 function game(id,peek=false,tools={},fromBook=null){
  const c=data(),h=clubGames.hosts[id],step=c.moves[id]||0,len=clubGames.count(id)
  const memory=Math.floor(id/5)===5,showing=memory&&peek
  const q=clubGames.round(id,step,showing,tools)
  const title=clubGames.title(id)+' · '+(id%5+1)
  const header='<div class="clubSpeaker playSpeaker">'+face(h,51)+'<span>'+q.prompt+small(name(h)+' · '+step+'/'+len)+'</span></div>'
  const refresh=(look=peek)=>game(id,look,tools,fromBook)
  show(title,header+clubTables.table(q),()=>refresh(),key=>{
   if((c.moves[id]||0)!==step)return
   clubTables.handle(q,key,refresh,()=>{
    if(step+1<len){
     if(commit(v=>v.moves[id]=step+1))game(id,false,{},fromBook)
     return
    }
    const first=!c.wins.includes(id),growing=c.beds.some(v=>v%3)
    if(!town.round(town.ticket('trail:'+id),first,()=>{
     delete c.moves[id]
     if(first){c.wins.push(id);if(id>=45)c.placard=id}
     grow(c)
    },first?5:0,'challenge',id<15?'case':''))return
    sfx('got')
    const again=()=>{
     const result=clubGames.round(id,len,false,tools)
     const career=id<15,folder=career?cases(result.mode):[]
     const next=folder.find(k=>!c.wins.includes(k)),earned=career&&next==null
     let path=''
     if(career){
      const n=passed(folder),job=result.mode+3
      const badge=town.data().badges.includes(job)
      let route=''
      if(next!=null){
       const host=clubGames.hosts[next]
       route=a('nextCase',t('Case ','個案 ')+(1+next%5)+' · '+name(host)+small(districtName(district(host))),'primary')
      }
      path=grid(route+a('workPath',town.jobName(job)+' · '+n+'/5'+small(badge?t('My uniform','我的制服'):t('Badge and uniform','徽章和制服')),earned?'primary':''),earned?'single':'')
     }
     const stamp=earned?'<div class="clubRibbon">'+glyph([0,5,1][result.mode],34)+'<b>'+t('Case stamp · all five cases','個案印章 · 完成五關')+'</b>'+
      small(t('Three stamps fill the job page of your passport. Open My growth for the uniform.','集齊三枚即可完成護照的職業頁。到「我的成長」考取制服。'))+'</div>':''
     show('✓ '+title,'<div class="clubScene trailWin">'+face(h,71)+'<div><b>'+clubTables.report(result)+'</b>'+
      small((first?t('+5 Shells','+5 貝幣'):t('Practice complete','練習完成'))+(first?' · +10 XP':' · +3 XP'))+
      small(c.wins.length+'/50 · '+t('Balance ','結餘 ')+S.money)+'</div></div>'+result.board+stamp+(id>=45?a('placard',t('My shop signs','我的小攤招牌'),'primary'):'')+
      (growing?note(t('Your planted fruit grew a step.','種下的水果長大了一步。')):'')+path+grid(a('again',t('Practise','再練習'))+a('garden',kinds()[2])),again,
      k=>k==='nextCase'?visitGame(next,fromBook):k==='workPath'?careersPath.profile(result.mode+3):
       k==='placard'?stallSigns(again):k==='garden'?garden():game(id,memory,{},fromBook),
       [fromBook?back(fromBook,friendBook.title()):back(),back(()=>host(h),name(h))])
    }
    again()
   })
  },[back(()=>host(h),name(h)),fromBook?back(fromBook,friendBook.title()):back(trails,kinds()[1])])
 }
 const letters=[
  ['My sorting desk could use a snack.','分信時想吃點小食。'],
  ['I am trying a new pear tart.','我想試做梨撻。'],
  ['I need some fruit for the lighthouse crew.','想給燈塔的伙伴送些水果。'],
  ['Let’s plant the seeds in our orchard!','一起在果園播種吧！'],
  ['I want to sketch a fruit on the beach.','我想在海邊畫水果。'],
  ['I am making fruit dye for my kites.','我想做風箏用的果汁染料。'],
  ['The bees need a picnic.','蜜蜂想去野餐。'],
  ['Could you pack a starry midnight snack?','可以準備看星星的宵夜嗎？']
 ]
 function post(){
  const c=data()
  show(kinds()[4]+' · '+c.mail.length+'/8',note(t('Take a snack to each neighbour. A flight ticket doubles as a souvenir stamp.','給每位鄰居送一份小食。機票也可以當作手信郵票。'))+
   grid(list(8,h=>a(h,(c.mail.includes(h)?replyCards.stamp(h,46):face(h,46))+'<span>'+name(h)+small(c.mail.includes(h)?t('✓ Delivered','✓ 已送達'):crop(h%3))+'</span>',c.mail.includes(h)?'mint':'')),'clubMenu')+stock(),
   post,k=>letter(+k),[back(),back(garden,kinds()[2])])
 }
 function letter(h,fresh=false){
  const c=data(),i=h%3,d=district(h),region=d>>1,stamped=!region||!!S.tickets[region]
  const done=c.mail.includes(h),pack=c.food[i],r=S.receipts.find(r=>r.source==='parcel'&&r.to===h)
  const heading=name(h)+' · '+districtName(d)
  const line=(ok,line)=>'<li class="'+(ok?'ready':'')+'"><b>'+(ok?'✓':'○')+'</b><span>'+line+'</span></li>'
  const need=line(pack,crop(i)+' × '+pack+(pack?'':t(' · Plant a seed, water it, then play and pick the fruit.',' · 播種、澆水，再玩一場就能採收。')))+
   (region?line(stamped,stamped?t('Arrival stamp · Keep your ticket','已有抵達印章 · 機票會保留'):t('Fly to ','免費飛往')+districtName(d)+t(' for a free ticket.','，收集機票。')):'')
  const words=done?replyCards.quote(h,!fresh):t(...letters[h])
  const ack=done?'<div class="giftTitle">'+replyCards.stamp(h,95)+'<span>'+t('Friendship stamp','友情印章')+' · '+c.mail.length+'/8'+small((r?'#'+r.id+'　+'+r.amount+' · ':'')+crop(i)+' → '+name(h))+'</span></div>':''
  show(heading,'<div class="clubSpeaker giftSpeaker"><div id="giftHost"></div><span>'+words+'</span></div>'+
   (done?ack+grid(a('play',t('Play together','一起玩'))+a('wallet',t('Receipts','收據'))):
    '<div class="giftPrep">'+fruit(i,68)+'<ul>'+need+'</ul></div>'+
    a('go',!pack?kinds()[2]:!stamped?t('Travel map','旅行地圖'):t('Visit ','拜訪 ')+name(h)+' · +4','primary')),
    ()=>letter(h,fresh),k=>{
     if(k==='play')return host(h)
     if(k==='wallet')return wallet()
     if(!c.food[i])return garden(i)
     if(!stamped)return goMap()
     go(d,mentor(h),()=>{
      if(c!==S.club||c.mail.includes(h)||!c.food[i]||S.d!==d||region&&!S.tickets[region])return
      const confirm=()=>show(kinds()[4],'<div class="clubScene">'+face(h,68)+fruit(i,48)+'<b>'+name(h)+'</b></div>'+
       note(crop(i)+'　'+c.food[i]+' → '+(c.food[i]-1)+'　·　'+t('Shells ','貝幣 ')+S.money+' → '+(S.money+4))+
       a('give',t('Give one ','送出一個')+crop(i)+t(' · +4 Shells',' · +4 貝幣'),'primary'),confirm,()=>{
        if(!c.mail.includes(h)&&c.food[i]&&S.d===d&&(!region||S.tickets[region])&&commit(v=>{v.food[i]--;v.mail.push(h)},'parcel',4))letter(h,true)
       },[back(post,kinds()[4])])
      confirm()
     })
    },[back(post,kinds()[4]),back()])
  replyCards.cast(h,done)
 }
 function picnic(guest=-1){
  const c=data(),n=c.donated,count=Math.floor(n/3),set=c.table||[]
  if(!(guest>=0&&guest<count))guest=count-1
  const speech=[
   ['I packed four cups. With three plates full, I can pour the tea!', '我帶了四隻杯。湊夠三碟水果，可以倒茶了！'],
   ['Six little plates! Let’s keep the seeds for the orchard.', '六小碟！我們把種子留給果園吧。'],
   ['Nine already? I drew the fruit on the back of a ferry ticket.', '已經九碟了？我把水果畫在船票背面了。'],
   ['Twelve plates, four friends and one big sky. Shall we fly a kite?', '十二碟水果、四個好朋友，一片大天空。放風箏嗎？']
  ]
  const crowd=list(4,i=>a('seat'+i,face(i+2,54)+small(i<count?name(i+2):'＋'+((i+1)*3-n)),guest===i?'selected':'',i>=count))
  const plates=list(12,i=>{
   const kind=set[i-n+set.length],food=kind!=null?fruit(kind,37):icon('star',24)
   return '<div role="img" aria-label="'+(i+1)+' · '+(i>=n?t('Free plate','空碟'):kind==null?t('Fruit','水果'):crop(kind))+'">'+(i<n?food:'<i>'+String(i+1)+'</i>')+'</div>'
  })
  const talk=guest>=0?'<p class="picnicChat">'+name(guest+2)+'　'+t(...speech[guest])+'</p>':''
  const full=n===12
  const guestName=full?'':name(2+count)
  const call=full?t('All four guests are here. Tap a friend to chat!','四位朋友都來了！點朋友聊天吧！'):
   t('Next guest · ','下一位朋友 · ')+guestName+t(' in ','，還差 ')+(3-n%3)+t(' fruits.',' 個水果。')
  const near=!S.d&&!S.room&&!S.pier&&Math.hypot(S.x-26.82,S.z-22.78)<2
  show(kinds()[7]+' · '+n+'/12','<div class="guestList">'+crowd+'</div><div class="picnicCloth">'+plates+'</div>'+talk+
   note(call)+(full?grid(a('passport',icon('star',38)+kinds()[6],'primary')+a('kite',icon('kite',38)+t('Design a kite','設計風箏'))):
   grid(list(3,i=>a(i,fruit(i,36)+small(crop(i)+' × '+c.food[i])+small(t('Share one','分享一個')),'',!c.food[i])),'three')),
   ()=>picnic(guest),k=>{
    if(k==='passport')return passport()
    if(k==='kite')return studio()
    if(k.startsWith('seat'))return picnic(+k.slice(4))
    if(c.food[+k]&&c.donated<12&&commit(v=>{v.food[+k]--;v.donated++;(v.table??=[]).push(+k)})){sfx('got');picnic()}
   },[back(),back(garden,kinds()[2]),near?[t('See the blanket','看看野餐墊'),closePanel,'primary']:
    [t('Walk to the picnic','走到野餐墊'),()=>travel(0,()=>walk(picnicSpot,()=>picnic(guest))),'primary']])
 }
 // Derived from the saved stories and transactions. A view cannot award a seal.
 function growth(){
  const c=data()
  const stats=[c.words.length+c.wins.length+townRules.islandWords(S),c.mail.length+c.donated+c.full+S.town.kind,(S.life?.sales?.length||0)+S.n+townRules.wins(S)+S.town.fame]
  const seals=[c.words.length===53,c.wins.length===50,!!c.bumper,c.full===9,c.mail.length===8,rankCount()===3,
   [0,1,2].every(i=>S.tickets[i]),c.donated===12]
  return {stats,seals}
 }
 const sealNames=()=>t(['Word walk','Play trails','Bumper crop','Best friends','Gift post','Club jobs','Three shores','Community picnic'],['生字散步','遊戲小徑','大豐收','好朋友','禮物郵局','海灣會職業','三個海岸','愛心野餐'])
 function aimSeal(i){
  const c=data(),{seals}=growth()
  const j=places().findIndex((v,n)=>!c.words.includes(n))
  const route=j<0?0:places()[j][0],h=[0,1,2,3,4,5,6,7].find(k=>!c.mail.includes(k))
  const tips=[
   t('Walk up to the Aa signs. Find all 53, even after the story. Look near ','走到 Aa 旁找齊 53 個詞。完成故事後也可以找。下一站 · ')+(j<0?districtName(0):places()[j][2]+' · '+districtName(route)),
   t('Meet the eight friends on Play trails. Finish each of their 50 stages once.','沿遊戲小徑找八位朋友，完成全部 50 關。'),
   t('Plant in all three pots at home or in Rain Orchard. Let all three ripen before you pick any.','到小屋或雨果園種滿三盆。等三盆都成熟，才一起採收。'),
   t('Adopt a companion at the glasshouse. Give it nine fruits, one at a time.','到玻璃花房領養小飛狐。逐次餵食，共九個水果。'),
   t('Send eight gifts from the post office.','到郵局送出八份禮物。')+(h==null?'':' '+crop(h%3)+' → '+name(h)+' · '+districtName(district(h))),
   t('At the club desk, finish five cases per job. Get three passport stamps. Take the job tests in My growth.','到職業中心的海灣會，完成每份工作的五宗個案，集齊三枚護照印章。職業徽章可在「我的成長」考取。'),
   t('Take free flights. Collect an arrival ticket on each of the first three shores. Remember to fly home!','搭免費航班，收集首三個海岸的抵達機票。記得坐飛機回家！'),
   t('At the checked blanket in Sunwharf, share twelve fruits. Every three plates bring a guest.','在晴光碼頭的格仔野餐墊分享十二個水果，每放滿三碟就有一位朋友來。')
  ]
  const next=[()=>words(route),trails,garden,pet,h==null?post:()=>letter(h),jobs,travelAlbum,picnic][i]
  show(sealNames()[i],'<div class="clubScene">'+(i===6&&!seals[i]?icon('map',66):glyph(i,68))+'<div><b>'+(seals[i]?t('✓ Stamp collected','✓ 已集印'):t('How to earn it','集印方法'))+'</b></div></div>'+
   note(tips[i])+a('ahead',i===6?t('Travel album','旅行相簿'):kinds()[i],'primary'),()=>aimSeal(i),()=>next(),[back(passport,kinds()[6])])
 }
 function passport(){
  const {stats,seals}=growth(),count=seals.filter(Boolean).length,finished=count===8
  const picture=finished?'<div class="honours'+(S.calm?' still':'')+'">'+list(8,i=>'<i style="--i:'+i+'">'+glyph(i,29)+'</i>')+'<div id="sealStar"></div></div>':portrait('Player',80)
  show(kinds()[6],'<div class="clubScene'+(finished?' allSeals':'')+'">'+picture+'<div>'+(finished?'<b>'+t('Friend of the bay!','海灣好朋友！')+'</b><br>':'')+t('Player ','玩家 ')+slot+small(count+'/8 '+t('stamps','印章'))+'</div></div>'+
   grid(list(3,i=>'<div class="clubStat">'+t(['Wisdom','Kindness','Reputation'][i],['智慧','愛心','人氣'][i])+'<b>'+stats[i]+'</b></div>'),'three')+
   note(t('Learn words and win challenges for wisdom. Give gifts, help friends, feed your pet or share food for kindness. Stories, new cases, sales and solving tricks build reputation.','學習生字和完成挑戰增加智慧。送禮、助人、餵食和分享食物增加愛心。完成故事、新個案、出售設計和親手解決搗蛋事件增加人氣。'))+
   grid(seals.map((ok,i)=>a(i,glyph(i,31)+'<span>'+sealNames()[i]+small(ok?'✓':t(['53 words','50 wins','3 ripe pots','9 feeds','8 gifts','3 case stamps','3 flight stamps','12 fruits'][i],['53 個詞','50 關','3 盆成熟水果','餵食 9 次','8 份禮物','3 枚個案印章','3 種機票','12 個水果'][i]))+'</span>',ok?'mint':'')).join(''),'clubMenu'),
   passport,k=>aimSeal(+k))
  if(finished)castView($('sealStar'),lifeStyle(),0,.1,S.calm?'still':'cheer')
 }
 const crest=(i,n)=>glyph([0,2,6][i],n)
 return {crest,desk,playTip,potStrip,growing,signOnDisplay,stallSigns,growth,supper,receipt,valid,open,badge,care,toggleLens,invite,decorate,follow,garden,pet,petName,jobs,post,words,stall,picnic,fruit,crop,grow,passport,trails}
})()
