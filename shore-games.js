// Reflective glass, wrapping rolls, forecasts and wind tests are free. Choices
// are shared by the studio, outdoors and the map, stored once on confirmation.
const shoreGames=(()=>{
 const presets={squares:0,wrap:0,pane:paneDefault,beats:'0112',sky:0,wind:1,flow:0}
 const valid=(s,integer)=>{
  const c=s.craft
  return c===undefined||c&&typeof c==='object'&&!Array.isArray(c)&&
   Object.entries(c).every(([k,v])=>k==='pane'?typeof v==='string'&&/^[0-7]{8}$/.test(v):
    k==='lights'?typeof v==='string'&&/^[0-7]{4}$/.test(v):k==='beats'?typeof v==='string'&&/^[0-2]{4}$/.test(v):Object.hasOwn(presets,k)&&integer(v,k==='squares'?1:2))
 }
 const get=k=>S.craft?.[k]??presets[k]
 function apply(key,v,fn){
  if(protectedSlot||!valid({craft:{[key]:v}},(n,max)=>Number.isInteger(n)&&n>=0&&n<=max))return
  ;(S.craft??={})[key]=v
  if(!save())return
  sfx('got')
  if(fn)fn()
  else {closePanel();toast(t('Saved in your workshop.','已在工房保存。'))}
 }
 const note=s=>'<p class="shorePrompt">'+s+'</p>'
 const b=(key,txt,sel=false)=>'<button data-bay="'+key+'"'+(sel?' class="primary" aria-pressed="true"':'')+'>'+txt+'</button>'
 function show(title,body,act,actions,redraw){
  panel(title,'<section class="coastWork">'+body+'</section>',actions,redraw)
  const view=$('body').querySelector('.coastWork'),who=S,room=S.room
  for(const el of view.querySelectorAll('[data-bay]'))el.onclick=()=>{
   if(!view.isConnected||preferences.open||!modal.open||S!==who||S.room!==room||el.disabled)return
   const key=el.dataset.bay,prior=modal.scrollTop
   act(key,el)
   if(!view.isConnected&&modal.open&&$('title').textContent===title&&$('body').querySelector('.coastWork')){
    const again=Array.from($('body').querySelectorAll('[data-bay]')).find(n=>n.dataset.bay===key)
    modal.scrollTop=prior
    ;(again||$('body').querySelector('[data-bay="original"]'))?.focus({preventScroll:true})
   }
  }
 }
 function quit(){return [t('Explore','自由探索'),closePanel]}
 function story(i){
  return [S.n>i?t('Replay story','重玩故事'):t('Story book','故事書'),S.n>i?()=>solve(i,true):journal]
 }
 function open(id){
  const fn={
   sluice:()=>pump(),wrap:()=>paper(),forecast:()=>weather(),seedTray:()=>townLife.garden(),buyFruit:townLife.stall,
   pane:()=>paint(),signs:guide,chime:()=>bells(),cardBox:postcardTable.choose,pierTickets:tickets,
   wind:()=>wind(),scale:dockScales,loom:()=>S.n>=12?cover(true):studio(),
   moths:album,kitePost:townLife.post
  }[id]
  fn?.()
 }
 function littleChoice(key,items,desc,storyId){
  show(shoreRooms.stops()[key==='sky'?'forecast':key][0],note(desc)+
   '<div class="bayChoices">'+items.map(([img,text],i)=>b(i,img+'<span>'+text+'</span>',get(key)===i)).join('')+'</div>',
   k=>apply(key,+k),[story(storyId),quit()],{wrap:paper,sky:weather,wind}[key])
 }
 function paper(){
  littleChoice('wrap',[
   [ticketPattern(0),t('Dots','斑點')],[ticketPattern(1),t('Stripes','斜紋')],[ticketPattern(2),t('Plain','素色')]
  ],t('Choose which pears to pack first. See the same order on the orchard bench.','先包裝哪一籃梨？果園的長椅上會按你的次序排列。'),4)
 }
 function ticketPattern(j){
  const mark=['<circle cx="40" cy="57" r="4"/><circle cx="59" cy="57" r="4"/><circle cx="49" cy="71" r="4"/>',
   '<path d="M25 58L46 46M31 72L68 50M45 81L74 64" fill="none" stroke-width="5"/>',''][j]
  return '<svg aria-hidden="true" viewBox="0 0 100 100" width="86" height="86"><g stroke="#65363a" stroke-width="3" stroke-linecap="round" fill="#65363a"><path d="M48 34Q45 9 65 6" fill="none"/><path d="M49 24Q26 27 22 8Q51 4 49 24Z" fill="#95c347"/><path d="M48 25C65 25 64 40 74 54C104 107 -1 103 25 56C36 42 31 25 48 25Z" fill="#ffcc3b"/>'+mark+'</g></svg>'
 }
 function weather(){
  littleChoice('sky',[[icon('star',55),t('Sun','晴天')],[wordArt(16),t('Mist','薄霧')],[wordArt(11),t('Shower','雨點')]],
   t('Tap the drum to choose the orchard weather. It only changes the view.','選擇雨鼓的聲勢，改變果園的天色。植物仍會跟着你的活動生長。'),5)
 }
 function guide(){
  const keys=['gate','wheel','lantern','boat','pier','cottage']
  const labels=t(['Boarding gate','Shell Wheel','Carousel','Boats','Star Pier','Cottage'],['登機閘口','貝殼摩天輪','旋轉木馬','小船','星光碼頭','我的小屋'])
  const images=[24,48,49,50,52,46]
  show(t('Follow the signs','跟着路牌走'),note(t('Pick a sign to walk there. You can fly home for free.','選一塊路牌就會自動前往。回程的航班也是免費的。'))+
   '<div class="bayChoices">'+labels.map((l,i)=>b(i,wordArt(images[i])+'<span>'+['↓','↗','↑','→','←','✈'][i]+' '+l+'</span>')).join('')+'</div>',
   k=>shoreRooms.road(keys[+k],+k===5?0:2),[story(6),quit()],guide)
 }
 function tickets(){
  const ids=['wheel','lantern','boat','coaster','ship']
  const tiles=ids.map((id,i)=>{
   const image=i===0?parkArt.cabin(1):i===1?parkArt.lamp(0,0):i===2?parkArt.duck():pierArt.badge(id)
   const rank=S.rides?.cards?.[id]?'✓ ':S.rides?.partial?.[id]?t('Resume · ','繼續 · '):''
   return b(i,image+'<span>'+rank+parkArt.title()[id]+'</span><small>'+(i<3?districtName(2):t('Star Pier','星光碼頭'))+'</small>')
  })
  show(t('Free park tickets','免費樂園票'),note(t('Choose a ride to walk to its boarding gate. All five are free.','挑選一項遊戲，跟着路線去入口。五項遊戲全部免費。'))+
   '<div class="bayChoices">'+tiles.join('')+'</div>',k=>shoreRooms.road(ids[k],2),[[t('Travel album','旅行相簿'),travelAlbum],quit()],tickets)
 }
 function pump(){
  const showPump=()=>show(t('Orchard inlet','果園入水口'),note(t('Choose where the mill stream flows. Look for the water outside the door.','選擇水流方向。走到工房門外看水花吧。'))+
   '<div class="bayChoices">'+[t('Mill','水車'),t('Pears','梨樹'),t('Garden','花盆')].map((n,i)=>b(i,wordArt([10,12,3][i])+n,get('flow')===i)).join('')+'</div>',k=>apply('flow',+k),[story(3),[t('Garden','小菜園'),()=>townLife.garden()],quit()],showPump)
  showPump()
 }
 function wind(){
  littleChoice('wind',[[wordArt(7),t('Soft','微風')],[wordArt(30),t('Steady','和風')],[wordArt(35),t('Gusts','陣風')]],
   t('The wind comes from the west. Test the pinwheels at three speeds.','風從西面吹來。試試三種風力，看看小風車轉得多快。'),9)
 }
 function paint(code=get('pane'),ink=0,undo=[]){
  const colors=t(['Cherry','Orange','Butter','Mint','Sea','Plum','Rose','Milk'],['櫻桃','橙','牛油','薄荷','海藍','梅紫','玫瑰','牛奶'])
  const cells=Array.from({length:16},(_,i)=>{
   const y=i>>2,x=i%4,id=glassCell(code,x,y),place=t('Row ','第 ')+(y+1)+t(', column ',' 行，第 ')+(x+1)+t(' · ',' 列 · ')+colors[id]
   return '<button class="paneSquare" style="--glass:'+shoreGlass[id]+'" data-bay="tile'+i+'" aria-label="'+place+'">'+(id+1)+'</button>'
  })
  const tools=colors.map((n,i)=>'<button aria-pressed="'+(i===ink)+'" aria-label="'+(i+1)+' '+n+'" data-bay="ink'+i+'" style="--glass:'+shoreGlass[i]+'">'+(i+1)+'</button>')
  const redraw=()=>paint(code,ink,undo)
  show(t('Sun catcher','彩光玻璃'),note(t('Pick a colour. Tap either half to paint its reflection.','先選顏色，再點玻璃，另一半會一起變色。'))+
   '<div class="paneGrid">'+cells.join('')+'</div><p class="panePaint">'+(ink+1)+' · '+colors[ink]+'</p><div class="paneInk">'+tools.join('')+'</div>'+
   '<div class="paneTools">'+(undo.length?b('undo',t('Undo','復原')):'')+b('original',t('Start again','重新開始'))+'</div>',k=>{
    if(k.startsWith('ink'))return paint(code,+k.slice(3),undo)
    if(k==='undo')return paint(undo[undo.length-1],ink,undo.slice(0,-1))
    if(k==='original')return paint(paneDefault,ink,[...undo.slice(-63),code])
    const idx=+k.slice(4),x=idx%4,pos=(idx>>2)*2+Math.min(x,3-x)
    const next=code.slice(0,pos)+ink+code.slice(pos+1)
    if(next!==code)paint(next,ink,[...undo.slice(-63),code])
   },[story(7),quit(),[t('Hang in the window','掛到窗邊'),()=>apply('pane',code),'primary']],redraw)
 }
 function bells(code=get('beats')){
  const names=t(['Shell','Bell','Star'],['貝殼','鈴鐺','星星'])
  const saved=get('beats')
  const preview=Array.from(code,(key,i)=>{
   const n=+key
   return '<button data-bay="key'+i+'" aria-label="'+(i+1)+' · '+names[n]+' · '+t('Change','更改')+'"><span>'+(i+1)+'</span>'+chimeMark(n)+'<strong>'+names[n]+'</strong></button>'
  }).join('')
  let run=0,turn=0
  function cycle(view,seq){
   if(!view?.isConnected||!modal.open||seq!==run)return
   const keys=view.querySelectorAll('.shellBar button')
   keys.forEach((button,i)=>button.classList.toggle('knock',i===turn))
   if(turn===4)return
   if(!preferences.open&&!document.hidden){
    const n=+code[turn]
    view.querySelector('[role=status]').textContent=(turn+1)+' / 4 · '+names[n]
    sfx('clink',n)
    turn++
   }
   setTimeout(()=>cycle(view,seq),665)
  }
  show(t('Four shell bells','四拍貝鈴'),note(t('Tap a bell to change its shape. Ring all four and hang your own set by the carousel.','點一下貝鈴，換個圖案。試敲四拍，再把喜歡的一組掛到旋轉木馬旁。'))+
   '<div class="shellBar">'+preview+'</div><p class="chimeBeat" role="status">'+t('Ready','準備好')+'</p>'+
   '<div class="paneTools">'+b('hear',t('Ring all four','試敲四拍'))+b('again',t('Reset','還原'))+'</div>',(k,el)=>{
    if(k==='hear'){turn=0;cycle(el.closest('.coastWork'),++run);return}
    if(k==='again')return bells(saved)
    const i=+k.slice(-1),n=(+code[i]+1)%3
    sfx('clink',n)
    bells(code.slice(0,i)+n+code.slice(i+1))
    $('body').querySelector('[data-bay="'+k+'"]')?.focus({preventScroll:true})
   },[story(8),quit(),[t('Hang by the ride','掛到木馬旁'),()=>apply('beats',code),'primary']],()=>bells(code))
 }
 return {open,get,valid,show,apply,b,note,quit,story,ticketPattern}
})()

