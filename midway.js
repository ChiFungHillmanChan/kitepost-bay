// Park visits use the same game loop and world as walking. Only the puzzle
// and its rewards persist. The save position always stays on the boarding deck.
const isPierRide=id=>id==='coaster'||id==='ship'
let activeRide=null
// The vehicle docks first. The passenger can then step down without
// chasing a moving seat. Both drawings sample this one journey clock.
const parkRate={wheel:.406,lantern:.478,boat:.626,coaster:Math.PI/7,ship:Math.PI/3.2}
function stationReturn(r){
 const ship=r.id==='ship'
 const lap=(ship?Math.PI:2*Math.PI)/parkRate[r.id]
 const from=r.time%lap
 // Give the swinging ship enough space to slow down near its next turn.
 // On a short climb the train can roll back to the loading platform.
 const delta=ship?lap-from:from<lap*(r.id==='coaster'?.236:.478)?-from:lap-from
 const travel=ship?Math.min(2.16,.36+.864*delta):Math.min(2.61,.272+.427*Math.abs(delta))
 const duration=r.board<1||!r.time?0:travel
 return {duration,delta,elapsed:0,progress:duration?0:1}
}
function rideTrack(r){
 if(!r.dock)return r.time
 const h=r.dock.progress
 return r.time+r.dock.delta*h
}
function ridePanorama(r){
 if(r.wide)return 1
 if(!r.dock)return 0
 const scale=gestureEase(Math.abs(r.dock.delta),1.4,3.8)
 return scale*gestureEase(r.dock.progress,0,.266)*(1-gestureEase(r.dock.progress,.73,1))
}
const midwayPlay=(()=>{
 const ids=['wheel','lantern','boat','coaster','ship'],tiles=[0,1,2,1,2,0],answers=[1,0,2]
 const ui=()=>document.getElementById('rideHud'),bar=()=>document.getElementById('parkBar')
 const art=parkArt
 const glyph=(name)=>{
  const paths={
   leave:'M13 5H5V27H13M10 16H28M22 10L28 16L22 22',
   play:'M9 6L25 16 9 26Z',pause:'M10 7V25M22 7V25',
   wide:'M5 12V5H12M20 5H27V12M27 20V27H20M12 27H5V20',
   near:'M12 5V12H5M27 12H20V5M20 27V20H27M5 20H12V27',
   reset:'M7 11A11 11 0 1 1 6 21M6 4V12H14',
   undo:'M12 5L4 13L12 21M5 13H19A8 8 0 0 1 19 29H15',
   motion:'M3 9H14M3 16H9M3 23H14M17 10L25 16L17 22',
   still:'M6 10V6H26V22H22M3 11H21V26H3ZM4 23L10 17L14 21L17 18L21 22',
   camera:'M3 8H10L13 5H19L22 8H29V26H3ZM16 12A5 5 0 1 0 16.1 12ZM6 11H7',
   wave:'M9 22L4 15Q3 11 7 13L11 16 8 7Q8 4 11 5L14 13 13 4Q14 1 16 4L18 12 19 5Q21 3 22 6V14L25 11Q28 11 26 16L24 23Q18 32 9 22ZM4 24L8 28M26 4L29 7',
   hide:'M6 11L16 21 26 11',show:'M6 21L16 11 26 21',close:'M8 8L24 24M24 8L8 24',
   slow:'M26 16A10 10 0 1 0 6 16A10 10 0 1 0 26 16M16 10V16L21 19',fast:'M5 10L12 16 5 22M17 10L24 16 17 22'
  }
  return '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 32 32"><path d="'+paths[name]+'" fill="'+(name==='wave'?'#ffce61':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(name==='wave'?2.15:name==='pause'?5:3)+'"/></svg>'
 }
 const button=(key,content,label,cls='',disabled=false,pressed=null)=>{
  const tag=art.button(key,content,label,cls,disabled)
  return tag.replace('<button ','<button title="'+label+'" '+(pressed==null?'':'aria-pressed="'+pressed+'" '))
 }
 const tool=(key,shape,label,pressed=null,cls='')=>button(key,glyph(shape),label,'rideTool '+cls,false,pressed)
 const badge=id=>isPierRide(id)?pierArt.badge(id):id==='wheel'?icon('park',42):id==='lantern'?window.art('K09',42):art.duck()
 const group=(s,cls='')=>'<div class="rideGroup '+cls+'">'+s+'</div>'
 function bind(host,fn){
  for(const el of host.querySelectorAll('button'))el.onclick=()=>{
   if(el.isConnected&&!el.disabled)fn(el.dataset.ac)
  }
 }
 function focus(host,key){
  const el=host.querySelector('[data-ac="'+key+'"]:enabled')||host.querySelector('button:enabled')
  el?.focus({preventScroll:true})
  if(el&&host.scrollHeight>host.clientHeight)el.scrollIntoView({block:'nearest'})
 }
 function closeBar(){
  if(bar().hidden)return
  bar().hidden=true;bar().replaceChildren()
  document.body.classList.remove('parkOpen');hudBlocks=null
 }
 function open(){
  if(activeRide||travelTimer)return
  if(S.d!==2||S.room)return travel(2,open)
  if(modal.open)closePanel()
  stop()
  const h=bar(),r=art.record()
  document.body.classList.add('parkOpen');hudBlocks=null
  h.hidden=false;h.setAttribute('aria-label',t('Glass Beach Park','玻璃灘樂園'))
  h.innerHTML='<div class="parkRoutes">'+ids.map((id,i)=>{
   const label=art.title()[id],short=t(['Wheel','Carousel','Boats','Coaster','Ship'],['摩天輪','旋轉木馬','小船','過山車','海盜船'])[i]
   const status=r.cards[id]?'✓ ':r.partial[id]?t('Resume · ','繼續 · '):''
   return button(id,badge(id)+'<span>'+short+'</span>'+(r.cards[id]?'<i>✓</i>':''),status+label+' · '+(isPierRide(id)?t('Star Pier','星光碼頭'):parkPrizeName(id)),'parkPick')
  }).join('')+'</div><div class="parkTools">'+button('fair',art.prizeIcon('wheel')+'<span>'+t('Prizes','獎品')+'</span>',t('Try park clothes','試穿樂園服飾'),'parkPick')+
   button('album',icon('book',40)+'<span>'+t('Album','相簿')+'</span>',t('Travel album','旅行相簿'),'parkPick')+
   tool('leave','close',t('Close','關閉'))+'</div>'
  bind(h,key=>{
   closeBar()
   if(ids.includes(key))walkTo(key)
   else if(key==='fair')clothes('fair')
   else if(key==='album')travelAlbum()
   else $('gopark').focus({preventScroll:true})
  })
  focus(h,S.pier?'coaster':'wheel')
 }
 function boatPath(){
  return [12,13,9,10].map(v=>{
   for(let i=0;i<(S.rides.turn||0)%4;i++)v=(v%4)*4+3-(v>>2)
   return v
  })
 }
 function syncScene(r){
  const p=r.p
  r.still=!!(S.calm||p.still)
  r.seat=p.seat?+p.seat.slice(4):0
  r.sky=p.sky||0
  r.level=r.done?3:p.stage||0
  r.matches=r.id==='lantern'?[...p.seq]:[]
  r.cell=r.id==='boat'?(p.seq.at(-1)??r.path[0]):0
  if(r.still){r.board=1;r.wave=0;r.waveClock=null}
 }
 function mount(id){
  if(activeRide||!ids.includes(id)||travelTimer||S.room||S.d!==2||!!S.pier!==isPierRide(id))return
  closeBar();stop();arrival.interrupt()
  const rec=art.record()
  const p=rec.partial[id]??={stage:0,seq:[],marks:[],errors:0}
  const r=activeRide={id,p,path:boatPath(),slot,time:0,board:0,wave:0,paused:false,done:false,wide:false,
   folded:false,fast:false,top:0,bottom:0,leaving:false,entry:[S.x,S.z],fromYaw:courierMotion.yaw??S.theta}
  pairBoarding.start(r)
  if(id==='lantern'&&S.n>=9)r.call={code:shoreGames.get('beats'),age:0,beat:-1}
  syncScene(r)
  $('tip').style.opacity=$('toasts').style.opacity=0
  document.body.classList.add('riding')
  ui().hidden=false
  padDirections.clear()
  if(!storeState())return end(r)
  mix();draw()
  sfx('open')
 }
 function end(r){
  if(activeRide!==r)return
  activeRide=null;stop();padDirections.clear()
  ui().hidden=true;ui().replaceChildren()
  document.body.classList.remove('riding')
  // Release walking with the same zoom and at the same safe spot as on entry.
  hudBlocks=null
  // The language can change during a ride, including every pin label.
  refresh();world.resize()
  S.theta=0;courierMotion.yaw=0
  if(r.after)r.after()
  else $('gopark')?.focus({preventScroll:true})
 }
 function leave(after){
  const r=activeRide
  if(!r)return
  if(r.leaving)return end(r)
  r.leaving=true;r.after=after
  if(r.still||r.board===0)return end(r)
  r.dock=stationReturn(r)
  r.dock.wave=r.wave
  const h=ui()
  h.innerHTML='<div id="rideTop"><div class="rideName">'+badge(r.id)+'<strong>'+art.title()[r.id]+'</strong></div></div>'+
   '<div id="rideBottom" class="rideReturning"><div role="status">'+(r.id==='boat'?t('Back to the dock','返回碼頭'):t('Back to the platform','返回月台'))+
    '<div class="rideMeter"><i></i></div></div>'+button('land',t('Skip','跳過'),t('Skip the return','跳過回程'),'rideExit')+'</div>'
  bind(h,()=>{if(r===activeRide&&r.leaving)end(r)})
  focus(h,'land')
  measure()
 }
 function tick(dt){
  const r=activeRide
  if(!r)return
  if(r.slot!==slot||S.d!==2||S.room||!!S.pier!==isPierRide(r.id)){r.after=null;return end(r)}
  if(r.pair)pairBoarding.tick(r,dt)
  if(r.leaving){
   const d=r.dock
   d.elapsed+=dt
   const step=Math.max(0,d.elapsed-d.duration)
   d.progress=d.duration?gestureEase(d.elapsed,0,d.duration):1
   r.wave=d.wave*(1-gestureEase(d.elapsed,0,.43))
   if(step>0)r.board=Math.max(0,r.board-Math.min(dt,step)/.866)
   const meter=ui().querySelector('.rideMeter i')
   if(meter)meter.style.transform='scaleX('+Math.min(1,d.elapsed/(d.duration+.866))+')'
   if(!r.board)end(r)
   return
  }
  // The welcome rings once per boarding. The music box keeps its own beat,
  // independent of the speed of the horses or the chosen still view.
  if(r.call&&!r.paused&&!r.done&&r.call.beat<4){
   const c=r.call
   c.age+=dt
   const beat=Math.min(4,Math.floor((c.age-.5)/.665))
   if(beat!==c.beat&&beat>=0){
    c.beat=beat
    if(beat<4)sfx('clink',+c.code[beat])
    paintCall(c)
   }
  }
  if(!r.paused&&!r.still){
   if(r.board<1)r.board=Math.min(1,r.board+dt/.87)
   else r.time+=dt*(r.fast?1.55:1)
  }
  if(r.waveClock!=null&&!r.paused){
   r.waveClock+=dt
   r.wave=handGesture(r.waveClock).wave
   if(r.waveClock>1.65)r.waveClock=null
  }
 }
 function wave(player=0){
  const r=activeRide
  if(!r||r.leaving||preferences.open||modal.open)return
  if(!r.still&&!r.paused){
   if(player!==1)r.waveClock=0
   if(player&&r.pair)r.pair.waveClock=0
  }
  else toast(t('Hello, Glass Beach!','玻璃灘，你好！'))
 }
 function measure(){
  if(!activeRide)return
  const top=$('rideTop'),bottom=$('rideBottom')
  activeRide.top=Math.ceil(top.getBoundingClientRect().bottom)+5
  activeRide.bottom=Math.ceil(innerHeight-bottom.getBoundingClientRect().top)+5
 }
 const coord=v=>'ABCD'[v%4]+((v>>2)+1)
 const arrows=['→','↑','←','↓']
 function helm(r){
  const seq=r.p.seq,here=r.cell,next=r.path[seq.length+1]
  const guide=r.path.slice(1).map((v,i)=>arrows[[1,-4,-1,4].indexOf(v-r.path[i])]).join(' ')
  const note=r.p.guide?guide:r.miss?t('Try ','試試 ')+coord(next):t('Sail to ','駛往 ')+coord(next)
  const cells=Array.from({length:16},(_,v)=>{
   const i=r.path.indexOf(v),passed=i>=0&&i<=seq.length
   const text=v===here?t('Boat','小船'):i===3?t('Flag','終點旗'):passed?'✓':i>0?t('Star ','星星 ')+i:''
   return button('tile'+v,v===here?art.duck():passed?'✓':i===3?'⚑':i>0?'★':'',coord(v)+' '+text,
    v===here?'here':v===next?'next':passed?'passed':'')
  }).join('')
  const dirs=t(['East','North','West','South'],['東','北','西','南'])
  const action=group(arrows.map((v,i)=>button('dir'+i,v,dirs[i],'dir')).join(''),'rideDirs')
  const undo=button('undo',glyph('undo'),t('Undo','上一步'),'rideTool',!seq.length)
  const route=button('route',icon('map',25),t('Show route','示範路線'),'rideTool',false,!!r.p.guide)
  return '<div class="helm">'+group(cells,'tideChart')+'<div>'+question(coord(here)+' · '+note,seq.length,3)+action+
    group(undo+route,'boatTools')+'</div></div>'
 }
 function question(label,n,total){
  return '<div class="rideQuestion" role="status"><span>'+label+'</span>'+(total?'<b>'+n+'/'+total+'</b>':'')+'</div>'
 }
 function wheel(r){
  const p=r.p,n=p.stage
  if(!p.seat){
   const labels=t(['Blossom','Moon','Clover'],['櫻花','月亮','幸運草'])
   return question(t('Choose your cabin','選擇車廂'))+group(labels.map((v,i)=>button('seat'+i,art.cabin(i)+'<span>'+v+'</span>',v,'cabinChoice')).join(''),'rideChoices')
  }
  const labels=art.spotNames()[n],find=labels[answers[n]]
  const hint=[t('Two red stripes','兩條紅紋'),t('A white sail','白色的帆'),t('A wooden wheel','木製的輪子')][n]
  return question(t('Spot the ','找出')+find+(p.highlight===n?' · '+hint:''),n+1,3)+
   group(labels.map((v,i)=>button('spot'+i,art.spot(n,i),v,'spotChoice'+(p.highlight===n&&i===answers[n]?' suggested':''))).join(''),'rideChoices')
 }
 function boxCall(r){
  if(!r.call||r.done)return ''
  const names=t(['Shell','Bell','Star'],['貝殼','鈴鐺','星星'])
  const label=t('Your music box','你的木馬音樂盒')+' · '+Array.from(r.call.code,n=>names[+n]).join(' · ')
  return '<div id="rideCall" role="img" aria-label="'+label+'">'+Array.from(r.call.code,n=>'<i>'+chimeMark(+n,28)+'</i>').join('')+'</div>'
 }
 function paintCall(c){
  const box=$('rideCall')
  if(!box)return
  for(let i=0;i<4;i++){
   const item=box.children[i]
   item.classList.toggle('heard',i<=c.beat)
   item.classList.toggle('tap',i===c.beat)
  }
 }
 function lamps(r){
  const p=r.p,seen=p.seen||[]
  const names=t(['Moon','Shell','Star'],['月亮','貝殼','星星'])
  const cards=tiles.map((s,i)=>{
   const lit=p.seq.includes(i),shown=lit||seen.includes(i)||p.guide
   const label=(i+1)+' · '+(shown?names[s]:t('Lantern','燈籠'))+(lit?' ✓':'')
   return button('lamp'+i,art.lamp(s,shown)+'<b>'+(lit?'✓':i+1)+'</b>',label,lit?'lit':shown?'shown':'',lit||seen.includes(i)||seen.length===2)
  }).join('')
  const hint=seen.length===2?t('Try another pair','再試一對'):t('Match the lanterns','配對燈籠')
  const toggle=seen.length===2?button('again',t('Retry','再試'),t('Try another pair','再試一對'),'primary'):
   button('guide',p.guide?t('Hide','蓋上'):t('Peek','偷看'),p.guide?t('Hide pairs','蓋上圖案'):t('Show all','顯示全部'),'peek',false,!!p.guide)
  return '<div class="lampTitle">'+question(hint,p.seq.length/2,3)+toggle+'</div>'+group(cards,'rideLamps')
 }
 function pierGame(r){
  const {label,card,options,answer}=pierArt.puzzle(r)
  const hint=r.p.highlight===r.p.stage
  const list=options.map(([name,art],i)=>button('answer'+i,art,name+(hint&&i===answer?t(' · Try this',' · 試試看'):''),
   'pierAnswer'+(hint&&i===answer?' suggested':''))).join('')
  return '<div class="pierQuiz">'+question(label,r.p.stage+1,3)+
   '<div class="clueRow">'+card+group(list,'pierAnswers')+'</div></div>'
 }
 function result(r){
  const i=ids.indexOf(r.id),pier=isPierRide(r.id),label=pier?t('Album','相簿'):parkPrizeName(r.id)
  return '<div class="rideWin"><span class="rideStamp">'+art.postcard(i)+'</span><div>'+
   question((r.first?t('Postcard won','獲得明信片'):t('In your album','已收藏'))+' · '+art.cardNames()[i]+' · +'+(r.first?10:3)+' XP')+
   button('fair',(pier?icon('book',28):art.prizeIcon(r.id))+'<span>'+label+' ›</span>',pier?t('See postcard','查看明信片'):t('Try on ','試穿')+label,'ridePrize')+'</div></div>'
 }
 function draw(prefer){
  const r=activeRide
  if(!r||r.leaving)return
  const h=ui(),id=r.id
  syncScene(r)
  const name=art.title()[id]
  const exit=t('Get off','下車')
  const top=group(
   button('settings',icon('settings',26),t('Settings','設定'),'rideTool')+
   tool('zoom',r.wide?'near':'wide',r.wide?t('Close view','近看'):t('Wide view','遠看'),r.wide)+
   (!S.calm?tool('still',r.still?'motion':'still',r.still?t('Motion on','開啟動畫'):t('Still view','靜態畫面'),r.still):'')+
   tool('pause',r.paused?'play':'pause',r.paused?t('Resume','繼續'):t('Pause','暫停'),r.paused)+
   button('leave',glyph('leave')+'<span>'+exit+'</span>',t('Leave ride','離開設施'),'rideExit'),'rideUtilities')
  const sky=id==='wheel'?group(t(['Day','Sunset','Night'],['日間','黃昏','夜晚']).map((v,i)=>button('sky'+i,'<i></i><span>'+v+'</span>',v,'skyPick',false,i===r.sky)).join(''),'skies'):''
  const more=t('More rides','其他設施')
  const controls=group(button('more',icon('park',26)+'<span>'+more+'</span>',more,'rideMore')+
   tool('reset','reset',t('Start over','從頭開始'))+
   (!r.still?tool('speed',r.fast?'slow':'fast',r.fast?t('Slow down','慢一點'):t('Speed up','快一點'),r.fast):'')+
   tool('wave','wave',r.pair?t('Wave together','一起揮手'):t('Wave','揮手'))+
   tool('print','camera',t('Take a photo','拍照'),null,'rideShutter')+
   tool('fold',r.folded?'show':'hide',r.folded?t('Show game','顯示遊戲'):t('Hide game','隱藏遊戲'),r.folded),'rideActions')
  const choices=r.folded?'':r.done?result(r):isPierRide(id)?pierGame(r):id==='wheel'?wheel(r):id==='lantern'?lamps(r):helm(r)
  h.setAttribute('aria-label',name)
  h.innerHTML='<div id="rideTop"><div class="rideName">'+badge(id)+'<strong>'+name+'</strong></div>'+top+boxCall(r)+'</div>'+ 
   '<div id="rideBottom" class="'+id+(r.folded?' folded':'')+'">'+
   (choices?'<div class="rideQuiz">'+choices+'</div>':'')+'<div class="rideRail">'+(r.folded?'':sky)+controls+'</div></div>'
  if(r.call)paintCall(r.call)
  if(r.pair?.point)pairBoarding.mark(r)
  bind(h,key=>act(r,key))
  measure()
  const first=r.done?'fair':isPierRide(id)?'answer0':id==='lantern'?r.p.seen?.length===2?'again':'lamp0':id==='boat'?'dir0':r.p.seat?'spot0':'seat0'
  if(r.pair?.owner&&h.querySelector('[data-ac="'+r.pair.owner+'"]:enabled'))prefer=r.pair.owner
  focus(h,prefer&&h.querySelector('[data-ac="'+prefer+'"]:enabled')?prefer:r.folded?'fold':first)
 }
 function commit(r,key){
  if(!save()){end(r);return}
  draw(key)
 }
 function finish(r){
  const rec=S.rides,id=r.id
  if(rec.partial[id]!==r.p)return
  r.first=!rec.cards[id]
  if(!town.round(town.ticket('ride:'+id),r.first,()=>{
   rec.cards[id]=1
   if(id==='wheel')rec.wheelPhoto={seat:r.seat,sky:r.sky}
   if(id==='boat')rec.turn=((rec.turn||0)+1)%4
   delete rec.partial[id]
  })){end(r);return}
  r.done=true
  sfx('got')
  draw('fair')
  wave(r.pair?2:0)
 }
 function act(r,key){
  if(!r||r!==activeRide||r.leaving||modal.open||preferences.open)return
  if(key==='leave')return leave()
  if(key==='more')return leave(open)
  if(key==='fair'&&r.done)return leave(isPierRide(r.id)?travelAlbum:()=>clothes('fair',null,r.id))
  const p=r.p
  if(key==='settings')return openPreferences()
  if(key==='print')return ridePrint.take(r)
  if(key==='zoom'){r.wide=!r.wide;return draw(key)}
  if(key==='wave')return wave(r.pair?2:0)
  if(key==='speed'){r.fast=!r.fast;return draw(key)}
  if(key==='fold'){r.folded=!r.folded;return draw(key)}
  if(key==='pause'){r.paused=!r.paused;mix();return draw(key)}
  if(key==='still'){p.still=!p.still;r.paused=false;r.waveClock=null;return commit(r,key)}
  if(key.startsWith('sky')){
   p.sky=+key.slice(3)
   if(r.done)S.rides.wheelPhoto.sky=p.sky
   return commit(r,key)
  }
  if(key==='reset'){
   r.done=r.paused=r.folded=r.miss=false
   r.path=boatPath()
   S.rides.partial[r.id]=r.p={stage:0,seq:[],marks:[],errors:0,sky:r.sky,still:!!p.still}
   return commit(r)
  }
  if(r.done||S.rides.partial[r.id]!==p)return
  const n=+key.at(-1)
  if(isPierRide(r.id)){
   if(!/^answer[012]$/.test(key))return
   if(n!==pierArt.puzzle(r).answer){p.errors++;p.highlight=p.stage;return commit(r,key)}
   p.seq.push(n)
   if(++p.stage===3)return finish(r)
  }else if(r.id==='wheel'){
   if(key.startsWith('seat')){p.seat=key;return commit(r,'spot0')}
   if(!p.seat||!key.startsWith('spot'))return
   if(n!==answers[p.stage]){p.highlight=p.stage;p.errors++;return commit(r,key)}
   p.seq.push(n)
   if(++p.stage===3)return finish(r)
  }else if(r.id==='lantern'){
   if(key==='guide'){p.guide=!p.guide;return commit(r,key)}
   if(key==='again'){p.seen=[];return commit(r)}
   if(!key.startsWith('lamp')||p.seq.includes(n))return
   const pair=p.seen??=[]
   if(pair.includes(n)||pair.length>=2)return
   pair.push(n)
   if(pair.length===2&&tiles[pair[0]]===tiles[n]){
    p.seq.push(...pair);p.seen=[]
    if(p.seq.length===6)return finish(r)
   }else return commit(r,pair.length===2?'again':'lamp'+(n+1))
  }else{
   if(key==='route'){p.guide=!p.guide;return commit(r,key)}
   r.miss=false
   if(key==='undo'){p.seq.pop();return commit(r,key)}
   const next=r.path[p.seq.length+1]
   const dest=key.startsWith('dir')?r.cell+[1,-4,-1,4][n]:+key.slice(4)
   if(dest!==next){r.miss=true;return draw(key)}
   p.seq.push(dest)
   if(p.seq.length===3)return finish(r)
  }
  sfx('got')
  commit(r,key)
 }
 function keyboard(e){
  const h=activeRide?ui():bar()
  const k=e.key.toLowerCase()
  if(k==='escape'){e.preventDefault();activeRide?leave():closeBar();return true}
  if(!h.contains(e.target)&&!activeRide)return false
  if(activeRide?.pair&&pairBoarding.keys(activeRide,k,e.repeat)){e.preventDefault();return true}
  if(k.startsWith('arrow')){
   const parent=e.target.closest('.rideGroup')||h
   const list=[...parent.querySelectorAll('button')]
   const i=list.indexOf(e.target)
   const gap=parent.classList.contains('tideChart')?4:1
   const step={arrowright:1,arrowleft:-1,arrowup:-gap,arrowdown:gap}[k]||1
   for(let n=1;n<=list.length;n++){
    const el=list[(i+(step+list.length)*n)%list.length]
    if(!el.disabled){el.focus();break}
   }
   e.preventDefault();return true
  }
  if(!activeRide)return false
  if(k==='enter'||k===' '||k==='tab')return true
  const key={'?':'settings',g:'wave',p:'pause',o:'print',z:'zoom',f:'fold',r:'more'}[k]
  if(key&&!e.repeat){act(activeRide,key);e.preventDefault()}
  return true
 }
 return {open,closeBar,mount,end,leave,tick,draw,wave,measure,keyboard}
})()
function park(){midwayPlay.open()}
function playRide(id){midwayPlay.mount(id)}
