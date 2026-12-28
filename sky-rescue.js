// An optional team adventure at each island. Save only the two completed
// routes per island. Word order, guesses and visitor data stay in memory.
const skyRescue=(()=>{
 const title=()=>t('Sky Rescue','飛字救援隊')
 const rescued=(i,s=S)=>s.skyFriends?.[i]||0
 const known=()=>guardianBook.filter(g=>rescued(g.i))
 const modeTitle=n=>n?t('Memory flight','記憶飛行'):t('Word flight','拼字飛行')
 const parts=['spell','block','cast']
 const pick=i=>who(guardianBook[i])
 const badge=p=>p?'◆ P2':'● P1'
 const heroLabel=(i,storm)=>pick(i)+' · '+t(guardianBook[i].animal,guardianBook[i].species)+(storm?t(' in an ink mask','戴上墨面具'):'')
 const award=(i,recall)=>rescued(i)&(recall?2:1)?'✓ ':''
 const atlas=new Map()
 function tile(i,storm=true){
  const id=i*2+Number(storm)
  if(!atlas.has(id))atlas.set(id,guardianStamp({i,storm}).toDataURL())
  return '<img src="'+atlas.get(id)+'" width="72" height="72" alt="">'
 }
 function link(i=dayTrip()?S.d-6:0){
  return '<button id="guardFlight">'+tile(i,!rescued(i))+'<span>'+title()+' · '+known().length+'/10<small>'+t('Type & defend','打字與防守')+'　2P</small></span><b>›</b></button>'
 }
 function book(i=dayTrip()?S.d-6:0,recall=false){
  const w=farLands[i],g=guardianBook[i],won=rescued(i)
  const scene=()=>book(i,recall)
  const current=()=>!!$('rescueList')&&$('rescueList')===list&&modal.open
  const html='<section id="rescueMenu">'+
   '<div class="guardianIntro" style="--paper:'+w.floor+'"><div id="spiritView"></div>'+
   '<div><small>'+who(w)+'</small><h3>'+pick(i)+' · '+t(g.animal,g.species)+'</h3>'+
    '<p>'+(won?t(g.after,g.thanks):t(g.before,g.plea))+'</p></div></div>'+
   '<div id="rescueList" aria-label="'+t('Choose an island','選擇島嶼')+'">'+guardianBook.map(a=>
    '<button data-guardian="'+a.i+'" aria-pressed="'+(a.i===i)+'" aria-label="'+heroLabel(a.i,!rescued(a.i))+' · '+who(farLands[a.i])+'">'+tile(a.i,!rescued(a.i))+'<span>'+(rescued(a.i)?'✓ ':'')+who(a)+'</span></button>').join('')+'</div>'+
   '<div id="flightModes">'+[0,1].map(mode=>'<button data-drill="'+mode+'" aria-pressed="'+(+recall===mode)+'">'+award(i,mode)+modeTitle(mode)+' · '+(mode?6:4)+'</button>').join('')+'</div>'+
   '<div class="wingIntro"><b>'+t('Lift the ink demon’s spell together.','一起解開墨魔的魔咒。')+'</b> '+(recall?t('Read the word before it hides. Ask for a peek any time.','記住字母再收起提示，需要時可隨時翻看。'):t('P1 types the round letters. P2 types the diamonds.','玩家一輸入圓圈內的字母，玩家二輸入菱形的。'))+
   ' '+t('Use both shields, then send light. Play at your own pace.','兩邊舉盾，再送出光芒。慢慢來，沒有倒數。')+
   '<p>'+(crew.on?t('Two pilots ready. Each rescue invites a new friend to your photos.','兩位機師已就緒。獲救的朋友會來陪你拍照。'):t('Choose two pilots to invite a friend to your photos. Solo practice lets you try both sides.','雙人出發可邀請獲救的朋友拍照。單人練習可以試玩兩邊。'))+'</p></div></section>'
  function takeOff(training){
   if(!current())return
   const flight=()=>play(flightDrill(i,recall),training)
   if(!training&&!crew.on)crew.join()
   if(S.d===w.d)flight()
   else travel(w.d,flight)
  }
  panel(title()+' · '+known().length+'/10',html,[
   [t('Pictures','圖鑑')+' · '+islandNotes.total(i)+'/10',()=>islandNotes.book(i)],
   [t('Play together','結伴同遊'),crew.menu],
   ...(won?[[t('Photo','合照'),()=>photo(i)]]:[]),
   ...(!crew.on?[[t('Solo practice','單人練習'),()=>takeOff(true),'soloRescue']]:[]),
   [crew.on?t('Take off','起飛'):t('Fly as two','雙人出發'),()=>takeOff(false),'primary']
  ],scene)
  const list=$('rescueList')
  castView($('spiritView'),{guardian:{i,storm:!won}},0,.066,'glide')
  for(const b of list.children)b.onclick=()=>{
   if(!current()||preferences.open)return
   const keep=modal.scrollTop
   i=+b.dataset.guardian;scene()
   $('rescueList').children[i].focus({preventScroll:true})
   modal.scrollTop=keep
  }
  for(const b of $('flightModes').children)b.onclick=()=>{
   if(!current()||preferences.open)return
   const keep=modal.scrollTop
   recall=!!Number(b.dataset.drill);scene()
   $('flightModes').children[+recall].focus({preventScroll:true})
   modal.scrollTop=keep
  }
 }
 function photo(i){
  if(rescued(i))postcardBooth({friend:100+i,pose:'cheer',angle:0,ink:0})
 }
 function play(state,training){
  const {i,recall,waves}=state,w=farLands[i]
  const finished=()=>state.phase==='home'
  const teamCard=()=>book(i,recall)
  const modalName=()=>title()+' · '+pick(i)
  const html='<section id="wingGame" data-hero="'+i+'"><div id="wingArt">'+
   '<canvas id="wingSky" width="1320" height="488" role="img" aria-label="'+who(w)+' · '+heroLabel(i,!finished())+'"></canvas>'+
   '<div hidden id="wingActors"><div></div><div></div><div></div></div></div>'+
   '<div id="wingTrack"></div><div id="wingBoard"></div><div id="wingCue" role="status"></div></section>'
  panel(modalName(),html,[
   [t('Flights','飛行表'),teamCard],
   [t('Hint','提示'),hint,'flightHint']
  ],()=>play(state,training))
  const root=$('wingGame'),canvas=$('wingSky'),actors=[...$('wingActors').children]
  const meter=$('wingTrack'),board=$('wingBoard'),cue=$('wingCue')
  const pilot=i=>'P'+(i+1)
  const owner=S,seat=slot
  const current=()=>root.isConnected&&modal.open&&!preferences.open&&owner===S&&seat===slot
  const spirit={i,storm:!finished()}
  const began=performance.now()
  const show={pulses:[],burst:-2000,sparks:[],spirit,actors,training,w,clock:began,sky:S.islandSky||0}
  const cast=()=>{
   spirit.storm=!finished()
   canvas.setAttribute('aria-label',who(w)+' · '+heroLabel(i,spirit.storm))
   castView(actors[0],{guardian:spirit},0,0,finished()?'wave':'glide')
   castView(actors[1],lifeStyle(),0,.248,finished()?'cheer':'walk')
   castView(actors[2],training?lifeStyle():crew.look(),training?1:0,-.248,finished()?'cheer':'walk')
  }
  const printKey=(phase,data,p)=>phase==='block'?rescueGlyph[data]:phase==='cast'?p?'/':'E':data
  const verb=()=>state.phase==='spell'?t('Spell','拼字'):state.phase==='block'?t('Block','擋住'):t('Launch','發射')
  const keyAt=(p,n)=>state.phase==='block'?(p?rescueGlyph[n]:'AWSD'[n]):printKey(state.phase,n,p)
  const wordRow=wave=>{
   const masked=state.phase==='spell'&&recall&&!state.guide
   let spoken=''
   const letters=wave.letters.map((v,j)=>{
    const p=wave.sides[j]
    const paid=state.phase!=='study'&&(state.phase!=='spell'||wave.routes[p].indexOf(j)<state.progress[p])
    const next=state.phase==='spell'&&wave.routes[p][state.progress[p]]===j
    const cap=masked&&!paid?'?':v
    spoken+=cap
    return '<b class="wingSide'+p+(next?' active':'')+(paid?' filled':'')+'"><i aria-hidden="true">'+(p?'◆':'●')+'</i>'+cap+'</b>'
   }).join('')
   return '<div class="wingWord" role="img" aria-label="'+spoken+' · '+wave.zh+'">'+islandNotes.picture(wave.word,50)+letters+'<small>'+wave.zh+'</small></div>'
  }

  function hint(){
   if(!current()||finished())return
   if(state.phase==='study'){cue.textContent=t('Look for circles and diamonds. Press Ready when both pilots know the word.','看圓圈和菱形。兩人記好單字後按「準備好」。');return}
   if(!state.guide)state.tips++
   state.guide=true;update()
  }
  const commit=()=>{
   // Triggered only by the last two casts, never by a translation or draw.
   if(training||!crew.on||S.d!==w.d||!current()||!finished()||state.sealed)return
   const flag=recall?2:1
   state.sealed=true
   const first=!(rescued(i)&flag)
   if(!town.round(town.ticket('rescue:'+i+':'+flag),first,()=>{
    S.skyFriends??=Array(10).fill(0)
    S.skyFriends[i]|=flag
   }))return
   if(first){version='';state.invitation=true}
   toast('+'+(first?10:3)+' XP')
  }
  function input(p,n){
   if(!current()||finished())return
   const phase=state.phase
   const beat=wingMove(state,p,n)
   if(!beat)return
   if(beat!=='hint'&&beat!=='start'){
    const ts=performance.now()
    show.pulses.push({p,at:ts,phase})
    if(phase==='cast'&&state.phase!=='cast')show.burst=ts
    sfx(['block','cast','home','study','spell'].includes(beat)?'got':'open')
   }
   if(beat==='home'){
    commit()
    cast()
   }
   if(phase!==state.phase)layout()
   update();paint(performance.now())
  }
  // A stable button per key stays mounted while both hands are typing.
  // Each pilot's tap counts on release, even while the other finger rests.
  sharedKeys(board,'[data-fly]',current,b=>b.move(),()=>state.index+'/'+state.phase)
  function keyButton(p,n){
   const phase=state.phase
   const text=printKey(phase,n,p)
   const label=phase==='block'?t(['Left','Up','Down','Right'][n],['左','上','下','右'][n]):phase==='cast'?t('Send light','送出光芒'):text
   const key=keyAt(p,n)
   const small=phase==='block'&&!p?'<small>'+key+'</small>':''
   const content=phase==='cast'?label+'　<kbd>'+text+'</kbd>':text+small
   const b=btn(content)
   b.move=()=>{if(phase===state.phase)input(p,n)}
   b.dataset.fly=String(n)
   b.setAttribute('aria-label',pilot(p)+' · '+label+(text===key&&phase!=='cast'?'':' · '+key))
   return b
  }
  function layout(){
   const phase=root.dataset.phase=state.phase
   if(finished())return home()
   board.innerHTML='<div id="wingWord"></div><div id="pilotKeys"></div>'
   if(phase==='study'){
    const start=btn(t('Ready · Hide the word','準備好 · 收起單字'),()=>input(0,'start'),'primary')
    start.id='readWord';$('pilotKeys').append(start)
   }else for(let p=0;p<2;p++){
    const half=document.createElement('section')
    half.className='wingSide'+p
    half.innerHTML='<div class="wingOrders"><b>'+badge(p)+'</b><span></span></div><div class="wingInputs"></div>'
    for(const n of wingButtons(state,p))half.lastChild.append(keyButton(p,n))
    $('pilotKeys').append(half)
   }
  }
  function home(){
   meter.replaceChildren()
   const g=guardianBook[i]
   board.innerHTML='<div id="wingHome"><b>'+pick(i)+' · '+(training?t('Practice finished','練習完成'):t('Safe at home','平安回家'))+'</b><p>'+t(g.after,g.thanks)+'</p></div>'+
    '<div class="keptWords">'+waves.map(a=>'<span>'+a.word+' · '+a.zh+'</span>').join('')+'</div>'
   cue.textContent=training?t('Invite a second pilot to bring this friend to your photo booth.','邀請另一位機師一起玩，就可以帶牠到合照館。'):
    state.invitation?t('Your new flight badge is ready. Take a picture together!','得到新的飛行徽章了！一起合照吧！'):
    t('Try a new word flight or take your friend to the photo booth.','可以再飛一次，或帶朋友去合照館。')
   const actions=[btn(t('Flights','飛行表'),teamCard),btn(t('Fly again','再飛一次'),()=>play(flightDrill(i,recall),training))]
   const last=training?btn(t('Fly as two','雙人出發'),()=>{crew.join();play(flightDrill(i,recall),false)},'primary'):
    btn(t('Photo with ','一起合照 · ')+pick(i),()=>photo(i),'primary')
   last.id='guardianPhoto'
   $('actions').replaceChildren(...actions,last)
  }
  function update(){
   if(finished())return
   const wave=nowWave(state),phase=state.phase
   const bar=waves.map((_,n)=>'<i class="'+(n<state.index?'done':n===state.index?'now':'')+'">'+(n<state.index?'✓':n+1)+'</i>').join('')
   const intro=phase==='study'?t('Read','記住'):verb()
   meter.innerHTML='<b>'+(training?t('Practice','練習'):intro)+'</b><span>'+bar+'</span><span>'+t('Wave ','第 ')+(state.index+1)+'/'+waves.length+t('',' 波')+'</span>'
   $('wingWord').innerHTML=wordRow(wave)
   if(phase==='study'){cue.textContent=t('Read the word together. Press Ready or Space to hide the letters.','一起記住單字。按「準備好」或空白鍵收起字母。');return}
   const help=[]
   for(let p=0;p<2;p++){
    const lane=$('pilotKeys').children[p],steps=laneRoute(state,p)
    const progress=state.progress[p],step=steps[progress],ready=progress===steps.length
    const ask=state.guide||state.mistake===p
    const orders=steps.map((n,j)=>{
     const concealed=phase==='spell'&&recall&&j>=progress&&!state.guide&&!(ask&&j===progress)
     return '<em class="'+(j<progress?'filled':j===progress?'active':'')+'">'+(concealed?'?':printKey(phase,n,p))+'</em>'
    }).join('')
    lane.querySelector('span').innerHTML=ready?'✓ '+t('Ready','好了'):orders
    lane.classList.toggle('ready',ready)
    for(const [j,b] of [...lane.lastChild.children].entries()){
     b.setAttribute('aria-disabled',String(ready))
     b.classList.toggle('suggest',ask&&!ready&&b.dataset.fly===String(step))
     b.classList.toggle('padPick',!ready&&(p?secondPadIndex:gamepadIndex)!==null&&state.cursor[p]===j)
    }
    if(ask&&!ready)help.push(pilot(p)+' · '+keyAt(p,step))
   }
   cue.textContent=help.length?t('Next key · ','下一個鍵 · ')+help.join('　　 '):
    phase==='spell'?t('Type your letters in order. Both players can type at once.','按順序輸入自己的字母。兩位玩家可以同時打字。'):
    phase==='block'?t('Deflect the ink. Follow your arrows from left to right.','從左至右依箭嘴方向按鍵，把墨汁擋回去。'):
    t('Both pilots send light. One can go first.','兩位機師都要送出光芒，可以一先一後。')
  }

  root.key=key=>{
   if(!current()||finished())return false
   const phase=state.phase
   if(phase==='study'){
    if(key!==' ')return false
    input(0,'start');return true
   }
   if(phase==='spell'){
    const raw=key.toUpperCase()
    if(raw.length!==1||!/[A-Z]/.test(raw))return false
    input(spellWing(raw),raw);return true
   }
   for(let p=0;p<2;p++){
    if(phase==='block'&&rescueDir[p].includes(key)){input(p,rescueDir[p].indexOf(key));return true}
    if(phase==='cast'&&key===(p?'/':'e')){input(p,key);return true}
   }
   return false
  }
  root.pad=(p,press)=>{
   if(!current()||finished())return false
   if(press(2)){hint();return true}
   if(state.phase==='study'){
    if(!press(0))return false
    input(0,'start');return true
   }
   const direction=[14,12,13,15].findIndex(j=>press(j)||press(j+4))
   const n=wingButtons(state,p)
   if(state.phase==='block'&&direction>=0){input(p,direction);return true}
   if(state.phase==='spell'&&(direction===0||direction===3)){
    state.cursor[p]=(state.cursor[p]+n.length+(direction?1:-1))%n.length
    update();return true
   }
   if(press(0)){
    input(p,n[state.cursor[p]])
    return true
   }
   return false
  }
  let last=0
  function paint(ms){
   last=ms
    show.pulses=show.pulses.filter(p=>ms-p.at<700)
    if(!S.calm){
     spirit.kick=Math.max(0,1-(ms-show.burst)/741)
     spirit.turn=finished()?0:Math.sin((ms-began)*.00183)*.114
    }
   rescueArt(canvas,state,show,ms)
  }
  function tick(ms){
   if(!root.isConnected||!modal.open)return
   if(!preferences.open&&ms-last>33)paint(ms)
   requestAnimationFrame(tick)
  }
  cast();layout();update();paint(began)
  if(!S.calm)requestAnimationFrame(tick)
 }
 function greet(w,o){
  const g=o.guardian
  const again=()=>greet(w,o)
  const note='<div class="guardianIntro" style="--paper:'+w.floor+'"><div id="spiritView"></div><div><b>'+who(w)+' · '+t(g.animal,g.species)+'</b><p>'+t(g.after,g.thanks)+'</p></div></div>'
  panel(who(g),note,[
   [t('Local looks','當地造型'),()=>localLooks(w.d,o.code)],
   [title(),()=>book(g.i)],
   [t('Photo with ','一起合照 · ')+who(g),()=>photo(g.i),'primary']
  ],again)
  castView($('spiritView'),{guardian:{i:g.i,storm:false}},0,-.111,'wave')
 }
 return {title,known,rescued,link,book,greet,tile}
})()