function chimeMark(n,size=64){
 const colors=['#f87786','#38c0b6','#9872de']
 const stamp=[
  '<path d="M19 48C3 37 1 22 14 22Q14 12 24 15Q32 5 40 15Q50 12 50 22C63 22 61 37 45 48L41 55H23Z"/><path d="M23 48L15 30M28 45L24 24M36 45L40 24M41 48L49 30M22 48Q32 44 42 48" fill="none"/>',
  '<circle cx="32" cy="13" r="5" fill="#fed86c"/><circle cx="32" cy="48" r="8" fill="#f8b03a"/><path d="M11 44Q17 39 17 31Q18 16 32 16Q46 16 47 31Q47 39 53 44L53 49H11Z"/><path d="M12 42Q32 39 52 42" fill="none"/><path d="M23 32q1-8 7-9" fill="none" stroke="#fff4c5"/>',
  '<path d="M32 7L41 24L59 27L46 40L49 58L32 49L15 58L18 40L5 27L23 24Z"/><path d="M32 20L36 30L46 31L39 38L40 46L32 41L24 46L25 38L18 31L28 30Z" stroke="none" fill="#ffe277"/>'
 ]
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 64 64" fill="'+colors[n]+'" stroke="#573047" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+stamp[n]+'</svg>'
}

// Balance the two loads before a mail flight. A parcel never disappears
// from the tray. Both solutions and any order of moves are allowed.
function dockScales(){
 const rounds=[[1,2,1],[1,3,2,2],[3,1,2,4,2]]
 let step=0,side=1,trays=[]
 const {show,b,note,quit,story}=shoreGames
 function start(level){step=level;trays=rounds[step].map(()=>0);side=1;draw()}
 function draw(move=''){
  const labels=t(['Counter','Left','Right'],['櫃台','左盤','右盤'])
  const nums=rounds[step]
  const sums=[0,1,2].map(s=>nums.reduce((m,n,i)=>m+(trays[i]===s?n:0),0))
  const delta=sums[1]-sums[2],tilt=Math.sign(delta)
  const finished=!sums[0]&&!delta
  const caption=finished?t('Balanced! Left and right carry the same weight.','平衡了！兩邊載的郵包一樣重。'):
   delta?t('The '+(tilt>0?'left':'right')+' side is '+Math.abs(delta)+' heavier.',(tilt>0?'左盤':'右盤')+'重了 '+Math.abs(delta)+' 格。'):
    t('Level. There are still parcels to load.','兩邊一樣重，櫃台上還有郵包。')
  const packet=(wt,i)=>{
   const col=['','#3e88b5','#d25630','#5c8f32','#9451b1'][wt]
   const dots=Array.from({length:wt},(_,j)=>'<circle cx="'+(22+(j-(wt-1)/2)*8)+'" cy="28" r="3" fill="#fff8d3"/>').join('')
   const mark='<svg width="48" height="38" viewBox="0 0 44 36" aria-hidden="true"><path d="M4 11L12 3H32L40 11V34H4Z" fill="'+col+'" stroke="#673447" stroke-width="2"/><path d="M16 12V17H28V12L26 3H18Z" fill="#ffe387"/><path d="M4 11H40" stroke="#643544" stroke-width="2"/>'+dots+'</svg>'
   return '<button data-bay="box'+i+'" aria-label="'+labels[trays[i]]+' · '+t('Parcel ','郵包 ')+(i+1)+' · '+t('Weight ','重量 ')+wt+' · '+(trays[i]?t('Return to counter','放回櫃台'):t('Load ','放到')+labels[side])+'">'+mark+'<span>'+wt+'</span></button>'
  }
  const select=n=>'<button data-bay="tray'+n+'" aria-pressed="'+(side===n)+'">'+labels[n]+' · '+sums[n]+(side===n?' ✓':'')+'</button>'
  const row=n=>'<div class="packetRow">'+nums.map((m,i)=>trays[i]===n?packet(m,i):'').join('')+'</div>'
  const station=n=>'<div class="parcelSide" style="--drop:'+(tilt*(n===1?1:-1)*13)+'px">'+select(n)+row(n)+'</div>'
  const board='<div class="paperScales" style="--angle:'+(-tilt*6)+'deg">'+station(1)+station(2)+'</div><p class="weightResult" role="status">'+sums[1]+(delta>0?' ＞ ':delta<0?' ＜ ':' ＝ ')+sums[2]+' · '+caption+'</p><div class="packetStock">'+row(0)+'</div>'
  show(t('Mail scales','郵包天秤')+' · '+(step+1)+' / 3',note(t('Load every parcel. Tap a tray, then a parcel. Tap a loaded parcel to take it back.','把所有郵包分到兩邊。先按左盤或右盤，再按郵包。按盤上的郵包可以放回櫃台。'))+board+
   '<div class="paneTools">'+b('reset',t('Clear both trays','清空兩盤'))+(finished?b('next',step===2?t('Play again','再玩一次'):t('Next flight','下一班航機'),true):'')+'</div>',
   k=>{
    if(k==='reset')return start(step)
    if(k==='next'&&finished)return start((step+1)%rounds.length)
    if(k.startsWith('tray'))side=+k.slice(-1)
    if(k.startsWith('box')){
     const j=+k.slice(-1)
     trays[j]=trays[j]?0:side
     if(trays.every(Boolean)&&!nums.reduce((a,n,j)=>a+(trays[j]===1?n:-n),0))sfx('got')
    }
    draw(k)
   },[story(10),quit()],()=>draw())
   if(move)$('body').querySelector('[data-bay="'+move+'"]')?.focus({preventScroll:true})
 }
 start(0)
}
